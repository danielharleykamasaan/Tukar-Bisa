/* ==========================================================================
   Reusable UI Components: Mockups, Modals, Profile Switcher, Editor & Chat
   ========================================================================== */

let activeModalCloseGuard = null;

function renderPortfolioPreview(item) {
  if (item.type === 'phone') {
    return `
      <div class="mockup-phone-stage">
        <div class="mockup-phone">
          <div class="mockup-phone-screen">
            <div class="mp-bar"></div>
            <div class="mp-hero">CampusApp • 2026<br><span style="opacity:.8;font-weight:600">Jadwal Hari Ini</span></div>
            <div class="mp-card"><span class="mp-dot"></span><span class="mp-line"></span></div>
            <div class="mp-card"><span class="mp-dot" style="background:#DDD4FF"></span><span class="mp-line"></span></div>
            <div class="mp-card"><span class="mp-dot" style="background:#FF7851"></span><span class="mp-line"></span></div>
          </div>
        </div>
      </div>`;
  }
  if (item.type === 'chart') {
    return `
      <div class="mockup-chart-stage">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span class="badge badge-dark" style="font-size:10px;padding:3px 8px;">LIVE DATA</span>
          <span style="font-size:11px;font-weight:800;">+28%</span>
        </div>
        <div class="mc-bars">
          <div class="mc-bar" style="height:42%;background:#DDD4FF"></div>
          <div class="mc-bar" style="height:68%;background:#FFFFFF"></div>
          <div class="mc-bar" style="height:54%;background:#FF7851"></div>
          <div class="mc-bar" style="height:92%;background:#D9F85A"></div>
          <div class="mc-bar" style="height:76%;background:#DDD4FF"></div>
        </div>
      </div>`;
  }
  return `
    <div class="mockup-desktop-stage">
      <div class="mockup-desktop">
        <div class="mockup-desktop-screen">
          <div class="md-side">
            <div class="md-sitem active"></div>
            <div class="md-sitem"></div>
            <div class="md-sitem"></div>
            <div class="md-sitem" style="width:70%"></div>
          </div>
          <div class="md-body">
            <div class="md-header">UI Kit • Design Tokens</div>
            <div class="md-grid">
              <div class="md-tile"><div class="md-swatch" style="background:#D9F85A"></div><div class="md-sitem"></div></div>
              <div class="md-tile"><div class="md-swatch" style="background:#DDD4FF"></div><div class="md-sitem"></div></div>
              <div class="md-tile"><div class="md-swatch" style="background:#FF7851"></div><div class="md-sitem"></div></div>
            </div>
          </div>
        </div>
      </div>
    </div>`;
}

function closeOverlay(force = false) {
  if (!force && typeof activeModalCloseGuard === 'function') {
    const allowed = activeModalCloseGuard();
    if (allowed === false) return;
  }
  activeModalCloseGuard = null;
  const root = document.getElementById('overlay-root');
  if (root) root.innerHTML = '';
}

function openModal(title, bodyHtml, footerHtml = '', wide = false, options = {}) {
  activeModalCloseGuard = typeof options.onBeforeClose === 'function' ? options.onBeforeClose : null;
  const root = document.getElementById('overlay-root');
  root.innerHTML = `
    <div class="modal-backdrop" id="modal-backdrop">
      <div class="modal-card ${wide ? 'wide' : ''}" role="dialog" aria-modal="true">
        <div class="modal-header">
          <div class="modal-header-left">
            <h3 class="modal-title">${title}</h3>
            ${options.headerExtraHtml || ''}
          </div>
          <button class="btn-icon" id="modal-close-btn" aria-label="Tutup">${Icons.x(17)}</button>
        </div>
        <div class="modal-body">${bodyHtml}</div>
        ${footerHtml ? `<div class="modal-footer">${footerHtml}</div>` : ''}
      </div>
    </div>`;
  document.getElementById('modal-close-btn').onclick = () => closeOverlay(false);
  document.getElementById('modal-backdrop').onclick = (e) => {
    if (e.target.id === 'modal-backdrop') closeOverlay(false);
  };
}

/* Filter Modal (Eksplor) */
function openFilterModal() {
  const e = state.explore;
  openModal(
    'Filter Partner',
    `
      <div class="field">
        <label>Metode Belajar</label>
        <div class="segmented" id="mf-seg">
          ${['Semua', 'Online', 'Kampus'].map((m) => `
            <button type="button" class="seg-btn ${e.methodFilter === m ? 'active' : ''}" data-val="${m}">${m}</button>
          `).join('')}
        </div>
      </div>
      <div class="field">
        <label>Minimal Rating</label>
        <div class="pill-row" id="mr-row">
          ${[0, 4.7, 4.8, 4.9].map((r) => `
            <button type="button" class="filter-pill ${e.minRating === r ? 'active' : ''}" data-val="${r}">
              ${r === 0 ? 'Semua' : `★ ${r}+`}
            </button>
          `).join('')}
        </div>
      </div>
      <div class="field">
        <label>Urutkan Berdasarkan</label>
        <select class="select" id="sort-select">
          <option value="match" ${e.sortBy === 'match' ? 'selected' : ''}>Cocok Tertinggi (% Match)</option>
          <option value="rating" ${e.sortBy === 'rating' ? 'selected' : ''}>Rating Terbaik</option>
          <option value="sessions" ${e.sortBy === 'sessions' ? 'selected' : ''}>Paling Banyak Sesi</option>
        </select>
      </div>
      <label style="display:flex;align-items:center;gap:10px;font-weight:700;font-size:13.5px;cursor:pointer;margin-top:4px;">
        <input type="checkbox" id="saved-only-cb" ${e.onlySaved ? 'checked' : ''} style="width:18px;height:18px;accent-color:#111111;" />
        Hanya tampilkan partner favorit yang disimpan
      </label>
    `,
    `
      <button class="btn btn-outline" id="filter-reset-btn">Reset</button>
      <button class="btn btn-lime" id="filter-apply-btn">Terapkan Filter</button>
    `
  );

  let tempMethod = e.methodFilter;
  let tempRating = e.minRating;

  document.querySelectorAll('#mf-seg .seg-btn').forEach((btn) => {
    btn.onclick = () => {
      tempMethod = btn.dataset.val;
      document.querySelectorAll('#mf-seg .seg-btn').forEach((b) => b.classList.toggle('active', b === btn));
    };
  });
  document.querySelectorAll('#mr-row .filter-pill').forEach((btn) => {
    btn.onclick = () => {
      tempRating = Number(btn.dataset.val);
      document.querySelectorAll('#mr-row .filter-pill').forEach((b) => b.classList.toggle('active', b === btn));
    };
  });
  document.getElementById('filter-reset-btn').onclick = () => {
    state.explore = { ...state.explore, methodFilter: 'Semua', minRating: 0, sortBy: 'match', onlySaved: false };
    saveState();
    closeOverlay(true);
    renderApp();
    showToast('Filter direset');
  };
  document.getElementById('filter-apply-btn').onclick = () => {
    state.explore.methodFilter = tempMethod;
    state.explore.minRating = tempRating;
    state.explore.sortBy = document.getElementById('sort-select').value;
    state.explore.onlySaved = document.getElementById('saved-only-cb').checked;
    saveState();
    closeOverlay(true);
    renderApp();
  };
}

