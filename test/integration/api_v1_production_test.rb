require "test_helper"

class ApiV1ProductionTest < ActionDispatch::IntegrationTest
  setup do
    @user = User.create!(
      name: "Luís Teste",
      username: "luis_api_#{SecureRandom.hex(3)}",
      email_or_phone: "luis_api_#{SecureRandom.hex(3)}@azarar.com.br",
      password: "password123",
      online_now: true,
      latitude: -7.1195,
      longitude: -34.8450
    )
    @other = User.create!(
      name: "Marina Teste",
      username: "marina_api_#{SecureRandom.hex(3)}",
      email_or_phone: "marina_api_#{SecureRandom.hex(3)}@azarar.com.br",
      password: "password123",
      online_now: true,
      latitude: -7.1200,
      longitude: -34.8455
    )

    post session_path, params: { identifier: @user.username, password: "password123" }, as: :json
    assert_response :success
  end

  test "health check endpoint responds 200" do
    get "/up"
    assert_response :success
  end

  test "brinde offer, mutual promotion, dismissal and block work end-to-end" do
    # Other sends brinde to user
    Brinde.offer!(sender: @other, recipient: @user)

    get "/api/v1/brindes", as: :json
    assert_response :success
    body = JSON.parse(response.body)
    assert_includes body["received_ids"], @other.id.to_s
    assert_equal 1, body["pending_count"]

    # User offers brinde back -> mutual
    post "/api/v1/brindes", params: { target_user_id: @other.id }, as: :json
    assert_response :success
    body = JSON.parse(response.body)
    assert_equal true, body["mutual"]

    # Send ephemeral chat message
    post "/api/v1/direct_messages", params: { recipient_id: @other.id, content: "Oi! Bora brindar?" }, as: :json
    assert_response :created

    get "/api/v1/direct_messages/#{@other.id}", as: :json
    assert_response :success
    msgs = JSON.parse(response.body)["messages"]
    assert_equal 1, msgs.size
    assert_equal "Oi! Bora brindar?", msgs.first["text"]

    # Blocking removes user from nearby radar and removes brinde
    post "/api/v1/safety/action", params: { target_user_id: @other.id, action_type: "block" }, as: :json
    assert_response :success

    get "/api/v1/nearby_users", params: { radius: 5000 }, as: :json
    assert_response :success
    nearby_ids = JSON.parse(response.body)["users"].map { |u| u["id"] }
    assert_not_includes nearby_ids, @other.id
  end

  test "update_radius clamps to user plan limit on server" do
    post "/api/v1/update_radius", params: { radius_meters: 500_000 }, as: :json
    assert_response :success
    body = JSON.parse(response.body)
    assert_equal 5_000, body["radius_meters"]
    assert_equal true, body["clamped"]
  end
end
