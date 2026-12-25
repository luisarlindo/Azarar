# frozen_string_literal: true

module Api
  module V1
    class DirectMessagesController < ApplicationController
      protect_from_forgery with: :null_session, if: -> { request.format.json? || request.content_type =~ /json/ }
      before_action :require_actor!

      EPHEMERAL_WINDOW = 3.hours

      # GET /api/v1/direct_messages/:id
      def show
        other = User.find_by(id: params[:id])
        return render json: { success: false, error: "Usuário não encontrado" }, status: :not_found unless other

        cutoff = EPHEMERAL_WINDOW.ago
        messages = DirectMessage.between(@actor, other).where("created_at >= ?", cutoff)
        DirectMessage.where(sender: other, recipient: @actor, read_at: nil).update_all(read_at: Time.current)

        render json: {
          success: true,
          ephemeral_hours: 3,
          messages: messages.map { |m| serialize_message(m) }
        }
      end

      # POST /api/v1/direct_messages
      def create
        recipient = User.find_by(id: params[:recipient_id])
        return render json: { success: false, error: "Destinatário não encontrado" }, status: :not_found unless recipient

        content = params[:content].to_s.strip
        return render json: { success: false, error: "Mensagem vazia" }, status: :unprocessable_entity if content.blank?

        blocked = ProfileAction.where(
          "(actor_id = :a AND target_id = :b) OR (actor_id = :b AND target_id = :a)",
          a: @actor.id, b: recipient.id
        ).blocks.exists?
        return render json: { success: false, error: "Conversa indisponível" }, status: :forbidden if blocked

        msg = @actor.sent_messages.create!(recipient: recipient, content: content.truncate(1000))
        render json: { success: true, message: serialize_message(msg) }, status: :created
      end

      private

      def require_actor!
        @actor = current_user
        @actor ||= User.first unless Rails.env.production?
        return if @actor

        render json: { success: false, error: "Faça login para continuar" }, status: :unauthorized
      end

      def serialize_message(m)
        {
          id: m.id,
          text: m.content,
          isMe: m.sender_id == @actor.id,
          time: m.created_at.strftime("%H:%M"),
          createdAt: (m.created_at.to_f * 1000).to_i,
          expiresAt: ((m.created_at + EPHEMERAL_WINDOW).to_f * 1000).to_i
        }
      end
    end
  end
end