/* Booking Confirmation Modal */
function openBookingModal(partnerId) {
  const p = getPartnerById(partnerId);
  const { method, date, time } = state.bookingDraft;
  const canAfford = state.user.balanceHours >= 1;

  openModal(
    'Konfirmasi Barter Sesi',
    `
      <div class="card-neo lime" style="padding:14px 16px;box-shadow:var(--shadow-sm);display:flex;align-items:center;gap:12px;">
        <img src="${sanitizeAvatarSrc(p.avatar)}" alt="${escapeHtml(p.name)}" class="avatar avatar-md" />
        <div>
          <div style="font-weight:800;font-size:16px;">${escapeHtml(p.name)}</div>
          <div style="font-size:12.5px;font-weight:600;">${escapeHtml(p.major)} • ${escapeHtml(method)}</div>
        </div>
      </div>
      <div class="field">
        <label>Skill yang Ingin Dipelajari</label>
        <select class="select" id="book-topic">
          ${p.skillsTeach.map((s) => `<option value="${escapeHtml(s)}">${escapeHtml(s)}</option>`).join('')}
        </select>
      </div>
      <div class="field">
        <label>Catatan Singkat untuk ${escapeHtml(p.shortName)}</label>
        <textarea class="textarea" id="book-note" placeholder="Contoh: Aku udah install Figma tapi masih bingung soal auto layout..."></textarea>
      </div>
      <div class="booking-summary-box">
        <div style="display:flex;justify-content:space-between;"><span>Jadwal</span><strong>${escapeHtml(date)}, ${escapeHtml(time)} WIB</strong></div>
        <div style="display:flex;justify-content:space-between;"><span>Durasi / Biaya</span><strong>1 Jam (dikirim saat selesai)</strong></div>
        <div style="display:flex;justify-content:space-between;"><span>Saldo Kamu</span><strong>${formatHours(state.user.balanceHours)}</strong></div>
      </div>
      ${!canAfford ? `<div class="badge badge-coral" style="justify-content:center;padding:9px 12px;border-radius:12px;">Saldo waktumu 0 Jam. Mengajar dulu untuk dapat kredit!</div>` : ''}
    `,
    `
      <button class="btn btn-outline" onclick="closeOverlay()">Batal</button>
      <button class="btn btn-lime" id="confirm-book-btn" ${!canAfford ? 'disabled style="opacity:.5;cursor:not-allowed;"' : ''}>Kirim Permintaan Sesi</button>
    `
  );

  const btn = document.getElementById('confirm-book-btn');
  if (btn && canAfford) {
    btn.onclick = () => {
      const topic = document.getElementById('book-topic').value;
      const newSes = {
        id: 'ses-' + Date.now(),
        status: 'upcoming',
        featured: false,
        role: 'murid',
        topic,
        partnerId: p.id,
        partnerName: p.name,
        partnerAvatar: p.avatar,
        badgeLeft: 'Terkonfirmasi',
        badgeLeftTone: 'soft',
        method: method.includes('Online') ? 'Online' : 'Kampus',
        scheduleText: `${date} Des • ${time} • ${method.includes('Online') ? 'Online via GMeet' : 'Perpus Kampus'}`,
        locationOrLink: method.includes('Online') ? 'https://meet.google.com/new' : 'Perpus Pusat Tel-U',
        hours: 1,
        ratingGiven: null
      };
      state.sessions.unshift(newSes);
      addNotification('Booking Terkirim!', `Sesi "${topic}" bareng ${p.name} dijadwalkan ${date}, ${time} WIB.`);
      saveState();
      closeOverlay(true);
      state.sessionsTab = 'upcoming';
      navigate('sessions');
      showToast(`Sesi bareng ${p.shortName} berhasil dibuat!`, 'lime');
    };
  }
}

/* Complete Session & Send 1 Hour + Rating Modal */
function openCompleteSessionModal(sessionId) {
  const ses = state.sessions.find((s) => s.id === sessionId);
  if (!ses) return;
  let chosenRating = 5;
  const isStudent = ses.role === 'murid';

  openModal(
    isStudent ? 'Selesai & Kirim 1 Jam' : 'Selesai & Klaim 1 Jam',
    `
      <div style="display:flex;align-items:center;gap:12px;background:var(--bg-subtle);padding:12px 14px;border-radius:14px;border:1.5px solid #EAE5D9;">
        <img src="${sanitizeAvatarSrc(ses.partnerAvatar)}" class="avatar avatar-md" alt="${escapeHtml(ses.partnerName)}" />
        <div>
          <div style="font-weight:800;font-size:15px;">${escapeHtml(ses.topic)}</div>
          <div style="font-size:13px;color:var(--ink-secondary);">bareng ${escapeHtml(ses.partnerName)}</div>
        </div>
      </div>
      <div style="text-align:center;">
        <div style="font-size:13.5px;font-weight:800;margin-bottom:6px;">Gimana sesi belajarnya?</div>
        <div class="star-picker" id="star-picker">
          ${[1, 2, 3, 4, 5].map((n) => `<button type="button" class="star-btn active" data-star="${n}">★</button>`).join('')}
        </div>
      </div>
      <div class="field">
        <label>Ulasan Singkat (opsional)</label>
        <textarea class="textarea" id="complete-review" placeholder="Tulis apresiasi buat partnermu..."></textarea>
      </div>
      <div class="booking-summary-box" style="background:${isStudent ? 'var(--coral-soft)' : 'var(--lime-soft)'};border-color:var(--ink);">
        <div style="display:flex;justify-content:space-between;">
          <span>Perubahan Dompet Waktu</span>
          <strong>${isStudent ? '-1 Jam' : '+1 Jam'}</strong>
        </div>
      </div>
    `,
    `
      <button class="btn btn-outline" onclick="closeOverlay()">Batal</button>
      <button class="btn btn-lime" id="submit-complete-btn">${isStudent ? 'Konfirmasi & Kirim 1 Jam' : 'Selesai & Terima 1 Jam'}</button>
    `
  );

  document.querySelectorAll('#star-picker .star-btn').forEach((btn) => {
    btn.onclick = () => {
      chosenRating = Number(btn.dataset.star);
      document.querySelectorAll('#star-picker .star-btn').forEach((b) => {
        b.classList.toggle('active', Number(b.dataset.star) <= chosenRating);
      });
    };
  });

  document.getElementById('submit-complete-btn').onclick = () => {
    if (isStudent && state.user.balanceHours < 1) {
      showToast('Saldo waktu tidak mencukupi!', 'coral');
      return;
    }
    ses.status = 'done';
    ses.featured = false;
    ses.ratingGiven = chosenRating;
    ses.badgeLeft = 'Selesai • Hari Ini';
    ses.badgeLeftTone = 'lime';

    const delta = isStudent ? -1 : 1;
    state.user.balanceHours = Math.max(0, state.user.balanceHours + delta);
    if (isStudent) {
      state.user.totalLearn += 1;
      state.weeklyChart[3].outH += 1;
    } else {
      state.user.totalTeach += 1;
      state.user.teachCount += 1;
      state.weeklyChart[3].inH += 1;
    }

    const shortPartner = ses.partnerName.split(' ')[0];
    state.transactions.unshift({
      id: 'tx-' + Date.now(),
      title: isStudent ? `Belajar ${ses.topic}` : `Ngajar ${ses.topic}`,
      partner: `bareng ${shortPartner}`,
      date: 'Hari Ini',
      delta,
      type: delta > 0 ? 'in' : 'out',
      tone: delta > 0 ? 'lime' : 'coral'
    });

    const revText = document.getElementById('complete-review').value.trim();
    if (revText) {
      state.reviews.unshift({
        id: 'rv-' + Date.now(),
        from: ses.partnerName,
        avatar: ses.partnerAvatar,
        rating: chosenRating,
        date: 'Hari Ini',
        text: revText
      });
    }

    addNotification(
      isStudent ? '1 Jam Terkirim' : '+1 Jam Diterima!',
      `Sesi "${ses.topic}" bareng ${ses.partnerName} selesai (${chosenRating}★).`
    );
    saveState();
    closeOverlay(true);
    state.sessionsTab = 'done';
    renderApp();
    showToast(isStudent ? 'Sesi selesai! 1 Jam terkirim.' : 'Sesi selesai! +1 Jam masuk!', 'lime');
  };
}

