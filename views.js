/* ==========================================================================
   View Renderers — All 5 TukarBisa Screens (Web Responsive + Exact UI Match)
   ========================================================================== */

/* ---------- 1. EKSPLOR ---------- */
function renderExploreView() {
  const categories = ['Semua', 'UI/UX', 'Ngoding', 'Data', 'Bahasa'];
  const allFiltered = getFilteredPartners();
  const featured = allFiltered.filter((p) => p.featured).slice(0, 4);
  const others = allFiltered.filter((p) => !featured.some((f) => f.id === p.id));
  const hasExtraFilter =
    state.explore.methodFilter !== 'Semua' ||
    state.explore.minRating > 0 ||
    state.explore.onlySaved ||
    state.explore.sortBy !== 'match';

  return `
    <section class="view-enter">
      <div class="page-header">
        <div>
          <h1 class="page-title">Halo, ${escapeHtml(state.user.firstName)} 👋</h1>
          <p class="page-subtitle">Mau barter skill apa hari ini?</p>
        </div>
        <button class="credit-pill" id="explore-credit-pill" title="Lihat Dompet Waktu">
          ${Icons.clock(16)}
          <span>${formatHours(state.user.balanceHours)}</span>
        </button>
      </div>

      <div class="search-row">
        <div class="search-bar">
          ${Icons.search(19)}
          <input
            type="text"
            id="explore-search-input"
            placeholder="Cari Figma, Python, IELTS..."
            value="${escapeHtml(state.explore.query)}"
          />
          <span class="kbd-hint desktop-only hide-in-mobile-preview">Ctrl K</span>
        </div>
        <button class="btn-icon dark" id="explore-filter-btn" aria-label="Filter partner" title="Filter lanjutan">
          ${Icons.sliders(19)}
          ${hasExtraFilter ? '<span class="icon-dot"></span>' : ''}
        </button>
      </div>

      <div class="pill-row" id="category-pill-row">
        ${categories.map((cat) => `
          <button class="filter-pill ${state.explore.category === cat ? 'active' : ''}" data-cat="${cat}">
            ${cat}
          </button>
        `).join('')}
        ${state.savedPartnerIds.length ? `
          <button class="filter-pill ${state.explore.onlySaved ? 'active' : ''}" id="quick-saved-pill">
            ${Icons.bookmark(13, state.explore.onlySaved)} Tersimpan (${state.savedPartnerIds.length})
          </button>
        ` : ''}
      </div>

      ${hasExtraFilter ? `
        <div class="active-filter-strip">
          <span>Filter aktif:</span>
          ${state.explore.methodFilter !== 'Semua' ? `<span class="badge badge-lavender">${state.explore.methodFilter}</span>` : ''}
          ${state.explore.minRating > 0 ? `<span class="badge badge-lime">★ ${state.explore.minRating}+</span>` : ''}
          ${state.explore.onlySaved ? `<span class="badge badge-coral">Favorit</span>` : ''}
          <button class="btn-ghost" id="clear-filter-link" style="font-size:12px;text-decoration:underline;">Hapus semua</button>
        </div>
      ` : ''}

      <div class="section-header">
        <h2 class="section-title">Cocok Barter Hari Ini</h2>
        <span class="badge badge-coral"><span class="live-dot"></span> Live</span>
      </div>

      ${featured.length ? `
        <div class="match-grid">
          ${featured.map((p, idx) => `
            <article class="card-neo ${idx === 0 || p.cardTheme === 'lavender' ? 'lavender' : ''} interactive match-card" data-partner-id="${p.id}">
              <div class="match-card-top">
                <img src="${sanitizeAvatarSrc(p.avatar)}" alt="${escapeHtml(p.name)}" class="avatar avatar-md" />
                <div class="match-card-info">
                  <div class="match-name">${escapeHtml(p.name)}</div>
                  <div class="match-major">${escapeHtml(p.major)}</div>
                </div>
                <span class="badge badge-lime">${p.match}% Match</span>
              </div>
              <div class="swap-bar">
                <span>Dia ajarin ${escapeHtml(p.teachShort)}</span>
                <span class="swap-icon">${Icons.swap(15)}</span>
                <span>Kamu ajarin ${escapeHtml(p.seekShort)}</span>
              </div>
              <div class="match-card-foot">
                <div class="match-meta">
                  ${escapeHtml(p.mode)} • ${Icons.star(13)} ${p.rating}
                </div>
                <span class="btn-icon dark" aria-hidden="true">${Icons.arrowRight(18)}</span>
              </div>
            </article>
          `).join('')}
        </div>
      ` : `
        <div class="empty-state">
          <div class="empty-emoji">🔍</div>
          <div class="empty-title">Belum ada match yang cocok</div>
          <div class="empty-sub">Coba ubah kata kunci pencarian atau reset filter untuk melihat semua partner.</div>
        </div>
      `}

      <div class="section-header">
        <h2 class="section-title">Eksplor Partner Lain</h2>
        <span style="font-size:13px;font-weight:700;color:var(--ink-muted);">${others.length} partner</span>
      </div>

      ${others.length ? `
        <div class="partner-grid">
          ${others.map((p) => `
            <article class="card-soft interactive partner-card" data-partner-id="${p.id}">
              <div class="partner-card-top">
                <img src="${sanitizeAvatarSrc(p.avatar)}" alt="${escapeHtml(p.name)}" class="avatar avatar-md" style="border:1.5px solid #EAE5D9;" />
                <div class="partner-card-info">
                  <div class="partner-name">${escapeHtml(p.name)} • ${escapeHtml(p.major)}</div>
                  <div class="partner-rating">${Icons.star(13)} ${p.rating} • ${p.sessionsDone} sesi</div>
                </div>
                <span class="badge badge-soft">${escapeHtml(p.mode === 'Online / Kampus' ? 'Fleksibel' : p.mode)}</span>
              </div>
              <div class="partner-swap-line">
                <span class="teach">${escapeHtml(p.teachShort)}</span>
                <span style="color:var(--ink-muted);display:inline-flex;">${Icons.swap(14)}</span>
                <span class="seek">${escapeHtml(p.seekShort)}</span>
              </div>
            </article>
          `).join('')}
        </div>
      ` : `
        <div style="font-size:13.5px;color:var(--ink-muted);padding:12px 0;">Semua hasil pencarian sudah ditampilkan di atas.</div>
      `}
    </section>
  `;
}

