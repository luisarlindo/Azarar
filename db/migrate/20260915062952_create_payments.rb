class CreatePayments < ActiveRecord::Migration[8.0]
  def change
    create_table :payments do |t|
      t.references :user, null: false, foreign_key: true
      t.string :item_type, null: false, default: 'boost'
      t.string :tier, default: '2'
      t.integer :amount_cents, null: false, default: 0
      t.string :status, null: false, default: 'pending'
      t.string :payment_method, default: 'pix'
      t.string :gateway, default: 'mercadopago'
      t.string :external_id
      t.text :qr_code
      t.text :qr_code_base64
      t.string :ticket_url
      t.datetime :expires_at
      t.datetime :paid_at
      t.text :metadata_info

      t.timestamps
    end

    add_index :payments, [:user_id, :status]
    add_index :payments, :external_id
    add_index :payments, [:status, :expires_at]
  end
end