/* Add Skill Modal */
function openAddSkillModal(kind) {
  const isTeach = kind === 'teach';
  openModal(
    isTeach ? 'Tambah Skill yang Diajarin' : 'Tambah Skill yang Dicari',
    `
      <div class="field">
        <label>Nama Skill</label>
        <input class="input" id="new-skill-input" placeholder="Contoh: ${isTeach ? 'Docker Dasar, SQL, Canva' : 'Blender 3D, Kotlin, TOEFL'}" />
      </div>
      <div style="font-size:12.5px;color:var(--ink-muted);">Rekomendasi cepat:</div>
      <div class="pill-row">
        ${(isTeach ? ['Pandas', 'Docker', 'JavaScript', 'SQL Lanjut'] : ['Copywriting', 'Canva', 'Data Viz', 'TOEFL']).map((s) => `
          <button type="button" class="filter-pill quick-skill-pick">${s}</button>
        `).join('')}
      </div>
    `,
    `
      <button class="btn btn-outline" onclick="closeOverlay()">Batal</button>
      <button class="btn btn-lime" id="save-skill-btn">Tambahkan</button>
    `
  );
  const input = document.getElementById('new-skill-input');
  input.focus();
  document.querySelectorAll('.quick-skill-pick').forEach((btn) => {
    btn.onclick = () => { input.value = btn.textContent; };
  });
  const submit = () => {
    const val = input.value.trim();
    if (!val) return;
    const arr = isTeach ? state.user.skillsTeach : state.user.skillsSeek;
    if (!arr.includes(val)) arr.push(val);
    saveState();
    closeOverlay(true);
    renderApp();
    showToast(`"${val}" ditambahkan ke profil!`, 'lime');
  };
  document.getElementById('save-skill-btn').onclick = submit;
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter') submit(); });
}

/* Help Modal (Dompet Waktu) */
function openWalletHelpModal() {
  openModal(
    'Cara Kerja Time Pass',
    `
      <div style="display:flex;flex-direction:column;gap:12px;font-size:14px;line-height:1.55;">
        <div class="card-neo lime" style="padding:14px;box-shadow:var(--shadow-sm);">
          <strong>1 Jam Mengajar = +1 Kredit Waktu</strong><br>
          Setiap kali kamu selesai berbagi skill ke teman kampus, 1 Jam otomatis masuk ke Dompet Waktu.
        </div>
        <div class="card-outline" style="padding:14px;background:var(--lavender-soft);">
          <strong>1 Jam Belajar = -1 Kredit Waktu</strong><br>
          Gunakan saldo untuk booking sesi 1-on-1 dengan mentor siapa pun tanpa keluar uang!
        </div>
        <div style="color:var(--ink-secondary);font-size:13px;">
          • Semua pengguna baru otomatis mendapat bonus awal <strong>+1 Jam</strong>.<br>
          • Kredit hanya dipindahkan setelah sesi ditandai selesai oleh kedua pihak.
        </div>
      </div>
    `,
    `<button class="btn btn-dark" onclick="closeOverlay()">Oke, Paham!</button>`
  );
}

/* Portfolio Preview Modal */
function openPortfolioModal(item) {
  openModal(
    escapeHtml(item.title),
    `
      <div style="border:var(--border-ink);border-radius:16px;overflow:hidden;">
        ${renderPortfolioPreview(item)}
      </div>
      <p style="font-size:14px;color:var(--ink-secondary);line-height:1.55;">
        ${escapeHtml(item.desc || 'Studi kasus & bukti skill nyata hasil proyek perkuliahan dan eksplorasi mandiri.')}
      </p>
    `,
    `<button class="btn btn-lime" onclick="closeOverlay()">Tutup Preview</button>`,
    true
  );
}

/* Schedule Availability Modal (Profil Kamu) */
function openScheduleModal() {
  const days = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
  const times = ['10:00', '13:00', '16:00', '19:00'];
  const draft = clone(state.user.availability);

  openModal(
    'Atur Jadwal Ketersediaan',
    `
      <p style="font-size:13px;color:var(--ink-secondary);">Klik slot jam yang tersedia untuk booking minggu ini.</p>
      <div style="display:flex;flex-direction:column;gap:10px;" id="sched-grid">
        ${days.map((d) => `
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            <strong style="width:42px;font-size:13.5px;">${d}</strong>
            <div style="display:flex;gap:6px;flex:1;flex-wrap:wrap;">
              ${times.map((t) => {
                const on = (draft[d] || []).includes(t);
                return `<button type="button" class="filter-pill sched-slot ${on ? 'active' : ''}" data-day="${d}" data-time="${t}" style="padding:7px 12px;font-size:12px;">${t}</button>`;
              }).join('')}
            </div>
          </div>
        `).join('')}
      </div>
    `,
    `
      <button class="btn btn-outline" onclick="closeOverlay()">Batal</button>
      <button class="btn btn-lime" id="save-sched-btn">Simpan Jadwal</button>
    `
  );

  document.querySelectorAll('.sched-slot').forEach((btn) => {
    btn.onclick = () => {
      const { day, time } = btn.dataset;
      draft[day] = draft[day] || [];
      if (draft[day].includes(time)) {
        draft[day] = draft[day].filter((x) => x !== time);
        btn.classList.remove('active');
      } else {
        draft[day].push(time);
        btn.classList.add('active');
      }
    };
  });
  document.getElementById('save-sched-btn').onclick = () => {
    state.user.availability = draft;
    saveState();
    closeOverlay(true);
    showToast('Jadwal ketersediaan diperbarui!', 'lime');
  };
}

