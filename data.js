/* ==========================================================================
   Seed Data — TukarBisa Platform (Matching All 5 UI Screens + Multi-Profile)
   ========================================================================== */

const AVATAR_PRESETS = [
  { id: 'zaki', label: 'Zaki', src: 'assets/avatars/zaki.svg' },
  { id: 'nadia', label: 'Nadia', src: 'assets/avatars/nadia.svg' },
  { id: 'winda', label: 'Winda', src: 'assets/avatars/winda.svg' },
  { id: 'raka', label: 'Raka', src: 'assets/avatars/raka.svg' },
  { id: 'nabil', label: 'Nabil', src: 'assets/avatars/nabil.svg' },
  { id: 'deva', label: 'Deva', src: 'assets/avatars/deva.svg' },
  { id: 'sinta', label: 'Sinta', src: 'assets/avatars/sinta.svg' },
  { id: 'bima', label: 'Bima', src: 'assets/avatars/bima.svg' },
  { id: 'aulia', label: 'Aulia', src: 'assets/avatars/aulia.svg' }
];

const SEMESTER_OPTIONS = ['Sem 1', 'Sem 2', 'Sem 3', 'Sem 4', 'Sem 5', 'Sem 6', 'Sem 7', 'Sem 8', 'Lulus'];

const ZAKI_PROFILE_DATA = {
  id: 'zaki',
  updatedAt: '2026-12-22T09:00:00.000Z',
  user: {
    id: 'zaki',
    name: 'Zaki Irsyada',
    firstName: 'Zaki',
    email: 'zaki.irsyada@student.example.com',
    major: 'S1 Sistem Informasi',
    university: 'Telkom University',
    semester: 'Sem 5',
    bio: 'Suka bahas Python, SQL, dan automasi tugas kuliah. Siap barter ke UI/UX Figma & IELTS Speaking!',
    avatar: 'assets/avatars/zaki.svg',
    rating: 4.9,
    teachCount: 5,
    balanceHours: 3.0,
    totalTeach: 5,
    totalLearn: 3,
    isOpenSlot: true,
    skillsTeach: ['Python Dasar', 'Excel & SQL', 'Git & GitHub'],
    skillsSeek: ['UI/UX Figma', 'IELTS Speaking', 'Public Speaking'],
    badges: [
      { id: 'b1', icon: 'heart', label: 'Mentor Ramah', tone: 'lavender' },
      { id: 'b2', icon: 'clock', label: '5 Jam Berbagi', tone: 'lime' },
      { id: 'b3', icon: 'bolt', label: 'Fast Respon', tone: 'coral' }
    ],
    availability: {
      'Sen': ['16:00', '19:00'],
      'Sel': ['13:00', '16:00'],
      'Rab': ['19:00'],
      'Kam': ['16:00', '19:00'],
      'Jum': ['13:00'],
      'Sab': ['10:00', '13:00']
    },
    portfolios: [
      {
        id: 'zp1',
        title: 'Dashboard Analisis UKM',
        category: 'Excel & SQL',
        type: 'chart',
        desc: 'Otomatisasi laporan kas & aktivitas UKM pakai SQL query dan pivot interaktif.',
        link: 'https://github.com/'
      },
      {
        id: 'zp2',
        title: 'Bot Pengingat Tugas Python',
        category: 'Python Dasar',
        type: 'desktop',
        desc: 'Skrip Python sederhana untuk rekap deadline tugas kuliah tiap pagi.',
        link: 'https://github.com/'
      }
    ]
  },
  savedPartnerIds: ['nadia', 'winda'],
  sessions: [
    {
      id: 'ses-1',
      status: 'upcoming',
      featured: true,
      role: 'murid',
      topic: 'UI/UX Figma Auto Layout',
      partnerId: 'nadia',
      partnerName: 'Nadia Putri',
      partnerAvatar: 'assets/avatars/nadia.svg',
      badgeLeft: 'Hari Ini • 16:00',
      badgeLeftTone: 'coral-live',
      method: 'Online',
      scheduleText: 'Selasa, 23 Des • Online via GMeet',
      locationOrLink: 'https://meet.google.com/new',
      hours: 1,
      ratingGiven: null
    },
    {
      id: 'ses-2',
      status: 'upcoming',
      featured: false,
      role: 'pengajar',
      topic: 'Python Dasar untuk Data',
      partnerId: 'raka',
      partnerName: 'Raka Wijaya',
      partnerAvatar: 'assets/avatars/raka.svg',
      badgeLeft: 'Terkonfirmasi',
      badgeLeftTone: 'soft',
      method: 'Kampus',
      scheduleText: 'Kamis, 25 Des • 19:00 • Perpus Kampus',
      locationOrLink: 'Perpustakaan Pusat Lt. 3, Ruang Diskusi B',
      hours: 1,
      ratingGiven: null
    },
    {
      id: 'ses-3',
      status: 'pending',
      featured: false,
      role: 'pengajar',
      topic: 'Excel & SQL Query Dasar',
      partnerId: 'bima',
      partnerName: 'Bima Saputra',
      partnerAvatar: 'assets/avatars/bima.svg',
      badgeLeft: 'Menunggu Konfirmasi',
      badgeLeftTone: 'lavender',
      method: 'Online',
      scheduleText: 'Jumat, 26 Des • 13:00 • Online via GMeet',
      locationOrLink: 'Menunggu konfirmasi kamu',
      hours: 1,
      ratingGiven: null
    },
    {
      id: 'ses-4',
      status: 'done',
      featured: false,
      role: 'pengajar',
      topic: 'Ngajar Python Dasar',
      partnerId: 'bima',
      partnerName: 'Bima Saputra',
      partnerAvatar: 'assets/avatars/bima.svg',
      badgeLeft: 'Selesai • 18 Des',
      badgeLeftTone: 'lime',
      method: 'Online',
      scheduleText: 'Kamis, 18 Des • Online via GMeet',
      locationOrLink: '',
      hours: 1,
      ratingGiven: 5
    }
  ],
  transactions: [
    { id: 'tx-1', title: 'Ngajar Python Dasar', partner: 'bareng Bima', date: '18 Des', delta: 1, type: 'in', tone: 'lime' },
    { id: 'tx-2', title: 'Belajar Figma', partner: 'bareng Nadia', date: '15 Des', delta: -1, type: 'out', tone: 'coral' },
    { id: 'tx-3', title: 'Ngajar Excel Pivot', partner: 'bareng Sinta', date: '12 Des', delta: 1, type: 'in', tone: 'lime' },
    { id: 'tx-4', title: 'Bonus User Baru', partner: 'TukarBisa', date: '10 Des', delta: 1, type: 'in', tone: 'lavender' }
  ],
  reviews: [
    { id: 'rv-1', from: 'Bima Saputra', avatar: 'assets/avatars/bima.svg', rating: 5, date: '18 Des', text: 'Penjelasan Python dasarnya runut dan santai banget. Banyak contoh kasus nyata!' },
    { id: 'rv-2', from: 'Sinta Lestari', avatar: 'assets/avatars/sinta.svg', rating: 5, date: '12 Des', text: 'Akhirnya paham Pivot Table & XLOOKUP cuma dalam 1 jam. Makasih Zaki!' },
    { id: 'rv-3', from: 'Nabil Wijaya', avatar: 'assets/avatars/nabil.svg', rating: 5, date: '5 Des', text: 'Fast respon banget pas diajak diskusi SQL dan Git branching.' },
    { id: 'rv-4', from: 'Deva Kusuma', avatar: 'assets/avatars/deva.svg', rating: 5, date: '1 Des', text: 'Sabar banget waktu ngajarin dari nol, nggak bikin sungkan buat nanya.' },
    { id: 'rv-5', from: 'Raka Wijaya', avatar: 'assets/avatars/raka.svg', rating: 4.5, date: '24 Nov', text: 'Sesi super produktif, materinya langsung kepake buat tugas besar.' }
  ],
  notifications: [
    { id: 'n1', title: 'Sesi Hari Ini • 16:00', body: 'UI/UX Figma Auto Layout bareng Nadia Putri via GMeet.', time: '10 mnt lalu', unread: true },
    { id: 'n2', title: 'Permintaan Barter Baru', body: 'Bima Saputra mengajak belajar Excel & SQL Query Dasar.', time: '2 jam lalu', unread: true },
    { id: 'n3', title: '+1 Jam Masuk!', body: 'Kamu menerima kredit waktu dari sesi bareng Sinta.', time: '12 Des', unread: false }
  ],
  chats: {
    nadia: [
      { from: 'them', text: 'Halo Zaki! Nanti jam 16:00 kita mulai dari Auto Layout dasar & constraints ya?', time: '14:20' },
      { from: 'me', text: 'Siap Nadia! Aku udah siapin file Figma kosong buat latihan bareng.', time: '14:24' },
      { from: 'them', text: 'Keren, link GMeet-nya aku share 10 menit sebelum sesi ya 🙌', time: '14:25' }
    ],
    raka: [
      { from: 'them', text: 'Zaki, Kamis jam 19:00 aman di Perpus Lt. 3?', time: 'Kemarin' },
      { from: 'me', text: 'Aman banget! Nanti bawa laptop aja ya.', time: 'Kemarin' }
    ],
    winda: [
      { from: 'them', text: 'Hai! Profil kita cocok 98% nih, kapan mau barter Figma ⇄ Python?', time: 'Kemarin' }
    ]
  },
  weeklyChart: [
    { label: 'Mgg 1', inH: 1, outH: 0 },
    { label: 'Mgg 2', inH: 1, outH: 1 },
    { label: 'Mgg 3', inH: 2, outH: 1 },
    { label: 'Mgg 4', inH: 1, outH: 1 }
  ]
};