/* ---------- 2. DETAIL PARTNER & BOOKING ---------- */
function renderPartnerDetailView() {
  const p = getPartnerById(state.selectedPartnerId);
  const isSaved = state.savedPartnerIds.includes(p.id);
  const { method, date, time } = state.bookingDraft;

  return `
    <section class="view-enter">
      <div class="detail-topbar">
        <button class="btn btn-outline btn-sm" id="back-to-explore-btn">
          ${Icons.arrowLeft(16)} Kembali
        </button>
        <div style="display:flex;gap:8px;">
          <button class="btn-icon" id="toggle-save-partner-btn" style="${isSaved ? 'background:var(--lavender);' : ''}" title="${isSaved ? 'Hapus dari favorit' : 'Simpan partner'}">
            ${Icons.bookmark(17, isSaved)}
          </button>
          <button class="btn-icon" id="partner-chat-btn" title="Chat partner">${Icons.chat(17)}</button>
        </div>
      </div>

      <div class="detail-layout">
        <!-- Left Column: Profile & Portfolio -->
        <div>
          <div class="detail-profile-hero">
            <div class="avatar-wrap">
              <img src="${sanitizeAvatarSrc(p.avatar)}" alt="${escapeHtml(p.name)}" class="avatar avatar-xl" />
              <span class="verified-badge" title="Mahasiswa Terverifikasi">${Icons.check(15)}</span>
            </div>
            <h1 class="detail-name">${escapeHtml(p.name)}</h1>
            <div class="detail-meta">
              ${escapeHtml(p.major)} • ${escapeHtml(p.semester)} • ${Icons.star(12)} ${p.rating} (${p.sessionsDone} sesi)
            </div>
            <p class="detail-bio">${escapeHtml(p.bio)}</p>

            <div class="detail-swap-box">
              <div class="dsb-col">
                <span class="dsb-label">${escapeHtml(p.shortName)} Ajarin</span>
                <div class="dsb-tags">
                  ${p.skillsTeach.map((s) => `<span class="skill-tag lavender">${escapeHtml(s)}</span>`).join('')}
                </div>
              </div>
              <div class="dsb-divider">
                <div class="dsb-circle">${Icons.swap(16)}</div>
              </div>
              <div class="dsb-col">
                <span class="dsb-label">${escapeHtml(p.shortName)} Cari</span>
                <div class="dsb-tags">
                  ${p.skillsSeek.map((s) => `<span class="skill-tag">${escapeHtml(s)}</span>`).join('')}
                </div>
              </div>
            </div>
          </div>

          <div class="section-header">
            <h2 class="section-title">Karya &amp; Bukti Skill</h2>
            <span class="badge badge-lime">${p.portfolios.length} karya</span>
          </div>

          <div class="portfolio-grid">
            ${p.portfolios.map((item, idx) => `
              <button class="portfolio-card" data-pt-idx="${idx}">
                ${renderPortfolioPreview(item)}
                <div class="portfolio-foot">
                  <span>${escapeHtml(item.title)}</span>
                  ${Icons.arrowUpRight(16)}
                </div>
              </button>
            `).join('')}
          </div>
        </div>

        <!-- Right Column: Booking Panel -->
        <aside class="booking-panel">
          <h2 class="section-title" style="margin:0;">Pilih Jadwal Sesi</h2>

          <div class="segmented" id="booking-method-seg">
            ${['Online (GMeet)', 'Ketemu di Kampus'].map((m) => `
              <button class="seg-btn ${method === m ? 'active' : ''}" data-method="${m}">${m}</button>
            `).join('')}
          </div>

          <div>
            <div class="booking-sublabel">Tanggal Tersedia</div>
            <div class="date-grid" id="booking-date-grid">
              ${p.availableDates.map((d) => `
                <button class="slot-pill ${date === d ? 'selected-dark' : ''}" data-date="${d}">${d}</button>
              `).join('')}
            </div>
          </div>

          <div>
            <div class="booking-sublabel">Pilih Jam (WIB)</div>
            <div class="time-grid" id="booking-time-grid">
              ${p.availableTimes.map((t) => `
                <button class="slot-pill ${time === t ? 'selected-lavender' : ''}" data-time="${t}">${t}</button>
              `).join('')}
            </div>
          </div>

          <div class="booking-summary-box">
            <div style="display:flex;justify-content:space-between;"><span>Format</span><strong>${escapeHtml(method)}</strong></div>
            <div style="display:flex;justify-content:space-between;"><span>Slot dipilih</span><strong>${escapeHtml(date)} • ${escapeHtml(time)} WIB</strong></div>
            <div style="display:flex;justify-content:space-between;"><span>Estimasi Kredit</span><strong>1 Jam Time Pass</strong></div>
          </div>

          <div style="display:flex;gap:10px;">
            <button class="btn btn-lime btn-lg" id="open-booking-confirm-btn" style="flex:1;">
              Ajukan Barter ${Icons.arrowRight(17)}
            </button>
            <button class="btn btn-outline btn-lg" id="partner-chat-cta">${Icons.chat(17)}</button>
          </div>
        </aside>
      </div>
    </section>
  `;
}

