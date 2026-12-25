# frozen_string_literal: true

module Api
  module V1
    class BrindesController < ApplicationController
      protect_from_forgery with: :null_session, if: -> { request.format.json? || request.content_type =~ /json/ }
      before_action :require_actor!

      # GET /api/v1/brindes
      def index
        sent_ids = @actor.sent_brindes.pending_sent.pluck(:recipient_id).map(&:to_s)
        mutual_brindes = @actor.sent_brindes.mutual_matches.includes(recipient: :avatar_image_attachment).order(reciprocated_at: :desc)
        mutual_ids = mutual_brindes.map { |b| b.recipient_id.to_s }

        received_brindes = @actor.received_brindes.pending_sent
          .where.not(sender_id: mutual_brindes.map(&:recipient_id))
          .includes(sender: :avatar_image_attachment)
          .order(created_at: :desc)

        dismissed_ids = @actor.profile_actions.dismissals.pluck(:target_id).map(&:to_s)
        blocked_ids = @actor.profile_actions.blocks.pluck(:target_id).map(&:to_s)

        render json: {
          success: true,
          sent_ids: sent_ids,
          received_ids: received_brindes.map { |b| b.sender_id.to_s },
          mutual_ids: mutual_ids,
          dismissed_ids: dismissed_ids,
          blocked_ids: blocked_ids,
          pending_count: received_brindes.size,
          received: received_brindes.map { |b| serialize_user(b.sender, b.created_at) },
          mutual: mutual_brindes.map { |b| serialize_user(b.recipient, b.reciprocated_at || b.updated_at) }
        }
      end

      # POST /api/v1/brindes
      def create
        target = User.find_by(id: params[:target_user_id])
        return render json: { success: false, error: "Usuário não encontrado" }, status: :not_found unless target
        return render json: { success: false, error: "Não é possível brindar consigo mesmo" }, status: :unprocessable_entity if target.id == @actor.id

        result = Brinde.offer!(sender: @actor, recipient: target)
        render json: {
          success: true,
          mutual: result[:mutual],
          status: result[:brinde].status,
          target_user_id: target.id.to_s,
          message: result[:mutual] ? "💞 Brinde Mútuo confirmado com #{target.name.split(' ').first}!" : "🥂 Brinde oferecido para #{target.name.split(' ').first}!"
        }
      end

      # DELETE /api/v1/brindes/:id
      def destroy
        target = User.find_by(id: params[:id])
        return render json: { success: false, error: "Usuário não encontrado" }, status: :not_found unless target

        Brinde.remove_between!(actor: @actor, target: target)
        if ActiveModel::Type::Boolean.new.cast(params[:dismiss])
          @actor.profile_actions.find_or_create_by(target: target, action_type: "dismiss")
        end

        render json: { success: true, target_user_id: target.id.to_s }
      end

      # POST /api/v1/brindes/dismiss
      def dismiss
        target = User.find_by(id: params[:target_user_id])
        return render json: { success: false, error: "Usuário não encontrado" }, status: :not_found unless target
        return render json: { success: false, error: "Ação inválida" }, status: :unprocessable_entity if target.id == @actor.id

        @actor.profile_actions.find_or_create_by!(target: target, action_type: "dismiss")
        render json: { success: true, dismissed_user_id: target.id.to_s }
      end

      # DELETE /api/v1/brindes/dismiss
      def restore_dismissed
        if params[:target_user_id].present?
          @actor.profile_actions.dismissals.where(target_id: params[:target_user_id]).delete_all
        else
          @actor.profile_actions.dismissals.delete_all
        end
        render json: { success: true }
      end

      # POST /api/v1/safety/action
      def safety_action
        target = User.find_by(id: params[:target_user_id])
        action_type = params[:action_type].to_s.downcase
        return render json: { success: false, error: "Usuário não encontrado" }, status: :not_found unless target
        return render json: { success: false, error: "Tipo de ação inválido" }, status: :unprocessable_entity unless %w[block report mute].include?(action_type)
        return render json: { success: false, error: "Ação inválida" }, status: :unprocessable_entity if target.id == @actor.id

        record = @actor.profile_actions.find_or_initialize_by(target: target, action_type: action_type)
        record.reason = params[:reason].to_s.truncate(500) if params[:reason].present?
        record.save!

        Brinde.remove_between!(actor: @actor, target: target) if action_type == "block"

        render json: {
          success: true,
          action_type: action_type,
          target_user_id: target.id.to_s,
          message: safety_message_for(action_type, target.name.split(" ").first)
        }
      end

      private

      def require_actor!
        @actor = current_user
        @actor ||= User.first unless Rails.env.production?
        return if @actor

        render json: { success: false, error: "Faça login para continuar" }, status: :unauthorized
      end

      def serialize_user(u, timestamp)
        dist = @actor.distance_to_coords(u.latitude, u.longitude) || (u.radius_meters || 250)
        {
          id: u.id.to_s,
          name: u.name,
          username: u.formatted_username,
          avatar: u.display_avatar,
          age: u.age || 24,
          bio: u.bio,
          vibe: u.vibe,
          intent: u.intentions,
          verified: u.verified?,
          online: u.online_now?,
          distance_meters: dist,
          timestamp: timestamp&.iso8601
        }
      end

      def safety_message_for(action_type, first_name)
        case action_type
        when "block" then "🚫 #{first_name} foi bloqueado(a) e não aparecerá mais para você."
        when "report" then "🚩 Denúncia registrada com segurança. Nossa equipe irá analisar."
        when "mute" then "🔕 Notificações de #{first_name} silenciadas."
        else "Ação registrada."
        end
      end
    end
  end
end
