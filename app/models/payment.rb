class Payment < ApplicationRecord
  belongs_to :user

  STATUSES = %w[pending approved rejected expired refunded].freeze
  ITEM_TYPES = %w[boost overboost vip_plan].freeze

  validates :amount_cents, presence: true, numericality: { greater_than: 0 }
  validates :status, inclusion: { in: STATUSES }
  validates :item_type, inclusion: { in: ITEM_TYPES }

  scope :pending, -> { where(status: 'pending') }
  scope :approved, -> { where(status: 'approved') }
  scope :recent, -> { order(created_at: :desc) }

  def pending?
    status == 'pending'
  end

  def approved?
    status == 'approved'
  end

  def expired?
    status == 'expired' || (pending? && expires_at.present? && Time.current > expires_at)
  end

  def formatted_amount
    sprintf("R$ %.2f", amount_cents / 100.0).tr('.', ',')
  end

  def item_title
    case item_type
    when 'boost'
      tier_int = tier.to_i
      info = User::BOOST_TIERS[tier_int] || User::BOOST_TIERS[2]
      "#{info[:badge]} (#{info[:duration_minutes]} min)"
    when 'overboost'
      "👑 Over-Boost (+15 min Topo 1)"
    when 'vip_plan'
      case tier.to_s.downcase
      when 'platina'
        "💎 Plano Platina Black VIP"
      when 'ouro'
        "🥇 Plano Ouro VIP"
      else
        "⭐ Assinatura VIP"
      end
    else
      "Compra AZARAR"
    end
  end

  def fulfill!
    return false if approved?

    transaction do
      update!(
        status: 'approved',
        paid_at: Time.current
      )

      case item_type
      when 'boost'
        user.activate_boost!(tier.to_i)
      when 'overboost'
        user.overboost!
      when 'vip_plan'
        user.update(plan: tier.to_s.downcase) if user.respond_to?(:plan)
      end
    end

    true
  end
end
