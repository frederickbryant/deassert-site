// Deassert site: the small amount of motion that CSS can't do.
// Nothing here is needed to read the page. If this file doesn't load, or the visitor has asked for
// reduced motion, everything is simply shown as it is.

(() => {
  const root = document.documentElement;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ease = 'cubic-bezier(.2, .8, .2, 1)';

  // ------------------------------------------------------------ Interactive Preferences (Allow List) & Menu sync
  const appIcons = {
    'Adobe Illustrator': '<svg class="prefs-app-icon" viewBox="0 0 24 24" aria-hidden="true"><rect x=".75" y=".75" width="22.5" height="22.5" rx="5" fill="#330000" stroke="#ff9a00" stroke-width="1.5"/><text x="12" y="16" text-anchor="middle" fill="#ff9a00" font-family="Inter,-apple-system,sans-serif" font-size="10.5" font-weight="800">Ai</text></svg>',
    'FaceTime': '<svg class="prefs-app-icon" viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="ic-ft" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3ce86c"/><stop offset="1" stop-color="#17b641"/></linearGradient></defs><rect width="24" height="24" rx="5.5" fill="url(#ic-ft)"/><rect x="4.5" y="7.5" width="10" height="9" rx="2.2" fill="#fff"/><path d="M15.4 10.4 19.3 8.1v7.8l-3.9-2.3Z" fill="#fff"/></svg>',
    'Google Chrome': '<svg class="prefs-app-icon" viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="5.5" fill="#fff"/><path d="M12 19.6A7.6 7.6 0 0 1 5.418 8.2L7.2 10.5L8.709 13.9L12 12L15.291 13.9L14.8 16.5Z" fill="#34a853"/><path d="M18.582 8.2A7.6 7.6 0 0 1 12 19.6L15.291 13.9L12 12V8.2L15.2 7.5Z" fill="#fbbc05"/><path d="M5.418 8.2A7.6 7.6 0 0 1 18.582 8.2H12V12L8.709 13.9Z" fill="#ea4335"/><circle cx="12" cy="12" r="3.8" fill="#fff"/><circle cx="12" cy="12" r="3.0" fill="#4285f4"/></svg>',
    'IINA': '<svg class="prefs-app-icon" viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="ic-iina" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7c62e8"/><stop offset="1" stop-color="#352478"/></linearGradient></defs><rect width="24" height="24" rx="5.5" fill="url(#ic-iina)"/><path d="M9.3 7.7 16.8 12l-7.5 4.3Z" fill="#fff"/></svg>',
    'Pokemon TCG Live': '<svg class="prefs-app-icon" viewBox="0 0 24 24" aria-hidden="true"><defs><clipPath id="ic-pk"><rect width="24" height="24" rx="5.5"/></clipPath></defs><g clip-path="url(#ic-pk)"><rect width="24" height="12" fill="#ee3b36"/><rect y="12" width="24" height="12" fill="#f5f5f7"/><rect y="10.8" width="24" height="2.4" fill="#232326"/><circle cx="12" cy="12" r="4.1" fill="#232326"/><circle cx="12" cy="12" r="2.5" fill="#fff"/></g></svg>',
    'QuickTime Player': '<svg class="prefs-app-icon" viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="ic-qt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3c424b"/><stop offset="1" stop-color="#17191e"/></linearGradient></defs><rect width="24" height="24" rx="5.5" fill="url(#ic-qt)"/><circle cx="11.4" cy="11.4" r="5.5" fill="none" stroke="#32c4ff" stroke-width="2.5"/><path d="M14.8 14.8 18.5 18.5" stroke="#32c4ff" stroke-width="2.6" stroke-linecap="round"/></svg>',
    'Safari': '<svg class="prefs-app-icon" viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="ic-sf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2eb5ff"/><stop offset="1" stop-color="#0b67e8"/></linearGradient></defs><rect width="24" height="24" rx="5.5" fill="url(#ic-sf)"/><circle cx="12" cy="12" r="8" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="1"/><polygon points="16.4,7.6 13.3,13.3 10.7,10.7" fill="#ff453a"/><polygon points="7.6,16.4 10.7,10.7 13.3,13.3" fill="#fff"/></svg>',
    'VLC': '<svg class="prefs-app-icon" viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="5.5" fill="#f4f4f7"/><path d="M10.4 5.5h3.2l3.3 11H7.1Z" fill="#ff7a00"/><path d="M8.8 10.3h6.4l.55 1.8H8.25Zm-.95 3.2h8.3l.5 1.7H7.35Z" fill="#fff"/><rect x="5.5" y="16.5" width="13" height="2" rx="1" fill="#ff7a00"/></svg>',
    'Zoom': '<svg class="prefs-app-icon" viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="ic-zm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4e91ff"/><stop offset="1" stop-color="#2563e6"/></linearGradient></defs><rect width="24" height="24" rx="5.5" fill="url(#ic-zm)"/><rect x="4.5" y="7.6" width="10" height="8.8" rx="2.1" fill="#fff"/><path d="M15.4 10.5 19.3 8.2v7.6l-3.9-2.3Z" fill="#fff"/></svg>',
  };
  const allCatalogApps = Object.keys(appIcons);
  const allowedApps = new Set(['FaceTime', 'Google Chrome', 'IINA', 'QuickTime Player', 'Safari']);
  let selectedApp = null;

  const prefsEl = document.getElementById('prefs-demo');
  const prefsListEl = document.getElementById('prefs-list');
  const prefsEmptyEl = document.getElementById('prefs-empty');
  const prefsAddBtn = document.getElementById('prefs-add');
  const prefsRemoveBtn = document.getElementById('prefs-remove');
  const prefsPickerEl = document.getElementById('prefs-picker');
  const menubarEl = document.getElementById('menubar-demo');
  const menubarClockEl = document.getElementById('menubar-clock');
  const menuEl = document.querySelector('.menu');
  const menuHr = menuEl ? menuEl.querySelector('hr') : null;
  const menuCheckboxes = [...document.querySelectorAll('.menu input[type="checkbox"][data-app]')];

  const updateMenubarClock = () => {
    if (!menubarClockEl) return;
    const now = new Date();
    const time = now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
    menubarClockEl.textContent = time;
  };
  updateMenubarClock();
  setInterval(updateMenubarClock, 15000);

  const updateMenubarState = () => {
    if (!menubarEl) return;
    const isAllowedHolding = menuCheckboxes.some((cb) => cb.checked);
    menubarEl.dataset.state = isAllowedHolding ? 'off' : 'on';
  };

  const sortMenuRows = () => {
    if (!menuEl || !menuHr) return;
    const sortedRows = [...menuCheckboxes]
      .sort((a, b) => {
        const ga = a.checked ? 0 : 1;
        const gb = b.checked ? 0 : 1;
        if (ga !== gb) return ga - gb;
        return a.dataset.app.localeCompare(b.dataset.app, undefined, { sensitivity: 'base' });
      })
      .map((cb) => cb.closest('.row'))
      .filter(Boolean);
    for (let i = sortedRows.length - 1; i >= 0; i--) {
      const next = sortedRows[i + 1] || menuHr;
      if (sortedRows[i].nextElementSibling !== next) {
        menuEl.insertBefore(sortedRows[i], next);
      }
    }
  };

  const syncMenuFromAllowed = () => {
    menuCheckboxes.forEach((cb) => {
      cb.checked = allowedApps.has(cb.dataset.app);
    });
    sortMenuRows();
    updateMenubarState();
  };

  const closePicker = () => {
    if (!prefsPickerEl || !prefsAddBtn) return;
    prefsPickerEl.hidden = true;
    prefsAddBtn.setAttribute('aria-expanded', 'false');
  };

  const renderAllowedList = () => {
    if (!prefsListEl) return;
    const sorted = [...allowedApps].sort((a, b) => a.localeCompare(b));
    if (selectedApp && !allowedApps.has(selectedApp)) selectedApp = null;

    prefsListEl.innerHTML = '';
    sorted.forEach((name) => {
      const li = document.createElement('li');
      li.className = 'prefs-item';
      li.setAttribute('role', 'option');
      li.setAttribute('tabindex', '0');
      li.setAttribute('aria-selected', String(name === selectedApp));
      li.innerHTML = `${appIcons[name] || ''}<span>${name}</span>`;
      const selectRow = () => {
        selectedApp = selectedApp === name ? null : name;
        renderAllowedList();
      };
      li.addEventListener('click', selectRow);
      li.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectRow(); }
        if ((e.key === 'Backspace' || e.key === 'Delete') && selectedApp === name) {
          e.preventDefault();
          allowedApps.delete(name);
          selectedApp = null;
          syncMenuFromAllowed();
          renderAllowedList();
        }
      });
      prefsListEl.appendChild(li);
    });

    if (prefsEmptyEl) prefsEmptyEl.hidden = sorted.length > 0;
    if (prefsRemoveBtn) prefsRemoveBtn.disabled = !selectedApp;
  };

  menuCheckboxes.forEach((cb) => {
    cb.addEventListener('change', () => {
      const app = cb.dataset.app;
      if (!app) return;
      if (cb.checked) allowedApps.add(app);
      else allowedApps.delete(app);
      updateMenubarState();
      renderAllowedList();
    });
  });

  if (prefsRemoveBtn) {
    prefsRemoveBtn.addEventListener('click', () => {
      if (!selectedApp) return;
      allowedApps.delete(selectedApp);
      selectedApp = null;
      closePicker();
      syncMenuFromAllowed();
      renderAllowedList();
    });
  }

  if (prefsAddBtn && prefsPickerEl) {
    prefsAddBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (!prefsPickerEl.hidden) { closePicker(); return; }
      const choices = allCatalogApps.filter((name) => !allowedApps.has(name));
      prefsPickerEl.innerHTML = '';
      const title = document.createElement('div');
      title.className = 'prefs-picker-title';
      title.textContent = choices.length ? 'Choose an app to allow' : 'All sample apps added';
      prefsPickerEl.appendChild(title);

      choices.forEach((name) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'prefs-picker-item';
        btn.innerHTML = `${appIcons[name] || ''}<span>${name}</span>`;
        btn.addEventListener('click', () => {
          allowedApps.add(name);
          selectedApp = name;
          closePicker();
          syncMenuFromAllowed();
          renderAllowedList();
        });
        prefsPickerEl.appendChild(btn);
      });

      prefsPickerEl.hidden = false;
      prefsAddBtn.setAttribute('aria-expanded', 'true');
    });

    document.addEventListener('click', (e) => {
      if (!prefsPickerEl.hidden && !prefsPickerEl.contains(e.target) && e.target !== prefsAddBtn) {
        closePicker();
      }
    });
  }

  // Preferences General / About tab switcher
  const tabsWrap = prefsEl?.querySelector('.prefs-tabs');
  const tabBtns = [...(prefsEl?.querySelectorAll('.prefs-tab') || [])];
  const panes = [...(prefsEl?.querySelectorAll('.prefs-pane') || [])];
  const setPrefsTab = (tabName) => {
    if (!tabsWrap) return;
    const prevTab = tabsWrap.dataset.active || 'general';
    tabsWrap.dataset.active = tabName;
    tabBtns.forEach((b) => {
      const on = b.dataset.tab === tabName;
      b.classList.toggle('active', on);
      b.setAttribute('aria-selected', String(on));
    });
    panes.forEach((p) => {
      const active = p.dataset.pane === tabName;
      p.hidden = !active;
      if (active && prevTab !== tabName && !reduce && p.animate) {
        const dx = tabName === 'about' ? 22 : -22;
        p.animate(
          [{ opacity: 0, transform: `translateX(${dx}px)` },
           { opacity: 1, transform: 'translateX(0)' }],
          { duration: 280, easing: 'cubic-bezier(.2, .8, .2, 1)' }
        );
      }
    });
    closePicker();
  };
  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      setPrefsTab(btn.dataset.tab);
    });
  });

  const pulsePrefs = () => {
    if (!prefsEl || reduce) return;
    prefsEl.classList.remove('is-pulsing');
    void prefsEl.offsetWidth;
    prefsEl.classList.add('is-pulsing');
  };
  prefsEl?.addEventListener('animationend', () => {
    prefsEl.classList.remove('is-pulsing');
  });

  const focusPrefsWindow = () => {
    if (!prefsEl) return;
    setPrefsTab('general');
    prefsEl.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'nearest' });
    pulsePrefs();
  };

  const openPrefsBtn = document.getElementById('open-prefs-demo');
  if (openPrefsBtn) {
    openPrefsBtn.addEventListener('click', focusPrefsWindow);
  }

  // Menu bar icon visibility toggle ("Show menu bar icon"), clickable status item, and Quit / Open Deassert state
  const demosEl = document.querySelector('.demos');
  const menubarIconBtn = document.getElementById('menubar-icon-btn');
  const prefMenubarCheckbox = document.getElementById('pref-menubar-icon');
  const menuStageNote = document.getElementById('menu-stage-note');
  const menuStageText = document.getElementById('menu-stage-text');
  const menuStageAction = document.getElementById('menu-stage-action');
  const menuQuitBtn = document.getElementById('menu-quit');
  const prefsQuitBtn = document.getElementById('prefs-quit');
  const quitOverlayEl = document.getElementById('demos-quit-overlay');
  const relaunchBtn = document.getElementById('relaunch-demo');

  let menuOpen = true;
  let isQuit = false;

  const syncMenuStage = () => {
    const showIcon = prefMenubarCheckbox ? prefMenubarCheckbox.checked : true;
    const menuVisible = !isQuit && showIcon && menuOpen;

    if (menubarIconBtn) {
      menubarIconBtn.classList.toggle('is-hidden', !showIcon || isQuit);
      menubarIconBtn.setAttribute('aria-expanded', String(menuVisible));
      if (!showIcon || isQuit) menubarIconBtn.setAttribute('tabindex', '-1');
      else menubarIconBtn.removeAttribute('tabindex');
    }

    if (menuEl) {
      menuEl.classList.toggle('is-closed', !menuVisible);
      menuEl.setAttribute('aria-hidden', String(!menuVisible));
    }

    if (menuStageNote) {
      const showNote = !isQuit && !menuVisible;
      menuStageNote.classList.toggle('is-visible', showNote);
      menuStageNote.setAttribute('aria-hidden', String(!showNote));
      if (!showIcon) {
        if (menuStageText) {
          menuStageText.textContent = 'Menu bar icon hidden — Deassert is running in the background.';
        }
        if (menuStageAction) menuStageAction.hidden = false;
      } else {
        if (menuStageText) {
          menuStageText.textContent = 'Click the Deassert icon in the menu bar above to open the menu.';
        }
        if (menuStageAction) menuStageAction.hidden = true;
      }
    }

    if (demosEl) {
      if (isQuit) demosEl.dataset.quit = 'true';
      else delete demosEl.dataset.quit;
    }
    if (quitOverlayEl) {
      quitOverlayEl.setAttribute('aria-hidden', String(!isQuit));
    }
    document.querySelector('.cursor-circle')?.classList.remove('hovering');
  };

  menubarIconBtn?.addEventListener('click', () => {
    if (isQuit || (prefMenubarCheckbox && !prefMenubarCheckbox.checked)) return;
    menuOpen = !menuOpen;
    syncMenuStage();
  });

  prefMenubarCheckbox?.addEventListener('change', () => {
    if (prefMenubarCheckbox.checked) menuOpen = true;
    syncMenuStage();
  });

  menuStageAction?.addEventListener('click', focusPrefsWindow);

  const quitDemo = () => {
    closePicker();
    isQuit = true;
    syncMenuStage();
    relaunchBtn?.focus({ preventScroll: true });
  };
  menuQuitBtn?.addEventListener('click', quitDemo);
  prefsQuitBtn?.addEventListener('click', quitDemo);

  relaunchBtn?.addEventListener('click', () => {
    isQuit = false;
    if (!prefMenubarCheckbox || prefMenubarCheckbox.checked) menuOpen = true;
    syncMenuStage();
    pulsePrefs();
  });

  syncMenuStage();

  // Keep hero version text and Preferences -> About version synced with the latest GitHub Release.
  const fallbackVersion = '0.1.5';
  const fallbackBuild = 6;
  let latestVersion = fallbackVersion;

  const compareVersions = (a, b) => {
    const pa = String(a).split('.').map((n) => parseInt(n, 10) || 0);
    const pb = String(b).split('.').map((n) => parseInt(n, 10) || 0);
    const len = Math.max(pa.length, pb.length);
    for (let i = 0; i < len; i++) {
      const diff = (pa[i] || 0) - (pb[i] || 0);
      if (diff !== 0) return diff;
    }
    return 0;
  };

  const applyVersion = (version, build) => {
    if (!version || compareVersions(version, fallbackVersion) < 0) return;
    if (compareVersions(version, fallbackVersion) === 0 && build && build < fallbackBuild) return;
    latestVersion = version;
    document.querySelectorAll('[data-app-version]').forEach((el) => {
      el.textContent = version;
    });
    document.querySelectorAll('[data-app-version-build]').forEach((el) => {
      el.textContent = build ? `Version ${version} (${build})` : `Version ${version}`;
    });
  };

  (async () => {
    const cacheKey = 'deassert_latest_release_v2';
    try {
      sessionStorage.removeItem('deassert_latest_release_v1');
      const cached = JSON.parse(localStorage.getItem(cacheKey) || 'null');
      if (cached?.version) applyVersion(cached.version, cached.build);
    } catch {}

    try {
      // cache: 'no-cache' sends an ETag If-None-Match check on every refresh:
      // 304 responses don't count against GitHub's rate limit, and new releases show up immediately.
      const res = await fetch('https://api.github.com/repos/frederickbryant/Deassert/releases', {
        cache: 'no-cache',
      });
      if (!res.ok) return;
      const releases = await res.json();
      if (!Array.isArray(releases)) return;
      const published = releases.filter((r) => r && !r.draft && !r.prerelease && r.tag_name);
      if (!published.length) return;
      const version = String(published[0].tag_name).replace(/^v/i, '').trim();
      const build = published.length;
      if (!version) return;
      applyVersion(version, build);
      if (compareVersions(version, fallbackVersion) >= 0) {
        try {
          localStorage.setItem(cacheKey, JSON.stringify({ version, build }));
        } catch {}
      }
    } catch {}
  })();

  const checkUpdatesBtn = document.getElementById('prefs-check-updates');
  if (checkUpdatesBtn) {
    const label = checkUpdatesBtn.textContent;
    let resetTimer = null;
    checkUpdatesBtn.addEventListener('click', () => {
      checkUpdatesBtn.textContent = `Up to date (${latestVersion})`;
      clearTimeout(resetTimer);
      resetTimer = setTimeout(() => { checkUpdatesBtn.textContent = label; }, 1800);
    });
  }

  syncMenuFromAllowed();
  renderAllowedList();

  // ------------------------------------------------------------ Mobile expanding menu bar
  const siteNav = document.getElementById('site-nav');
  const navToggle = siteNav?.querySelector('.nav-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  if (siteNav && navToggle && mobileDrawer) {
    const setNavOpen = (open) => {
      siteNav.classList.toggle('open', open);
      navToggle.setAttribute('aria-expanded', String(open));
      mobileDrawer.setAttribute('aria-hidden', String(!open));
    };
    navToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      setNavOpen(!siteNav.classList.contains('open'));
    });
    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setNavOpen(false));
    });
    siteNav.querySelector('.brand')?.addEventListener('click', () => setNavOpen(false));
    document.addEventListener('click', (e) => {
      if (siteNav.classList.contains('open') && !siteNav.contains(e.target)) setNavOpen(false);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && siteNav.classList.contains('open')) setNavOpen(false);
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 704 && siteNav.classList.contains('open')) setNavOpen(false);
    });
  }

  // ------------------------------------------------------------ Copy terminal command
  const copyBtn = document.querySelector('.copy-btn');
  if (copyBtn) {
    const copyIcon = copyBtn.innerHTML;
    const checkIcon = '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 8.5 6.5 11.5 12.5 4.5"/></svg>';
    copyBtn.addEventListener('click', async () => {
      const code = copyBtn.parentElement.querySelector('code');
      if (!code) return;
      try {
        await navigator.clipboard.writeText(code.textContent.trim());
        copyBtn.innerHTML = checkIcon;
        copyBtn.classList.add('copied');
        setTimeout(() => {
          copyBtn.innerHTML = copyIcon;
          copyBtn.classList.remove('copied');
        }, 1600);
      } catch {}
    });
  }

  // ------------------------------------------------------------ Footer wordmark: bleed edge-to-edge across window
  const giant = document.querySelector('.giant');
  let giantText = giant?.querySelector('.giant-text');
  if (giant && !giantText) {
    const raw = giant.textContent.trim();
    if (raw) {
      giantText = document.createElement('span');
      giantText.className = 'giant-text';
      for (const ch of raw) {
        const span = document.createElement('span');
        span.className = 'giant-char';
        span.textContent = ch;
        giantText.appendChild(span);
      }
      giant.textContent = '';
      giant.appendChild(giantText);
    }
  }
  const fitGiant = () => {
    if (!giant || !giantText) return;
    const avail = giant.clientWidth;
    const width = giantText.getBoundingClientRect().width;
    if (!avail || !width) return;
    const currentSize = parseFloat(getComputedStyle(giant).fontSize);
    if (!currentSize) return;
    giant.style.fontSize = `${(currentSize * (avail / width)).toFixed(2)}px`;
  };
  fitGiant();
  document.fonts?.ready.then(fitGiant);
  if (giant && 'ResizeObserver' in window) {
    new ResizeObserver(fitGiant).observe(giant);
  } else {
    window.addEventListener('resize', fitGiant);
  }

  if (reduce) return;   // the .js class is never added, so no content is hidden

  root.classList.add('js');
  requestAnimationFrame(() => {
    root.dataset.ready = '1';
  });

  // ------------------------------------------------------------ Intro: show centered loader while red -> green plays, then reveal
  const stage = document.querySelector('.stage');
  const hadIntro = Boolean(stage && root.classList.contains('intro'));
  if (hadIntro) {
    setTimeout(() => {
      root.classList.remove('intro');
    }, 1440);
  } else {
    root.classList.remove('intro');
  }

  // ------------------------------------------------------------ Everything else fades up when it scrolls into view
  const reveals = [...document.querySelectorAll('.reveal')];
  const show = (el, delay) => {
    el.classList.add('in');
    el.animate(
      [{ opacity: 0, translate: '0 36px', filter: 'blur(8px)' },
       { opacity: 1, translate: '0 0',    filter: 'blur(0px)' }],
      { duration: 900, delay, easing: ease, fill: 'backwards' });
  };
  const seen = new Set();
  const io = new IntersectionObserver((entries) => {
    // Several at once (a row of cards): one after the other.
    entries.filter((e) => e.isIntersecting).forEach((entry, i) => {
      if (seen.has(entry.target)) return;
      seen.add(entry.target);
      show(entry.target, i * 90);
      io.unobserve(entry.target);
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -6% 0px' });
  reveals.forEach((el) => io.observe(el));

  if (giant) {
    const footerEl = giant.closest('footer') || giant;
    const giantChars = [...giant.querySelectorAll('.giant-char')];
    const nChars = giantChars.length;
    const charMid = (nChars - 1) / 2;
    const minDist = nChars % 2 === 0 ? 0.5 : 0;
    const maxDist = Math.max(1, charMid - minDist);
    const charRanks = giantChars.map((_, i) => (Math.abs(i - charMid) - minDist) / maxDist);

    let targetGiantP = 0;
    let currentGiantP = -1;
    let giantRaf = 0;

    const computeGiantTarget = () => {
      const gRect = giant.getBoundingClientRect();
      const fRect = footerEl.getBoundingClientRect();
      const vh = window.innerHeight;
      const span = Math.max(40, fRect.bottom - gRect.top - 10);
      const raw = (vh - gRect.top - 6) / span;
      return Math.max(0, Math.min(1, raw));
    };

    const applyGiantFrame = (p) => {
      for (let i = 0; i < nChars; i++) {
        const start = charRanks[i] * 0.32;
        const local = Math.max(0, Math.min(1, (p - start) / 0.68));
        const eased = 1 - Math.pow(1 - local, 2.6);
        const yPct = (1 - eased) * 105;
        giantChars[i].style.transform = `translateY(${yPct.toFixed(2)}%)`;
        giantChars[i].style.opacity = eased.toFixed(3);
      }
    };

    const tickGiant = () => {
      giantRaf = 0;
      const diff = targetGiantP - currentGiantP;
      if (Math.abs(diff) <= 0.0015) {
        currentGiantP = targetGiantP;
        applyGiantFrame(currentGiantP);
        return;
      }
      currentGiantP += diff * 0.18;
      applyGiantFrame(currentGiantP);
      giantRaf = requestAnimationFrame(tickGiant);
    };

    const onGiantScroll = () => {
      targetGiantP = computeGiantTarget();
      if (currentGiantP < 0) {
        currentGiantP = targetGiantP;
        applyGiantFrame(currentGiantP);
        return;
      }
      if (!giantRaf) giantRaf = requestAnimationFrame(tickGiant);
    };

    window.addEventListener('scroll', onGiantScroll, { passive: true });
    window.addEventListener('resize', onGiantScroll);
    if ('ResizeObserver' in window) {
      new ResizeObserver(onGiantScroll).observe(document.body);
    }
    onGiantScroll();
  }

  // ------------------------------------------------------------ Questions: eased expand / collapse
  document.querySelectorAll('.questions details').forEach((details) => {
    const summary = details.querySelector('summary');
    const answer = details.querySelector('p');
    if (!summary || !answer) return;

    let anim = null;
    let answerAnim = null;

    summary.addEventListener('click', (e) => {
      e.preventDefault();
      anim?.cancel();
      answerAnim?.cancel();
      details.style.overflow = 'hidden';

      if (!details.open) {
        const startH = details.offsetHeight;
        details.open = true;
        details.classList.remove('closing');
        const endH = details.offsetHeight;

        anim = details.animate(
          { height: [`${startH}px`, `${endH}px`] },
          { duration: 360, easing: ease }
        );
        answerAnim = answer.animate(
          [
            { opacity: 0, translate: '0 -6px' },
            { opacity: 1, translate: '0 0' },
          ],
          { duration: 320, delay: 40, easing: ease, fill: 'both' }
        );
        anim.onfinish = () => {
          details.style.height = '';
          details.style.overflow = '';
          anim = null;
        };
      } else {
        const startH = details.offsetHeight;
        const endH = summary.offsetHeight;
        details.classList.add('closing');

        anim = details.animate(
          { height: [`${startH}px`, `${endH}px`] },
          { duration: 300, easing: ease }
        );
        answerAnim = answer.animate(
          [
            { opacity: 1, translate: '0 0' },
            { opacity: 0, translate: '0 -6px' },
          ],
          { duration: 200, easing: ease, fill: 'both' }
        );
        anim.onfinish = () => {
          details.open = false;
          details.classList.remove('closing');
          details.style.height = '';
          details.style.overflow = '';
          answerAnim?.cancel();
          anim = null;
        };
      }
    });
  });

  // ------------------------------------------------------------ Scroll: parallax, and the pill in the top bar
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const navBar = document.querySelector('.nav nav');
  const navLinks = [...document.querySelectorAll('.nav nav a')];
  const pill = document.querySelector('.nav-pill');
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);
  let activeLink = null;
  let hoveredLink = null;

  const placePill = (link) => {
    if (!pill) return;
    if (!link) { pill.style.opacity = '0'; return; }
    const n = pill.parentElement.getBoundingClientRect();
    const r = link.getBoundingClientRect();
    pill.style.opacity = '1';
    pill.style.width = r.width + 'px';
    pill.style.height = r.height + 'px';
    pill.style.transform = `translate(${r.left - n.left}px, ${r.top - n.top}px)`;
  };

  if (finePointer && navBar) {
    navLinks.forEach((link) => {
      link.addEventListener('pointerenter', () => {
        hoveredLink = link;
        placePill(link);
      });
    });
    navBar.addEventListener('pointerleave', () => {
      hoveredLink = null;
      placePill(activeLink);
    });
  }

  const onScroll = () => {
    // The last section whose top has passed about a third of the way down the window.
    let current = null;
    sections.forEach((section, i) => {
      if (section.getBoundingClientRect().top <= window.innerHeight * 0.35) current = navLinks[i];
    });
    if (current !== activeLink) {
      navLinks.forEach((link) => link.classList.toggle('active', link === current));
      activeLink = current;
      if (!hoveredLink) placePill(current);
    }
  };

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { onScroll(); ticking = false; });
  }, { passive: true });
  window.addEventListener('resize', () => placePill(hoveredLink || activeLink));
  document.fonts?.ready.then(() => placePill(hoveredLink || activeLink));
  onScroll();

  // ------------------------------------------------------------ Hero boundary: jump directly to next section on scroll
  const nextSection = document.getElementById('use');
  if (nextSection) {
    let jumping = false;
    let jumpTarget = 0;
    let jumpTimer = null;
    let wheelAccum = 0;
    let wheelResetTimer = null;

    const finishJump = () => {
      jumping = false;
      clearTimeout(jumpTimer);
      jumpTimer = null;
    };

    const jumpTo = (top) => {
      jumping = true;
      jumpTarget = top;
      wheelAccum = 0;
      clearTimeout(wheelResetTimer);
      window.scrollTo({ top, behavior: 'smooth' });
      clearTimeout(jumpTimer);
      jumpTimer = setTimeout(finishJump, 600);
    };

    window.addEventListener('scroll', () => {
      if (jumping && Math.abs(window.scrollY - jumpTarget) <= 2) finishJump();
    }, { passive: true });

    window.addEventListener('wheel', (e) => {
      if (root.classList.contains('intro') || jumping) {
        e.preventDefault();
        return;
      }
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      const dy = e.deltaMode === 1 ? e.deltaY * 20 : e.deltaY;
      const boundary = nextSection.offsetTop;
      const y = window.scrollY;
      const inDownZone = y < boundary * 0.35 && dy > 0;
      const inUpZone = y > 0 && y <= boundary + 12 && dy < 0;
      if (!inDownZone && !inUpZone) { wheelAccum = 0; return; }

      e.preventDefault();
      if ((dy > 0 && wheelAccum < 0) || (dy < 0 && wheelAccum > 0)) wheelAccum = 0;
      wheelAccum += dy;
      clearTimeout(wheelResetTimer);
      wheelResetTimer = setTimeout(() => { wheelAccum = 0; }, 140);

      if (inDownZone && wheelAccum >= 28) {
        jumpTo(boundary);
      } else if (inUpZone && wheelAccum <= -28) {
        jumpTo(0);
      }
    }, { passive: false });

    let touchY = 0;
    window.addEventListener('touchstart', (e) => {
      touchY = e.touches[0]?.clientY ?? 0;
    }, { passive: true });
    window.addEventListener('touchmove', (e) => {
      if (root.classList.contains('intro') || jumping) return;
      const dy = touchY - (e.touches[0]?.clientY ?? touchY);
      const boundary = nextSection.offsetTop;
      const y = window.scrollY;
      if (y < boundary * 0.4 && dy > 24) {
        e.preventDefault();
        jumpTo(boundary);
      } else if (y > 0 && y <= boundary + 24 && dy < -24) {
        e.preventDefault();
        jumpTo(0);
      }
    }, { passive: false });

    window.addEventListener('keydown', (e) => {
      if (root.classList.contains('intro') || jumping) return;
      if (e.target.closest('input, textarea, select, button')) return;
      const boundary = nextSection.offsetTop;
      if (window.scrollY < boundary * 0.4 && (e.key === 'ArrowDown' || e.key === 'PageDown' || (e.key === ' ' && !e.shiftKey))) {
        e.preventDefault();
        jumpTo(boundary);
      }
    });
  }

  // ------------------------------------------------------------ Interactive WebGL gradient background
  const interactiveBg = document.querySelector('.interactive-bg');
  if (interactiveBg) {
    interactiveBg.innerHTML = '';
    const canvas = document.createElement('canvas');
    canvas.style.cssText = 'position:absolute;inset:0;width:100vw;height:100vh;z-index:0;';
    interactiveBg.appendChild(canvas);

    const frosted = document.createElement('div');
    frosted.className = 'frosted-glass';
    interactiveBg.appendChild(frosted);

    const gl = canvas.getContext('webgl');
    if (gl && 'drawingBufferColorSpace' in gl) {
      try { gl.drawingBufferColorSpace = 'display-p3'; } catch {}
    }
    const glP3 = gl?.drawingBufferColorSpace === 'display-p3';
    if (gl) {
      const vsSource = `
        attribute vec2 position;
        void main() { gl_Position = vec4(position, 0.0, 1.0); }
      `;
      const fsSource = `
        precision highp float;
        uniform vec2 u_resolution;
        uniform vec2 u_mouse;
        uniform float u_time;
        uniform vec3 u_color;
        uniform vec3 u_bg;

        mat2 rotate(float angle) {
          return mat2(cos(angle), -sin(angle), sin(angle), cos(angle));
        }

        vec3 permute(vec3 x) { return mod(((x*34.0)+1.0)*x, 289.0); }
        float snoise(vec2 v){
          const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
          vec2 i  = floor(v + dot(v, C.yy));
          vec2 x0 = v - i + dot(i, C.xx);
          vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
          vec4 x12 = x0.xyxy + C.xxzz;
          x12.xy -= i1;
          i = mod(i, 289.0);
          vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
          vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
          m = m*m;
          m = m*m;
          vec3 x = 2.0 * fract(p * C.www) - 1.0;
          vec3 h = abs(x) - 0.5;
          vec3 ox = floor(x + 0.5);
          vec3 a0 = x - ox;
          m *= 1.79284291400159 - 0.85373472095314 * (a0*a0 + h*h);
          vec3 g;
          g.x  = a0.x  * x0.x  + h.x  * x0.y;
          g.yz = a0.yz * x12.xz + h.yz * x12.yw;
          return 130.0 * dot(m, g);
        }

        void main() {
          vec2 st = gl_FragCoord.xy / u_resolution.xy;
          vec2 noiseSt = st;
          noiseSt.x *= u_resolution.x / u_resolution.y;

          vec2 mouse = u_mouse.xy / u_resolution.xy;
          mouse.x *= u_resolution.x / u_resolution.y;

          vec2 center = vec2(0.5 * u_resolution.x / u_resolution.y, 0.5);
          vec2 rotatedSt = (noiseSt - center) * rotate(-u_time * 0.12) + center;

          float dist = distance(rotatedSt, mouse);
          float force = exp(-dist * 2.5) * 0.15;
          vec2 push = normalize(noiseSt - mouse + vec2(0.001)) * force;

          vec2 warpedSt = (rotatedSt - push - center) * rotate(-u_time * 0.05) + center;

          float baseNoise = snoise(warpedSt * 0.35 + u_time * 0.009) * 0.5 + 0.5;
          vec2 toCenter = rotatedSt - center;
          float ovalDist = length(toCenter * vec2(0.7, 1.3));
          float centerBlob = 1.0 - smoothstep(0.0, 0.8, ovalDist);
          baseNoise = mix(baseNoise, 1.0, centerBlob * 0.45);

          float detailNoise = snoise(warpedSt * 0.9 - u_time * 0.02) * 0.5 + 0.5;
          float topo = sin(baseNoise * 7.5 - u_time * 0.15) * 0.5 + 0.5;

          float topoMask = pow(topo, 1.2) * 0.6;
          float baseMask = pow(baseNoise, 1.0);
          float detailMask = detailNoise * 0.25;
          float finalMask = ((topoMask * baseMask) + detailMask) * (1.0 - centerBlob * 0.9);

          vec3 finalColor = mix(u_bg, u_color, finalMask);
          gl_FragColor = vec4(finalColor, 1.0);
        }
      `;

      const createShader = (type, source) => {
        const shader = gl.createShader(type);
        gl.shaderSource(shader, source);
        gl.compileShader(shader);
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
          gl.deleteShader(shader);
          return null;
        }
        return shader;
      };

      const vs = createShader(gl.VERTEX_SHADER, vsSource);
      const fs = createShader(gl.FRAGMENT_SHADER, fsSource);
      if (vs && fs) {
        const program = gl.createProgram();
        gl.attachShader(program, vs);
        gl.attachShader(program, fs);
        gl.linkProgram(program);
        gl.useProgram(program);

        const buf = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);

        const posLoc = gl.getAttribLocation(program, 'position');
        gl.enableVertexAttribArray(posLoc);
        gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

        const loc = {
          resolution: gl.getUniformLocation(program, 'u_resolution'),
          mouse: gl.getUniformLocation(program, 'u_mouse'),
          time: gl.getUniformLocation(program, 'u_time'),
          color: gl.getUniformLocation(program, 'u_color'),
          bg: gl.getUniformLocation(program, 'u_bg'),
        };

        let viewW = 1, viewH = 1, width = 1, height = 1;
        const resize = () => {
          viewW = Math.max(1, window.innerWidth);
          viewH = Math.max(1, window.innerHeight);
          // Sits behind blur(28px), so half-res capped at 960px looks identical at a fraction of the GPU cost.
          const scale = Math.min(0.5, 960 / viewW);
          width = Math.max(1, Math.round(viewW * scale));
          height = Math.max(1, Math.round(viewH * scale));
          canvas.width = width;
          canvas.height = height;
          gl.viewport(0, 0, width, height);
          gl.uniform2f(loc.resolution, width, height);
        };
        resize();

        let targetX = 0.5, targetY = 0.5;
        let currentX = 0.5, currentY = 0.5;
        window.addEventListener('mousemove', (e) => {
          targetX = e.clientX / viewW;
          targetY = 1 - e.clientY / viewH;
        }, { passive: true });

        const hexToRgb = (hex) => [
          parseInt(hex.slice(1, 3), 16) / 255,
          parseInt(hex.slice(3, 5), 16) / 255,
          parseInt(hex.slice(5, 7), 16) / 255,
        ];
        const reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
        let lastTime = performance.now();
        let bgTime = 0;
        let rafId = 0;

        const drawFrame = (now) => {
          const dt = Math.min(0.1, Math.max(0, (now - lastTime) * 0.001));
          bgTime += dt;
          lastTime = now;
          currentX += (targetX - currentX) * 0.08;
          currentY += (targetY - currentY) * 0.08;

          const bg = hexToRgb('#232323');
          const accent = glP3 ? [0.20392, 0.87843, 0.37255] : hexToRgb('#00e047');
          const haze = bg.map((c, i) => c * 0.75 + accent[i] * 0.25);

          gl.uniform1f(loc.time, bgTime);
          gl.uniform2f(loc.mouse, currentX * width, currentY * height);
          gl.uniform3fv(loc.bg, bg);
          gl.uniform3fv(loc.color, haze);
          gl.drawArrays(gl.TRIANGLES, 0, 6);
        };

        const renderBg = (now) => {
          rafId = 0;
          if (document.hidden || reduceQuery.matches) return;
          drawFrame(now);
          rafId = requestAnimationFrame(renderBg);
        };

        const startLoop = () => {
          if (rafId || document.hidden || reduceQuery.matches) return;
          lastTime = performance.now();
          rafId = requestAnimationFrame(renderBg);
        };

        const stopLoop = () => {
          if (!rafId) return;
          cancelAnimationFrame(rafId);
          rafId = 0;
        };

        document.addEventListener('visibilitychange', () => {
          if (document.hidden) stopLoop();
          else startLoop();
        });
        reduceQuery.addEventListener?.('change', () => {
          if (reduceQuery.matches) stopLoop();
          else startLoop();
        });
        window.addEventListener('resize', () => {
          resize();
          drawFrame(performance.now());
        });

        drawFrame(lastTime);
        startLoop();
      }
    }
  }

  // ------------------------------------------------------------ Custom cursor
  const cursorCircle = document.querySelector('.cursor-circle');
  const fineHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (cursorCircle && fineHover && !reduce) {
    const interactiveSel = 'a, button, summary, .row label, .prefs-item, .switch-control';
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let circleX = mouseX;
    let circleY = mouseY;
    let active = false;
    let pressed = false;
    let cursorRaf = 0;

    const syncCursorEnabled = () => {
      const enabled = window.innerWidth > 1024;
      root.classList.toggle('has-custom-cursor', enabled);
      if (!enabled) {
        cursorCircle.classList.remove('visible', 'hovering');
        active = false;
        pressed = false;
      }
    };
    syncCursorEnabled();
    window.addEventListener('resize', syncCursorEnabled);

    const animateCursor = () => {
      cursorRaf = 0;
      if (!active) return;
      circleX += (mouseX - circleX) * 0.35;
      circleY += (mouseY - circleY) * 0.35;
      const scale = pressed ? 0.8 : 1;
      cursorCircle.style.transform = `translate(calc(${circleX}px - 50%), calc(${circleY}px - 50%)) scale(${scale})`;
      cursorRaf = requestAnimationFrame(animateCursor);
    };

    window.addEventListener('mousemove', (e) => {
      if (window.innerWidth <= 1024) return;
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!active) {
        active = true;
        circleX = mouseX;
        circleY = mouseY;
        cursorCircle.classList.add('visible');
        if (!cursorRaf) cursorRaf = requestAnimationFrame(animateCursor);
      }
    }, { passive: true });

    window.addEventListener('mousedown', () => { pressed = true; });
    window.addEventListener('mouseup', () => { pressed = false; });

    document.addEventListener('mouseleave', () => {
      active = false;
      pressed = false;
      cursorCircle.classList.remove('visible', 'hovering');
    });

    document.addEventListener('mouseover', (e) => {
      if (window.innerWidth <= 1024) return;
      if (e.target.closest?.(interactiveSel)) {
        cursorCircle.classList.add('hovering');
      }
    });

    document.addEventListener('mouseout', (e) => {
      if (!e.target.closest?.(interactiveSel)) return;
      if (!e.relatedTarget?.closest?.(interactiveSel)) {
        cursorCircle.classList.remove('hovering');
      }
    });
  }
})();
