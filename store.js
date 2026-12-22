/* ==========================================================================
   State Management, Multi-Profile System, localStorage Persistence & Helpers
   ========================================================================== */

const STORAGE_KEY = 'tukarbisa_web_state_v2';
const LEGACY_STORAGE_KEY = 'tukarbisa_web_state_v1';
const SAFE_AVATAR_SVG_RE = /^assets\/avatars\/[a-z0-9_-]+\.svg$/i;
const SAFE_AVATAR_DATA_RE = /^data:image\/(png|jpeg|jpg|webp|gif);base64,[A-Za-z0-9+/=]+$/i;

function clone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function isSafeAvatarSrc(src) {
  if (typeof src !== 'string') return false;
  const trimmed = src.trim();
  return SAFE_AVATAR_SVG_RE.test(trimmed) || SAFE_AVATAR_DATA_RE.test(trimmed);
}

function sanitizeAvatarSrc(src, fallback = 'assets/avatars/zaki.svg') {
  return isSafeAvatarSrc(src) ? src.trim() : fallback;
}

function isValidEmail(email) {
  const clean = String(email || '').trim();
  if (!clean) return true; // opsional
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(clean);
}

function formatUpdatedAt(iso) {
  if (!iso) return 'Belum pernah diperbarui';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return 'Belum pernah diperbarui';
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  return `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}, ${hh}:${mm}`;
}

function sanitizeProfileEntry(raw, fallbackId) {
  const id = String(raw && raw.id ? raw.id : (fallbackId || ('usr-' + Date.now()))).replace(/[^a-zA-Z0-9_-]/g, '');
  const safeId = id || ('usr-' + Date.now());
  const rawUser = (raw && raw.user && typeof raw.user === 'object') ? raw.user : {};
  const name = String(rawUser.name || 'Mahasiswa Baru').trim().slice(0, 50) || 'Mahasiswa Baru';
  const firstName = String(rawUser.firstName || name.split(/\s+/)[0] || 'Kamu').trim().slice(0, 24);

  const defaultAvail = { 'Sen': [], 'Sel': [], 'Rab': [], 'Kam': [], 'Jum': [], 'Sab': [] };
  const avail = (rawUser.availability && typeof rawUser.availability === 'object')
    ? { ...defaultAvail, ...clone(rawUser.availability) }
    : clone(defaultAvail);

  const user = {
    id: safeId,
    name,
    firstName,
    email: String(rawUser.email || '').trim().slice(0, 80),
    major: String(rawUser.major || 'S1 Umum').trim().slice(0, 50) || 'S1 Umum',
    university: String(rawUser.university || 'Telkom University').trim().slice(0, 60) || 'Telkom University',
    semester: String(rawUser.semester || 'Sem 5').trim().slice(0, 16) || 'Sem 5',
    bio: String(rawUser.bio || '').trim().slice(0, 180),
    avatar: sanitizeAvatarSrc(rawUser.avatar),
    rating: Number.isFinite(Number(rawUser.rating)) ? Number(rawUser.rating) : 5.0,
    teachCount: Math.max(0, Number(rawUser.teachCount) || 0),
    balanceHours: Math.max(0, Number.isFinite(Number(rawUser.balanceHours)) ? Number(rawUser.balanceHours) : 1.0),
    totalTeach: Math.max(0, Number(rawUser.totalTeach) || 0),
    totalLearn: Math.max(0, Number(rawUser.totalLearn) || 0),
    isOpenSlot: typeof rawUser.isOpenSlot === 'boolean' ? rawUser.isOpenSlot : true,
    skillsTeach: Array.isArray(rawUser.skillsTeach) ? rawUser.skillsTeach.map((s) => String(s).trim()).filter(Boolean).slice(0, 20) : [],
    skillsSeek: Array.isArray(rawUser.skillsSeek) ? rawUser.skillsSeek.map((s) => String(s).trim()).filter(Boolean).slice(0, 20) : [],
    badges: Array.isArray(rawUser.badges) ? clone(rawUser.badges) : [{ id: 'b-new-' + safeId, icon: 'clock', label: 'Anggota Baru', tone: 'lime' }],
    availability: avail,
    portfolios: Array.isArray(rawUser.portfolios) ? clone(rawUser.portfolios) : []
  };

  const defaultChart = [
    { label: 'Mgg 1', inH: 0, outH: 0 },
    { label: 'Mgg 2', inH: 0, outH: 0 },
    { label: 'Mgg 3', inH: 0, outH: 0 },
    { label: 'Mgg 4', inH: 1, outH: 0 }
  ];

  return {
    id: safeId,
    updatedAt: raw && raw.updatedAt ? String(raw.updatedAt) : new Date().toISOString(),
    user,
    savedPartnerIds: Array.isArray(raw && raw.savedPartnerIds) ? clone(raw.savedPartnerIds) : [],
    sessions: Array.isArray(raw && raw.sessions) ? clone(raw.sessions) : [],
    transactions: Array.isArray(raw && raw.transactions) ? clone(raw.transactions) : [],
    reviews: Array.isArray(raw && raw.reviews) ? clone(raw.reviews) : [],
    notifications: Array.isArray(raw && raw.notifications) ? clone(raw.notifications) : [],
    chats: (raw && raw.chats && typeof raw.chats === 'object' && !Array.isArray(raw.chats)) ? clone(raw.chats) : {},
    weeklyChart: Array.isArray(raw && raw.weeklyChart) && raw.weeklyChart.length === 4 ? clone(raw.weeklyChart) : defaultChart
  };
}