/* ---------- 3. SESI SAYA ---------- */
function renderSessionsView() {
  const tab = state.sessionsTab;
  const list = state.sessions.filter((s) => s.status === tab);
  const upcomingCnt = state.sessions.filter((s) => s.status === 'upcoming').length;
  const pendingCnt = state.sessions.filter((s) => s.status === 'pending').length;
  const doneCnt = state.sessions.filter((s) => s.status === 'done').length;

  return `
    <section class="view-enter">
      <div class="page-header">
        <div>
          <h1 class="page-title">Sesi Saya</h1>
          <p class="page-subtitle">Pantau jadwal barter aktif, permintaan masuk, dan riwayat selesai.</p>
        </div>
        <button class="btn btn-lime btn-sm hide-in-mobile-preview" id="sessions-new-barter-btn">
          ${Icons.plus(15)} Ajukan Barter
        </button>
      </div>

      <div class="sessions-layout">
        <div>
          <div class="segmented" style="margin-bottom:22px;" id="sessions-tab-seg">
            <button class="seg-btn ${tab === 'upcoming' ? 'active' : ''}" data-tab="upcoming">Akan Datang</button>
            <button class="seg-btn ${tab === 'pending' ? 'active' : ''}" data-tab="pending">Menunggu ${pendingCnt ? `(${pendingCnt})` : ''}</button>
            <button class="seg-btn ${tab === 'done' ? 'active' : ''}" data-tab="done">Selesai</button>
          </div>

          <div class="session-list">
            ${list.length ? list.map((s) => {
              const isFeatured = s.status === 'upcoming' && s.featured;
              const roleBadge = s.role === 'murid'
                ? `<span class="badge badge-lavender">Sebagai Murid</span>`
                : `<span class="badge badge-lime">Sebagai Pengajar</span>`;
              const leftBadge = s.badgeLeftTone === 'coral-live'
                ? `<span class="badge badge-coral"><span class="live-dot"></span> ${escapeHtml(s.badgeLeft)}</span>`
                : s.badgeLeftTone === 'lime'
                  ? `<span class="badge badge-lime">${escapeHtml(s.badgeLeft)}</span>`
                  : s.badgeLeftTone === 'lavender'
                    ? `<span class="badge badge-lavender">${escapeHtml(s.badgeLeft)}</span>`
                    : `<span class="badge badge-soft">${escapeHtml(s.badgeLeft)}</span>`;

              const cardHtml = `
                <article class="${isFeatured ? 'card-neo' : 'card-soft'} session-card">
                  <div class="session-badges">
                    ${leftBadge}
                    ${roleBadge}
                  </div>
                  <div class="session-main">
                    <img src="${sanitizeAvatarSrc(s.partnerAvatar)}" alt="${escapeHtml(s.partnerName)}" class="avatar avatar-md" />
                    <div style="min-width:0;flex:1;">
                      <div class="session-title">${escapeHtml(s.topic)}</div>
                      <div class="session-partner">bareng ${escapeHtml(s.partnerName)}</div>
                    </div>
                  </div>
                  ${isFeatured ? `
                    <div class="session-info-pill">
                      ${s.method === 'Online' ? Icons.video(16) : Icons.pin(16)}
                      <span>${escapeHtml(s.scheduleText)}</span>
                    </div>
                  ` : `
                    <div style="display:flex;align-items:center;gap:8px;font-size:13.5px;color:var(--ink-secondary);font-weight:600;">
                      ${s.method === 'Online' ? Icons.video(15) : Icons.pin(15)}
                      <span>${escapeHtml(s.scheduleText)}</span>
                    </div>
                  `}

                  ${s.status === 'upcoming' && isFeatured ? `
                    <div class="session-actions">
                      <button class="btn btn-lime btn-primary-flex complete-ses-btn" data-id="${s.id}">
                        ${s.role === 'murid' ? 'Selesai &amp; Kirim 1 Jam' : 'Selesai &amp; Terima 1 Jam'}
                      </button>
                      <button class="btn btn-outline chat-ses-btn" data-partner="${s.partnerId}">
                        ${Icons.chat(16)} Chat
                      </button>
                    </div>
                  ` : s.status === 'upcoming' ? `
                    <div class="session-actions">
                      <button class="btn btn-outline btn-sm complete-ses-btn" data-id="${s.id}">Tandai Selesai</button>
                      <button class="btn btn-outline btn-sm chat-ses-btn" data-partner="${s.partnerId}">${Icons.chat(14)} Chat</button>
                    </div>
                  ` : s.status === 'pending' ? `
                    <div class="session-actions">
                      <button class="btn btn-lime btn-sm btn-primary-flex accept-ses-btn" data-id="${s.id}">${Icons.check(14)} Terima Jadwal</button>
                      <button class="btn btn-outline btn-sm decline-ses-btn" data-id="${s.id}">Tolak</button>
                    </div>
                  ` : `
                    <div style="display:flex;align-items:center;justify-content:space-between;font-size:13px;font-weight:700;">
                      <span style="color:var(--ink-secondary);">Kredit: ${s.role === 'murid' ? '-1 Jam' : '+1 Jam'}</span>
                      ${s.ratingGiven ? `<span class="badge badge-lime">${Icons.star(11)} ${s.ratingGiven}.0</span>` : ''}
                    </div>
                  `}
                </article>`;

              return isFeatured ? `<div class="stacked-lime-wrap">${cardHtml}</div>` : cardHtml;
            }).join('') : `
              <div class="empty-state">
                <div class="empty-emoji">📅</div>
                <div class="empty-title">Belum ada sesi di tab ini</div>
                <div class="empty-sub">Cari partner di menu Eksplor untuk mulai belajar bareng atau mengajar skillmu!</div>
                <button class="btn btn-lime btn-sm" onclick="navigate('explore')">Eksplor Partner</button>
              </div>
            `}
          </div>
        </div>

        <!-- Web Side Summary Card -->
        <aside class="session-side-card hide-in-mobile-preview">
          <h3 style="font-size:16px;font-weight:800;">Ringkasan Jadwal</h3>
          <div class="mini-stat-row"><span>Akan Datang</span><span class="badge badge-coral">${upcomingCnt} sesi</span></div>
          <div class="mini-stat-row"><span>Menunggu Respon</span><span class="badge badge-lavender">${pendingCnt} sesi</span></div>
          <div class="mini-stat-row"><span>Total Selesai</span><span class="badge badge-lime">${doneCnt} sesi</span></div>
          <div style="background:var(--lime-soft);border:1.5px solid var(--ink);border-radius:14px;padding:13px;font-size:12.5px;font-weight:600;">
            💡 <strong>Tips Barter:</strong> Tekan tombol <em>Chat</em> sebelum sesi untuk memastikan link Google Meet atau lokasi meja di perpustakaan.
          </div>
        </aside>
      </div>
    </section>
  `;
}