const NADIA_PROFILE_DATA = {
  id: 'nadia',
  updatedAt: '2026-12-21T15:30:00.000Z',
  user: {
    id: 'nadia',
    name: 'Nadia Putri',
    firstName: 'Nadia',
    email: 'nadia.putri@student.example.com',
    major: 'S1 Sistem Informasi',
    university: 'Telkom University',
    semester: 'Sem 5',
    bio: 'Anak UKM Ristek, hobi ngoprek Figma & design system. Santai banget kalau ngajar dari nol.',
    avatar: 'assets/avatars/nadia.svg',
    rating: 4.9,
    teachCount: 18,
    balanceHours: 4.0,
    totalTeach: 18,
    totalLearn: 6,
    isOpenSlot: true,
    skillsTeach: ['Figma Auto Layout', 'Prototyping', 'Design System'],
    skillsSeek: ['Python Dasar', 'Excel Pivot'],
    badges: [
      { id: 'nb1', icon: 'heart', label: 'Desainer Favorit', tone: 'lavender' },
      { id: 'nb2', icon: 'clock', label: '18 Jam Berbagi', tone: 'lime' },
      { id: 'nb3', icon: 'bolt', label: 'Super Sabar', tone: 'coral' }
    ],
    availability: {
      'Sen': ['13:00', '16:00'],
      'Sel': ['16:00', '19:00'],
      'Rab': ['13:00', '16:00'],
      'Kam': ['19:00'],
      'Jum': ['13:00', '16:00'],
      'Sab': []
    },
    portfolios: [
      { id: 'np1', title: 'Redesign App Kampus', category: 'UI/UX', type: 'phone', desc: 'Eksplorasi UI baru untuk jadwal kuliah dan notifikasi tugas harian.' },
      { id: 'np2', title: 'UI Kit Mini', category: 'Design System', type: 'desktop', desc: 'Komponen web modern bergaya Neo-Brutalist dengan auto-layout penuh.' }
    ]
  },
  savedPartnerIds: ['winda', 'aulia'],
  sessions: [
    {
      id: 'nses-1',
      status: 'upcoming',
      featured: true,
      role: 'pengajar',
      topic: 'UI/UX Figma Auto Layout',
      partnerId: 'winda',
      partnerName: 'Winda Puspa',
      partnerAvatar: 'assets/avatars/winda.svg',
      badgeLeft: 'Hari Ini • 16:00',
      badgeLeftTone: 'coral-live',
      method: 'Online',
      scheduleText: 'Selasa, 23 Des • Online via GMeet',
      locationOrLink: 'https://meet.google.com/new',
      hours: 1,
      ratingGiven: null
    },
    {
      id: 'nses-2',
      status: 'done',
      featured: false,
      role: 'pengajar',
      topic: 'Prototyping Interaktif',
      partnerId: 'aulia',
      partnerName: 'Aulia Rahman',
      partnerAvatar: 'assets/avatars/aulia.svg',
      badgeLeft: 'Selesai • 17 Des',
      badgeLeftTone: 'lime',
      method: 'Kampus',
      scheduleText: 'Rabu, 17 Des • Ruang Kreatif DKV',
      locationOrLink: '',
      hours: 1,
      ratingGiven: 5
    }
  ],
  transactions: [
    { id: 'ntx-1', title: 'Ngajar Prototyping', partner: 'bareng Aulia', date: '17 Des', delta: 1, type: 'in', tone: 'lime' },
    { id: 'ntx-2', title: 'Ngajar Design System', partner: 'bareng Bima', date: '14 Des', delta: 1, type: 'in', tone: 'lime' },
    { id: 'ntx-3', title: 'Belajar Excel Pivot', partner: 'bareng Deva', date: '10 Des', delta: -1, type: 'out', tone: 'coral' }
  ],
  reviews: [
    { id: 'nrv-1', from: 'Aulia Rahman', avatar: 'assets/avatars/aulia.svg', rating: 5, date: '17 Des', text: 'Penjelasan auto layout-nya gampang banget dicerna, langsung bisa bikin responsive card!' },
    { id: 'nrv-2', from: 'Bima Saputra', avatar: 'assets/avatars/bima.svg', rating: 5, date: '14 Des', text: 'Design system jadi rapi banget berkat saran komponen dari Nadia.' }
  ],
  notifications: [
    { id: 'nn1', title: 'Sesi Mengajar Hari Ini', body: 'UI/UX Figma Auto Layout pukul 16:00 WIB.', time: '30 mnt lalu', unread: true },
    { id: 'nn2', title: '+1 Jam Masuk!', body: 'Kredit dari sesi bareng Aulia Rahman berhasil diterima.', time: '17 Des', unread: false }
  ],
  chats: {
    winda: [
      { from: 'them', text: 'Hai Nadia! Nanti kita bahas tips Figma component variants juga ya?', time: '11:05' },
      { from: 'me', text: 'Boleh banget! Aku siapin contoh file-nya dulu ya.', time: '11:12' }
    ]
  },
  weeklyChart: [
    { label: 'Mgg 1', inH: 2, outH: 1 },
    { label: 'Mgg 2', inH: 1, outH: 0 },
    { label: 'Mgg 3', inH: 2, outH: 1 },
    { label: 'Mgg 4', inH: 1, outH: 0 }
  ]
};

