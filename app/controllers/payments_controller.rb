class PaymentsController < ApplicationController
  protect_from_forgery with: :null_session, if: -> { request.format.json? || request.content_type =~ /json/ }
  before_action :set_current_user_or_guest, except: [:webhook]

  # POST /api/v1/payments/create_pix
  def create_pix
    item_type = params[:item_type].presence || 'boost'
    tier = params[:tier].presence || '2'

    amount_cents = calculate_amount_cents(item_type, tier)

    payment = MercadoPagoService.create_pix_payment(
      user: @user,
      item_type: item_type,
      tier: tier,
      amount_cents: amount_cents
    )

    render json: {
      success: true,
      payment: {
        id: payment.id,
        item_type: payment.item_type,
        tier: payment.tier,
        item_title: payment.item_title,
        amount_cents: payment.amount_cents,
        amount_formatted: payment.formatted_amount,
        qr_code: payment.qr_code,
        qr_code_base64: payment.qr_code_base64,
        ticket_url: payment.ticket_url,
        status: payment.status,
        expires_at: payment.expires_at,
        remaining_seconds: [(payment.expires_at - Time.current).to_i, 0].max
      },
      sandbox_mode: !MercadoPagoService.live_mode?
    }
  rescue StandardError => e
    render json: { success: false, error: e.message }, status: :unprocessable_entity
  end

  # GET /api/v1/payments/:id/status
  def status
    payment = @user.payments.find_by(id: params[:id])
    unless payment
      return render json: { error: 'Pagamento não encontrado' }, status: :not_found
    end

    current_status = MercadoPagoService.check_payment_status(payment)
    @user.reload

    render json: {
      id: payment.id,
      status: current_status,
      approved: payment.approved?,
      expired: payment.expired?,
      remaining_seconds: payment.expires_at.present? ? [(payment.expires_at - Time.current).to_i, 0].max : 0,
      boost: @user.boost_active? ? {
        active: true,
        tier: @user.boost_tier,
        remaining_seconds: @user.boost_remaining_seconds,
        views_count: @user.boost_views_count
      } : nil
    }
  end

  # POST /api/v1/payments/:id/simulate_pay (Modo de Testes / Sandbox apenas)
  def simulate_pay
    if Rails.env.production? && MercadoPagoService.live_mode?
      return render json: { success: false, error: 'Simulação desabilitada em produção.' }, status: :forbidden
    end

    payment = @user.payments.find_by(id: params[:id])
    unless payment
      return render json: { error: 'Pagamento não encontrado' }, status: :not_found
    end

    MercadoPagoService.simulate_approval!(payment)
    @user.reload

    render json: {
      success: true,
      status: 'approved',
      message: '✅ Pagamento Pix confirmado instantaneamente!',
      boost: {
        active: @user.boost_active?,
        tier: @user.boost_tier,
        remaining_seconds: @user.boost_remaining_seconds,
        views_count: @user.boost_views_count
      }
    }
  end

  # POST /api/v1/webhooks/mercadopago
  def webhook
    topic = params[:type] || params[:topic] || params.dig(:data, :type)
    payment_id = params.dig(:data, :id) || params[:id] || params.dig('resource')&.split('/')&.last

    if (topic == 'payment' || params[:action] == 'payment.created' || params[:action] == 'payment.updated') && payment_id.present?
      payment = Payment.find_by(external_id: payment_id.to_s)
      if payment
        MercadoPagoService.check_payment_status(payment)
      end
    end

    head :ok
  rescue StandardError => e
    Rails.logger.error("Webhook processing error: #{e.message}")
    head :ok
  end

  private

  def calculate_amount_cents(item_type, tier)
    case item_type
    when 'boost'
      tier_int = tier.to_i
      info = User::BOOST_TIERS[tier_int] || User::BOOST_TIERS[2]
      info[:price_cents]
    when 'overboost'
      490 # R$ 4,90
    when 'vip_plan'
      plan_key = tier.to_s.downcase
      User::PLANS.dig(plan_key, :price_cents) || 1990
    else
      1490
    end
  end

  def set_current_user_or_guest
    @user = current_user || (Rails.env.production? ? nil : User.first)
    unless @user
      render json: { error: 'Usuário não autenticado' }, status: :unauthorized
    end
  end
end