/* ---------- 4. DOMPET WAKTU ---------- */
function renderWalletView() {
  const f = state.walletFilter;
  const filteredTx = state.transactions.filter((t) => f === 'all' ? true : t.type === f);
  const maxSlots = 5;
  const activeSlots = Math.min(maxSlots, Math.round(state.user.balanceHours));
  const maxChart = Math.max(2, ...state.weeklyChart.flatMap((w) => [w.inH, w.outH]));

  return `
    <section class="view-enter">
      <div class="page-header">
        <div>
          <h1 class="page-title">Dompet Waktu</h1>
          <p class="page-subtitle">Pantau kredit jam mengajar &amp; belajar kamu secara transparan.</p>
        </div>
        <button class="btn-icon" id="wallet-help-btn" aria-label="Bantuan Time Pass" title="Cara kerja Time Pass">
          ${Icons.help(19)}
        </button>
      </div>

      <div class="wallet-layout">
        <!-- Left: Time Pass Ticket + Stats + Weekly Chart -->
        <div>
          <div class="stacked-lime-wrap">
            <div class="time-pass-card">
              <div class="tp-eyebrow">TUKARBISA TIME PASS • 1 JAM = 1 KREDIT</div>
              <div class="tp-balance">${Number(state.user.balanceHours).toFixed(1)} Jam</div>
              <div class="tp-sub">Siap dipakai buat ${Math.floor(state.user.balanceHours)} sesi belajar 1-on-1</div>

              <div class="tp-slots-row">
                <div class="tp-slots">
                  ${Array.from({ length: maxSlots }).map((_, i) => i < activeSlots
                    ? `<span class="tp-slot active">${Icons.clock(15)}</span>`
                    : `<span class="tp-slot empty"></span>`
                  ).join('')}
                </div>
                <span class="tp-slot-label">Slot aktif</span>
              </div>

              <div class="tp-perforation"></div>

              <div class="tp-actions">
                <button class="btn btn-lime" id="wallet-teach-btn">Ajar &amp; Dapat Jam</button>
                <button class="btn btn-outline-dark" id="wallet-find-btn">Cari Mentor</button>
              </div>
            </div>
          </div>

          <div class="stat-pair">
            <div class="stat-card lavender">
              <div class="stat-num">${state.user.totalTeach} Jam</div>
              <div class="stat-label">Total Ngajar</div>
            </div>
            <div class="stat-card">
              <div class="stat-num">${state.user.totalLearn} Jam</div>
              <div class="stat-label">Total Belajar</div>
            </div>
          </div>

          <div class="activity-chart-card hide-in-mobile-preview">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
              <h3 style="font-size:15.5px;font-weight:800;">Aktivitas Bulan Ini</h3>
              <div class="chart-legend">
                <span><i class="legend-dot" style="background:var(--lime)"></i> Masuk</span>
                <span><i class="legend-dot" style="background:var(--coral)"></i> Keluar</span>
              </div>
            </div>
            <div class="bar-chart">
              ${state.weeklyChart.map((w) => `
                <div class="bar-group">
                  <div class="bar-pair">
                    <div class="bar-col in" style="height:${Math.max(10, Math.round((w.inH / maxChart) * 84))}px" title="Masuk: ${w.inH} Jam"></div>
                    <div class="bar-col out" style="height:${Math.max(10, Math.round((w.outH / maxChart) * 84))}px" title="Keluar: ${w.outH} Jam"></div>
                  </div>
                  <span class="bar-lbl">${w.label}</span>
                </div>
              `).join('')}
            </div>
          </div>
        </div>

        <!-- Right: Transaction History -->
        <div class="history-panel">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:14px;flex-wrap:wrap;">
            <h2 class="section-title" style="margin:0;">Riwayat Jam</h2>
            <button class="btn btn-outline btn-sm hide-in-mobile-preview" id="wallet-export-btn">
              ${Icons.download(14)} Export CSV
            </button>
          </div>

          <div class="pill-row" id="wallet-filter-row" style="margin-bottom:8px;">
            <button class="filter-pill ${f === 'all' ? 'active' : ''}" data-wf="all">Semua</button>
            <button class="filter-pill ${f === 'in' ? 'active' : ''}" data-wf="in">Masuk</button>
            <button class="filter-pill ${f === 'out' ? 'active' : ''}" data-wf="out">Keluar</button>
          </div>

          <div>
            ${filteredTx.length ? filteredTx.map((t) => `
              <div class="tx-item">
                <div>
                  <div class="tx-title">${escapeHtml(t.title)}</div>
                  <div class="tx-sub">${escapeHtml(t.partner)} • ${escapeHtml(t.date)}</div>
                </div>
                <span class="badge badge-${t.tone}">
                  ${t.delta > 0 ? `+${t.delta} Jam` : `${t.delta} Jam`}
                </span>
              </div>
            `).join('') : `
              <div style="font-size:13.5px;color:var(--ink-muted);padding:18px 0;text-align:center;">Belum ada transaksi di filter ini.</div>
            `}
          </div>
        </div>
      </div>
    </section>
  `;
}

