# This file is auto-generated from the current state of the database. Instead
# of editing this file, please use the migrations feature of Active Record to
# incrementally modify your database, and then regenerate this schema definition.
#
# This file is the source Rails uses to define your schema when running `bin/rails
# db:schema:load`. When creating a new database, `bin/rails db:schema:load` tends to
# be faster and is potentially less error prone than running all of your
# migrations from scratch. Old migrations may fail to apply correctly if those
# migrations use external dependencies or application code.
#
# It's strongly recommended that you check this file into your version control system.

ActiveRecord::Schema[8.1].define(version: 2026_12_25_204600) do
  create_table "active_storage_attachments", force: :cascade do |t|
    t.bigint "blob_id", null: false
    t.datetime "created_at", null: false
    t.string "name", null: false
    t.bigint "record_id", null: false
    t.string "record_type", null: false
    t.index ["blob_id"], name: "index_active_storage_attachments_on_blob_id"
    t.index ["record_type", "record_id", "name", "blob_id"], name: "index_active_storage_attachments_uniqueness", unique: true
  end

  create_table "active_storage_blobs", force: :cascade do |t|
    t.bigint "byte_size", null: false
    t.string "checksum"
    t.string "content_type"
    t.datetime "created_at", null: false
    t.string "filename", null: false
    t.string "key", null: false
    t.text "metadata"
    t.string "service_name", null: false
    t.index ["key"], name: "index_active_storage_blobs_on_key", unique: true
  end

  create_table "active_storage_variant_records", force: :cascade do |t|
    t.bigint "blob_id", null: false
    t.string "variation_digest", null: false
    t.index ["blob_id", "variation_digest"], name: "index_active_storage_variant_records_uniqueness", unique: true
  end

  create_table "brindes", force: :cascade do |t|
    t.datetime "created_at", null: false
    t.integer "recipient_id", null: false
    t.datetime "reciprocated_at"
    t.integer "sender_id", null: false
    t.string "status", default: "sent", null: false
    t.datetime "updated_at", null: false
    t.index ["recipient_id", "status"], name: "index_brindes_on_recipient_id_and_status"
    t.index ["recipient_id"], name: "index_brindes_on_recipient_id"
    t.index ["sender_id", "recipient_id"], name: "index_brindes_on_sender_id_and_recipient_id", unique: true
    t.index ["sender_id", "status"], name: "index_brindes_on_sender_id_and_status"
    t.index ["sender_id"], name: "index_brindes_on_sender_id"
  end

  create_table "checkins", force: :cascade do |t|
    t.boolean "active", default: true, null: false
    t.datetime "created_at", null: false
    t.datetime "expires_at"
    t.datetime "updated_at", null: false
    t.integer "user_id", null: false
    t.integer "venue_id", null: false
    t.index ["user_id", "active"], name: "index_checkins_on_user_id_and_active"
    t.index ["user_id"], name: "index_checkins_on_user_id"
    t.index ["venue_id", "active"], name: "index_checkins_on_venue_id_and_active"
    t.index ["venue_id"], name: "index_checkins_on_venue_id"
  end

  create_table "direct_messages", force: :cascade do |t|
    t.text "content", null: false
    t.datetime "created_at", null: false
    t.datetime "read_at"
    t.integer "recipient_id", null: false
    t.integer "sender_id", null: false
    t.datetime "updated_at", null: false
    t.index ["recipient_id"], name: "index_direct_messages_on_recipient_id"
    t.index ["sender_id", "recipient_id", "created_at"], name: "idx_direct_messages_conversation"
    t.index ["sender_id"], name: "index_direct_messages_on_sender_id"
  end

  create_table "likes", force: :cascade do |t|
    t.datetime "created_at", null: false
    t.integer "post_id", null: false
    t.datetime "updated_at", null: false
    t.integer "user_id", null: false
    t.index ["post_id"], name: "index_likes_on_post_id"
    t.index ["user_id", "post_id"], name: "index_likes_on_user_id_and_post_id", unique: true
    t.index ["user_id"], name: "index_likes_on_user_id"
  end

  create_table "mural_messages", force: :cascade do |t|
    t.text "content", null: false
    t.datetime "created_at", null: false
    t.float "latitude"
    t.float "longitude"
    t.integer "radius_meters", default: 500
    t.datetime "updated_at", null: false
    t.integer "user_id", null: false
    t.index ["user_id"], name: "index_mural_messages_on_user_id"
  end

  create_table "payments", force: :cascade do |t|
    t.integer "amount_cents", default: 0, null: false
    t.datetime "created_at", null: false
    t.datetime "expires_at"
    t.string "external_id"
    t.string "gateway", default: "mercadopago"
    t.string "item_type", default: "boost", null: false
    t.text "metadata_info"
    t.datetime "paid_at"
    t.string "payment_method", default: "pix"
    t.text "qr_code"
    t.text "qr_code_base64"
    t.string "status", default: "pending", null: false
    t.string "ticket_url"
    t.string "tier", default: "2"
    t.datetime "updated_at", null: false
    t.integer "user_id", null: false
    t.index ["external_id"], name: "index_payments_on_external_id"
    t.index ["status", "expires_at"], name: "index_payments_on_status_and_expires_at"
    t.index ["user_id", "status"], name: "index_payments_on_user_id_and_status"
    t.index ["user_id"], name: "index_payments_on_user_id"
  end

  create_table "posts", force: :cascade do |t|
    t.text "caption"
    t.datetime "created_at", null: false
    t.string "image_url"
    t.integer "likes_count", default: 0, null: false
    t.datetime "updated_at", null: false
    t.integer "user_id", null: false
    t.index ["user_id"], name: "index_posts_on_user_id"
  end

  create_table "profile_actions", force: :cascade do |t|
    t.string "action_type", null: false
    t.integer "actor_id", null: false
    t.datetime "created_at", null: false
    t.text "reason"
    t.integer "target_id", null: false
    t.datetime "updated_at", null: false
    t.index ["actor_id", "action_type"], name: "index_profile_actions_on_actor_id_and_action_type"
    t.index ["actor_id", "target_id", "action_type"], name: "idx_profile_actions_unique", unique: true
    t.index ["actor_id"], name: "index_profile_actions_on_actor_id"
    t.index ["target_id"], name: "index_profile_actions_on_target_id"
  end

  create_table "subscriptions", force: :cascade do |t|
    t.datetime "created_at", null: false
    t.datetime "expires_at"
    t.string "gateway_transaction_id"
    t.text "metadata"
    t.string "payment_method", default: "manual"
    t.string "plan_tier", default: "free", null: false
    t.integer "price_cents", default: 0, null: false
    t.datetime "starts_at"
    t.string "status", default: "active", null: false
    t.datetime "updated_at", null: false
    t.integer "user_id", null: false
    t.index ["gateway_transaction_id"], name: "index_subscriptions_on_gateway_transaction_id"
    t.index ["user_id", "status"], name: "index_subscriptions_on_user_id_and_status"
    t.index ["user_id"], name: "index_subscriptions_on_user_id"
  end

  create_table "users", force: :cascade do |t|
    t.string "avatar_url"
    t.text "bio"
    t.date "birthdate"
    t.datetime "boost_activated_at"
    t.datetime "boost_expires_at"
    t.integer "boost_tier", default: 0, null: false
    t.integer "boost_views_count", default: 0, null: false
    t.datetime "created_at", null: false
    t.integer "current_venue_id"
    t.string "email_or_phone", null: false
    t.text "face_scan_data"
    t.float "face_similarity_score"
    t.string "intentions"
    t.float "latitude"
    t.float "longitude"
    t.string "name", null: false
    t.boolean "online_now", default: false, null: false
    t.string "password_digest", null: false
    t.string "plan", default: "free", null: false
    t.datetime "plan_expires_at"
    t.text "preferences"
    t.integer "radius_meters", default: 500, null: false
    t.datetime "updated_at", null: false
    t.string "username", null: false
    t.boolean "verified", default: false, null: false
    t.datetime "verified_at"
    t.string "vibe", default: "🍹 No balcão do bar"
    t.index ["boost_tier", "boost_expires_at"], name: "index_users_on_boost_tier_and_boost_expires_at"
    t.index ["current_venue_id"], name: "index_users_on_current_venue_id"
    t.index ["email_or_phone"], name: "index_users_on_email_or_phone", unique: true
    t.index ["latitude", "longitude"], name: "index_users_on_latitude_and_longitude"
    t.index ["online_now", "latitude", "longitude"], name: "index_users_on_online_and_coordinates"
    t.index ["plan"], name: "index_users_on_plan"
    t.index ["username"], name: "index_users_on_username", unique: true
  end

  create_table "venues", force: :cascade do |t|
    t.string "address"
    t.string "billing_cycle", default: "monthly", null: false
    t.string "card_brand"
    t.string "card_last_four"
    t.string "category", default: "bar", null: false
    t.integer "checkins_count", default: 0, null: false
    t.string "city", default: "João Pessoa"
    t.string "cnpj"
    t.string "cover_image_url"
    t.string "cpf"
    t.datetime "created_at", null: false
    t.text "description"
    t.text "gallery_images"
    t.text "gallery_videos"
    t.string "instagram"
    t.boolean "is_blocked", default: false, null: false
    t.boolean "is_partner", default: false, null: false
    t.float "latitude"
    t.string "logo_url"
    t.float "longitude"
    t.integer "max_photos", default: 1, null: false
    t.integer "max_videos", default: 1, null: false
    t.string "name", null: false
    t.string "neighborhood"
    t.datetime "next_billing_at"
    t.string "opening_hours"
    t.string "owner_name"
    t.string "partner_tier", default: "organic", null: false
    t.text "perk_description"
    t.string "perk_title"
    t.string "phone"
    t.string "slug", null: false
    t.integer "stars_tier", default: 1, null: false
    t.string "state", default: "PB"
    t.string "subscription_status", default: "active", null: false
    t.datetime "updated_at", null: false
    t.datetime "verified_at"
    t.string "vibe"
    t.index ["is_blocked"], name: "index_venues_on_is_blocked"
    t.index ["is_partner", "partner_tier"], name: "index_venues_on_is_partner_and_partner_tier"
    t.index ["latitude", "longitude"], name: "index_venues_on_latitude_and_longitude"
    t.index ["slug"], name: "index_venues_on_slug", unique: true
    t.index ["stars_tier"], name: "index_venues_on_stars_tier"
    t.index ["subscription_status"], name: "index_venues_on_subscription_status"
  end

  add_foreign_key "active_storage_attachments", "active_storage_blobs", column: "blob_id"
  add_foreign_key "active_storage_variant_records", "active_storage_blobs", column: "blob_id"
  add_foreign_key "brindes", "users", column: "recipient_id"
  add_foreign_key "brindes", "users", column: "sender_id"
  add_foreign_key "checkins", "users"
  add_foreign_key "checkins", "venues"
  add_foreign_key "direct_messages", "users", column: "recipient_id"
  add_foreign_key "direct_messages", "users", column: "sender_id"
  add_foreign_key "likes", "posts"
  add_foreign_key "likes", "users"
  add_foreign_key "mural_messages", "users"
  add_foreign_key "payments", "users"
  add_foreign_key "posts", "users"
  add_foreign_key "profile_actions", "users", column: "actor_id"
  add_foreign_key "profile_actions", "users", column: "target_id"
  add_foreign_key "subscriptions", "users"
end
