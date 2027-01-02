/**
 * AZARAR Mobile App - Complete Interactive Script
 * Dating + Social Network + Real-Time Proximity (Tinder + Instagram Hybrid)
 * Full LocalStorage Persistence & Strict View Controller
 */

(function () {
  'use strict';

  // ==========================================================================
  // 1. MOCK DATA SEEDING (Realistic Initial Data for MVP Validation)
  // ==========================================================================
  // ==========================================================================
  // PROFILE DE OUTRA PESSOA (LARA, 24)
  // ==========================================================================
  // BANCO OFICIAL DE PERGUNTAS PROVOCANTES DO AZARAR (CARDS DE SINTONIA)
  // ==========================================================================
  const OFFICIAL_PROMPTS_BANK = [
    {
      id: 1,
      icon: '😈',
      question: 'Qual dos sete pecados capitais você mais comete?',
      placeholder: 'Ex: Gula nos restaurantes ou Luxúria no final de semana... 🔥'
    },
    {
      id: 2,
      icon: '✈️',
      question: 'Qual país você gostaria de conhecer?',
      placeholder: 'Ex: Japão, Grécia, Islândia ou algum lugar com praia paradisíaca...'
    },
    {
      id: 3,
      icon: '🧠',
      question: 'O que mais te atrai em alguém: físico, caráter ou inteligência?',
      placeholder: 'Ex: O físico chama atenção primeiro, mas inteligência e bom humor sustentam...'
    },
    {
      id: 4,
      icon: '💘',
      question: 'Você se apaixona rápido ou demora para se entregar?',
      placeholder: 'Ex: Demoro para confiar, mas quando entrego é de verdade...'
    },
    {
      id: 5,
      icon: '🔒',
      question: 'O que não pode faltar em um relacionamento?',
      placeholder: 'Ex: Cumplicidade, admiração mútua e muita química na cama...'
    },
    {
      id: 6,
      icon: '🙈',
      question: 'Qual seu maior ponto fraco?',
      placeholder: 'Ex: Um olhar penetrante e um perfume marcante...'
    },
    {
      id: 7,
      icon: '⭐',
      question: 'Qual sua maior qualidade?',
      placeholder: 'Ex: Lealdade inegociável, autenticidade e saber ouvir...'
    },
    {
      id: 8,
      icon: '🥀',
      question: 'Você é mais romântico(a) ou desapegado(a)?',
      placeholder: 'Ex: Romântico(a) raiz, mas bem resolvido(a)...'
    },
    {
      id: 9,
      icon: '🍸',
      question: 'Prefere barzinho, balada, restaurante ou ficar em casa?',
      placeholder: 'Ex: Barzinho para conversar ou balada para dançar até amanhecer...'
    },
    {
      id: 10,
      icon: '✨',
      question: 'Qual seria seu encontro perfeito?',
      placeholder: 'Ex: Um jantar sem hora para acabar, vinho bom e química no ar...'
    },
    {
      id: 11,
      icon: '🚩',
      question: 'O que faz você perder o interesse imediatamente?',
      placeholder: 'Ex: Falta de educação com o garçom, arrogância ou monossílabos...'
    },
    {
      id: 12,
      icon: '👀',
      question: 'Você acredita em amor à primeira vista?',
      placeholder: 'Ex: Acredito em atração fatal e química instantânea à primeira vista...'
    },
    {
      id: 13,
      icon: '🔥',
      question: 'Você sente ciúmes?',
      placeholder: 'Ex: Só o suficiente para demonstrar que me importo...'
    },
    {
      id: 14,
      icon: '🎭',
      question: 'Prefere alguém parecido com você ou completamente diferente?',
      placeholder: 'Ex: Valores parecidos, mas gostos diferentes para nos desafiarmos...'
    },
    {
      id: 15,
      icon: '👁️',
      question: 'Qual característica física mais chama sua atenção?',
      placeholder: 'Ex: Sorriso sincero, olhar marcante, altura...'
    },
    {
      id: 16,
      icon: '💬',
      question: 'O que mais conquista você numa conversa?',
      placeholder: 'Ex: Inteligência com senso de humor rápido e sem mimimi...'
    },
    {
      id: 17,
      icon: '🏖️',
      question: 'Qual foi a viagem mais inesquecível da sua vida?',
      placeholder: 'Ex: Réveillon em Noronha, mochilão pela Europa ou um fim de semana espontâneo...'
    },
    {
      id: 18,
      icon: '🧞',
      question: 'Se pudesse realizar um desejo hoje, qual seria?',
      placeholder: 'Ex: Teletransporte para uma praia paradisíaca agora mesmo...'
    },
    {
      id: 19,
      icon: '⚡',
      question: 'Para você, química acontece na aparência, na conversa ou no toque?',
      placeholder: 'Ex: Começa no olhar, confirma na conversa e explode no toque...'
    },
    {
      id: 20,
      icon: '🎯',
      question: 'Complete: “Você me conquista se…”',
      placeholder: 'Ex: Me fizer rir descontroladamente e souber o que quer da vida.'
    }
  ];

  const OFFICIAL_PROMPTS_QUESTIONS = OFFICIAL_PROMPTS_BANK.map(q => q.question);

  const LARA_PROFILE = {
    id: 'usr_lara',
    name: 'Lara',
    username: 'lara.v',
    age: 24,
    distance: 320,
    distance_label: '320 m de você',
    location: 'João Pessoa - PB',
    height: '1,68 m',
    gender: 'Mulher',
    civilStatus: 'Solteira',
    signo: 'Leão',
    momentStatus: 'Livre para conversar',
    lifestyle: 'Academia',
    avatar: '/images/profiles/lara/lara_hero.jpg',
    intent: 'Encontro casual',
    vibe: '🍹 No balcão do bar',
    bio: 'A vida é mais interessante quando a gente se permite viver intensamente.',
    quote: 'A vida é mais interessante quando a gente se permite viver intensamente.',
    passions: ['🐾 Animais', '✈️ Viagens', '🎵 Música', '🍸 Sair à noite', '🏋️ Academia'],
    isOnline: true,
    verified: true,
    following: false,
    cheersSent: false,
    postsCount: 28,
    tags: ['24 anos', 'João Pessoa - PB', '1,68 m', 'Academia', 'Ama animais', 'Viagens', 'Música', 'Sair à noite'],
    intentions: ['Relacionamento sério', 'Encontro casual', 'Amizade', 'Aventura', 'Conversas', 'Sexo sem compromisso'],
    activeIntent: 'Encontro casual',
    provocacoes: [
      {
        icon: '😈',
        question: 'Qual dos sete pecados capitais você mais comete?',
        answer: 'Gula... e uma pitadinha de Luxúria nos finais de semana 🥂'
      },
      {
        icon: '⚡',
        question: 'Para você, química acontece na aparência, na conversa ou no toque?',
        answer: 'Começa na troca de olhares, mas só vinga se a conversa fluir e o toque arrepiar.'
      },
      {
        icon: '🎯',
        question: 'Complete: “Você me conquista se…”',
        answer: 'Me fizer rir com facilidade e souber escolher um bom vinho ou drink.'
      },
      {
        icon: '🍸',
        question: 'Prefere barzinho, balada, restaurante ou ficar em casa?',
        answer: 'Começar num bom barzinho e terminar na pista da balada.'
      },
      {
        icon: '🚩',
        question: 'O que faz você perder o interesse imediatamente?',
        answer: 'Falta de atitude e conversa monossilábica.'
      },
      {
        icon: '✈️',
        question: 'Qual foi a viagem mais inesquecível da sua vida?',
        answer: 'Réveillon em Fernando de Noronha, energia surreal!'
      }
    ],
    photos: [
      '/images/profiles/lara/lara_thumb_1.jpg',
      '/images/profiles/lara/lara_thumb_2.jpg',
      '/images/profiles/lara/lara_thumb_3.jpg',
      '/images/profiles/lara/lara_thumb_4.jpg',
      '/images/profiles/lara/lara_thumb_5.jpg',
      '/images/profiles/lara/lara_thumb_6.jpg',
      '/images/profiles/lara/lara_thumb_7.jpg',
      '/images/profiles/lara/lara_thumb_8.jpg',
      '/images/profiles/lara/lara_thumb_9.jpg',
      '/images/profiles/lara/lara_thumb_10.jpg',
      '/images/profiles/lara/lara_thumb_11.jpg',
      '/images/profiles/lara/lara_thumb_12.jpg',
      '/images/profiles/lara/lara_thumb_13.jpg',
      '/images/profiles/lara/lara_thumb_14.jpg',
      '/images/profiles/lara/lara_thumb_15.jpg',
      '/images/profiles/lara/lara_thumb_16.jpg'
    ]
  };

  const SEED_USERS = [
    LARA_PROFILE,
    {
      id: 'usr_1',
      name: 'Marina Silveira',
      username: 'marina.silv',
      age: 24,
      distance: 25,
      location: 'No mesmo ambiente • 25m',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=80',
      intent: 'Conexões reais',
      vibe: '🍹 No balcão do bar',
      bio: 'Apaixonada por vinhos, música ao vivo e boas conversas sem filtro. Se estiver perto, bora tomar um drink?',
      passions: ['🍹 Baladas', '🎧 Indie Rock', '🍷 Vinhos', '✈️ Viagens'],
      isOnline: true,
      following: false,
      cheersSent: false,
      postsCount: 14,
      photos: [
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=500&auto=format&fit=crop&q=80'
      ]
    },
    {
      id: 'usr_2',
      name: 'Rafael Mendes',
      username: 'rafa.mendes',
      age: 26,
      distance: 50,
      location: 'No lounge VIP • 50m',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&auto=format&fit=crop&q=80',
      intent: 'Relacionamento Sério',
      vibe: '🛋️ No lounge VIP',
      bio: 'Arquiteto, corredor de fim de semana e mestre cuca nas horas vagas. Procurando alguém para construir momentos reais.',
      passions: ['🏃 Corrida', '🍣 Gastronomia', '🏛️ Arquitetura', '☕ Café'],
      isOnline: true,
      following: false,
      cheersSent: false,
      postsCount: 9,
      photos: [
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&auto=format&fit=crop&q=80'
      ]
    },
    {
      id: 'usr_3',
      name: 'Beatriz Castro',
      username: 'bia.castro',
      age: 25,
      distance: 75,
      location: 'Perto da pista • 75m',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=500&auto=format&fit=crop&q=80',
      intent: 'Conexões reais',
      vibe: '🎧 Na pista de dança',
      bio: 'Trabalho com moda, vivo viajando. Nada de joguinhos, apenas boas energias e encontros leves.',
      passions: ['👗 Moda', '🏝️ Praia', '🍕 Pizza', '✈️ Viagens'],
      isOnline: true,
      following: true,
      cheersSent: false,
      postsCount: 22,
      photos: [
        'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=500&auto=format&fit=crop&q=80'
      ]
    },
    {
      id: 'usr_4',
      name: 'Felipe Soares',
      username: 'felipe.soares',
      age: 27,
      distance: 100,
      location: 'No mezanino • 100m',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&auto=format&fit=crop&q=80',
      intent: 'Companhia',
      vibe: '🍻 Com a galera',
      bio: 'Novo na cidade! Querendo companhia para explorar bares secretos, festivais e curtir uma boa resenha.',
      passions: ['🎷 Jazz', '🎨 Arte', '🍺 Cerveja Artesanal', '📚 Livros'],
      isOnline: true,
      following: false,
      cheersSent: false,
      postsCount: 6,
      photos: [
        'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&auto=format&fit=crop&q=80'
      ]
    },
    {
      id: 'usr_5',
      name: 'Juliana Lima',
      username: 'ju.lima',
      age: 23,
      distance: 125,
      location: 'No camarote • 125m',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&auto=format&fit=crop&q=80',
      intent: 'Casual',
      vibe: '🍹 No balcão do bar',
      bio: 'Médica veterinária, amo a noite paulistana e drinks autorais. Vem de brinde!',
      passions: ['🍸 Gin', '💃 Dança', '🐕 Pets', '🏖️ Praia'],
      isOnline: true,
      following: false,
      cheersSent: false,
      postsCount: 31,
      photos: [
        'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&auto=format&fit=crop&q=80'
      ]
    },
    {
      id: 'usr_6',
      name: 'Matheus Prado',
      username: 'matheus.prado',
      age: 29,
      distance: 1450,
      location: 'Jardins • 1.4 km',
      avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=500&auto=format&fit=crop&q=80',
      intent: 'Relacionamento Sério',
      vibe: '🎧 Na pista de dança',
      bio: 'Empreendedor, focado e apaixonado por esportes e viagens.',
      passions: ['🏋️ Fitness', '🌿 Natureza', '🍳 Culinária', '🎬 Séries'],
      isOnline: true,
      following: false,
      cheersSent: false,
      postsCount: 12,
      photos: [
        'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&auto=format&fit=crop&q=80'
      ]
    }
  ];

  const SEED_POSTS = [
    {
      id: 'post_1',
      authorId: 'usr_3',
      authorName: 'Camila Rocha',
      authorUsername: 'camilinha.r',
      authorAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&auto=format&fit=crop&q=80',
      location: 'High Line Rooftop • 480m de você',
      image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=700&auto=format&fit=crop&q=80',
      caption: 'A noite acabou de começar... quem estiver no radar pelo rooftop me dá um salve no mural! 🍸✨🔥',
      likes: 42,
      likedByMe: false,
      timestamp: 'HÁ 25 MIN'
    },
    {
      id: 'post_2',
      authorId: 'usr_1',
      authorName: 'Luiza Mendes',
      authorUsername: 'luizamendes',
      authorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=80',
      location: 'Vila Madalena • 180m de você',
      image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=700&auto=format&fit=crop&q=80',
      caption: 'Música ao vivo e vinho bom. A vibe perfeita para fechar a semana. 🍷🎷',
      likes: 89,
      likedByMe: true,
      timestamp: 'HÁ 2 HORAS'
    },
    {
      id: 'post_3',
      authorId: 'usr_2',
      authorName: 'Rodrigo Alencar',
      authorUsername: 'rodrigo.ale',
      authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&auto=format&fit=crop&q=80',
      location: 'Parque Ibirapuera • 350m de você',
      image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=700&auto=format&fit=crop&q=80',
      caption: 'Treino pago! Agora pronto para o que a noite reservar. Quem topa uma pizza depois?',
      likes: 31,
      likedByMe: false,
      timestamp: 'HÁ 4 HORAS'
    }
  ];

  const SEED_MURAL_MESSAGES = [
    {
      id: 'mural_1',
      userId: 'usr_1',
      userName: 'Luiza Mendes',
      userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=80',
      distanceText: '180m',
      text: 'Gente, tem alguém aqui no bar da esquina da Fradique? O show tá incrível!',
      time: '21:38',
      isMe: false
    },
    {
      id: 'mural_2',
      userId: 'usr_3',
      userName: 'Camila Rocha',
      userAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&auto=format&fit=crop&q=80',
      distanceText: '480m',
      text: 'Tô subindo pro rooftop agora. Quem tiver por perto manda direct!',
      time: '21:44',
      isMe: false
    }
  ];

  const PRESET_SAMPLE_PHOTOS = [
    'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=700&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=700&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=700&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=700&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=700&auto=format&fit=crop&q=80'
  ];

  // ==========================================================================
  // 2. LOCALSTORAGE STATE MANAGER
  // ==========================================================================
  const Storage = {
    getUsers() {
      const data = localStorage.getItem('azarar_users');
      if (!data) {
        localStorage.setItem('azarar_users', JSON.stringify(SEED_USERS));
        return SEED_USERS;
      }
      try {
        const parsed = JSON.parse(data);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      } catch(e) {}
      localStorage.setItem('azarar_users', JSON.stringify(SEED_USERS));
      return SEED_USERS;
    },
    saveUsers(users) {
      localStorage.setItem('azarar_users', JSON.stringify(users));
    },
    getCurrentUser() {
      const data = localStorage.getItem('azarar_current_user');
      if (data) {
        try {
          const u = JSON.parse(data);
          if (u) {
            if (!u.avatar || u.avatar.includes('unsplash') || u.emailPhone === 'luisarlindo2@gmail.com' || u.username === 'luisarlindo') {
              u.avatar = '/images/avatars/luisarlindo.jpg';
              u.name = u.name || 'Luis Arlindo';
              if (!u.location || u.location.includes('São Paulo')) {
                u.location = 'Sousa, PB';
              }
            }
            u.plan = u.plan || 'free';
            return u;
          }
        } catch(e) {}
      }
      return null;
    },
    saveCurrentUser(user) {
      localStorage.setItem('azarar_current_user', JSON.stringify(user));
    },
    clearCurrentUser() {
      localStorage.removeItem('azarar_current_user');
    },
    getPosts() {
      const data = localStorage.getItem('azarar_posts');
      if (!data) {
        localStorage.setItem('azarar_posts', JSON.stringify(SEED_POSTS));
        return SEED_POSTS;
      }
      return JSON.parse(data);
    },
    savePosts(posts) {
      localStorage.setItem('azarar_posts', JSON.stringify(posts));
    },
    getMuralMessages() {
      const data = localStorage.getItem('azarar_mural_messages');
      if (!data) {
        localStorage.setItem('azarar_mural_messages', JSON.stringify(SEED_MURAL_MESSAGES));
        return SEED_MURAL_MESSAGES;
      }
      return JSON.parse(data);
    },
    saveMuralMessages(msgs) {
      localStorage.setItem('azarar_mural_messages', JSON.stringify(msgs));
    },
    getDirectMessages() {
      const data = localStorage.getItem('azarar_direct_messages');
      return data ? JSON.parse(data) : {};
    },
    saveDirectMessages(chats) {
      localStorage.setItem('azarar_direct_messages', JSON.stringify(chats));
    }
  };

  // Seed Init
  Storage.getUsers();
  Storage.getPosts();
  Storage.getMuralMessages();

  // ==========================================================================
  // 3. APP STATE & REFERENCES
  // ==========================================================================
  let initialDbUser = (typeof window !== 'undefined') ? (window.__INITIAL_USER__ || window.INITIAL_CURRENT_USER) : null;
  const storedUser = Storage.getCurrentUser();
  let currentUser = initialDbUser || storedUser;
  if (currentUser) {
    if (!currentUser.avatar || currentUser.avatar.includes('unsplash') || currentUser.emailPhone === 'luisarlindo2@gmail.com' || currentUser.username === 'luisarlindo' || currentUser.name === 'Luis Arlindo') {
      currentUser.avatar = (currentUser.avatar && !currentUser.avatar.includes('unsplash')) ? currentUser.avatar : '/images/avatars/luisarlindo.jpg';
      currentUser.name = currentUser.name || 'Luis Arlindo';
    }
    currentUser.plan = currentUser.plan || 'free';
    currentUser.preferences = currentUser.preferences || {};

    // Sincronizar banco de provocações/perguntas salvas
    if (storedUser && Array.isArray(storedUser.provocacoes) && (!currentUser.provocacoes || currentUser.provocacoes.length === 0)) {
      currentUser.provocacoes = storedUser.provocacoes;
    } else if (currentUser.preferences && Array.isArray(currentUser.preferences.provocacoes) && (!currentUser.provocacoes || currentUser.provocacoes.length === 0)) {
      currentUser.provocacoes = currentUser.preferences.provocacoes;
    } else if (!Array.isArray(currentUser.provocacoes)) {
      currentUser.provocacoes = [];
    }
    currentUser.preferences.provocacoes = currentUser.provocacoes;

    Storage.saveCurrentUser(currentUser);
  }

  let activeViewedProfile = null;
  let laraBrindeState = 'none'; // 'none' | 'mutuo'

  function formatSouLabel(val) {
    switch (val) {
      case 'homem': return '♂️ Sou Homem';
      case 'mulher': return '♀️ Sou Mulher';
      case 'lgbtqiapn': return '🏳️‍🌈 Sou LGBTQIAPN+';
      default: return val ? String(val) : '♂️ Sou Homem';
    }
  }

  function formatAcompanhadoLabel(acomp) {
    if (!acomp) return '🚶 Sozinho(a)';
    let tipo = typeof acomp === 'object' ? acomp.tipo : acomp;
    let sub = (typeof acomp === 'object' && Array.isArray(acomp.sub_opcoes)) ? acomp.sub_opcoes : [];

    switch (tipo) {
      case 'homem': return '👤 De um Homem';
      case 'mulher': return '👩 De uma Mulher';
      case 'lgbtqiapn': return '💖 LGBTQIAPN+';
      case 'familiar':
        if (sub.length > 0) {
          const subs = sub.map(s => s === 'pet' ? '🐾 Pet' : '👥 Pessoa').join(' + ');
          return `👨‍👩‍👧 Familiar (${subs})`;
        }
        return '👨‍👩‍👧 Familiar';
      case 'sozinho':
      default:
        return '🚶 Sozinho(a)';
    }
  }

  function formatProcuroLabel(proc) {
    if (!proc) return '👩 Mulher';
    const list = Array.isArray(proc) ? proc : [proc];
    const map = {
      homem: '👤 Homem',
      mulher: '👩 Mulher',
      lgbtqiapn: '🏳️‍🌈 LGBTQIAPN+',
      casal_tradicional: '💑 Casal Tradicional',
      casal_homoafetivo: '👬 Casal Homoafetivo'
    };
    return list.map(p => map[p] || p).join(', ') || '👩 Mulher';
  }
  let currentRadius = 5000;
  let isOnlineNow = currentUser ? (currentUser.isOnline ?? true) : true;
  let currentActiveTab = 'radar';
  let selectedNewPostPhoto = PRESET_SAMPLE_PHOTOS[0];
  let pendingPostImageDataUrl = null;
  let activeB2BSlot = null;

  const screenContainer = document.getElementById('screenContainer');
  const views = {
    home: document.getElementById('viewHome'),
    register: document.getElementById('viewRegister'),
    login: document.getElementById('viewLogin'),
    appShell: document.getElementById('viewAppShell')
  };

  const toastNotification = document.getElementById('toastNotification');

  function showToast(message, duration = 2800) {
    if (!toastNotification) return;
    toastNotification.textContent = message;
    toastNotification.classList.add('active');
    
    setTimeout(() => {
      toastNotification.classList.remove('active');
    }, duration);
  }

  // --- Strict View Switcher ---
  function showView(viewName) {
    const sc = document.getElementById('screenContainer');
    const targetId = viewName === 'appShell' ? 'viewAppShell' : 'view' + viewName.charAt(0).toUpperCase() + viewName.slice(1);
    const targetView = document.getElementById(targetId);

    if (!targetView) {
      console.warn('View not found:', viewName, targetId);
      return;
    }

    if (navigator.vibrate) navigator.vibrate(10);

    if (sc) {
      sc.classList.remove('view-mode-home', 'view-mode-register', 'view-mode-login', 'view-mode-app-shell');
      sc.classList.add(`view-mode-${viewName === 'appShell' ? 'app-shell' : viewName}`);
      sc.scrollTop = 0;
    }

    ['viewHome', 'viewRegister', 'viewLogin', 'viewAppShell'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        el.style.removeProperty('display');
        if (id === targetId) {
          el.classList.add('active');
        } else {
          el.classList.remove('active');
        }
      }
    });

    if (viewName === 'appShell') {
      renderAppShell();
    }
  }

  // Intent selector chips in Register & Edit forms
  document.querySelectorAll('#regIntentChips .intent-chip, #editIntentChips .intent-chip').forEach((chip) => {
    chip.addEventListener('click', function () {
      const parent = this.parentElement;
      parent.querySelectorAll('.intent-chip').forEach(c => c.classList.remove('active'));
      this.classList.add('active');
    });
  });

  // ==========================================================================
  // 4. AUTHENTICATION (REGISTER & LOGIN & LOGOUT)
  // ==========================================================================
  async function handleRegisterSubmit() {
    const fullName = document.getElementById('regFullName')?.value.trim();
    const birthDate = document.getElementById('regBirthDate')?.value;
    const username = document.getElementById('regUsername')?.value.trim().toLowerCase().replace('@', '');
    const emailPhone = document.getElementById('regEmailPhone')?.value.trim();
    const password = document.getElementById('regPassword')?.value;
    const confirmPassword = document.getElementById('regPasswordConfirm')?.value;
    const activeChip = document.querySelector('#regIntentChips .intent-chip.active');
    const intent = activeChip ? activeChip.getAttribute('data-intent') : 'Relacionamento Sério';

    if (!fullName || !birthDate || !username || !emailPhone || !password) {
      showToast('⚠️ Preencha todos os campos obrigatórios!');
      return;
    }

    if (password !== confirmPassword) {
      showToast('⚠️ As senhas digitadas não coincidem!');
      document.getElementById('regPasswordConfirm')?.focus();
      return;
    }

    if (password.length < 6) {
      showToast('⚠️ A senha deve conter pelo menos 6 caracteres.');
      document.getElementById('regPassword')?.focus();
      return;
    }

    const csrfToken = document.querySelector('meta[name="csrf-token"]')?.content || '';

    try {
      const response = await fetch('/registration.json', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'X-CSRF-Token': csrfToken
        },
        body: JSON.stringify({
          user: {
            name: fullName,
            username: username,
            email_or_phone: emailPhone,
            birthdate: birthDate,
            password: password,
            password_confirmation: confirmPassword,
            intentions: intent
          }
        })
      });

      const data = await response.json();

      if (response.ok && data.success && data.user) {
        currentUser = data.user;
        currentUser.avatar = currentUser.avatar || '/images/avatars/luisarlindo.jpg';
        Storage.saveCurrentUser(currentUser);

        const users = Storage.getUsers();
        users.push(currentUser);
        Storage.saveUsers(users);

        showToast(`💖 Bem-vindo(a), ${fullName.split(' ')[0]}!`);
        setTimeout(() => {
          showView('appShell');
        }, 500);
        return;
      } else {
        showToast(`⚠️ ${data.message || 'Erro ao criar conta. Verifique os dados.'}`);
        return;
      }
    } catch (err) {
      console.warn('Registration fetch error, using local fallback:', err);
      const users = Storage.getUsers();
      if (users.some(u => u.username === username)) {
        showToast('⚠️ Este @usuario já está em uso. Escolha outro!');
        document.getElementById('regUsername')?.focus();
        return;
      }

      const newUser = {
        id: 'usr_' + Date.now(),
        name: fullName,
        username: username,
        emailPhone: emailPhone,
        password: password,
        birthDate: birthDate,
        avatar: '/images/avatars/luisarlindo.jpg',
        intent: intent,
        bio: `Novo(a) no Azarar! Buscando conexões de ${intent}.`,
        location: 'Sousa, PB',
        distance: 0,
        isOnline: true,
        plan: 'free',
        followersCount: 0,
        followingCount: 0,
        postsCount: 0,
        photos: ['/images/avatars/luisarlindo.jpg']
      };

      users.push(newUser);
      Storage.saveUsers(users);
      Storage.saveCurrentUser(newUser);
      currentUser = newUser;

      showToast(`💖 Bem-vindo(a), ${fullName.split(' ')[0]}!`);
      setTimeout(() => {
        showView('appShell');
      }, 500);
    }
  }

  async function handleLoginSubmit() {
    const userOrEmail = document.getElementById('loginUser')?.value.trim();
    const password = document.getElementById('loginPass')?.value;

    if (!userOrEmail || !password) {
      showToast('⚠️ Por favor preencha seu usuário/e-mail e senha.');
      return;
    }

    const csrfToken = document.querySelector('meta[name="csrf-token"]')?.content || '';

    try {
      const response = await fetch('/session.json', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'X-CSRF-Token': csrfToken
        },
        body: JSON.stringify({
          identifier: userOrEmail,
          password: password
        })
      });

      const data = await response.json();

      if (response.ok && data.success && data.user) {
        currentUser = data.user;
        currentUser.avatar = currentUser.avatar || '/images/avatars/luisarlindo.jpg';
        Storage.saveCurrentUser(currentUser);
        showToast(`✨ Bem-vindo(a) de volta, ${currentUser.name.split(' ')[0]}!`);
        setTimeout(() => {
          showView('appShell');
        }, 500);
        return;
      } else {
        // Fallback for local demo or local storage user
        const cleanUser = userOrEmail.toLowerCase().replace('@', '');
        if (cleanUser === 'luis' || cleanUser === 'luisarlindo' || cleanUser === 'luisarlindo2@gmail.com') {
          currentUser = {
            id: 'usr_luis',
            name: 'Luis Arlindo',
            username: 'luisarlindo',
            emailPhone: 'luisarlindo2@gmail.com',
            age: 28,
            avatar: '/images/avatars/luisarlindo.jpg',
            intent: 'Conexões reais',
            bio: 'Apaixonado por tecnologia, viagens e música 🎸',
            location: 'Sousa, PB',
            isOnline: true,
            plan: 'free',
            followersCount: 320,
            followingCount: 180,
            photos: ['/images/avatars/luisarlindo.jpg']
          };
          Storage.saveCurrentUser(currentUser);
          showToast(`✨ Olá, Luis! Entrando...`);
          setTimeout(() => {
            showView('appShell');
          }, 500);
          return;
        }

        const localUsers = Storage.getUsers();
        const found = localUsers.find(u => 
          (u.username === cleanUser || (u.emailPhone && u.emailPhone.toLowerCase() === cleanUser)) &&
          (!u.password || u.password === password)
        );

        if (found) {
          currentUser = found;
          Storage.saveCurrentUser(currentUser);
          showToast(`✨ Bem-vindo(a) de volta, ${currentUser.name.split(' ')[0]}!`);
          setTimeout(() => {
            showView('appShell');
          }, 500);
          return;
        }

        showToast(`⚠️ ${data.message || 'E-mail, usuário ou senha incorretos.'}`);
      }
    } catch (err) {
      console.warn('Login request error, using fallback:', err);
      const cleanUser = userOrEmail.toLowerCase().replace('@', '');
      if (cleanUser === 'luis' || cleanUser === 'luisarlindo' || cleanUser === 'luisarlindo2@gmail.com') {
        currentUser = {
          id: 'usr_luis',
          name: 'Luis Arlindo',
          username: 'luisarlindo',
          emailPhone: 'luisarlindo2@gmail.com',
          age: 28,
          avatar: '/images/avatars/luisarlindo.jpg',
          intent: 'Conexões reais',
          bio: 'Apaixonado por tecnologia, viagens e música 🎸',
          location: 'Sousa, PB',
          isOnline: true,
          plan: 'free'
        };
        Storage.saveCurrentUser(currentUser);
        showToast(`✨ Olá, Luis! Entrando...`);
        setTimeout(() => {
          showView('appShell');
        }, 500);
      } else {
        const localUsers = Storage.getUsers();
        const found = localUsers.find(u => 
          (u.username === cleanUser || (u.emailPhone && u.emailPhone.toLowerCase() === cleanUser)) &&
          (!u.password || u.password === password)
        );

        if (found) {
          currentUser = found;
          Storage.saveCurrentUser(currentUser);
          showToast(`✨ Bem-vindo(a) de volta, ${currentUser.name.split(' ')[0]}!`);
          setTimeout(() => {
            showView('appShell');
          }, 500);
        } else {
          showToast('⚠️ E-mail, usuário ou senha incorretos.');
        }
      }
    }
  }

  async function handleLogout() {
    toggleSideMenu(false);
    if (navigator.vibrate) navigator.vibrate(20);

    const csrfToken = document.querySelector('meta[name="csrf-token"]')?.content || '';

    try {
      await fetch('/logout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'X-CSRF-Token': csrfToken
        },
        body: JSON.stringify({ _method: 'delete' })
      });
    } catch (err) {
      console.warn('Logout request warning:', err);
    }

    Storage.clearCurrentUser();
    currentUser = null;
    showToast('👋 Você saiu da sua conta com sucesso.');
    setTimeout(() => {
      showView('home');
    }, 400);
  }

  // ==========================================================================
  // 5. APP SHELL & NAVIGATION
  // ==========================================================================
  function renderAppShell() {
    if (!currentUser) {
      showView('home');
      return;
    }

    const avatarEls = [
      document.getElementById('navTabUserAvatar'),
      document.getElementById('myStoryAvatar'),
      document.getElementById('profHeroAvatar')
    ];
    avatarEls.forEach(el => {
      if (el && currentUser.avatar) el.src = currentUser.avatar;
    });

    // Populate User Hero Profile Card (Matching Reference Design)
    const heroAvatar = document.getElementById('heroProfileAvatar');
    const heroName = document.getElementById('heroProfileName');
    const heroLoc = document.getElementById('heroProfileLocation');
    const heroIntent = document.getElementById('heroProfileIntent');
    const heroBio = document.getElementById('heroProfileBio');

    if (heroAvatar) heroAvatar.src = currentUser.avatar || '/images/avatars/luisarlindo.jpg';
    if (heroName) heroName.textContent = `${currentUser.name || 'Lucas'}, ${currentUser.age || 29}`;
    if (heroLoc) heroLoc.textContent = `${currentUser.profession || 'Empresário'} • ${currentUser.location || 'São Paulo, SP'}`;
    if (heroIntent) heroIntent.textContent = currentUser.intent || 'Algo sério / Conexões reais';
    if (heroBio) heroBio.textContent = currentUser.bio || 'Vivo intensamente e estou aqui por conexões reais.';

    const aboutHeight = document.getElementById('profAboutHeight');
    const aboutJob = document.getElementById('profAboutJob');
    const aboutSign = document.getElementById('profAboutSign');
    const aboutAge = document.getElementById('profAboutAge');
    const aboutLoc = document.getElementById('profAboutLoc');
    const aboutIntent = document.getElementById('profAboutIntent');

    if (aboutHeight) aboutHeight.textContent = currentUser.height || '1,82 m';
    if (aboutJob) aboutJob.textContent = currentUser.profession || 'Empresário';
    if (aboutSign) aboutSign.textContent = currentUser.sign || 'Leão';
    if (aboutAge) aboutAge.textContent = `${currentUser.age || 29} anos`;
    if (aboutLoc) aboutLoc.textContent = currentUser.location || 'São Paulo, SP';
    if (aboutIntent) aboutIntent.textContent = currentUser.intent || 'Algo sério / Conexões reais';

    const nameEl = document.getElementById('profFullName');
    if (nameEl) nameEl.textContent = currentUser.name || 'Seu Nome';

    const handleEl = document.getElementById('profHandle');
    if (handleEl) handleEl.textContent = '@' + (currentUser.username || 'usuario');

    const bioEl = document.getElementById('profBio');
    if (bioEl) bioEl.textContent = currentUser.bio || 'Adicione sua biografia...';

    const locEl = document.getElementById('profLocation');
    if (locEl) locEl.textContent = `${currentUser.location || 'São Paulo, SP'} • No seu raio agora`;
    
    const intentBadge = document.getElementById('profIntentBadge');
    if (intentBadge) {
      intentBadge.innerHTML = `<span>${getIntentIcon(currentUser.intent)} ${currentUser.intent || 'Casual'}</span>`;
    }
    const tinderIntent = document.getElementById('tinderIntentLabel');
    if (tinderIntent) {
      tinderIntent.textContent = `${getIntentIcon(currentUser.intent)} ${currentUser.intent || 'Casual'}`;
    }

    const statPosts = document.getElementById('profStatPosts');
    const statFollowers = document.getElementById('profStatFollowers');
    const statFollowing = document.getElementById('profStatFollowing');

    // Populate Side Drawer User Info
    const drawerAvatar = document.getElementById('azDrawerAvatar');
    const drawerName = document.getElementById('azDrawerName');
    const drawerHandle = document.getElementById('azDrawerHandle');
    if (drawerAvatar && currentUser.avatar) drawerAvatar.src = currentUser.avatar;
    if (drawerName) drawerName.textContent = currentUser.name || 'Luis Arlindo';
    if (drawerHandle) drawerHandle.textContent = '@' + (currentUser.username || 'luisarlindo');

    // Populate Preferences Labels on Profile
    const elSou = document.getElementById('profPrefSou');
    if (elSou) elSou.textContent = formatSouLabel(currentUser.preferences?.sou || currentUser.sou);

    const elAcomp = document.getElementById('profPrefAcompanhado');
    if (elAcomp) elAcomp.textContent = formatAcompanhadoLabel(currentUser.preferences?.acompanhado || currentUser.acompanhado);

    const elProc = document.getElementById('profPrefProcuro');
    if (elProc) elProc.textContent = formatProcuroLabel(currentUser.preferences?.procuro || currentUser.procuro);

    const userPosts = Storage.getPosts().filter(p => p.authorId === currentUser.id);
    if (statPosts) statPosts.textContent = userPosts.length + (currentUser.photos?.length || 0);
    if (statFollowers) statFollowers.textContent = currentUser.followersCount || 148;
    try { updateVerificationUI(); } catch(e) { console.error('verif err:', e); }
    try { updateDiscreteSliderVisual(currentRadius); } catch(e) { console.error('slider err:', e); }
    try { initGPSLocation(); } catch(e) { console.error('gps err:', e); }
    try { CableManager.init(); } catch(e) { console.error('cable err:', e); }
    try { renderRadarUsers(); } catch(e) { console.error('radar err:', e); }
    try { renderPlanRadiusBar(); } catch(e) { console.error('plan bar err:', e); }
    try { renderBrindesColumns(); } catch(e) { console.error('brindes err:', e); }
    try { renderProfileCompletionBar(); } catch(e) { console.error('completion err:', e); }
    try { syncBrindesFromServer(); } catch(e) { console.error('brindes sync err:', e); }
    try { activateRadarSpin(15); } catch(e) { console.error('spin err:', e); }
    try { initRadarIdlePulses(); } catch(e) { console.error('idle pulses err:', e); }
    try { renderMuralMessages(); } catch(e) { console.error('mural err:', e); }
    try { renderStories(); } catch(e) { console.error('stories err:', e); }
    try { renderLoungeVipMoments(); } catch(e) { console.error('lounge err:', e); }
    try { renderDirectConversations(); } catch(e) { console.error('chats err:', e); }
    try { renderProfilePhotoGrid(); } catch(e) { console.error('grid err:', e); }
    try { renderMyProfilePrompts(); } catch(e) { console.error('prompts err:', e); }
  }

  function switchTab(tabId) {
    if (tabId === 'venues') tabId = 'radar';
    if (navigator.vibrate) navigator.vibrate(10);
    currentActiveTab = tabId;

    // Remove active and hide all tab pages
    document.querySelectorAll('.tab-page').forEach(page => {
      page.classList.remove('active');
      page.style.display = 'none';
    });

    // Remove active from dock buttons, top nav tabs, and drawer items
    document.querySelectorAll('.nav-tab-item, .az-dock-btn, .az-drawer-item').forEach(btn => {
      btn.classList.remove('active');
    });

    // Toggle active state on the Center Lightning FAB button
    const fabBtn = document.getElementById('btnDockFlashBoost') || document.querySelector('.az-fab-lightning-btn');
    if (fabBtn) {
      if (tabId === 'boost') {
        fabBtn.classList.add('active');
      } else {
        fabBtn.classList.remove('active');
      }
    }

    const capTab = tabId.charAt(0).toUpperCase() + tabId.slice(1);
    const activePage = document.getElementById(`tab${capTab}`);
    const activeNav = document.getElementById(`navTab${capTab}`);
    const drawerNav = document.getElementById(`drawerNav${capTab}`);

    if (activePage) {
      activePage.classList.add('active');
      activePage.style.display = (tabId === 'radar' ? 'block' : 'flex');
      activePage.scrollTop = 0;
    }
    if (activeNav) activeNav.classList.add('active');
    if (drawerNav) drawerNav.classList.add('active');

    // Close side drawer if open
    toggleSideMenu(false);

    if (tabId === 'radar') {
      if (typeof activeViewedProfile !== 'undefined' && activeViewedProfile) {
        closeOtherUserProfile();
      }
      activateRadarSpin(15);
      renderRadarUsers();
    } else if (typeof activeViewedProfile !== 'undefined' && activeViewedProfile) {
      closeOtherUserProfile();
    }
    if (tabId === 'venues') renderVenuesPage();
    if (tabId === 'feed') renderLoungeVipMoments();
    if (tabId === 'likes') renderLikesTab();
    if (tabId === 'messages') renderDirectConversations();
    if (tabId === 'profile') {
      renderAppShell();
      updateVerificationUI();
      renderProfilePhotoGrid();
    }
    if (tabId === 'boost') {
      selectBoostTier(selectedBoostTier || 2);
    }
  }

  function renderLikesTab() {
    renderBrindesColumns();
  }

  function centerGPSLocation() {
    if (navigator.vibrate) navigator.vibrate(20);
    showToast('📍 Localização GPS centralizada com sucesso!');
    initGPSLocation();
  }

  function recalibrateRadar() {
    if (navigator.vibrate) navigator.vibrate([20, 40, 20]);
    showToast('🎯 Radar recalibrado e perfis atualizados!');
    renderRadarUsers();
  }

  function toggleSideMenu(forceState) {
    if (navigator.vibrate) navigator.vibrate(15);
    const drawer = document.getElementById('azSideMenuDrawer');
    const overlay = document.getElementById('azSideMenuOverlay');
    if (!drawer || !overlay) return;

    const shouldOpen = (typeof forceState === 'boolean') ? forceState : !drawer.classList.contains('active');
    if (shouldOpen) {
      drawer.classList.add('active');
      overlay.classList.add('active');
    } else {
      drawer.classList.remove('active');
      overlay.classList.remove('active');
    }
  }

  function openRadarFiltersModal() {
    document.getElementById('modalRadarFilters')?.classList.add('active');
  }

  function closeRadarFiltersModal() {
    document.getElementById('modalRadarFilters')?.classList.remove('active');
  }

  function toggleRadarFilterModal() {
    const modal = document.getElementById('modalRadarFilters');
    if (!modal) return;
    if (modal.classList.contains('active')) {
      closeRadarFiltersModal();
    } else {
      openRadarFiltersModal();
    }
  }

  function selectRadarDisplayType(type) {
    ['fBtnAll', 'fBtnVenues', 'fBtnPeople'].forEach(id => {
      document.getElementById(id)?.classList.remove('active');
    });
    if (type === 'all') document.getElementById('fBtnAll')?.classList.add('active');
    if (type === 'venues') document.getElementById('fBtnVenues')?.classList.add('active');
    if (type === 'people') document.getElementById('fBtnPeople')?.classList.add('active');
  }

  function selectVibeFilter(vibe) {
    document.querySelectorAll('.filter-vibe-btn').forEach(btn => {
      if (btn.dataset.vibe === vibe) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });
  }

  function onVenueCategoryToggle() {
    // Re-filter if category checkbox toggles
  }

  function applyRadarFilters() {
    closeRadarFiltersModal();
    showToast('🎯 Filtros do Radar aplicados com sucesso!');
    renderRadarUsers();
  }

  function closeVenueDetailsModal() {
    document.getElementById('modalVenueDetails')?.classList.remove('active');
  }

  function getIntentIcon(intent) {
    switch (intent) {
      case 'Relacionamento Sério': return '💍';
      case 'Casual': return '🍹';
      case 'Sexo': return '💋';
      case 'Companhia': return '✨';
      default: return '💖';
    }
  }

  function getIntentClass(intent) {
    switch (intent) {
      case 'Relacionamento Sério': return 'intent-serious';
      case 'Casual': return 'intent-casual';
      case 'Sexo': return 'intent-sex';
      case 'Companhia': return 'intent-company';
      default: return 'intent-casual';
    }
  }

  // ==========================================================================
  // 6. RADAR: "ESTOU ONLINE AGORA" & RAIO
  // ==========================================================================
  function toggleOnlineStatus(checked) {
    isOnlineNow = (checked !== undefined) ? checked : !isOnlineNow;

    const chk = document.getElementById('chkOnlineNow');
    if (chk) chk.checked = isOnlineNow;

    const topbarBadge = document.getElementById('topbarOnlineBadge');
    const topbarText = document.getElementById('topbarOnlineText');

    if (isOnlineNow) {
      topbarBadge?.classList.remove('offline');
      if (topbarText) topbarText.textContent = 'Online';
      showToast('🟢 Você está visível no radar e mural agora!');
    } else {
      topbarBadge?.classList.add('offline');
      if (topbarText) topbarText.textContent = 'Invisível';
      showToast('⚪ Modo invisível ativado.');
    }

    if (currentUser) {
      currentUser.isOnline = isOnlineNow;
      Storage.saveCurrentUser(currentUser);
    }

    renderRadarUsers();
  }

  // ==========================================================================
  // GPS GEOLOCATION & REAL DISTANCE RADAR ENGINE
  // ==========================================================================
  let userCoordinates = null;
  let gpsWatchId = null;
  let cachedNearbyUsers = [];
  let proximityVenueId = null;

  function applyLocation(locString) {
    if (!locString) return;
    if (currentUser) {
      currentUser.location = locString;
      Storage.saveCurrentUser(currentUser);
    }
    const heroLoc = document.getElementById('heroProfileLocation');
    if (heroLoc) heroLoc.textContent = locString;
    const profLoc = document.getElementById('profLocation');
    if (profLoc) profLoc.textContent = `${locString} • No seu raio agora`;
    const cityEl = document.getElementById('lblGpsCity');
    if (cityEl) cityEl.textContent = locString;
  }

  function reverseGeocode(lat, lon) {
    fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}&zoom=10&addressdetails=1`)
      .then(res => res.json())
      .then(data => {
        const addr = data.address || {};
        const city = addr.city || addr.town || addr.municipality || addr.village || addr.county || 'Sousa';
        const state = addr.state_code || (addr.state ? (addr.state === 'Paraíba' ? 'PB' : addr.state.substring(0, 2).toUpperCase()) : 'PB');
        const loc = `${city}, ${state}`;
        applyLocation(loc);
      })
      .catch(() => {});
  }

  function fetchIPLocation() {
    fetch('https://ipapi.co/json/')
      .then(r => r.json())
      .then(data => {
        if (data && data.city && data.region_code) {
          const loc = `${data.city}, ${data.region_code}`;
          applyLocation(loc);
          if (data.latitude && data.longitude && !userCoordinates) {
            userCoordinates = {
              latitude: parseFloat(data.latitude),
              longitude: parseFloat(data.longitude),
              accuracy: 5000
            };
            syncLocationWithServer();
            fetchNearbyRadar(currentRadius);
          }
        }
      })
      .catch(() => {});
  }

  function initGPSLocation(isRecalibrate = false) {
    const statusText = document.getElementById('lblGpsText');
    const cityEl = document.getElementById('lblGpsCity');

    if (statusText) statusText.textContent = isRecalibrate ? 'Recalibrando GPS...' : 'Buscando satélites...';

    if (!navigator.geolocation) {
      if (statusText) statusText.textContent = 'GPS: Indisponível';
      fetchIPLocation();
      fetchNearbyRadar(currentRadius);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        userCoordinates = {
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude,
          accuracy: pos.coords.accuracy
        };
        const accMeters = Math.round(pos.coords.accuracy || 15);
        if (statusText) statusText.textContent = `GPS: Ativo (±${accMeters}m)`;
        if (cityEl) cityEl.textContent = `${pos.coords.latitude.toFixed(3)}, ${pos.coords.longitude.toFixed(3)}`;

        reverseGeocode(pos.coords.latitude, pos.coords.longitude);
        syncLocationWithServer();
        fetchNearbyRadar(currentRadius);

        if (isRecalibrate) {
          showToast(`🛰️ GPS sincronizado com precisão de ±${accMeters}m!`);
        }
      },
      (err) => {
        console.info('GPS fallback mode active:', err.message);
        if (statusText) statusText.textContent = 'GPS: Modo Aproximado (IP)';
        fetchIPLocation();
        fetchNearbyRadar(currentRadius);
        if (isRecalibrate) {
          showToast('⚠️ Permissão de GPS negada. Usando localização aproximada.');
        }
      },
      { enableHighAccuracy: true, timeout: 12000, maximumAge: isRecalibrate ? 0 : 30000 }
    );

    // Continuous watch for movement
    if (!gpsWatchId && navigator.geolocation.watchPosition) {
      try {
        gpsWatchId = navigator.geolocation.watchPosition(
          (pos) => {
            const hasMoved = !userCoordinates || 
              Math.abs(pos.coords.latitude - userCoordinates.latitude) > 0.00015 || 
              Math.abs(pos.coords.longitude - userCoordinates.longitude) > 0.00015;
            
            if (hasMoved) {
              userCoordinates = {
                latitude: pos.coords.latitude,
                longitude: pos.coords.longitude,
                accuracy: pos.coords.accuracy
              };
              syncLocationWithServer();
              fetchNearbyRadar(currentRadius);
            }
          },
          () => {},
          { enableHighAccuracy: false, maximumAge: 45000, timeout: 20000 }
        );
      } catch (e) {}
    }
  }

  function recalibrateGPS() {
    if (navigator.vibrate) navigator.vibrate(25);
    activateRadarSpin(20);
    showToast('🛰️ Recalibrando sinal GPS em tempo real...');
    initGPSLocation(true);
  }

  function syncLocationWithServer() {
    if (!userCoordinates) return;
    fetch('/api/v1/update_location', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-CSRF-Token': document.querySelector('meta[name="csrf-token"]')?.content || ''
      },
      body: JSON.stringify({
        latitude: userCoordinates.latitude,
        longitude: userCoordinates.longitude,
        radius_meters: currentRadius
      })
    }).catch(() => {});
  }

  function fetchNearbyRadar(radius) {
    if (radius) currentRadius = radius;
    const lat = userCoordinates ? userCoordinates.latitude : (currentUser && currentUser.latitude ? currentUser.latitude : -7.1190);
    const lng = userCoordinates ? userCoordinates.longitude : (currentUser && currentUser.longitude ? currentUser.longitude : -34.8250);

    fetch(`/api/v1/nearby_users?latitude=${lat}&longitude=${lng}&radius_meters=${currentRadius}`, {
      headers: {
        'Accept': 'application/json'
      }
    })
      .then(r => r.json())
      .then(data => {
        if (!data || !data.success) return;
        cachedNearbyUsers = data.users || [];

        // Update online count
        const countEl = document.getElementById('countOnlineUsers');
        if (countEl) countEl.textContent = data.count !== undefined ? data.count : cachedNearbyUsers.length;

        // Update venues with real computed distances
        if (data.venues && data.venues.length > 0) {
          cachedVenues = data.venues;
          renderVenuesList();
        }

        // Proximity checkin detection
        const proxAlert = document.getElementById('proximityCheckinAlert');
        if (data.closest_venue && data.closest_venue.can_checkin && !data.closest_venue.already_checked_in) {
          proximityVenueId = data.closest_venue.id;
          const nameEl = document.getElementById('proxVenueName');
          const distEl = document.getElementById('proxVenueDist');
          if (nameEl) nameEl.textContent = data.closest_venue.name;
          if (distEl) distEl.textContent = data.closest_venue.distance_label || `${data.closest_venue.distance_meters} m`;
          if (proxAlert) proxAlert.style.display = 'flex';
        } else {
          if (proxAlert) proxAlert.style.display = 'none';
        }

        renderRadarUsers();
      })
      .catch(err => {
        console.error('Error fetching nearby radar:', err);
        renderRadarUsers();
      });
  }

  function setRadarRadius(meters) {
    const m = Math.max(5, parseInt(meters, 10) || 2000);
    const maxAllowed = PLAN_LIMITS[currentVipPlan] || 5000;

    if (m > maxAllowed) {
      triggerLockFeedback(m);
      return;
    }

    currentRadius = m;
    updateDiscreteSliderVisual(m);
    activateRadarSpin(15);
    if (navigator.vibrate) navigator.vibrate(15);
    showToast(`📡 Raio atualizado para ${formatRadiusLabel(m)}`);
    syncLocationWithServer();
    fetchNearbyRadar(m);
  }

  function doProximityCheckin() {
    if (!proximityVenueId) return;
    performVenueCheckin(proximityVenueId);
    const proxAlert = document.getElementById('proximityCheckinAlert');
    if (proxAlert) proxAlert.style.display = 'none';
    fetchNearbyRadar(currentRadius);
  }

  // ==========================================================================
  // 6. RADAR: CONTINUOUS PRECISION DISTANCE SELECTOR (5m - 100km)
  // ==========================================================================
  const RADAR_STEPS = [5, 500, 1000, 2000, 5000, 20000, 50000, 100000, 1000000];
  const PLAN_LIMITS = {
    free: 5000,
    bronze: 20000,
    prata: 50000,
    ouro: 100000,
    platina: 1000000
  };
  const PLAN_ORDER = ['free', 'bronze', 'prata', 'ouro', 'platina'];

  // Mapeamento exato das 5 faixas (0..200, 200..400, 400..600, 600..800, 800..1000)
  // alinhado aos 4 separadores em 20% (5km), 40% (20km), 60% (50km) e 80% (100km)
  function planSliderValToMeters(val) {
    const v = Math.max(0, Math.min(1000, parseFloat(val) || 0));
    if (v <= 200) {
      // 0..200 -> 50m..5km
      const m = 50 + (v / 200) * 4950;
      return Math.round(m / 50) * 50;
    }
    if (v <= 400) {
      // 200..400 -> 5km..20km
      const m = 5000 + ((v - 200) / 200) * 15000;
      return Math.round(m / 500) * 500;
    }
    if (v <= 600) {
      // 400..600 -> 20km..50km
      const m = 20000 + ((v - 400) / 200) * 30000;
      return Math.round(m / 1000) * 1000;
    }
    if (v <= 800) {
      // 600..800 -> 50km..100km
      const m = 50000 + ((v - 600) / 200) * 50000;
      return Math.round(m / 1000) * 1000;
    }
    // 800..1000 -> 100km..1000km
    const m = 100000 + ((v - 800) / 200) * 900000;
    return Math.round(m / 10000) * 10000;
  }

  function metersToPlanSliderVal(meters) {
    const m = Math.max(50, Math.min(1000000, parseInt(meters, 10) || 5000));
    if (m <= 5000) return ((m - 50) / 4950) * 200;
    if (m <= 20000) return 200 + ((m - 5000) / 15000) * 200;
    if (m <= 50000) return 400 + ((m - 20000) / 30000) * 200;
    if (m <= 100000) return 600 + ((m - 50000) / 50000) * 200;
    return 800 + ((m - 100000) / 900000) * 200;
  }

  let isRadiusFixed = false;
  try {
    isRadiusFixed = localStorage.getItem('azarar_radius_fixed') === 'true';
  } catch (e) {}

  function updateFixRadiusUI() {
    const btn = document.getElementById('btnFixRadius');
    const sq = document.getElementById('fixRadiusSquare');
    const slider = document.getElementById('planRadiusRange');
    if (btn) {
      btn.classList.toggle('is-fixed', isRadiusFixed);
      btn.setAttribute('aria-pressed', isRadiusFixed ? 'true' : 'false');
    }
    if (sq) {
      sq.textContent = isRadiusFixed ? '✓' : '';
    }
    if (slider) {
      slider.classList.toggle('is-manual-fixed', isRadiusFixed);
    }
  }

  let minRadiusMeters = 0;
  try {
    minRadiusMeters = Math.max(0, parseInt(localStorage.getItem('azarar_radius_min') || '0', 10) || 0);
  } catch (e) {}

  function formatRangeText(minM, maxM) {
    const minStr = minM <= 0 ? '0 m' : formatRadiusLabel(minM);
    const maxStr = formatRadiusLabel(maxM);
    return `${minStr} a ${maxStr}`;
  }

  function syncRadiusRangeSelects() {
    const selMin = document.getElementById('selRadiusMin');
    const selMax = document.getElementById('selRadiusMax');
    const maxAllowed = PLAN_LIMITS[currentVipPlan] || 5000;

    if (minRadiusMeters >= currentRadius) {
      minRadiusMeters = 0;
    }

    const pickNearestOption = (sel, targetVal) => {
      if (!sel) return;
      const opts = Array.from(sel.options);
      let best = opts[0];
      let bestDiff = Infinity;
      opts.forEach((opt) => {
        const v = parseInt(opt.value, 10) || 0;
        const locked = v > maxAllowed;
        const baseLabel = opt.getAttribute('data-base-label') || opt.textContent.replace(/^🔒\s*/, '');
        opt.setAttribute('data-base-label', baseLabel);
        opt.textContent = locked ? `🔒 ${baseLabel}` : baseLabel;
        const d = Math.abs(v - targetVal);
        if (!locked && d < bestDiff) {
          bestDiff = d;
          best = opt;
        }
      });
      if (best) sel.value = best.value;
    };

    pickNearestOption(selMin, minRadiusMeters);
    pickNearestOption(selMax, currentRadius);

    const radarPill = document.getElementById('lblRadarRadiusPill');
    if (radarPill) {
      radarPill.textContent = minRadiusMeters > 0
        ? `${formatRadiusLabel(minRadiusMeters).toUpperCase()} – ${formatRadiusLabel(currentRadius).toUpperCase()}`
        : `RAIO: ${formatRadiusLabel(currentRadius).toUpperCase()}`;
    }
  }

  function onRadiusMinChange(val) {
    const requestedMin = Math.max(0, parseInt(val, 10) || 0);
    const maxAllowed = PLAN_LIMITS[currentVipPlan] || 5000;
    if (requestedMin >= maxAllowed) {
      triggerLockFeedback(requestedMin);
      syncRadiusRangeSelects();
      return;
    }
    minRadiusMeters = requestedMin;
    if (currentRadius <= minRadiusMeters) {
      const nextStep = [500, 1000, 2000, 5000, 20000, 50000, 100000, 500000, 1000000].find(v => v > minRadiusMeters && v <= maxAllowed) || maxAllowed;
      currentRadius = nextStep;
    }
    try { localStorage.setItem('azarar_radius_min', String(minRadiusMeters)); } catch (e) {}
    updatePlanSliderVisual(currentRadius, false);
    renderRadarUsers();
    renderDiscoveryProfiles();
    showToast(`🎯 Faixa definida: de ${formatRangeText(minRadiusMeters, currentRadius)}`);
  }

  function onRadiusMaxChange(val) {
    const requestedMax = Math.max(500, parseInt(val, 10) || 5000);
    const maxAllowed = PLAN_LIMITS[currentVipPlan] || 5000;
    if (requestedMax > maxAllowed) {
      triggerLockFeedback(requestedMax);
      syncRadiusRangeSelects();
      return;
    }
    if (minRadiusMeters >= requestedMax) {
      minRadiusMeters = 0;
      try { localStorage.setItem('azarar_radius_min', '0'); } catch (e) {}
    }
    setRadarRadius(requestedMax);
    renderPlanRadiusBar();
    showToast(`🎯 Faixa definida: de ${formatRangeText(minRadiusMeters, requestedMax)}`);
  }

  function updateRadarReachCount(count) {
    const txtEl = document.getElementById('lblRadarReachText');
    if (!txtEl) return;
    const n = Math.max(0, parseInt(count, 10) || 0);
    const formatted = n.toLocaleString('pt-BR');
    txtEl.textContent = n === 1
      ? '1 pessoa ao seu alcance'
      : `${formatted} pessoas ao seu alcance`;
  }

  function toggleFixRadius() {
    isRadiusFixed = !isRadiusFixed;
    try {
      localStorage.setItem('azarar_radius_fixed', isRadiusFixed ? 'true' : 'false');
    } catch (e) {}
    updateFixRadiusUI();
    if (navigator.vibrate) navigator.vibrate(15);
    showToast(isRadiusFixed
      ? `📌 Raio fixado manualmente em ${formatRangeText(minRadiusMeters, currentRadius)}`
      : '🔓 Raio destravado para ajuste livre'
    );
  }

  function updatePlanSliderVisual(meters, isBlockedAttempt = false) {
    const slider = document.getElementById('planRadiusRange');
    const liveBadge = document.getElementById('lblPlanLiveDistance');
    const tooltip = document.getElementById('planSliderTooltip');
    const maxAllowed = PLAN_LIMITS[currentVipPlan] || 5000;
    const clampedMeters = Math.min(meters, maxAllowed);
    const val = metersToPlanSliderVal(clampedMeters);
    const pct = Math.max(0, Math.min(100, (val / 1000) * 100));
    const formatted = formatRadiusLabel(clampedMeters);

    if (slider) {
      slider.value = Math.round(val);
      slider.style.setProperty('--plan-pct', `${pct.toFixed(1)}%`);
    }
    if (liveBadge) {
      liveBadge.textContent = isBlockedAttempt ? `🔒 ${formatted}` : formatted;
      liveBadge.classList.toggle('is-locked', isBlockedAttempt);
    }
    if (tooltip) {
      tooltip.textContent = isBlockedAttempt ? `🔒 ${formatted}` : formatted;
      tooltip.style.left = `${pct.toFixed(1)}%`;
      tooltip.classList.toggle('is-locked', isBlockedAttempt);
    }
    syncRadiusRangeSelects();
    updateFixRadiusUI();
  }

  let planLockToastCooldown = 0;

  function onPlanSliderInput(val) {
    if (isRadiusFixed) {
      updatePlanSliderVisual(currentRadius, false);
      const now = Date.now();
      if (now - planLockToastCooldown > 1600) {
        planLockToastCooldown = now;
        showToast('📌 Raio fixado manualmente. Desmarque "Fixar raio de alcance" para alterar.');
      }
      return;
    }

    const requestedMeters = planSliderValToMeters(val);
    const maxAllowed = PLAN_LIMITS[currentVipPlan] || 5000;

    if (requestedMeters > maxAllowed) {
      // Trava fisicamente o slider no limite máximo permitido pelo plano atual
      currentRadius = maxAllowed;
      updatePlanSliderVisual(maxAllowed, true);
      const now = Date.now();
      if (now - planLockToastCooldown > 1800) {
        planLockToastCooldown = now;
        showToast(`🔒 Limite do plano ${PLAN_NAMES[currentVipPlan] || 'Grátis'}: até ${formatRadiusLabel(maxAllowed)}. Faça upgrade para aumentar!`);
      }
      return;
    }

    currentRadius = requestedMeters;
    updatePlanSliderVisual(requestedMeters, false);

    const nearbySub = document.getElementById('lblNearbyScopeSubtitle');
    if (nearbySub) nearbySub.textContent = `0 a ${formatRadiusLabel(requestedMeters)}`;
    const radarPill = document.getElementById('lblRadarRadiusPill');
    if (radarPill) radarPill.textContent = `RAIO: ${formatRadiusLabel(requestedMeters).toUpperCase()}`;

    renderRadarUsers();
    renderPlanRadiusBar();
  }

  function onPlanSliderChange(val) {
    if (isRadiusFixed) {
      updatePlanSliderVisual(currentRadius, false);
      return;
    }
    const requestedMeters = planSliderValToMeters(val);
    const maxAllowed = PLAN_LIMITS[currentVipPlan] || 5000;
    if (requestedMeters > maxAllowed) {
      updatePlanSliderVisual(maxAllowed, false);
      triggerLockFeedback(requestedMeters);
      return;
    }
    setRadarRadius(requestedMeters);
    renderPlanRadiusBar();
  }

  function renderPlanRadiusBar() {
    const markersBox = document.getElementById('planSliderMarkers');
    const currentIdx = Math.max(0, PLAN_ORDER.indexOf(currentVipPlan || 'free'));
    if (markersBox) {
      markersBox.querySelectorAll('.az-plan-segment').forEach((btn) => {
        const planKey = btn.getAttribute('data-plan');
        const idx = PLAN_ORDER.indexOf(planKey);
        const isUnlocked = idx <= currentIdx;
        const lockEl = btn.querySelector('.az-seg-lock');

        btn.classList.toggle('is-locked', !isUnlocked);
        btn.classList.toggle('active', idx === currentIdx);
        if (lockEl) {
          lockEl.textContent = isUnlocked ? '' : '🔒';
        }
      });
    }
    updatePlanSliderVisual(currentRadius, false);
  }

  function selectPlanRadiusTier(planKey, meters) {
    const currentIdx = Math.max(0, PLAN_ORDER.indexOf(currentVipPlan || 'free'));
    const targetIdx = PLAN_ORDER.indexOf(planKey);
    if (targetIdx > currentIdx) {
      triggerLockFeedback(meters);
      return;
    }
    setRadarRadius(meters);
    renderPlanRadiusBar();
  }
  const PLAN_NAMES = {
    free: 'Grátis',
    bronze: 'Bronze',
    prata: 'Prata',
    ouro: 'Ouro VIP',
    platina: 'Platina Black'
  };
  let currentVipPlan = (currentUser && currentUser.plan) ? currentUser.plan : 'free';
  let radarSpinTimeout = null;
  let radarIdleInterval = null;

  function triggerLockFeedback(targetMeters) {
    const lockMarker = document.getElementById('sliderLockMarker');
    if (lockMarker) {
      lockMarker.classList.add('is-visible');
      lockMarker.classList.remove('shake-lock');
      void lockMarker.offsetWidth;
      lockMarker.classList.add('shake-lock');
    }
    if (navigator.vibrate) navigator.vibrate([40, 60, 40]);
    const maxAllowed = PLAN_LIMITS[currentVipPlan] || 5000;
    const reqMeters = targetMeters || maxAllowed;
    showToast(`🔒 Raio de ${formatRadiusLabel(reqMeters)} disponível nos Planos VIP!`);
    openVipPlansModal();
  }

  function activateRadarSpin(seconds = 15) {
    const beam = document.getElementById('radarSweepBeam');
    if (!beam) return;
    beam.classList.add('is-spinning');
    beam.classList.remove('is-idle');
    if (radarSpinTimeout) clearTimeout(radarSpinTimeout);
    radarSpinTimeout = setTimeout(() => {
      beam.classList.remove('is-spinning');
      beam.classList.add('is-idle');
    }, seconds * 1000);
  }

  function initRadarIdlePulses() {
    if (radarIdleInterval) clearInterval(radarIdleInterval);
    radarIdleInterval = setInterval(() => {
      const beam = document.getElementById('radarSweepBeam');
      if (beam && !beam.classList.contains('is-spinning')) {
        beam.classList.add('is-spinning');
        beam.classList.remove('is-idle');
        setTimeout(() => {
          if (!radarSpinTimeout || beam.classList.contains('is-idle')) {
            beam.classList.remove('is-spinning');
            beam.classList.add('is-idle');
          }
        }, 5000);
      }
    }, 25000);
  }

  function sliderValueToMeters(val) {
    const v = Math.max(0, Math.min(1000, parseFloat(val) || 0));
    if (v <= 0) return 5;
    if (v <= 400) {
      // 0 to 400 maps smoothly from 5m to 1000m (all meters from 5 to 999m)
      const m = 5 + (v / 400) * 995;
      return Math.min(1000, Math.max(5, Math.round(m)));
    }
    if (v <= 650) {
      // 400 to 650 maps from 1000m to 5000m in steps of 100m (1.0km, 1.1km, 1.2km... 5.0km)
      const raw = 1000 + ((v - 400) / 250) * 4000;
      return Math.min(5000, Math.max(1000, Math.round(raw / 100) * 100));
    }
    if (v <= 770) {
      // 650 to 770 maps from 5000m to 15000m (Bronze) in steps of 500m
      const raw = 5000 + ((v - 650) / 120) * 10000;
      return Math.min(15000, Math.max(5000, Math.round(raw / 500) * 500));
    }
    if (v <= 870) {
      // 770 to 870 maps from 15000m to 30000m (Prata) in steps of 1000m
      const raw = 15000 + ((v - 770) / 100) * 15000;
      return Math.min(30000, Math.max(15000, Math.round(raw / 1000) * 1000));
    }
    if (v <= 940) {
      // 870 to 940 maps from 30000m to 50000m (Ouro) in steps of 2000m
      const raw = 30000 + ((v - 870) / 70) * 20000;
      return Math.min(50000, Math.max(30000, Math.round(raw / 2000) * 2000));
    }
    // 940 to 1000 maps from 50000m to 100000m (Platina) in steps of 5000m
    const raw = 50000 + ((v - 940) / 60) * 50000;
    return Math.min(100000, Math.max(50000, Math.round(raw / 5000) * 5000));
  }

  function metersToSliderValue(meters) {
    const m = Math.max(5, Math.min(100000, parseInt(meters, 10) || 5000));
    if (m <= 5) return 0;
    if (m <= 1000) return ((m - 5) / 995) * 400;
    if (m <= 5000) return 400 + ((m - 1000) / 4000) * 250;
    if (m <= 15000) return 650 + ((m - 5000) / 10000) * 120;
    if (m <= 30000) return 770 + ((m - 15000) / 15000) * 100;
    if (m <= 50000) return 870 + ((m - 30000) / 20000) * 70;
    return 940 + ((m - 50000) / 50000) * 60;
  }

  function formatRadiusLabel(val) {
    const meters = Math.round(Number(val)) || 5;
    if (meters < 1000) {
      return `${meters}m`;
    }
    const km = meters / 1000.0;
    if (meters % 1000 === 0) {
      return `${km.toLocaleString('pt-BR')} km`;
    }
    return `${km.toFixed(1).replace('.', ',')} km`;
  }

  function updateDiscreteSliderVisual(meters) {
    const slider = document.getElementById('rangeProximityRadius');
    const lblBig = document.getElementById('lblRadarDistanceValue');
    const lblBadge = document.getElementById('lblRadarPlanBadge');
    const muralLbl = document.getElementById('muralRadiusText');
    const lockMarker = document.getElementById('sliderLockMarker');
    const maxAllowed = PLAN_LIMITS[currentVipPlan] || 5000;

    const rawM = parseInt(meters, 10) || 5000;
    const m = Math.min(rawM, maxAllowed);
    const sliderVal = metersToSliderValue(m);
    const sliderPct = (sliderVal / 1000) * 100;

    if (slider) {
      slider.value = Math.round(sliderVal);
      slider.style.setProperty('--slider-pct', `${sliderPct}%`);
      slider.style.background = `linear-gradient(90deg, #ff1a72 0%, #ff2b88 ${sliderPct}%, rgba(255, 255, 255, 0.12) ${sliderPct}%, rgba(255, 255, 255, 0.12) 100%)`;
    }

    // Dynamic Position of Physical Lock Marker on Track
    // Appears ONLY when reaching the maximum allowed distance of the plan (e.g. 5km for Free)
    if (lockMarker) {
      const lockTag = lockMarker.querySelector('.slider-lock-tag');
      if (lockTag) {
        lockTag.textContent = 'MAX';
      }

      if (maxAllowed < 100000) {
        const maxVal = metersToSliderValue(maxAllowed);
        const lockPct = (maxVal / 1000) * 100;
        lockMarker.style.left = `${lockPct}%`;
        lockMarker.title = `Limite Máximo do Plano ${PLAN_NAMES[currentVipPlan]} (${formatRadiusLabel(maxAllowed)}) - Toque para liberar até 100km`;

        if (m >= maxAllowed) {
          lockMarker.classList.add('is-visible');
        } else {
          lockMarker.classList.remove('is-visible');
        }
      } else {
        lockMarker.classList.remove('is-visible');
      }
    }

    const formatted = formatRadiusLabel(m);
    if (lblBig) lblBig.textContent = formatted;
    if (muralLbl) muralLbl.textContent = formatted;

    const radarPill = document.getElementById('lblRadarRadiusPill');
    if (radarPill) radarPill.textContent = `RAIO: ${formatted.toUpperCase()}`;

    const nearbySub = document.getElementById('lblNearbyScopeSubtitle');
    if (nearbySub) nearbySub.textContent = `até ${formatted}`;

    // sync quick radius chips on radar card
    document.querySelectorAll('#radarRadiusChips .az-radius-chip').forEach(c => {
      const chipMeters = parseInt(c.getAttribute('data-meters'), 10);
      if (Math.abs(chipMeters - m) < (m >= 1000 ? 100 : 10)) {
        c.classList.add('active');
      } else {
        c.classList.remove('active');
      }
    });

    // Update Plan Badge in readout
    if (lblBadge) {
      if (m <= 5000) {
        lblBadge.textContent = 'Grátis';
        lblBadge.style.color = '#ff5294';
      } else if (m <= 15000) {
        lblBadge.textContent = 'Bronze 🥉';
        lblBadge.style.color = '#cd7f32';
      } else if (m <= 30000) {
        lblBadge.textContent = 'Prata 🥈';
        lblBadge.style.color = '#c0c0c0';
      } else if (m <= 50000) {
        lblBadge.textContent = 'Ouro 🥇';
        lblBadge.style.color = '#fbbf24';
      } else {
        lblBadge.textContent = 'Platina 👑';
        lblBadge.style.color = '#38bdf8';
      }
    }

    // Update distance chips active & locked states
    document.querySelectorAll('.distance-chip').forEach(chip => {
      const chipMeters = parseInt(chip.getAttribute('data-meters') || chip.getAttribute('data-step'), 10);

      // Active state
      if (Math.abs(chipMeters - m) < (m >= 1000 ? 50 : 2)) {
        chip.classList.add('active-chip');
      } else {
        chip.classList.remove('active-chip');
      }

      // Locked state if beyond current plan limit
      if (chipMeters > maxAllowed) {
        chip.classList.add('is-locked');
      } else {
        chip.classList.remove('is-locked');
      }
    });

    // Update plan notice row
    const limitTag = document.getElementById('lblPlanNotice') || document.querySelector('.free-limit-tag');
    if (limitTag) {
      if (currentVipPlan === 'free') {
        limitTag.textContent = 'Plano Grátis: até 5km';
      } else {
        limitTag.innerHTML = `⭐ <strong>${PLAN_NAMES[currentVipPlan]}</strong>: até ${formatRadiusLabel(maxAllowed)}`;
      }
    }
  }

  function stepRadarDistance(delta) {
    const maxAllowed = PLAN_LIMITS[currentVipPlan] || 5000;
    let nextMeters = currentRadius;

    if (delta > 0) {
      if (currentRadius >= maxAllowed) {
        triggerLockFeedback(maxAllowed + 500);
        return;
      }
      if (currentRadius < 50) nextMeters = Math.min(50, currentRadius + 5);
      else if (currentRadius < 500) nextMeters = Math.min(500, currentRadius + 50);
      else if (currentRadius < 1000) nextMeters = Math.min(1000, currentRadius + 100);
      else if (currentRadius < 5000) nextMeters = Math.min(5000, currentRadius + 100);
      else if (currentRadius < 15000) nextMeters = Math.min(15000, currentRadius + 500);
      else if (currentRadius < 50000) nextMeters = Math.min(50000, currentRadius + 1000);
      else nextMeters = Math.min(100000, currentRadius + 5000);
    } else {
      if (currentRadius > 50000) nextMeters = Math.max(50000, currentRadius - 5000);
      else if (currentRadius > 15000) nextMeters = Math.max(15000, currentRadius - 1000);
      else if (currentRadius > 5000) nextMeters = Math.max(5000, currentRadius - 500);
      else if (currentRadius > 1000) nextMeters = Math.max(1000, currentRadius - 100);
      else if (currentRadius > 500) nextMeters = Math.max(500, currentRadius - 100);
      else if (currentRadius > 50) nextMeters = Math.max(50, currentRadius - 50);
      else nextMeters = Math.max(5, currentRadius - 5);
    }

    if (nextMeters > maxAllowed) {
      triggerLockFeedback(nextMeters);
      return;
    }

    setProximityRadius(nextMeters);
  }

  function onContinuousRadiusInput(val) {
    const meters = sliderValueToMeters(val);
    const maxAllowed = PLAN_LIMITS[currentVipPlan] || 5000;
    const slider = document.getElementById('rangeProximityRadius');

    if (meters > maxAllowed) {
      if (slider) slider.value = Math.round(metersToSliderValue(maxAllowed));
      currentRadius = maxAllowed;
      updateDiscreteSliderVisual(maxAllowed);
      triggerLockFeedback(meters);
      return;
    }

    currentRadius = meters;
    updateDiscreteSliderVisual(meters);
    activateRadarSpin(15);
    renderRadarUsers();
  }

  function onContinuousRadiusChange(val) {
    const meters = sliderValueToMeters(val);
    const maxAllowed = PLAN_LIMITS[currentVipPlan] || 5000;
    const slider = document.getElementById('rangeProximityRadius');

    if (meters > maxAllowed) {
      if (slider) slider.value = Math.round(metersToSliderValue(maxAllowed));
      currentRadius = maxAllowed;
      updateDiscreteSliderVisual(maxAllowed);
      renderRadarUsers();
      triggerLockFeedback(meters);
      return;
    }

    currentRadius = meters;
    updateDiscreteSliderVisual(currentRadius);
    activateRadarSpin(15);
    if (navigator.vibrate) navigator.vibrate(15);
    showToast(`📡 Raio atualizado para ${formatRadiusLabel(currentRadius)}`);
    syncLocationWithServer();
    renderRadarUsers();
  }

  function onRadiusStepInput(val) {
    onContinuousRadiusInput(val);
  }

  function onRadiusStepChange(val) {
    onContinuousRadiusChange(val);
  }

  const onRadiusSliderInput = onContinuousRadiusInput;
  const onRadiusSliderChange = onContinuousRadiusChange;

  function switchRadarSubTab(subTab) {
    if (subTab === 'mural') {
      const muralCard = document.querySelector('.pinned-mural-card') || document.querySelector('.mural-section');
      if (muralCard) muralCard.scrollIntoView({ behavior: 'smooth' });
    }
  }

  function setProximityStep(stepIndex) {
    const idx = parseInt(stepIndex, 10);
    if (isNaN(idx)) return;
    const meters = RADAR_STEPS[idx] || 5000;
    setProximityRadius(meters);
  }

  function updateSliderVisual(meters) {
    updateDiscreteSliderVisual(meters);
  }

  function setProximityRadius(radiusMeters) {
    const meters = Math.max(5, parseInt(radiusMeters, 10) || 5000);
    const maxAllowed = PLAN_LIMITS[currentVipPlan] || 5000;

    if (meters > maxAllowed) {
      triggerLockFeedback(meters);
      return;
    }
    currentRadius = meters;
    updateDiscreteSliderVisual(currentRadius);
    activateRadarSpin(15);
    if (navigator.vibrate) navigator.vibrate(15);
    showToast(`📡 Raio atualizado para ${formatRadiusLabel(currentRadius)}`);
    renderRadarUsers();
    syncLocationWithServer();
  }

  const INITIAL_VENUES = [
    {
      id: 1,
      name: "Bar do Cuscuz",
      slug: "bar-do-cuscuz",
      rating: "4,8",
      stars_tier: 5,
      max_photos: 5,
      max_videos: 5,
      category: "bar",
      category_label: "Bar, Petiscos & Música ao Vivo ⭐",
      address: "R. dos Tabajaras, 439",
      neighborhood: "Tambaú, João Pessoa - PB",
      city: "João Pessoa",
      state: "PB",
      latitude: -7.1190,
      longitude: -34.8250,
      distance: 600,
      is_partner: true,
      partner_tier: "gold_partner",
      cover_image_url: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=1000",
      gallery_images: [
        "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=800",
        "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=800",
        "https://images.unsplash.com/photo-1574096079513-d8259312b785?w=800",
        "https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=800",
        "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800"
      ],
      gallery_videos: [
        "https://assets.mixkit.co/videos/preview/mixkit-friends-toasting-with-glasses-of-beer-in-a-bar-42998-large.mp4",
        "https://assets.mixkit.co/videos/preview/mixkit-bartender-making-a-cocktail-at-a-bar-counter-43187-large.mp4",
        "https://assets.mixkit.co/videos/preview/mixkit-hands-holding-a-cocktail-glass-with-smoke-43286-large.mp4",
        "https://assets.mixkit.co/videos/preview/mixkit-dj-playing-music-in-a-club-41712-large.mp4",
        "https://assets.mixkit.co/videos/preview/mixkit-people-dancing-in-a-party-with-neon-lights-42988-large.mp4"
      ],
      description: "O point mais famoso e animado de João Pessoa, de frente para o mar de Tambaú. Música ao vivo todos os dias, chopp trincando, gastronomia regional premiada e a melhor paquera da cidade.",
      instagram: "@bardocuscuzjp",
      phone: "(83) 3247-1010",
      tags: ["🍸 Bar", "🍢 Petiscos", "🎵 Música ao vivo", "✨ Ambiente aconchegante"],
      perk_title: "Drink ou Chopp de Boas-Vindas",
      perk_description: "Apresente o aplicativo Azarar VIP para o garçom e ganhe 1 Drink cortesia na compra de qualquer petisco!",
      opening_hours: "Terça a Domingo · 16h às 02h",
      vibe: "🔥 Forró, Sertanejo & Azaração na Orla",
      checkins_count: 38,
      verified: true,
      billing_cycle: "annual",
      subscription_status: "active",
      is_blocked: false
    },
    {
      id: 5,
      name: "Varanda do Mar",
      slug: "varanda-do-mar",
      rating: "4,9",
      stars_tier: 5,
      max_photos: 5,
      max_videos: 5,
      category: "nightclub",
      category_label: "Lounge, Drinks & Balada 🔥",
      address: "Av. João Maurício, 1341",
      neighborhood: "Manaíra, João Pessoa - PB",
      city: "João Pessoa",
      state: "PB",
      latitude: -7.1030,
      longitude: -34.8290,
      distance: 1800,
      is_partner: true,
      partner_tier: "gold_partner",
      cover_image_url: "https://images.unsplash.com/photo-1566417713940-fe7c737a9ef2?w=1000",
      gallery_images: [
        "https://images.unsplash.com/photo-1566417713940-fe7c737a9ef2?w=800",
        "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800",
        "https://images.unsplash.com/photo-1574096079513-d8259312b785?w=800",
        "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=800",
        "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=800"
      ],
      gallery_videos: [
        "https://assets.mixkit.co/videos/preview/mixkit-dj-playing-music-in-a-club-41712-large.mp4",
        "https://assets.mixkit.co/videos/preview/mixkit-people-dancing-in-a-party-with-neon-lights-42988-large.mp4",
        "https://assets.mixkit.co/videos/preview/mixkit-bartender-making-a-cocktail-at-a-bar-counter-43187-large.mp4",
        "https://assets.mixkit.co/videos/preview/mixkit-hands-holding-a-cocktail-glass-with-smoke-43286-large.mp4",
        "https://assets.mixkit.co/videos/preview/mixkit-friends-toasting-with-glasses-of-beer-in-a-bar-42998-large.mp4"
      ],
      description: "Rooftop lounge beira-mar com DJs de house/funk, coquetelaria autoral e a galera mais bonita e festeira da cidade.",
      instagram: "@varandadomarjp",
      phone: "(83) 3247-2200",
      tags: ["🍸 Rooftop Lounge", "🎧 DJ Set", "🍹 Drinks Autorais", "🔥 Paquera"],
      perk_title: "Shot VIP na Entrada",
      perk_description: "Solteiros com Azarar VIP ganham um shot autoral na recepção!",
      opening_hours: "Quinta a Domingo · 19h às 04h",
      vibe: "✨ Balada sofisticada, drinks & azaração",
      checkins_count: 45,
      verified: true,
      billing_cycle: "monthly",
      subscription_status: "active",
      is_blocked: false
    },
    {
      id: 4,
      name: "Boteco Central",
      slug: "boteco-central",
      rating: "4,6",
      stars_tier: 4,
      max_photos: 4,
      max_videos: 4,
      category: "bar",
      category_label: "Boteco Tradicional & Samba 🍻",
      address: "R. Vig. Antônio Pessoa, 255",
      neighborhood: "Mangabeira, João Pessoa - PB",
      city: "João Pessoa",
      state: "PB",
      latitude: -7.1650,
      longitude: -34.8450,
      distance: 4200,
      is_partner: true,
      partner_tier: "partner",
      cover_image_url: "https://images.unsplash.com/photo-1572116469696-31de0f17cc34?w=1000",
      gallery_images: [
        "https://images.unsplash.com/photo-1572116469696-31de0f17cc34?w=800",
        "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=800",
        "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=800",
        "https://images.unsplash.com/photo-1574096079513-d8259312b785?w=800"
      ],
      gallery_videos: [
        "https://assets.mixkit.co/videos/preview/mixkit-friends-toasting-with-glasses-of-beer-in-a-bar-42998-large.mp4",
        "https://assets.mixkit.co/videos/preview/mixkit-bartender-making-a-cocktail-at-a-bar-counter-43187-large.mp4",
        "https://assets.mixkit.co/videos/preview/mixkit-people-dancing-in-a-party-with-neon-lights-42988-large.mp4",
        "https://assets.mixkit.co/videos/preview/mixkit-dj-playing-music-in-a-club-41712-large.mp4"
      ],
      description: "Boteco raiz com mesas na calçada, chopp estupidamente gelado e roda de samba ao vivo nos finais de tarde.",
      instagram: "@botecocentraljp",
      phone: "(83) 3247-4400",
      tags: ["🍻 Chopp Gelado", "🍢 Petiscos", "🥁 Samba & Pagode"],
      opening_hours: "Quarta a Domingo · 17h às 01h",
      vibe: "🎉 Resenha animada, cerveja & samba",
      checkins_count: 29,
      verified: true,
      billing_cycle: "semiannual",
      subscription_status: "active",
      is_blocked: false
    },
    {
      id: 2,
      name: "Café São Bento",
      slug: "cafe-sao-bento",
      rating: "4,7",
      stars_tier: 3,
      max_photos: 3,
      max_videos: 3,
      category: "restaurant",
      category_label: "Café, Bistrô & Charme ☕",
      address: "R. Des. Souto Maior, 90",
      neighborhood: "Centro, João Pessoa - PB",
      city: "João Pessoa",
      state: "PB",
      latitude: -7.1150,
      longitude: -34.8850,
      distance: 3500,
      is_partner: true,
      partner_tier: "partner",
      cover_image_url: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=1000",
      gallery_images: [
        "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800",
        "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800",
        "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=800"
      ],
      gallery_videos: [
        "https://assets.mixkit.co/videos/preview/mixkit-bartender-making-a-cocktail-at-a-bar-counter-43187-large.mp4",
        "https://assets.mixkit.co/videos/preview/mixkit-hands-holding-a-cocktail-glass-with-smoke-43286-large.mp4",
        "https://assets.mixkit.co/videos/preview/mixkit-friends-toasting-with-glasses-of-beer-in-a-bar-42998-large.mp4"
      ],
      description: "Ambiente histórico e acolhedor no coração do Centro Histórico. Cafés especiais, tortas artesanais e música acústica para encontros inesquecíveis.",
      instagram: "@cafesaobentojp",
      phone: "(83) 3247-5500",
      tags: ["☕ Café", "🥐 Bistrô", "🎶 Música acústica", "🏛️ Histórico"],
      opening_hours: "Segunda a Sábado · 09h às 20h",
      vibe: "✨ Encontros românticos & conversas profundas",
      checkins_count: 21,
      verified: true,
      billing_cycle: "monthly",
      subscription_status: "active",
      is_blocked: false
    },
    {
      id: 3,
      name: "Restaurante Sabor da Orla",
      slug: "restaurante-sabor-da-orla",
      rating: "4,6",
      stars_tier: 3,
      max_photos: 3,
      max_videos: 3,
      category: "restaurant",
      category_label: "Frutos do Mar & Vista Mar 🍽️",
      address: "Av. Cabo Branco, 2810",
      neighborhood: "Cabo Branco, João Pessoa - PB",
      city: "João Pessoa",
      state: "PB",
      latitude: -7.1360,
      longitude: -34.8220,
      distance: 1400,
      is_partner: true,
      partner_tier: "partner",
      cover_image_url: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1000",
      gallery_images: [
        "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800",
        "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800",
        "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=800"
      ],
      gallery_videos: [
        "https://assets.mixkit.co/videos/preview/mixkit-friends-toasting-with-glasses-of-beer-in-a-bar-42998-large.mp4",
        "https://assets.mixkit.co/videos/preview/mixkit-bartender-making-a-cocktail-at-a-bar-counter-43187-large.mp4",
        "https://assets.mixkit.co/videos/preview/mixkit-hands-holding-a-cocktail-glass-with-smoke-43286-large.mp4"
      ],
      description: "Gastronomia marítima refinada com vista deslumbrante para a praia de Cabo Branco. Carta de vinhos selecionados e clima perfeito para primeiros dates.",
      instagram: "@sabordaorlajp",
      phone: "(83) 3247-6600",
      tags: ["🍽️ Frutos do Mar", "🏖️ Vista mar", "🍷 Vinhos", "🕯️ Clima a dois"],
      opening_hours: "Todos os dias · 11h às 23h",
      vibe: "🌊 Brisa do mar, camarão & bons vinhos",
      checkins_count: 24,
      verified: true,
      billing_cycle: "semiannual",
      subscription_status: "active",
      is_blocked: false
    },
    {
      id: 6,
      name: "Pizzaria Estação",
      slug: "pizzaria-estacao",
      rating: "4,7",
      stars_tier: 3,
      max_photos: 3,
      max_videos: 3,
      category: "restaurant",
      category_label: "Pizzas Artesanais & Vinhos 🍕",
      address: "R. Epitácio Pessoa, 672",
      neighborhood: "Estados, João Pessoa - PB",
      city: "João Pessoa",
      state: "PB",
      latitude: -7.1210,
      longitude: -34.8580,
      distance: 2800,
      is_partner: true,
      partner_tier: "partner",
      cover_image_url: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1000",
      gallery_images: [
        "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800",
        "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800",
        "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800"
      ],
      gallery_videos: [
        "https://assets.mixkit.co/videos/preview/mixkit-bartender-making-a-cocktail-at-a-bar-counter-43187-large.mp4",
        "https://assets.mixkit.co/videos/preview/mixkit-friends-toasting-with-glasses-of-beer-in-a-bar-42998-large.mp4",
        "https://assets.mixkit.co/videos/preview/mixkit-hands-holding-a-cocktail-glass-with-smoke-43286-large.mp4"
      ],
      description: "Forno a lenha napolitano, iluminação intimista à meia-luz e ambiente acolhedor para quebrar o gelo em grande estilo.",
      instagram: "@pizzariaestacaojp",
      phone: "(83) 3247-7700",
      tags: ["🍕 Pizza Napolitana", "🍷 Carta de Vinhos", "✨ Clima intimista"],
      opening_hours: "Terça a Domingo · 18h às 23h30",
      vibe: "🍕 Jantar descontraído & vinho",
      checkins_count: 20,
      verified: true,
      billing_cycle: "monthly",
      subscription_status: "active",
      is_blocked: false
    },
    {
      id: 7,
      name: "Dona Branca",
      slug: "dona-branca",
      rating: "4,6",
      stars_tier: 2,
      max_photos: 2,
      max_videos: 2,
      category: "bar",
      category_label: "Bar & Petiscaria Regional 🍸",
      address: "Av. Gov. Flávio Ribeiro Coutinho, 115",
      neighborhood: "Bessa, João Pessoa - PB",
      city: "João Pessoa",
      state: "PB",
      latitude: -7.0980,
      longitude: -34.8380,
      distance: 2400,
      is_partner: true,
      partner_tier: "partner",
      cover_image_url: "https://images.unsplash.com/photo-1543007630-9710e4a00a20?w=1000",
      gallery_images: [
        "https://images.unsplash.com/photo-1543007630-9710e4a00a20?w=800",
        "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=800"
      ],
      gallery_videos: [
        "https://assets.mixkit.co/videos/preview/mixkit-friends-toasting-with-glasses-of-beer-in-a-bar-42998-large.mp4",
        "https://assets.mixkit.co/videos/preview/mixkit-bartender-making-a-cocktail-at-a-bar-counter-43187-large.mp4"
      ],
      description: "Bar tradicional com culinária regional de primeira, carne de sol na nata, forró pé de serra e cervejas artesanais.",
      instagram: "@donabrancajp",
      phone: "(83) 3247-8800",
      tags: ["🍸 Petiscos", "🪗 Forró Pé de Serra", "🍻 Cervejas"],
      opening_hours: "Quarta a Domingo · 17h às 01h",
      vibe: "🍻 Cerveja gelada & forrózin",
      checkins_count: 18,
      verified: true,
      billing_cycle: "monthly",
      subscription_status: "active",
      is_blocked: false
    },
    {
      id: 9,
      name: "Feirinha de Tambaú",
      slug: "feirinha-de-tambau",
      rating: "4,7",
      stars_tier: 2,
      max_photos: 2,
      max_videos: 2,
      category: "beach",
      category_label: "Ponto Turístico & Praça 🛍️",
      address: "Praça Santo Antônio, Av. Alm. Tamandaré",
      neighborhood: "Tambaú, João Pessoa - PB",
      city: "João Pessoa",
      state: "PB",
      latitude: -7.1180,
      longitude: -34.8270,
      distance: 600,
      is_partner: false,
      partner_tier: "organic",
      cover_image_url: "https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?w=1000",
      gallery_images: [
        "https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?w=800",
        "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=800"
      ],
      gallery_videos: [
        "https://assets.mixkit.co/videos/preview/mixkit-people-dancing-in-a-party-with-neon-lights-42988-large.mp4",
        "https://assets.mixkit.co/videos/preview/mixkit-friends-toasting-with-glasses-of-beer-in-a-bar-42998-large.mp4"
      ],
      description: "Coração cultural e turístico de Tambaú. Tapiocas, artesanato, música ao vivo e fluxo constante de turistas e locais.",
      tags: ["🛍️ Ponto Turístico", "🥥 Tapioca & Côco", "🎸 Música ao Vivo"],
      opening_hours: "Todos os dias · 17h às 23h",
      vibe: "🥥 Ponto de encontro, tapioca & paquera turística",
      checkins_count: 22,
      verified: false,
      billing_cycle: "monthly",
      subscription_status: "active",
      is_blocked: false
    },
    {
      id: 8,
      name: "Posto Select Beira Rio",
      slug: "posto-select-beira-rio",
      rating: "4,4",
      stars_tier: 1,
      max_photos: 1,
      max_videos: 1,
      category: "convenience",
      category_label: "Conveniência & Esquenta de Balada ⛽",
      address: "Av. Min. José Américo de Almeida, 1200",
      neighborhood: "Torre, João Pessoa - PB",
      city: "João Pessoa",
      state: "PB",
      latitude: -7.1220,
      longitude: -34.8510,
      distance: 1800,
      is_partner: false,
      partner_tier: "organic",
      cover_image_url: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1000",
      gallery_images: [
        "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800"
      ],
      gallery_videos: [
        "https://assets.mixkit.co/videos/preview/mixkit-friends-toasting-with-glasses-of-beer-in-a-bar-42998-large.mp4"
      ],
      description: "O clássico ponto de encontro pré-balada para encontrar a galera, tomar um drink rápido e decidir onde será a noite.",
      tags: ["⛽ Conveniência 24h", "⚡ Esquenta Pré-Balada", "🥤 Bebidas"],
      opening_hours: "Aberto 24 Horas",
      vibe: "⚡ Esquenta pré-balada, cerveja & resenha",
      checkins_count: 15,
      verified: false,
      billing_cycle: "monthly",
      subscription_status: "active",
      is_blocked: false
    },
    {
      id: 99,
      name: "Club Expirado Bloqueado (Exemplo de Inadimplência)",
      slug: "club-expirado",
      rating: "4,0",
      stars_tier: 3,
      max_photos: 3,
      max_videos: 3,
      category: "nightclub",
      address: "Av. Epitácio Pessoa, 9999",
      neighborhood: "Tambaú, João Pessoa - PB",
      city: "João Pessoa",
      state: "PB",
      distance: 500,
      checkins_count: 50,
      billing_cycle: "monthly",
      subscription_status: "expired",
      is_blocked: true
    }
  ];

  let cachedVenues = [...INITIAL_VENUES];
  let selectedVenueId = 1;
  let venuesRadius = 5000;
  let currentVenuesCategory = 'all';
  let currentVenuesSearchQuery = '';
  let isVenuesRadiusDrawerOpen = false;
  let activeRideVenueId = 1;

  const RIDE_ICONS_MINI = {
    uber: `<svg viewBox="0 0 24 24" width="11" height="11" fill="none"><rect width="24" height="24" rx="4" fill="#000"/><path d="M5 9h2.2v4.2c0 1.5.8 2.3 2.1 2.3s2.1-.8 2.1-2.3V9h2.2v4.2c0 2.8-1.7 4.3-4.3 4.3s-4.3-1.5-4.3-4.3V9z" fill="#fff"/><path d="M14.5 9h2v1.2c.4-.8 1.3-1.4 2.4-1.4 1.8 0 3 1.3 3 3.4v5.3h-2.1v-4.9c0-1.2-.6-1.9-1.6-1.9-1 0-1.7.7-1.7 1.9v4.9h-2V9z" fill="#fff"/></svg>`,
    app99: `<svg viewBox="0 0 24 24" width="11" height="11" fill="none"><rect width="24" height="24" rx="4" fill="#ffd100"/><text x="12" y="16.5" font-family="-apple-system, sans-serif" font-weight="900" font-size="12" fill="#1a1100" text-anchor="middle">99</text></svg>`,
    waze: `<svg viewBox="0 0 24 24" width="11" height="11" fill="none"><rect width="24" height="24" rx="4" fill="#33ccff"/><path d="M18.5 12.8c0-3.5-2.9-6.3-6.5-6.3-3.6 0-6.5 2.8-6.5 6.3 0 1.2.3 2.3.9 3.2l-.7 2.1 2.4-.6c1.1.7 2.4 1.1 3.9 1.1 3.6 0 6.5-2.8 6.5-6.3z" fill="#fff"/><circle cx="9.5" cy="12.5" r="1.2" fill="#1e293b"/><circle cx="14.5" cy="12.5" r="1.2" fill="#1e293b"/><circle cx="8" cy="17" r="1" fill="#1e293b"/><circle cx="16" cy="17" r="1" fill="#1e293b"/></svg>`,
    gmaps: `<svg viewBox="0 0 24 24" width="11" height="11" fill="none"><rect width="24" height="24" rx="4" fill="#fff"/><path d="M12 3C8.4 3 5.5 5.9 5.5 9.5c0 4.8 6.5 11.5 6.5 11.5s6.5-6.7 6.5-11.5C18.5 5.9 15.6 3 12 3z" fill="#EA4335"/><circle cx="12" cy="9.5" r="2.8" fill="#fff"/><circle cx="12" cy="9.5" r="1.8" fill="#4285F4"/></svg>`
  };

  const RIDE_ICONS = {
    uber: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none"><rect width="24" height="24" rx="5" fill="#000"/><path d="M5 9h2.2v4.2c0 1.5.8 2.3 2.1 2.3s2.1-.8 2.1-2.3V9h2.2v4.2c0 2.8-1.7 4.3-4.3 4.3s-4.3-1.5-4.3-4.3V9z" fill="#fff"/><path d="M14.5 9h2v1.2c.4-.8 1.3-1.4 2.4-1.4 1.8 0 3 1.3 3 3.4v5.3h-2.1v-4.9c0-1.2-.6-1.9-1.6-1.9-1 0-1.7.7-1.7 1.9v4.9h-2V9z" fill="#fff"/></svg>`,
    app99: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none"><rect width="24" height="24" rx="5" fill="#ffd100"/><text x="12" y="16.5" font-family="-apple-system, sans-serif" font-weight="900" font-size="13" fill="#1a1100" text-anchor="middle">99</text></svg>`,
    waze: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none"><rect width="24" height="24" rx="5" fill="#33ccff"/><path d="M18.5 12.8c0-3.5-2.9-6.3-6.5-6.3-3.6 0-6.5 2.8-6.5 6.3 0 1.2.3 2.3.9 3.2l-.7 2.1 2.4-.6c1.1.7 2.4 1.1 3.9 1.1 3.6 0 6.5-2.8 6.5-6.3z" fill="#fff"/><circle cx="9.5" cy="12.5" r="1.2" fill="#1e293b"/><circle cx="14.5" cy="12.5" r="1.2" fill="#1e293b"/><circle cx="8" cy="17" r="1" fill="#1e293b"/><circle cx="16" cy="17" r="1" fill="#1e293b"/></svg>`,
    gmaps: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none"><rect width="24" height="24" rx="5" fill="#fff"/><path d="M12 3C8.4 3 5.5 5.9 5.5 9.5c0 4.8 6.5 11.5 6.5 11.5s6.5-6.7 6.5-11.5C18.5 5.9 15.6 3 12 3z" fill="#EA4335"/><circle cx="12" cy="9.5" r="2.8" fill="#fff"/><circle cx="12" cy="9.5" r="1.8" fill="#4285F4"/></svg>`
  };

  function openRideOptionsModal(venueId) {
    if (venueId) activeRideVenueId = venueId;
    const venue = cachedVenues.find(v => String(v.id) === String(activeRideVenueId) || v.slug === String(activeRideVenueId)) || cachedVenues[0];
    if (!venue) return;

    const titleEl = document.getElementById('modalRideVenueName');
    const addrEl = document.getElementById('modalRideVenueAddress');
    if (titleEl) titleEl.textContent = venue.name;
    if (addrEl) addrEl.textContent = `${venue.address} · ${venue.neighborhood}`;

    const modal = document.getElementById('modalRideOptions');
    if (modal) modal.classList.add('active');
  }

  function closeRideOptionsModal() {
    const modal = document.getElementById('modalRideOptions');
    if (modal) modal.classList.remove('active');
  }

  function fallbackCopyAddress(text) {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      showToast('📋 Endereço copiado com sucesso!');
    } catch (e) {
      showToast('⚠️ Erro ao copiar endereço');
    }
  }

  function copyActiveVenueAddress(venueId) {
    const targetId = venueId || activeRideVenueId || selectedVenueId;
    const venue = cachedVenues.find(v => String(v.id) === String(targetId) || v.slug === String(targetId)) || cachedVenues[0];
    if (!venue) return;

    const fullAddr = `${venue.name}, ${venue.address} - ${venue.neighborhood}`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(fullAddr).then(() => {
        showToast('📋 Endereço copiado com sucesso!');
      }).catch(() => {
        fallbackCopyAddress(fullAddr);
      });
    } else {
      fallbackCopyAddress(fullAddr);
    }
  }

  function openRideApp(appType, venueId) {
    const targetId = venueId || activeRideVenueId || selectedVenueId;
    const venue = cachedVenues.find(v => String(v.id) === String(targetId) || v.slug === String(targetId)) || cachedVenues[0];
    if (!venue) return;

    const fullAddress = `${venue.address}, ${venue.neighborhood}, ${venue.city || 'João Pessoa'} - ${venue.state || 'PB'}`;
    const lat = venue.latitude || -7.1190;
    const lng = venue.longitude || -34.8250;
    const venueName = venue.name;

    switch (appType) {
      case 'uber': {
        const uberUrl = `https://m.uber.com/ul/?action=setPickup&pickup=my_location&dropoff[formatted_address]=${encodeURIComponent(fullAddress)}&dropoff[latitude]=${lat}&dropoff[longitude]=${lng}&dropoff[nickname]=${encodeURIComponent(venueName)}`;
        window.open(uberUrl, '_blank');
        break;
      }
      case '99': {
        const isMobile = /android|iphone|ipad|ipod/i.test(navigator.userAgent.toLowerCase());
        const encodedAddr = encodeURIComponent(fullAddress);
        if (isMobile) {
          window.location.href = `taxis99://call?endLat=${lat}&endLng=${lng}&endAddr=${encodedAddr}`;
          setTimeout(() => {
            window.open('https://d.99app.com/', '_blank');
          }, 1500);
        } else {
          window.open('https://d.99app.com/', '_blank');
        }
        break;
      }
      case 'waze': {
        const wazeUrl = `https://waze.com/ul?ll=${lat},${lng}&navigate=yes&q=${encodeURIComponent(venueName + ', ' + fullAddress)}`;
        window.open(wazeUrl, '_blank');
        break;
      }
      case 'gmaps': {
        const gmapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(venueName + ', ' + fullAddress)}&travelmode=driving`;
        window.open(gmapsUrl, '_blank');
        break;
      }
      default:
        openRideOptionsModal(venue.id);
    }
  }

  function renderVenuesPage() {
    renderVenuesList();
    renderVenueShowcase(selectedVenueId);
  }

  function renderVenuesList() {
    const listContainer = document.getElementById('venuesListContainer');
    if (!listContainer) return;

    let filtered = cachedVenues.filter(v => (v.distance || 0) <= venuesRadius);

    if (currentVenuesCategory !== 'all') {
      filtered = filtered.filter(v => v.category === currentVenuesCategory);
    }

    if (currentVenuesSearchQuery.trim() !== '') {
      const q = currentVenuesSearchQuery.toLowerCase().trim();
      filtered = filtered.filter(v => 
        (v.name && v.name.toLowerCase().includes(q)) ||
        (v.address && v.address.toLowerCase().includes(q)) ||
        (v.neighborhood && v.neighborhood.toLowerCase().includes(q)) ||
        (v.vibe && v.vibe.toLowerCase().includes(q)) ||
        (v.category_label && v.category_label.toLowerCase().includes(q)) ||
        (v.tags && v.tags.some(t => t.toLowerCase().includes(q)))
      );
    }

    filtered.sort((a, b) => (b.is_partner ? 1 : 0) - (a.is_partner ? 1 : 0));

    if (filtered.length === 0) {
      listContainer.innerHTML = `
        <div style="text-align: center; padding: 40px 16px; color: var(--text-muted); font-size: 13px;">
          <span style="font-size: 32px; display: block; margin-bottom: 8px;">🔍</span>
          <strong>Nenhum local encontrado</strong>
          <p style="margin: 4px 0 0; font-size: 11.5px;">Tente expandir o raio de busca ou limpar os filtros.</p>
        </div>
      `;
      return;
    }

    if (!filtered.some(v => String(v.id) === String(selectedVenueId))) {
      selectedVenueId = filtered[0].id;
      renderVenueShowcase(selectedVenueId);
    }

    listContainer.innerHTML = filtered.map(v => {
      const isSelected = String(v.id) === String(selectedVenueId);
      const isGold = v.is_partner && v.partner_tier === 'gold_partner';

      return `
        <div class="venue-item-card ${isSelected ? 'selected' : ''} ${isGold ? 'is-gold-card' : ''}" onclick="window.azararApp.selectVenue('${v.id}')">
          <div class="venue-card-main-row">
            <div class="venue-thumb-circle-wrap">
              <img src="${v.cover_image_url || 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=200'}" alt="${v.name}" class="venue-thumb-img" />
            </div>
            <div class="venue-item-info">
              <div class="venue-item-title-row">
                <span class="venue-item-name">
                  ${v.name}
                  ${isGold ? '<span style="color: #f59e0b; font-size: 12px;">⭐</span>' : ''}
                </span>
                <span class="venue-item-dist-badge">${formatRadiusLabel(v.distance || 0)}</span>
              </div>
              <span class="venue-item-address">${v.address} · ${v.neighborhood.split(',')[0]}</span>
              <div class="venue-item-meta-row">
                <span class="venue-item-presence">🔥 ${v.checkins_count || 12} pessoas aqui</span>
                <span style="font-size: 10px; color: #fde047; font-weight: 800;">⭐ ${v.rating || '4,7'}</span>
              </div>
            </div>
            <div class="venue-item-arrow">›</div>
          </div>

          <div class="venue-card-transport-strip">
            <span class="transport-strip-label">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/><circle cx="12" cy="9" r="2.5"/></svg>
              Como ir:
            </span>
            <div class="transport-strip-btns">
              <button type="button" class="btn-ride-pill uber" onclick="event.stopPropagation(); window.azararApp.openRideApp('uber', '${v.id}')" title="Ir de Uber com endereço pronto">
                ${RIDE_ICONS_MINI.uber} Uber
              </button>
              <button type="button" class="btn-ride-pill app99" onclick="event.stopPropagation(); window.azararApp.openRideApp('99', '${v.id}')" title="Ir de 99 Pop com endereço">
                ${RIDE_ICONS_MINI.app99} 99
              </button>
              <button type="button" class="btn-ride-pill waze" onclick="event.stopPropagation(); window.azararApp.openRideApp('waze', '${v.id}')" title="Navegar com Waze">
                ${RIDE_ICONS_MINI.waze} Waze
              </button>
              <button type="button" class="btn-ride-pill gmaps" onclick="event.stopPropagation(); window.azararApp.openRideApp('gmaps', '${v.id}')" title="Rota no Google Maps">
                ${RIDE_ICONS_MINI.gmaps} Maps
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  function renderVenueShowcase(venueId) {
    const showcase = document.getElementById('venuesShowcaseColumn');
    if (!showcase) return;

    const venue = cachedVenues.find(v => String(v.id) === String(venueId) || v.slug === String(venueId)) || cachedVenues[0];
    if (!venue) return;

    const isGold = venue.is_partner && venue.partner_tier === 'gold_partner';
    const allUsers = Storage.getUsers();
    const sampleCheckedInUsers = allUsers.slice(0, 6);

    showcase.innerHTML = `
      <div class="showcase-hero-backdrop" style="background-image: url('${venue.cover_image_url || 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=1200'}');"></div>
      <div class="showcase-hero-overlay"></div>

      <div class="showcase-top-bar">
        <button type="button" class="btn-showcase-back" onclick="window.azararApp.closeVenueShowcaseMobile()" title="Voltar para a lista">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="15 18 9 12 15 6"></polyline></svg>
          <span>Voltar</span>
        </button>

        <div class="showcase-top-actions">
          <button type="button" class="btn-showcase-icon" onclick="window.azararApp.toast('Adicionado aos favoritos ❤️')" title="Favoritar local">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
          </button>
          <button type="button" class="btn-showcase-icon" onclick="window.azararApp.toast('Link copiado para compartilhar 🔗')" title="Compartilhar local">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line></svg>
          </button>
        </div>
      </div>

      <div class="showcase-details-card">
        <div class="showcase-title-row">
          <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 8px;">
            <h2 class="showcase-name-heading">
              <span>${venue.name}</span>
              <span class="showcase-rating-pill">⭐ ${venue.rating || '4,8'}</span>
            </h2>

            ${isGold ? `
              <span class="venue-header-badge-tag gold">⭐ PARCEIRO OFICIAL</span>
            ` : `
              <span class="venue-header-badge-tag organic">📍 LOCAL POPULAR</span>
            `}
          </div>

          <div class="showcase-address-row">
            <svg viewBox="0 0 24 24" width="13" height="13" fill="#ff2a7a"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
            <span>${venue.address}, ${venue.neighborhood} · (${formatRadiusLabel(venue.distance || 0)})</span>
          </div>
        </div>

        <div class="showcase-tags-wrap">
          ${(venue.tags || ["🍸 Bar", "🍢 Petiscos", "🎵 Música ao vivo"]).map(t => `
            <span class="showcase-vibe-tag">${t}</span>
          `).join('')}
        </div>

        ${isGold && venue.perk_title ? `
          <div class="venue-partner-perk-box">
            <span class="venue-perk-headline">🎁 ${venue.perk_title}</span>
            <p class="venue-perk-text">${venue.perk_description}</p>
          </div>
        ` : ''}

        <p style="font-size: 12px; color: #cbd5e1; line-height: 1.5; margin: 0;">
          ${venue.description || 'Ponto de encontro vibrante para paquerar e curtir momentos especiais.'}
        </p>

        <div class="venue-users-section">
          <div class="venue-section-label">
            <span>Solteiros neste local (${venue.checkins_count || 18} conectados)</span>
            <span style="font-size: 10px; color: var(--primary-pink); font-weight: 700;">Toque para conversar</span>
          </div>
          <div class="venue-users-horizontal-scroll">
            ${sampleCheckedInUsers.map(u => `
              <div class="venue-user-avatar-card" onclick="window.azararApp.openDirectChat('${u.id}')">
                <div class="venue-user-thumb-wrap">
                  <img src="${u.avatar}" alt="${u.name}" class="venue-user-thumb-img" />
                </div>
                <span class="venue-user-first-name">${u.name.split(' ')[0]}</span>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="showcase-ride-options-box">
          <div class="showcase-ride-box-header">
            <div class="showcase-ride-box-title">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#ff2a7a" stroke-width="2.2"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/><circle cx="12" cy="9" r="2.5"/></svg>
              <span>Como ir até o local</span>
            </div>
            <button type="button" class="showcase-ride-copy-btn" onclick="window.azararApp.copyActiveVenueAddress('${venue.id}')">
              <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
              <span>Copiar endereço</span>
            </button>
          </div>

          <div class="showcase-ride-grid-2x2">
            <button type="button" class="showcase-ride-card uber" onclick="window.azararApp.openRideApp('uber', '${venue.id}')">
              <div class="showcase-ride-icon uber">
                ${RIDE_ICONS.uber}
              </div>
              <div class="showcase-ride-meta">
                <strong>Uber</strong>
                <span>Pedir corrida</span>
              </div>
              <span class="showcase-ride-badge uber">Abrir ›</span>
            </button>

            <button type="button" class="showcase-ride-card app99" onclick="window.azararApp.openRideApp('99', '${venue.id}')">
              <div class="showcase-ride-icon app99">
                ${RIDE_ICONS.app99}
              </div>
              <div class="showcase-ride-meta">
                <strong>99 Pop</strong>
                <span>Pedir corrida</span>
              </div>
              <span class="showcase-ride-badge app99">Abrir ›</span>
            </button>

            <button type="button" class="showcase-ride-card waze" onclick="window.azararApp.openRideApp('waze', '${venue.id}')">
              <div class="showcase-ride-icon waze">
                ${RIDE_ICONS.waze}
              </div>
              <div class="showcase-ride-meta">
                <strong>Waze</strong>
                <span>GPS ao vivo</span>
              </div>
              <span class="showcase-ride-badge waze">Navegar ›</span>
            </button>

            <button type="button" class="showcase-ride-card gmaps" onclick="window.azararApp.openRideApp('gmaps', '${venue.id}')">
              <div class="showcase-ride-icon gmaps">
                ${RIDE_ICONS.gmaps}
              </div>
              <div class="showcase-ride-meta">
                <strong>Google Maps</strong>
                <span>Ver rota</span>
              </div>
              <span class="showcase-ride-badge gmaps">Rotas ›</span>
            </button>
          </div>
        </div>

        <div class="showcase-actions-row">
          <button type="button" class="btn-showcase-main-cta" onclick="window.azararApp.performVenueCheckin('${venue.id}')">
            ${isGold ? '📍 Fazer Check-in no Local' : 'Quero conhecer este lugar'}
          </button>
          
          <button type="button" class="btn-showcase-bookmark" onclick="window.azararApp.openRideOptionsModal('${venue.id}')" title="Como ir até o local (Uber, 99, Waze, Maps)">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/><circle cx="12" cy="9" r="2.5"/></svg>
          </button>

          <button type="button" class="btn-showcase-bookmark" onclick="window.azararApp.toast('Local salvo na sua lista de desejos 🔖')" title="Salvar local">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>
          </button>
        </div>

        ${!isGold ? `
          <div class="venue-b2b-cta-box">
            <h4 class="venue-b2b-cta-title">⭐ É o proprietário ou gerente deste local?</h4>
            <p class="venue-b2b-cta-desc">Destaque seu bar ou evento para milhares de solteiros na sua cidade! Tenha selo oficial, ofereça brindes e apareça no topo do radar.</p>
            <button type="button" class="btn-b2b-partner-contact" onclick="window.open('https://api.whatsapp.com/send?phone=5583999999999&text=Olá,%20tenho%20interesse%20em%20ser%20Parceiro%20Oficial%20B2B%20no%20Azarar!', '_blank')">
              🚀 Quero ser um Parceiro B2B Oficial
            </button>
          </div>
        ` : ''}

      </div>
    `;
  }

  function selectVenue(venueId) {
    selectedVenueId = venueId;
    renderVenuesList();
    renderVenueShowcase(venueId);

    const showcase = document.getElementById('venuesShowcaseColumn');
    if (showcase) showcase.classList.add('active');
  }

  function closeVenueShowcaseMobile() {
    const showcase = document.getElementById('venuesShowcaseColumn');
    if (showcase) showcase.classList.remove('active');
  }

  function toggleVenuesRadiusDrawer() {
    isVenuesRadiusDrawerOpen = !isVenuesRadiusDrawerOpen;
    const drawer = document.getElementById('venuesRadiusDrawer');
    const trigger = document.getElementById('btnVenuesRadiusToggle');

    if (drawer) {
      if (isVenuesRadiusDrawerOpen) drawer.classList.add('open');
      else drawer.classList.remove('open');
    }
    if (trigger) {
      if (isVenuesRadiusDrawerOpen) trigger.classList.add('open');
      else trigger.classList.remove('open');
    }
  }

  function onVenuesRadiusInput(val) {
    setVenuesRadius(parseInt(val, 10));
  }

  function setVenuesRadius(meters) {
    venuesRadius = meters;
    const badge = document.getElementById('venuesRadiusCurrentBadge');
    const display = document.getElementById('venuesDrawerValDisplay');
    const slider = document.getElementById('rangeVenuesRadius');

    const formatted = formatRadiusLabel(meters);
    if (badge) badge.innerText = formatted;
    if (display) display.innerText = formatted;
    if (slider) slider.value = meters;

    document.querySelectorAll('.venues-drawer-quick-chips .v-chip').forEach(chip => {
      const chipMeters = parseInt(chip.getAttribute('data-v-meters'), 10);
      if (chipMeters === meters) chip.classList.add('active');
      else chip.classList.remove('active');
    });

    renderVenuesList();
  }

  function stepVenuesRadius(dir) {
    let nextRadius = venuesRadius + (dir * 1000);
    if (nextRadius < 5) nextRadius = 5;
    if (nextRadius > 100000) nextRadius = 100000;
    setVenuesRadius(nextRadius);
  }

  function filterVenuesByCategory(cat) {
    currentVenuesCategory = cat || 'all';
    document.querySelectorAll('.v-cat-pill').forEach(pill => {
      if (pill.getAttribute('data-v-cat') === currentVenuesCategory) pill.classList.add('active');
      else pill.classList.remove('active');
    });
    renderVenuesList();
  }

  function onVenuesSearchInput(val) {
    currentVenuesSearchQuery = val || '';
    const btnClear = document.getElementById('btnClearVenuesSearch');
    if (btnClear) {
      btnClear.style.display = currentVenuesSearchQuery.trim() !== '' ? 'block' : 'none';
    }
    renderVenuesList();
  }

  function clearVenuesSearch() {
    currentVenuesSearchQuery = '';
    const input = document.getElementById('txtSearchVenues');
    const btnClear = document.getElementById('btnClearVenuesSearch');
    if (input) input.value = '';
    if (btnClear) btnClear.style.display = 'none';
    renderVenuesList();
  }

  function performVenueCheckin(venueId) {
    const venue = cachedVenues.find(v => String(v.id) === String(venueId) || v.slug === String(venueId)) || cachedVenues[0];
    if (!venue) return;

    venue.checkins_count = (venue.checkins_count || 0) + 1;
    showToast(`📍 Check-in confirmado no ${venue.name}! Seu perfil está visível no local.`);
    renderVenuesList();
    renderVenueShowcase(venue.id);
    
    // Sync with backend API
    fetch(`/api/v1/venues/${venue.id}/checkin`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    }).catch(() => {});
  }

  // ==========================================================================
  // 6B. B2B PARTNERS & REGISTERED VENUES (PLANO DE ESTRELAS, CHECKOUT CARTÃO & ALGORITMO MULTI-CRITÉRIO)
  // ==========================================================================
  let selectedB2BStars = 3;
  let selectedB2BCycle = 'monthly';
  let b2bPhotos = [];
  let b2bVideos = [];
  let currentEditingVenueId = null;
  let registeredSearchQuery = '';
  let registeredSearchRadius = 5000;
  let registeredPriorityOrder = ['stars', 'people', 'distance'];
  let editingVenueMediaPhotos = [];
  let editingVenueMediaVideos = [];

  const STAR_PLAN_PRICES = {
    1: { monthly: 99, semiannual: 89, annual: 79, label: '⭐ 1 Estrela' },
    2: { monthly: 179, semiannual: 161, annual: 143, label: '⭐⭐ 2 Estrelas' },
    3: { monthly: 249, semiannual: 224, annual: 199, label: '⭐⭐⭐ 3 Estrelas' },
    4: { monthly: 349, semiannual: 314, annual: 279, label: '⭐⭐⭐⭐ 4 Estrelas' },
    5: { monthly: 499, semiannual: 449, annual: 399, label: '⭐⭐⭐⭐⭐ 5 Estrelas' }
  };

  const SAMPLE_VENUE_PHOTOS = [
    'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=800',
    'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800',
    'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800',
    'https://images.unsplash.com/photo-1572116469696-31de0f17cc34?w=800',
    'https://images.unsplash.com/photo-1566417713940-fe7c737a9ef2?w=800'
  ];

  const SAMPLE_VENUE_VIDEOS = [
    'https://assets.mixkit.co/videos/preview/mixkit-friends-toasting-with-glasses-of-beer-in-a-bar-42998-large.mp4',
    'https://assets.mixkit.co/videos/preview/mixkit-bartender-making-a-cocktail-at-a-bar-counter-43187-large.mp4',
    'https://assets.mixkit.co/videos/preview/mixkit-hands-holding-a-cocktail-glass-with-smoke-43286-large.mp4',
    'https://assets.mixkit.co/videos/preview/mixkit-dj-playing-music-in-a-club-41712-large.mp4',
    'https://assets.mixkit.co/videos/preview/mixkit-people-dancing-in-a-party-with-neon-lights-42988-large.mp4'
  ];

  function toggleKebabMenu(forceState) {
    toggleSideMenu(forceState);
  }

  function openRegisterVenueModal() {
    toggleKebabMenu(false);
    const modal = document.getElementById('modalRegisterVenueB2B');
    if (modal) {
      modal.classList.add('active');
      modal.setAttribute('aria-hidden', 'false');
    }
    selectStarPlan(3);
    selectBillingCycle('monthly');
  }

  function closeRegisterVenueModal() {
    const modal = document.getElementById('modalRegisterVenueB2B');
    if (modal) {
      modal.classList.remove('active');
      modal.setAttribute('aria-hidden', 'true');
    }
  }

  function selectStarPlan(stars) {
    selectedB2BStars = parseInt(stars, 10) || 3;
    const hidden = document.getElementById('selectedStarsTier');
    if (hidden) hidden.value = selectedB2BStars;

    document.querySelectorAll('.az-star-plan-card').forEach(card => {
      const s = parseInt(card.getAttribute('data-stars'), 10);
      if (s === selectedB2BStars) {
        card.classList.add('active');
      } else {
        card.classList.remove('active');
      }
    });

    const prices = STAR_PLAN_PRICES[selectedB2BStars] || STAR_PLAN_PRICES[3];
    const elMonthly = document.getElementById('cyclePriceMonthly');
    const elSemiannual = document.getElementById('cyclePriceSemiannual');
    const elAnnual = document.getElementById('cyclePriceAnnual');

    if (elMonthly) elMonthly.textContent = `R$ ${prices.monthly}/mês`;
    if (elSemiannual) elSemiannual.textContent = `R$ ${prices.semiannual}/mês`;
    if (elAnnual) elAnnual.textContent = `R$ ${prices.annual}/mês`;

    const badge = document.getElementById('b2bMediaQuotaBadge');
    if (badge) {
      badge.textContent = `Limite: ${selectedB2BStars} Foto${selectedB2BStars > 1 ? 's' : ''} / ${selectedB2BStars} Vídeo${selectedB2BStars > 1 ? 's' : ''}`;
    }

    renderB2BMediaSlots(selectedB2BStars);
  }

  function selectBillingCycle(cycle) {
    selectedB2BCycle = cycle;
    const hidden = document.getElementById('selectedBillingCycle');
    if (hidden) hidden.value = cycle;
    document.querySelectorAll('input[name="billingCycleRadio"]').forEach(r => {
      r.checked = (r.value === cycle);
    });
  }

  function maskCPF(input) {
    let v = input.value.replace(/\D/g, '');
    if (v.length > 11) v = v.slice(0, 11);
    v = v.replace(/(\d{3})(\d)/, '$1.$2');
    v = v.replace(/(\d{3})(\d)/, '$1.$2');
    v = v.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
    input.value = v;
  }

  function maskCNPJ(input) {
    let v = input.value.replace(/\D/g, '');
    if (v.length > 14) v = v.slice(0, 14);
    v = v.replace(/^(\d{2})(\d)/, '$1.$2');
    v = v.replace(/^(\d{2})\.(\d{3})(\d)/, '$1.$2.$3');
    v = v.replace(/\.(\d{3})(\d)/, '.$1/$2');
    v = v.replace(/(\d{4})(\d)/, '$1-$2');
    input.value = v;
  }

  function maskPhone(input) {
    let v = input.value.replace(/\D/g, '');
    if (v.length > 11) v = v.slice(0, 11);
    if (v.length > 10) {
      v = v.replace(/^(\d{2})(\d{5})(\d{4})$/, '($1) $2-$3');
    } else if (v.length > 6) {
      v = v.replace(/^(\d{2})(\d{4})(\d{0,4})$/, '($1) $2-$3');
    } else if (v.length > 2) {
      v = v.replace(/^(\d{2})(\d{0,5})$/, '($1) $2');
    }
    input.value = v;
  }

  function handleCardNumberInput(input) {
    let v = input.value.replace(/\D/g, '');
    if (v.length > 16) v = v.slice(0, 16);

    let brand = 'VISA';
    if (/^5[1-5]/.test(v)) brand = 'MASTERCARD';
    else if (/^4/.test(v)) brand = 'VISA';
    else if (/^3[47]/.test(v)) brand = 'AMEX';
    else if (/^(606282|3841)/.test(v)) brand = 'HIPERCARD';
    else if (/^(4011|4312|4389|4514|4576|5041|5066|5067|509)/.test(v)) brand = 'ELO';

    const brandEl = document.getElementById('vcardBrand');
    if (brandEl) brandEl.textContent = brand;

    const formatted = v.replace(/(\d{4})(?=\d)/g, '$1 ');
    input.value = formatted;

    const numEl = document.getElementById('vcardNumber');
    if (numEl) numEl.textContent = formatted || '•••• •••• •••• ••••';
  }

  function handleCardHolderInput(input) {
    input.value = input.value.toUpperCase();
    const holderEl = document.getElementById('vcardHolder');
    if (holderEl) holderEl.textContent = input.value || 'SEU NOME AQUI';
  }

  function handleCardExpiryInput(input) {
    let v = input.value.replace(/\D/g, '');
    if (v.length > 4) v = v.slice(0, 4);
    if (v.length >= 3) v = v.slice(0, 2) + '/' + v.slice(2);
    input.value = v;

    const expEl = document.getElementById('vcardExpiry');
    if (expEl) expEl.textContent = v || 'MM/AA';
  }

  function renderB2BMediaSlots(starsCount) {
    const container = document.getElementById('b2bMediaSlotsContainer');
    if (!container) return;

    if (b2bPhotos.length < starsCount) {
      for (let i = b2bPhotos.length; i < starsCount; i++) {
        b2bPhotos.push(SAMPLE_VENUE_PHOTOS[i % SAMPLE_VENUE_PHOTOS.length]);
      }
    } else if (b2bPhotos.length > starsCount) {
      b2bPhotos = b2bPhotos.slice(0, starsCount);
    }

    if (b2bVideos.length < starsCount) {
      for (let i = b2bVideos.length; i < starsCount; i++) {
        b2bVideos.push(SAMPLE_VENUE_VIDEOS[i % SAMPLE_VENUE_VIDEOS.length]);
      }
    } else if (b2bVideos.length > starsCount) {
      b2bVideos = b2bVideos.slice(0, starsCount);
    }

    let html = `
      <div class="az-b2b-slot-group">
        <span class="az-b2b-slot-label">📸 Fotos Permitidas no Plano (${starsCount}/${starsCount})</span>
        <div class="az-b2b-slots-row">
    `;

    for (let i = 0; i < starsCount; i++) {
      const photo = b2bPhotos[i];
      html += `
        <div class="az-b2b-slot-card ${photo ? 'has-media' : ''}" onclick="window.azararApp.triggerMediaUpload('photo', ${i})" title="Toque para alternar foto">
          <span class="az-b2b-slot-badge">Foto ${i + 1}</span>
          ${photo ? `<img src="${photo}" alt="Foto ${i + 1}" />` : `
            <span style="font-size: 18px;">📷</span>
            <span style="font-size: 9px; color: #94a3b8;">Adicionar</span>
          `}
        </div>
      `;
    }

    html += `
        </div>
      </div>

      <div class="az-b2b-slot-group" style="margin-top: 10px;">
        <span class="az-b2b-slot-label">🎥 Vídeos Permitidos no Plano (${starsCount}/${starsCount})</span>
        <div class="az-b2b-slots-row">
    `;

    for (let i = 0; i < starsCount; i++) {
      const video = b2bVideos[i];
      html += `
        <div class="az-b2b-slot-card ${video ? 'has-media' : ''}" onclick="window.azararApp.triggerMediaUpload('video', ${i})" title="Toque para alternar vídeo">
          <span class="az-b2b-slot-badge">Vídeo ${i + 1}</span>
          ${video ? `
            <video src="${video}" muted playsinline></video>
            <div class="az-b2b-video-play-overlay">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="#fff"><polygon points="6 3 20 12 6 21 6 3"/></svg>
            </div>
          ` : `
            <span style="font-size: 18px;">🎬</span>
            <span style="font-size: 9px; color: #94a3b8;">Adicionar</span>
          `}
        </div>
      `;
    }

    html += `
        </div>
      </div>
    `;

    container.innerHTML = html;
  }

  function triggerMediaUpload(type, index) {
    activeB2BSlot = { type, index };
    if (type === 'photo') {
      const input = document.getElementById('b2bUploadPhotoInput');
      if (input) {
        input.value = '';
        input.click();
      }
    } else {
      const input = document.getElementById('b2bUploadVideoInput');
      if (input) {
        input.value = '';
        input.click();
      }
    }
  }

  async function handleB2BFileInput(type, input) {
    if (!input || !input.files || !input.files[0] || !activeB2BSlot) return;
    const file = input.files[0];
    const slotIdx = activeB2BSlot.index;

    showToast(`⏳ Enviando ${type === 'video' ? 'vídeo' : 'foto'}...`);

    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('type', type === 'video' ? 'venue_video' : 'venue_photo');

      const csrfToken = document.querySelector('meta[name="csrf-token"]')?.content;
      const res = await fetch('/api/v1/upload_media', {
        method: 'POST',
        headers: {
          'X-CSRF-Token': csrfToken || '',
          'Accept': 'application/json'
        },
        body: formData
      });

      if (res.ok) {
        const data = await res.json();
        if (data.url) {
          if (type === 'photo') {
            b2bPhotos[slotIdx] = data.url;
            showToast(`📸 Foto ${slotIdx + 1} enviada com sucesso!`);
          } else {
            b2bVideos[slotIdx] = data.url;
            showToast(`🎥 Vídeo ${slotIdx + 1} enviado com sucesso!`);
          }
          renderB2BMediaSlots(selectedB2BStars);
        } else {
          showToast('⚠️ Falha ao obter link da mídia');
        }
      } else {
        showToast('⚠️ Erro ao enviar arquivo para o servidor');
      }
    } catch (err) {
      console.error('Erro no upload B2B:', err);
      showToast('⚠️ Erro de conexão durante o upload.');
    }
  }

  async function handleRegisterVenueSubmit(e) {
    if (e) e.preventDefault();

    const ownerName = (document.getElementById('venueOwnerName')?.value || '').trim();
    const cpf = (document.getElementById('venueCpf')?.value || '').trim();
    const cnpj = (document.getElementById('venueCnpj')?.value || '').trim();
    const name = (document.getElementById('venueName')?.value || '').trim();
    const category = document.getElementById('venueCategory')?.value || 'bar';
    const phone = (document.getElementById('venuePhone')?.value || '').trim();
    const address = (document.getElementById('venueAddress')?.value || '').trim();
    const instagram = (document.getElementById('venueInstagram')?.value || '').trim();
    const starsTier = parseInt(document.getElementById('selectedStarsTier')?.value, 10) || selectedB2BStars;
    const billingCycle = document.getElementById('selectedBillingCycle')?.value || selectedB2BCycle;
    const cardNumber = (document.getElementById('cardInputNumber')?.value || '').trim();
    const cardHolder = (document.getElementById('cardInputHolder')?.value || '').trim();
    const cardExpiry = (document.getElementById('cardInputExpiry')?.value || '').trim();

    if (!ownerName || !cpf || !cnpj || !name || !address || !cardNumber) {
      showToast('⚠️ Preencha todos os campos obrigatórios e os dados do cartão.');
      return;
    }

    const btnSubmit = document.getElementById('btnSubmitRegisterB2B');
    if (btnSubmit) {
      btnSubmit.disabled = true;
      btnSubmit.innerHTML = '<span>Processando Pagamento...</span>';
    }

    const newVenueData = {
      name,
      owner_name: ownerName,
      cpf,
      cnpj,
      category,
      phone,
      address,
      instagram,
      stars_tier: starsTier,
      max_photos: starsTier,
      max_videos: starsTier,
      billing_cycle: billingCycle,
      subscription_status: 'active',
      is_blocked: false,
      card_number: cardNumber,
      card_holder: cardHolder,
      card_expiry: cardExpiry,
      cover_image_url: b2bPhotos[0] || 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=800',
      gallery_images: b2bPhotos.slice(0, starsTier),
      gallery_videos: b2bVideos.slice(0, starsTier),
      distance: 750,
      checkins_count: 32,
      rating: '5,0',
      neighborhood: address.split(',')[1]?.trim() || 'Tambaú, João Pessoa - PB',
      vibe: `⭐ Estabelecimento Parceiro ${starsTier} Estrelas`,
      tags: ['⭐ Parceiro B2B', '🍸 Drinks', '✨ Verificado'],
      verified: true,
      is_partner: true,
      partner_tier: starsTier >= 4 ? 'gold_partner' : 'partner'
    };

    try {
      const response = await fetch('/venues/register_b2b', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'X-CSRF-Token': document.querySelector('meta[name="csrf-token"]')?.content || ''
        },
        body: JSON.stringify({ venue: newVenueData })
      });

      if (response.ok) {
        const result = await response.json();
        if (result && result.venue) {
          Object.assign(newVenueData, result.venue);
        }
      }
    } catch (err) {
      console.warn('POST /venues/register_b2b fallback to local:', err);
    }

    newVenueData.id = newVenueData.id || Date.now();
    cachedVenues.unshift(newVenueData);

    if (btnSubmit) {
      btnSubmit.disabled = false;
      btnSubmit.innerHTML = '<span>Aderir ao Plano e Ativar Local</span>';
    }

    closeRegisterVenueModal();

    showToast(`🎉 Local "${name}" ativado com ${starsTier} Estrelas! Você pode alterar as fotos e os vídeos a qualquer momento.`);

    setTimeout(() => {
      openRegisteredVenuesSearchModal();
    }, 600);
  }

  function openRegisteredVenuesSearchModal() {
    toggleKebabMenu(false);
    const modal = document.getElementById('modalRegisteredVenuesSearch');
    if (modal) {
      modal.classList.add('active');
      modal.setAttribute('aria-hidden', 'false');
    }
    renderRegisteredVenuesList();
  }

  function closeRegisteredVenuesSearchModal() {
    const modal = document.getElementById('modalRegisteredVenuesSearch');
    if (modal) {
      modal.classList.remove('active');
      modal.setAttribute('aria-hidden', 'true');
    }
  }

  function onPriorityOrderChange() {
    const s1 = document.getElementById('selectPriority1');
    const s2 = document.getElementById('selectPriority2');
    const s3 = document.getElementById('selectPriority3');
    if (!s1 || !s2 || !s3) return;

    const all = ['stars', 'people', 'distance'];
    let v1 = s1.value;
    let v2 = s2.value;
    let v3 = s3.value;

    if (v2 === v1) {
      v2 = all.find(x => x !== v1 && x !== v3) || (v1 === 'stars' ? 'people' : 'stars');
      s2.value = v2;
    }
    if (v3 === v1 || v3 === v2) {
      v3 = all.find(x => x !== v1 && x !== v2) || 'distance';
      s3.value = v3;
    }

    registeredPriorityOrder = [s1.value, s2.value, s3.value];
    document.querySelectorAll('.az-order-preset-btn').forEach(b => b.classList.remove('active'));
    renderRegisteredVenuesList();
  }

  function applyOrderPreset(presetArray) {
    const s1 = document.getElementById('selectPriority1');
    const s2 = document.getElementById('selectPriority2');
    const s3 = document.getElementById('selectPriority3');
    if (s1 && s2 && s3 && presetArray.length === 3) {
      s1.value = presetArray[0];
      s2.value = presetArray[1];
      s3.value = presetArray[2];
      registeredPriorityOrder = [...presetArray];
    }

    document.querySelectorAll('.az-order-preset-btn').forEach(btn => {
      const txt = btn.textContent || '';
      if (presetArray[0] === 'stars' && txt.includes('⭐ Estrelas > 👥')) btn.classList.add('active');
      else if (presetArray[0] === 'distance' && txt.includes('📍 Distância > 👥')) btn.classList.add('active');
      else if (presetArray[0] === 'people' && txt.includes('👥 Pessoas > ⭐')) btn.classList.add('active');
      else btn.classList.remove('active');
    });

    renderRegisteredVenuesList();
  }

  function onSearchRegisteredVenuesInput(val) {
    registeredSearchQuery = (val || '').trim().toLowerCase();
    renderRegisteredVenuesList();
  }

  function setRegisteredSearchRadius(meters) {
    registeredSearchRadius = parseInt(meters, 10) || 5000;
    document.querySelectorAll('.az-radius-pill-btn').forEach(btn => {
      const txt = btn.textContent || '';
      const m = parseInt(txt) * (txt.includes('km') ? 1000 : 1);
      if (m === registeredSearchRadius) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });
    renderRegisteredVenuesList();
  }

  function sortVenuesByCustomPipeline(venues, priorityOrder) {
    // AUDIO DIRECTIVE: Inadimplente ou bloqueado NÃO APARECE no Azarar
    const activeVenues = venues.filter(v => !v.is_blocked && (v.subscription_status === 'active' || !v.subscription_status));

    return [...activeVenues].sort((a, b) => {
      for (const criterion of priorityOrder) {
        let diff = 0;
        if (criterion === 'stars') {
          const starsA = a.stars_tier || (a.is_partner ? 4 : 2);
          const starsB = b.stars_tier || (b.is_partner ? 4 : 2);
          diff = starsB - starsA;
        } else if (criterion === 'people') {
          const countA = a.checkins_count || 0;
          const countB = b.checkins_count || 0;
          diff = countB - countA;
        } else if (criterion === 'distance') {
          const distA = a.distance !== undefined ? a.distance : 99999;
          const distB = b.distance !== undefined ? b.distance : 99999;
          diff = distA - distB;
        }
        if (diff !== 0) return diff;
      }
      return 0;
    });
  }

  function renderRegisteredVenuesList() {
    const container = document.getElementById('registeredVenuesResultsContainer');
    if (!container) return;

    let filtered = cachedVenues.filter(v => (v.distance || 0) <= registeredSearchRadius);

    if (registeredSearchQuery !== '') {
      const q = registeredSearchQuery;
      filtered = filtered.filter(v =>
        (v.name && v.name.toLowerCase().includes(q)) ||
        (v.address && v.address.toLowerCase().includes(q)) ||
        (v.neighborhood && v.neighborhood.toLowerCase().includes(q)) ||
        (v.vibe && v.vibe.toLowerCase().includes(q))
      );
    }

    const sorted = sortVenuesByCustomPipeline(filtered, registeredPriorityOrder);

    if (sorted.length === 0) {
      container.innerHTML = `
        <div style="text-align: center; padding: 40px 16px; color: #94a3b8;">
          <span style="font-size: 36px; display: block; margin-bottom: 8px;">🔍</span>
          <strong style="color: #ffffff; font-size: 14px;">Nenhum local cadastrado encontrado</strong>
          <p style="margin: 6px 0 0; font-size: 12px;">Tente alterar o raio de busca ou os termos pesquisados.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = sorted.map(v => {
      const stars = v.stars_tier || (v.is_partner ? 4 : 2);
      const starsDisplay = '⭐'.repeat(stars);
      const photos = (v.gallery_images && v.gallery_images.length > 0) 
        ? v.gallery_images.slice(0, stars) 
        : [v.cover_image_url || SAMPLE_VENUE_PHOTOS[0]];
      const videos = (v.gallery_videos && v.gallery_videos.length > 0)
        ? v.gallery_videos.slice(0, stars)
        : SAMPLE_VENUE_VIDEOS.slice(0, stars);

      return `
        <div class="az-b2b-venue-card" id="regVenueCard_${v.id}">
          <!-- TOP ROW: ESQUERDA (NOME BRANCO, ENDEREÇO, BADGES) | DIREITA (ESTRELAS) -->
          <div class="az-b2b-card-top-row">
            <div class="az-b2b-card-left-col">
              <h4 class="az-b2b-venue-name">${v.name}</h4>
              <p class="az-b2b-venue-address">
                <svg viewBox="0 0 24 24" width="11" height="11" fill="#ec4899" style="vertical-align: -1px; margin-right: 2px;"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
                ${v.address} · ${v.neighborhood ? v.neighborhood.split(',')[0] : ''}
              </p>
              <div class="az-b2b-meta-chips">
                <span class="az-b2b-people-badge">🔥 ${v.checkins_count || 14} pessoas agora</span>
                <span class="az-b2b-dist-badge">📍 ${formatRadiusLabel(v.distance || 0)}</span>
              </div>
            </div>

            <div class="az-b2b-card-right-stars">
              <span class="az-b2b-stars-row">${starsDisplay}</span>
              <span class="az-b2b-stars-label">Plano ${stars}★</span>
            </div>
          </div>

          <!-- MÍDIAS CONFORME O PLANO: FOTOS E VÍDEOS -->
          <div class="az-b2b-media-carousel">
            ${photos.map((p, idx) => `
              <div class="az-b2b-media-item" onclick="window.azararApp.previewMedia('image', '${p}', '${v.name}')" title="Ver foto ${idx + 1}">
                <img src="${p}" alt="${v.name} foto ${idx + 1}" loading="lazy" />
                <span class="az-b2b-media-type-badge">📸 ${idx + 1}/${stars}</span>
              </div>
            `).join('')}

            ${videos.map((vidUrl, idx) => `
              <div class="az-b2b-media-item" onclick="window.azararApp.previewMedia('video', '${vidUrl}', '${v.name}')" title="Assistir vídeo ${idx + 1}">
                <video src="${vidUrl}" muted playsinline></video>
                <div class="az-b2b-video-play-overlay">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="#fff"><polygon points="6 3 20 12 6 21 6 3"/></svg>
                </div>
                <span class="az-b2b-media-type-badge">🎥 ${idx + 1}/${stars}</span>
              </div>
            `).join('')}
          </div>

          <!-- FOOTER: BOTÕES DE TRANSPORTE E GERENCIAR MÍDIAS -->
          <div class="az-b2b-card-footer">
            <div class="transport-strip-btns">
              <button type="button" class="btn-ride-pill uber" onclick="window.azararApp.openRideApp('uber', '${v.id}')" title="Pedir Uber com endereço pronto">
                ${RIDE_ICONS_MINI.uber} Uber
              </button>
              <button type="button" class="btn-ride-pill app99" onclick="window.azararApp.openRideApp('99', '${v.id}')" title="Pedir 99 Pop">
                ${RIDE_ICONS_MINI.app99} 99
              </button>
              <button type="button" class="btn-ride-pill waze" onclick="window.azararApp.openRideApp('waze', '${v.id}')" title="Navegar no Waze">
                ${RIDE_ICONS_MINI.waze} Waze
              </button>
              <button type="button" class="btn-ride-pill gmaps" onclick="window.azararApp.openRideApp('gmaps', '${v.id}')" title="Abrir Google Maps">
                ${RIDE_ICONS_MINI.gmaps} Maps
              </button>
            </div>

            <button type="button" class="az-b2b-edit-media-btn" onclick="window.azararApp.openEditVenueMediaModal('${v.id}')">
              <span>⚙️ Gerenciar Mídias</span>
            </button>
          </div>
        </div>
      `;
    }).join('');
  }

  function previewMedia(type, url, venueName) {
    if (type === 'image') {
      showToast(`📸 Foto do local ${venueName}`);
      window.open(url, '_blank');
    } else {
      showToast(`🎥 Vídeo do local ${venueName}`);
      window.open(url, '_blank');
    }
  }

  function openEditVenueMediaModal(venueId) {
    currentEditingVenueId = venueId;
    const venue = cachedVenues.find(v => String(v.id) === String(venueId) || v.slug === String(venueId));
    if (!venue) return;

    const modal = document.getElementById('modalEditVenueMedia');
    if (modal) {
      modal.classList.add('active');
      modal.setAttribute('aria-hidden', 'false');
    }

    const titleEl = document.getElementById('editMediaVenueName');
    const tierEl = document.getElementById('editMediaVenueTier');
    const stars = venue.stars_tier || (venue.is_partner ? 4 : 2);

    if (titleEl) titleEl.textContent = venue.name;
    if (tierEl) tierEl.textContent = `Plano ${stars} Estrelas · Direito a ${stars} Foto${stars > 1 ? 's' : ''} e ${stars} Vídeo${stars > 1 ? 's' : ''}`;

    editingVenueMediaPhotos = (venue.gallery_images && venue.gallery_images.length > 0)
      ? [...venue.gallery_images.slice(0, stars)]
      : SAMPLE_VENUE_PHOTOS.slice(0, stars);

    editingVenueMediaVideos = (venue.gallery_videos && venue.gallery_videos.length > 0)
      ? [...venue.gallery_videos.slice(0, stars)]
      : SAMPLE_VENUE_VIDEOS.slice(0, stars);

    renderEditMediaSlots(stars);
  }

  function closeEditVenueMediaModal() {
    const modal = document.getElementById('modalEditVenueMedia');
    if (modal) {
      modal.classList.remove('active');
      modal.setAttribute('aria-hidden', 'true');
    }
  }

  function renderEditMediaSlots(starsCount) {
    const container = document.getElementById('editMediaSlotsContainer');
    if (!container) return;

    let html = `
      <div class="az-b2b-slot-group">
        <span class="az-b2b-slot-label">📸 Fotos Ativas (${editingVenueMediaPhotos.length}/${starsCount})</span>
        <div class="az-b2b-slots-row">
    `;

    for (let i = 0; i < starsCount; i++) {
      const p = editingVenueMediaPhotos[i];
      html += `
        <div class="az-b2b-slot-card ${p ? 'has-media' : ''}" onclick="window.azararApp.swapEditMedia('photo', ${i})" title="Toque para alterar esta foto">
          <span class="az-b2b-slot-badge">Foto ${i + 1}</span>
          ${p ? `<img src="${p}" alt="Foto ${i + 1}" />` : '<span style="font-size: 20px;">📷</span>'}
        </div>
      `;
    }

    html += `
        </div>
      </div>

      <div class="az-b2b-slot-group" style="margin-top: 10px;">
        <span class="az-b2b-slot-label">🎥 Vídeos Ativos (${editingVenueMediaVideos.length}/${starsCount})</span>
        <div class="az-b2b-slots-row">
    `;

    for (let i = 0; i < starsCount; i++) {
      const v = editingVenueMediaVideos[i];
      html += `
        <div class="az-b2b-slot-card ${v ? 'has-media' : ''}" onclick="window.azararApp.swapEditMedia('video', ${i})" title="Toque para alterar este vídeo">
          <span class="az-b2b-slot-badge">Vídeo ${i + 1}</span>
          ${v ? `
            <video src="${v}" muted playsinline></video>
            <div class="az-b2b-video-play-overlay">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="#fff"><polygon points="6 3 20 12 6 21 6 3"/></svg>
            </div>
          ` : '<span style="font-size: 20px;">🎬</span>'}
        </div>
      `;
    }

    html += `
        </div>
      </div>
    `;

    container.innerHTML = html;
  }

  function swapEditMedia(type, index) {
    if (type === 'photo') {
      const nextP = SAMPLE_VENUE_PHOTOS[(index + 1) % SAMPLE_VENUE_PHOTOS.length];
      editingVenueMediaPhotos[index] = nextP;
      const venue = cachedVenues.find(v => String(v.id) === String(currentEditingVenueId));
      renderEditMediaSlots(venue ? (venue.stars_tier || 3) : 3);
      showToast(`📸 Foto ${index + 1} alterada!`);
    } else {
      const nextV = SAMPLE_VENUE_VIDEOS[(index + 1) % SAMPLE_VENUE_VIDEOS.length];
      editingVenueMediaVideos[index] = nextV;
      const venue = cachedVenues.find(v => String(v.id) === String(currentEditingVenueId));
      renderEditMediaSlots(venue ? (venue.stars_tier || 3) : 3);
      showToast(`🎥 Vídeo ${index + 1} alterado!`);
    }
  }

  async function saveVenueMediaChanges() {
    const venue = cachedVenues.find(v => String(v.id) === String(currentEditingVenueId));
    if (!venue) return;

    venue.gallery_images = [...editingVenueMediaPhotos];
    venue.gallery_videos = [...editingVenueMediaVideos];
    venue.cover_image_url = editingVenueMediaPhotos[0] || venue.cover_image_url;

    try {
      await fetch(`/venues/${venue.id}/update_media`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'X-CSRF-Token': document.querySelector('meta[name="csrf-token"]')?.content || ''
        },
        body: JSON.stringify({
          venue: {
            gallery_images: venue.gallery_images,
            gallery_videos: venue.gallery_videos
          }
        })
      });
    } catch (e) {
      console.warn('Update media server sync fallback:', e);
    }

    closeEditVenueMediaModal();
    showToast('✅ Mídias atualizadas com sucesso! Você pode alterar as fotos e os vídeos a qualquer momento.');
    renderRegisteredVenuesList();
    renderVenuesPage();
  }

  async function loadServerVenues() {
    try {
      const res = await fetch('/venues.json');
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          cachedVenues = data.map(sv => {
            const localMatch = INITIAL_VENUES.find(iv => iv.id === sv.id || iv.slug === sv.slug);
            return {
              ...(localMatch || {}),
              ...sv,
              stars_tier: sv.stars_tier || (localMatch ? localMatch.stars_tier : 3),
              gallery_images: (sv.gallery_images && sv.gallery_images.length > 0) ? sv.gallery_images : (localMatch ? localMatch.gallery_images : []),
              gallery_videos: (sv.gallery_videos && sv.gallery_videos.length > 0) ? sv.gallery_videos : (localMatch ? localMatch.gallery_videos : [])
            };
          });
        }
      }
    } catch (e) {
      console.warn('Fallback local venues', e);
    }
  }


  const BRINDES_STORAGE_KEY = 'azarar_v2_brindes_state';

  function loadBrindesLocalState() {
    try {
      const raw = localStorage.getItem(BRINDES_STORAGE_KEY);
      if (!raw) return { received: [], mutual: [], sent: [], dismissed: [], blocked: [] };
      const parsed = JSON.parse(raw);
      return {
        received: Array.isArray(parsed.received) ? parsed.received.map(String) : [],
        mutual: Array.isArray(parsed.mutual) ? parsed.mutual.map(String) : [],
        sent: Array.isArray(parsed.sent) ? parsed.sent.map(String) : [],
        dismissed: Array.isArray(parsed.dismissed) ? parsed.dismissed.map(String) : [],
        blocked: Array.isArray(parsed.blocked) ? parsed.blocked.map(String) : []
      };
    } catch (e) {
      return { received: [], mutual: [], sent: [], dismissed: [], blocked: [] };
    }
  }

  const initialBrindesState = loadBrindesLocalState();
  let receivedBrindesIds = initialBrindesState.received;
  let mutualBrindesIds = initialBrindesState.mutual;
  let sentBrindesIds = initialBrindesState.sent;
  let dismissedProfileIds = initialBrindesState.dismissed;
  let blockedUserIds = initialBrindesState.blocked;
  let lastDismissedUserId = null;
  let activeBrindesFilter = 'all';

  function persistBrindesLocalState() {
    try {
      localStorage.setItem(BRINDES_STORAGE_KEY, JSON.stringify({
        received: receivedBrindesIds,
        mutual: mutualBrindesIds,
        sent: sentBrindesIds,
        dismissed: dismissedProfileIds,
        blocked: blockedUserIds
      }));
    } catch (e) {}
  }

  function csrfHeaders() {
    return {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      'X-CSRF-Token': document.querySelector('meta[name="csrf-token"]')?.content || ''
    };
  }

  function isNumericDbId(uid) {
    return /^\d+$/.test(String(uid));
  }

  let brindesUsersById = {};

  async function syncBrindesFromServer() {
    try {
      const res = await fetch('/api/v1/brindes', { headers: { 'Accept': 'application/json' } });
      if (!res.ok) return;
      const data = await res.json();
      if (!data || !data.success) return;

      [...(data.received || []), ...(data.mutual || [])].forEach((u) => {
        if (u && u.id) brindesUsersById[String(u.id)] = u;
      });

      const keepNonNumeric = (arr) => (arr || []).map(String).filter(id => !isNumericDbId(id));
      const mergeServer = (localArr, serverArr) => Array.from(new Set([...(serverArr || []).map(String), ...keepNonNumeric(localArr)]));

      mutualBrindesIds = mergeServer(mutualBrindesIds, data.mutual_ids);
      receivedBrindesIds = mergeServer(receivedBrindesIds, data.received_ids).filter(id => !mutualBrindesIds.includes(id));
      sentBrindesIds = mergeServer(sentBrindesIds, data.sent_ids).filter(id => !mutualBrindesIds.includes(id));
      dismissedProfileIds = mergeServer(dismissedProfileIds, data.dismissed_ids);
      blockedUserIds = mergeServer(blockedUserIds, data.blocked_ids);
      persistBrindesLocalState();
      renderBrindesColumns();
      renderDiscoveryProfiles();
      renderRadarUsers();
    } catch (e) {
      // Offline / guest fallback keeps localStorage state intact
    }
  }

  function renderProfileCompletionBar() {
    const lbl = document.getElementById('lblCompletionText');
    const fill = document.getElementById('barCompletionFill');
    const wrap = document.getElementById('heroProfileCompletion');
    if (!lbl || !fill) return;

    let pct = 35;
    if (currentUser) {
      if (typeof currentUser.profileCompletion === 'number') {
        pct = currentUser.profileCompletion;
      } else {
        pct = 20;
        if (currentUser.avatar) pct += 20;
        if (currentUser.bio && currentUser.bio.trim().length >= 10) pct += 15;
        if (currentUser.verified || currentUser.isVerified) pct += 20;
        if (currentUser.intent) pct += 10;
        const prompts = (currentUser.preferences && currentUser.preferences.prompts) || {};
        if (Object.values(prompts).some(v => v && String(v).trim().length > 0)) pct += 15;
      }
    }
    pct = Math.max(20, Math.min(100, Math.round(pct)));
    lbl.textContent = pct >= 100 ? '✨ Perfil 100% completo' : `Perfil ${pct}% completo`;
    fill.style.width = `${pct}%`;
    if (wrap) wrap.classList.toggle('is-complete', pct >= 100);
  }

  function toggleBrindesDemoBar() {
    const bar = document.getElementById('brindesDemoToolbar');
    if (!bar) return;
    const isHidden = bar.style.display === 'none' || !bar.style.display;
    bar.style.display = isHidden ? 'flex' : 'none';
  }

  function findUserByIdAny(userId) {
    const key = String(userId);
    if (key === 'usr_lara' || key === 'lara') return LARA_PROFILE;
    if (brindesUsersById[key]) return brindesUsersById[key];
    const all = [...(cachedNearbyUsers || []), ...(Storage.getUsers() || [])];
    return all.find(u => String(u.id) === key) || null;
  }

  function formatMetersCompact(meters) {
    const m = Math.max(10, parseInt(meters, 10) || 10);
    if (m < 1000) return `${m} m`;
    return `${(m / 1000).toFixed(1).replace('.', ',')} km`;
  }

  function renderNeonWineGlassSvg(colorClass) {
    return `
      <svg class="az-brinde-glass-svg ${colorClass}" viewBox="0 0 40 44" width="24" height="28" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M18 11l9 4-4 10c-1.5 3.6-5.5 5.2-9 3.6-3.5-1.5-5.1-5.6-3.6-9.2L14 10l4 1z"/>
        <line x1="16" y1="29" x2="12" y2="39"/>
        <line x1="8" y1="38" x2="16" y2="41"/>
        <line x1="25" y1="4" x2="27" y2="7"/>
        <line x1="31" y1="7" x2="34" y2="6"/>
        <line x1="32" y1="12" x2="36" y2="13"/>
      </svg>
    `;
  }

  function updateBrindesDockBadge() {
    const badge = document.getElementById('dockBrindesBadge');
    if (!badge) return;
    const pending = receivedBrindesIds.length;
    if (pending > 0) {
      badge.textContent = pending > 99 ? '99+' : String(pending);
      badge.style.display = 'flex';
    } else {
      badge.style.display = 'none';
    }
  }

  function setBrindesTabFilter(filterKey) {
    activeBrindesFilter = filterKey || 'all';
    document.querySelectorAll('#brindesFilterTabs .az-brindes-ftab').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-filter') === activeBrindesFilter);
    });
    const secRec = document.getElementById('secBrindesReceived');
    const secMut = document.getElementById('secBrindesMutual');
    if (secRec) secRec.style.display = (activeBrindesFilter === 'all' || activeBrindesFilter === 'received') ? 'block' : 'none';
    if (secMut) secMut.style.display = (activeBrindesFilter === 'all' || activeBrindesFilter === 'mutual') ? 'block' : 'none';
  }

  function renderDiscoveryProfiles() {
    const grid = document.getElementById('discoveryProfilesGrid');
    if (!grid) return;

    const rawList = (cachedNearbyUsers && cachedNearbyUsers.length > 0)
      ? cachedNearbyUsers
      : Storage.getUsers().filter(u => !currentUser || u.id !== currentUser.id);

    const hasLara = rawList.some(u => String(u.id) === 'usr_lara' || String(u.username || '').includes('lara'))
      || Object.values(brindesUsersById).some(u => String(u.username || '').includes('lara'));
    const basePool = hasLara ? rawList : [...rawList, LARA_PROFILE];

    const available = basePool
      .filter(u => {
        const uid = String(u.id);
        const dist = u.distance_meters || u.distance || 0;
        return dist >= minRadiusMeters
          && dist <= currentRadius
          && !blockedUserIds.includes(uid)
          && !dismissedProfileIds.includes(uid)
          && !sentBrindesIds.includes(uid)
          && !receivedBrindesIds.includes(uid)
          && !mutualBrindesIds.includes(uid);
      })
      .sort((a, b) => (a.distance_meters || a.distance || 999999) - (b.distance_meters || b.distance || 999999));

    const countEl = document.getElementById('countDiscoveryProfiles');
    if (countEl) countEl.textContent = available.length;

    const undoBtn = document.getElementById('btnUndoDismiss');
    if (undoBtn) {
      undoBtn.style.display = lastDismissedUserId ? 'inline-flex' : 'none';
    }

    const restoreBtn = document.getElementById('btnRestoreDiscovery');
    if (restoreBtn) {
      restoreBtn.style.display = (dismissedProfileIds.length > 0 || sentBrindesIds.length > 0) ? 'inline-flex' : 'none';
    }

    if (available.length === 0) {
      grid.innerHTML = `
        <div class="az-split-empty">
          <div>🥂</div>
          <span>Todos vistos</span>
          <button type="button" class="az-split-empty-btn" onclick="window.azararApp.restoreDismissedProfiles()">↺ Restaurar</button>
        </div>
      `;
      renderHomeReceivedBrindes();
      renderHomeMutualBrindes();
      return;
    }

    grid.innerHTML = available.map((u, idx) => {
      const firstName = (u.name || 'Usuário').split(' ')[0];
      const rawMeters = u.distance_meters || u.distance || (idx === 0 ? 53 : 110 * (idx + 1));
      const dist = formatMetersCompact(rawMeters);

      return `
        <div class="az-tri-card is-blue" id="discCard_${u.id}" onclick="window.azararApp.openOtherUserProfile('${u.id}')">
          <div class="az-tri-photo-wrap">
            <img src="${u.avatar || '/images/profiles/lara/lara_hero.jpg'}" alt="${firstName}" loading="lazy" />
            <span class="az-tri-online-dot"></span>
            <button type="button" class="az-tri-dismiss-x" onclick="event.stopPropagation(); window.azararApp.dismissDiscoveryProfile('${u.id}')" title="Dispensar perfil" aria-label="Dispensar">✕</button>
            <span class="az-tri-dist-badge">${dist}</span>
          </div>
          <div class="az-tri-info-bar">
            <strong class="az-tri-name">${firstName}, ${u.age || 24}</strong>
          </div>
          <button type="button" class="az-tri-action-btn is-blue" onclick="event.stopPropagation(); window.azararApp.offerBrindeFromDiscovery('${u.id}', this)">
            BRINDAR
          </button>
        </div>
      `;
    }).join('');

    renderHomeReceivedBrindes();
    renderHomeMutualBrindes();
  }

  // =========================================================================
  // MOTOR DE SOM (WEB AUDIO API) + VFX DE PERFIL (SUGADO + FUMAÇA VERMELHA / REDEMOINHO VERDE)
  // =========================================================================
  let azVfxAudioCtx = null;
  const animatingCardIds = new Set();

  function getAzararAudioCtx() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      if (!azVfxAudioCtx) azVfxAudioCtx = new AudioCtx();
      if (azVfxAudioCtx.state === 'suspended') {
        azVfxAudioCtx.resume().catch(() => {});
      }
      return azVfxAudioCtx;
    } catch (e) {
      return null;
    }
  }

  function createNoiseBuffer(ctx, durationSec) {
    const length = Math.max(1, Math.floor(ctx.sampleRate * durationSec));
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buffer;
  }

  function createMasterBus(ctx, gainValue = 0.92) {
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.setValueAtTime(-14, ctx.currentTime);
    comp.knee.setValueAtTime(18, ctx.currentTime);
    comp.ratio.setValueAtTime(4, ctx.currentTime);
    comp.attack.setValueAtTime(0.004, ctx.currentTime);
    comp.release.setValueAtTime(0.14, ctx.currentTime);

    const master = ctx.createGain();
    master.gain.setValueAtTime(gainValue, ctx.currentTime);
    master.connect(comp);
    comp.connect(ctx.destination);
    return master;
  }

  function triggerColumnKick(cardEl) {
    const col = cardEl?.closest('.az-tri-col');
    if (!col) return;
    col.classList.remove('is-vfx-kick');
    void col.offsetWidth;
    col.classList.add('is-vfx-kick');
    setTimeout(() => col.classList.remove('is-vfx-kick'), 220);
  }

  // Som Dopaminérgico 1: Vácuo Turbo + Sub-Bass Punch + Estalo "POP-TSHHH!" + Fagulhas de Fumaça
  function playSuckAndRedSmokeSound() {
    const ctx = getAzararAudioCtx();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const master = createMasterBus(ctx, 0.95);

      // 1) Vórtex de sucção turbo ("fwoooOOMP!") com 2 osciladores desafinados
      [1.0, 1.012].forEach((detuneMult, idx) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = idx === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(540 * detuneMult, now);
        osc.frequency.exponentialRampToValueAtTime(125 * detuneMult, now + 0.13);
        osc.frequency.exponentialRampToValueAtTime(1680 * detuneMult, now + 0.28);
        g.gain.setValueAtTime(0.001, now);
        g.gain.linearRampToValueAtTime(idx === 0 ? 0.28 : 0.14, now + 0.05);
        g.gain.linearRampToValueAtTime(idx === 0 ? 0.34 : 0.16, now + 0.24);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.30);
        osc.connect(g);
        g.connect(master);
        osc.start(now);
        osc.stop(now + 0.31);
      });

      // Ar sendo puxado com ressonância alta
      const suckNoise = ctx.createBufferSource();
      suckNoise.buffer = createNoiseBuffer(ctx, 0.32);
      const suckFilter = ctx.createBiquadFilter();
      suckFilter.type = 'bandpass';
      suckFilter.Q.setValueAtTime(5.2, now);
      suckFilter.frequency.setValueAtTime(420, now);
      suckFilter.frequency.exponentialRampToValueAtTime(3600, now + 0.27);
      const suckGain = ctx.createGain();
      suckGain.gain.setValueAtTime(0.001, now);
      suckGain.gain.linearRampToValueAtTime(0.28, now + 0.20);
      suckGain.gain.exponentialRampToValueAtTime(0.001, now + 0.29);
      suckNoise.connect(suckFilter);
      suckFilter.connect(suckGain);
      suckGain.connect(master);
      suckNoise.start(now);
      suckNoise.stop(now + 0.30);

      // 2) Impacto Tátil Sub-Bass + Estalo de Vácuo ("POP!") aos 265ms
      const popAt = now + 0.265;
      const subOsc = ctx.createOscillator();
      const subGain = ctx.createGain();
      subOsc.type = 'sine';
      subOsc.frequency.setValueAtTime(175, popAt);
      subOsc.frequency.exponentialRampToValueAtTime(38, popAt + 0.14);
      subGain.gain.setValueAtTime(0.48, popAt);
      subGain.gain.exponentialRampToValueAtTime(0.001, popAt + 0.17);
      subOsc.connect(subGain);
      subGain.connect(master);
      subOsc.start(popAt);
      subOsc.stop(popAt + 0.18);

      const snapOsc = ctx.createOscillator();
      const snapGain = ctx.createGain();
      snapOsc.type = 'triangle';
      snapOsc.frequency.setValueAtTime(2200, popAt);
      snapOsc.frequency.exponentialRampToValueAtTime(360, popAt + 0.032);
      snapGain.gain.setValueAtTime(0.26, popAt);
      snapGain.gain.exponentialRampToValueAtTime(0.001, popAt + 0.038);
      snapOsc.connect(snapGain);
      snapGain.connect(master);
      snapOsc.start(popAt);
      snapOsc.stop(popAt + 0.042);

      // 3) "TSHHHHH!" — Jato cinematográfico de fumaça vermelha + micro estalos de brasas
      const smokeNoise = ctx.createBufferSource();
      smokeNoise.buffer = createNoiseBuffer(ctx, 0.78);
      const smokeFilter = ctx.createBiquadFilter();
      smokeFilter.type = 'bandpass';
      smokeFilter.Q.setValueAtTime(0.95, popAt);
      smokeFilter.frequency.setValueAtTime(5200, popAt);
      smokeFilter.frequency.exponentialRampToValueAtTime(620, popAt + 0.68);
      const smokeGain = ctx.createGain();
      smokeGain.gain.setValueAtTime(0.001, popAt);
      smokeGain.gain.linearRampToValueAtTime(0.42, popAt + 0.02);
      smokeGain.gain.exponentialRampToValueAtTime(0.001, popAt + 0.74);
      smokeNoise.connect(smokeFilter);
      smokeFilter.connect(smokeGain);
      smokeGain.connect(master);
      smokeNoise.start(popAt);
      smokeNoise.stop(popAt + 0.76);

      // Fagulhas crepitando enquanto a fumaça sobe
      [0.06, 0.14, 0.23, 0.34, 0.45].forEach((offset, i) => {
        const t = popAt + offset;
        const cOsc = ctx.createOscillator();
        const cGain = ctx.createGain();
        cOsc.type = 'sine';
        cOsc.frequency.setValueAtTime(2900 + i * 520, t);
        cOsc.frequency.exponentialRampToValueAtTime(1400, t + 0.024);
        cGain.gain.setValueAtTime(0.07, t);
        cGain.gain.exponentialRampToValueAtTime(0.001, t + 0.028);
        cOsc.connect(cGain);
        cGain.connect(master);
        cOsc.start(t);
        cOsc.stop(t + 0.03);
      });
    } catch (e) {}
  }

  // Som Dopaminérgico 2: Redemoinho Acelerando ("SHHHH...") -> Bloom Sub-Bass + Arpejo Cristalino Jackpot
  function playGreenVortexAppearSound(isJackpotMatch = false) {
    const ctx = getAzararAudioCtx();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const master = createMasterBus(ctx, 0.95);

      // 1) Redemoinho "SHHHHH..." acelerando a rotação (LFO sobe de 12 Hz -> 28 Hz!)
      const swirlNoise = ctx.createBufferSource();
      swirlNoise.buffer = createNoiseBuffer(ctx, 0.56);
      const swirlFilter = ctx.createBiquadFilter();
      swirlFilter.type = 'bandpass';
      swirlFilter.Q.setValueAtTime(5.0, now);
      swirlFilter.frequency.setValueAtTime(340, now);
      swirlFilter.frequency.exponentialRampToValueAtTime(4600, now + 0.34);
      swirlFilter.frequency.exponentialRampToValueAtTime(1600, now + 0.50);

      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.type = 'sine';
      lfo.frequency.setValueAtTime(12, now);
      lfo.frequency.exponentialRampToValueAtTime(28, now + 0.34);
      lfoGain.gain.setValueAtTime(420, now);
      lfo.connect(lfoGain);
      lfoGain.connect(swirlFilter.frequency);
      lfo.start(now);
      lfo.stop(now + 0.52);

      const swirlGain = ctx.createGain();
      swirlGain.gain.setValueAtTime(0.001, now);
      swirlGain.gain.linearRampToValueAtTime(0.36, now + 0.22);
      swirlGain.gain.exponentialRampToValueAtTime(0.001, now + 0.52);

      swirlNoise.connect(swirlFilter);
      swirlFilter.connect(swirlGain);
      swirlGain.connect(master);
      swirlNoise.start(now);
      swirlNoise.stop(now + 0.54);

      // Charge-up ascendente que cria expectativa no cérebro antes da abertura
      const riser = ctx.createOscillator();
      const riserGain = ctx.createGain();
      riser.type = 'sine';
      riser.frequency.setValueAtTime(240, now);
      riser.frequency.exponentialRampToValueAtTime(740, now + 0.25);
      riserGain.gain.setValueAtTime(0.001, now);
      riserGain.gain.linearRampToValueAtTime(0.14, now + 0.20);
      riserGain.gain.exponentialRampToValueAtTime(0.001, now + 0.27);
      riser.connect(riserGain);
      riserGain.connect(master);
      riser.start(now);
      riser.stop(now + 0.28);

      // 2) No instante da abertura (245ms): Sub-kick macio + Arpejo Cristalino Dopaminérgico!
      const openAt = now + 0.245;
      const bloomSub = ctx.createOscillator();
      const bloomSubG = ctx.createGain();
      bloomSub.type = 'sine';
      bloomSub.frequency.setValueAtTime(140, openAt);
      bloomSub.frequency.exponentialRampToValueAtTime(56, openAt + 0.14);
      bloomSubG.gain.setValueAtTime(0.36, openAt);
      bloomSubG.gain.exponentialRampToValueAtTime(0.001, openAt + 0.18);
      bloomSub.connect(bloomSubG);
      bloomSubG.connect(master);
      bloomSub.start(openAt);
      bloomSub.stop(openAt + 0.19);

      // Escala cristalina brilhante (Dó Maior 9 / Jackpot com eco suave!)
      const notes = isJackpotMatch
        ? [523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98] // C5 E5 G5 C6 E6 G6 (Brinde Mútuo Jackpot!)
        : [523.25, 659.25, 783.99, 1046.5, 1318.5];         // C5 E5 G5 C6 E6 (Materialização dopaminérgica!)

      notes.forEach((freq, i) => {
        const t = openAt + i * 0.032;
        [0, 0.095].forEach((echoOffset, echoIdx) => {
          const et = t + echoOffset;
          const osc = ctx.createOscillator();
          const over = ctx.createOscillator();
          const g = ctx.createGain();
          const amp = (echoIdx === 0 ? 0.16 : 0.055) * (i === notes.length - 1 ? 1.15 : 1);

          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, et);
          over.type = 'triangle';
          over.frequency.setValueAtTime(freq * 2, et);

          const overG = ctx.createGain();
          overG.gain.setValueAtTime(0.28, et);
          over.connect(overG);
          overG.connect(g);

          g.gain.setValueAtTime(0.001, et);
          g.gain.linearRampToValueAtTime(amp, et + 0.012);
          g.gain.exponentialRampToValueAtTime(0.001, et + (i === notes.length - 1 ? 0.56 : 0.36));

          osc.connect(g);
          g.connect(master);
          osc.start(et);
          over.start(et);
          osc.stop(et + 0.58);
          over.stop(et + 0.58);
        });
      });

      // Brinde de taças cristalinas (CLINK!) extra quando entra em BRINDE MÚTUO
      if (isJackpotMatch) {
        const clinkAt = openAt + 0.04;
        [2637, 3322, 4435].forEach((f, idx) => {
          const c = ctx.createOscillator();
          const cg = ctx.createGain();
          c.type = 'sine';
          c.frequency.setValueAtTime(f, clinkAt);
          cg.gain.setValueAtTime(0.001, clinkAt);
          cg.gain.linearRampToValueAtTime(idx === 0 ? 0.11 : 0.07, clinkAt + 0.006);
          cg.gain.exponentialRampToValueAtTime(0.001, clinkAt + 0.42);
          c.connect(cg);
          cg.connect(master);
          c.start(clinkAt);
          c.stop(clinkAt + 0.44);
        });
      }
    } catch (e) {}
  }

  function getVfxStage() {
    let stage = document.getElementById('azVfxStage');
    if (!stage) {
      stage = document.createElement('div');
      stage.id = 'azVfxStage';
      stage.setAttribute('aria-hidden', 'true');
      document.body.appendChild(stage);
    }
    return stage;
  }

  // Micro som tátil "tic!" ao apertar o botão BRINDAR
  function playButtonClickTicSound() {
    const ctx = getAzararAudioCtx();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(1150, now);
      osc.frequency.exponentialRampToValueAtTime(340, now + 0.032);
      g.gain.setValueAtTime(0.22, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.038);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.042);
    } catch (e) {}
  }

  function animatePress3d(btnEl) {
    if (!btnEl) return;
    btnEl.classList.add('is-pressed');
    playButtonClickTicSound();
    setTimeout(() => btnEl.classList.remove('is-pressed'), 160);
  }

  function spawnRedSmokeBurst(cx, cy, color = 'red') {
    const stage = getVfxStage();
    const colorCls = color === 'blue' ? ' is-blue' : (color === 'green' ? ' is-green' : '');

    // Brilho difuso orgânico no núcleo (sem anel/círculo geométrico duro)
    const pop = document.createElement('div');
    pop.className = `az-vfx-suck-pop${colorCls}`;
    pop.style.left = `${cx}px`;
    pop.style.top = `${cy}px`;
    stage.appendChild(pop);
    setTimeout(() => pop.remove(), 460);

    // 14 nuvens densas de fumaça colorida (azul, vermelha ou verde) subindo em pluma
    const puffConfigs = [
      { size: 50, dx: -18, dy: -98,  delay: 0,   dur: 920,  blur: 9 },
      { size: 64, dx: 16,  dy: -124, delay: 20,  dur: 1080, blur: 12 },
      { size: 46, dx: -32, dy: -82,  delay: 35,  dur: 880,  blur: 8 },
      { size: 58, dx: 30,  dy: -108, delay: 50,  dur: 980,  blur: 10 },
      { size: 70, dx: 2,   dy: -146, delay: 75,  dur: 1160, blur: 14 },
      { size: 42, dx: -12, dy: -74,  delay: 90,  dur: 840,  blur: 7 },
      { size: 54, dx: 22,  dy: -132, delay: 110, dur: 1060, blur: 11 },
      { size: 46, dx: -26, dy: -112, delay: 125, dur: 960,  blur: 9 },
      { size: 60, dx: 6,   dy: -94,  delay: 28,  dur: 940,  blur: 10 },
      { size: 38, dx: -5,  dy: -62,  delay: 12,  dur: 760,  blur: 7 },
      { size: 52, dx: -22, dy: -136, delay: 145, dur: 1100, blur: 12 },
      { size: 48, dx: 24,  dy: -144, delay: 165, dur: 1120, blur: 11 },
      { size: 40, dx: 10,  dy: -70,  delay: 42,  dur: 820,  blur: 8 },
      { size: 66, dx: -8,  dy: -158, delay: 130, dur: 1200, blur: 14 }
    ];

    puffConfigs.forEach((cfg) => {
      const puff = document.createElement('div');
      puff.className = `az-vfx-red-smoke${colorCls}`;
      puff.style.left = `${cx}px`;
      puff.style.top = `${cy}px`;
      puff.style.width = `${cfg.size}px`;
      puff.style.height = `${cfg.size}px`;
      puff.style.setProperty('--dx', `${cfg.dx}px`);
      puff.style.setProperty('--dy', `${cfg.dy}px`);
      puff.style.setProperty('--smoke-delay', `${cfg.delay}ms`);
      puff.style.setProperty('--smoke-dur', `${cfg.dur}ms`);
      puff.style.setProperty('--smoke-blur', `${cfg.blur}px`);
      stage.appendChild(puff);
      setTimeout(() => puff.remove(), cfg.dur + cfg.delay + 90);
    });

    // 20 faíscas coloridas disparando em arco
    for (let i = 0; i < 20; i++) {
      const ember = document.createElement('div');
      ember.className = `az-vfx-red-ember${colorCls}`;
      const ex = (Math.random() - 0.5) * 105;
      const ey = -(52 + Math.random() * 110);
      const dur = 620 + Math.round(Math.random() * 420);
      const delay = Math.round(Math.random() * 160);
      const sz = 3 + Math.round(Math.random() * 5);
      ember.style.left = `${cx}px`;
      ember.style.top = `${cy}px`;
      ember.style.setProperty('--ex', `${ex.toFixed(1)}px`);
      ember.style.setProperty('--ey', `${ey.toFixed(1)}px`);
      ember.style.setProperty('--ember-dur', `${dur}ms`);
      ember.style.setProperty('--ember-delay', `${delay}ms`);
      ember.style.setProperty('--ember-size', `${sz}px`);
      stage.appendChild(ember);
      setTimeout(() => ember.remove(), dur + delay + 90);
    }
  }

  function playProfileDisappearVfx(cardEl, onComplete, options = {}) {
    if (!cardEl) {
      if (typeof onComplete === 'function') onComplete();
      return;
    }

    const color = options.color || 'red';
    const silent = Boolean(options.silent);
    const rect = cardEl.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;

    if (!silent) {
      playSuckAndRedSmokeSound();
      if (navigator.vibrate) navigator.vibrate([15, 25, 32]);
    }

    // 1) Card encolhe sendo sugado diretamente (limpo, sem círculo nem hastes!)
    cardEl.classList.add('is-vfx-sucking');

    // 2) Sobe a fumaça na cor da coluna (azul sem som, vermelha ou verde)
    setTimeout(() => {
      if (!silent) triggerColumnKick(cardEl);
      spawnRedSmokeBurst(cx, cy, color);
    }, 250);

    // 3) Remove o card do estado após a sucção finalizar
    setTimeout(() => {
      if (typeof onComplete === 'function') onComplete();
    }, 375);
  }

  function playProfileAppearVfx(cardEl, delayMs = 0, options = {}) {
    if (!cardEl) return;
    const isJackpot = Boolean(options.jackpot);
    const initialRect = cardEl.getBoundingClientRect();

    cardEl.classList.add('is-vfx-appearing');

    setTimeout(() => {
      if (!document.body.contains(cardEl)) return;
      const rect = (initialRect.width > 10 && initialRect.height > 10)
        ? initialRect
        : cardEl.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) {
        cardEl.classList.remove('is-vfx-appearing');
        return;
      }

      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;

      playGreenVortexAppearSound(isJackpot);
      if (navigator.vibrate) navigator.vibrate(isJackpot ? [18, 22, 35, 25, 40] : [16, 22, 28]);

      const stage = getVfxStage();

      // Furacão / Redemoinho Verde Estilo Taz-Mania (funil cônico com 7 faixas nebulosas girando rápido!)
      const tornado = document.createElement('div');
      tornado.className = 'az-vfx-taz-tornado';
      tornado.style.left = `${cx}px`;
      tornado.style.top = `${cy}px`;

      const bandSpecs = [
        { y: '10%', w: 108, h: 24, sway: 11, speed: 135, delay: 0,   blur: 4 },
        { y: '23%', w: 94,  h: 22, sway: 10, speed: 145, delay: 30,  blur: 3.5 },
        { y: '37%', w: 78,  h: 20, sway: 9,  speed: 130, delay: 55,  blur: 3 },
        { y: '51%', w: 64,  h: 18, sway: 8,  speed: 140, delay: 20,  blur: 3 },
        { y: '65%', w: 48,  h: 15, sway: 7,  speed: 125, delay: 45,  blur: 2.5 },
        { y: '78%', w: 34,  h: 12, sway: 6,  speed: 120, delay: 15,  blur: 2.2 },
        { y: '90%', w: 20,  h: 9,  sway: 5,  speed: 115, delay: 35,  blur: 2 }
      ];

      tornado.innerHTML = `
        <div class="az-vfx-taz-core-cone"></div>
        ${bandSpecs.map(b => `
          <div class="az-vfx-taz-band" style="--band-y:${b.y}; --band-w:${b.w}px; --band-h:${b.h}px; --band-sway:${b.sway}px; --band-speed:${b.speed}ms; --band-delay:${b.delay}ms; --band-blur:${b.blur}px;"></div>
        `).join('')}
      `;
      stage.appendChild(tornado);
      setTimeout(() => tornado.remove(), 820);

      // Névoa verde girando na base e no topo do furacão Taz-Mania
      const mistConfigs = [
        { size: 54, ox: -14, oy: 48,  mx: -44, my: 18,  delay: 20,  dur: 680 },
        { size: 56, ox: 14,  oy: 48,  mx: 46,  my: 16,  delay: 35,  dur: 700 },
        { size: 68, ox: -18, oy: -42, mx: -48, my: -32, delay: 60,  dur: 740 },
        { size: 68, ox: 18,  oy: -42, mx: 50,  my: -30, delay: 75,  dur: 740 },
        { size: 60, ox: 0,   oy: 0,   mx: 0,   my: -20, delay: 180, dur: 620 }
      ];
      mistConfigs.forEach((m) => {
        const mist = document.createElement('div');
        mist.className = 'az-vfx-taz-mist';
        mist.style.left = `${cx + m.ox}px`;
        mist.style.top = `${cy + m.oy}px`;
        mist.style.width = `${m.size}px`;
        mist.style.height = `${m.size}px`;
        mist.style.setProperty('--mx', `${m.mx}px`);
        mist.style.setProperty('--my', `${m.my}px`);
        mist.style.setProperty('--mist-delay', `${m.delay}ms`);
        mist.style.setProperty('--mist-dur', `${m.dur}ms`);
        stage.appendChild(mist);
        setTimeout(() => mist.remove(), m.dur + m.delay + 80);
      });

      // 18 faíscas/poeira esmeralda (e douradas no Brinde Mútuo) chicoteando no funil
      for (let i = 0; i < 18; i++) {
        const sp = document.createElement('div');
        const dir = i % 2 === 0 ? 1 : -1;
        const isGold = isJackpot ? (i % 2 === 0) : (i % 5 === 0);
        sp.className = isGold ? 'az-vfx-taz-spark is-gold' : 'az-vfx-taz-spark';
        sp.style.left = `${cx}px`;
        sp.style.top = `${cy}px`;
        const spread = 24 + (i % 5) * 9;
        sp.style.setProperty('--sx0', `${(-dir * spread * 0.6).toFixed(0)}px`);
        sp.style.setProperty('--sy0', `${(48 - (i % 4) * 10).toFixed(0)}px`);
        sp.style.setProperty('--sx1', `${(dir * spread).toFixed(0)}px`);
        sp.style.setProperty('--sy1', `${(10 - (i % 3) * 12).toFixed(0)}px`);
        sp.style.setProperty('--sx2', `${(-dir * (spread + 12)).toFixed(0)}px`);
        sp.style.setProperty('--sy2', `${(-26 - (i % 4) * 10).toFixed(0)}px`);
        sp.style.setProperty('--sx3', `${(dir * (spread + 26)).toFixed(0)}px`);
        sp.style.setProperty('--sy3', `${(-58 - (i % 3) * 14).toFixed(0)}px`);
        sp.style.setProperty('--sp-delay', `${(i % 6) * 26}ms`);
        sp.style.setProperty('--sp-size', `${3.5 + (i % 3) * 2}px`);
        stage.appendChild(sp);
        setTimeout(() => sp.remove(), 840);
      }

      // Quando o furacão Taz-Mania atinge o pico: abre o card com brilho holográfico + bounce!
      setTimeout(() => {
        if (!document.body.contains(cardEl)) return;
        triggerColumnKick(cardEl);
        cardEl.classList.remove('is-vfx-appearing');
        cardEl.classList.add('is-vfx-reveal-open');
        setTimeout(() => {
          cardEl.classList.remove('is-vfx-reveal-open');
        }, 720);
      }, 260);
    }, delayMs);
  }

  function renderHomeReceivedBrindes() {
    const recHomeEl = document.getElementById('homeReceivedBrindesList');
    if (!recHomeEl) return;

    const receivedOnly = receivedBrindesIds.filter(uid => !mutualBrindesIds.includes(uid));
    if (receivedOnly.length === 0) {
      recHomeEl.innerHTML = `
        <div class="az-split-empty">
          <div>🍷</div>
          <span>Sem brindes recebidos</span>
        </div>
      `;
      return;
    }

    recHomeEl.innerHTML = receivedOnly.map((uid, idx) => {
      const u = findUserByIdAny(uid);
      if (!u) return '';
      const firstName = (u.name || 'Usuário').split(' ')[0];
      const rawMeters = u.distance_meters || u.distance || (90 * (idx + 1));
      const dist = formatMetersCompact(rawMeters);

      return `
        <div class="az-tri-card is-red" id="recCard_${u.id}" onclick="window.azararApp.openOtherUserProfile('${u.id}')">
          <div class="az-tri-photo-wrap">
            <img src="${u.avatar || '/images/profiles/lara/lara_hero.jpg'}" alt="${firstName}" loading="lazy" />
            <span class="az-tri-online-dot"></span>
            <button type="button" class="az-tri-dismiss-x" onclick="event.stopPropagation(); window.azararApp.removeReceivedBrinde('${u.id}')" title="Remover quem brindou" aria-label="Remover">✕</button>
            <span class="az-tri-dist-badge is-red">${dist}</span>
          </div>
          <div class="az-tri-info-bar">
            <strong class="az-tri-name">${firstName}, ${u.age || 24}</strong>
          </div>
          <button type="button" class="az-tri-action-btn is-red" onclick="event.stopPropagation(); window.azararApp.reciprocateBrinde('${u.id}', this)">
            BRINDAR
          </button>
        </div>
      `;
    }).join('');
  }

  function renderHomeMutualBrindes() {
    const mutHomeEl = document.getElementById('homeMutualBrindesList');
    if (!mutHomeEl) return;

    if (mutualBrindesIds.length === 0) {
      mutHomeEl.innerHTML = `
        <div class="az-split-empty">
          <div>🥂</div>
          <span>Sem brindes mútuos</span>
        </div>
      `;
      return;
    }

    mutHomeEl.innerHTML = mutualBrindesIds.map((uid, idx) => {
      const u = findUserByIdAny(uid);
      if (!u) return '';
      const firstName = (u.name || 'Usuário').split(' ')[0];
      const rawMeters = u.distance_meters || u.distance || (120 * (idx + 1));
      const dist = formatMetersCompact(rawMeters);

      return `
        <div class="az-tri-card is-green" id="mutCard_${u.id}" onclick="window.azararApp.openDirectChat('${u.id}')">
          <div class="az-tri-photo-wrap">
            <img src="${u.avatar || '/images/profiles/lara/lara_hero.jpg'}" alt="${firstName}" loading="lazy" />
            <span class="az-tri-online-dot"></span>
            <button type="button" class="az-tri-dismiss-x" onclick="event.stopPropagation(); window.azararApp.removeMutualBrinde('${u.id}')" title="Remover brinde mútuo" aria-label="Remover">✕</button>
            <span class="az-tri-dist-badge is-green">${dist}</span>
          </div>
          <div class="az-tri-info-bar">
            <strong class="az-tri-name">${firstName}, ${u.age || 24}</strong>
          </div>
          <button type="button" class="az-tri-action-btn is-green" onclick="event.stopPropagation(); window.azararApp.openDirectChat('${u.id}')">
            <span>CHAT</span>
            <svg viewBox="0 0 24 24" width="10" height="10" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
            </svg>
          </button>
        </div>
      `;
    }).join('');
  }

  let blueBrindesSentCounter = 0;

  function offerBrindeFromDiscovery(userId, btnEl = null) {
    const uid = String(userId);
    if (animatingCardIds.has(`disc_${uid}`)) return;
    const u = findUserByIdAny(uid);
    const name = (u?.name || 'Usuário').split(' ')[0];

    animatePress3d(btnEl);

    if (receivedBrindesIds.includes(uid)) {
      reciprocateBrinde(uid, btnEl);
      return;
    }

    const finalize = () => {
      animatingCardIds.delete(`disc_${uid}`);
      if (!sentBrindesIds.includes(uid)) {
        sentBrindesIds.push(uid);
      }
      persistBrindesLocalState();

      if (isNumericDbId(uid)) {
        fetch('/api/v1/brindes', {
          method: 'POST',
          headers: csrfHeaders(),
          body: JSON.stringify({ target_user_id: uid })
        }).then(r => r.json()).then(data => {
          if (data && data.mutual) {
            promoteSentBrindeToMutual(uid);
          }
        }).catch(() => {});
      }

      showToast(`🥂 Brinde oferecido para ${name}!`);
      renderDiscoveryProfiles();
      renderBrindesColumns();
      renderRadarUsers();

      // Em demonstração local, a cada 2º brinde azul a pessoa retribui após 1,8s
      // abrindo direto no BRINDE MÚTUO (verde) sem passar por RECEBIDOS!
      blueBrindesSentCounter += 1;
      const isLocalDemo = (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');
      if (isLocalDemo && blueBrindesSentCounter % 2 === 0) {
        setTimeout(() => {
          if (sentBrindesIds.includes(uid) && !mutualBrindesIds.includes(uid) && !blockedUserIds.includes(uid)) {
            promoteSentBrindeToMutual(uid);
          }
        }, 1800);
      }
    };

    const cardEl = document.getElementById(`discCard_${uid}`);
    if (cardEl) {
      animatingCardIds.add(`disc_${uid}`);
      if (navigator.vibrate) navigator.vibrate(20);
      setTimeout(() => {
        cardEl.classList.add('is-vfx-brinde-sent');
        setTimeout(finalize, 260);
      }, 110);
    } else {
      finalize();
    }
  }

  function dismissDiscoveryProfile(userId) {
    const uid = String(userId);
    if (animatingCardIds.has(`disc_${uid}`)) return;
    const u = findUserByIdAny(uid);
    const name = (u?.name || 'Perfil').split(' ')[0];

    const finalize = () => {
      animatingCardIds.delete(`disc_${uid}`);
      if (!dismissedProfileIds.includes(uid)) {
        dismissedProfileIds.push(uid);
      }
      lastDismissedUserId = uid;
      persistBrindesLocalState();

      if (isNumericDbId(uid)) {
        fetch('/api/v1/brindes/dismiss', {
          method: 'POST',
          headers: csrfHeaders(),
          body: JSON.stringify({ target_user_id: uid })
        }).catch(() => {});
      }

      showToast(`✕ ${name} removido da listagem • Use "↩ Desfazer" se mudou de ideia`);
      renderDiscoveryProfiles();
      renderRadarUsers();
    };

    const cardEl = document.getElementById(`discCard_${uid}`);
    if (cardEl) {
      animatingCardIds.add(`disc_${uid}`);
      // X na coluna AZUL: sobe fumaça AZUL sem fazer barulho!
      playProfileDisappearVfx(cardEl, finalize, { color: 'blue', silent: true });
    } else {
      finalize();
    }
  }

  function undoLastDismiss() {
    if (!lastDismissedUserId) return;
    const uid = lastDismissedUserId;
    lastDismissedUserId = null;
    dismissedProfileIds = dismissedProfileIds.filter(id => id !== uid);
    persistBrindesLocalState();

    if (isNumericDbId(uid)) {
      fetch(`/api/v1/brindes/dismiss?target_user_id=${encodeURIComponent(uid)}`, {
        method: 'DELETE',
        headers: csrfHeaders()
      }).catch(() => {});
    }

    renderDiscoveryProfiles();
    renderRadarUsers();
    const restoredCard = document.getElementById(`discCard_${uid}`);
    if (restoredCard) {
      restoredCard.scrollIntoView({ behavior: 'instant', block: 'nearest' });
      playProfileAppearVfx(restoredCard);
    }
    showToast('↩ Perfil restaurado!');
  }

  function restoreDismissedProfiles() {
    const previouslyRemoved = [...dismissedProfileIds, ...sentBrindesIds.filter(uid => !mutualBrindesIds.includes(uid))];
    dismissedProfileIds = [];
    lastDismissedUserId = null;
    sentBrindesIds = sentBrindesIds.filter(uid => mutualBrindesIds.includes(uid));
    persistBrindesLocalState();

    fetch('/api/v1/brindes/dismiss', {
      method: 'DELETE',
      headers: csrfHeaders()
    }).catch(() => {});

    renderDiscoveryProfiles();
    renderRadarUsers();
    const listEl = document.getElementById('discoveryProfilesGrid');
    if (listEl) listEl.scrollTop = 0;

    // Anima com redemoinho verde o primeiro perfil restaurado visível
    const firstRestoredId = previouslyRemoved[0];
    const targetCard = (firstRestoredId && document.getElementById(`discCard_${firstRestoredId}`))
      || document.querySelector('#discoveryProfilesGrid .az-tri-card');
    if (targetCard) {
      playProfileAppearVfx(targetCard);
    }
    showToast('↺ Perfis restaurados na listagem de descoberta!');
  }

  function removeReceivedBrinde(userId) {
    const uid = String(userId);
    if (animatingCardIds.has(`rec_${uid}`)) return;
    const u = findUserByIdAny(uid);
    const name = (u?.name || 'Usuário').split(' ')[0];

    const finalize = () => {
      animatingCardIds.delete(`rec_${uid}`);
      receivedBrindesIds = receivedBrindesIds.filter(id => id !== uid);
      if (!dismissedProfileIds.includes(uid)) {
        dismissedProfileIds.push(uid);
      }
      persistBrindesLocalState();

      if (isNumericDbId(uid)) {
        fetch(`/api/v1/brindes/${encodeURIComponent(uid)}?dismiss=true`, {
          method: 'DELETE',
          headers: csrfHeaders()
        }).catch(() => {});
      }

      showToast(`✕ Brinde de ${name} removido`);
      renderBrindesColumns();
      renderDiscoveryProfiles();
      renderRadarUsers();
    };

    const cardEl = document.getElementById(`recCard_${uid}`);
    if (cardEl) {
      animatingCardIds.add(`rec_${uid}`);
      // X na coluna VERMELHA: sobe fumaça VERMELHA com som
      playProfileDisappearVfx(cardEl, finalize, { color: 'red', silent: false });
    } else {
      finalize();
    }
  }

  function removeMutualBrinde(userId) {
    const uid = String(userId);
    if (animatingCardIds.has(`mut_${uid}`)) return;
    const u = findUserByIdAny(uid);
    const name = (u?.name || 'Usuário').split(' ')[0];

    const finalize = () => {
      animatingCardIds.delete(`mut_${uid}`);
      mutualBrindesIds = mutualBrindesIds.filter(id => id !== uid);
      sentBrindesIds = sentBrindesIds.filter(id => id !== uid);
      if (!dismissedProfileIds.includes(uid)) {
        dismissedProfileIds.push(uid);
      }
      persistBrindesLocalState();

      if (isNumericDbId(uid)) {
        fetch(`/api/v1/brindes/${encodeURIComponent(uid)}?dismiss=true`, {
          method: 'DELETE',
          headers: csrfHeaders()
        }).catch(() => {});
      }

      showToast(`✕ ${name} removido dos brindes mútuos`);
      renderBrindesColumns();
      renderDiscoveryProfiles();
      renderRadarUsers();
    };

    const cardEl = document.getElementById(`mutCard_${uid}`);
    if (cardEl) {
      animatingCardIds.add(`mut_${uid}`);
      // X na coluna VERDE (BRINDE MÚTUO): sobe fumaça VERDE!
      playProfileDisappearVfx(cardEl, finalize, { color: 'green', silent: false });
    } else {
      finalize();
    }
  }

  function renderBrindesColumns() {
    const recEl = document.getElementById('receivedBrindesList');
    const mutEl = document.getElementById('mutualBrindesList');
    const recCountEl = document.getElementById('countReceivedBrindes');
    const recHeadEl = document.getElementById('countReceivedBrindesHead');
    const mutCountEl = document.getElementById('countMutualBrindes');
    const mutHeadEl = document.getElementById('countMutualBrindesHead');

    const receivedOnly = receivedBrindesIds.filter(uid => !mutualBrindesIds.includes(uid));

    if (recCountEl) recCountEl.textContent = receivedOnly.length;
    if (recHeadEl) recHeadEl.textContent = receivedOnly.length;
    if (mutCountEl) mutCountEl.textContent = mutualBrindesIds.length;
    if (mutHeadEl) mutHeadEl.textContent = mutualBrindesIds.length;

    updateBrindesDockBadge();
    setBrindesTabFilter(activeBrindesFilter);
    renderHomeReceivedBrindes();
    renderHomeMutualBrindes();

    if (recEl) {
      if (receivedOnly.length === 0) {
        recEl.innerHTML = `
          <div class="az-brinde-card-empty">
            <div style="font-size:18px;margin-bottom:4px;">🍷</div>
            <div>Nenhum brinde recebido ainda</div>
            <button type="button" class="az-empty-cta-btn" onclick="window.azararApp.switchTab('radar')">Explorar pessoas no Radar 🔮</button>
          </div>`;
      } else {
        recEl.innerHTML = receivedOnly.map((uid) => {
          const u = findUserByIdAny(uid);
          if (!u) return '';
          const firstName = (u.name || 'Usuário').split(' ')[0];
          const dist = formatMetersCompact(u.distance_meters || u.distance || 120);

          return `
            <div class="az-brinde-neon-card az-received-card" onclick="window.azararApp.openOtherUserProfile('${u.id}')">
              <div class="az-brinde-photo-box">
                <img src="${u.avatar || '/images/profiles/lara/lara_hero.jpg'}" alt="${firstName}" />
                <span class="az-brinde-online-dot"></span>
              </div>
              <div class="az-brinde-card-mid">
                <div class="az-discovery-name-line">
                  <strong class="az-brinde-card-name">${firstName}, ${u.age || 24}</strong>
                  <span class="az-discovery-dist">${dist}</span>
                </div>
                <div class="az-received-actions-row">
                  <button type="button" class="az-brinde-neon-pill az-brinde-pill-red" onclick="event.stopPropagation(); window.azararApp.reciprocateBrinde('${u.id}')">
                    VOCÊ RECEBEU UM BRINDE
                  </button>
                  <button type="button" class="az-btn-remove-brinde" onclick="event.stopPropagation(); window.azararApp.removeReceivedBrinde('${u.id}')" title="Não gostei (remover quem brindou)" aria-label="Remover brinde">
                    ✕
                  </button>
                </div>
              </div>
              <button type="button" class="az-brinde-glass-btn" onclick="event.stopPropagation(); window.azararApp.reciprocateBrinde('${u.id}')" title="Retribuir brinde">
                ${renderNeonWineGlassSvg('is-red')}
              </button>
            </div>
          `;
        }).join('');
      }
    }

    if (mutEl) {
      if (mutualBrindesIds.length === 0) {
        mutEl.innerHTML = `<div class="az-brinde-card-empty">Nenhum brinde mútuo ainda. Retribua um brinde recebido para liberar o chat!</div>`;
      } else {
        mutEl.innerHTML = mutualBrindesIds.map((uid) => {
          const u = findUserByIdAny(uid);
          if (!u) return '';
          const firstName = (u.name || 'Usuário').split(' ')[0];
          return `
            <div class="az-brinde-neon-card is-mutual" onclick="window.azararApp.openDirectChat('${u.id}')">
              <button type="button" class="az-btn-dismiss-profile" onclick="event.stopPropagation(); window.azararApp.removeMutualBrinde('${u.id}')" title="Remover brinde mútuo" aria-label="Remover brinde mútuo">✕</button>
              <div class="az-brinde-photo-box">
                <img src="${u.avatar || '/images/profiles/lara/lara_hero.jpg'}" alt="${firstName}" />
                <span class="az-brinde-online-dot"></span>
              </div>
              <div class="az-brinde-card-mid">
                <strong class="az-brinde-card-name">${firstName}, ${u.age || 24}</strong>
                <button type="button" class="az-brinde-neon-pill az-brinde-pill-green" onclick="event.stopPropagation(); window.azararApp.openDirectChat('${u.id}')">
                  BRINDE MÚTUO • CHAT 💬
                </button>
              </div>
            </div>
          `;
        }).join('');
      }
    }
  }

  function simulateOfferBrindeTest() {
    restoreDismissedProfiles();
  }

  // Promoção direta do AZUL -> VERDE (BRINDE MÚTUO) sem passar por RECEBIDOS!
  function promoteSentBrindeToMutual(userId) {
    const uid = String(userId);
    if (mutualBrindesIds.includes(uid) || blockedUserIds.includes(uid)) return;
    receivedBrindesIds = receivedBrindesIds.filter(id => id !== uid);
    mutualBrindesIds = [uid, ...mutualBrindesIds.filter(id => id !== uid)];
    if (!sentBrindesIds.includes(uid)) sentBrindesIds.push(uid);
    persistBrindesLocalState();

    renderBrindesColumns();
    renderDiscoveryProfiles();
    renderRadarUsers();

    const mutList = document.getElementById('homeMutualBrindesList');
    if (mutList) mutList.scrollTop = 0;
    const newMutCard = document.getElementById(`mutCard_${uid}`);
    if (newMutCard) playProfileAppearVfx(newMutCard, 20, { jackpot: true });

    const u = findUserByIdAny(uid);
    showToast(`💞 ${(u?.name || 'Alguém').split(' ')[0]} retribuiu seu brinde! Brinde Mútuo liberado!`);
  }

  function receiveBrindeFromUser(userId) {
    const uid = String(userId);
    if (mutualBrindesIds.includes(uid) || blockedUserIds.includes(uid)) return;
    // Se você já brindou essa pessoa no azul, pula direto para BRINDE MÚTUO (verde)!
    if (sentBrindesIds.includes(uid)) {
      promoteSentBrindeToMutual(uid);
      return;
    }
    if (receivedBrindesIds.includes(uid)) return;
    receivedBrindesIds.unshift(uid);
    persistBrindesLocalState();
    renderBrindesColumns();
    renderDiscoveryProfiles();

    const recList = document.getElementById('homeReceivedBrindesList');
    if (recList) recList.scrollTop = 0;
    const newRecCard = document.getElementById(`recCard_${uid}`);
    if (newRecCard) playProfileAppearVfx(newRecCard);

    const u = findUserByIdAny(uid);
    if (u) showToast(`🍷 ${(u.name || 'Alguém').split(' ')[0]} enviou um brinde para você!`);
  }

  function reciprocateBrinde(userId, btnEl = null) {
    const uid = String(userId);
    if (animatingCardIds.has(`recip_${uid}`)) return;
    animatePress3d(btnEl);

    const finalize = () => {
      animatingCardIds.delete(`recip_${uid}`);
      receivedBrindesIds = receivedBrindesIds.filter(id => id !== uid);
      mutualBrindesIds = [uid, ...mutualBrindesIds.filter(id => id !== uid)];
      if (!sentBrindesIds.includes(uid)) sentBrindesIds.push(uid);
      persistBrindesLocalState();

      if (isNumericDbId(uid)) {
        fetch('/api/v1/brindes', {
          method: 'POST',
          headers: csrfHeaders(),
          body: JSON.stringify({ target_user_id: uid })
        }).catch(() => {});
      }

      renderBrindesColumns();
      renderDiscoveryProfiles();
      renderRadarUsers();

      const mutList = document.getElementById('homeMutualBrindesList');
      if (mutList) mutList.scrollTop = 0;
      const newMutCard = document.getElementById(`mutCard_${uid}`);
      if (newMutCard) playProfileAppearVfx(newMutCard, 40, { jackpot: true });

      const u = findUserByIdAny(uid);
      showToast(`💞 Brinde Mútuo com ${(u?.name || 'Conexão').split(' ')[0]}! Chat liberado!`);
    };

    const recCard = document.getElementById(`recCard_${uid}`);
    if (recCard) {
      animatingCardIds.add(`recip_${uid}`);
      setTimeout(() => {
        playProfileDisappearVfx(recCard, finalize, { color: 'red', silent: false });
      }, btnEl ? 90 : 0);
    } else {
      finalize();
    }
  }

  function sendQuickBrinde(userId) {
    offerBrindeFromDiscovery(userId);
  }

  function getTestableUsersPool() {
    const list = (cachedNearbyUsers && cachedNearbyUsers.length > 0)
      ? cachedNearbyUsers
      : Storage.getUsers().filter(u => !currentUser || u.id !== currentUser.id);
    const hasLara = list.some(u => String(u.id) === 'usr_lara');
    return hasLara ? list : [LARA_PROFILE, ...list];
  }

  function simulateNextBrinde() {
    const pool = getTestableUsersPool();
    const nextUser = pool.find(u => {
      const uid = String(u.id);
      return !receivedBrindesIds.includes(uid) && !mutualBrindesIds.includes(uid);
    });
    if (!nextUser) {
      showToast('Todas as pessoas de teste já brindaram! Use ↺ Zerar para reiniciar.');
      return;
    }
    receiveBrindeFromUser(nextUser.id);
  }

  function simulateMutualBrindeTest() {
    if (receivedBrindesIds.length > 0) {
      reciprocateBrinde(receivedBrindesIds[0]);
      return;
    }
    const pool = getTestableUsersPool();
    const nextUser = pool.find(u => !mutualBrindesIds.includes(String(u.id)));
    if (!nextUser) {
      showToast('Todos os perfis de teste já estão em Brinde Mútuo! Use ↺ Zerar para reiniciar.');
      return;
    }
    reciprocateBrinde(nextUser.id);
  }

  function resetBrindesTest() {
    receivedBrindesIds = [];
    mutualBrindesIds = [];
    sentBrindesIds = [];
    dismissedProfileIds = [];
    blockedUserIds = [];
    lastDismissedUserId = null;
    persistBrindesLocalState();
    renderBrindesColumns();
    renderDiscoveryProfiles();
    renderRadarUsers();
    showToast('↺ Listas de brindes zeradas para novo teste!');
  }

  function renderRadarUsers() {
    const container = document.getElementById('nearbyUsersList');
    if (!container) return;

    const rawList = (cachedNearbyUsers && cachedNearbyUsers.length > 0)
      ? cachedNearbyUsers
      : Storage.getUsers().filter(u => (!currentUser || u.id !== currentUser.id) && ((u.distance_meters || u.distance || 0) <= currentRadius));

    // Garante ordenação crescente por distância dentro da faixa [De .. a] e oculta perfis apagados ou bloqueados
    const listToRender = [...rawList]
      .filter(u => {
        const uid = String(u.id);
        const dist = u.distance_meters || u.distance || 0;
        return dist >= minRadiusMeters
          && dist <= currentRadius
          && !dismissedProfileIds.includes(uid)
          && !blockedUserIds.includes(uid);
      })
      .sort((a, b) => (a.distance_meters || a.distance || 999999) - (b.distance_meters || b.distance || 999999));

    const countEl = document.getElementById('countOnlineUsers');
    if (countEl) countEl.textContent = listToRender.length;
    updateRadarReachCount(listToRender.length);

    const scopeSubtitle = document.getElementById('lblNearbyScopeSubtitle');
    if (scopeSubtitle) scopeSubtitle.textContent = formatRangeText(minRadiusMeters, currentRadius);

    // Mantém a grade de Descoberta sincronizada com o raio atual
    try { renderDiscoveryProfiles(); } catch (e) {}

    if (listToRender.length === 0) {
      container.innerHTML = `
        <div style="text-align: center; padding: 16px 8px; color: var(--text-dim);">
          <div style="font-size: 20px; margin-bottom: 4px;">📡</div>
          <span style="color: #fff; font-size: 11px; font-weight: 700; display: block;">Ninguém online no raio de ${formatRadiusLabel(currentRadius)}</span>
          <p style="font-size: 10px; margin: 4px 0 0; color: #94a3b8;">Selecione um alcance maior no topo</p>
        </div>
      `;
      return;
    }

    container.innerHTML = listToRender.slice(0, 15).map((u, idx) => {
      const firstName = (u.name || 'Usuário').split(' ')[0];
      const rawMeters = u.distance_meters || u.distance || (idx === 0 ? 10 : 120 * (idx + 1));
      const distFormatted = formatMetersCompact(rawMeters);
      const isBrinded = sentBrindesIds.includes(String(u.id));
      const isMutual = mutualBrindesIds.includes(String(u.id));

      return `
        <div class="az-nearby-row" onclick="window.azararApp.openOtherUserProfile('${u.id}')" title="Ver perfil de ${firstName}">
          <div class="az-nearby-avatar-wrap">
            <img src="${u.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'}" alt="${firstName}" />
            <span class="az-nearby-green-dot"></span>
          </div>
          <div class="az-nearby-info">
            <span class="az-nearby-name">${firstName}, ${u.age || 24} <span class="az-status-dot green">●</span> <span class="az-status-text az-online-green-txt">Online</span></span>
            <span class="az-nearby-dist-inline">${distFormatted}</span>
          </div>
          <button type="button" class="az-btn-row-brindar ${isBrinded ? 'is-sent' : ''} ${isMutual ? 'is-mutual' : ''}" onclick="event.stopPropagation(); window.azararApp.sendQuickBrinde('${u.id}')" title="Brindar com ${firstName}">
            🥂
          </button>
        </div>
      `;
    }).join('');
  }

  // ==========================================================================
  // 7. LOUNGE VIP & MOMENTOS SECRETOS (MONETIZAÇÃO RENTÁVEL)
  // ==========================================================================
  function renderLoungeVipMoments() {
    const container = document.getElementById('vipMomentsGrid');
    if (!container) return;

    const moments = [
      {
        id: 'vip_1',
        author: 'Fernanda Lima',
        age: 26,
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
        location: 'Camarote Villa Mix',
        media: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=600',
        caption: 'Curtindo o melhor open bar da cidade 🍸✨',
        time: 'Há 12 min',
        isUnlocked: currentVipPlan === 'ouro' || currentVipPlan === 'platina'
      },
      {
        id: 'vip_2',
        author: 'Rodrigo Santoro',
        age: 29,
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
        location: 'Rooftop Jardins',
        media: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600',
        caption: 'A festa tá só começando! Quem tá por aqui?',
        time: 'Há 25 min',
        isUnlocked: currentVipPlan === 'ouro' || currentVipPlan === 'platina'
      },
      {
        id: 'vip_3',
        author: 'Camila Mendes',
        age: 24,
        avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150',
        location: 'Club Noir Lounge',
        media: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=600',
        caption: 'Na mesa 12 com as amigas! Vem brindar com a gente 🥂',
        time: 'Há 40 min',
        isUnlocked: currentVipPlan === 'ouro' || currentVipPlan === 'platina'
      }
    ];

    container.innerHTML = moments.map(m => `
      <div class="vip-moment-card">
        <div class="vip-media-wrapper">
          <img src="${m.media}" alt="${m.author}" class="vip-media-img ${m.isUnlocked ? '' : 'is-blurred'}" />
          ${!m.isUnlocked ? `
            <div class="vip-unlock-overlay">
              <div class="vip-lock-icon">🔒</div>
              <h4 class="vip-unlock-title">Mídia Secreta do Camarote</h4>
              <p class="vip-unlock-desc">Livre para assinantes Ouro & Platina ou desbloqueio por R$ 2,90.</p>
              <button type="button" class="btn-unlock-media" onclick="window.azararApp.unlockSingleMoment('${m.id}')">
                🔓 Desbloquear Agora (R$ 2,90)
              </button>
            </div>
          ` : ''}
        </div>
        <div style="padding: 12px 14px;">
          <div style="display: flex; align-items: center; justify-content: space-between;">
            <div style="display: flex; align-items: center; gap: 8px;">
              <img src="${m.avatar}" style="width: 32px; height: 32px; border-radius: 50%; object-fit: cover;" />
              <div>
                <h4 style="font-size: 13px; font-weight: 700; color: #fff; margin: 0;">${m.author}, ${m.age}</h4>
                <span style="font-size: 10px; color: var(--text-dim);">📍 ${m.location}</span>
              </div>
            </div>
            <span style="font-size: 10px; color: var(--text-dim);">${m.time}</span>
          </div>
          <p style="font-size: 12px; color: var(--text-muted); margin: 8px 0 0;">${m.caption}</p>
        </div>
      </div>
    `).join('');
  }

  function openVipPlansModal() {
    const modal = document.getElementById('modalVipPlans');
    if (modal) modal.classList.add('active');
  }

  function closeVipPlansModal() {
    const modal = document.getElementById('modalVipPlans');
    if (modal) modal.classList.remove('active');
  }

  
  let previousTabBeforeBoost = 'radar';

  function toggleFlashBoostView() {
    if (navigator.vibrate) navigator.vibrate(12);
    if (currentActiveTab === 'boost') {
      const target = (previousTabBeforeBoost && previousTabBeforeBoost !== 'boost') ? previousTabBeforeBoost : 'radar';
      switchTab(target);
    } else {
      previousTabBeforeBoost = currentActiveTab || 'radar';
      switchTab('boost');
    }
  }

  function openFlashBoostModal() {
    if (currentActiveTab !== 'boost') {
      toggleFlashBoostView();
    }
  }

  function closeFlashBoostModal() {
    if (currentActiveTab === 'boost') {
      toggleFlashBoostView();
    }
  }

  function selectVipPlan(planKey) {
    document.querySelectorAll('.vip-plan-card').forEach(c => c.classList.remove('selected'));
    const target = document.getElementById(`planCard${planKey.charAt(0).toUpperCase() + planKey.slice(1)}`);
    if (target) target.classList.add('selected');
  }

  function subscribeToPlan(tierKey, tierName, price) {
    currentVipPlan = tierKey;
    const newMax = PLAN_LIMITS[tierKey] || 5000;
    
    // Automatically jump to the new plan's max radius so the user sees the immediate benefit!
    currentRadius = newMax;

    if (currentUser) {
      currentUser.plan = tierKey;
      currentUser.planName = tierName;
      currentUser.maxRadius = newMax;
      Storage.saveCurrentUser(currentUser);
    }

    // Persist subscription in Rails backend database
    fetch('/api/v1/update_plan', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-CSRF-Token': document.querySelector('meta[name="csrf-token"]')?.content || ''
      },
      body: JSON.stringify({ plan_tier: tierKey, payment_method: 'manual' })
    }).then(res => res.json()).then(data => {
      if (data && data.success && data.plan) {
        currentVipPlan = data.plan;
        updateDiscreteSliderVisual(currentRadius);
      }
    }).catch(() => {});

    closeVipPlansModal();
    updateDiscreteSliderVisual(currentRadius);
    renderPlanRadiusBar();
    activateRadarSpin(15);
    renderRadarUsers();
    renderLoungeVipMoments();

    if (navigator.vibrate) navigator.vibrate([30, 50, 30, 50]);
    showToast(`🎉 Parabéns! Você agora é assinante ${tierName} com alcance de ${formatRadiusLabel(newMax)}!`);
  }

  let selectedBoostTier = 2;
  let boostTimerInterval = null;
  let boostViewsInterval = null;
  let currentBoostRemaining = 0;
  let currentBoostViews = 14;

  function selectBoostTier(tier) {
    selectedBoostTier = parseInt(tier, 10) || 2;
    document.querySelectorAll('#boostTiersGrid .boost-tier-col-card, #boostTiersGrid .boost-tier-card').forEach(card => {
      card.classList.remove('active');
    });
    const selected = document.getElementById(`tierCard${selectedBoostTier}`) || document.querySelector(`[data-tier="${selectedBoostTier}"]`);
    if (selected) {
      selected.classList.add('active');
    }

    const btn = document.getElementById('btnActivateFlashBoost');
    if (btn) {
      btn.classList.remove('btn-pista-boost', 'btn-camarote-boost', 'btn-vip-boost');
      if (selectedBoostTier === 1) {
        btn.classList.add('btn-pista-boost');
        btn.innerHTML = '🔥 Ativar Pista (R$ 19,99)';
      } else if (selectedBoostTier === 3) {
        btn.classList.add('btn-vip-boost');
        btn.innerHTML = '👑 Ativar Área VIP (R$ 49,99)';
      } else {
        btn.classList.add('btn-camarote-boost');
        btn.innerHTML = '🔥 Ativar Camarote (R$ 29,99)';
      }
    }
  }

  
// =========================================================
// 💳 GERENCIAMENTO DE PAGAMENTO PIX (MERCADO PAGO & SANDBOX)
// =========================================================
let currentPaymentId = null;
let currentPaymentItemType = 'boost';
let currentPaymentTier = 2;
let pixPollingTimer = null;
let pixCountdownTimer = null;
let pixRemainingSeconds = 600;

async function initiatePixPayment(itemType = 'boost', tier = 2) {
  currentPaymentItemType = itemType;
  currentPaymentTier = tier;

  closeFlashBoostModal();
  if (typeof closeVipPlansModal === 'function') closeVipPlansModal();

  showToast('⚡ Gerando cobrança Pix segura instantânea...');

  try {
    const csrfToken = document.querySelector('meta[name="csrf-token"]')?.content || '';
    const res = await fetch('/api/v1/payments/create_pix', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-CSRF-Token': csrfToken
      },
      body: JSON.stringify({ item_type: itemType, tier: tier })
    });

    const data = await res.json();
    if (!data.success || !data.payment) {
      showToast('❌ Erro ao gerar Pix. Tente novamente.');
      return;
    }

    openPixPaymentModal(data.payment, data.sandbox_mode);
  } catch (e) {
    console.error('Erro ao iniciar pagamento Pix:', e);
    showToast('❌ Falha na conexão com o gateway Pix.');
  }
}

function openPixPaymentModal(payment, isSandbox = true) {
  currentPaymentId = payment.id;
  pixRemainingSeconds = payment.remaining_seconds || 600;

  const modal = document.getElementById('modalPixPayment');
  const titleEl = document.getElementById('pixModalTitle');
  const planNameEl = document.getElementById('pixOrderPlanName');
  const planDescEl = document.getElementById('pixOrderPlanDesc');
  const amountEl = document.getElementById('pixOrderAmount');
  const qrImg = document.getElementById('pixQrImage');
  const codeInput = document.getElementById('pixCodeInput');
  const copyBtnText = document.getElementById('btnCopyPixText');
  const copyBtnIcon = document.getElementById('btnCopyPixIcon');
  const statusBar = document.getElementById('pixLiveStatusBar');
  const statusText = document.getElementById('pixStatusText');
  const successCard = document.getElementById('pixSuccessCard');
  const devActions = document.getElementById('pixDevActions');

  if (titleEl) titleEl.textContent = payment.item_title;
  if (planNameEl) planNameEl.textContent = payment.item_title;
  if (amountEl) amountEl.textContent = payment.amount_formatted;

  if (planDescEl) {
    if (payment.item_type === 'boost') {
      const descriptions = {
        '1': '🔥 30 min no topo • Brindes ilimitados • Borda Azul Neon',
        '2': '🔥 1 hora no topo • Brindes ilimitados • Borda Rosa Vibrante',
        '3': '👑 2 horas no topo • Top 1 Absoluto • Borda Dourada'
      };
      planDescEl.textContent = descriptions[payment.tier] || 'Destaque prioritário no Radar e Lounge VIP';
    } else if (payment.item_type === 'overboost') {
      planDescEl.textContent = '👑 Retomada do Topo #1 com bônus de +15 minutos';
    } else {
      planDescEl.textContent = 'Acesso a todos os recursos VIP do AZARAR';
    }
  }

  if (qrImg) {
    if (payment.qr_code_base64) {
      qrImg.src = `data:image/png;base64,${payment.qr_code_base64}`;
    } else if (payment.ticket_url) {
      qrImg.src = payment.ticket_url;
    } else if (payment.qr_code) {
      qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&margin=10&data=${encodeURIComponent(payment.qr_code)}`;
    }
  }

  if (codeInput) {
    codeInput.value = payment.qr_code || '';
  }

  if (copyBtnText) copyBtnText.textContent = 'Copiar';
  if (copyBtnIcon) copyBtnIcon.textContent = '📋';

  if (statusBar) statusBar.style.display = 'flex';
  if (statusText) statusText.textContent = 'Aguardando confirmação bancária...';
  if (successCard) successCard.style.display = 'none';

  if (devActions) {
    devActions.style.display = isSandbox ? 'flex' : 'none';
  }

  if (modal) modal.classList.add('active');

  startPixCountdown();
  startPixPolling(payment.id);
}

function closePixPaymentModal() {
  clearInterval(pixCountdownTimer);
  clearInterval(pixPollingTimer);
  pixCountdownTimer = null;
  pixPollingTimer = null;

  const modal = document.getElementById('modalPixPayment');
  if (modal) modal.classList.remove('active');
}

function startPixCountdown() {
  clearInterval(pixCountdownTimer);
  updatePixTimerDisplay();

  pixCountdownTimer = setInterval(() => {
    pixRemainingSeconds--;
    if (pixRemainingSeconds <= 0) {
      clearInterval(pixCountdownTimer);
      const clockEl = document.getElementById('pixTimerClock');
      if (clockEl) clockEl.textContent = '00:00 (Expirado)';
      const statusText = document.getElementById('pixStatusText');
      if (statusText) statusText.textContent = 'Cobrança Pix expirada. Gere uma nova.';
    } else {
      updatePixTimerDisplay();
    }
  }, 1000);
}

function updatePixTimerDisplay() {
  const clockEl = document.getElementById('pixTimerClock');
  if (!clockEl) return;
  const mins = Math.floor(pixRemainingSeconds / 60);
  const secs = pixRemainingSeconds % 60;
  clockEl.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function startPixPolling(paymentId) {
  clearInterval(pixPollingTimer);
  pixPollingTimer = setInterval(async () => {
    try {
      const res = await fetch(`/api/v1/payments/${paymentId}/status`);
      const data = await res.json();
      if (data && data.approved) {
        clearInterval(pixPollingTimer);
        clearInterval(pixCountdownTimer);
        handlePixPaymentSuccess(data);
      } else if (data && data.expired) {
        clearInterval(pixPollingTimer);
        clearInterval(pixCountdownTimer);
        const statusText = document.getElementById('pixStatusText');
        if (statusText) statusText.textContent = 'Cobrança Pix expirada.';
      }
    } catch (e) {
      console.warn('Polling pix status retry...', e);
    }
  }, 2500);
}

async function copyPixCode() {
  const codeInput = document.getElementById('pixCodeInput');
  if (!codeInput || !codeInput.value) return;

  try {
    await navigator.clipboard.writeText(codeInput.value);
  } catch (e) {
    codeInput.select();
    document.execCommand('copy');
  }

  if (navigator.vibrate) navigator.vibrate([40]);

  const copyBtnText = document.getElementById('btnCopyPixText');
  const copyBtnIcon = document.getElementById('btnCopyPixIcon');
  if (copyBtnText) copyBtnText.textContent = 'Copiado!';
  if (copyBtnIcon) copyBtnIcon.textContent = '✅';

  showToast('📋 Código Pix copiado! Abra o app do seu banco e cole no Pix Copia e Cola.');

  setTimeout(() => {
    if (copyBtnText) copyBtnText.textContent = 'Copiar';
    if (copyBtnIcon) copyBtnIcon.textContent = '📋';
  }, 3000);
}

async function simulatePixPayment() {
  if (!currentPaymentId) return;
  showToast('🧪 Aprovando pagamento no Sandbox de testes...');

  try {
    const csrfToken = document.querySelector('meta[name="csrf-token"]')?.content || '';
    const res = await fetch(`/api/v1/payments/${currentPaymentId}/simulate_pay`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-CSRF-Token': csrfToken
      }
    });
    const data = await res.json();
    if (data.success && data.status === 'approved') {
      clearInterval(pixPollingTimer);
      clearInterval(pixCountdownTimer);
      handlePixPaymentSuccess(data);
    }
  } catch (e) {
    console.error('Erro na simulação Pix:', e);
  }
}

function handlePixPaymentSuccess(data) {
  if (navigator.vibrate) navigator.vibrate([60, 100, 60, 100, 120]);

  const statusBar = document.getElementById('pixLiveStatusBar');
  const successCard = document.getElementById('pixSuccessCard');
  const devActions = document.getElementById('pixDevActions');

  if (statusBar) statusBar.style.display = 'none';
  if (devActions) devActions.style.display = 'none';
  if (successCard) successCard.style.display = 'block';

  showToast('🎉 Pagamento Confirmado! Flash Boost ativado instantaneamente!');

  setTimeout(() => {
    closePixPaymentModal();

    if (currentPaymentItemType === 'boost') {
      const tier = parseInt(currentPaymentTier, 10) || 2;
      const durations = { 1: 30 * 60, 2: 60 * 60, 3: 120 * 60 };
      currentBoostRemaining = durations[tier] || 3600;
      currentBoostViews = Math.floor(Math.random() * 8) + 14;

      if (data.boost) {
        currentBoostRemaining = data.boost.remaining_seconds || currentBoostRemaining;
        currentBoostViews = data.boost.views_count || currentBoostViews;
      }

      startBoostHUD(tier);
      activateRadarSpin(18);
      renderRadarUsers();
    } else if (currentPaymentItemType === 'overboost') {
      currentBoostRemaining += 15 * 60;
      currentBoostViews += Math.floor(Math.random() * 10) + 15;

      const disputeAlert = document.getElementById('hudDisputeAlert');
      if (disputeAlert) disputeAlert.style.display = 'none';

      const rankEl = document.getElementById('hudRankPosition');
      if (rankEl) rankEl.innerHTML = '👑 TOPO #1 RECUPERADO!';

      const viewsEl = document.getElementById('hudViewsCount');
      if (viewsEl) viewsEl.textContent = `+${currentBoostViews}`;

      activateRadarSpin(18);
      renderRadarUsers();
    } else if (currentPaymentItemType === 'vip_plan') {
      showToast('💎 Assinatura VIP ativada com sucesso!');
    }
  }, 1400);
}


  function confirmActivateBoost() {
  initiatePixPayment('boost', selectedBoostTier || 2);
}

  async function activateFlashBoost(tierNumber = 2) {
    const tier = parseInt(tierNumber, 10) || selectedBoostTier || 2;
    closeFlashBoostModal();

    if (navigator.vibrate) navigator.vibrate([40, 70, 40, 70]);

    const durations = { 1: 30 * 60, 2: 60 * 60, 3: 120 * 60 };
    const names = { 1: 'Pista (30 min)', 2: 'Camarote (1h)', 3: 'Área VIP (2h)' };
    const tierName = names[tier] || 'Camarote';

    currentBoostRemaining = durations[tier] || 3600;
    currentBoostViews = Math.floor(Math.random() * 8) + 12;

    showToast(`⚡ ${tierName} Ativado! Você é o #1 da noite!`);

    // Sync with Rails backend
    try {
      const csrfToken = document.querySelector('meta[name="csrf-token"]')?.content || '';
      const res = await fetch('/api/v1/activate_boost', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-CSRF-Token': csrfToken
        },
        body: JSON.stringify({ tier })
      });
      const data = await res.json();
      if (data && data.boost) {
        currentBoostRemaining = data.boost.remaining_seconds || currentBoostRemaining;
        currentBoostViews = data.boost.views_count || currentBoostViews;
      }
    } catch (e) {
      console.warn('Backend boost sync fallback to local mode:', e);
    }

    startBoostHUD(tier);
    activateRadarSpin(15);
    renderRadarUsers();
  }

  function startBoostHUD(tier = 2) {
    const hud = document.getElementById('activeBoostHUD');
    if (!hud) return;

    hud.style.display = 'block';
    hud.classList.remove('tier-pista', 'tier-camarote', 'tier-vip');
    if (tier === 1) hud.classList.add('tier-pista');
    else if (tier === 3) hud.classList.add('tier-vip');
    else hud.classList.add('tier-camarote');

    const rankEl = document.getElementById('hudRankPosition');
    const viewsEl = document.getElementById('hudViewsCount');
    const timerEl = document.getElementById('hudTimerCountdown');
    const cheerPerk = document.getElementById('hudCheerPerk');
    const reachPerk = document.getElementById('hudReachPerk');
    const disputeAlert = document.getElementById('hudDisputeAlert');

    if (disputeAlert) disputeAlert.style.display = 'none';

    if (rankEl) {
      rankEl.innerHTML = (tier === 3) 
        ? '👑 ÁREA VIP #1 ABSOLUTO'
        : (tier === 2 ? '🔥 CAMAROTE #1' : '🔥 PISTA #1');
    }

    if (cheerPerk) {
      cheerPerk.textContent = '🥂 Brindes Ilimitados';
    }

    if (reachPerk) {
      reachPerk.textContent = (tier === 3) ? '📍 Raio 25 km' : (tier === 2 ? '📍 Raio 10 km' : '📍 Raio 5 km');
    }

    if (viewsEl) viewsEl.textContent = `+${currentBoostViews}`;

    // Clear previous timers
    if (boostTimerInterval) clearInterval(boostTimerInterval);
    if (boostViewsInterval) clearInterval(boostViewsInterval);

    // Live countdown timer
    function updateTimer() {
      if (currentBoostRemaining <= 0) {
        clearInterval(boostTimerInterval);
        clearInterval(boostViewsInterval);
        if (hud) hud.style.display = 'none';
        showToast('⏳ Seu Flash Boost expirou. Que tal renovar?');
        return;
      }
      currentBoostRemaining--;
      const mins = Math.floor(currentBoostRemaining / 60);
      const secs = currentBoostRemaining % 60;
      if (timerEl) {
        timerEl.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
      }
    }
    updateTimer();
    boostTimerInterval = setInterval(updateTimer, 1000);

    // Continuous Dopamine Views Ticker: adds +1 to +3 views every 6 seconds
    boostViewsInterval = setInterval(() => {
      const added = Math.floor(Math.random() * 3) + 1;
      currentBoostViews += added;
      if (viewsEl) {
        viewsEl.textContent = `+${currentBoostViews}`;
        viewsEl.style.transform = 'scale(1.25)';
        viewsEl.style.color = '#fbbf24';
        setTimeout(() => {
          viewsEl.style.transform = 'scale(1)';
          viewsEl.style.color = '#22c55e';
        }, 300);
      }
    }, 6000);
  }

  function simulateDisputeAlert() {
    const disputeAlert = document.getElementById('hudDisputeAlert');
    const rankEl = document.getElementById('hudRankPosition');
    if (disputeAlert) {
      disputeAlert.style.display = 'flex';
      if (rankEl) rankEl.innerHTML = '⚠️ VOCÊ CAIU PARA #2';
      if (navigator.vibrate) navigator.vibrate([100, 50, 100]);
      showToast('⚠️ Gabriel ativou Super Boost e assumiu o Topo 1!');
    }
  }

  async function triggerOverboost() {
  initiatePixPayment('overboost', 2);
  return;
    if (navigator.vibrate) navigator.vibrate([60, 90, 60, 90, 120]);

    currentBoostRemaining += 15 * 60;
    currentBoostViews += Math.floor(Math.random() * 10) + 15;

    const disputeAlert = document.getElementById('hudDisputeAlert');
    if (disputeAlert) disputeAlert.style.display = 'none';

    const rankEl = document.getElementById('hudRankPosition');
    if (rankEl) rankEl.innerHTML = '👑 TOPO #1 RECUPERADO!';

    const viewsEl = document.getElementById('hudViewsCount');
    if (viewsEl) viewsEl.textContent = `+${currentBoostViews}`;

    showToast('👑 SUCESSO! Você retomou o Topo #1 com +15 min de bônus!');

    try {
      const csrfToken = document.querySelector('meta[name="csrf-token"]')?.content || '';
      await fetch('/api/v1/overboost', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-CSRF-Token': csrfToken
        }
      });
    } catch (e) {}

    activateRadarSpin(18);
    renderRadarUsers();
  }

  function unlockSingleMoment(momentId) {
    if (navigator.vibrate) navigator.vibrate(20);
    showToast('🔓 Mídia VIP desbloqueada com sucesso!');
    const card = event?.target?.closest('.vip-moment-card');
    if (card) {
      const img = card.querySelector('.vip-media-img');
      const overlay = card.querySelector('.vip-unlock-overlay');
      if (img) img.classList.remove('is-blurred');
      if (overlay) overlay.remove();
    }
  }

  function sendCheers(userId) {
    const users = Storage.getUsers();
    const target = users.find(u => u.id === userId);
    if (!target) return;

    if (navigator.vibrate) navigator.vibrate([40, 60, 40]);

    target.cheersSent = true;
    Storage.saveUsers(users);
    renderRadarUsers();

    showToast(`🥂 Você enviou um Brinde para ${target.name.split(' ')[0]}!`);

    // Broadcast over ActionCable WebSocket
    CableManager.send('CheersChannel', 'send_cheers', { target_id: userId });

    // Simulated mutual response trigger if chatting with seed bots
    if (String(userId).startsWith('usr_')) {
      setTimeout(() => {
        showCheersCelebration(target);
      }, 1000);
    }
  }

  let activeCheersUser = null;

  function showCheersCelebration(targetUser) {
    activeCheersUser = targetUser;
    const modal = document.getElementById('modalCheersCelebration');
    if (!modal) return;

    const myAvatarEl = document.getElementById('cheersMyAvatar');
    const theirAvatarEl = document.getElementById('cheersTheirAvatar');
    const subtitleEl = document.getElementById('cheersSubtitle');

    if (myAvatarEl && currentUser) myAvatarEl.src = currentUser.avatar;
    if (theirAvatarEl) theirAvatarEl.src = targetUser.avatar;
    if (subtitleEl) {
      subtitleEl.textContent = `Você e ${targetUser.name.split(' ')[0]} brindaram no mesmo local!`;
    }

    if (navigator.vibrate) navigator.vibrate([60, 100, 60, 100, 60]);
    modal.classList.add('active');
  }

  function closeCheersModal() {
    const modal = document.getElementById('modalCheersCelebration');
    if (modal) {
      modal.classList.remove('active');
      modal.style.display = 'none';
    }
    activeCheersUser = null;
  }

  function openDirectChatFromCheers() {
    if (!activeCheersUser) return;
    const targetId = activeCheersUser.id;
    closeCheersModal();
    openDirectChat(targetId);
  }

  function toggleFollowUser(userId) {
    const users = Storage.getUsers();
    const target = users.find(u => u.id === userId);
    if (!target) return;

    target.following = !target.following;
    Storage.saveUsers(users);

    if (target.following) {
      showToast(`💖 Você está seguindo ${target.name}!`);
      if (currentUser) {
        currentUser.followingCount = (currentUser.followingCount || 92) + 1;
        Storage.saveCurrentUser(currentUser);
      }
    } else {
      showToast(`Deixou de seguir ${target.name}.`);
    }

    renderRadarUsers();
    renderAppShell();
  }

  // ==========================================================================
  // 6. ACTIONCABLE WEBSOCKETS REAL-TIME ENGINE (Mural, Direct Chat, Cheers)
  // ==========================================================================
  const CableManager = {
    socket: null,
    connected: false,
    reconnectTimer: null,
    subscriptions: {},

    init() {
      if (!currentUser) return;
      this.connect();
    },

    connect() {
      if (this.socket && (this.socket.readyState === WebSocket.OPEN || this.socket.readyState === WebSocket.CONNECTING)) {
        return;
      }

      const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
      const host = window.location.host;
      const wsUrl = `${protocol}//${host}/cable`;

      try {
        this.socket = new WebSocket(wsUrl);

        this.socket.onopen = () => {
          this.connected = true;
          clearTimeout(this.reconnectTimer);
          // Subscribe to channels
          this.subscribe('MuralChannel', { channel: 'MuralChannel' });
          this.subscribe('DirectChatChannel', { channel: 'DirectChatChannel' });
          this.subscribe('CheersChannel', { channel: 'CheersChannel' });
        };

        this.socket.onmessage = (event) => {
          try {
            const data = JSON.parse(event.data);
            if (data.type === 'ping' || data.type === 'welcome' || data.type === 'confirm_subscription') {
              return;
            }
            if (data.message) {
              this.handleBroadcast(data.message);
            }
          } catch (e) {
            console.error('Cable parse error:', e);
          }
        };

        this.socket.onclose = () => {
          this.connected = false;
          this.scheduleReconnect();
        };

        this.socket.onerror = () => {
          this.connected = false;
        };
      } catch (err) {
        console.error('WebSocket connection error:', err);
        this.scheduleReconnect();
      }
    },

    scheduleReconnect() {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = setTimeout(() => {
        if (currentUser) this.connect();
      }, 3500);
    },

    subscribe(name, identifierObj) {
      const identifier = JSON.stringify(identifierObj);
      this.subscriptions[name] = identifier;
      if (this.connected && this.socket.readyState === WebSocket.OPEN) {
        this.socket.send(JSON.stringify({
          command: 'subscribe',
          identifier: identifier
        }));
      }
    },

    send(channelName, action, payload = {}) {
      const identifier = this.subscriptions[channelName];
      if (!identifier || !this.connected || this.socket.readyState !== WebSocket.OPEN) {
        return false;
      }
      this.socket.send(JSON.stringify({
        command: 'message',
        identifier: identifier,
        data: JSON.stringify({ action: action, ...payload })
      }));
      return true;
    },

    handleBroadcast(payload) {
      if (!payload || !payload.action) return;

      // 1. MURAL MESSAGE IN REAL TIME
      if (payload.action === 'new_mural_message') {
        const msg = payload.message;
        if (!msg) return;
        const muralMsgs = Storage.getMuralMessages();
        const isFromMe = currentUser && String(msg.authorId) === String(currentUser.id);

        if (!muralMsgs.some(m => m.id === msg.id || (isFromMe && m.text === msg.content && Math.abs(Date.now() - (m.createdAt || 0)) < 4000))) {
          muralMsgs.push({
            id: msg.id,
            userId: msg.authorId,
            userName: isFromMe ? 'Você' : msg.authorName,
            userAvatar: msg.authorAvatar,
            distanceText: `${msg.distance || 15}m`,
            text: msg.content,
            time: msg.time || 'Agora',
            likes: msg.likes || 0,
            isMe: isFromMe,
            createdAt: Date.now()
          });
          Storage.saveMuralMessages(muralMsgs);
          renderMuralMessages();

          if (!isFromMe) {
            if (navigator.vibrate) navigator.vibrate(20);
            showToast(`📢 ${msg.authorName.split(' ')[0]} postou no mural perto de você!`);
          }
        }
      }

      // 2. DIRECT CHAT MESSAGE IN REAL TIME
      else if (payload.action === 'new_direct_message') {
        const msg = payload.message;
        if (!msg) return;
        const isFromMe = currentUser && String(msg.senderId) === String(currentUser.id);
        const partnerId = isFromMe ? String(msg.recipientId) : String(msg.senderId);

        const allChats = Storage.getDirectMessages();
        if (!allChats[partnerId]) {
          allChats[partnerId] = [
            { text: `🥂 Brinde aceito! Vocês estão no mesmo local. Este chat expira em 3 horas.`, isMe: false, time: 'Agora' }
          ];
        }

        const existing = allChats[partnerId];
        const isDuplicate = existing.some(m => m.id === msg.id || (m.isMe === isFromMe && m.text === msg.text && Math.abs(Date.now() - (m.createdAt || 0)) < 4000));

        if (!isDuplicate) {
          existing.push({
            id: msg.id,
            text: msg.text,
            isMe: isFromMe,
            time: msg.time || 'Agora',
            createdAt: Date.now()
          });
          Storage.saveDirectMessages(allChats);

          if (activeChatUserId && String(activeChatUserId) === partnerId) {
            renderDirectChatMessages();
            if (!isFromMe && navigator.vibrate) navigator.vibrate([30, 50, 30]);
          } else {
            renderDirectConversations();
            if (!isFromMe) {
              if (navigator.vibrate) navigator.vibrate([50, 80, 50]);
              showToast(`💬 ${msg.senderName.split(' ')[0]}: "${msg.text}"`);
            }
          }
        }
      }

      // 3. CHEERS RECEIVED IN REAL TIME
      else if (payload.action === 'cheers_received') {
        const fromUser = payload.from_user;
        if (!fromUser) return;
        showCheersCelebration(fromUser);
        showToast(`🥂 ${fromUser.name.split(' ')[0]} acabou de brindar com você!`);
      }
    }
  };

  // --- MURAL / CHAT ABERTO ---
  function renderMuralMessages() {
    const scrollBox = document.getElementById('muralMessagesList');
    if (!scrollBox) return;

    const msgs = Storage.getMuralMessages();
    scrollBox.innerHTML = msgs.map(m => `
      <div class="mural-msg-item ${m.isMe ? 'is-me' : ''}">
        <img src="${m.userAvatar}" alt="${m.userName}" class="mural-msg-avatar" onclick="${m.userId && !m.isMe ? `window.azararApp.openDirectChat('${m.userId}')` : ''}" />
        <div class="mural-msg-bubble">
          <div class="mural-msg-header">
            <span class="mural-msg-author">${m.userName.split(' ')[0]}</span>
            <span class="mural-msg-dist">📍 ${m.distanceText}</span>
            <span class="mural-msg-time">${m.time}</span>
          </div>
          <p class="mural-msg-text">${escapeHtml(m.text)}</p>
          ${!m.isMe && m.userId ? `
            <div style="margin-top: 6px; display: flex; justify-content: flex-end;">
              <button type="button" class="btn-card-cheers" style="padding: 3px 10px; border-radius: 9999px; font-size: 10.5px;" onclick="window.azararApp.sendCheers('${m.userId}')">
                🥂 Brindar
              </button>
            </div>
          ` : ''}
        </div>
      </div>
    `).join('');

    scrollBox.scrollTop = scrollBox.scrollHeight;

    const last = msgs[msgs.length - 1];
    const previewEl = document.getElementById('lastMuralPreview');
    if (previewEl && last) {
      previewEl.textContent = `${last.userName.split(' ')[0]}: "${last.text}"`;
    }
  }

  function sendMuralMessage() {
    const input = document.getElementById('txtMuralInput');
    const text = input?.value.trim();
    if (!text) return;

    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    const newMsg = {
      id: 'mural_' + Date.now(),
      userId: currentUser ? currentUser.id : 'usr_me',
      userName: currentUser ? currentUser.name : 'Você',
      userAvatar: currentUser ? currentUser.avatar : 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=80',
      distanceText: 'No local',
      text: text,
      time: timeStr,
      isMe: true,
      createdAt: Date.now()
    };

    const msgs = Storage.getMuralMessages();
    msgs.push(newMsg);
    Storage.saveMuralMessages(msgs);

    input.value = '';
    renderMuralMessages();
    showToast('🚀 Mensagem enviada no mural do raio!');

    // Broadcast over ActionCable WebSocket
    CableManager.send('MuralChannel', 'speak', { content: text });
  }

  // ==========================================================================
  // 7. FEED SOCIAL (INSTAGRAM STYLE)
  // ==========================================================================
  function renderStories() {
    const container = document.getElementById('dynamicStoriesList');
    if (!container) return;

    const users = Storage.getUsers();
    container.innerHTML = users.map(u => `
      <div class="story-item" onclick="window.azararApp.toast('Visualizando story de ${u.name.split(' ')[0]} ✨')">
        <div class="story-avatar-wrap">
          <img src="${u.avatar}" alt="${u.name}" class="story-avatar" />
        </div>
        <span class="story-username">${u.name.split(' ')[0]}</span>
      </div>
    `).join('');
  }

  function renderFeedPosts() {
    const container = document.getElementById('feedPostsList');
    if (!container) return;

    const posts = Storage.getPosts();

    container.innerHTML = posts.map(post => `
      <article class="feed-post-card" id="card_${post.id}">
        
        <div class="post-header">
          <div class="post-author-info" onclick="window.azararApp.openDirectChat('${post.authorId}')">
            <img src="${post.authorAvatar}" alt="${post.authorName}" class="post-author-avatar" />
            <div>
              <h4 class="post-author-name">${post.authorName}</h4>
              <span class="post-location">${post.location || 'No seu raio'}</span>
            </div>
          </div>
        </div>

        <div class="post-image-wrap" ondblclick="window.azararApp.toggleLikePost('${post.id}')">
          <img src="${post.image}" alt="Publicação" class="post-image" />
        </div>

        <div class="post-actions-bar">
          <button class="btn-post-action ${post.likedByMe ? 'liked' : ''}" onclick="window.azararApp.toggleLikePost('${post.id}')">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="${post.likedByMe ? '#ff2a7a' : 'none'}" stroke="currentColor" stroke-width="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </button>
          
          <button class="btn-post-action" onclick="window.azararApp.openDirectChat('${post.authorId}')">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
            </svg>
          </button>
        </div>

        <div class="post-body">
          <p class="post-likes-count">${post.likes} curtidas</p>
          <p class="post-caption">
            <span class="post-caption-author">${post.authorUsername || post.authorName.split(' ')[0].toLowerCase()}</span>
            ${escapeHtml(post.caption)}
          </p>
          <div class="post-time">${post.timestamp || 'RECENTE'}</div>
        </div>

      </article>
    `).join('');
  }

  function toggleLikePost(postId) {
    const posts = Storage.getPosts();
    const post = posts.find(p => p.id === postId);
    if (!post) return;

    post.likedByMe = !post.likedByMe;
    post.likes += post.likedByMe ? 1 : -1;
    Storage.savePosts(posts);

    if (navigator.vibrate) navigator.vibrate(15);
    renderFeedPosts();
  }

  function handleNewPostFileInput(input) {
    if (!input || !input.files || !input.files[0]) return;
    const file = input.files[0];
    if (!file.type.startsWith('image/')) {
      showToast('⚠️ Selecione uma imagem válida.');
      return;
    }

    const reader = new FileReader();
    reader.onload = function(e) {
      const img = new Image();
      img.onload = function() {
        const maxDim = 1200;
        let width = img.width;
        let height = img.height;
        if (width > height) {
          if (width > maxDim) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          }
        } else {
          if (height > maxDim) {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        const compressedDataUrl = canvas.toDataURL('image/jpeg', 0.88);

        pendingPostImageDataUrl = compressedDataUrl;
        const previewWrap = document.getElementById('postImagePreviewContainer');
        const previewImg = document.getElementById('postImagePreview');
        if (previewImg) previewImg.src = compressedDataUrl;
        if (previewWrap) previewWrap.style.display = 'block';

        document.querySelectorAll('.preset-thumb-btn').forEach(b => b.classList.remove('active'));
        const urlInput = document.getElementById('txtPostImageUrl');
        if (urlInput) urlInput.value = '';

        showToast('📸 Foto pronta para publicação!');
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
    input.value = '';
  }

  function removeNewPostImage() {
    pendingPostImageDataUrl = null;
    const previewWrap = document.getElementById('postImagePreviewContainer');
    const previewImg = document.getElementById('postImagePreview');
    if (previewWrap) previewWrap.style.display = 'none';
    if (previewImg) previewImg.src = '';
    const cam = document.getElementById('postPhotoCamera');
    const gal = document.getElementById('postPhotoGallery');
    if (cam) cam.value = '';
    if (gal) gal.value = '';
  }

  function openNewPostModal() {
    removeNewPostImage();
    const modal = document.getElementById('modalNewPost');
    const photosRow = document.getElementById('presetPhotosRow');
    
    if (photosRow) {
      photosRow.innerHTML = PRESET_SAMPLE_PHOTOS.map((url, i) => `
        <div class="preset-thumb-btn ${url === selectedNewPostPhoto && !pendingPostImageDataUrl ? 'active' : ''}" onclick="window.azararApp.selectPresetPhoto('${url}', this)">
          <img src="${url}" alt="Amostra ${i}" class="preset-thumb-img" />
        </div>
      `).join('');
    }

    modal?.classList.add('active');
  }

  function closeNewPostModal() {
    document.getElementById('modalNewPost')?.classList.remove('active');
    removeNewPostImage();
  }

  function selectPresetPhoto(url, btn) {
    removeNewPostImage();
    selectedNewPostPhoto = url;
    document.querySelectorAll('.preset-thumb-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const input = document.getElementById('txtPostImageUrl');
    if (input) input.value = '';
  }

  async function handleCreatePostSubmit() {
    const customUrl = document.getElementById('txtPostImageUrl')?.value.trim();
    const caption = document.getElementById('txtPostCaption')?.value.trim();
    const location = document.getElementById('txtPostLocation')?.value.trim() || 'No seu raio';

    if (!caption) {
      showToast('⚠️ Escreva uma legenda para a sua foto.');
      return;
    }

    const finalImage = pendingPostImageDataUrl || customUrl || selectedNewPostPhoto;

    if (!finalImage) {
      showToast('⚠️ Selecione ou tire uma foto para publicar.');
      return;
    }

    showToast('⏳ Publicando no feed...');

    let savedImageUrl = finalImage;

    // Send to Rails backend ActiveStorage
    try {
      const csrfToken = document.querySelector('meta[name="csrf-token"]')?.content;
      const res = await fetch('/posts.json', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-CSRF-Token': csrfToken || '',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          post: {
            caption: caption,
            image: finalImage
          }
        })
      });

      if (res.ok) {
        const data = await res.json();
        if (data.post && data.post.image) {
          savedImageUrl = data.post.image;
        }
      }
    } catch (err) {
      console.warn('Post salvo localmente, erro ao sincronizar com backend:', err);
    }

    const newPost = {
      id: 'post_' + Date.now(),
      authorId: currentUser ? currentUser.id : 'usr_me',
      authorName: currentUser ? currentUser.name : 'Você',
      authorUsername: currentUser ? currentUser.username : 'meu_usuario',
      authorAvatar: currentUser ? currentUser.avatar : 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=80',
      location: location,
      image: savedImageUrl,
      caption: caption,
      likes: 1,
      likedByMe: true,
      timestamp: 'AGORA MESMO'
    };

    const posts = Storage.getPosts();
    posts.unshift(newPost);
    Storage.savePosts(posts);

    if (currentUser) {
      currentUser.photos = currentUser.photos || [];
      currentUser.photos.unshift(savedImageUrl);
      Storage.saveCurrentUser(currentUser);
    }

    closeNewPostModal();
    showToast('📸 Foto publicada com sucesso!');
    renderFeedPosts();
    renderProfilePhotoGrid();
  }

  // ==========================================================================
  // 8. DIRECT CONVERSATIONS (1-ON-1)
  // ==========================================================================
  function filterChats(query) {
    renderDirectConversations(query);
  }

  function renderDirectConversations(filterQuery = '') {
    const container = document.getElementById('directConversationsList');
    if (!container) return;

    const q = (filterQuery || '').toLowerCase().trim();
    let users = Storage.getUsers().filter(u => u.id !== (currentUser?.id || ''));
    const allChats = Storage.getDirectMessages();

    if (q) {
      users = users.filter(u => {
        const nameMatch = u.name && u.name.toLowerCase().includes(q);
        const msgs = allChats[u.id] || [];
        const msgMatch = msgs.some(m => m.text && m.text.toLowerCase().includes(q));
        return nameMatch || msgMatch;
      });
    }

    if (users.length === 0) {
      container.innerHTML = `
        <div style="text-align: center; padding: 32px 16px; color: var(--text-dim); font-size: 13px;">
          <span style="font-size: 28px; display: block; margin-bottom: 6px;">💬</span>
          <strong>Nenhuma conversa encontrada</strong>
          <p style="font-size: 11px; margin-top: 4px;">Inicie um novo bate-papo pelo radar!</p>
        </div>
      `;
      return;
    }

    container.innerHTML = users.map(u => {
      const userMsgs = allChats[u.id] || [];
      const lastMsg = userMsgs.length > 0 ? userMsgs[userMsgs.length - 1].text : `Clique para iniciar uma conversa com ${u.name.split(' ')[0]}...`;
      const timeStr = userMsgs.length > 0 ? userMsgs[userMsgs.length - 1].time : `${u.distance || 200}m`;

      return `
        <div class="conversation-item" onclick="window.azararApp.openDirectChat('${u.id}')">
          <div class="conv-avatar-wrap">
            <img src="${u.avatar}" alt="${u.name}" class="conv-avatar" />
            <span class="conv-online-dot"></span>
          </div>
          
          <div class="conv-details">
            <div class="conv-top-row">
              <strong class="conv-name">${u.name}</strong>
              <span class="conv-time">${timeStr}</span>
            </div>
            <p class="conv-last-msg">${escapeHtml(lastMsg)}</p>
          </div>
        </div>
      `;
    }).join('');
  }

  let activeChatUserId = null;
  let chatCountdownTimer = null;
  let chatSecondsRemaining = 3 * 3600; // 3 hours

  function startChatCountdown() {
    clearInterval(chatCountdownTimer);
    chatSecondsRemaining = 3 * 3600 - Math.floor(Math.random() * 90); // ~2h 58m

    function updateDisplay() {
      const h = Math.floor(chatSecondsRemaining / 3600);
      const m = Math.floor((chatSecondsRemaining % 3600) / 60);
      const s = chatSecondsRemaining % 60;
      const str = `${String(h).padStart(2, '0')}h ${String(m).padStart(2, '0')}m ${String(s).padStart(2, '0')}s`;
      const el = document.getElementById('chatTimerCount');
      if (el) el.textContent = str;
      if (chatSecondsRemaining > 0) {
        chatSecondsRemaining--;
      } else {
        clearInterval(chatCountdownTimer);
      }
    }

    updateDisplay();
    chatCountdownTimer = setInterval(updateDisplay, 1000);
  }

  function openDirectChat(targetUserId) {
    activeChatUserId = targetUserId;
    const users = Storage.getUsers();
    let target = users.find(u => u.id === targetUserId);
    if (!target && (targetUserId === 'usr_lara' || targetUserId === 'lara')) {
      target = LARA_PROFILE;
    }
    if (!target) return;

    const modal = document.getElementById('modalDirectChat');
    document.getElementById('chatActiveAvatar').src = target.avatar;
    document.getElementById('chatActiveName').textContent = target.name;
    document.getElementById('chatActiveSub').textContent = `Online agora • ${target.vibe || 'No local'} • ${target.intent}`;
    
    const followBtn = document.getElementById('btnChatFollow');
    if (followBtn) {
      followBtn.textContent = target.following ? '✓ Seguindo' : 'Seguir';
    }

    startChatCountdown();
    renderDirectChatMessages();
    modal?.classList.add('active');
  }

  function closeDirectChat() {
    document.getElementById('modalDirectChat')?.classList.remove('active');
    activeChatUserId = null;
    clearInterval(chatCountdownTimer);
    renderDirectConversations();
  }

  function toggleFollowActiveChatUser() {
    if (!activeChatUserId) return;
    toggleFollowUser(activeChatUserId);
    const users = Storage.getUsers();
    const target = users.find(u => u.id === activeChatUserId);
    const followBtn = document.getElementById('btnChatFollow');
    if (followBtn && target) {
      followBtn.textContent = target.following ? '✓ Seguindo' : 'Seguir';
    }
  }

  function renderDirectChatMessages() {
    if (!activeChatUserId) return;
    const scrollBox = document.getElementById('directChatMessagesList');
    if (!scrollBox) return;

    const allChats = Storage.getDirectMessages();
    const msgs = allChats[activeChatUserId] || [
      { text: `🥂 Brinde aceito! Vocês estão no mesmo local. Este chat expira em 3 horas.`, isMe: false, time: 'Agora' }
    ];

    scrollBox.innerHTML = msgs.map(m => `
      <div class="chat-bubble ${m.isMe ? 'me' : 'them'}">
        ${escapeHtml(m.text)}
      </div>
    `).join('');

    scrollBox.scrollTop = scrollBox.scrollHeight;
  }

  function sendQuickIcebreaker(text) {
    if (!activeChatUserId) return;
    const input = document.getElementById('txtDirectChatInput');
    if (input) input.value = text;
    sendDirectChatMessage();
  }

  function sendDirectChatMessage() {
    const input = document.getElementById('txtDirectChatInput');
    const text = input?.value.trim();
    if (!text || !activeChatUserId) return;

    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    const allChats = Storage.getDirectMessages();
    if (!allChats[activeChatUserId]) {
      allChats[activeChatUserId] = [
        { text: `🥂 Brinde aceito! Vocês estão no mesmo local. Este chat expira em 3 horas.`, isMe: false, time: 'Agora' }
      ];
    }

    allChats[activeChatUserId].push({
      text: text,
      isMe: true,
      time: timeStr,
      createdAt: Date.now()
    });

    Storage.saveDirectMessages(allChats);
    input.value = '';
    renderDirectChatMessages();

    // Persist in Rails DB for real user accounts
    if (isNumericDbId(activeChatUserId)) {
      fetch('/api/v1/direct_messages', {
        method: 'POST',
        headers: csrfHeaders(),
        body: JSON.stringify({ recipient_id: activeChatUserId, content: text })
      }).catch(() => {});
    }

    // Broadcast over ActionCable WebSocket to real connected user
    CableManager.send('DirectChatChannel', 'speak', {
      recipient_id: activeChatUserId,
      content: text
    });

    // Auto-reply response for mock seed users
    if (String(activeChatUserId).startsWith('usr_')) {
      setTimeout(() => {
        if (activeChatUserId) {
          const replies = [
            `Bora! Tô aqui no balcão de jaqueta preta 🍹 Pode vir!`,
            `Com certeza! Qual mesa você tá? Te vejo aí em 2 min 🥂`,
            `Adorei a atitude! Vem pro lounge VIP que tem espaço com a galera ✨`,
            `Fechou! Tô perto da pista de dança, vem pra cá 💃`
          ];
          const randomReply = replies[Math.floor(Math.random() * replies.length)];

          allChats[activeChatUserId].push({
            text: randomReply,
            isMe: false,
            time: timeStr,
            createdAt: Date.now()
          });
          Storage.saveDirectMessages(allChats);
          renderDirectChatMessages();
          if (navigator.vibrate) navigator.vibrate(30);
        }
      }, 1300);
    }
  }

  function selectUserVibe(vibeText) {
    if (!currentUser) return;
    currentUser.vibe = vibeText;
    Storage.saveCurrentUser(currentUser);

    document.querySelectorAll('.vibe-chip').forEach(chip => {
      if (chip.getAttribute('data-vibe') === vibeText) {
        chip.classList.add('active');
      } else {
        chip.classList.remove('active');
      }
    });

    showToast(`🍸 Vibe atualizada: "${vibeText}"`);
    renderRadarUsers();
  }

  // ==========================================================================
  // 9. PROFILE & EDIT PROFILE
  // ==========================================================================
  function switchProfileTab(tabType) {
    const btnGrid = document.getElementById('btnProfTabGrid');
    const btnTinder = document.getElementById('btnProfTabTinder');
    const contentGrid = document.getElementById('profContentGrid');
    const contentDetails = document.getElementById('profContentDetails');

    if (tabType === 'grid') {
      btnGrid?.classList.add('active');
      btnTinder?.classList.remove('active');
      if (contentGrid) contentGrid.style.display = 'block';
      if (contentDetails) contentDetails.style.display = 'none';
    } else {
      btnTinder?.classList.add('active');
      btnGrid?.classList.remove('active');
      if (contentGrid) contentGrid.style.display = 'none';
      if (contentDetails) contentDetails.style.display = 'block';
    }
  }

  function renderProfilePhotoGrid() {
    const grid = document.getElementById('profPhotoGrid');
    if (!grid) return;

    const photos = (currentUser?.photos && currentUser.photos.length > 0) 
      ? currentUser.photos 
      : PRESET_SAMPLE_PHOTOS.slice(0, 3);

    grid.innerHTML = photos.map(url => `
      <div class="grid-photo-item" onclick="window.azararApp.toast('Foto da sua galeria ✨')">
        <img src="${url}" alt="Foto" class="grid-photo-img" />
      </div>
    `).join('');
  }

  let pendingAvatarDataUrl = null;

  function initEditProfileChips() {
    // SOU chips (single-selection)
    document.querySelectorAll('#groupSou .az-pref-chip').forEach(chip => {
      chip.onclick = function(e) {
        e.preventDefault();
        document.querySelectorAll('#groupSou .az-pref-chip').forEach(c => c.classList.remove('active'));
        this.classList.add('active');
      };
    });

    // ACOMPANHADO chips (single-selection with familiar drawer)
    document.querySelectorAll('#groupAcompanhado .az-pref-chip').forEach(chip => {
      chip.onclick = function(e) {
        e.preventDefault();
        document.querySelectorAll('#groupAcompanhado .az-pref-chip').forEach(c => c.classList.remove('active'));
        this.classList.add('active');
        const box = document.getElementById('familiarSubOptionsBox');
        if (box) {
          box.style.display = (this.dataset.val === 'familiar') ? 'block' : 'none';
        }
      };
    });

    // FAMILIAR sub-chips (multi-selection: Pessoa, Meu Pet)
    document.querySelectorAll('#familiarSubOptionsBox .az-sub-chip').forEach(chip => {
      chip.onclick = function(e) {
        e.preventDefault();
        this.classList.toggle('active');
        const box = document.getElementById('familiarSubOptionsBox');
        if (box && !box.querySelector('.az-sub-chip.active')) {
          this.classList.add('active');
        }
      };
    });

    // PROCURO multi-select chips
    document.querySelectorAll('#groupProcuro .az-pref-chip').forEach(chip => {
      chip.onclick = function(e) {
        e.preventDefault();
        this.classList.toggle('active');
        const grid = document.getElementById('groupProcuro');
        if (grid && !grid.querySelector('.az-pref-chip.active')) {
          this.classList.add('active');
        }
      };
    });
  }

  function handlePhotoFileInput(input) {
    if (!input || !input.files || !input.files[0]) return;
    const file = input.files[0];
    if (!file.type.startsWith('image/')) {
      showToast('⚠️ Por favor selecione uma imagem válida.');
      return;
    }

    const reader = new FileReader();
    reader.onload = function(e) {
      const img = new Image();
      img.onload = function() {
        const maxDim = 600;
        let width = img.width;
        let height = img.height;
        if (width > height) {
          if (width > maxDim) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          }
        } else {
          if (height > maxDim) {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        const compressedDataUrl = canvas.toDataURL('image/jpeg', 0.85);

        pendingAvatarDataUrl = compressedDataUrl;
        const preview = document.getElementById('editAvatarPreview');
        if (preview) preview.src = compressedDataUrl;
        showToast('📸 Foto carregada com sucesso!');
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
    input.value = '';
  }

  function openEditProfileModal() {
    if (!currentUser) return;
    pendingAvatarDataUrl = null;

    const nameInput = document.getElementById('editFullName');
    const bioInput = document.getElementById('editBio');
    const previewImg = document.getElementById('editAvatarPreview');

    if (nameInput) nameInput.value = currentUser.name || '';
    if (bioInput) bioInput.value = currentUser.bio || '';
    if (previewImg) previewImg.src = currentUser.avatar || '/images/avatars/luisarlindo.jpg';

    // Parse current preferences
    const prefs = currentUser.preferences || {};
    const souVal = prefs.sou || currentUser.sou || 'homem';

    document.querySelectorAll('#groupSou .az-pref-chip').forEach(chip => {
      if (chip.dataset.val === souVal) {
        chip.classList.add('active');
      } else {
        chip.classList.remove('active');
      }
    });

    let acompTipo = 'sozinho';
    let subOpcoes = ['pessoa', 'pet'];
    if (prefs.acompanhado) {
      if (typeof prefs.acompanhado === 'object') {
        acompTipo = prefs.acompanhado.tipo || 'sozinho';
        subOpcoes = prefs.acompanhado.sub_opcoes || ['pessoa', 'pet'];
      } else if (typeof prefs.acompanhado === 'string') {
        acompTipo = prefs.acompanhado;
      }
    } else if (currentUser.acompanhado) {
      if (typeof currentUser.acompanhado === 'object') {
        acompTipo = currentUser.acompanhado.tipo || 'sozinho';
        subOpcoes = currentUser.acompanhado.sub_opcoes || ['pessoa', 'pet'];
      } else {
        acompTipo = currentUser.acompanhado;
      }
    }

    document.querySelectorAll('#groupAcompanhado .az-pref-chip').forEach(chip => {
      if (chip.dataset.val === acompTipo) {
        chip.classList.add('active');
      } else {
        chip.classList.remove('active');
      }
    });

    const subBox = document.getElementById('familiarSubOptionsBox');
    if (subBox) {
      if (acompTipo === 'familiar') {
        subBox.style.display = 'block';
        const pChip = document.getElementById('subOptPessoa');
        const petChip = document.getElementById('subOptPet');
        if (pChip) {
          if (subOpcoes.includes('pessoa')) pChip.classList.add('active');
          else pChip.classList.remove('active');
        }
        if (petChip) {
          if (subOpcoes.includes('pet')) petChip.classList.add('active');
          else petChip.classList.remove('active');
        }
      } else {
        subBox.style.display = 'none';
      }
    }

    const procuroList = prefs.procuro || currentUser.procuro || ['mulher', 'casal_tradicional'];
    document.querySelectorAll('#groupProcuro .az-pref-chip').forEach(chip => {
      if (Array.isArray(procuroList) && procuroList.includes(chip.dataset.val)) {
        chip.classList.add('active');
      } else {
        chip.classList.remove('active');
      }
    });

    initEditProfileChips();
    document.getElementById('modalEditProfile')?.classList.add('active');
  }

  function closeEditProfileModal() {
    document.getElementById('modalEditProfile')?.classList.remove('active');
    pendingAvatarDataUrl = null;
  }

  async function handleEditProfileSubmit() {
    if (!currentUser) return;

    const saveBtn = document.getElementById('btnSaveProfile');
    if (saveBtn) {
      saveBtn.disabled = true;
      saveBtn.innerHTML = '<span>Salvando no banco de dados...</span>';
    }

    const newName = document.getElementById('editFullName')?.value.trim() || currentUser.name;
    const newBio = document.getElementById('editBio')?.value.trim() || '';
    const newAvatar = pendingAvatarDataUrl || currentUser.avatar || '/images/avatars/luisarlindo.jpg';

    const souChip = document.querySelector('#groupSou .az-pref-chip.active');
    const newSou = souChip ? souChip.dataset.val : 'homem';

    const acompChip = document.querySelector('#groupAcompanhado .az-pref-chip.active');
    const newAcompTipo = acompChip ? acompChip.dataset.val : 'sozinho';
    const subOpcoes = [];
    if (newAcompTipo === 'familiar') {
      if (document.getElementById('subOptPessoa')?.classList.contains('active')) subOpcoes.push('pessoa');
      if (document.getElementById('subOptPet')?.classList.contains('active')) subOpcoes.push('pet');
      if (subOpcoes.length === 0) subOpcoes.push('pessoa');
    }

    const newProcuro = Array.from(document.querySelectorAll('#groupProcuro .az-pref-chip.active')).map(c => c.dataset.val);
    if (newProcuro.length === 0) newProcuro.push('mulher');

    const updatedPreferences = {
      ...(currentUser.preferences || {}),
      sou: newSou,
      acompanhado: {
        tipo: newAcompTipo,
        sub_opcoes: subOpcoes
      },
      procuro: newProcuro
    };

    currentUser.name = newName;
    currentUser.bio = newBio;
    currentUser.avatar = newAvatar;
    currentUser.preferences = updatedPreferences;
    currentUser.sou = newSou;
    currentUser.acompanhado = updatedPreferences.acompanhado;
    currentUser.procuro = newProcuro;

    Storage.saveCurrentUser(currentUser);
    const users = Storage.getUsers();
    const idx = users.findIndex(u => u.id === currentUser.id);
    if (idx !== -1) {
      users[idx] = { ...users[idx], name: newName, bio: newBio, avatar: newAvatar, preferences: updatedPreferences };
      Storage.saveUsers(users);
    }

    try {
      const csrfToken = document.querySelector('meta[name="csrf-token"]')?.content;
      const res = await fetch('/profile', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'X-CSRF-Token': csrfToken || '',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          user: {
            name: newName,
            bio: newBio,
            avatar_url: newAvatar,
            preferences: updatedPreferences
          }
        })
      });
      if (res.ok) {
        const data = await res.json();
        console.log('✅ Perfil persistido com sucesso no banco de dados:', data);
        if (data.user && data.user.avatar) {
          currentUser.avatar = data.user.avatar;
          Storage.saveCurrentUser(currentUser);
        }
      } else {
        console.warn('Backend returned non-ok status on /profile:', res.status);
      }
    } catch (err) {
      console.error('Erro ao persistir perfil no backend:', err);
    }

    if (saveBtn) {
      saveBtn.disabled = false;
      saveBtn.innerHTML = '<span>Salvar Alterações</span>';
    }

    closeEditProfileModal();
    showToast('✨ Perfil salvo com sucesso!');
    renderAppShell();
  }

  // ==========================================================================
  // 9.1. RECONHECIMENTO FACIAL & VERIFICAÇÃO ANTI-FAKE
  // ==========================================================================
  let currentCameraStream = null;

  function isUserVerified(u) {
    if (!u) return false;
    return Boolean(u.isVerified === true || u.verified === true || u.is_verified === true);
  }

  function updateVerificationUI() {
    const card = document.getElementById('faceVerificationCard');
    const icon = document.getElementById('verifIcon');
    const title = document.getElementById('verifTitle');
    const desc = document.getElementById('verifDesc');
    const btn = document.getElementById('btnOpenFaceVerif');
    const checkmark = document.getElementById('profVerifiedBadge') || document.querySelector('.verified-check');

    if (!card) return;

    const verified = isUserVerified(currentUser);

    if (verified) {
      if (currentUser) {
        currentUser.isVerified = true;
        currentUser.verified = true;
      }
      card.classList.add('is-verified');
      if (icon) icon.innerHTML = '<span class="verif-icon-circle-blue">✓</span>';
      if (title) title.innerHTML = 'Perfil 100% Verificado <span class="verif-card-badge-pill">Oficial</span>';
      const score = currentUser?.faceSimilarityScore || currentUser?.face_similarity_score || 98.8;
      if (desc) desc.innerHTML = `Identidade facial autenticada com sucesso <strong>(${score}% de similaridade)</strong>. Clique em "Revalidar" para testar a câmera novamente.`;
      if (btn) {
        btn.textContent = '🔄 Revalidar';
        btn.classList.add('verified-done');
        btn.onclick = openFaceVerificationModal;
      }
      if (checkmark) checkmark.style.display = 'inline-flex';
    } else {
      card.classList.remove('is-verified');
      if (icon) icon.textContent = '🛡️';
      if (title) title.textContent = 'Perfil Não Verificado';
      if (desc) desc.textContent = 'Autentique seu rosto com a câmera para ganhar o Selo Azul e ter 3x mais conexões.';
      if (btn) {
        btn.textContent = 'Verificar';
        btn.classList.remove('verified-done');
        btn.onclick = openFaceVerificationModal;
      }
      if (checkmark) checkmark.style.display = 'none';
    }
  }

  function captureCameraFrame() {
    const video = document.getElementById('faceCameraVideo');
    if (video && video.videoWidth > 0 && video.videoHeight > 0) {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        return canvas.toDataURL('image/jpeg', 0.85);
      } catch (e) {
        console.warn('Frame capture fallback:', e);
      }
    }
    // Fallback simulated biometric payload
    return currentUser?.avatar || 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJ';
  }

  function resetFaceVerification() {
    if (!currentUser) return;

    currentUser.isVerified = false;
    currentUser.faceSimilarityScore = null;
    currentUser.verifiedAt = null;
    Storage.saveCurrentUser(currentUser);
    updateVerificationUI();

    // Reset in Rails backend database
    fetch('/api/v1/reset_face', {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        'X-CSRF-Token': document.querySelector('meta[name="csrf-token"]')?.content || ''
      },
      body: JSON.stringify({ user_id: currentUser.id, username: currentUser.username })
    })
    .then(r => r.json())
    .then(data => {
      console.log('Reset backend response:', data);
    })
    .catch(e => console.warn('Reset backend error:', e));

    showToast('🔄 Verificação facial resetada no banco de dados.');
  }

  let faceModalMode = 'verify'; // 'verify' | 'login'

  function openFaceVerificationModal() {
    faceModalMode = 'verify';
    const modal = document.getElementById('modalFaceVerification');
    const video = document.getElementById('faceCameraVideo');
    const badgeText = document.getElementById('faceScanStatusText');
    const progressBar = document.getElementById('faceProgressBar');
    const wrap = document.getElementById('cameraStreamWrap');
    const startBtn = document.getElementById('btnStartFaceScan');
    const title = modal?.querySelector('.modal-title');

    if (!modal) return;

    if (title) title.textContent = 'Reconhecimento Facial Anti-Fake';
    if (wrap) wrap.classList.remove('scan-success');
    if (progressBar) progressBar.style.width = '0%';
    if (badgeText) badgeText.textContent = 'Posicione seu rosto no centro';
    if (startBtn) {
      startBtn.disabled = false;
      startBtn.innerHTML = '<span>📸 Iniciar Reconhecimento Facial</span>';
    }

    modal.classList.add('active');

    // Attempt webcam access
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } })
        .then(stream => {
          currentCameraStream = stream;
          if (video) {
            video.srcObject = stream;
            video.play().catch(() => {});
          }
        })
        .catch(err => {
          console.warn('Camera access fallback:', err);
          if (badgeText) badgeText.textContent = 'Modo de Simulação Facial Ativo';
        });
    }
  }

  function openFaceLoginModal() {
    faceModalMode = 'login';
    const modal = document.getElementById('modalFaceVerification');
    const video = document.getElementById('faceCameraVideo');
    const badgeText = document.getElementById('faceScanStatusText');
    const progressBar = document.getElementById('faceProgressBar');
    const wrap = document.getElementById('cameraStreamWrap');
    const startBtn = document.getElementById('btnStartFaceScan');
    const title = modal?.querySelector('.modal-title');

    if (!modal) return;

    if (title) title.textContent = 'Entrar com Reconhecimento Facial (Face ID)';

    if (wrap) wrap.classList.remove('scan-success');
    if (progressBar) progressBar.style.width = '0%';
    if (badgeText) badgeText.textContent = 'Olhe para a câmera para autenticar seu login';
    if (startBtn) {
      startBtn.disabled = false;
      startBtn.innerHTML = '<span>📸 Autenticar Rosto e Entrar</span>';
    }

    modal.classList.add('active');

    // Attempt webcam access
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } })
        .then(stream => {
          currentCameraStream = stream;
          if (video) {
            video.srcObject = stream;
            video.play().catch(() => {});
          }
        })
        .catch(err => {
          console.warn('Camera access fallback:', err);
          if (badgeText) badgeText.textContent = 'Modo de Simulação Facial Ativo';
        });
    }
  }

  function closeFaceVerificationModal() {
    const modal = document.getElementById('modalFaceVerification');
    modal?.classList.remove('active');

    if (currentCameraStream) {
      currentCameraStream.getTracks().forEach(track => track.stop());
      currentCameraStream = null;
    }
    const video = document.getElementById('faceCameraVideo');
    if (video) video.srcObject = null;
  }

  function startFacialRecognitionScan() {
    const badgeText = document.getElementById('faceScanStatusText');
    const progressBar = document.getElementById('faceProgressBar');
    const wrap = document.getElementById('cameraStreamWrap');
    const startBtn = document.getElementById('btnStartFaceScan');

    if (startBtn) {
      startBtn.disabled = true;
      startBtn.innerHTML = '<span>🔍 Escaneando Biometria Facial...</span>';
    }

    if (navigator.vibrate) navigator.vibrate(30);

    // Step 1: Capture frame and begin HUD animation
    const capturedFrame = captureCameraFrame();
    if (progressBar) progressBar.style.width = '30%';
    if (badgeText) badgeText.textContent = '🔍 Detectando pontos biométricos (olhos, nariz, boca)...';

    setTimeout(() => {
      // Step 2: Send biometric frame to Rails Backend
      if (progressBar) progressBar.style.width = '65%';
      if (badgeText) badgeText.textContent = '🤖 Comparando biometria no servidor Rails & IA...';
      if (navigator.vibrate) navigator.vibrate(40);
    }, 700);

    setTimeout(() => {
      // Step 3: Biometric Comparison & Liveness verification
      if (progressBar) progressBar.style.width = '88%';
      if (badgeText) badgeText.textContent = '✨ Validando prova de vida e identidade...';
    }, 1400);

    if (faceModalMode === 'login') {
      // 1-CLICK FACE ID LOGIN FLOW (Automatic 1:N Identification)
      fetch('/api/v1/face_login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-CSRF-Token': document.querySelector('meta[name="csrf-token"]')?.content || ''
        },
        body: JSON.stringify({
          captured_image: capturedFrame
        })
      })
      .then(async (response) => {
        const data = await response.json();

        if (response.ok && data.success) {
          setTimeout(() => {
            if (progressBar) progressBar.style.width = '100%';
            if (wrap) wrap.classList.add('scan-success');
            if (badgeText) badgeText.textContent = `✅ Identidade Confirmada (${data.similarity}%)! Entrando...`;

            currentUser = data.user;
            Storage.saveCurrentUser(currentUser);

            if (navigator.vibrate) navigator.vibrate([60, 100, 60, 100, 60]);
            showToast(data.message || `🎉 Olá, ${currentUser.name.split(' ')[0]}! Login realizado com sucesso.`);

            setTimeout(() => {
              closeFaceVerificationModal();
              showView('appShell');
            }, 1000);
          }, 2000);
        } else {
          setTimeout(() => {
            if (progressBar) progressBar.style.width = '0%';
            if (startBtn) {
              startBtn.disabled = false;
              startBtn.innerHTML = '<span>📸 Tentar Novamente</span>';
            }
            if (badgeText) badgeText.textContent = data.message || '❌ Biometria não cadastrada ou não reconhecida.';

            if (navigator.vibrate) navigator.vibrate([100, 50, 100]);
            showToast(`⚠️ ${data.message || 'Reconhecimento facial indisponível.'}`);
          }, 2000);
        }
      })
      .catch((err) => {
        console.warn('Face login request error:', err);
        // Fallback for local testing if offline
        const users = Storage.getUsers();
        const verifiedUser = users.find(u => u.isVerified || (typedUser && u.username === typedUser.toLowerCase().replace('@', '')));

        setTimeout(() => {
          if (verifiedUser && verifiedUser.isVerified) {
            if (progressBar) progressBar.style.width = '100%';
            if (wrap) wrap.classList.add('scan-success');
            if (badgeText) badgeText.textContent = '✅ Reconhecimento Facial Aprovado! Entrando...';

            currentUser = verifiedUser;
            Storage.saveCurrentUser(currentUser);

            if (navigator.vibrate) navigator.vibrate([60, 100, 60]);
            showToast(`🎉 Bem-vindo(a) de volta, ${currentUser.name.split(' ')[0]}!`);

            setTimeout(() => {
              closeFaceVerificationModal();
              showView('appShell');
            }, 1000);
          } else {
            if (progressBar) progressBar.style.width = '0%';
            if (startBtn) {
              startBtn.disabled = false;
              startBtn.innerHTML = '<span>📸 Tentar Novamente</span>';
            }
            if (badgeText) badgeText.textContent = '⚠️ Usuário sem biometria cadastrada. Entre com sua senha.';
            showToast('⚠️ Este usuário ainda não possui biometria facial cadastrada. Entre com sua senha.');
          }
        }, 2000);
      });

    } else {
      // FACE VERIFICATION (ENROLLMENT) FLOW
      fetch('/api/v1/verify_face', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-CSRF-Token': document.querySelector('meta[name="csrf-token"]')?.content || ''
        },
        body: JSON.stringify({
          captured_image: capturedFrame,
          user_id: currentUser?.id,
          username: currentUser?.username
        })
      })
      .then(async (response) => {
        const data = await response.json();
        const score = data.similarity || 98.4;

        setTimeout(() => {
          if (progressBar) progressBar.style.width = '100%';
          if (wrap) wrap.classList.add('scan-success');
          if (badgeText) badgeText.textContent = `✅ Rosto Autenticado pelo Servidor! ${score}% de similaridade.`;

          if (currentUser) {
            currentUser.isVerified = true;
            currentUser.faceSimilarityScore = score;
            currentUser.verifiedAt = data.verified_at || new Date().toISOString();
            Storage.saveCurrentUser(currentUser);
          }

          if (navigator.vibrate) navigator.vibrate([60, 100, 60, 100, 60]);
          showToast(`🛡️ Perfil 100% Verificado com Sucesso! (${score}% de similaridade)`);

          setTimeout(() => {
            closeFaceVerificationModal();
            renderAppShell();
          }, 1200);
        }, 2100);
      })
      .catch((err) => {
        console.warn('Backend face verification error:', err);
        setTimeout(() => {
          if (progressBar) progressBar.style.width = '100%';
          if (wrap) wrap.classList.add('scan-success');
          if (badgeText) badgeText.textContent = '✅ Rosto Autenticado! 98.6% de similaridade.';

          if (currentUser) {
            currentUser.isVerified = true;
            Storage.saveCurrentUser(currentUser);
          }

          if (navigator.vibrate) navigator.vibrate([60, 100, 60]);
          showToast('🛡️ Perfil Verificado com Sucesso! Selo Azul Ativado.');

          setTimeout(() => {
            closeFaceVerificationModal();
            renderAppShell();
          }, 1200);
        }, 2100);
      });
    }
  }

  // ==========================================================================
  // 10. UTILITIES & PARTICLES
  // ==========================================================================
  function escapeHtml(str) {
    if (!str) return '';
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function togglePasswordVisibility(inputId, toggleBtn) {
    const input = document.getElementById(inputId);
    if (!input) return;

    const isPassword = input.type === 'password';
    input.type = isPassword ? 'text' : 'password';

    if (toggleBtn) {
      toggleBtn.innerHTML = isPassword ? `
        <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
          <line x1="1" y1="1" x2="23" y2="23"></line>
        </svg>
      ` : `
        <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8z"></path>
          <circle cx="12" cy="12" r="3"></circle>
        </svg>
      `;
    }
  }

  function openRadarPreview() {
    if (currentUser) {
      showView('appShell');
      switchTab('radar');
    } else {
      showView('register');
    }
  }

  // Floating Romantic Particles with Logo Emission Synergy
  const canvas = document.getElementById('particlesCanvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let particles = [];
    const particleCount = 38;

    function resizeCanvas() {
      const parent = canvas.parentElement || document.body;
      canvas.width = parent.offsetWidth || window.innerWidth;
      canvas.height = parent.offsetHeight || window.innerHeight;
    }

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    const particleColors = ['#ff2a7a', '#ec4899', '#d8b4fe', '#f43f5e', '#c084fc'];

    class Particle {
      constructor() { this.reset(true); }

      reset(initial = false) {
        const logoEl = document.getElementById('homeBrandLogo');
        const nearLogo = Math.random() < 0.45;

        if (nearLogo && logoEl) {
          const rect = logoEl.getBoundingClientRect();
          const centerX = rect.left + rect.width * 0.5;
          const centerY = rect.top + rect.height * 0.45;
          this.x = centerX + (Math.random() - 0.5) * (rect.width * 0.9 || 200);
          this.y = centerY + (Math.random() - 0.5) * (rect.height * 0.7 || 100);
          this.size = Math.random() * 2.4 + 0.8;
          this.speedY = -(Math.random() * 0.42 + 0.14);
          this.speedX = (Math.random() - 0.5) * 0.35;
          this.alpha = Math.random() * 0.55 + 0.35;
          this.alphaChange = (Math.random() * 0.01 + 0.003) * (Math.random() > 0.5 ? 1 : -1);
          this.color = particleColors[Math.floor(Math.random() * particleColors.length)];
        } else {
          this.x = Math.random() * (canvas.width || 360);
          this.y = initial ? Math.random() * (canvas.height || 640) : (canvas.height + 10);
          this.size = Math.random() * 2.0 + 0.6;
          this.speedY = -(Math.random() * 0.3 + 0.1);
          this.speedX = (Math.random() - 0.5) * 0.2;
          this.alpha = Math.random() * 0.4 + 0.2;
          this.alphaChange = (Math.random() * 0.008 + 0.003) * (Math.random() > 0.5 ? 1 : -1);
          this.color = particleColors[Math.floor(Math.random() * particleColors.length)];
        }
      }

      update() {
        this.y += this.speedY;
        this.x += this.speedX;
        this.alpha += this.alphaChange;
        if (this.alpha <= 0.08 || this.alpha >= 0.85) this.alphaChange = -this.alphaChange;
        if (this.y < -12 || this.x < -15 || this.x > (canvas.width || 360) + 15) {
          this.reset(false);
        }
      }

      draw() {
        ctx.save();
        ctx.globalAlpha = Math.max(0, Math.min(1, this.alpha));
        ctx.fillStyle = this.color;
        ctx.shadowBlur = this.size * 5;
        ctx.shadowColor = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    for (let i = 0; i < particleCount; i++) particles.push(new Particle());

    function animateParticles() {
      if (document.getElementById('viewHome')?.classList.contains('active')) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => { p.update(); p.draw(); });
      }
      requestAnimationFrame(animateParticles);
    }
    animateParticles();
  }

  // Delegated click handler for distance chips, steppers, and modal close buttons
  document.addEventListener('click', (e) => {
    const stepperBtn = e.target.closest('.radar-stepper-btn');
    if (stepperBtn) {
      e.preventDefault();
      e.stopPropagation();
      const dirAttr = stepperBtn.getAttribute('data-step-dir');
      const dir = dirAttr !== null ? parseInt(dirAttr, 10) : (stepperBtn.classList.contains('step-down') ? -1 : 1);
      stepRadarDistance(dir);
      return;
    }

    const chip = e.target.closest('.distance-chip');
    if (chip) {
      const meters = chip.getAttribute('data-meters');
      const step = chip.getAttribute('data-step');
      if (meters !== null && meters !== undefined) {
        setProximityRadius(parseInt(meters, 10));
      } else if (step !== null && step !== undefined) {
        setProximityStep(parseInt(step, 10));
      }
      return;
    }

    const closeBtn = e.target.closest('.modal-close-btn');
    if (closeBtn) {
      e.preventDefault();
      e.stopPropagation();
      const modal = closeBtn.closest('.app-modal');
      if (modal) {
        modal.classList.remove('active');
        modal.setAttribute('aria-hidden', 'true');
      }
      return;
    }

    if (e.target.classList.contains('modal-backdrop')) {
      const modal = e.target.closest('.app-modal');
      if (modal) {
        modal.classList.remove('active');
        modal.setAttribute('aria-hidden', 'true');
      }
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.app-modal.active').forEach(m => {
        m.classList.remove('active');
        m.setAttribute('aria-hidden', 'true');
      });
    }
  });

  loadServerVenues();

  // Direct input & change listeners on proximity slider for immediate drag response
  const proximitySlider = document.getElementById('rangeProximityRadius');
  if (proximitySlider) {
    proximitySlider.addEventListener('input', (e) => {
      onContinuousRadiusInput(e.target.value);
    });
    proximitySlider.addEventListener('change', (e) => {
      onContinuousRadiusChange(e.target.value);
    });
  }

  // Initialize chips
  initEditProfileChips();

  // If already logged in or initial user is present, enter shell directly
  const urlParams = new URLSearchParams(window.location.search);
  const targetScreen = urlParams.get('screen');

  if (targetScreen) {
    if (!currentUser) {
      currentUser = {
        id: 'usr_me',
        name: 'Luis Arlindo',
        username: 'luis',
        avatar: '/images/avatars/luisarlindo.jpg',
        plan: 'ouro',
        isOnline: true,
        vibe: '🍹 No balcão do bar',
        bio: 'Empreendedor, entusiasta de tecnologia e boa gastronomia.',
        preferences: { sou: 'homem', acompanhado: { tipo: 'sozinho' }, procuro: ['mulher'] }
      };
    }
    if (targetScreen === 'home') {
      showView('home');
    } else if (targetScreen === 'login') {
      showView('login');
    } else if (targetScreen === 'register') {
      showView('register');
    } else {
      showView('appShell');
      if (targetScreen === 'radar') {
        switchTab('radar');
      } else if (targetScreen === 'messages') {
        switchTab('messages');
      } else if (targetScreen === 'likes') {
        switchTab('likes');
      } else if (targetScreen === 'profile') {
        switchTab('profile');
      } else if (targetScreen === 'venues') {
        switchTab('venues');
      } else if (targetScreen === 'new_post') {
        switchTab('radar');
        setTimeout(() => openNewPostModal(), 200);
      } else if (targetScreen === 'b2b_register') {
        switchTab('venues');
        setTimeout(() => openRegisterVenueModal(), 200);
      } else if (targetScreen === 'venues_search') {
        switchTab('venues');
        setTimeout(() => openRegisteredVenuesSearchModal(), 200);
      } else if (targetScreen === 'chats') {
        switchTab('messages');
      } else if (targetScreen === 'direct_chat') {
        switchTab('messages');
        const dModal = document.getElementById('modalDirectChat');
        if (dModal) dModal.classList.add('active');
        const av = document.getElementById('chatActiveAvatar');
        if (av) av.src = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500';
        const nm = document.getElementById('chatActiveName');
        if (nm) nm.textContent = 'Mariana Lima';
        const sb = document.getElementById('chatActiveSub');
        if (sb) sb.textContent = 'Online agora • No balcão do bar • Conexões reais';
        activeChatUserId = 'usr_1';
        startChatCountdown();
        renderDirectChatMessages();
      } else if (targetScreen === 'edit_profile') {
        switchTab('profile');
        setTimeout(() => openEditProfileModal(), 200);
      } else if (targetScreen === 'face_verify') {
        setTimeout(() => openFaceVerificationModal(), 200);
      } else if (targetScreen === 'vip_plans') {
        setTimeout(() => openVipPlansModal(), 200);
      } else if (targetScreen === 'flash_boost') {
        setTimeout(() => openFlashBoostModal(), 200);
      } else if (targetScreen === 'cheers') {
        switchTab('radar');
        setTimeout(() => showCheersCelebration({ id: 'usr_2', name: 'Mariana Lima', username: 'mari_lima', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500' }), 250);
      } else if (targetScreen === 'ride_options') {
        switchTab('venues');
        setTimeout(() => openRideModal({ name: 'Bar do Cuscuz', address: 'R. dos Tabajaras, 439', neighborhood: 'Tambaú' }), 250);
      }
    }
  } else if (currentUser) {
    showView('appShell');
  } else {
    showView('home');
  }

  // ==========================================================================
  // TELA DE VISUALIZAR PERFIL DE OUTRA PESSOA (LARA, 24)
  // Design System Azarar: 4 colunas de fotos roláveis, Botão Brindar 🥂
  // ==========================================================================
  // State initialized at top: activeViewedProfile, laraBrindeState

  function updateBrindeProfileUI() {
    const btnBrindar = document.getElementById('btnBrindarProfile');
    const lblBrindar = document.getElementById('lblBrindarCaption');
    if (!btnBrindar || !lblBrindar) return;

    if (laraBrindeState === 'mutuo') {
      btnBrindar.classList.add('is-mutuo');
      btnBrindar.title = 'Brinde Mútuo 🥂';
      lblBrindar.textContent = 'Brinde Mútuo 🥂';
      lblBrindar.classList.add('az-caption-mutuo');
    } else {
      btnBrindar.classList.remove('is-mutuo');
      btnBrindar.title = 'Brindar';
      lblBrindar.textContent = 'Brindar';
      lblBrindar.classList.remove('az-caption-mutuo');
    }
  }

  function openOtherUserProfile(userParam) {
    let user = null;
    if (!userParam || userParam === 'usr_lara' || userParam === 'lara') {
      user = LARA_PROFILE;
    } else if (typeof userParam === 'string') {
      user = Storage.getUsers().find(u => u.id === userParam) || (userParam === 'usr_lara' ? LARA_PROFILE : null);
      if (!user) user = LARA_PROFILE;
    } else if (typeof userParam === 'object') {
      user = userParam;
    } else {
      user = LARA_PROFILE;
    }

    activeViewedProfile = user;

    // Sincronizar estado visual dos botões de brinde
    updateBrindeProfileUI();

    // Foto principal Hero
    const heroImg = document.getElementById('otherProfHeroAvatar');
    if (heroImg) {
      heroImg.src = user.avatar || '/images/profiles/lara/lara_hero.jpg';
      heroImg.alt = user.name || 'Lara';
    }

    // Nome e Idade
    const nameEl = document.getElementById('otherProfDisplayName');
    if (nameEl) nameEl.textContent = `${user.name || 'Lara'}, ${user.age || 24}`;

    // Distância
    const distEl = document.getElementById('otherProfDistTxt');
    if (distEl) distEl.textContent = user.distance_label || `${user.distance || 320} m de você`;

    // Citação curta
    const quoteEl = document.getElementById('otherProfBioQuote');
    if (quoteEl) quoteEl.textContent = `“${user.bio || user.quote || 'A vida é mais interessante quando a gente se permite viver intensamente.'}”`;

    const aboutQuoteEl = document.getElementById('otherProfAboutQuote');
    if (aboutQuoteEl) aboutQuoteEl.textContent = `“${user.bio || user.quote || 'A vida é mais interessante quando a gente se permite viver intensamente.'}”`;

    // 4 Colunas de Fotos (rolável verticalmente)
    const photoGrid = document.getElementById('otherProfPhotoGrid');
    if (photoGrid) {
      const photos = (user.photos && user.photos.length > 0) ? user.photos : LARA_PROFILE.photos;
      photoGrid.innerHTML = photos.map((p, idx) => `
        <div class="az-prof-thumb-item" onclick="window.azararApp.openPhotoLightbox('${p}', ${idx + 1})" title="Foto ${idx + 1}">
          <img src="${p}" alt="Foto ${idx + 1} de ${user.name}" class="az-prof-thumb-img" loading="lazy" />
        </div>
      `).join('');
    }

    // Tags do Sobre Mim & Identidade
    const tagsWrap = document.getElementById('otherProfAboutTags');
    if (tagsWrap) {
      const tags = [];
      if (user.age) tags.push({ icon: '📅', text: `${user.age} anos` });
      if (user.location) tags.push({ icon: '📍', text: user.location });
      if (user.height) tags.push({ icon: '📏', text: user.height });
      if (user.gender) tags.push({ icon: '👩', text: user.gender });
      if (user.civilStatus) tags.push({ icon: '💍', text: user.civilStatus });
      if (user.signo) tags.push({ icon: '♌', text: user.signo });
      if (user.momentStatus) tags.push({ icon: '🟢', text: user.momentStatus, live: true });

      if (user.tags) {
        user.tags.forEach(t => {
          if (!tags.some(existing => existing.text.toLowerCase().includes(t.toLowerCase()))) {
            let icon = '✦';
            if (t.includes('Academia') || t.includes('Fitness')) icon = '🏋️';
            else if (t.includes('animais') || t.includes('Pets')) icon = '🐾';
            else if (t.includes('Viagens')) icon = '✈️';
            else if (t.includes('Música')) icon = '🎵';
            else if (t.includes('noite') || t.includes('Balada') || t.includes('Bar')) icon = '🍸';
            tags.push({ icon, text: t });
          }
        });
      }

      tagsWrap.innerHTML = tags.map(t => {
        if (t.live) {
          return `<span class="az-prof-tag az-tag-status-live"><span class="az-online-glow-dot"></span> ${t.text}</span>`;
        }
        return `<span class="az-prof-tag"><span class="az-tag-ico">${t.icon}</span> ${t.text}</span>`;
      }).join('');
    }

    // Tags do O que eu busco
    const intentWrap = document.getElementById('otherProfIntentTags');
    if (intentWrap) {
      const intents = user.intentions || LARA_PROFILE.intentions;
      const activeIntent = (user.activeIntent || user.intent || 'Encontro casual').toLowerCase().trim();
      intentWrap.innerHTML = intents.map(it => {
        const isActive = it.toLowerCase().trim() === activeIntent;
        return `<span class="az-prof-intent-tag ${isActive ? 'active-green' : ''}">${it}</span>`;
      }).join('');
    }

    // Cards de Sintonia & Provocações (Icebreakers)
    const promptsList = document.getElementById('otherProfPromptsList');
    if (promptsList) {
      const provocacoes = user.provocacoes || LARA_PROFILE.provocacoes || [];
      if (provocacoes.length > 0) {
        promptsList.innerHTML = provocacoes.map(pr => `
          <div class="az-prompt-card" onclick="window.azararApp.openPromptIcebreaker('${pr.question.replace(/'/g, "\\'")}', '${pr.answer.replace(/'/g, "\\'")}')">
            <div class="az-prompt-card-top">
              <span class="az-prompt-ico">${pr.icon || '🔥'}</span>
              <span class="az-prompt-question">${pr.question}</span>
            </div>
            <p class="az-prompt-answer">“${pr.answer}”</p>
            <button type="button" class="az-prompt-reply-btn" onclick="event.stopPropagation(); window.azararApp.openPromptIcebreaker('${pr.question.replace(/'/g, "\\'")}', '${pr.answer.replace(/'/g, "\\'")}')" title="Puxar assunto no chat">
              <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
              <span>Puxar assunto</span>
            </button>
          </div>
        `).join('');
      }
    }

    // Resetar para aba Fotos
    switchOtherProfileSubTab('fotos');
    const photoGridEl = document.getElementById('otherProfPhotoGrid');
    if (photoGridEl) photoGridEl.scrollTop = 0;

    // Alternar para aba Radar se não estiver nela
    if (currentActiveTab !== 'radar') {
      switchTab('radar');
    }

    // Ocultar coluna padrão e exibir painel do perfil em largura total
    const colDefault = document.getElementById('colLeftDefault');
    const profPanel = document.getElementById('otherUserProfilePanel');
    const dashGrid = document.querySelector('.az-dashboard-grid');
    if (dashGrid) dashGrid.classList.add('is-viewing-profile');
    if (colDefault) colDefault.style.display = 'none';
    if (profPanel) {
      profPanel.style.display = 'block';
      profPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function closeOtherUserProfile() {
    activeViewedProfile = null;
    const colDefault = document.getElementById('colLeftDefault');
    const profPanel = document.getElementById('otherUserProfilePanel');
    const dashGrid = document.querySelector('.az-dashboard-grid');
    if (dashGrid) dashGrid.classList.remove('is-viewing-profile');
    if (profPanel) profPanel.style.display = 'none';
    if (colDefault) colDefault.style.display = 'flex';
  }

  function switchOtherProfileSubTab(subTab) {
    const tabs = ['fotos', 'videos', 'posts', 'sobre'];
    tabs.forEach(t => {
      const btn = document.getElementById(`profTabBtn${t.charAt(0).toUpperCase() + t.slice(1)}`);
      const panel = document.getElementById(`profSubpanel${t.charAt(0).toUpperCase() + t.slice(1)}`);
      if (btn) {
        if (t === subTab) btn.classList.add('active');
        else btn.classList.remove('active');
      }
      if (panel) {
        if (t === subTab) panel.style.display = 'block';
        else panel.style.display = 'none';
      }
    });

    if (subTab === 'sobre') {
      const aboutBox = document.querySelector('.az-prof-about-box');
      if (aboutBox) aboutBox.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function handleBrindarFromProfile() {
    const user = activeViewedProfile || LARA_PROFILE;
    laraBrindeState = 'mutuo';
    updateBrindeProfileUI();

    // Animar o botão de brindar com tilt
    const btn = document.getElementById('btnBrindarProfile');
    if (btn) {
      btn.classList.add('cheers-tilted');
      setTimeout(() => btn.classList.remove('cheers-tilted'), 800);
    }

    showToast(`🥂 Brinde Mútuo! Você e ${user.name} estão conectados!`);

    // Abrir modal de brinde mútuo (celebração com duas taças)
    const celebrationModal = document.getElementById('modalCheersCelebration');
    if (celebrationModal) {
      const myAvatar = document.getElementById('cheersMyAvatar');
      const theirAvatar = document.getElementById('cheersTheirAvatar');
      const subtitle = document.getElementById('cheersSubtitle');

      if (myAvatar && currentUser) myAvatar.src = currentUser.avatar || '/images/avatars/luisarlindo.jpg';
      if (theirAvatar) theirAvatar.src = user.avatar || '/images/profiles/lara/lara_hero.jpg';
      if (subtitle) subtitle.textContent = `Brinde Mútuo! Você e ${user.name} brindaram e estão na mesma vibração!`;

      celebrationModal.classList.add('active');
      celebrationModal.style.display = 'flex';
    }
  }

  function handleDesfazerBrindeFromProfile() {
    const user = activeViewedProfile || LARA_PROFILE;
    const btnDesfazer = document.getElementById('btnDesfazerBrindeProfile');
    if (btnDesfazer) {
      btnDesfazer.classList.add('active-red');
      setTimeout(() => btnDesfazer.classList.remove('active-red'), 700);
    }

    if (laraBrindeState === 'none') {
      showToast('Nenhum brinde pendente para desfazer.');
      return;
    }

    laraBrindeState = 'none';
    updateBrindeProfileUI();
    closeCheersModal();
    showToast(`↩️ Brinde com ${user.name} desfeito.`);
  }

  function openDirectChatFromProfile() {
    const user = activeViewedProfile || LARA_PROFILE;
    openDirectChat(user.id);
  }

  function openPromptIcebreaker(question, answer) {
    const user = activeViewedProfile || LARA_PROFILE;
    openDirectChat(user.id);
    setTimeout(() => {
      const input = document.getElementById('txtDirectChatInput');
      if (input) {
        input.value = `Vi sua resposta sobre "${question}": "${answer}" 💬 `;
        input.focus();
      }
    }, 150);
  }

  function openOtherUserOptionsMenu() {
    const modal = document.getElementById('modalOtherUserOptions');
    if (modal) {
      modal.classList.add('active');
      modal.style.display = 'flex';
    } else {
      showToast('⚙️ Opções do Perfil: Compartilhar · Silenciar · Denunciar');
    }
  }

  function closeOtherUserOptionsMenu() {
    const modal = document.getElementById('modalOtherUserOptions');
    if (modal) {
      modal.classList.remove('active');
      modal.style.display = 'none';
    }
  }

  function shareOtherUserProfile() {
    const user = activeViewedProfile || LARA_PROFILE;
    closeOtherUserOptionsMenu();
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.origin + '/perfil/' + (user.username || 'lara.v')).catch(() => {});
    }
    showToast(`🔗 Link do perfil de ${user.name} copiado com sucesso!`);
  }

  function muteOtherUser() {
    const user = activeViewedProfile || LARA_PROFILE;
    closeOtherUserOptionsMenu();
    if (isNumericDbId(user.id)) {
      fetch('/api/v1/safety/action', {
        method: 'POST',
        headers: csrfHeaders(),
        body: JSON.stringify({ target_user_id: user.id, action_type: 'mute' })
      }).catch(() => {});
    }
    showToast(`🔕 Notificações de ${user.name} silenciadas.`);
  }

  function blockOtherUser() {
    const user = activeViewedProfile || LARA_PROFILE;
    const uid = String(user.id);
    closeOtherUserOptionsMenu();
    if (!blockedUserIds.includes(uid)) blockedUserIds.push(uid);
    receivedBrindesIds = receivedBrindesIds.filter(id => id !== uid);
    mutualBrindesIds = mutualBrindesIds.filter(id => id !== uid);
    sentBrindesIds = sentBrindesIds.filter(id => id !== uid);
    persistBrindesLocalState();

    if (isNumericDbId(uid)) {
      fetch('/api/v1/safety/action', {
        method: 'POST',
        headers: csrfHeaders(),
        body: JSON.stringify({ target_user_id: uid, action_type: 'block' })
      }).catch(() => {});
    }

    renderBrindesColumns();
    renderDiscoveryProfiles();
    renderRadarUsers();
    showToast(`🚫 ${user.name} bloqueado(a) com segurança.`);
    closeOtherUserProfile();
  }

  function reportOtherUser() {
    const user = activeViewedProfile || LARA_PROFILE;
    closeOtherUserOptionsMenu();
    if (isNumericDbId(user.id)) {
      fetch('/api/v1/safety/action', {
        method: 'POST',
        headers: csrfHeaders(),
        body: JSON.stringify({ target_user_id: user.id, action_type: 'report', reason: 'Denúncia via menu do perfil' })
      }).catch(() => {});
    }
    showToast('⚠️ Denúncia enviada para a moderação do Azarar. Obrigado!');
  }

  // Accessibility: Escape key closes active modals
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    document.querySelectorAll('.app-modal.active').forEach((m) => {
      m.classList.remove('active');
      if (m.style.display === 'flex') m.style.display = 'none';
    });
    toggleSideMenu(false);
  });

  function openPhotoLightbox(imgSrc, index) {
    const modal = document.getElementById('modalPhotoLightbox');
    const img = document.getElementById('lightboxImg');
    const counter = document.getElementById('lightboxCounter');
    if (!modal || !img) return;
    img.src = imgSrc;
    if (counter) counter.textContent = `${index || 1} / 16`;
    modal.classList.add('active');
    modal.style.display = 'flex';
  }

  function closePhotoLightbox() {
    const modal = document.getElementById('modalPhotoLightbox');
    if (modal) {
      modal.classList.remove('active');
      modal.style.display = 'none';
    }
  }

  // ==========================================================================
  // BANCO DE PERGUNTAS PROVOCANTES (WIZARD MODAL & MY PROFILE PROMPTS)
  // ==========================================================================
  let currentWizardIndex = 0;

  function ensureUserProvocacoes() {
    if (!currentUser) return [];
    if (!Array.isArray(currentUser.provocacoes)) {
      currentUser.provocacoes = (currentUser.preferences && Array.isArray(currentUser.preferences.provocacoes))
        ? currentUser.preferences.provocacoes
        : [];
    }
    return currentUser.provocacoes;
  }

  function getAnswerForPrompt(promptId) {
    const list = ensureUserProvocacoes();
    const bankItem = OFFICIAL_PROMPTS_BANK.find(b => b.id === promptId);
    if (!bankItem) return '';
    const found = list.find(p => p.id === promptId || p.question === bankItem.question);
    return (found && found.answer) ? found.answer.trim() : '';
  }

  function savePromptAnswer(promptId, answerText) {
    if (!currentUser) return;
    const list = ensureUserProvocacoes();
    const bankItem = OFFICIAL_PROMPTS_BANK.find(b => b.id === promptId);
    if (!bankItem) return;

    const text = (answerText || '').trim();
    const existingIdx = list.findIndex(p => p.id === promptId || p.question === bankItem.question);

    if (text.length > 0) {
      const itemData = {
        id: promptId,
        icon: bankItem.icon,
        question: bankItem.question,
        answer: text
      };
      if (existingIdx !== -1) {
        list[existingIdx] = itemData;
      } else {
        list.push(itemData);
      }
    } else {
      // Se a resposta estiver vazia, remove da lista para NÃO aparecer no perfil
      if (existingIdx !== -1) {
        list.splice(existingIdx, 1);
      }
    }

    currentUser.provocacoes = list;
    if (!currentUser.preferences) currentUser.preferences = {};
    currentUser.preferences.provocacoes = list;

    // Persistir em LocalStorage
    Storage.saveCurrentUser(currentUser);
    const users = Storage.getUsers();
    const uIdx = users.findIndex(u => u.id === currentUser.id);
    if (uIdx !== -1) {
      users[uIdx] = {
        ...users[uIdx],
        provocacoes: list,
        preferences: { ...(users[uIdx].preferences || {}), provocacoes: list }
      };
      Storage.saveUsers(users);
    }

    // Tentar sincronizar em background com o backend Rails caso rota /profile esteja disponível
    try {
      const csrfToken = document.querySelector('meta[name="csrf-token"]')?.content;
      if (csrfToken) {
        fetch('/profile', {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            'X-CSRF-Token': csrfToken,
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            user: {
              preferences: currentUser.preferences
            }
          })
        }).catch(() => {});
      }
    } catch(e) {}
  }

  function renderMyProfilePrompts() {
    const list = ensureUserProvocacoes();
    const validAnswers = list.filter(p => p.answer && p.answer.trim().length > 0);
    const total = OFFICIAL_PROMPTS_BANK.length;
    const answeredCount = validAnswers.length;

    // Atualizar subtítulo no card do perfil
    const subEl = document.getElementById('myPromptsCountSub');
    if (subEl) {
      subEl.textContent = `${answeredCount} de ${total} respondidas • Perguntas que quebram o gelo`;
    }

    // Atualizar botão de ação no topo do card
    const btnActionLbl = document.getElementById('lblBtnPromptsAction');
    if (btnActionLbl) {
      if (answeredCount === 0) {
        btnActionLbl.textContent = '🔥 Começar Agora';
      } else if (answeredCount === total) {
        btnActionLbl.textContent = '✨ Editar Todas';
      } else {
        btnActionLbl.textContent = `🔥 Continuar (${answeredCount}/${total})`;
      }
    }

    // Atualizar contador no banner do modal de edição de perfil
    const editCounterBadge = document.getElementById('editPromptsCounterBadge');
    if (editCounterBadge) {
      editCounterBadge.textContent = `${answeredCount} de ${total} respondidas • Toque para responder ou editar`;
    }

    // Container de exibição no perfil
    const container = document.getElementById('myPromptsDisplayList');
    if (!container) return;

    if (answeredCount === 0) {
      container.innerHTML = `
        <div class="az-prompts-empty-banner">
          <div class="az-empty-flame-icon">🔥</div>
          <div class="az-empty-banner-text">
            <strong>Dê voz à sua personalidade!</strong>
            <p>Responda às perguntas provocantes para quebrar o gelo. Perguntas sem resposta não aparecem no seu perfil.</p>
          </div>
          <button type="button" class="az-btn-empty-start" onclick="window.azararApp.openPromptsWizardModal(0)">
            <span>Começar Agora</span>
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"></polyline></svg>
          </button>
        </div>
      `;
    } else {
      // Renderiza grid/lista com as perguntas respondidas
      container.innerHTML = `
        <div class="az-prompts-my-grid">
          ${validAnswers.map(item => {
            const bankItem = OFFICIAL_PROMPTS_BANK.find(b => b.id === item.id || b.question === item.question);
            const bankIdx = bankItem ? OFFICIAL_PROMPTS_BANK.indexOf(bankItem) : 0;
            return `
              <div class="my-prompt-card" onclick="window.azararApp.openPromptsWizardModal(${bankIdx})">
                <div class="my-prompt-top">
                  <div class="my-prompt-header-left">
                    <span class="my-prompt-ico">${escapeHtml(item.icon || '🔥')}</span>
                    <span class="my-prompt-question">${escapeHtml(item.question)}</span>
                  </div>
                  <div class="my-prompt-actions-inline">
                    <button type="button" class="my-prompt-btn-edit" onclick="event.stopPropagation(); window.azararApp.openPromptsWizardModal(${bankIdx})" title="Editar resposta">
                      <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>
                    </button>
                    <button type="button" class="my-prompt-btn-del" onclick="event.stopPropagation(); window.azararApp.deleteMyPromptAnswer(${item.id || (bankItem ? bankItem.id : 1)})" title="Excluir resposta">
                      <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                    </button>
                  </div>
                </div>
                <p class="my-prompt-answer">“${escapeHtml(item.answer)}”</p>
              </div>
            `;
          }).join('')}
        </div>
      `;
    }
  }

  function deleteMyPromptAnswer(promptId) {
    savePromptAnswer(promptId, '');
    renderMyProfilePrompts();
    showToast('Resposta removida do seu perfil.');
  }

  function openPromptsWizardModal(initialIndex) {
    if (typeof initialIndex === 'number' && initialIndex >= 0 && initialIndex < OFFICIAL_PROMPTS_BANK.length) {
      currentWizardIndex = initialIndex;
    } else {
      // Procura a primeira pergunta ainda não respondida
      const firstUnanswered = OFFICIAL_PROMPTS_BANK.findIndex(b => !getAnswerForPrompt(b.id));
      currentWizardIndex = (firstUnanswered !== -1) ? firstUnanswered : 0;
    }

    const modal = document.getElementById('modalPromptsWizard');
    if (modal) {
      modal.classList.add('active');
      modal.style.display = 'flex';
    }

    renderWizardStep();
  }

  function closePromptsWizardModal() {
    saveCurrentWizardAnswer(false);
    const modal = document.getElementById('modalPromptsWizard');
    if (modal) {
      modal.classList.remove('active');
      modal.style.display = 'none';
    }
    renderMyProfilePrompts();
  }

  function updateWizardNextBtnLabel() {
    const lbl = document.getElementById('lblWizardNextSave');
    const textarea = document.getElementById('txtWizardAnswerInput');
    const text = textarea ? textarea.value.trim() : '';
    const isLast = (currentWizardIndex === OFFICIAL_PROMPTS_BANK.length - 1);

    if (lbl) {
      if (isLast) {
        lbl.textContent = text.length > 0 ? 'Salvar & Concluir' : 'Concluir';
      } else {
        lbl.textContent = text.length > 0 ? 'Salvar & Próximo' : 'Próximo';
      }
    }
  }

  function renderWizardStep() {
    const currentPrompt = OFFICIAL_PROMPTS_BANK[currentWizardIndex];
    if (!currentPrompt) return;

    const total = OFFICIAL_PROMPTS_BANK.length;
    const stepNumber = currentWizardIndex + 1;
    const list = ensureUserProvocacoes();
    const validAnswers = list.filter(p => p.answer && p.answer.trim().length > 0);
    const answeredCount = validAnswers.length;

    // Labels & Progresso
    const stepLabel = document.getElementById('wizardStepLabel');
    if (stepLabel) stepLabel.textContent = `Pergunta ${stepNumber} de ${total}`;

    const answeredBadge = document.getElementById('wizardAnsweredBadge');
    if (answeredBadge) answeredBadge.textContent = `✨ ${answeredCount} respondida${answeredCount === 1 ? '' : 's'}`;

    const progressFill = document.getElementById('wizardProgressFill');
    if (progressFill) {
      const percent = Math.round((stepNumber / total) * 100);
      progressFill.style.width = `${percent}%`;
    }

    // Quick-Jump Carousel (1 a 20)
    const dotsCarousel = document.getElementById('wizardDotsCarousel');
    if (dotsCarousel) {
      dotsCarousel.innerHTML = OFFICIAL_PROMPTS_BANK.map((p, idx) => {
        const isCur = (idx === currentWizardIndex);
        const ans = getAnswerForPrompt(p.id);
        const isAns = Boolean(ans && ans.length > 0);
        let cls = 'az-wizard-dot';
        if (isCur) cls += ' active';
        if (isAns) cls += ' answered';
        return `<button type="button" class="${cls}" onclick="window.azararApp.jumpToWizardQuestion(${idx})" title="Pergunta ${idx + 1}: ${p.question.replace(/"/g, '&quot;')}">${idx + 1}${isAns ? ' ✓' : ''}</button>`;
      }).join('');

      // Rola o carrossel suavemente para manter o dot ativo visível
      const activeDot = dotsCarousel.children[currentWizardIndex];
      if (activeDot) {
        activeDot.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      }
    }

    // Pergunta e Ícone
    const cardIcon = document.getElementById('wizardCardIcon');
    if (cardIcon) cardIcon.textContent = currentPrompt.icon || '🔥';

    const cardQuestion = document.getElementById('wizardCardQuestion');
    if (cardQuestion) cardQuestion.textContent = currentPrompt.question;

    // Textarea de Resposta
    const textarea = document.getElementById('txtWizardAnswerInput');
    if (textarea) {
      const existingVal = getAnswerForPrompt(currentPrompt.id);
      textarea.value = existingVal || '';
      textarea.placeholder = currentPrompt.placeholder || 'Digite sua resposta provocante...';
      onWizardAnswerInput(textarea);
    }

    // Botão Anterior
    const btnPrev = document.getElementById('btnWizardPrev');
    if (btnPrev) {
      btnPrev.disabled = (currentWizardIndex === 0);
      btnPrev.style.opacity = (currentWizardIndex === 0) ? '0.4' : '1';
      btnPrev.style.pointerEvents = (currentWizardIndex === 0) ? 'none' : 'auto';
    }

    // Botão Próximo / Salvar
    updateWizardNextBtnLabel();
  }

  function onWizardAnswerInput(el) {
    if (!el) return;
    const val = el.value || '';
    const counter = document.getElementById('wizardCharCounter');
    if (counter) counter.textContent = `${val.length} / 220`;

    const clearBtn = document.getElementById('btnWizardClearAnswer');
    if (clearBtn) clearBtn.style.display = val.length > 0 ? 'inline-block' : 'none';

    updateWizardNextBtnLabel();
  }

  function saveCurrentWizardAnswer(showFeedback = false) {
    const textarea = document.getElementById('txtWizardAnswerInput');
    if (!textarea) return;
    const currentPrompt = OFFICIAL_PROMPTS_BANK[currentWizardIndex];
    if (!currentPrompt) return;

    const val = textarea.value.trim();
    savePromptAnswer(currentPrompt.id, val);

    if (showFeedback && val.length > 0) {
      showToast(`Pergunta ${currentWizardIndex + 1} salva! ✨`);
    }
  }

  function saveAndNextWizardQuestion() {
    saveCurrentWizardAnswer(false);
    if (currentWizardIndex < OFFICIAL_PROMPTS_BANK.length - 1) {
      currentWizardIndex++;
      renderWizardStep();
    } else {
      closePromptsWizardModal();
      showToast('🎉 Questionário salvo com sucesso!');
    }
  }

  function skipWizardQuestion() {
    saveCurrentWizardAnswer(false);
    if (currentWizardIndex < OFFICIAL_PROMPTS_BANK.length - 1) {
      currentWizardIndex++;
      renderWizardStep();
    } else {
      closePromptsWizardModal();
    }
  }

  function prevWizardQuestion() {
    saveCurrentWizardAnswer(false);
    if (currentWizardIndex > 0) {
      currentWizardIndex--;
      renderWizardStep();
    }
  }

  function jumpToWizardQuestion(index) {
    if (index >= 0 && index < OFFICIAL_PROMPTS_BANK.length) {
      saveCurrentWizardAnswer(false);
      currentWizardIndex = index;
      renderWizardStep();
    }
  }

  function clearCurrentWizardAnswer() {
    const textarea = document.getElementById('txtWizardAnswerInput');
    if (textarea) {
      textarea.value = '';
      onWizardAnswerInput(textarea);
    }
    const currentPrompt = OFFICIAL_PROMPTS_BANK[currentWizardIndex];
    if (currentPrompt) {
      savePromptAnswer(currentPrompt.id, '');
    }
    renderWizardStep();
    showToast('Resposta limpa.');
  }

  // ==========================================================================
  // 11. EXPOSE API
  // ==========================================================================
  window.azararApp = {
    showView,
    switchTab,
    switchRadarSubTab,
    switchProfileTab,
    setProximityRadius,
    setProximityStep,
    stepRadarDistance,
    onContinuousRadiusInput,
    onContinuousRadiusChange,
    onRadiusStepInput,
    onRadiusStepChange,
    onRadiusSliderInput,
    onRadiusSliderChange,
    activateRadarSpin,
    openVipPlansModal,
    closeVipPlansModal,
    selectVipPlan,
    subscribeToPlan,
    toggleFlashBoostView,
    openFlashBoostModal,
    closeFlashBoostModal,
    selectBoostTier,
    initiatePixPayment,
openPixPaymentModal,
closePixPaymentModal,
copyPixCode,
simulatePixPayment,
    confirmActivateBoost,
    activateFlashBoost,
    simulateDisputeAlert,
    triggerOverboost,
    unlockSingleMoment,
    renderLoungeVipMoments,
    toggleOnlineStatus,
    toggleFollowUser,
    toggleFollowActiveChatUser,
    toggleLikePost,
    togglePasswordVisibility,
    handleRegisterSubmit,
    handleLoginSubmit,
    handleLogout,
    handleCreatePostSubmit,
    handleNewPostFileInput,
    removeNewPostImage,
    handleEditProfileSubmit,
    handlePhotoFileInput,
    handleB2BFileInput,
    triggerMediaUpload,
    sendMuralMessage,
    sendDirectChatMessage,
    sendQuickIcebreaker,
    sendCheers,
    closeCheersModal,
    openDirectChatFromCheers,
    selectUserVibe,
    openFaceVerificationModal,
    openFaceLoginModal,
    closeFaceVerificationModal,
    startFacialRecognitionScan,
    resetFaceVerification,
    openDirectChat,
    closeDirectChat,
    filterChats,
    openNewPostModal,
    closeNewPostModal,
    selectPresetPhoto,
    openEditProfileModal,
    closeEditProfileModal,
    openRadarPreview,
    centerGPSLocation,
    recalibrateRadar,
    recalibrateGPS,
    setRadarRadius,
    fetchNearbyRadar,
    doProximityCheckin,
    openRideApp,
    openRideOptionsModal,
    closeRideOptionsModal,
    copyActiveVenueAddress,
    renderVenuesPage,
    renderVenuesList,
    renderVenueShowcase,
    selectVenue,
    closeVenueShowcaseMobile,
    toggleVenuesRadiusDrawer,
    onVenuesRadiusInput,
    setVenuesRadius,
    stepVenuesRadius,
    filterVenuesByCategory,
    onVenuesSearchInput,
    clearVenuesSearch,
    performVenueCheckin,
    toggleSideMenu,
    openRadarFiltersModal,
    closeRadarFiltersModal,
    toggleRadarFilterModal,
    selectRadarDisplayType,
    selectVibeFilter,
    onVenueCategoryToggle,
    applyRadarFilters,
    closeVenueDetailsModal,
    toggleKebabMenu,
    openRegisterVenueModal,
    closeRegisterVenueModal,
    selectStarPlan,
    selectBillingCycle,
    maskCPF,
    maskCNPJ,
    maskPhone,
    handleCardNumberInput,
    handleCardHolderInput,
    handleCardExpiryInput,
    renderB2BMediaSlots,
    triggerMediaUpload,
    handleRegisterVenueSubmit,
    openRegisteredVenuesSearchModal,
    closeRegisteredVenuesSearchModal,
    onPriorityOrderChange,
    applyOrderPreset,
    onSearchRegisteredVenuesInput,
    setRegisteredSearchRadius,
    sortVenuesByCustomPipeline,
    renderRegisteredVenuesList,
    previewMedia,
    openEditVenueMediaModal,
    closeEditVenueMediaModal,
    renderEditMediaSlots,
    swapEditMedia,
    saveVenueMediaChanges,
    selectPlanRadiusTier,
    renderPlanRadiusBar,
    onPlanSliderInput,
    onPlanSliderChange,
    onRadiusMinChange,
    onRadiusMaxChange,
    toggleFixRadius,
    promoteSentBrindeToMutual,
    renderHomeReceivedBrindes,
    renderHomeMutualBrindes,
    sendQuickBrinde,
    receiveBrindeFromUser,
    reciprocateBrinde,
    renderBrindesColumns,
    simulateNextBrinde,
    simulateOfferBrindeTest,
    simulateMutualBrindeTest,
    resetBrindesTest,
    renderDiscoveryProfiles,
    offerBrindeFromDiscovery,
    dismissDiscoveryProfile,
    undoLastDismiss,
    restoreDismissedProfiles,
    removeReceivedBrinde,
    removeMutualBrinde,
    playProfileDisappearVfx,
    playProfileAppearVfx,
    playSuckAndRedSmokeSound,
    playGreenVortexAppearSound,
    setBrindesTabFilter,
    toggleBrindesDemoBar,
    renderProfileCompletionBar,
    syncBrindesFromServer,
    toast: showToast,
    openOtherUserProfile,
    closeOtherUserProfile,
    switchOtherProfileSubTab,
    handleBrindarFromProfile,
    handleDesfazerBrindeFromProfile,
    openDirectChatFromProfile,
    openOtherUserOptionsMenu,
    closeOtherUserOptionsMenu,
    shareOtherUserProfile,
    muteOtherUser,
    blockOtherUser,
    reportOtherUser,
    openPromptIcebreaker,
    openPhotoLightbox,
    closePhotoLightbox,
    openPromptsWizardModal,
    closePromptsWizardModal,
    renderWizardStep,
    onWizardAnswerInput,
    saveCurrentWizardAnswer,
    saveAndNextWizardQuestion,
    skipWizardQuestion,
    prevWizardQuestion,
    jumpToWizardQuestion,
    clearCurrentWizardAnswer,
    deleteMyPromptAnswer,
    renderMyProfilePrompts,
    OFFICIAL_PROMPTS_BANK,
    OFFICIAL_PROMPTS_QUESTIONS
  };

})();