/* ---------- 5. PROFIL KAMU ---------- */
function renderProfileView() {
  const u = state.user;
  const activeProf = getActiveProfile();
  const badgeIcon = (k) => k === 'heart' ? Icons.heart(14) : k === 'clock' ? Icons.clock(14) : Icons.bolt(14);

  return `
    <section class="view-enter">
      <div class="page-header">
        <div>
          <h1 class="page-title">Profil Kamu</h1>
          <p class="page-subtitle">Atur akun sendiri, ganti profil, kelola skill &amp; lencana.</p>
        </div>
        <div class="profile-header-actions">
          <button class="btn btn-outline btn-sm" id="profile-switch-btn" title="Ganti profil akun">
            ${Icons.users(15)} <span class="btn-text-hide-mp">Ganti Profil</span>
          </button>
          <button class="btn-icon" id="profile-settings-btn" aria-label="Pengaturan & Edit Profil" title="Pengaturan & Edit Profil">
            ${Icons.settings(19)}
          </button>
        </div>
      </div>

      <div class="profile-layout">
        <!-- Left Identity & Open Slot Card -->
        <div>
          <div class="profile-identity-card">
            <div class="avatar-wrap">
              <img src="${sanitizeAvatarSrc(u.avatar)}" alt="${escapeHtml(u.name)}" class="avatar avatar-lg" />
              <span class="verified-badge" title="Akun Mahasiswa Terverifikasi">${Icons.check(15)}</span>
            </div>
            <h2 class="profile-name">${escapeHtml(u.name)}</h2>
            <div class="profile-school">${escapeHtml(u.major)} • ${escapeHtml(u.university)}${u.semester ? ` • ${escapeHtml(u.semester)}` : ''}</div>
            ${u.email ? `<div class="profile-email-chip">${escapeHtml(u.email)}</div>` : ''}
            ${u.bio ? `<p class="profile-bio-text">${escapeHtml(u.bio)}</p>` : ''}
            <span class="badge badge-white profile-rating-pill">
              ${Icons.star(12)} ${u.rating} • ${u.teachCount} Sesi Ngajar
            </span>

            <div class="profile-id-actions">
              <button class="btn btn-lime btn-sm" id="profile-edit-btn">
                ${Icons.edit(14)} Edit Profil
              </button>
              <button class="btn btn-outline btn-sm" id="profile-switch-inline-btn">
                ${Icons.swapShort(14)} Ganti (${state.profiles.length})
              </button>
            </div>
            <div class="profile-updated-note">
              Terakhir disimpan: ${escapeHtml(formatUpdatedAt(activeProf ? activeProf.updatedAt : null))}
            </div>

            <div class="open-slot-card ${u.isOpenSlot ? '' : 'off'}" id="open-slot-card">
              <div>
                <div class="open-slot-title">Lagi Buka Slot Ngajar</div>
                <div class="open-slot-sub">
                  ${u.isOpenSlot
                    ? 'Partner lain bisa booking jadwalmu minggu ini'
                    : 'Slot sedang ditutup sementara. Aktifkan kapan saja.'}
                </div>
              </div>
              <button
                class="toggle-switch ${u.isOpenSlot ? '' : 'off'}"
                id="open-slot-toggle"
                role="switch"
                aria-checked="${u.isOpenSlot}"
                aria-label="Toggle slot mengajar"
              >
                <span class="toggle-knob"></span>
              </button>
            </div>
          </div>
        </div>

        <!-- Right Skills, Badges, Menu List -->
        <div class="profile-right-col">
          <div class="skill-card">
            <div class="skill-card-head">
              <h3 class="skill-card-title">Skill yang Aku Ajarin</h3>
              <button class="add-link" id="add-teach-skill-btn">+ Tambah</button>
            </div>
            <div class="skill-tags-wrap">
              ${u.skillsTeach.length ? u.skillsTeach.map((s, idx) => `
                <span class="skill-tag lavender">
                  ${escapeHtml(s)}
                  <button class="remove-x remove-skill-btn" data-kind="teach" data-idx="${idx}" title="Hapus">×</button>
                </span>
              `).join('') : `<span style="font-size:13px;color:var(--ink-muted);">Belum ada skill mengajar. Klik + Tambah ya!</span>`}
            </div>
          </div>

          <div class="skill-card">
            <div class="skill-card-head">
              <h3 class="skill-card-title">Skill yang Lagi Aku Cari</h3>
              <button class="add-link" id="add-seek-skill-btn">+ Tambah</button>
            </div>
            <div class="skill-tags-wrap">
              ${u.skillsSeek.length ? u.skillsSeek.map((s, idx) => `
                <span class="skill-tag">
                  ${escapeHtml(s)}
                  <button class="remove-x remove-skill-btn" data-kind="seek" data-idx="${idx}" title="Hapus">×</button>
                </span>
              `).join('') : `<span style="font-size:13px;color:var(--ink-muted);">Belum ada skill yang dicari. Klik + Tambah ya!</span>`}
            </div>
          </div>

          <div>
            <h3 class="section-title" style="margin:6px 0 12px;">Lencana Barter</h3>
            <div class="badge-scroll">
              ${u.badges.map((b) => `
                <span class="barter-badge badge-${b.tone}">
                  ${badgeIcon(b.icon)} ${escapeHtml(b.label)}
                </span>
              `).join('')}
            </div>
          </div>

          <div class="menu-list-card">
            <button class="menu-row" id="menu-schedule-btn">
              <span>Atur Jadwal Ketersediaan</span>
              ${Icons.arrowRight(18)}
            </button>
            <button class="menu-row" id="menu-portfolio-btn">
              <span>Portofolio &amp; Bukti Skill</span>
              ${Icons.arrowRight(18)}
            </button>
            <button class="menu-row" id="menu-reviews-btn">
              <span>Ulasan dari Partner (${state.reviews.length})</span>
              ${Icons.arrowRight(18)}
            </button>
            <button class="menu-row" id="menu-switch-profile-btn">
              <span>Ganti / Kelola Semua Profil (${state.profiles.length})</span>
              ${Icons.users(18)}
            </button>
            <button class="menu-row" id="menu-backup-profile-btn">
              <span>Backup &amp; Impor File Profil (.json)</span>
              ${Icons.download(18)}
            </button>
          </div>
        </div>
      </div>
    </section>
  `;
}
