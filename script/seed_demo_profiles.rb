# frozen_string_literal: true

# Popula perfis realistas e variados dentro de 0 a 5 km do usuário principal (Sousa, PB)
# para demonstrar rolagem independente nas 3 colunas: BRINDAR | BRINDADO | BRINDE MÚTUO.

main_user = User.find_by(username: "luis") || User.first
abort("Nenhum usuário encontrado no banco.") unless main_user

base_lat = -6.7652
base_lng = -38.2292
main_user.update!(latitude: base_lat, longitude: base_lng, online_now: true)

# Evita que a conta secundária duplicada do próprio Luis apareça nas colunas
dup_luis = User.find_by(username: "luisarlindo")
if dup_luis && dup_luis.id != main_user.id
  dup_luis.update!(online_now: false)
  Brinde.where(sender_id: [main_user.id, dup_luis.id], recipient_id: [main_user.id, dup_luis.id]).delete_all
end

# Limpa brindes/dismiss antigos do usuário principal para montar um cenário limpo e rico
Brinde.where("sender_id = :id OR recipient_id = :id", id: main_user.id).delete_all
ProfileAction.where(actor_id: main_user.id, action_type: "dismiss").delete_all

PROFILES = [
  # --- COLUNA 1: BRINDAR (8 perfis disponíveis para descoberta e rolagem) ---
  {
    bucket: :brindar,
    username: "amanda_sousa",
    name: "Amanda Bezerra",
    birthdate: Date.new(2001, 7, 14),
    bio: "Café forte, boa conversa e música ao vivo no fim de semana.",
    intentions: "Algo sério",
    vibe: "🍸 Curtindo drinks",
    dlat: 0.0016, dlng: 0.0019, # ~270 m
    avatar_url: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=500&auto=format&fit=crop&q=80"
  },
  {
    bucket: :brindar,
    username: "carol_silva",
    name: "Carolina Silva",
    birthdate: Date.new(2000, 8, 20),
    bio: "Apaixonada por viagens, praia e bons restaurantes.",
    intentions: "Conhecer pessoas",
    vibe: "✨ Livre para conversar",
    dlat: 0.0032, dlng: -0.0021, # ~420 m
    avatar_url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=80"
  },
  {
    bucket: :brindar,
    username: "ju_mendes",
    name: "Juliana Mendes",
    birthdate: Date.new(2001, 3, 25),
    bio: "Treino de manhã, vinho à noite e risada fácil.",
    intentions: "Algo sério",
    vibe: "🍷 Tomando um vinho",
    dlat: -0.0048, dlng: 0.0031, # ~630 m
    avatar_url: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=500&auto=format&fit=crop&q=80"
  },
  {
    bucket: :brindar,
    username: "camila_rocha",
    name: "Camila Rocha",
    birthdate: Date.new(2002, 4, 11),
    bio: "Arquiteta, fã de sunset e boas conversas sem pressa.",
    intentions: "Conhecer pessoas",
    vibe: "🥂 Aberta a um brinde",
    dlat: 0.0074, dlng: 0.0042, # ~950 m
    avatar_url: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=500&auto=format&fit=crop&q=80"
  },
  {
    bucket: :brindar,
    username: "fernanda_lima",
    name: "Fernanda Lima",
    birthdate: Date.new(1999, 10, 5),
    bio: "Médica, amante de gastronomia e shows ao vivo.",
    intentions: "Algo sério",
    vibe: "🎵 Curtindo o som",
    dlat: -0.0095, dlng: -0.0062, # ~1,3 km
    avatar_url: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=500&auto=format&fit=crop&q=80"
  },
  {
    bucket: :brindar,
    username: "lucas_almeida",
    name: "Lucas Almeida",
    birthdate: Date.new(1998, 2, 19),
    bio: "Empreendedor, corrida na orla e música eletrônica.",
    intentions: "Conhecer pessoas",
    vibe: "🔥 Animado hoje",
    dlat: 0.0140, dlng: -0.0085, # ~1,8 km
    avatar_url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&auto=format&fit=crop&q=80"
  },
  {
    bucket: :brindar,
    username: "bianca_torres",
    name: "Bianca Torres",
    birthdate: Date.new(2003, 1, 28),
    bio: "Design, fotografia e café gelado em qualquer hora.",
    intentions: "Aventura",
    vibe: "✨ Livre para conversar",
    dlat: -0.0185, dlng: 0.0110, # ~2,4 km
    avatar_url: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=500&auto=format&fit=crop&q=80"
  },
  {
    bucket: :brindar,
    username: "helena_duarte",
    name: "Helena Duarte",
    birthdate: Date.new(2000, 6, 9),
    bio: "Energia boa, samba de raiz e novos lugares.",
    intentions: "Algo sério",
    vibe: "🍸 No clima de sexta",
    dlat: 0.0250, dlng: 0.0155, # ~3,3 km
    avatar_url: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=500&auto=format&fit=crop&q=80"
  },

  # --- COLUNA 2: BRINDADO (6 perfis que já enviaram brinde para você) ---
  {
    bucket: :brindado,
    username: "maria_clara",
    name: "Maria Clara",
    birthdate: Date.new(2002, 5, 18),
    bio: "Adoro gente bem-humorada e com papo inteligente.",
    intentions: "Algo sério",
    vibe: "🥂 Já mandei um brinde",
    dlat: 0.0012, dlng: -0.0011, # ~180 m
    avatar_url: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&auto=format&fit=crop&q=80"
  },
  {
    bucket: :brindado,
    username: "isabela_nunes",
    name: "Isabela Nunes",
    birthdate: Date.new(2002, 11, 3),
    bio: "Curto música boa, drinks autorais e boas risadas.",
    intentions: "Conhecer pessoas",
    vibe: "✨ Online agora",
    dlat: -0.0029, dlng: 0.0020, # ~390 m
    avatar_url: "https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?w=500&auto=format&fit=crop&q=80"
  },
  {
    bucket: :brindado,
    username: "gabriel_c",
    name: "Gabriel Costa",
    birthdate: Date.new(1997, 11, 10),
    bio: "Música, gastronomia e viagens de última hora.",
    intentions: "Conhecer pessoas",
    vibe: "🔥 Por perto",
    dlat: 0.0055, dlng: 0.0028, # ~680 m
    avatar_url: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&auto=format&fit=crop&q=80"
  },
  {
    bucket: :brindado,
    username: "renata_viana",
    name: "Renata Viana",
    birthdate: Date.new(2000, 9, 12),
    bio: "Advogada, apaixonada por viagens e jantares especiais.",
    intentions: "Algo sério",
    vibe: "🍷 Curtindo a noite",
    dlat: -0.0082, dlng: -0.0044, # ~1,0 km
    avatar_url: "https://images.unsplash.com/photo-1524250502761-1ac6f2e30d43?w=500&auto=format&fit=crop&q=80"
  },
  {
    bucket: :brindado,
    username: "beatriz_castro",
    name: "Beatriz Castro",
    birthdate: Date.new(2001, 12, 1),
    bio: "Moda, fotografia e uma boa companhia pra conversar.",
    intentions: "Aventura",
    vibe: "🍸 No clima de festa",
    dlat: 0.0132, dlng: -0.0070, # ~1,7 km
    avatar_url: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=500&auto=format&fit=crop&q=80"
  },
  {
    bucket: :brindado,
    username: "rafael_souza",
    name: "Rafael Souza",
    birthdate: Date.new(1999, 4, 22),
    bio: "Engenheiro, crossfit e cerveja artesanal.",
    intentions: "Conhecer pessoas",
    vibe: "🥂 Pronto pro brinde",
    dlat: -0.0190, dlng: 0.0130, # ~2,5 km
    avatar_url: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=500&auto=format&fit=crop&q=80"
  },

  # --- COLUNA 3: BRINDE MÚTUO (6 perfis com brinde mútuo confirmado e chat liberado) ---
  {
    bucket: :mutuo,
    username: "lara_oficial",
    name: "Lara Medeiros",
    birthdate: Date.new(2002, 2, 14),
    bio: "Amo gente autêntica, bons drinks e conversas que rendem horas.",
    intentions: "Algo sério",
    vibe: "💞 Brinde mútuo ativo",
    dlat: 0.0022, dlng: 0.0018, # ~310 m
    avatar_url: "/images/profiles/lara/lara_hero.jpg"
  },
  {
    bucket: :mutuo,
    username: "sofia_martins",
    name: "Sofia Martins",
    birthdate: Date.new(2001, 6, 30),
    bio: "Vinho seco, música boa e zero joguinhos.",
    intentions: "Algo sério",
    vibe: "✨ Online no chat",
    dlat: -0.0038, dlng: -0.0024, # ~500 m
    avatar_url: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=500&auto=format&fit=crop&q=80"
  },
  {
    bucket: :mutuo,
    username: "larissa_alves",
    name: "Larissa Alves",
    birthdate: Date.new(2002, 8, 7),
    bio: "Sorriso fácil, adoro praia, pagode e conhecer gente leve.",
    intentions: "Conhecer pessoas",
    vibe: "🍸 No clima de brindar",
    dlat: 0.0068, dlng: -0.0039, # ~870 m
    avatar_url: "https://images.unsplash.com/photo-1517365830460-955ce3ccd263?w=500&auto=format&fit=crop&q=80"
  },
  {
    bucket: :mutuo,
    username: "bruno_henrique",
    name: "Bruno Oliveira",
    birthdate: Date.new(1996, 9, 15),
    bio: "Piloto de fim de semana, churrasco e boas viagens.",
    intentions: "Conhecer pessoas",
    vibe: "🔥 Online agora",
    dlat: -0.0110, dlng: 0.0055, # ~1,4 km
    avatar_url: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=500&auto=format&fit=crop&q=80"
  },
  {
    bucket: :mutuo,
    username: "aline_freitas",
    name: "Aline Freitas",
    birthdate: Date.new(1998, 12, 20),
    bio: "Nutricionista, corrida de rua e bons cafés.",
    intentions: "Algo sério",
    vibe: "✨ Livre pra conversar",
    dlat: 0.0165, dlng: 0.0092, # ~2,1 km
    avatar_url: "https://images.unsplash.com/photo-1514315384763-ba401779410f?w=500&auto=format&fit=crop&q=80"
  },
  {
    bucket: :mutuo,
    username: "thiago_campos",
    name: "Thiago Campos",
    birthdate: Date.new(1999, 3, 8),
    bio: "Cinema, sushi e conexões verdadeiras.",
    intentions: "Algo sério",
    vibe: "🥂 Vamos brindar?",
    dlat: -0.0220, dlng: -0.0145, # ~2,9 km
    avatar_url: "https://images.unsplash.com/photo-1521119989659-a83eee488004?w=500&auto=format&fit=crop&q=80"
  }
].freeze