/* My Portfolios Modal */
function openMyPortfoliosModal() {
  const renderList = () => `
    <div style="display:flex;flex-direction:column;gap:10px;">
      ${state.user.portfolios.length ? state.user.portfolios.map((pt) => `
        <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 14px;border:1.5px solid var(--ink);border-radius:14px;background:var(--bg-subtle);">
          <div>
            <div style="font-weight:800;font-size:14px;">${escapeHtml(pt.title)}</div>
            <div style="font-size:12.5px;color:var(--ink-secondary);">${escapeHtml(pt.category)} • ${escapeHtml(pt.desc)}</div>
          </div>
          <button class="btn-icon del-pt-btn" data-id="${pt.id}" title="Hapus">${Icons.trash(15)}</button>
        </div>
      `).join('') : `<div style="font-size:13px;color:var(--ink-muted);padding:10px 0;">Belum ada portofolio. Tambahkan karya pertamamu di bawah!</div>`}
    </div>
    <hr style="border:none;border-top:1px solid #ECE8DF;margin:6px 0;" />
    <div class="field"><label>Tambah Bukti Skill Baru</label><input class="input" id="pt-title" placeholder="Judul proyek (cth: Kalkulator IPK Web)" /></div>
    <div class="form-grid-2">
      <input class="input" id="pt-cat" placeholder="Kategori (Python / UI)" />
      <select class="select" id="pt-type">
        <option value="desktop">Mockup Desktop</option>
        <option value="phone">Mockup Mobile</option>
        <option value="chart">Grafik Data</option>
      </select>
    </div>
    <input class="input" id="pt-desc" placeholder="Deskripsi singkat..." />
  `;

  openModal(
    'Portofolio & Bukti Skill',
    renderList(),
    `
      <button class="btn btn-outline" onclick="closeOverlay()">Tutup</button>
      <button class="btn btn-lime" id="add-pt-btn">+ Tambah Karya</button>
    `,
    true
  );

  document.querySelectorAll('.del-pt-btn').forEach((btn) => {
    btn.onclick = () => {
      state.user.portfolios = state.user.portfolios.filter((x) => x.id !== btn.dataset.id);
      saveState();
      openMyPortfoliosModal();
    };
  });
  document.getElementById('add-pt-btn').onclick = () => {
    const title = document.getElementById('pt-title').value.trim();
    if (!title) return showToast('Isi judul proyek dulu ya!', 'coral');
    state.user.portfolios.unshift({
      id: 'zp-' + Date.now(),
      title,
      category: document.getElementById('pt-cat').value.trim() || 'Skill Umum',
      type: document.getElementById('pt-type').value,
      desc: document.getElementById('pt-desc').value.trim() || 'Proyek bukti kemampuan di TukarBisa.'
    });
    saveState();
    showToast('Portofolio ditambahkan!', 'lime');
    openMyPortfoliosModal();
  };
}

/* Reviews Modal */
function openReviewsModal() {
  openModal(
    `Ulasan dari Partner (${state.reviews.length})`,
    `
      <div style="display:flex;flex-direction:column;gap:12px;">
        ${state.reviews.length ? state.reviews.map((rv) => `
          <div style="padding:14px;border:1.5px solid #E7E3D8;border-radius:16px;background:var(--bg-page);">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:8px;">
              <div style="display:flex;align-items:center;gap:10px;">
                <img src="${sanitizeAvatarSrc(rv.avatar)}" class="avatar avatar-sm" alt="${escapeHtml(rv.from)}" />
                <div>
                  <div style="font-weight:800;font-size:14px;">${escapeHtml(rv.from)}</div>
                  <div style="font-size:12px;color:var(--ink-muted);">${escapeHtml(rv.date)}</div>
                </div>
              </div>
              <span class="badge badge-lime">${Icons.star(11)} ${rv.rating}</span>
            </div>
            <p style="font-size:13.5px;color:var(--ink);line-height:1.45;">"${escapeHtml(rv.text)}"</p>
          </div>
        `).join('') : `<div class="empty-state"><div class="empty-emoji">💬</div><div class="empty-title">Belum ada ulasan</div><div class="empty-sub">Selesaikan sesi barter untuk mulai menerima ulasan dari partner!</div></div>`}
      </div>
    `,
    `<button class="btn btn-dark" onclick="closeOverlay()">Tutup</button>`,
    true
  );
}