const RAKA_PROFILE_DATA = {
  id: 'raka',
  updatedAt: '2026-12-20T18:10:00.000Z',
  user: {
    id: 'raka',
    name: 'Raka Wijaya',
    firstName: 'Raka',
    email: 'raka.wijaya@student.example.com',
    major: 'S1 Informatika',
    university: 'Telkom University',
    semester: 'Sem 6',
    bio: 'Aktif ngoding frontend & React. Tertarik banget tuker skill dengan Python dasar buat olah data skripsi.',
    avatar: 'assets/avatars/raka.svg',
    rating: 4.8,
    teachCount: 12,
    balanceHours: 2.0,
    totalTeach: 12,
    totalLearn: 5,
    isOpenSlot: false,
    skillsTeach: ['React & JS', 'Git Workflow'],
    skillsSeek: ['Python Dasar', 'Excel & SQL'],
    badges: [
      { id: 'rb1', icon: 'bolt', label: 'Code Ninja', tone: 'lime' },
      { id: 'rb2', icon: 'clock', label: '12 Jam Berbagi', tone: 'lavender' }
    ],
    availability: {
      'Sen': ['19:00'],
      'Sel': ['19:00'],
      'Rab': ['16:00', '19:00'],
      'Kam': ['10:00', '19:00'],
      'Jum': [],
      'Sab': ['10:00']
    },
    portfolios: [
      { id: 'rp1', title: 'Portal UKM Web App', category: 'React & JS', type: 'desktop', desc: 'Website pendaftaran anggota UKM dengan filter realtime.' },
      { id: 'rp2', title: 'Mobile Tracker Tugas', category: 'JavaScript', type: 'phone', desc: 'Progressive web app untuk mengatur target belajar mingguan.' }
    ]
  },
  savedPartnerIds: ['nabil', 'deva'],
  sessions: [
    {
      id: 'rses-1',
      status: 'upcoming',
      featured: true,
      role: 'murid',
      topic: 'Python Dasar untuk Data',
      partnerId: 'nabil',
      partnerName: 'Nabil Wijaya',
      partnerAvatar: 'assets/avatars/nabil.svg',
      badgeLeft: 'Terkonfirmasi',
      badgeLeftTone: 'soft',
      method: 'Kampus',
      scheduleText: 'Kamis, 25 Des • 19:00 • Perpus Kampus',
      locationOrLink: 'Perpustakaan Pusat Lt. 3, Ruang Diskusi B',
      hours: 1,
      ratingGiven: null
    }
  ],
  transactions: [
    { id: 'rtx-1', title: 'Ngajar React Hooks', partner: 'bareng Deva', date: '16 Des', delta: 1, type: 'in', tone: 'lime' },
    { id: 'rtx-2', title: 'Belajar SQL Join', partner: 'bareng Nabil', date: '11 Des', delta: -1, type: 'out', tone: 'coral' }
  ],
  reviews: [
    { id: 'rrv-1', from: 'Deva Kusuma', avatar: 'assets/avatars/deva.svg', rating: 5, date: '16 Des', text: 'State management React akhirnya masuk akal! Makasih Raka.' }
  ],
  notifications: [
    { id: 'rn1', title: 'Jadwal Kamis • 19:00', body: 'Python Dasar untuk Data di Perpus Lt. 3.', time: 'Kemarin', unread: true }
  ],
  chats: {
    nabil: [
      { from: 'them', text: 'Kamis bawa dataset contoh buat latihan Pandas ya!', time: 'Kemarin' }
    ]
  },
  weeklyChart: [
    { label: 'Mgg 1', inH: 1, outH: 1 },
    { label: 'Mgg 2', inH: 1, outH: 0 },
    { label: 'Mgg 3', inH: 1, outH: 1 },
    { label: 'Mgg 4', inH: 0, outH: 0 }
  ]
};

