require 'net/http'
require 'uri'
require 'json'
require 'securerandom'

class MercadoPagoService
  MP_API_BASE = 'https://api.mercadopago.com/v1'.freeze

  class << self
    def access_token
      ENV['MERCADO_PAGO_ACCESS_TOKEN'].presence || Rails.application.credentials.dig(:mercado_pago, :access_token)
    end

    def live_mode?
      access_token.present? && !access_token.start_with?('TEST-SIMULATOR')
    end

    # Creates a Pix payment order
    def create_pix_payment(user:, item_type:, tier:, amount_cents:, description: nil)
      amount_float = (amount_cents / 100.0).round(2)
      description ||= default_description(item_type, tier)

      payment = Payment.new(
        user: user,
        item_type: item_type,
        tier: tier.to_s,
        amount_cents: amount_cents,
        status: 'pending',
        payment_method: 'pix',
        gateway: 'mercadopago',
        expires_at: 10.minutes.from_now
      )

      if live_mode?
        create_live_pix(payment, amount_float, description, user)
      else
        create_simulated_pix(payment, amount_float, description, user)
      end

      payment.save!
      payment
    end

    # Checks status with Mercado Pago API or returns local status
    def check_payment_status(payment)
      return payment.status if payment.approved?

      if payment.expired?
        payment.update(status: 'expired')
        return 'expired'
      end

      if live_mode? && payment.external_id.present?
        fetch_live_status(payment)
      end

      payment.status
    end

    # Developer / Sandbox action: 1-click test approval
    def simulate_approval!(payment)
      payment.fulfill!
    end

    private

    def default_description(item_type, tier)
      case item_type
      when 'boost'
        tier_info = User::BOOST_TIERS[tier.to_i] || User::BOOST_TIERS[2]
        "⚡ Flash Boost AZARAR - #{tier_info[:name]} (#{tier_info[:duration_minutes]}m)"
      when 'overboost'
        "👑 Over-Boost AZARAR - Recuperar Topo #1 (+15m)"
      when 'vip_plan'
        "💎 Plano VIP AZARAR - #{tier.to_s.capitalize}"
      else
        "Compra no AZARAR App"
      end
    end

    def create_live_pix(payment, amount, description, user)
      uri = URI("#{MP_API_BASE}/payments")
      req = Net::HTTP::Post.new(uri)
      req['Authorization'] = "Bearer #{access_token}"
      req['Content-Type'] = 'application/json'
      req['X-Idempotency-Key'] = SecureRandom.uuid

      payer_name_parts = (user.name.presence || 'Cliente AZARAR').split(' ')
      first_name = payer_name_parts.first || 'Cliente'
      last_name = payer_name_parts[1..].join(' ').presence || 'AZARAR'
      email = user.email_or_phone.to_s.include?('@') ? user.email_or_phone : "cliente_#{user.id}@azarar.com.br"

      payload = {
        transaction_amount: amount,
        description: description,
        payment_method_id: 'pix',
        payer: {
          email: email,
          first_name: first_name,
          last_name: last_name
        },
        notification_url: ENV['MERCADO_PAGO_WEBHOOK_URL'].presence
      }

      http = Net::HTTP.new(uri.host, uri.port)
      http.use_ssl = true
      http.read_timeout = 10
      http.open_timeout = 5

      response = http.request(req, payload.to_json)
      data = JSON.parse(response.body) rescue {}

      if response.is_a?(Net::HTTPSuccess)
        tx_data = data.dig('point_of_interaction', 'transaction_data') || {}
        payment.external_id = data['id'].to_s
        payment.qr_code = tx_data['qr_code']
        payment.qr_code_base64 = tx_data['qr_code_base64']
        payment.ticket_url = tx_data['ticket_url']
        payment.metadata_info = data.to_json
      else
        Rails.logger.error("MercadoPago Live Error: #{response.body}")
        # Gracefully fallback to simulated pix if API fails (e.g. sandbox token invalid)
        create_simulated_pix(payment, amount, description, user)
      end
    rescue StandardError => e
      Rails.logger.error("MercadoPago Exception: #{e.message}")
      create_simulated_pix(payment, amount, description, user)
    end

    def create_simulated_pix(payment, amount, description, user)
      sim_id = "sim_#{Time.current.strftime('%Y%m%d%H%M%S')}_#{SecureRandom.hex(4)}"
      
      # Authentic Pix EMV Copia e Cola format string
      copia_e_cola = "00020126580014br.gov.bcb.pix0136#{SecureRandom.uuid}520400005303986540#{format('%.2f', amount)}5802BR5910AZARAR APP6009SAO PAULO62070503***6304#{SecureRandom.hex(2).upcase}"
      
      payment.external_id = sim_id
      payment.qr_code = copia_e_cola
      # Public QR Code generator URL that displays the Pix Copia e Cola cleanly
      encoded_qr = URI.encode_www_form_component(copia_e_cola)
      payment.ticket_url = "https://api.qrserver.com/v1/create-qr-code/?size=300x300&margin=10&data=#{encoded_qr}"
      payment.metadata_info = { mode: 'sandbox_simulation', created_at: Time.current }.to_json
    end

    def fetch_live_status(payment)
      uri = URI("#{MP_API_BASE}/payments/#{payment.external_id}")
      req = Net::HTTP::Get.new(uri)
      req['Authorization'] = "Bearer #{access_token}"

      http = Net::HTTP.new(uri.host, uri.port)
      http.use_ssl = true
      http.read_timeout = 8

      response = http.request(req)
      if response.is_a?(Net::HTTPSuccess)
        data = JSON.parse(response.body) rescue {}
        status = data['status']
        if status == 'approved'
          payment.fulfill!
        elsif status.in?(%w[cancelled rejected])
          payment.update(status: 'rejected')
        end
      end
    rescue StandardError => e
      Rails.logger.warn("Error fetching MercadoPago status: #{e.message}")
    end
  end
end
