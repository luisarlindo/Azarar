# frozen_string_literal: true

class LocationsController < ApplicationController
  protect_from_forgery with: :null_session, if: -> { request.format.json? || request.content_type =~ /json/ }

  MAX_GLOBAL_RADIUS = 1_000_000

  def update
    user = resolve_actor
    lat = params[:latitude].to_f
    lng = params[:longitude].to_f
    max_allowed = user ? user.max_radar_distance : 5_000
    requested = (params[:radius_meters] || params[:radius] || user&.radius_meters || 5_000).to_i
    radius = requested.clamp(50, [max_allowed, MAX_GLOBAL_RADIUS].min)

    if lat.nonzero? && lng.nonzero? && user
      user.update(latitude: lat, longitude: lng, radius_meters: radius, online_now: true)
    elsif user && (params[:radius_meters].present? || params[:radius].present?)
      user.update(radius_meters: radius)
    end

    render json: {
      success: true,
      latitude: user&.latitude,
      longitude: user&.longitude,
      radius_meters: user&.radius_meters || radius,
      max_radius_meters: max_allowed,
      online_now: user&.online_now
    }
  end

  def update_radius
    user = resolve_actor
    max_allowed = user ? user.max_radar_distance : 5_000
    requested = params[:radius_meters].to_i
    radius = requested.clamp(50, [max_allowed, MAX_GLOBAL_RADIUS].min)
    user&.update(radius_meters: radius)

    render json: {
      success: true,
      radius_meters: radius,
      max_radius_meters: max_allowed,
      clamped: requested > max_allowed
    }
  end

  def nearby
    user = resolve_actor
    max_allowed = user ? user.max_radar_distance : 5_000
    requested = (params[:radius] || params[:radius_meters] || user&.radius_meters || 5_000).to_i
    radius = requested.clamp(50, [max_allowed, MAX_GLOBAL_RADIUS].min)

    user_lat = params[:latitude].present? ? params[:latitude].to_f : user&.latitude
    user_lng = params[:longitude].present? ? params[:longitude].to_f : user&.longitude

    hidden_ids = ProfileAction.hidden_user_ids_for(user)
    excluded_ids = ([user&.id] + hidden_ids).compact.uniq

    users = User.online.includes(:avatar_image_attachment).where.not(id: excluded_ids)
    nearby_users = users.map do |u|
      dist = if user_lat && user_lng && u.latitude && u.longitude
               (Geocoder::Calculations.distance_between([user_lat, user_lng], [u.latitude, u.longitude], units: :km) * 1000.0).round
             end

      next if dist && dist > radius

      display_dist = dist || (u.radius_meters || 350)
      b_active = u.boost_active?
      b_tier = b_active ? u.boost_tier.to_i : 0
      {
        id: u.id,
        name: u.name,
        username: u.formatted_username,
        avatar: u.display_avatar,
        age: u.age || 24,
        bio: u.bio,
        vibe: u.vibe || "🍹 No balcão do bar",
        intent: u.intentions || "Relacionamento Sério",
        distance_meters: display_dist,
        distance_label: display_dist >= 1000 ? "#{(display_dist / 1000.0).round(1).to_s.tr('.', ',')} km" : "#{display_dist} m",
        verified: u.verified?,
        online: u.online_now?,
        boost_active: b_active,
        boost_tier: b_tier,
        boost_badge: u.boost_tier_info&.dig(:badge)
      }
    end.compact.sort_by { |item| [-item[:boost_tier], item[:distance_meters]] }

    render json: {
      success: true,
      user_coordinates: user_lat && user_lng ? { latitude: user_lat, longitude: user_lng } : nil,
      radius_meters: radius,
      max_radius_meters: max_allowed,
      count: nearby_users.size,
      users: nearby_users
    }
  end

  private

  def resolve_actor
    current_user || (Rails.env.production? ? nil : (User.find_by(id: params[:user_id]) || User.first))
  end
end
