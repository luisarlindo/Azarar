class BoostsController < ApplicationController
  protect_from_forgery with: :null_session, if: -> { request.format.json? || request.content_type =~ /json/ }
  before_action :set_current_user_or_guest

  # POST /boosts or POST /api/v1/activate_boost
  def create
    tier = (params[:tier] || params[:boost_tier] || 2).to_i
    @user.activate_boost!(tier)

    tier_info = @user.boost_tier_info

    render json: {
      success: true,
      message: "⚡ Flash Boost (#{tier_info[:name]}) ativado com sucesso!",
      boost: {
        active: @user.boost_active?,
        tier: @user.boost_tier,
        tier_name: tier_info[:name],
        badge: tier_info[:badge],
        aura: tier_info[:aura],
        expires_at: @user.boost_expires_at,
        remaining_seconds: @user.boost_remaining_seconds,
        views_count: @user.boost_views_count,
        radius_meters: tier_info[:radius_meters],
        unlimited_cheers: @user.boost_tier >= 2
      },
      user: {
        id: @user.id,
        name: @user.name,
        avatar_url: @user.display_avatar
      }
    }
  end

  # POST /api/v1/overboost
  def overboost
    @user.overboost!
    tier_info = @user.boost_tier_info || User::BOOST_TIERS[2]

    render json: {
      success: true,
      message: "👑 Você recuperou o Topo #1 da noite com bônus de 15 minutos!",
      boost: {
        active: @user.boost_active?,
        tier: @user.boost_tier,
        tier_name: tier_info[:name],
        badge: tier_info[:badge],
        aura: tier_info[:aura],
        expires_at: @user.boost_expires_at,
        remaining_seconds: @user.boost_remaining_seconds,
        views_count: @user.boost_views_count,
        unlimited_cheers: true
      }
    }
  end

  # GET /api/v1/boost_status
  def show
    if @user.boost_active?
      tier_info = @user.boost_tier_info
      render json: {
        active: true,
        tier: @user.boost_tier,
        tier_name: tier_info[:name],
        badge: tier_info[:badge],
        remaining_seconds: @user.boost_remaining_seconds,
        views_count: @user.boost_views_count,
        unlimited_cheers: @user.boost_tier >= 2
      }
    else
      render json: {
        active: false,
        remaining_seconds: 0,
        views_count: 0
      }
    end
  end

  private

  def set_current_user_or_guest
    @user = current_user || User.first
    unless @user
      render json: { error: "Usuário não autenticado" }, status: :unauthorized
    end
  end
end
