# frozen_string_literal: true

class Brinde < ApplicationRecord
  STATUSES = %w[sent mutual removed].freeze

  belongs_to :sender, class_name: "User"
  belongs_to :recipient, class_name: "User"

  validates :status, inclusion: { in: STATUSES }
  validates :recipient_id, uniqueness: { scope: :sender_id }
  validate :cannot_brinde_self

  scope :active, -> { where(status: %w[sent mutual]) }
  scope :pending_sent, -> { where(status: "sent") }
  scope :mutual_matches, -> { where(status: "mutual") }

  def self.offer!(sender:, recipient:)
    raise ArgumentError, "Não é possível brindar consigo mesmo" if sender.id == recipient.id

    transaction do
      reverse = find_by(sender_id: recipient.id, recipient_id: sender.id, status: %w[sent mutual])
      brinde = find_or_initialize_by(sender_id: sender.id, recipient_id: recipient.id)

      if reverse.present?
        now = Time.current
        brinde.update!(status: "mutual", reciprocated_at: now)
        reverse.update!(status: "mutual", reciprocated_at: now)
        # Clear any prior dismissal between matched users
        ProfileAction.where(actor_id: sender.id, target_id: recipient.id, action_type: "dismiss").delete_all
        { brinde: brinde, mutual: true }
      else
        brinde.update!(status: "sent", reciprocated_at: nil)
        { brinde: brinde, mutual: false }
      end
    end
  end

  def self.remove_between!(actor:, target:)
    transaction do
      where(
        "(sender_id = :a AND recipient_id = :b) OR (sender_id = :b AND recipient_id = :a)",
        a: actor.id, b: target.id
      ).update_all(status: "removed", updated_at: Time.current)
    end
  end

  private

  def cannot_brinde_self
    errors.add(:recipient_id, "não pode ser o próprio usuário") if sender_id.present? && sender_id == recipient_id
  end
end