function hydrateStateFromProfile(target, profile) {
  target.activeProfileId = profile.id;
  target.user = clone(profile.user);
  target.savedPartnerIds = clone(profile.savedPartnerIds);
  target.sessions = clone(profile.sessions);
  target.transactions = clone(profile.transactions);
  target.reviews = clone(profile.reviews);
  target.notifications = clone(profile.notifications);
  target.chats = clone(profile.chats);
  target.weeklyChart = clone(profile.weeklyChart);
}

function ensureProfilesStructure(st) {
  if (!Array.isArray(st.profiles) || st.profiles.length === 0) {
    st.profiles = clone(DEFAULT_STATE.profiles);
  }
  st.profiles = st.profiles.map((p, idx) => sanitizeProfileEntry(p, `usr-${idx + 1}`));

  let active = st.profiles.find((p) => p.id === st.activeProfileId);
  if (!active) {
    active = st.profiles[0];
    st.activeProfileId = active.id;
  }

  // Ensure active workspace fields reflect sanitized user & safe avatars
  st.user = sanitizeProfileEntry({ id: active.id, user: st.user || active.user }, active.id).user;
  if (!Array.isArray(st.savedPartnerIds)) st.savedPartnerIds = clone(active.savedPartnerIds);
  if (!Array.isArray(st.sessions)) st.sessions = clone(active.sessions);
  if (!Array.isArray(st.transactions)) st.transactions = clone(active.transactions);
  if (!Array.isArray(st.reviews)) st.reviews = clone(active.reviews);
  if (!Array.isArray(st.notifications)) st.notifications = clone(active.notifications);
  if (!st.chats || typeof st.chats !== 'object') st.chats = clone(active.chats);
  if (!Array.isArray(st.weeklyChart) || st.weeklyChart.length !== 4) st.weeklyChart = clone(active.weeklyChart);

  // Guard partner selection from pointing to active self
  if (st.selectedPartnerId === st.activeProfileId) {
    const other = (st.partners || []).find((p) => p.id !== st.activeProfileId);
    if (other) st.selectedPartnerId = other.id;
  }
}

function syncActiveProfileFromState() {
  if (!Array.isArray(state.profiles) || state.profiles.length === 0) return;
  const idx = state.profiles.findIndex((p) => p.id === state.activeProfileId);
  if (idx === -1) return;
  state.profiles[idx] = {
    ...state.profiles[idx],
    id: state.activeProfileId,
    user: clone({ ...state.user, id: state.activeProfileId, avatar: sanitizeAvatarSrc(state.user.avatar) }),
    savedPartnerIds: clone(state.savedPartnerIds),
    sessions: clone(state.sessions),
    transactions: clone(state.transactions),
    reviews: clone(state.reviews),
    notifications: clone(state.notifications),
    chats: clone(state.chats),
    weeklyChart: clone(state.weeklyChart)
  };
}

