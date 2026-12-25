class User < ApplicationRecord
  has_secure_password
  serialize :preferences, coder: JSON, default: {}

  has_many :posts, dependent: :destroy
  has_many :likes, dependent: :destroy
  has_many :liked_posts, through: :likes, source: :post
  has_many :mural_messages, dependent: :destroy
  has_many :sent_messages, class_name: "DirectMessage", foreign_key: :sender_id, dependent: :destroy
  has_many :received_messages, class_name: "DirectMessage", foreign_key: :recipient_id, dependent: :destroy
  has_many :subscriptions, dependent: :destroy
  has_many :payments, dependent: :destroy
  has_many :sent_brindes, class_name: "Brinde", foreign_key: :sender_id, dependent: :destroy
  has_many :received_brindes, class_name: "Brinde", foreign_key: :recipient_id, dependent: :destroy
  has_many :profile_actions, foreign_key: :actor_id, dependent: :destroy
  has_one :active_subscription, -> { where(status: "active").where("expires_at IS NULL OR expires_at > ?", Time.current).order(created_at: :desc) }, class_name: "Subscription"
  belongs_to :current_venue, class_name: "Venue", optional: true
  has_many :checkins, dependent: :destroy
  has_many :visited_venues, through: :checkins, source: :venue

  has_one_attached :avatar_image
  has_many_attached :profile_photos

  PLANS = {
    "free" => { name: "Grátis", max_radius_meters: 5_000, price_cents: 0, badge: "Grátis" },
    "bronze" => { name: "Bronze", max_radius_meters: 20_000, price_cents: 990, badge: "Bronze 🥉" },
    "prata" => { name: "Prata", max_radius_meters: 50_000, price_cents: 1990, badge: "Prata 🥈" },
    "ouro" => { name: "Ouro VIP", max_radius_meters: 100_000, price_cents: 3990, badge: "Ouro 🥇" },
    "platina" => { name: "Platina Black", max_radius_meters: 1_000_000, price_cents: 6990, badge: "Platina 👑" }
  }.freeze

  BOOST_TIERS = {
    1 => {
      id: 1,
      name: "Pista",
      price_cents: 1999,
      price_formatted: "R$ 19,99",
      duration_minutes: 30,
      radius_meters: 5_000,
      badge: "🔥 PISTA",
      aura: "neon-blue",
      perk: "30 min no topo + Brindes Ilimitados + Borda Azul Neon"
    },
    2 => {
      id: 2,
      name: "Camarote",
      price_cents: 2999,
      price_formatted: "R$ 29,99",
      duration_minutes: 60,
      radius_meters: 10_000,
      badge: "🔥 CAMAROTE",
      aura: "neon-pink",
      perk: "1 hora no topo + Brindes Ilimitados + Borda Rosa Vibrante"
    },
    3 => {
      id: 3,
      name: "Área VIP",
      price_cents: 4999,
      price_formatted: "R$ 49,99",
      duration_minutes: 120,
      radius_meters: 25_000,
      badge: "👑 ÁREA VIP",
      aura: "electric-gold",
      perk: "2 horas no topo + Top 1 Absoluto + Borda Dourada"
    }
  }.freeze

  scope :boosted_active, -> { where("boost_expires_at IS NOT NULL AND boost_expires_at > ?", Time.current) }

  validates :name, presence: true
  validates :username, presence: true, uniqueness: { case_sensitive: false }
  validates :email_or_phone, presence: true, uniqueness: { case_sensitive: false }
  validates :password, length: { minimum: 6 }, if: -> { new_record? || !password.nil? }

  scope :online, -> { where(online_now: true) }
  scope :verified_users, -> { where(verified: true) }
  scope :with_coordinates, -> { where.not(latitude: nil, longitude: nil) }
  scope :online_with_coordinates, -> { online.with_coordinates }

  reverse_geocoded_by :latitude, :longitude

  before_validation :clean_username

  # Preference Helpers for Flexible Schema
  def preferences
    val = super
    val.is_a?(Hash) ? val : {}
  end

  def sou
    preferences["sou"] || "homem"
  end

  def sou=(val)
    self.preferences = (preferences || {}).merge("sou" => val)
  end

  def acompanhado
    preferences["acompanhado"] || { "tipo" => "sozinho", "sub_opcoes" => [] }
  end

  def acompanhado=(val)
    self.preferences = (preferences || {}).merge("acompanhado" => val)
  end

  def procuro
    preferences["procuro"] || ["mulher"]
  end

  def procuro=(val)
    self.preferences = (preferences || {}).merge("procuro" => Array(val))
  end

  def display_avatar
    if avatar_image.attached?
      Rails.application.routes.url_helpers.rails_blob_path(avatar_image, only_path: true)
    else
      avatar_url.presence || "/images/avatars/luisarlindo.jpg"
    end
  rescue => e
    avatar_url.presence || "/images/avatars/luisarlindo.jpg"
  end

  def attach_avatar!(data_or_file, filename: nil)
    return unless data_or_file.present?

    if data_or_file.is_a?(ActionDispatch::Http::UploadedFile) || data_or_file.is_a?(Rack::Test::UploadedFile)
      avatar_image.attach(data_or_file)
      self.avatar_url = Rails.application.routes.url_helpers.rails_blob_path(avatar_image, only_path: true) rescue nil
      save if persisted?
    elsif data_or_file.is_a?(String) && data_or_file.start_with?("data:")
      content_type = data_or_file[/data:(.*?);base64,/, 1] || "image/jpeg"
      ext = content_type.split("/").last.presence || "jpg"
      ext = "jpg" if ext == "jpeg"
      base64_data = data_or_file.sub(/data:.*?;base64,/, "")
      decoded_data = Base64.decode64(base64_data)
      fname = filename || "avatar_#{id || Time.current.to_i}.#{ext}"

      avatar_image.attach(
        io: StringIO.new(decoded_data),
        filename: fname,
        content_type: content_type
      )
      self.avatar_url = Rails.application.routes.url_helpers.rails_blob_path(avatar_image, only_path: true) rescue nil
      save if persisted?
    elsif data_or_file.is_a?(String) && (data_or_file.start_with?("http://", "https://", "/"))
      self.avatar_url = data_or_file
      save if persisted?
    end
  end

  def formatted_username
    username.start_with?("@") ? username : "@#{username}"
  end

  def age
    return nil unless birthdate
    now = Time.now.utc.to_date
    now.year - birthdate.year - ((now.month > birthdate.month || (now.month == birthdate.month && now.day >= birthdate.day)) ? 0 : 1)
  end

  def verify_face!(score: 98.6, scan_data: nil)
    update!(
      verified: true,
      verified_at: Time.current,
      face_similarity_score: score,
      face_scan_data: scan_data
    )
  end

  def reset_verification!
    update!(
      verified: false,
      verified_at: nil,
      face_similarity_score: nil,
      face_scan_data: nil
    )
  end

  def current_plan
    active_subscription&.plan_tier || plan || "free"
  end

  def max_radar_distance
    PLANS.dig(current_plan, :max_radius_meters) || 5_000
  end

  def plan_name
    PLANS.dig(current_plan, :name) || "Grátis"
  end

  def plan_badge
    PLANS.dig(current_plan, :badge) || "Grátis"
  end

  def can_access_radius?(meters)
    meters.to_i <= max_radar_distance
  end

  def upgrade_to_plan!(tier, payment_method: "manual", duration_days: 30, transaction_id: nil)
    tier = tier.to_s.downcase
    return false unless PLANS.key?(tier)

    plan_info = PLANS[tier]
    expires = duration_days ? Time.current + duration_days.days : nil

    transaction do
      subscriptions.where(status: "active").update_all(status: "canceled")
      subscriptions.create!(
        plan_tier: tier,
        status: "active",
        price_cents: plan_info[:price_cents],
        starts_at: Time.current,
        expires_at: expires,
        payment_method: payment_method,
        gateway_transaction_id: transaction_id
      )
      update!(plan: tier, plan_expires_at: expires)
    end
    association(:active_subscription).reset
    true
  end

  def checkin_at!(venue)
    transaction do
      checkins.where(active: true).update_all(active: false)
      new_checkin = checkins.create!(
        venue: venue,
        active: true,
        expires_at: 4.hours.from_now
      )
      update!(current_venue_id: venue.id)
      new_checkin
    end
  end

  def distance_to_coords(other_lat, other_lng)
    return nil unless latitude.present? && longitude.present? && other_lat.present? && other_lng.present?
    (Geocoder::Calculations.distance_between([latitude, longitude], [other_lat.to_f, other_lng.to_f], units: :km) * 1000.0).round
  end

  def formatted_distance_to(other_lat, other_lng)
    dist = distance_to_coords(other_lat, other_lng)
    return nil unless dist
    dist >= 1000 ? "#{(dist / 1000.0).round(1).to_s.tr('.', ',')} km" : "#{dist} m"
  end


  def boost_active?
    boost_expires_at.present? && boost_expires_at > Time.current
  end

  def boost_tier_info
    return nil unless boost_active?
    BOOST_TIERS[boost_tier]
  end

  def boost_remaining_seconds
    return 0 unless boost_active?
    (boost_expires_at - Time.current).to_i
  end

  def activate_boost!(tier)
    t = tier.to_i
    t = 2 unless BOOST_TIERS.key?(t)
    tier_info = BOOST_TIERS[t]

    now = Time.current
    new_expires = if boost_active? && boost_tier == t
                    boost_expires_at + tier_info[:duration_minutes].minutes
                  else
                    now + tier_info[:duration_minutes].minutes
                  end

    update!(
      boost_tier: t,
      boost_activated_at: now,
      boost_expires_at: new_expires,
      boost_views_count: boost_views_count.to_i + rand(8..15)
    )
  end

  def overboost!
    now = Time.current
    cur_exp = (boost_active? ? boost_expires_at : now)
    update!(
      boost_tier: [boost_tier.to_i, 2].max,
      boost_activated_at: now,
      boost_expires_at: cur_exp + 15.minutes,
      boost_views_count: boost_views_count.to_i + rand(15..28)
    )
  end

  def increment_boost_views!(count = 1)
    return unless boost_active?
    increment!(:boost_views_count, count)
  end

  def profile_completion_percentage
    score = 20 # Base account (name, username, email)
    score += 20 if avatar_image.attached? || avatar_url.present?
    score += 15 if bio.present? && bio.strip.length >= 10
    score += 20 if verified?
    score += 10 if intentions.present?
    prompts = preferences["prompts"]
    score += 15 if prompts.is_a?(Hash) && prompts.values.any?(&:present?)
    [score, 100].min
  end

  private

  def clean_username
    self.username = username.to_s.gsub(/^@/, "").strip.downcase if username.present?
    self.email_or_phone = email_or_phone.to_s.strip.downcase if email_or_phone.present?
  end
end