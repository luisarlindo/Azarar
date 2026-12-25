require "test_helper"

class BrindeTest < ActiveSupport::TestCase
  setup do
    @alice = User.create!(
      name: "Alice Silva",
      username: "alice_test_#{SecureRandom.hex(3)}",
      email_or_phone: "alice_#{SecureRandom.hex(3)}@azarar.com.br",
      password: "password123",
      online_now: true
    )
    @bob = User.create!(
      name: "Bob Souza",
      username: "bob_test_#{SecureRandom.hex(3)}",
      email_or_phone: "bob_#{SecureRandom.hex(3)}@azarar.com.br",
      password: "password123",
      online_now: true
    )
  end

  test "offering a brinde creates a pending sent brinde" do
    res = Brinde.offer!(sender: @alice, recipient: @bob)
    assert_equal false, res[:mutual]
    assert_equal "sent", res[:brinde].status
    assert_nil res[:brinde].reciprocated_at
  end

  test "reciprocal brinde promotes both records to mutual match" do
    Brinde.offer!(sender: @alice, recipient: @bob)
    res = Brinde.offer!(sender: @bob, recipient: @alice)

    assert_equal true, res[:mutual]
    assert_equal "mutual", res[:brinde].status
    assert_not_nil res[:brinde].reciprocated_at
    assert_equal "mutual", Brinde.find_by!(sender: @alice, recipient: @bob).status
  end

  test "cannot offer a brinde to self" do
    assert_raises(ArgumentError) do
      Brinde.offer!(sender: @alice, recipient: @alice)
    end
  end

  test "remove_between marks both directions as removed" do
    Brinde.offer!(sender: @alice, recipient: @bob)
    Brinde.offer!(sender: @bob, recipient: @alice)
    Brinde.remove_between!(actor: @alice, target: @bob)

    assert_equal 0, Brinde.active.where(sender: [@alice, @bob], recipient: [@alice, @bob]).count
  end
end