function syncPartnerMirrorFromUser(userObj) {
  const partner = state.partners.find((p) => p.id === userObj.id);
  if (!partner) return;
  partner.name = userObj.name;
  partner.shortName = userObj.firstName;
  partner.major = userObj.major;
  partner.semester = userObj.semester || partner.semester;
  partner.bio = userObj.bio || partner.bio;
  partner.avatar = sanitizeAvatarSrc(userObj.avatar, partner.avatar);
}

function loadState() {
  try {
    const rawV2 = localStorage.getItem(STORAGE_KEY);
    if (rawV2) {
      const parsed = JSON.parse(rawV2);
      const merged = {
        ...clone(DEFAULT_STATE),
        ...parsed,
        explore: { ...clone(DEFAULT_STATE.explore), ...(parsed.explore || {}) },
        bookingDraft: { ...clone(DEFAULT_STATE.bookingDraft), ...(parsed.bookingDraft || {}) }
      };
      ensureProfilesStructure(merged);
      return merged;
    }

    // Seamless migration from v1 single-profile state if present
    const rawV1 = localStorage.getItem(LEGACY_STORAGE_KEY);
    if (rawV1) {
      const old = JSON.parse(rawV1);
      const migrated = clone(DEFAULT_STATE);
      migrated.explore = { ...clone(DEFAULT_STATE.explore), ...(old.explore || {}) };
      migrated.bookingDraft = { ...clone(DEFAULT_STATE.bookingDraft), ...(old.bookingDraft || {}) };
      migrated.sessionsTab = old.sessionsTab || 'upcoming';
      migrated.walletFilter = old.walletFilter || 'all';
      migrated.mobilePreview = !!old.mobilePreview;
      migrated.profiles[0] = sanitizeProfileEntry({
        id: 'zaki',
        updatedAt: new Date().toISOString(),
        user: { ...clone(ZAKI_PROFILE_DATA.user), ...(old.user || {}), id: 'zaki' },
        savedPartnerIds: old.savedPartnerIds || ZAKI_PROFILE_DATA.savedPartnerIds,
        sessions: old.sessions || ZAKI_PROFILE_DATA.sessions,
        transactions: old.transactions || ZAKI_PROFILE_DATA.transactions,
        reviews: old.reviews || ZAKI_PROFILE_DATA.reviews,
        notifications: old.notifications || ZAKI_PROFILE_DATA.notifications,
        chats: old.chats || ZAKI_PROFILE_DATA.chats,
        weeklyChart: old.weeklyChart || ZAKI_PROFILE_DATA.weeklyChart
      }, 'zaki');
      hydrateStateFromProfile(migrated, migrated.profiles[0]);
      ensureProfilesStructure(migrated);
      return migrated;
    }
  } catch (e) {
    console.warn('Gagal memuat state dari localStorage:', e);
  }
  const fresh = clone(DEFAULT_STATE);
  ensureProfilesStructure(fresh);
  return fresh;
}

let state = loadState();

