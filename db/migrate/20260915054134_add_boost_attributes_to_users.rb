class AddBoostAttributesToUsers < ActiveRecord::Migration[8.1]
  def change
    add_column :users, :boost_tier, :integer, default: 0, null: false
    add_column :users, :boost_expires_at, :datetime
    add_column :users, :boost_activated_at, :datetime
    add_column :users, :boost_views_count, :integer, default: 0, null: false

    add_index :users, [:boost_tier, :boost_expires_at]
  end
end