/* ---------- MULTI-PROFILE SWITCHER MODAL ---------- */
function openProfileSwitcherModal(confirmDeleteId = null) {
  syncActiveProfileFromState();
  const listHtml = state.profiles.map((p) => {
    const isActive = p.id === state.activeProfileId;
    const isConfirmingDel = confirmDeleteId === p.id;
    const skillCount = (p.user.skillsTeach || []).length + (p.user.skillsSeek || []).length;
    return `
      <div>
        <div class="profile-switch-card ${isActive ? 'active' : ''}">
          <img src="${sanitizeAvatarSrc(p.user.avatar)}" alt="${escapeHtml(p.user.name)}" class="avatar avatar-md" />
          <div class="psc-meta">
            <div class="psc-name-row">
              <span class="psc-name">${escapeHtml(p.user.name)}</span>
              ${isActive ? `<span class="badge badge-lime" style="font-size:10.5px;padding:3px 9px;">Aktif</span>` : ''}
            </div>
            <div class="psc-sub">${escapeHtml(p.user.major)} • ${escapeHtml(p.user.university)}</div>
            <div class="psc-stats">
              ${formatHours(p.user.balanceHours)} • ${skillCount} skill • Diperbarui ${escapeHtml(formatUpdatedAt(p.updatedAt))}
            </div>
          </div>
          <div class="psc-actions">
            ${!isActive ? `<button type="button" class="btn btn-lime btn-sm psc-use-btn" data-id="${escapeHtml(p.id)}">Pakai</button>` : ''}
            <button type="button" class="btn-icon-sm psc-edit-btn" data-id="${escapeHtml(p.id)}" title="Edit profil ${escapeHtml(p.user.firstName)}" aria-label="Edit profil">${Icons.edit(14)}</button>
            ${state.profiles.length > 1 ? `
              <button type="button" class="btn-icon-sm danger psc-del-btn" data-id="${escapeHtml(p.id)}" title="Hapus profil" aria-label="Hapus profil">${Icons.trash(14)}</button>
            ` : ''}
          </div>
        </div>
        ${isConfirmingDel ? `
          <div class="inline-confirm-bar" style="margin-top:6px;">
            <span>Hapus profil "${escapeHtml(p.user.name)}"?</span>
            <div class="inline-confirm-actions">
              <button type="button" class="btn btn-outline btn-sm" id="del-prof-cancel">Batal</button>
              <button type="button" class="btn btn-coral btn-sm" id="del-prof-confirm" data-id="${escapeHtml(p.id)}">Ya, Hapus</button>
            </div>
          </div>
        ` : ''}
      </div>
    `;
  }).join('');

  openModal(
    'Ganti Profil Akun',
    `
      <p style="font-size:13px;color:var(--ink-secondary);line-height:1.45;">
        Setiap profil menyimpan jadwal sesi, saldo <strong>Time Pass</strong>, skill, chat, dan portofolio secara terpisah di browser.
      </p>
      <div class="profile-switch-list">
        ${listHtml}
      </div>
      <div class="backup-box">
        <div class="backup-box-row">
          <div>
            <div style="font-weight:800;font-size:13px;">Simpan / Pulihkan File Profil (.json)</div>
            <div style="font-size:11.5px;color:var(--ink-muted);">Unduh backup lokal atau muat profil dari file JSON.</div>
          </div>
        </div>
        <div class="backup-actions-wrap">
          <button type="button" class="btn btn-outline btn-sm" id="sw-export-all-btn">${Icons.download(13)} Backup Semua</button>
          <button type="button" class="btn btn-outline btn-sm" id="sw-import-btn">${Icons.upload(13)} Impor File</button>
          <input type="file" id="sw-import-input" accept=".json,application/json" hidden />
        </div>
      </div>
    `,
    `
      <button type="button" class="btn btn-outline" onclick="closeOverlay()">Tutup</button>
      <button type="button" class="btn btn-lime" id="sw-create-new-btn">${Icons.plus(15)} Buat Profil Baru</button>
    `,
    true
  );

  document.querySelectorAll('.psc-use-btn').forEach((btn) => {
    btn.onclick = () => switchProfile(btn.dataset.id);
  });
  document.querySelectorAll('.psc-edit-btn').forEach((btn) => {
    btn.onclick = () => openSettingsModal(btn.dataset.id);
  });
  document.querySelectorAll('.psc-del-btn').forEach((btn) => {
    btn.onclick = () => openProfileSwitcherModal(btn.dataset.id);
  });
  const cancelDel = document.getElementById('del-prof-cancel');
  if (cancelDel) cancelDel.onclick = () => openProfileSwitcherModal(null);
  const confirmDel = document.getElementById('del-prof-confirm');
  if (confirmDel) {
    confirmDel.onclick = () => {
      deleteProfileById(confirmDel.dataset.id);
      openProfileSwitcherModal(null);
    };
  }
  document.getElementById('sw-create-new-btn').onclick = () => openCreateProfileModal();
  document.getElementById('sw-export-all-btn').onclick = () => exportProfilesJson('all');
  const impInput = document.getElementById('sw-import-input');
  document.getElementById('sw-import-btn').onclick = () => impInput.click();
  impInput.onchange = (e) => {
    const file = e.target.files && e.target.files[0];
    if (file) importProfilesJson(file, 'merge', () => openProfileSwitcherModal(null));
    impInput.value = '';
  };
}

/* ---------- BACKUP & RESTORE JSON MODAL ---------- */
function openBackupModal() {
  const active = getActiveProfile();
  let importMode = 'merge';

  openModal(
    'Backup & Impor File Profil',
    `
      <div style="font-size:13.5px;color:var(--ink-secondary);line-height:1.5;">
        Simpan data akun TukarBisa kamu ke file <strong>.json</strong> agar aman dipindah perangkat atau dipulihkan kapan saja.
      </div>
      <div class="card-outline" style="padding:14px 16px;background:var(--lime-soft);display:flex;flex-direction:column;gap:10px;">
        <div style="font-weight:800;font-size:14px;">Ekspor ke File (.json)</div>
        <div class="backup-actions-wrap">
          <button type="button" class="btn btn-dark btn-sm" id="bk-export-active-btn">
            ${Icons.download(14)} Profil ${escapeHtml(active.user.firstName)}
          </button>
          <button type="button" class="btn btn-outline btn-sm" id="bk-export-all-btn">
            ${Icons.download(14)} Semua Profil (${state.profiles.length})
          </button>
        </div>
      </div>

      <div class="backup-box">
        <div style="font-weight:800;font-size:14px;">Impor dari File (.json)</div>
        <div class="segmented" id="bk-mode-seg">
          <button type="button" class="seg-btn active" data-mode="merge">Gabungkan (Aman)</button>
          <button type="button" class="seg-btn" data-mode="replace">Timpa Semua</button>
        </div>
        <div style="font-size:12px;color:var(--ink-muted);" id="bk-mode-desc">
          Menambah profil baru &amp; memperbarui ID yang cocok tanpa menghapus akun lain.
        </div>
        <div class="backup-actions-wrap">
          <button type="button" class="btn btn-lime btn-sm" id="bk-import-btn">
            ${Icons.upload(14)} Pilih File JSON
          </button>
          <input type="file" id="bk-import-input" accept=".json,application/json" hidden />
        </div>
      </div>
    `,
    `<button type="button" class="btn btn-outline" onclick="closeOverlay()">Tutup</button>`
  );

  document.getElementById('bk-export-active-btn').onclick = () => exportProfilesJson('single');
  document.getElementById('bk-export-all-btn').onclick = () => exportProfilesJson('all');
  document.querySelectorAll('#bk-mode-seg .seg-btn').forEach((btn) => {
    btn.onclick = () => {
      importMode = btn.dataset.mode;
      document.querySelectorAll('#bk-mode-seg .seg-btn').forEach((b) => b.classList.toggle('active', b === btn));
      document.getElementById('bk-mode-desc').textContent = importMode === 'replace'
        ? 'Perhatian: mengganti seluruh daftar profil saat ini dengan isi file backup.'
        : 'Menambah profil baru & memperbarui ID yang cocok tanpa menghapus akun lain.';
    };
  });
  const impInput = document.getElementById('bk-import-input');
  document.getElementById('bk-import-btn').onclick = () => impInput.click();
  impInput.onchange = (e) => {
    const file = e.target.files && e.target.files[0];
    if (file) importProfilesJson(file, importMode, () => closeOverlay(true));
    impInput.value = '';
  };
}

