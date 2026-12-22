/* ==========================================================================
   Main Application Router, Event Bindings & Boot Sequence
   ========================================================================== */

const ROUTE_TITLES = {
  explore: 'Eksplor',
  partner: 'Detail Partner',
  sessions: 'Sesi Saya',
  wallet: 'Dompet Waktu',
  profile: 'Profil Kamu'
};

function navigate(route, partnerId = null) {
  state.route = route;
  if (partnerId) state.selectedPartnerId = partnerId;
  saveState();
  renderApp();
  const wrapper = document.getElementById('view-root');
  if (wrapper && state.mobilePreview) wrapper.scrollTop = 0;
  else window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toggleMobilePreview() {
  state.mobilePreview = !state.mobilePreview;
  document.body.classList.toggle('mobile-preview', state.mobilePreview);
  saveState();
  renderShellMeta();
  showToast(state.mobilePreview ? 'Mode Preview HP aktif' : 'Kembali ke layout Web Desktop');
}

function renderShellMeta() {
  document.body.classList.toggle('mobile-preview', !!state.mobilePreview);

  const activeNav = state.route === 'partner' ? 'explore' : state.route;
  document.querySelectorAll('[data-nav]').forEach((el) => {
    el.classList.toggle('active', el.dataset.nav === activeNav);
  });

  // Update session badge count
  const upCnt = getUpcomingCount();
  document.querySelectorAll('.js-session-badge').forEach((b) => {
    b.textContent = upCnt;
    b.style.display = upCnt > 0 ? 'grid' : 'none';
  });

  // Update sidebar mini wallet
  const swmBal = document.getElementById('swm-balance');
  const swmDots = document.getElementById('swm-dots');
  if (swmBal) swmBal.textContent = `${Number(state.user.balanceHours).toFixed(1)} Jam`;
  if (swmDots) {
    const filled = Math.min(5, Math.round(state.user.balanceHours));
    swmDots.innerHTML = Array.from({ length: 5 }).map((_, i) =>
      `<span class="swm-dot ${i < filled ? 'filled' : 'empty'}"></span>`
    ).join('');
  }

  // Update sidebar user info + avatar
  const safeAvatar = sanitizeAvatarSrc(state.user.avatar);
  const sImg = document.getElementById('sidebar-user-avatar');
  const sName = document.getElementById('sidebar-user-name');
  const sSub = document.getElementById('sidebar-user-sub');
  if (sImg) { sImg.src = safeAvatar; sImg.alt = state.user.name; }
  if (sName) sName.textContent = state.user.name;
  if (sSub) sSub.textContent = `${state.user.major} • ★ ${state.user.rating}`;

  // Update topbar quick profile switcher pill
  const tImg = document.getElementById('topbar-avatar-img');
  const tName = document.getElementById('topbar-avatar-name');
  if (tImg) { tImg.src = safeAvatar; tImg.alt = state.user.name; }
  if (tName) tName.textContent = state.user.firstName;

  // Topbar breadcrumb
  const bc = document.getElementById('topbar-breadcrumb');
  if (bc) {
    if (state.route === 'partner') {
      const p = getPartnerById(state.selectedPartnerId);
      bc.innerHTML = `<span>TukarBisa</span> / <a href="#" id="bc-explore" style="text-decoration:underline;">Eksplor</a> / <strong>${escapeHtml(p.name)}</strong>`;
      const bcLink = document.getElementById('bc-explore');
      if (bcLink) bcLink.onclick = (e) => { e.preventDefault(); navigate('explore'); };
    } else {
      bc.innerHTML = `<span>TukarBisa</span> / <strong>${ROUTE_TITLES[state.route] || 'Eksplor'}</strong>`;
    }
  }

  // Preview mode button label
  const pvBtn = document.getElementById('preview-mode-btn');
  if (pvBtn) {
    pvBtn.innerHTML = state.mobilePreview
      ? `${Icons.monitor(15)} <span class="desktop-only">Mode Web</span>`
      : `${Icons.phone(15)} <span class="desktop-only">Preview HP</span>`;
  }

  // Notification unread dot
  const unread = getUnreadNotifCount();
  const ndot = document.getElementById('notif-unread-dot');
  if (ndot) ndot.style.display = unread > 0 ? 'block' : 'none';
}

function bindViewEvents() {
  const r = state.route;

  if (r === 'explore') {
    const creditPill = document.getElementById('explore-credit-pill');
    if (creditPill) creditPill.onclick = () => navigate('wallet');

    const searchInput = document.getElementById('explore-search-input');
    if (searchInput) {
      searchInput.oninput = (e) => {
        state.explore.query = e.target.value;
        saveState();
        const pos = e.target.selectionStart;
        renderApp();
        const ni = document.getElementById('explore-search-input');
        if (ni) { ni.focus(); ni.setSelectionRange(pos, pos); }
      };
    }

    const filterBtn = document.getElementById('explore-filter-btn');
    if (filterBtn) filterBtn.onclick = openFilterModal;

    document.querySelectorAll('#category-pill-row [data-cat]').forEach((btn) => {
      btn.onclick = () => {
        state.explore.category = btn.dataset.cat;
        saveState();
        renderApp();
      };
    });

    const quickSaved = document.getElementById('quick-saved-pill');
    if (quickSaved) {
      quickSaved.onclick = () => {
        state.explore.onlySaved = !state.explore.onlySaved;
        saveState();
        renderApp();
      };
    }

    const clearLink = document.getElementById('clear-filter-link');
    if (clearLink) {
      clearLink.onclick = () => {
        state.explore = { ...state.explore, methodFilter: 'Semua', minRating: 0, onlySaved: false, sortBy: 'match' };
        saveState();
        renderApp();
      };
    }

    document.querySelectorAll('[data-partner-id]').forEach((card) => {
      card.onclick = () => navigate('partner', card.dataset.partnerId);
    });
  }

  if (r === 'partner') {
    const p = getPartnerById(state.selectedPartnerId);
    document.getElementById('back-to-explore-btn').onclick = () => navigate('explore');

    document.getElementById('toggle-save-partner-btn').onclick = () => {
      if (state.savedPartnerIds.includes(p.id)) {
        state.savedPartnerIds = state.savedPartnerIds.filter((x) => x !== p.id);
        showToast(`${p.shortName} dihapus dari favorit`);
      } else {
        state.savedPartnerIds.push(p.id);
        showToast(`${p.shortName} disimpan ke favorit!`, 'lime');
      }
      saveState();
      renderApp();
    };

    document.getElementById('partner-chat-btn').onclick = () => openChatDrawer(p.id);
    document.getElementById('partner-chat-cta').onclick = () => openChatDrawer(p.id);

    document.querySelectorAll('[data-pt-idx]').forEach((card) => {
      card.onclick = () => {
        const item = p.portfolios[Number(card.dataset.ptIdx)];
        if (item) openPortfolioModal(item);
      };
    });

    document.querySelectorAll('#booking-method-seg [data-method]').forEach((btn) => {
      btn.onclick = () => {
        state.bookingDraft.method = btn.dataset.method;
        saveState();
        renderApp();
      };
    });
    document.querySelectorAll('#booking-date-grid [data-date]').forEach((btn) => {
      btn.onclick = () => {
        state.bookingDraft.date = btn.dataset.date;
        saveState();
        renderApp();
      };
    });
    document.querySelectorAll('#booking-time-grid [data-time]').forEach((btn) => {
      btn.onclick = () => {
        state.bookingDraft.time = btn.dataset.time;
        saveState();
        renderApp();
      };
    });

    document.getElementById('open-booking-confirm-btn').onclick = () => openBookingModal(p.id);
  }

  if (r === 'sessions') {
    const nb = document.getElementById('sessions-new-barter-btn');
    if (nb) nb.onclick = () => navigate('explore');

    document.querySelectorAll('#sessions-tab-seg [data-tab]').forEach((btn) => {
      btn.onclick = () => {
        state.sessionsTab = btn.dataset.tab;
        saveState();
        renderApp();
      };
    });
    document.querySelectorAll('.complete-ses-btn').forEach((btn) => {
      btn.onclick = () => openCompleteSessionModal(btn.dataset.id);
    });
    document.querySelectorAll('.chat-ses-btn').forEach((btn) => {
      btn.onclick = () => openChatDrawer(btn.dataset.partner);
    });
    document.querySelectorAll('.accept-ses-btn').forEach((btn) => {
      btn.onclick = () => {
        const s = state.sessions.find((x) => x.id === btn.dataset.id);
        if (!s) return;
        s.status = 'upcoming';
        s.badgeLeft = 'Terkonfirmasi';
        s.badgeLeftTone = 'soft';
        addNotification('Sesi Diterima!', `Kamu menerima sesi "${s.topic}" bareng ${s.partnerName}.`);
        saveState();
        state.sessionsTab = 'upcoming';
        renderApp();
        showToast('Sesi dikonfirmasi!', 'lime');
      };
    });
    document.querySelectorAll('.decline-ses-btn').forEach((btn) => {
      btn.onclick = () => {
        state.sessions = state.sessions.filter((x) => x.id !== btn.dataset.id);
        saveState();
        renderApp();
        showToast('Permintaan sesi ditolak');
      };
    });
  }

  if (r === 'wallet') {
    document.getElementById('wallet-help-btn').onclick = openWalletHelpModal;
    document.getElementById('wallet-teach-btn').onclick = () => {
      state.user.isOpenSlot = true;
      saveState();
      navigate('profile');
      showToast('Slot mengajar aktif! Partner bisa booking jadwalmu.', 'lime');
    };
    document.getElementById('wallet-find-btn').onclick = () => navigate('explore');
    const expBtn = document.getElementById('wallet-export-btn');
    if (expBtn) expBtn.onclick = exportWalletCsv;

    document.querySelectorAll('#wallet-filter-row [data-wf]').forEach((btn) => {
      btn.onclick = () => {
        state.walletFilter = btn.dataset.wf;
        saveState();
        renderApp();
      };
    });
  }

  if (r === 'profile') {
    document.getElementById('profile-settings-btn').onclick = () => openSettingsModal(state.activeProfileId);
    document.getElementById('profile-edit-btn').onclick = () => openSettingsModal(state.activeProfileId);
    document.getElementById('profile-switch-btn').onclick = () => openProfileSwitcherModal();
    document.getElementById('profile-switch-inline-btn').onclick = () => openProfileSwitcherModal();
    document.getElementById('open-slot-toggle').onclick = () => {
      state.user.isOpenSlot = !state.user.isOpenSlot;
      saveState();
      renderApp();
      showToast(state.user.isOpenSlot ? 'Slot mengajar dibuka!' : 'Slot mengajar ditutup sementara', state.user.isOpenSlot ? 'lime' : 'dark');
    };
    document.getElementById('add-teach-skill-btn').onclick = () => openAddSkillModal('teach');
    document.getElementById('add-seek-skill-btn').onclick = () => openAddSkillModal('seek');
    document.querySelectorAll('.remove-skill-btn').forEach((btn) => {
      btn.onclick = () => {
        const arr = btn.dataset.kind === 'teach' ? state.user.skillsTeach : state.user.skillsSeek;
        arr.splice(Number(btn.dataset.idx), 1);
        saveState();
        renderApp();
        showToast('Skill dihapus');
      };
    });
    document.getElementById('menu-schedule-btn').onclick = openScheduleModal;
    document.getElementById('menu-portfolio-btn').onclick = openMyPortfoliosModal;
    document.getElementById('menu-reviews-btn').onclick = openReviewsModal;
    document.getElementById('menu-switch-profile-btn').onclick = () => openProfileSwitcherModal();
    document.getElementById('menu-backup-profile-btn').onclick = openBackupModal;
  }
}

function renderApp() {
  const root = document.getElementById('view-root');
  if (!root) return;

  let html = '';
  if (state.route === 'explore') html = renderExploreView();
  else if (state.route === 'partner') html = renderPartnerDetailView();
  else if (state.route === 'sessions') html = renderSessionsView();
  else if (state.route === 'wallet') html = renderWalletView();
  else if (state.route === 'profile') html = renderProfileView();

  root.innerHTML = html;
  renderShellMeta();
  bindViewEvents();
}

function toggleNotifPopover() {
  const slot = document.getElementById('notif-popover-slot');
  if (!slot) return;
  if (slot.innerHTML.trim()) {
    slot.innerHTML = '';
    return;
  }
  slot.innerHTML = `
    <div class="notif-popover">
      <div class="notif-head">
        <span>Notifikasi</span>
        <button id="mark-all-read-btn" style="font-size:12px;color:var(--ink-muted);font-weight:700;text-decoration:underline;">Tandai dibaca</button>
      </div>
      <div class="notif-list">
        ${state.notifications.map((n) => `
          <div class="notif-item ${n.unread ? 'unread' : ''}">
            <div style="flex:1;">
              <div style="font-weight:800;">${escapeHtml(n.title)}</div>
              <div style="color:var(--ink-secondary);margin-top:2px;">${escapeHtml(n.body)}</div>
              <div style="font-size:11px;color:var(--ink-muted);margin-top:3px;">${escapeHtml(n.time)}</div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>`;
  document.getElementById('mark-all-read-btn').onclick = () => {
    state.notifications.forEach((n) => { n.unread = false; });
    saveState();
    slot.innerHTML = '';
    renderShellMeta();
    showToast('Semua notifikasi ditandai dibaca');
  };
}

function boot() {
  // Inject crisp SVG icons in static shell
  document.querySelectorAll('[data-icon]').forEach((el) => {
    const fn = Icons[el.dataset.icon];
    if (fn) el.innerHTML = fn(Number(el.dataset.size) || 20);
  });

  // Bind navigation links (sidebar + bottom nav)
  document.querySelectorAll('[data-nav]').forEach((btn) => {
    btn.onclick = () => navigate(btn.dataset.nav);
  });

  document.getElementById('sidebar-wallet-mini').onclick = () => navigate('wallet');
  document.getElementById('sidebar-user-card').onclick = () => navigate('profile');
  document.getElementById('sidebar-switch-btn').onclick = (e) => {
    e.stopPropagation();
    openProfileSwitcherModal();
  };
  document.getElementById('topbar-switch-profile-btn').onclick = () => openProfileSwitcherModal();
  document.getElementById('preview-mode-btn').onclick = toggleMobilePreview;
  document.getElementById('notif-btn').onclick = (e) => {
    e.stopPropagation();
    toggleNotifPopover();
  };

  document.addEventListener('click', (e) => {
    const slot = document.getElementById('notif-popover-slot');
    if (slot && !e.target.closest('.notif-wrap')) slot.innerHTML = '';
  });

  // Keyboard shortcuts: Ctrl+K (search), Esc (close modal/drawer with unsaved guard)
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (state.route !== 'explore') navigate('explore');
      setTimeout(() => {
        const inp = document.getElementById('explore-search-input');
        if (inp) inp.focus();
      }, 60);
    }
    if (e.key === 'Escape') {
      closeOverlay(false);
      const slot = document.getElementById('notif-popover-slot');
      if (slot) slot.innerHTML = '';
    }
  });

  renderApp();
}

document.addEventListener('DOMContentLoaded', boot);