# Remove antigo perfil leticia_campos se existir para não duplicar foto
if (old_let = User.find_by(username: "leticia_campos"))
  Brinde.where("sender_id = :id OR recipient_id = :id", id: old_let.id).delete_all
  old_let.update!(online_now: false)
end

counts = { brindar: 0, brindado: 0, mutuo: 0 }

PROFILES.each_with_index do |p, idx|
  u = User.find_or_initialize_by(username: p[:username])
  u.name = p[:name]
  u.email_or_phone ||= "#{p[:username]}@azarar.demo"
  if u.new_record?
    u.password = "Azarar2026!"
    u.password_confirmation = "Azarar2026!"
  end
  u.birthdate = p[:birthdate]
  u.bio = p[:bio]
  u.intentions = p[:intentions]
  u.vibe = p[:vibe]
  u.online_now = true
  u.verified = true
  u.latitude = (base_lat + p[:dlat]).round(6)
  u.longitude = (base_lng + p[:dlng]).round(6)
  u.avatar_url = p[:avatar_url]
  u.avatar_image.purge if u.avatar_image.attached?
  u.save!

  # Garante ordem estável (os primeiros da lista aparecem no topo da coluna)
  ts = Time.current - idx.minutes
  case p[:bucket]
  when :brindado
    res = Brinde.offer!(sender: u, recipient: main_user)
    res[:brinde].update_columns(created_at: ts, updated_at: ts)
  when :mutuo
    Brinde.offer!(sender: u, recipient: main_user)
    res = Brinde.offer!(sender: main_user, recipient: u)
    Brinde.where(sender_id: [u.id, main_user.id], recipient_id: [u.id, main_user.id]).update_all(reciprocated_at: ts, updated_at: ts)
  end

  counts[p[:bucket]] += 1
end

puts "SEED_OK: brindar=#{counts[:brindar]} brindado=#{counts[:brindado]} mutuo=#{counts[:mutuo]} total_online=#{User.online.count}"