/* ---------- EDIT / CREATE PROFILE FORM MODAL (Live Preview, Validation, Canvas Avatar, Dirty Guard) ---------- */
function openProfileFormModal(mode = 'edit', targetProfileId = null) {
  const isCreate = mode === 'create';
  const targetProfile = isCreate ? null : (getProfileById(targetProfileId) || getActiveProfile());
  const isEditingActive = !isCreate && targetProfile && targetProfile.id === state.activeProfileId;

  const initial = isCreate
    ? {
        name: '',
        email: '',
        major: 'S1 Sistem Informasi',
        university: 'Telkom University',
        semester: 'Sem 1',
        bio: '',
        avatar: 'assets/avatars/sinta.svg'
      }
    : {
        name: String(targetProfile.user.name || ''),
        email: String(targetProfile.user.email || ''),
        major: String(targetProfile.user.major || ''),
        university: String(targetProfile.user.university || ''),
        semester: String(targetProfile.user.semester || 'Sem 5'),
        bio: String(targetProfile.user.bio || ''),
        avatar: sanitizeAvatarSrc(targetProfile.user.avatar)
      };

  const draft = { ...initial };
  let discardConfirmed = false;
  let resetConfirmOpen = false;

  const isDirty = () => (
    draft.name.trim() !== initial.name.trim() ||
    draft.email.trim() !== initial.email.trim() ||
    draft.major.trim() !== initial.major.trim() ||
    draft.university.trim() !== initial.university.trim() ||
    draft.semester !== initial.semester ||
    draft.bio.trim() !== initial.bio.trim() ||
    draft.avatar !== initial.avatar
  );

  const validate = () => {
    const errs = {};
    const nm = draft.name.trim();
    const em = draft.email.trim();
    const mj = draft.major.trim();
    const un = draft.university.trim();
    if (nm.length < 2) errs.name = 'Nama minimal 2 karakter.';
    else if (nm.length > 50) errs.name = 'Nama maksimal 50 karakter.';
    if (em && !isValidEmail(em)) errs.email = 'Format email belum valid.';
    if (mj.length < 2) errs.major = 'Jurusan wajib diisi.';
    if (un.length < 2) errs.university = 'Nama kampus wajib diisi.';
    if (draft.bio.length > 180) errs.bio = 'Bio maksimal 180 karakter.';
    return errs;
  };

  openModal(
    isCreate ? 'Buat Profil Baru' : (isEditingActive ? 'Pengaturan & Edit Profil' : `Edit Profil ${escapeHtml(targetProfile.user.firstName)}`),
    `
      <div class="live-preview-card">
        <img id="lp-avatar" src="${sanitizeAvatarSrc(draft.avatar)}" alt="Preview avatar" class="avatar avatar-md" />
        <div class="live-preview-meta">
          <div class="live-preview-name" id="lp-name">${escapeHtml(draft.name || 'Nama Mahasiswa Baru')}</div>
          <div class="live-preview-sub" id="lp-sub">${escapeHtml(draft.major)} • ${escapeHtml(draft.university)} • ${escapeHtml(draft.semester)}</div>
          <div class="live-preview-bio" id="lp-bio">${escapeHtml(draft.bio || 'Bio singkatmu akan tampil di kartu profil seperti ini.')}</div>
        </div>
      </div>

      <div class="avatar-picker-box">
        <div class="avatar-picker-head">
          <label style="font-size:12.5px;font-weight:800;">Pilih Avatar atau Upload Foto</label>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" class="btn btn-outline btn-sm" id="pf-upload-avatar-btn">
              ${Icons.camera(13)} Upload Foto
            </button>
            <button type="button" class="btn btn-ghost btn-sm" id="pf-reset-svg-btn" style="font-size:11.5px;display:${draft.avatar.startsWith('data:image/') ? 'inline-flex' : 'none'};">
              Pakai SVG
            </button>
            <input type="file" id="pf-avatar-file" accept="image/png,image/jpeg,image/webp" hidden />
          </div>
        </div>
        <div class="avatar-preset-grid" id="pf-avatar-grid">
          ${AVATAR_PRESETS.map((av) => `
            <button type="button" class="avatar-preset-btn ${draft.avatar === av.src ? 'selected' : ''}" data-src="${av.src}" title="${av.label}">
              <img src="${av.src}" alt="${av.label}" />
            </button>
          `).join('')}
        </div>
        <div id="pf-avatar-err" class="field-error" style="display:none;"></div>
      </div>

      <div class="form-grid-2">
        <div class="field">
          <label for="pf-name">Nama Lengkap *</label>
          <input class="input" id="pf-name" maxlength="50" placeholder="cth: Bima Pratama" value="${escapeHtml(draft.name)}" />
          <div class="field-meta"><span class="field-error" id="err-name"></span></div>
        </div>
        <div class="field">
          <label for="pf-email">Email Kampus (opsional)</label>
          <input class="input" id="pf-email" type="email" maxlength="80" placeholder="nama@student.example.com" value="${escapeHtml(draft.email)}" />
          <div class="field-meta"><span class="field-error" id="err-email"></span></div>
        </div>
      </div>

      <div class="form-grid-2">
        <div class="field">
          <label for="pf-major">Jurusan *</label>
          <input class="input" id="pf-major" maxlength="50" placeholder="cth: S1 Sistem Informasi" value="${escapeHtml(draft.major)}" />
          <div class="field-meta"><span class="field-error" id="err-major"></span></div>
        </div>
        <div class="field">
          <label for="pf-uni">Kampus *</label>
          <input class="input" id="pf-uni" maxlength="60" placeholder="cth: Telkom University" value="${escapeHtml(draft.university)}" />
          <div class="field-meta"><span class="field-error" id="err-uni"></span></div>
        </div>
      </div>

      <div class="field">
        <label for="pf-sem">Semester</label>
        <select class="select" id="pf-sem">
          ${SEMESTER_OPTIONS.map((s) => `<option value="${s}" ${draft.semester === s ? 'selected' : ''}>${s}</option>`).join('')}
        </select>
      </div>

      <div class="field">
        <label for="pf-bio">Bio Singkat</label>
        <textarea class="textarea" id="pf-bio" maxlength="180" placeholder="Ceritain skill yang kamu suka &amp; target belajar...">${escapeHtml(draft.bio)}</textarea>
        <div class="field-meta">
          <span class="field-error" id="err-bio"></span>
          <span class="char-counter" id="pf-bio-count">${draft.bio.length}/180</span>
        </div>
      </div>

      ${!isCreate ? `
        <div style="font-size:11.5px;font-weight:600;color:var(--ink-muted);">
          Terakhir disimpan: <strong>${escapeHtml(formatUpdatedAt(targetProfile.updatedAt))}</strong>
        </div>
      ` : `
        <div class="booking-summary-box" style="background:var(--lime-soft);border-color:var(--ink);">
          <span>🎁 Profil baru otomatis mendapat bonus <strong>+1 Jam Time Pass</strong> dan langsung diaktifkan.</span>
        </div>
      `}

      ${isEditingActive ? `
        <div class="backup-box">
          <div class="backup-box-row">
            <div>
              <div style="font-weight:800;font-size:13px;">File Profil &amp; Reset Data</div>
              <div style="font-size:11.5px;color:var(--ink-muted);">Ekspor/impor JSON atau kembalikan semua akun demo awal.</div>
            </div>
            <button type="button" class="btn btn-outline btn-sm" id="pf-reset-demo-btn">Reset Demo</button>
          </div>
          <div class="backup-actions-wrap">
            <button type="button" class="btn btn-outline btn-sm" id="pf-export-single-btn">${Icons.download(13)} Ekspor Profil Ini</button>
            <button type="button" class="btn btn-outline btn-sm" id="pf-export-all-btn">${Icons.download(13)} Ekspor Semua</button>
            <button type="button" class="btn btn-outline btn-sm" id="pf-import-btn">${Icons.upload(13)} Impor JSON</button>
            <input type="file" id="pf-import-input" accept=".json,application/json" hidden />
          </div>
          <div id="pf-reset-confirm" class="inline-confirm-bar" style="display:none;">
            <span>Kembalikan semua profil, sesi &amp; chat ke awal?</span>
            <div class="inline-confirm-actions">
              <button type="button" class="btn btn-outline btn-sm" id="pf-reset-cancel">Batal</button>
              <button type="button" class="btn btn-coral btn-sm" id="pf-reset-yes">Ya, Reset</button>
            </div>
          </div>
        </div>
      ` : ''}

      <div id="unsaved-confirm-bar" class="inline-confirm-bar" style="display:none;">
        <span>Ada perubahan yang belum disimpan. Buang perubahan?</span>
        <div class="inline-confirm-actions">
          <button type="button" class="btn btn-outline btn-sm" id="unsaved-stay-btn">Tetap Edit</button>
          <button type="button" class="btn btn-coral btn-sm" id="unsaved-discard-btn">Buang</button>
        </div>
      </div>
    `,
    `
      <button type="button" class="btn btn-outline" id="pf-cancel-btn">Batal</button>
      <button type="button" class="btn btn-lime" id="pf-save-btn">
        ${Icons.save(15)} ${isCreate ? 'Buat & Pakai Profil' : 'Simpan Perubahan'}
      </button>
    `,
    true,
    {
      headerExtraHtml: isCreate
        ? `<span class="dirty-badge clean" id="profile-dirty-badge">Profil Baru</span>`
        : `<span class="dirty-badge clean" id="profile-dirty-badge">✓ Tersimpan</span>`,
      onBeforeClose: () => {
        if (discardConfirmed || !isDirty()) return true;
        const bar = document.getElementById('unsaved-confirm-bar');
        if (bar) {
          bar.style.display = 'flex';
          bar.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
        return false;
      }
    }
  );

  const nameEl = document.getElementById('pf-name');
  const emailEl = document.getElementById('pf-email');
  const majorEl = document.getElementById('pf-major');
  const uniEl = document.getElementById('pf-uni');
  const semEl = document.getElementById('pf-sem');
  const bioEl = document.getElementById('pf-bio');
  const saveBtn = document.getElementById('pf-save-btn');
  const dirtyBadge = document.getElementById('profile-dirty-badge');
  const resetSvgBtn = document.getElementById('pf-reset-svg-btn');
  const avatarErrEl = document.getElementById('pf-avatar-err');

  function refreshFormUI() {
    // Live preview
    document.getElementById('lp-avatar').src = sanitizeAvatarSrc(draft.avatar);
    document.getElementById('lp-name').textContent = draft.name.trim() || 'Nama Mahasiswa Baru';
    document.getElementById('lp-sub').textContent = `${draft.major.trim() || 'Jurusan'} • ${draft.university.trim() || 'Kampus'} • ${draft.semester}`;
    document.getElementById('lp-bio').textContent = draft.bio.trim() || 'Bio singkatmu akan tampil di kartu profil seperti ini.';
    document.getElementById('pf-bio-count').textContent = `${draft.bio.length}/180`;

    // Avatar preset highlight & reset button
    document.querySelectorAll('#pf-avatar-grid .avatar-preset-btn').forEach((btn) => {
      btn.classList.toggle('selected', btn.dataset.src === draft.avatar);
    });
    if (resetSvgBtn) {
      resetSvgBtn.style.display = draft.avatar.startsWith('data:image/') ? 'inline-flex' : 'none';
    }

    // Dirty indicator
    const dirty = isDirty();
    if (dirtyBadge) {
      if (isCreate) {
        dirtyBadge.className = `dirty-badge ${dirty ? 'dirty' : 'clean'}`;
        dirtyBadge.textContent = dirty ? '● Belum dibuat' : 'Profil Baru';
      } else {
        dirtyBadge.className = `dirty-badge ${dirty ? 'dirty' : 'clean'}`;
        dirtyBadge.textContent = dirty ? '● Belum disimpan' : '✓ Tersimpan';
      }
    }
    if (!dirty) {
      const bar = document.getElementById('unsaved-confirm-bar');
      if (bar) bar.style.display = 'none';
    }

    // Validation
    const errs = validate();
    const map = [
      ['name', nameEl, 'err-name'],
      ['email', emailEl, 'err-email'],
      ['major', majorEl, 'err-major'],
      ['university', uniEl, 'err-uni'],
      ['bio', bioEl, 'err-bio']
    ];
    map.forEach(([key, inputEl, errId]) => {
      const eEl = document.getElementById(errId);
      const msg = errs[key] || '';
      if (eEl) eEl.textContent = msg;
      if (inputEl) inputEl.classList.toggle('is-invalid', Boolean(msg));
    });

    const hasErr = Object.keys(errs).length > 0;
    const canSave = isCreate ? !hasErr : (!hasErr && dirty);
    saveBtn.disabled = !canSave;
    saveBtn.style.opacity = canSave ? '1' : '0.55';
    saveBtn.style.cursor = canSave ? 'pointer' : 'not-allowed';
  }

  nameEl.oninput = (e) => { draft.name = e.target.value; refreshFormUI(); };
  emailEl.oninput = (e) => { draft.email = e.target.value; refreshFormUI(); };
  majorEl.oninput = (e) => { draft.major = e.target.value; refreshFormUI(); };
  uniEl.oninput = (e) => { draft.university = e.target.value; refreshFormUI(); };
  semEl.onchange = (e) => { draft.semester = e.target.value; refreshFormUI(); };
  bioEl.oninput = (e) => { draft.bio = e.target.value; refreshFormUI(); };

  document.querySelectorAll('#pf-avatar-grid .avatar-preset-btn').forEach((btn) => {
    btn.onclick = () => {
      draft.avatar = btn.dataset.src;
      if (avatarErrEl) avatarErrEl.style.display = 'none';
      refreshFormUI();
    };
  });

  const avatarFileInput = document.getElementById('pf-avatar-file');
  document.getElementById('pf-upload-avatar-btn').onclick = () => avatarFileInput.click();
  avatarFileInput.onchange = (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    compressAvatarFile(
      file,
      (compressedDataUrl) => {
        draft.avatar = compressedDataUrl;
        if (avatarErrEl) avatarErrEl.style.display = 'none';
        refreshFormUI();
        showToast('Foto siap! Klik Simpan Perubahan.', 'lime');
      },
      (errMsg) => {
        if (avatarErrEl) {
          avatarErrEl.textContent = errMsg;
          avatarErrEl.style.display = 'block';
        }
        showToast(errMsg, 'coral');
      }
    );
    avatarFileInput.value = '';
  };

  if (resetSvgBtn) {
    resetSvgBtn.onclick = () => {
      draft.avatar = initial.avatar.startsWith('assets/avatars/') ? initial.avatar : 'assets/avatars/zaki.svg';
      refreshFormUI();
    };
  }

  document.getElementById('pf-cancel-btn').onclick = () => closeOverlay(false);
  document.getElementById('unsaved-stay-btn').onclick = () => {
    document.getElementById('unsaved-confirm-bar').style.display = 'none';
  };
  document.getElementById('unsaved-discard-btn').onclick = () => {
    discardConfirmed = true;
    closeOverlay(true);
  };

  saveBtn.onclick = () => {
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      refreshFormUI();
      showToast('Periksa lagi kolom yang bertanda merah.', 'coral');
      return;
    }
    if (isCreate) {
      discardConfirmed = true;
      createNewProfile(draft);
    } else {
      discardConfirmed = true;
      const ok = updateProfileById(targetProfile.id, draft);
      if (ok) closeOverlay(true);
    }
  };

  if (isEditingActive) {
    document.getElementById('pf-export-single-btn').onclick = () => exportProfilesJson('single');
    document.getElementById('pf-export-all-btn').onclick = () => exportProfilesJson('all');
    const pfImp = document.getElementById('pf-import-input');
    document.getElementById('pf-import-btn').onclick = () => pfImp.click();
    pfImp.onchange = (e) => {
      const file = e.target.files && e.target.files[0];
      if (file) {
        importProfilesJson(file, 'merge', () => {
          discardConfirmed = true;
          closeOverlay(true);
        });
      }
      pfImp.value = '';
    };
    const rConfirmBox = document.getElementById('pf-reset-confirm');
    document.getElementById('pf-reset-demo-btn').onclick = () => {
      resetConfirmOpen = !resetConfirmOpen;
      rConfirmBox.style.display = resetConfirmOpen ? 'flex' : 'none';
    };
    document.getElementById('pf-reset-cancel').onclick = () => {
      resetConfirmOpen = false;
      rConfirmBox.style.display = 'none';
    };
    document.getElementById('pf-reset-yes').onclick = () => {
      discardConfirmed = true;
      closeOverlay(true);
      resetAllData();
    };
  }

  refreshFormUI();
  nameEl.focus();
}

