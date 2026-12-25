class CreateBrindesAndProfileActions < ActiveRecord::Migration[8.1]
  def change
    create_table :brindes do |t|
      t.references :sender, null: false, foreign_key: { to_table: :users }
      t.references :recipient, null: false, foreign_key: { to_table: :users }
      t.string :status, null: false, default: "sent"
      t.datetime :reciprocated_at

      t.timestamps
    end

    add_index :brindes, [:sender_id, :recipient_id], unique: true
    add_index :brindes, [:recipient_id, :status]
    add_index :brindes, [:sender_id, :status]

    create_table :profile_actions do |t|
      t.references :actor, null: false, foreign_key: { to_table: :users }
      t.references :target, null: false, foreign_key: { to_table: :users }
      t.string :action_type, null: false
      t.text :reason

      t.timestamps
    end

    add_index :profile_actions, [:actor_id, :target_id, :action_type], unique: true, name: "idx_profile_actions_unique"
    add_index :profile_actions, [:actor_id, :action_type]

    add_index :direct_messages, [:sender_id, :recipient_id, :created_at], name: "idx_direct_messages_conversation"
  end
end