function saveState() {
  try {
    syncActiveProfileFromState();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch (e) {
    console.warn('Gagal menyimpan state ke localStorage:', e);
    if (e && (e.name === 'QuotaExceededError' || e.code === 22)) {
      showToast('Penyimpanan browser penuh! Coba pakai avatar SVG atau hapus profil lama.', 'coral');
    } else {
      showToast('Gagal menyimpan perubahan ke browser.', 'coral');
    }
    return false;
  }
}

function getActiveProfile() {
  return state.profiles.find((p) => p.id === state.activeProfileId) || state.profiles[0];
}

function getProfileById(id) {
  return state.profiles.find((p) => p.id === id) || null;
}

function switchProfile(profileId) {
  if (profileId === state.activeProfileId) {
    closeOverlay(true);
    return;
  }
  const target = getProfileById(profileId);
  if (!target) return;

  // Save current workspace first so zero changes are lost
  syncActiveProfileFromState();

  // Switch & hydrate target workspace
  hydrateStateFromProfile(state, target);

  // If viewing own partner card after switch, go back to explore
  if (state.route === 'partner' && state.selectedPartnerId === state.activeProfileId) {
    state.route = 'explore';
  }
  if (state.selectedPartnerId === state.activeProfileId) {
    const other = state.partners.find((p) => p.id !== state.activeProfileId);
    if (other) state.selectedPartnerId = other.id;
  }
  state.explore.onlySaved = false;

  const slot = document.getElementById('notif-popover-slot');
  if (slot) slot.innerHTML = '';

  saveState();
  closeOverlay(true);
  renderApp();
  showToast(`Aktif sebagai ${state.user.name}!`, 'lime');
}

function updateProfileById(profileId, updates) {
  const isCurrent = profileId === state.activeProfileId;
  const profile = getProfileById(profileId);
  if (!profile) return false;

  const nowIso = new Date().toISOString();
  const fullName = String(updates.name || '').trim().slice(0, 50);
  const firstName = fullName.split(/\s+/)[0] || 'Kamu';

  const patchedUser = {
    ...(isCurrent ? state.user : profile.user),
    name: fullName,
    firstName,
    email: String(updates.email || '').trim().slice(0, 80),
    major: String(updates.major || '').trim().slice(0, 50),
    university: String(updates.university || '').trim().slice(0, 60),
    semester: String(updates.semester || 'Sem 5').trim().slice(0, 16),
    bio: String(updates.bio || '').trim().slice(0, 180),
    avatar: sanitizeAvatarSrc(updates.avatar, profile.user.avatar)
  };

  if (isCurrent) {
    state.user = patchedUser;
    profile.user = clone(patchedUser);
    profile.updatedAt = nowIso;
  } else {
    profile.user = clone(patchedUser);
    profile.updatedAt = nowIso;
  }

  syncPartnerMirrorFromUser(patchedUser);
  const saved = saveState();
  if (saved) {
    renderApp();
    showToast(`Profil ${firstName} berhasil disimpan!`, 'lime');
  }
  return saved;
}

function createNewProfile(data) {
  syncActiveProfileFromState();
  const id = 'usr-' + Date.now();
  const fullName = String(data.name || '').trim().slice(0, 50);
  const firstName = fullName.split(/\s+/)[0] || 'Kamu';
  const nowIso = new Date().toISOString();

  const newProfile = sanitizeProfileEntry({
    id,
    updatedAt: nowIso,
    user: {
      id,
      name: fullName,
      firstName,
      email: String(data.email || '').trim().slice(0, 80),
      major: String(data.major || 'S1 Sistem Informasi').trim().slice(0, 50),
      university: String(data.university || 'Telkom University').trim().slice(0, 60),
      semester: String(data.semester || 'Sem 1').trim().slice(0, 16),
      bio: String(data.bio || 'Halo! Aku baru gabung TukarBisa dan siap tukar skill bareng teman kampus.').trim().slice(0, 180),
      avatar: sanitizeAvatarSrc(data.avatar, 'assets/avatars/zaki.svg'),
      rating: 5.0,
      teachCount: 0,
      balanceHours: 1.0,
      totalTeach: 0,
      totalLearn: 0,
      isOpenSlot: true,
      skillsTeach: [],
      skillsSeek: [],
      badges: [{ id: 'b-new-' + id, icon: 'clock', label: 'Bonus 1 Jam', tone: 'lime' }],
      availability: { 'Sen': ['16:00'], 'Sel': [], 'Rab': ['16:00'], 'Kam': [], 'Jum': [], 'Sab': [] },
      portfolios: []
    },
    savedPartnerIds: [],
    sessions: [],
    transactions: [
      { id: 'tx-bonus-' + Date.now(), title: 'Bonus User Baru', partner: 'TukarBisa', date: 'Hari Ini', delta: 1, type: 'in', tone: 'lavender' }
    ],
    reviews: [],
    notifications: [
      { id: 'n-welcome-' + Date.now(), title: 'Selamat datang di TukarBisa! 🎉', body: `Halo ${firstName}, kamu mendapat bonus awal +1 Jam Time Pass untuk mulai belajar.`, time: 'Baru saja', unread: true }
    ],
    chats: {},
    weeklyChart: [
      { label: 'Mgg 1', inH: 0, outH: 0 },
      { label: 'Mgg 2', inH: 0, outH: 0 },
      { label: 'Mgg 3', inH: 0, outH: 0 },
      { label: 'Mgg 4', inH: 1, outH: 0 }
    ]
  }, id);

  state.profiles.push(newProfile);
  hydrateStateFromProfile(state, newProfile);
  state.explore.onlySaved = false;
  if (state.route === 'partner' && state.selectedPartnerId === state.activeProfileId) {
    state.route = 'profile';
  }
  const saved = saveState();
  closeOverlay(true);
  renderApp();
  if (saved) {
    showToast(`Profil "${fullName}" dibuat (+1 Jam bonus)!`, 'lime');
  }
}

function deleteProfileById(profileId) {
  if (state.profiles.length <= 1) {
    showToast('Minimal harus tersisa 1 profil aktif!', 'coral');
    return false;
  }
  const idx = state.profiles.findIndex((p) => p.id === profileId);
  if (idx === -1) return false;
  const removedName = state.profiles[idx].user.name;
  state.profiles.splice(idx, 1);

  if (state.activeProfileId === profileId) {
    hydrateStateFromProfile(state, state.profiles[0]);
    if (state.route === 'partner' && state.selectedPartnerId === state.activeProfileId) {
      state.route = 'explore';
    }
  }
  saveState();
  renderApp();
  showToast(`Profil "${removedName}" dihapus`);
  return true;
}

function compressAvatarFile(file, onSuccess, onError) {
  if (!file) return;
  const allowed = ['image/png', 'image/jpeg', 'image/webp'];
  if (!allowed.includes(file.type)) {
    onError('Format file harus PNG, JPG, atau WebP.');
    return;
  }
  if (file.size > 5 * 1024 * 1024) {
    onError('Ukuran foto maksimal 5 MB.');
    return;
  }
  const reader = new FileReader();
  reader.onerror = () => onError('Gagal membaca file gambar.');
  reader.onload = (ev) => {
    const img = new Image();
    img.onerror = () => onError('File gambar rusak atau tidak didukung.');
    img.onload = () => {
      try {
        const size = 240;
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        const side = Math.min(img.width, img.height);
        const sx = (img.width - side) / 2;
        const sy = (img.height - side) / 2;
        ctx.drawImage(img, sx, sy, side, side, 0, 0, size, size);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.82);
        if (!isSafeAvatarSrc(dataUrl)) {
          onError('Hasil konversi gambar tidak valid.');
          return;
        }
        onSuccess(dataUrl);
      } catch (err) {
        onError('Gagal memproses foto profil.');
      }
    };
    img.src = ev.target.result;
  };
  reader.readAsDataURL(file);
}