/* Profile Settings Modal wrapper (edit active or specified profile) */
function openSettingsModal(profileId = null) {
  openProfileFormModal('edit', profileId || state.activeProfileId);
}

/* Create New Profile Modal wrapper */
function openCreateProfileModal() {
  openProfileFormModal('create');
}

/* Interactive Chat Drawer */
function openChatDrawer(partnerId) {
  activeModalCloseGuard = null;
  const p = getPartnerById(partnerId);
  if (!state.chats[p.id]) {
    state.chats[p.id] = [
      { from: 'them', text: `Halo ${state.user.firstName}! Ada yang bisa kita diskusikan soal ${p.teachShort}?`, time: 'Baru saja' }
    ];
  }

  const renderDrawer = () => {
    const msgs = state.chats[p.id];
    const root = document.getElementById('overlay-root');
    root.innerHTML = `
      <div class="drawer-backdrop" id="drawer-backdrop">
        <div class="drawer-panel" role="dialog" aria-label="Chat dengan ${escapeHtml(p.name)}">
          <div class="chat-head">
            <img src="${sanitizeAvatarSrc(p.avatar)}" class="avatar avatar-sm" alt="${escapeHtml(p.name)}" />
            <div style="flex:1;min-width:0;">
              <div style="font-weight:800;font-size:15px;">${escapeHtml(p.name)}</div>
              <div style="font-size:12px;color:#2E7D32;font-weight:700;">● Aktif • ${escapeHtml(p.mode)}</div>
            </div>
            <button class="btn-icon" id="drawer-close-btn" aria-label="Tutup chat">${Icons.x(17)}</button>
          </div>
          <div class="chat-messages" id="chat-messages">
            ${msgs.map((m) => `
              <div class="bubble-row ${m.from}">
                <div class="bubble">${escapeHtml(m.text)}</div>
                <span class="bubble-time">${escapeHtml(m.time)}</span>
              </div>
            `).join('')}
          </div>
          <div class="chat-quick-chips">
            <button class="chat-chip" data-text="Boleh kirim link GMeet?">Kirim link GMeet</button>
            <button class="chat-chip" data-text="Ketemu di Perpus Lt. 3 ya!">Perpus Lt. 3</button>
            <button class="chat-chip" data-text="Aku udah siap latihan nih 🚀">Sudah siap!</button>
          </div>
          <form class="chat-input-row" id="chat-form">
            <input class="input" id="chat-input" placeholder="Tulis pesan..." autocomplete="off" />
            <button type="submit" class="btn-icon dark" aria-label="Kirim">${Icons.send(16)}</button>
          </form>
        </div>
      </div>`;

    const msgBox = document.getElementById('chat-messages');
    msgBox.scrollTop = msgBox.scrollHeight;

    document.getElementById('drawer-close-btn').onclick = () => closeOverlay(true);
    document.getElementById('drawer-backdrop').onclick = (e) => {
      if (e.target.id === 'drawer-backdrop') closeOverlay(true);
    };

    const sendText = (text) => {
      const clean = text.trim();
      if (!clean) return;
      const now = new Date();
      const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      state.chats[p.id].push({ from: 'me', text: clean, time: timeStr });
      saveState();
      renderDrawer();

      const activeFirstName = state.user.firstName;
      setTimeout(() => {
        const replies = [
          `Siap ${activeFirstName}! Nanti aku kabarin pas sudah siap ya.`,
          `Mantap, semangat belajar bareng ${p.teachShort}! 🙌`,
          `Oke dicatat! Jangan lupa bawa catatan biar makin cepat paham.`
        ];
        state.chats[p.id].push({
          from: 'them',
          text: replies[Math.floor(Math.random() * replies.length)],
          time: timeStr
        });
        saveState();
        if (document.getElementById('chat-messages')) renderDrawer();
      }, 650);
    };

    document.querySelectorAll('.chat-chip').forEach((chip) => {
      chip.onclick = () => sendText(chip.dataset.text);
    });
    document.getElementById('chat-form').onsubmit = (e) => {
      e.preventDefault();
      sendText(document.getElementById('chat-input').value);
    };
  };

  renderDrawer();
}
