require "test_helper"

class UserPlanTest < ActiveSupport::TestCase
  setup do
    @user = User.create!(
      name: "Carlos Lima",
      username: "carlos_#{SecureRandom.hex(3)}",
      email_or_phone: "carlos_#{SecureRandom.hex(3)}@azarar.com.br",
      password: "password123"
    )
  end

  test "free plan enforces 5km max radius" do
    assert_equal "free", @user.current_plan
    assert_equal 5_000, @user.max_radar_distance
    assert @user.can_access_radius?(5_000)
    assert_not @user.can_access_radius?(20_000)
  end

  test "upgrading plan unlocks matching radius tiers" do
    assert @user.upgrade_to_plan!("bronze")
    assert_equal 20_000, @user.max_radar_distance
    assert @user.can_access_radius?(20_000)
    assert_not @user.can_access_radius?(50_000)

    assert @user.upgrade_to_plan!("platina")
    assert_equal 1_000_000, @user.max_radar_distance
    assert @user.can_access_radius?(1_000_000)
  end

  test "profile completion reflects filled fields" do
    base = @user.profile_completion_percentage
    @user.update!(bio: "Gosto de viajar, música boa e novas conexões!", verified: true, intentions: "Relacionamento Sério")
    assert @user.profile_completion_percentage > base
  end
end