function exportProfilesJson(scope = 'all') {
  syncActiveProfileFromState();
  const active = getActiveProfile();
  const list = scope === 'single' && active ? [active] : state.profiles;
  const payload = {
    app: 'TukarBisa',
    version: 2,
    scope,
    exportedAt: new Date().toISOString(),
    activeProfileId: scope === 'single' && active ? active.id : state.activeProfileId,
    profiles: list
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = scope === 'single' && active
    ? `tukarbisa-profil-${active.id}.json`
    : 'tukarbisa-semua-profil.json';
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  showToast(
    scope === 'single' ? `File profil ${active.user.firstName} diunduh (.json)!` : `${list.length} profil diekspor ke file (.json)!`,
    'lime'
  );
}

function importProfilesJson(file, mode = 'merge', onDone) {
  if (!file) return;
  if (file.size > 8 * 1024 * 1024) {
    showToast('Ukuran file JSON terlalu besar (maks 8 MB).', 'coral');
    return;
  }
  const reader = new FileReader();
  reader.onerror = () => showToast('Gagal membaca file JSON.', 'coral');
  reader.onload = (ev) => {
    try {
      const parsed = JSON.parse(String(ev.target.result || ''));
      const incoming = Array.isArray(parsed)
        ? parsed
        : (parsed && Array.isArray(parsed.profiles) ? parsed.profiles : null);

      if (!incoming || incoming.length === 0) {
        showToast('Format file tidak sesuai (tidak ditemukan data profil).', 'coral');
        return;
      }

      const sanitized = incoming.map((item, i) => sanitizeProfileEntry(item, `imp-${Date.now()}-${i}`));
      syncActiveProfileFromState();

      if (mode === 'replace') {
        state.profiles = sanitized;
        const preferredId = parsed && parsed.activeProfileId;
        const chosen = state.profiles.find((p) => p.id === preferredId) || state.profiles[0];
        hydrateStateFromProfile(state, chosen);
      } else {
        sanitized.forEach((p) => {
          const existingIdx = state.profiles.findIndex((x) => x.id === p.id);
          if (existingIdx >= 0) {
            state.profiles[existingIdx] = p;
            if (p.id === state.activeProfileId) {
              hydrateStateFromProfile(state, p);
            }
          } else {
            state.profiles.push(p);
          }
          syncPartnerMirrorFromUser(p.user);
        });
      }

      // Update partner mirrors for all loaded profiles
      state.profiles.forEach((p) => syncPartnerMirrorFromUser(p.user));
      ensureProfilesStructure(state);

      if (saveState()) {
        renderApp();
        showToast(
          mode === 'replace'
            ? `Berhasil memulihkan ${sanitized.length} profil dari file!`
            : `Berhasil mengimpor ${sanitized.length} profil (digabung)!`,
          'lime'
        );
        if (typeof onDone === 'function') onDone();
      }
    } catch (err) {
      console.warn('Impor JSON gagal:', err);
      showToast('File JSON tidak valid atau rusak!', 'coral');
    }
  };
  reader.readAsText(file);
}

function resetAllData() {
  state = clone(DEFAULT_STATE);
  ensureProfilesStructure(state);
  saveState();
  showToast('Data demo berhasil direset ke awal!', 'lime');
  renderApp();
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatHours(num) {
  const n = Number(num) || 0;
  return Number.isInteger(n) ? `${n} Jam` : `${n.toFixed(1)} Jam`;
}

function getPartnerById(id) {
  return state.partners.find((p) => p.id === id) || state.partners.find((p) => p.id !== state.activeProfileId) || state.partners[0];
}

function getUpcomingCount() {
  return state.sessions.filter((s) => s.status === 'upcoming').length;
}

function getUnreadNotifCount() {
  return state.notifications.filter((n) => n.unread).length;
}

function addNotification(title, body) {
  state.notifications.unshift({
    id: 'n-' + Date.now(),
    title,
    body,
    time: 'Baru saja',
    unread: true
  });
  saveState();
}

function getFilteredPartners() {
  const { query, category, methodFilter, minRating, sortBy, onlySaved } = state.explore;
  const q = (query || '').trim().toLowerCase();

  let list = state.partners.filter((p) => {
    if (p.id === state.activeProfileId) return false; // Sembunyikan profil sendiri dari Eksplor
    if (onlySaved && !state.savedPartnerIds.includes(p.id)) return false;
    if (category !== 'Semua' && p.category !== category) return false;
    if (methodFilter === 'Online' && p.modeKey === 'Kampus') return false;
    if (methodFilter === 'Kampus' && p.modeKey === 'Online') return false;
    if (minRating > 0 && p.rating < minRating) return false;
    if (q) {
      const hay = [
        p.name, p.major, p.bio, p.category, p.mode,
        ...p.skillsTeach, ...p.skillsSeek
      ].join(' ').toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  if (sortBy === 'rating') list.sort((a, b) => b.rating - a.rating);
  else if (sortBy === 'sessions') list.sort((a, b) => b.sessionsDone - a.sessionsDone);
  else list.sort((a, b) => b.match - a.match);

  return list;
}

function showToast(message, tone = 'dark') {
  const stack = document.getElementById('toast-stack');
  if (!stack) return;
  const el = document.createElement('div');
  el.className = `toast ${tone}`;
  el.innerHTML = `${tone === 'lime' ? Icons.check(16) : Icons.bolt(15)}<span>${escapeHtml(message)}</span>`;
  stack.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(10px)';
    el.style.transition = 'all 180ms ease';
    setTimeout(() => el.remove(), 200);
  }, 2800);
}

function exportWalletCsv() {
  const rows = [
    ['Tanggal', 'Aktivitas', 'Partner', 'Tipe', 'Perubahan (Jam)'],
    ...state.transactions.map((t) => [
      t.date,
      t.title,
      t.partner,
      t.type === 'in' ? 'Masuk' : 'Keluar',
      t.delta > 0 ? `+${t.delta}` : `${t.delta}`
    ])
  ];
  const csv = rows.map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `riwayat-dompet-waktu-${state.activeProfileId}.csv`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  showToast('Riwayat Dompet Waktu diunduh (CSV)!', 'lime');
}
