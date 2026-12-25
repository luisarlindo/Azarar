# frozen_string_literal: true

class ProfileAction < ApplicationRecord
  ACTION_TYPES = %w[dismiss block report mute].freeze

  belongs_to :actor, class_name: "User"
  belongs_to :target, class_name: "User"

  validates :action_type, inclusion: { in: ACTION_TYPES }
  validates :target_id, uniqueness: { scope: [:actor_id, :action_type] }
  validate :cannot_act_on_self

  scope :dismissals, -> { where(action_type: "dismiss") }
  scope :blocks, -> { where(action_type: "block") }
  scope :reports, -> { where(action_type: "report") }

  def self.hidden_user_ids_for(user)
    return [] unless user

    dismissed = where(actor_id: user.id, action_type: %w[dismiss block]).pluck(:target_id)
    blocked_by_others = where(target_id: user.id, action_type: "block").pluck(:actor_id)
    (dismissed + blocked_by_others).uniq
  end

  private

  def cannot_act_on_self
    errors.add(:target_id, "não pode ser o próprio usuário") if actor_id.present? && actor_id == target_id
  end
end