const DEFAULT_STATE = {
  route: 'explore', // explore | partner | sessions | wallet | profile
  selectedPartnerId: 'nadia',
  activeProfileId: 'zaki',
  explore: {
    query: '',
    category: 'Semua',
    methodFilter: 'Semua', // Semua | Online | Kampus
    minRating: 0,
    sortBy: 'match', // match | rating | sessions
    onlySaved: false
  },
  sessionsTab: 'upcoming', // upcoming | pending | done
  walletFilter: 'all', // all | in | out
  bookingDraft: {
    method: 'Online (GMeet)',
    date: 'Sel 23',
    time: '16:00'
  },
  mobilePreview: false,
  profiles: [
    ZAKI_PROFILE_DATA,
    NADIA_PROFILE_DATA,
    RAKA_PROFILE_DATA
  ],
  savedPartnerIds: ZAKI_PROFILE_DATA.savedPartnerIds,
  user: ZAKI_PROFILE_DATA.user,
  partners: [
    {
      id: 'winda',
      name: 'Winda Puspa',
      shortName: 'Winda',
      major: 'S1 Sistem Informasi',
      semester: 'Sem 5',
      avatar: 'assets/avatars/winda.svg',
      rating: 4.9,
      sessionsDone: 14,
      match: 98,
      mode: 'Online / Kampus',
      modeKey: 'Both',
      category: 'UI/UX',
      featured: true,
      cardTheme: 'lavender',
      bio: 'Suka bikin wireframe rapi dan eksplorasi komponen Figma. Siap nemenin belajar dari dasar sampai auto layout!',
      teachShort: 'Figma',
      seekShort: 'Python',
      skillsTeach: ['Figma', 'Auto Layout', 'Design System'],
      skillsSeek: ['Python', 'SQL Dasar'],
      availableDates: ['Sen 22', 'Sel 23', 'Rab 24', 'Kam 25'],
      availableTimes: ['13:00', '16:00', '19:00'],
      portfolios: [
        { id: 'wp1', title: 'Redesign App Kampus', type: 'phone', desc: 'Revamp jadwal kuliah & presensi mahasiswa dengan navigasi lebih ringkas.' },
        { id: 'wp2', title: 'Mini Design System', type: 'desktop', desc: 'Token warna, spacing, dan komponen tombol siap pakai di Figma.' }
      ]
    },
    {
      id: 'nadia',
      name: 'Nadia Putri',
      shortName: 'Nadia',
      major: 'S1 Sistem Informasi',
      semester: 'Sem 5',
      avatar: 'assets/avatars/nadia.svg',
      rating: 4.9,
      sessionsDone: 18,
      match: 96,
      mode: 'Online / Kampus',
      modeKey: 'Both',
      category: 'UI/UX',
      featured: true,
      cardTheme: 'white',
      bio: 'Anak UKM Ristek, hobi ngoprek Figma & design system. Santai banget kalau ngajar dari nol.',
      teachShort: 'Figma Auto Layout',
      seekShort: 'Python Dasar',
      skillsTeach: ['Figma Auto Layout', 'Prototyping'],
      skillsSeek: ['Python Dasar', 'Excel Pivot'],
      availableDates: ['Sen 22', 'Sel 23', 'Rab 24', 'Kam 25'],
      availableTimes: ['13:00', '16:00', '19:00'],
      portfolios: [
        { id: 'np1', title: 'Redesign App Kampus', type: 'phone', desc: 'Eksplorasi UI baru untuk jadwal kuliah dan notifikasi tugas harian.' },
        { id: 'np2', title: 'UI Kit Mini', type: 'desktop', desc: 'Komponen web modern bergaya Neo-Brutalist dengan auto-layout penuh.' }
      ]
    },
    {
      id: 'raka',
      name: 'Raka Wijaya',
      shortName: 'Raka',
      major: 'S1 Informatika',
      semester: 'Sem 6',
      avatar: 'assets/avatars/raka.svg',
      rating: 4.8,
      sessionsDone: 12,
      match: 94,
      mode: 'Online',
      modeKey: 'Online',
      category: 'Ngoding',
      featured: true,
      cardTheme: 'white',
      bio: 'Aktif ngoding frontend & React. Tertarik banget tuker skill dengan Python dasar buat olah data skripsi.',
      teachShort: 'React & JS',
      seekShort: 'Python Dasar',
      skillsTeach: ['React & JS', 'Git Workflow'],
      skillsSeek: ['Python Dasar', 'Excel & SQL'],
      availableDates: ['Sen 22', 'Sel 23', 'Rab 24', 'Kam 25'],
      availableTimes: ['10:00', '16:00', '19:00'],
      portfolios: [
        { id: 'rp1', title: 'Portal UKM Web App', type: 'desktop', desc: 'Website pendaftaran anggota UKM dengan filter realtime.' },
        { id: 'rp2', title: 'Mobile Tracker Tugas', type: 'phone', desc: 'Progressive web app untuk mengatur target belajar mingguan.' }
      ]
    },
    {
      id: 'nabil',
      name: 'Nabil Wijaya',
      shortName: 'Nabil',
      major: 'S1 Informatika',
      semester: 'Sem 5',
      avatar: 'assets/avatars/nabil.svg',
      rating: 4.8,
      sessionsDone: 11,
      match: 91,
      mode: 'Online',
      modeKey: 'Online',
      category: 'Ngoding',
      featured: false,
      cardTheme: 'white',
      bio: 'Suka bahas algoritma, SQL, dan automasi Python. Lagi cari partner buat latihan IELTS Speaking santai.',
      teachShort: 'Python & SQL',
      seekShort: 'IELTS Speaking',
      skillsTeach: ['Python & SQL', 'FastAPI Dasar'],
      skillsSeek: ['IELTS Speaking', 'Public Speaking'],
      availableDates: ['Sen 22', 'Sel 23', 'Rab 24', 'Kam 25'],
      availableTimes: ['13:00', '16:00', '19:00'],
      portfolios: [
        { id: 'nb1', title: 'Query Optimasi Kampus', type: 'chart', desc: 'Studi kasus query agregasi cepat untuk ribuan data presensi.' }
      ]
    },
    {
      id: 'deva',
      name: 'Deva Kusuma',
      shortName: 'Deva',
      major: 'S1 Manajemen',
      semester: 'Sem 4',
      avatar: 'assets/avatars/deva.svg',
      rating: 4.9,
      sessionsDone: 9,
      match: 89,
      mode: 'Kampus',
      modeKey: 'Kampus',
      category: 'Data',
      featured: false,
      cardTheme: 'white',
      bio: 'Senang bikin laporan bisnis jadi rapi pakai Excel Pivot & Power Query. Sering nongkrong di Perpus Lantai 3!',
      teachShort: 'Excel Pivot',
      seekShort: 'Public Speaking',
      skillsTeach: ['Excel Pivot', 'Analisis Bisnis'],
      skillsSeek: ['Public Speaking', 'Python Dasar'],
      availableDates: ['Sen 22', 'Sel 23', 'Rab 24', 'Kam 25'],
      availableTimes: ['13:00', '15:00', '19:00'],
      portfolios: [
        { id: 'dv1', title: 'Dashboard Penjualan Kantin', type: 'chart', desc: 'Visualisasi tren penjualan bulanan dengan Pivot Table otomatis.' }
      ]
    },
    {
      id: 'sinta',
      name: 'Sinta Lestari',
      shortName: 'Sinta',
      major: 'S1 Ilmu Komunikasi',
      semester: 'Sem 4',
      avatar: 'assets/avatars/sinta.svg',
      rating: 4.9,
      sessionsDone: 10,
      match: 88,
      mode: 'Online / Kampus',
      modeKey: 'Both',
      category: 'Bahasa',
      featured: false,
      cardTheme: 'white',
      bio: 'Debater & tutor speaking santai. Bisa bantu mock interview, IELTS Speaking, atau presentasi pitching!',
      teachShort: 'IELTS Speaking',
      seekShort: 'Excel Pivot',
      skillsTeach: ['IELTS Speaking', 'Public Speaking'],
      skillsSeek: ['Excel Pivot', 'Git & GitHub'],
      availableDates: ['Sen 22', 'Sel 23', 'Rab 24', 'Kam 25'],
      availableTimes: ['13:00', '16:00', '20:00'],
      portfolios: [
        { id: 'sn1', title: 'Panduan Speaking Part 2', type: 'desktop', desc: 'Template struktur jawaban 2 menit agar lebih natural dan terarah.' }
      ]
    },
    {
      id: 'bima',
      name: 'Bima Saputra',
      shortName: 'Bima',
      major: 'S1 Sains Data',
      semester: 'Sem 5',
      avatar: 'assets/avatars/bima.svg',
      rating: 4.7,
      sessionsDone: 8,
      match: 86,
      mode: 'Online',
      modeKey: 'Online',
      category: 'Data',
      featured: false,
      cardTheme: 'white',
      bio: 'Penggemar visualisasi data & Pandas. Lagi semangat belajar UI/UX Figma buat desain portfolio.',
      teachShort: 'Statistika & Pandas',
      seekShort: 'UI/UX Figma',
      skillsTeach: ['Statistika', 'Pandas Python'],
      skillsSeek: ['UI/UX Figma', 'IELTS Speaking'],
      availableDates: ['Sen 22', 'Sel 23', 'Rab 24', 'Kam 25'],
      availableTimes: ['13:00', '16:00', '19:00'],
      portfolios: [
        { id: 'bm1', title: 'Eksplorasi Data Beasiswa', type: 'chart', desc: 'Analisis faktor penerimaan beasiswa dengan visualisasi jelas.' }
      ]
    },
    {
      id: 'aulia',
      name: 'Aulia Rahman',
      shortName: 'Aulia',
      major: 'S1 DKV',
      semester: 'Sem 6',
      avatar: 'assets/avatars/aulia.svg',
      rating: 4.8,
      sessionsDone: 15,
      match: 85,
      mode: 'Kampus',
      modeKey: 'Kampus',
      category: 'UI/UX',
      featured: false,
      cardTheme: 'white',
      bio: 'Anak DKV yang suka bikin identitas visual & UI poster. Pengen belajar dasar web dan Git biar bisa collab sama dev.',
      teachShort: 'Branding & UI',
      seekShort: 'Git & GitHub',
      skillsTeach: ['Branding & UI', 'Ilustrasi Vektor'],
      skillsSeek: ['Git & GitHub', 'Python Dasar'],
      availableDates: ['Sen 22', 'Sel 23', 'Rab 24', 'Kam 25'],
      availableTimes: ['10:00', '13:00', '16:00'],
      portfolios: [
        { id: 'au1', title: 'Poster Fest Kampus 2026', type: 'phone', desc: 'Koleksi aset visual bergaya Neo-Brutalist untuk acara tahunan.' }
      ]
    }
  ],
  sessions: ZAKI_PROFILE_DATA.sessions,
  transactions: ZAKI_PROFILE_DATA.transactions,
  reviews: ZAKI_PROFILE_DATA.reviews,
  notifications: ZAKI_PROFILE_DATA.notifications,
  chats: ZAKI_PROFILE_DATA.chats,
  weeklyChart: ZAKI_PROFILE_DATA.weeklyChart
};
