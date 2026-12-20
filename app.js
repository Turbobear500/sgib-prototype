// SGIB Redesign Interactive Prototype — Multi-page Router, RAL Switcher, Cart & Views (v2 Audited)
(function () {
  const DATA = window.SGIB_DATA;

  // Authentic SG monogram SVG traced from SGIB technical PDFs (continuous bent-sheet line)
  const SG_LOGO_SVG = `
    <svg class="brand-mark" viewBox="0 0 132 68" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
      <path d="M56 8 H8 V34 H96 A16 16 0 0 1 96 66 H84 A28 28 0 0 1 56 38 V34 A26 26 0 0 1 82 8 H124" />
    </svg>`;

  const ICONS = {
    arrow: `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg>`,
    cart: `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M2 3h2l1.6 7.5h7.4L14.5 5H4.8"/><circle cx="6.5" cy="13.2" r="1"/><circle cx="12" cy="13.2" r="1"/></svg>`,
    wa: `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M8 2a6 6 0 0 0-5.2 9l-.8 3 3.1-.8A6 6 0 1 0 8 2Z"/><path d="M6.2 5.8c.2-.3.4-.3.6-.3l.5.1c.2 0 .3.2.4.5l.4 1c.1.2 0 .4-.1.5l-.4.4c.3.6.9 1.2 1.5 1.5l.4-.4c.1-.1.3-.2.5-.1l1 .4c.3.1.5.2.5.4l.1.5c0 .2 0 .4-.3.6-.4.4-1 .5-1.6.3-1.4-.4-2.8-1.8-3.2-3.2-.2-.6-.1-1.2.3-1.6Z"/></svg>`,
    tg: `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M14.5 2.2 1.8 7.2l4.4 1.5 1.5 4.4 2.3-2.5 3.1 2.2 1.4-10.6Z"/><path d="M6.2 8.7 11.4 5"/></svg>`,
    check: `<svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3 8.5 6.3 12 13 4.5"/></svg>`,
    menu: `<svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M2 5h14M2 9h14M2 13h14"/></svg>`,
    close: `<svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M4 4l10 10M14 4 4 14"/></svg>`,
    ext: `<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M6 3h7v7M13 3 6 10M11 9v4H3V5h4"/></svg>`,
    doc: `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M4 2h5.5L13 5.5V14H4V2Z"/><path d="M9.5 2v3.5H13"/></svg>`
  };

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function plural(n, forms) {
    const abs = Math.abs(Number(n)) % 100;
    const n1 = abs % 10;
    if (abs > 10 && abs < 20) return forms[2];
    if (n1 > 1 && n1 < 5) return forms[1];
    if (n1 === 1) return forms[0];
    return forms[2];
  }

  function fmt(n) {
    return Number(n).toLocaleString('ru-RU') + '\u00A0₽';
  }

  function extractRalCodes(raw) {
    const str = String(raw || '');
    const out = [];
    const re = /(?:^|\D)([1-9]\d{3})(?!\d)/g;
    let m;
    while ((m = re.exec(str)) !== null) out.push(m[1]);
    return out;
  }

  function normalizeCustomRalKey(raw) {
    const str = String(raw || '').trim().toLowerCase();
    const codes = extractRalCodes(str);
    if (codes.length) return 'ral_' + Array.from(new Set(codes)).sort().join('_');
    return 'ral_' + str.replace(/\s+/g, '_');
  }

  function waLink(text) {
    return `${DATA.brand.whatsappUrl}?text=${encodeURIComponent(text)}`;
  }

  const FREE_BASE_RAL_MAP = {
    '9005': 'ral9005',
    '7037': 'ral7037',
    '9003': 'ral9003',
    '3020': 'ral3020',
    '1035': 'ral1035',
    '1036': 'ral1036'
  };

  const CAT_TAB_LABELS = {
    vannaya: 'Ванная',
    stoliki: 'Столики',
    polki: 'Полки',
    stelazhi: 'Консоли и стеллажи',
    obuvnici: 'Прихожая',
    reili: 'Гардеробная',
    zerkala: 'Зеркала и панели'
  };

  // Curated 12 featured items on Home (explicitly includes Обувница 3 from Т—Ж press bar)
  const HOME_FEATURED_IDS = [
    'v3', 'stolik-2', 'v2', 'v1',
    'nisha', 'v4', 'holder-1', 'obuv-3',
    'stellazh-2', 'konsol', 'polka-1', 'polka-7'
  ];

  // 4-construct clickable CAD reference cards for #/polki-v-nishu (matching CAD style)
  function svgToDataUri(svg) {
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg.replace(/\s+/g, ' ').trim());
  }

  const V3_SCHEMA_CARDS = [
    {
      title: 'Вариант 1 · Пластина в шов',
      cap: 'От 8\u00A0000\u00A0₽ · глубина до 250 мм · монтаж в межплиточный шов, технологическое отверстие в углу',
      src: svgToDataUri(`<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="880" viewBox="0 0 640 440">
        <rect width="640" height="440" fill="#ffffff"/>
        <polygon points="78,246 218,308 218,322 78,260" fill="#cfd0ce" stroke="#222" stroke-width="2.4" stroke-linejoin="round"/>
        <polygon points="218,308 564,218 564,232 218,322" fill="#bdbebc" stroke="#222" stroke-width="2.4" stroke-linejoin="round"/>
        <polygon points="78,246 424,156 564,218 218,308" fill="#e8e9e6" stroke="#222" stroke-width="2.6" stroke-linejoin="round"/>
        <polygon points="184,244 438,178 456,186 202,252" fill="#ffffff" stroke="#222" stroke-width="2" stroke-linejoin="round"/>
        <circle cx="430" cy="170" r="6" fill="#bb1e10" stroke="#222" stroke-width="1.6"/>
        <text x="320" y="384" text-anchor="middle" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#111">Пластина AISI 304 (2–3 мм) · монтаж в межплиточный шов</text>
      </svg>`),
      lightboxCap: 'Вариант 1 · Пластина в межплиточный шов (AISI 304, 2–3 мм, глубина до 250 мм)'
    },
    {
      title: 'Вариант 2 · Г-профиль (хит)',
      cap: 'От 9\u00A0000\u00A0₽ · гиб без сварки · зазор по бокам 3 мм, глубина до 200 мм',
      src: 'assets/img/schema_v3_g_satin.webp',
      lightboxCap: 'Вариант 2 · Г-образная Полка В3 (цельный гиб без сварки, скрытый монтаж под плитку)'
    },
    {
      title: 'Вариант 3 · П-профиль',
      cap: 'От 9\u00A0000\u00A0₽ · крепление на боковые стенки (50–100 мм) до плитки · ширина до 300 мм',
      src: svgToDataUri(`<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="880" viewBox="0 0 640 440">
        <rect width="640" height="440" fill="#ffffff"/>
        <polygon points="396,112 544,174 544,284 396,222" fill="#c9cac8" stroke="#222" stroke-width="2.4" stroke-linejoin="round"/>
        <circle cx="442" cy="186" r="7" fill="#ffffff" stroke="#222" stroke-width="2"/>
        <circle cx="508" cy="214" r="7" fill="#ffffff" stroke="#222" stroke-width="2"/>
        <polygon points="96,190 396,112 544,174 244,252" fill="#e8e9e6" stroke="#222" stroke-width="2.6" stroke-linejoin="round"/>
        <polygon points="196,184 416,127 434,135 214,192" fill="#ffffff" stroke="#222" stroke-width="2" stroke-linejoin="round"/>
        <polygon points="96,190 244,252 244,362 96,300" fill="#d8d9d6" stroke="#222" stroke-width="2.6" stroke-linejoin="round"/>
        <circle cx="142" cy="264" r="7" fill="#ffffff" stroke="#222" stroke-width="2"/>
        <circle cx="206" cy="291" r="7" fill="#ffffff" stroke="#222" stroke-width="2"/>
        <text x="320" y="402" text-anchor="middle" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#111">П-профиль AISI 304 · крепление через боковые стенки до плитки</text>
      </svg>`),
      lightboxCap: 'Вариант 3 · П-образный профиль (крепление на боковые стенки ниши до укладки плитки)'
    },
    {
      title: 'Вариант 4 · На 3 стенки',
      cap: 'От 9\u00A0000\u00A0₽ · максимальная жёсткость без вибрации · глубина до 300 мм (вырезы в углах под плитку)',
      src: 'assets/img/schema_v3_3walls_satin.webp',
      lightboxCap: 'Вариант 4 · Полка В3 на 3 стенки (максимальная жёсткость, гиб без сварки с вырезами в углах)'
    }
  ];

  function findFreeBaseRal(raw) {
    const codes = extractRalCodes(raw);
    for (let i = 0; i < codes.length; i++) {
      if (FREE_BASE_RAL_MAP[codes[i]]) {
        return { digits: codes[i], ralId: FREE_BASE_RAL_MAP[codes[i]] };
      }
    }
    return null;
  }

  function isStainlessFinish(f) {
    if (!f) return false;
    return /inox|satin|matte|titanium/i.test(f.id || '') || /нержав|aisi\s*304/i.test(f.label || '');
  }

  function getFirstStainlessFinishId(p) {
    if (!p || !p.finishes || !p.finishes.length) return null;
    const firstIsCarbon = /carbon|^steel$/i.test(p.finishes[0].id || '') || /углерод/i.test(p.finishes[0].label || '');
    if (!firstIsCarbon) return null;
    const stFinishes = p.finishes.filter(isStainlessFinish);
    if (!stFinishes.length) return null;
    const pricedFirst = stFinishes.find(f => !f.priceOnRequest);
    return (pricedFirst || stFinishes[0]).id;
  }

  function hasVariablePrice(p, opts) {
    if (!p) return false;
    const stainlessOnly = Boolean(opts && opts.stainlessOnly);
    if (p.hasCalculatorLink) return true;
    const sizes = p.sizeOptions || [];
    if (sizes.length > 1) return true;
    const hasExtraPrice = (p.extraOptions || []).some(g => (g.values || []).some(v => Number(v.priceAdd) > 0));
    if (hasExtraPrice) return true;
    if (p.finishes && p.finishes.length > 1) {
      const hasCarbon = p.finishes.some(f => /carbon|^steel$/i.test(f.id || '') || /углерод/i.test(f.label || ''));
      const relevant = (stainlessOnly && hasCarbon)
        ? p.finishes.filter(isStainlessFinish)
        : p.finishes;
      if (relevant.length > 1) {
        if (relevant.some(f => f.priceOnRequest)) return true;
        const distinct = new Set(relevant.map(f => (typeof f.price === 'number' ? f.price : (typeof f.priceAdd === 'number' ? f.priceAdd : p.price))));
        if (distinct.size > 1) return true;
      }
    }
    return false;
  }

  function getDisplayPrice(p, opts) {
    const stainlessOnly = Boolean(opts && opts.stainlessOnly);
    if (stainlessOnly && p.finishes && p.finishes.length) {
      const hasCarbon = p.finishes.some(f => /carbon|^steel$/i.test(f.id || '') || /углерод/i.test(f.label || ''));
      if (hasCarbon) {
        const stFinishes = p.finishes.filter(isStainlessFinish);
        if (stFinishes.length) {
          const minSizePrice = (p.sizeOptions && p.sizeOptions.length)
            ? Math.min(...p.sizeOptions.map(s => s.price))
            : null;
          const priced = stFinishes
            .filter(f => !f.priceOnRequest)
            .map(f => {
              if (typeof f.price === 'number' && f.price > 0) return f.price;
              if (typeof f.priceAdd === 'number') return (minSizePrice != null ? minSizePrice : p.price) + f.priceAdd;
              return p.price;
            });
          if (!priced.length) {
            return { price: Infinity, onRequest: true, variable: false, label: 'По запросу' };
          }
          const minP = Math.min(...priced);
          const variable = hasVariablePrice(p, { stainlessOnly: true });
          return { price: minP, onRequest: false, variable, label: `${variable ? 'от\u00A0' : ''}${fmt(minP)}` };
        }
      }
    }
    const variable = hasVariablePrice(p, { stainlessOnly: false });
    return { price: p.price, onRequest: false, variable, label: `${variable ? 'от\u00A0' : ''}${fmt(p.price)}` };
  }

  function getHomeProducts(filter) {
    if (filter === 'all') {
      const byId = HOME_FEATURED_IDS.map(id => DATA.products.find(p => p.id === id)).filter(Boolean);
      return byId.length ? byId : DATA.products.slice(0, 12);
    }
    return DATA.products.filter(p => p.category === filter);
  }

  function lookupRalK7(raw) {
    const codes = extractRalCodes(raw);
    if (!codes.length) return null;
    for (let i = 0; i < codes.length; i++) {
      if (DATA.ralK7Map && DATA.ralK7Map[codes[i]]) {
        return { digits: codes[i], code: 'RAL ' + codes[i], hex: DATA.ralK7Map[codes[i]][0], name: DATA.ralK7Map[codes[i]][1] };
      }
    }
    return null;
  }

  function validatePhone(val) {
    const digits = String(val || '').replace(/\D/g, '');
    return digits.length >= 10 && digits.length <= 15;
  }

  function validateContactOrPhone(val) {
    const s = String(val || '').trim();
    if (s.startsWith('@') && s.length >= 4) return true;
    return validatePhone(s);
  }

  function validateUrl(val) {
    const s = String(val || '').trim();
    return /^https?:\/\/[^\s.]+\.[^\s]+/i.test(s) || /^[a-z0-9-]+\.[a-z]{2,}/i.test(s);
  }

  function loadStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function saveStorage(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (_) {}
  }

  function loadSessionStorage(key, fallback) {
    try {
      const raw = sessionStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function emptyCartDraft() {
    return {
      name: '', phone: '', tg: '', city: '', delivery: 'cdek', comment: '', isDesigner: false, pdConsent: false
    };
  }

  // 152-ФЗ compliance (P0 #5): wipe any legacy localStorage PII draft and store draft ONLY in sessionStorage without pdConsent
  try { localStorage.removeItem('sgib_cart_draft_v2'); } catch (_) {}

  function loadCartDraftSession() {
    const saved = loadSessionStorage('sgib_cart_draft_v2', null);
    if (!saved || typeof saved !== 'object') return emptyCartDraft();
    return { ...emptyCartDraft(), ...saved, pdConsent: false };
  }

  function saveCartDraftSession(draft) {
    try {
      const { pdConsent, ...safeDraft } = draft || {};
      localStorage.removeItem('sgib_cart_draft_v2');
      sessionStorage.setItem('sgib_cart_draft_v2', JSON.stringify(safeDraft));
    } catch (_) {}
  }

  const state = {
    cart: loadStorage('sgib_cart_v2', []),
    cartDraft: loadCartDraftSession(),
    reviewMode: loadStorage('sgib_review_mode', false),
    cartOpen: false,
    mobileNavOpen: false,
    lightboxOpen: false,
    lightboxSlides: [],
    lightboxIdx: 0,
    lightboxZoom: false,
    lastFocusEl: null,
    homeFilter: 'all',
    homeV3Ral: 'ral9005',
    cardSwatches: { v3: 'ral9005', 'stolik-2': 'ral3020' },
    catalogControls: { query: '', stainless: false, inStock: false, has3d: false, sort: 'default' },
    lastCatalogCat: null,
    hasRoutedOnce: false
  };

  function swapImgSmooth(img, newSrc, newAlt) {
    if (!img || !newSrc) return;
    if (img.getAttribute('src') === newSrc) {
      if (newAlt) img.alt = newAlt;
      return;
    }
    img.classList.add('is-swapping');
    img.src = newSrc;
    if (newAlt) img.alt = newAlt;
    const clear = () => img.classList.remove('is-swapping');
    if (img.complete) requestAnimationFrame(clear);
    else {
      img.addEventListener('load', clear, { once: true });
      img.addEventListener('error', clear, { once: true });
      setTimeout(clear, 220);
    }
  }

  function trapFocusInContainer(e, container) {
    if (!container || e.key !== 'Tab') return;
    const focusables = Array.from(container.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )).filter(el => el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden');
    if (!focusables.length) return;
    e.preventDefault();
    const curIdx = focusables.indexOf(document.activeElement);
    let nextIdx;
    if (curIdx === -1) {
      nextIdx = e.shiftKey ? focusables.length - 1 : 0;
    } else {
      nextIdx = (curIdx + (e.shiftKey ? -1 : 1) + focusables.length) % focusables.length;
    }
    focusables[nextIdx].focus();
  }

  function applyLightboxZoom(stageEl, imgEl, zoomOn) {
    if (!stageEl || !imgEl) return;
    if (!zoomOn) {
      stageEl.classList.remove('is-zoomed');
      imgEl.classList.remove('is-zoomed');
      imgEl.style.width = '';
      imgEl.style.height = '';
      stageEl.scrollLeft = 0;
      stageEl.scrollTop = 0;
      return;
    }
    const baseRect = imgEl.getBoundingClientRect();
    if ((!baseRect.width || !baseRect.height) && !imgEl.complete) {
      imgEl.addEventListener('load', () => {
        if (state.lightboxOpen && state.lightboxZoom) applyLightboxZoom(stageEl, imgEl, true);
      }, { once: true });
      return;
    }
    const baseW = baseRect.width || imgEl.naturalWidth || 600;
    const baseH = baseRect.height || imgEl.naturalHeight || 800;
    const targetW = Math.round(baseW * 2);
    const targetH = Math.round(baseH * 2);
    stageEl.classList.add('is-zoomed');
    imgEl.classList.add('is-zoomed');
    imgEl.style.width = targetW + 'px';
    imgEl.style.height = targetH + 'px';
    requestAnimationFrame(() => {
      stageEl.scrollLeft = Math.max(0, Math.round((stageEl.scrollWidth - stageEl.clientWidth) / 2));
      stageEl.scrollTop = Math.max(0, Math.round((stageEl.scrollHeight - stageEl.clientHeight) / 2));
    });
  }

  function renderLightboxView(focusSelector) {
    const modal = document.getElementById('lightboxModal');
    if (!modal || !state.lightboxOpen) return;
    const slides = state.lightboxSlides || [];
    const total = slides.length || 1;
    const cur = slides[state.lightboxIdx] || { src: '', caption: '' };
    modal.innerHTML = `
      <div class="lightbox__bar">
        <span class="lightbox__counter tabular">${state.lightboxIdx + 1} / ${total}</span>
        <div class="lightbox__actions">
          <button type="button" class="lightbox__btn ${state.lightboxZoom ? 'is-active' : ''}" id="lbZoomBtn" aria-label="${state.lightboxZoom ? 'Вернуть обычный масштаб 1×' : 'Увеличить масштаб 2×'}" aria-pressed="${state.lightboxZoom}">
            ${state.lightboxZoom ? '1× Обычный' : '2× Лупа'}
          </button>
          <button type="button" class="lightbox__btn" id="lbCloseBtn" aria-label="Закрыть просмотр">×</button>
        </div>
      </div>
      <div class="lightbox__viewport">
        ${total > 1 ? '<button type="button" class="lightbox__nav lightbox__nav--prev" id="lbPrevBtn" aria-label="Предыдущее фото">‹</button>' : ''}
        <div class="lightbox__stage" id="lbStage">
          <div class="lightbox__img-wrap">
            <img src="${esc(cur.src)}" alt="${esc(cur.caption)}" class="lightbox__img ${cur.mirror ? 'is-mirrored' : ''}" id="lbMainImg">
          </div>
        </div>
        ${total > 1 ? '<button type="button" class="lightbox__nav lightbox__nav--next" id="lbNextBtn" aria-label="Следующее фото">›</button>' : ''}
      </div>
      <div class="lightbox__caption">${esc(cur.caption || '')}</div>
    `;

    const closeBtn = modal.querySelector('#lbCloseBtn');
    const zoomBtn = modal.querySelector('#lbZoomBtn');
    const prevBtn = modal.querySelector('#lbPrevBtn');
    const nextBtn = modal.querySelector('#lbNextBtn');
    const imgEl = modal.querySelector('#lbMainImg');
    const stageEl = modal.querySelector('#lbStage');

    const toggleZoom = (refocusBtn) => {
      state.lightboxZoom = !state.lightboxZoom;
      if (zoomBtn) {
        zoomBtn.classList.toggle('is-active', state.lightboxZoom);
        zoomBtn.setAttribute('aria-pressed', String(state.lightboxZoom));
        zoomBtn.setAttribute('aria-label', state.lightboxZoom ? 'Вернуть обычный масштаб 1×' : 'Увеличить масштаб 2×');
        zoomBtn.textContent = state.lightboxZoom ? '1× Обычный' : '2× Лупа';
      }
      applyLightboxZoom(stageEl, imgEl, state.lightboxZoom);
      if (refocusBtn && zoomBtn) {
        try { zoomBtn.focus({ preventScroll: true }); } catch (_) {}
      }
    };

    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    if (zoomBtn) zoomBtn.addEventListener('click', () => toggleZoom(true));
    if (imgEl) imgEl.addEventListener('click', e => {
      e.stopPropagation();
      toggleZoom(false);
    });
    if (stageEl) {
      stageEl.addEventListener('click', e => {
        if (e.target === stageEl) closeLightbox();
      });
      let touchX = null;
      stageEl.addEventListener('touchstart', e => {
        if (state.lightboxZoom) { touchX = null; return; }
        touchX = e.touches[0].clientX;
      }, { passive: true });
      stageEl.addEventListener('touchend', e => {
        if (touchX === null || total <= 1 || state.lightboxZoom) return;
        const dx = e.changedTouches[0].clientX - touchX;
        touchX = null;
        if (Math.abs(dx) > 45) {
          stepLightbox(dx < 0 ? 1 : -1);
        }
      }, { passive: true });
    }
    if (prevBtn) prevBtn.addEventListener('click', e => { e.stopPropagation(); stepLightbox(-1, '#lbPrevBtn'); });
    if (nextBtn) nextBtn.addEventListener('click', e => { e.stopPropagation(); stepLightbox(1, '#lbNextBtn'); });

    if (focusSelector) {
      const target = modal.querySelector(focusSelector);
      if (target) {
        try { target.focus({ preventScroll: true }); } catch (_) {}
      }
    }
  }

  function stepLightbox(dir, focusSelector) {
    const total = state.lightboxSlides.length;
    if (total <= 1) return;
    state.lightboxIdx = (state.lightboxIdx + dir + total) % total;
    state.lightboxZoom = false;
    renderLightboxView(focusSelector);
  }

  function openLightbox(slides, startIdx) {
    if (!slides || !slides.length) return;
    const modal = document.getElementById('lightboxModal');
    if (!modal) return;
    state.lastFocusEl = document.activeElement;
    state.lightboxSlides = slides;
    state.lightboxIdx = Math.max(0, Math.min(slides.length - 1, startIdx || 0));
    state.lightboxZoom = false;
    state.lightboxOpen = true;
    renderLightboxView();
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    syncBodyLock();
    const closeBtn = modal.querySelector('#lbCloseBtn');
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    const modal = document.getElementById('lightboxModal');
    if (!modal || !state.lightboxOpen) return;
    state.lightboxOpen = false;
    state.lightboxZoom = false;
    const stageEl = modal.querySelector('#lbStage');
    const imgEl = modal.querySelector('#lbMainImg');
    if (stageEl) stageEl.classList.remove('is-zoomed');
    if (imgEl) {
      imgEl.classList.remove('is-zoomed');
      imgEl.style.width = '';
      imgEl.style.height = '';
    }
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    syncBodyLock();
    if (state.lastFocusEl && typeof state.lastFocusEl.focus === 'function') {
      try { state.lastFocusEl.focus(); } catch (_) {}
    }
  }

  function getCategoryStats(catId) {
    const list = DATA.products.filter(p => p.category === catId);
    const minPrice = list.length ? Math.min(...list.map(p => p.price)) : 0;
    const isVariable = list.length > 1 || (list.length === 1 && hasVariablePrice(list[0]));
    return { count: list.length, priceFrom: minPrice, isVariable };
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-show');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove('is-show'), 3200);
  }

  function copyText(text, okMsg) {
    const fallback = () => {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        const ok = document.execCommand('copy');
        document.body.removeChild(ta);
        if (ok) showToast(okMsg);
        else showToast('Не удалось скопировать автоматически — выделите текст вручную');
      } catch (_) {
        showToast('Не удалось скопировать автоматически — выделите текст вручную');
      }
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(okMsg)).catch(fallback);
    } else {
      fallback();
    }
  }

  function setPageMeta(title, desc) {
    document.title = title;
    let m = document.querySelector('meta[name="description"]');
    if (!m) {
      m = document.createElement('meta');
      m.name = 'description';
      document.head.appendChild(m);
    }
    if (desc) m.content = desc;
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', title);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc && desc) ogDesc.setAttribute('content', desc);
  }

  function syncBodyLock() {
    document.body.classList.toggle('no-scroll', state.cartOpen || state.mobileNavOpen || state.lightboxOpen);
  }

  function updateCartBadge() {
    const totalQty = state.cart.reduce((s, i) => s + (Math.round(Number(i.qty)) || 1), 0);
    document.querySelectorAll('[data-cart-count]').forEach(el => {
      el.textContent = totalQty;
    });
    saveStorage('sgib_cart_v2', state.cart);
  }

  function openCart() {
    if (state.mobileNavOpen) closeMobileNav();
    state.lastFocusEl = document.activeElement;
    state.cartOpen = true;
    renderCartDrawer(true);
    document.getElementById('cartBackdrop').classList.add('is-open');
    const drawer = document.getElementById('cartDrawer');
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    const trigger = document.getElementById('openCartBtn');
    if (trigger) trigger.setAttribute('aria-expanded', 'true');
    syncBodyLock();
    const closeBtn = document.getElementById('closeCartBtn');
    if (closeBtn) closeBtn.focus();
  }

  function closeCart() {
    if (!state.cartOpen) return;
    state.cartOpen = false;
    document.getElementById('cartBackdrop').classList.remove('is-open');
    const drawer = document.getElementById('cartDrawer');
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    const trigger = document.getElementById('openCartBtn');
    if (trigger) trigger.setAttribute('aria-expanded', 'false');
    syncBodyLock();
    if (state.lastFocusEl && typeof state.lastFocusEl.focus === 'function') {
      state.lastFocusEl.focus();
    }
  }

  function openMobileNav() {
    if (state.cartOpen) closeCart();
    state.lastFocusEl = document.activeElement;
    state.mobileNavOpen = true;
    const nav = document.getElementById('mobileNav');
    nav.classList.add('is-open');
    nav.setAttribute('aria-hidden', 'false');
    const burger = document.getElementById('burgerBtn');
    if (burger) burger.setAttribute('aria-expanded', 'true');
    syncBodyLock();
    const closeBtn = nav.querySelector('#closeMobileNavBtn');
    if (closeBtn) closeBtn.focus();
  }

  function closeMobileNav() {
    if (!state.mobileNavOpen) return;
    state.mobileNavOpen = false;
    const nav = document.getElementById('mobileNav');
    nav.classList.remove('is-open');
    nav.setAttribute('aria-hidden', 'true');
    const burger = document.getElementById('burgerBtn');
    if (burger) burger.setAttribute('aria-expanded', 'false');
    syncBodyLock();
    if (state.lastFocusEl && typeof state.lastFocusEl.focus === 'function') {
      state.lastFocusEl.focus();
    }
  }

  function addToCart(item, opts) {
    const qtyAdd = Math.max(1, Math.round(Number(item.qty) || 1));
    const existing = state.cart.find(c => c.key === item.key);
    if (existing) {
      existing.qty = Math.round(existing.qty) + qtyAdd;
    } else {
      state.cart.push({ ...item, qty: qtyAdd });
    }
    updateCartBadge();
    if (opts && opts.silentOpen) {
      showToast(`Добавлено в корзину: ${item.name}`);
    } else {
      openCart();
    }
  }

  function calcCartTotals() {
    let itemsSum = 0;
    let discountableSum = 0;
    let hasOnRequest = false;
    let hasEstimateOnly = false;
    let hasNonDiscountableFan = false;
    const extraByCode = new Map();

    state.cart.forEach(it => {
      const q = Math.round(Number(it.qty)) || 1;
      if (it.priceOnRequest) {
        hasOnRequest = true;
      } else {
        const lineSum = (Number(it.price) || 0) * q;
        itemsSum += lineSum;
        if (it.sku === 'SG-SW-FAN' || it.noDesignerDiscount) {
          hasNonDiscountableFan = true;
        } else {
          discountableSum += lineSum;
        }
      }
      if (it.isEstimateOnly || (it.orderExtra && Number(it.orderExtra) > 0)) hasEstimateOnly = true;
      if (it.orderExtra && Number(it.orderExtra) > 0) {
        let codeKey = it.customRalKey || '';
        if (!codeKey) {
          const optsRal = (it.options || []).filter(o => /ral/i.test(o)).join(' ');
          const legacyCodes = extractRalCodes(optsRal || it.key || '');
          codeKey = legacyCodes.length
            ? 'ral_' + Array.from(new Set(legacyCodes)).sort().join('_')
            : ('item_' + (it.key || it.sku));
        }
        const prev = extraByCode.get(codeKey) || 0;
        extraByCode.set(codeKey, Math.max(prev, Number(it.orderExtra)));
      }
    });

    let extraSum = 0;
    extraByCode.forEach(v => { extraSum += v; });
    const extraBatches = extraByCode.size;

    const designerBonus = state.cartDraft.isDesigner ? Math.round(discountableSum * 0.1) : 0;
    const itemsAfterBonus = Math.max(0, itemsSum - designerBonus);
    const finalTotal = itemsAfterBonus + extraSum;
    const hasPricedItems = itemsSum > 0;

    return {
      itemsSum,
      discountableSum,
      extraSum,
      extraBatches,
      subtotal: itemsSum + extraSum,
      designerBonus,
      itemsAfterBonus,
      finalTotal,
      hasPricedItems,
      hasOnRequest,
      hasEstimateOnly,
      hasNonDiscountableFan
    };
  }

  function formatCartTotalDisplay(t) {
    if (t.hasOnRequest && !t.hasPricedItems) {
      return t.extraSum > 0
        ? `По запросу + закупка порошка от\u00A0${fmt(t.extraSum)}`
        : 'По запросу';
    }
    const prefix = t.hasEstimateOnly ? 'ориент. ' : '';
    if (t.hasOnRequest && t.hasPricedItems) {
      return `${prefix}${fmt(t.finalTotal)} + позиции по запросу`;
    }
    return `${prefix}${fmt(t.finalTotal)}`;
  }

  function updateCartFooter() {
    const foot = document.getElementById('cartDrawerFoot');
    if (!foot) return;
    if (!state.cart.length) {
      foot.innerHTML = '';
      return;
    }
    const t = calcCartTotals();
    const totalDisplay = formatCartTotalDisplay(t);
    foot.innerHTML = `
      <div style="display:flex; flex-direction:column; gap:5px;" class="tabular">
        ${t.extraSum ? `
          <div style="display:flex; justify-content:space-between; gap:8px; font-size:12px; color:var(--ink-2);">
            <span>Изделия + закупка порошка RAL\u00A0K7${t.extraBatches > 1 ? ' (' + t.extraBatches + ' цв.)' : ''}:</span>
            <span style="text-align:right;">${t.hasPricedItems ? fmt(t.itemsSum) : 'По запросу'} + от\u00A0${fmt(t.extraSum)}</span>
          </div>
        ` : ''}
        ${state.cartDraft.isDesigner && t.designerBonus > 0 ? `
          <div style="display:flex; justify-content:space-between; gap:8px; font-size:13px; color:var(--ok-ink); font-weight:700;">
            <span>Дизайнерский бонус 10%:</span>
            <span>−${fmt(t.designerBonus)}</span>
          </div>
        ` : ''}
        ${state.cartDraft.isDesigner && t.hasNonDiscountableFan ? `
          <div style="font-size:11px; color:var(--ink-muted);">Веер покрытий (1\u00A0000\u00A0₽) не участвует в скидке дизайнера 10%.</div>
        ` : ''}
        <div style="display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap;">
          <span style="font-size:13px; color:var(--ink-2);">${state.cartDraft.isDesigner && t.designerBonus > 0 ? 'Итого с учётом бонуса 10%:' : (t.hasEstimateOnly ? 'Ориентировочно итого:' : 'Итого за заказ:')}</span>
          <strong class="cart-drawer__total-val">${totalDisplay}</strong>
        </div>
      </div>
      <button type="submit" form="cartOrderForm" class="btn btn--primary btn--block">Отправить заявку менеджеру</button>
      <button type="button" id="cartExportQuoteBtn" class="btn btn--outline btn--sm btn--block">Смета для клиента / дизайнера (PDF / печать)</button>
      <div class="cart-drawer__disclaimer">
        Без списания до проверки размеров, цвета и срока. Затем высылается ссылка СБП/карта или счёт на <strong>ИП Бельчевскую М.Ю.</strong>
      </div>
    `;
    const quoteBtn = foot.querySelector('#cartExportQuoteBtn');
    if (quoteBtn) quoteBtn.addEventListener('click', exportCartQuotePdf);
  }

  function exportCartQuotePdf() {
    if (!state.cart.length) return;
    const t = calcCartTotals();
    const d = state.cartDraft;
    const rows = state.cart.map((it, idx) => {
      const q = Math.round(Number(it.qty)) || 1;
      const estTag = it.isEstimateOnly && !it.priceOnRequest ? '<br><span style="color:#62625f;font-size:8pt;font-weight:400;">ориентировочно</span>' : '';
      const sum = it.priceOnRequest ? 'По запросу' : fmt((Number(it.price) || 0) * q) + estTag;
      const unit = it.priceOnRequest ? 'По запросу' : fmt(it.price);
      return `<tr>
        <td>${idx + 1}</td>
        <td><strong>${esc(it.name)}</strong><br><span style="color:#62625f;font-size:8.5pt;">Арт. ${esc(it.sku)}${(it.options || []).length ? ' · ' + it.options.map(esc).join(' · ') : ''}</span></td>
        <td style="text-align:center;">${q}</td>
        <td style="text-align:right;white-space:nowrap;">${unit}</td>
        <td style="text-align:right;white-space:nowrap;font-weight:700;">${sum}</td>
      </tr>`;
    }).join('');
    const totalDisplay = formatCartTotalDisplay(t);
    const html = `<!doctype html><html lang="ru"><head><meta charset="utf-8"><title>SGIB — Коммерческая смета заказа</title>
      <style>
        @page{size:A4;margin:14mm;}
        *{box-sizing:border-box;} body{font-family:Arial,Helvetica,sans-serif;color:#111;margin:0;font-size:9.5pt;line-height:1.42;}
        .hd{display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #111;padding-bottom:10px;margin-bottom:16px;}
        .brand{display:flex;align-items:center;gap:12px;} .brand svg{height:24px;}
        h1{margin:0 0 6px;font-size:18pt;} .sub{color:#484846;margin:0 0 16px;}
        table{width:100%;border-collapse:collapse;margin-bottom:16px;}
        th{text-align:left;padding:7px 8px;border-bottom:1.5px solid #111;background:#f4f4f2;font-size:8.5pt;text-transform:uppercase;}
        td{padding:8px;border-bottom:1px solid #dcdcd7;vertical-align:top;}
        .tot{margin-left:auto;width:360px;border:1px solid #111;padding:12px 14px;background:#fafaf8;}
        .tot-row{display:flex;justify-content:space-between;gap:10px;margin-bottom:6px;}
        .tot-final{border-top:1.5px solid #111;padding-top:8px;margin-top:8px;font-size:12pt;font-weight:700;}
        .tot-note{font-size:8pt;color:#62625f;margin-top:6px;line-height:1.35;}
        .ft{margin-top:24px;padding-top:8px;border-top:1px solid #dcdcd7;display:flex;justify-content:space-between;font-size:8.3pt;color:#62625f;}
      </style></head><body>
      <div class="hd">
        <div class="brand">
          <svg viewBox="0 0 132 68" fill="none" stroke="#111" stroke-width="2.8" stroke-linecap="square" stroke-linejoin="miter"><path d="M56 8 H8 V34 H96 A16 16 0 0 1 96 66 H84 A28 28 0 0 1 56 38 V34 A26 26 0 0 1 82 8 H124"/></svg>
          <strong>SGIB · Спецификация и смета проекта</strong>
        </div>
        <div>Дата: ${new Date().toLocaleDateString('ru-RU')}</div>
      </div>
      <h1>Смета изделий SGIB</h1>
      <p class="sub">${d.name ? 'Получатель / проект: ' + esc(d.name) + (d.city ? ' (' + esc(d.city) + ')' : '') : 'Предварительный расчёт без учёта доставки (СДЭК / ПЭК / Яндекс)'}</p>
      <table>
        <thead><tr><th>№</th><th>Изделие и параметры</th><th style="text-align:center;">Кол-во</th><th style="text-align:right;">Цена</th><th style="text-align:right;">Сумма</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
      <div class="tot">
        <div class="tot-row"><span>Изделия:</span><strong>${t.hasPricedItems ? fmt(t.itemsSum) : 'По запросу'}</strong></div>
        ${t.extraSum ? `<div class="tot-row"><span>Закупка порошка RAL\u00A0K7${t.extraBatches > 1 ? ' (' + t.extraBatches + ' цв.)' : ''}:</span><strong>от +${fmt(t.extraSum)}</strong></div>` : ''}
        ${d.isDesigner && t.designerBonus > 0 ? `<div class="tot-row" style="color:#1b542a;"><span>Дизайнерский бонус 10% (на мебель и полки):</span><strong>−${fmt(t.designerBonus)}</strong></div>` : ''}
        <div class="tot-row tot-final"><span>Итого:</span><span style="text-align:right;">${totalDisplay}</span></div>
        ${d.isDesigner && t.hasNonDiscountableFan ? '<div class="tot-note">Веер покрытий (1\u00A0000\u00A0₽) не участвует в скидке дизайнера 10%.</div>' : ''}
        ${t.hasEstimateOnly ? '<div class="tot-note">Смета содержит ориентировочные позиции — точную стоимость инженер подтвердит до оплаты.</div>' : ''}
      </div>
      <div class="ft">
        <span>${esc(DATA.brand.legalName)} · ИНН ${DATA.brand.inn} · ОГРНИП ${DATA.brand.ogrnip}</span>
        <span>${esc(DATA.brand.phoneDisplay)} · ${esc(DATA.brand.email)}</span>
      </div>
      </body></html>`;
    window.__SGIB_LAST_QUOTE_HTML = html;

    const printViaIframe = markup => {
      let frame = document.getElementById('sgibPrintFrame');
      if (!frame) {
        frame = document.createElement('iframe');
        frame.id = 'sgibPrintFrame';
        frame.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden;';
        document.body.appendChild(frame);
      }
      const doc = frame.contentWindow.document;
      doc.open();
      doc.write(markup);
      doc.close();
      const prevFocus = document.activeElement;
      setTimeout(() => {
        try {
          frame.contentWindow.focus();
          frame.contentWindow.print();
        } catch (_) {}
        if (prevFocus && typeof prevFocus.focus === 'function') {
          try { prevFocus.focus({ preventScroll: true }); } catch (_) {}
        }
      }, 120);
    };

    const ua = (typeof navigator !== 'undefined' && navigator.userAgent) || '';
    const isIosOrTouch = /iPad|iPhone|iPod/.test(ua)
      || (typeof navigator !== 'undefined' && navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
      || Boolean(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);

    if (isIosOrTouch) {
      let printed = false;
      try {
        const win = window.open('', '_blank');
        if (win && win.document) {
          win.document.open();
          win.document.write(html);
          win.document.close();
          setTimeout(() => {
            try {
              win.focus();
              win.print();
            } catch (_) {}
          }, 180);
          printed = true;
        }
      } catch (_) {}
      if (!printed) printViaIframe(html);
    } else {
      printViaIframe(html);
    }
    showToast('Смета подготовлена — сохраните как PDF в окне печати');
  }

  function renderCartItemsList() {
    const listEl = document.getElementById('cartItemsList');
    if (!listEl) return;
    listEl.innerHTML = state.cart.map((it, idx) => `
      <div class="cart-item">
        <div class="cart-item__img"><img src="${esc(it.img)}" alt="${esc(it.name)}" class="${it.mirror ? 'is-mirrored' : ''}"></div>
        <div>
          <div style="display:flex; justify-content:space-between; gap:8px; align-items:flex-start;">
            <div style="font-weight:700; font-size:14px; line-height:1.25;">${esc(it.name)}</div>
            <button type="button" class="cart-rm-btn" data-cart-rm="${idx}" aria-label="Удалить позицию ${esc(it.name)}">×</button>
          </div>
          <div style="font-size:11px; color:var(--ink-muted); margin-top:2px;">Арт. ${esc(it.sku)}</div>
          <div class="cart-item__opts">${(it.options || []).map(esc).join('<br>')}</div>
          <div style="display:flex; justify-content:space-between; align-items:center; gap:10px;">
            <div class="qty-ctrl tabular">
              <button type="button" data-cart-dec="${idx}" aria-label="Уменьшить количество">−</button>
              <span>${Math.round(it.qty)}</span>
              <button type="button" data-cart-inc="${idx}" aria-label="Увеличить количество">+</button>
            </div>
            <strong class="tabular" style="font-size:15px;">${it.priceOnRequest ? 'По запросу' : fmt(it.price * Math.round(it.qty))}</strong>
          </div>
        </div>
      </div>
    `).join('');

    listEl.querySelectorAll('[data-cart-rm]').forEach(b => b.addEventListener('click', () => {
      state.cart.splice(Number(b.dataset.cartRm), 1);
      if (!state.cart.length) state.cartDraft.pdConsent = false;
      updateCartBadge();
      if (!state.cart.length) renderCartDrawer(true);
      else { renderCartItemsList(); updateCartFooter(); }
    }));
    listEl.querySelectorAll('[data-cart-dec]').forEach(b => b.addEventListener('click', () => {
      const idx = Number(b.dataset.cartDec);
      const it = state.cart[idx];
      if (it.qty > 1) it.qty = Math.round(it.qty) - 1;
      else state.cart.splice(idx, 1);
      if (!state.cart.length) state.cartDraft.pdConsent = false;
      updateCartBadge();
      if (!state.cart.length) renderCartDrawer(true);
      else { renderCartItemsList(); updateCartFooter(); }
    }));
    listEl.querySelectorAll('[data-cart-inc]').forEach(b => b.addEventListener('click', () => {
      const it = state.cart[Number(b.dataset.cartInc)];
      it.qty = Math.round(it.qty) + 1;
      updateCartBadge();
      renderCartItemsList();
      updateCartFooter();
    }));
  }

  function renderCartDrawer(fullRebuild) {
    const body = document.getElementById('cartDrawerBody');
    const foot = document.getElementById('cartDrawerFoot');
    if (!body || !foot) return;

    if (!state.cart.length) {
      state.cartDraft.pdConsent = false;
      body.innerHTML = `
        <div style="padding:36px 0; text-align:left;">
          <div style="font-size:18px; font-weight:700; margin-bottom:8px;">Корзина пуста</div>
          <p style="color:var(--ink-2); font-size:14px; margin:0 0 20px;">
            Выберите изделие из каталога или рассчитайте Полку В3 точно под размеры вашей ниши.
          </p>
          <a href="#/polki-v-nishu" class="btn btn--primary" data-close-cart>Рассчитать Полку В3</a>
        </div>`;
      foot.innerHTML = '';
      return;
    }

    if (!fullRebuild && document.getElementById('cartItemsList') && document.getElementById('cartOrderForm')) {
      renderCartItemsList();
      updateCartFooter();
      return;
    }

    const d = state.cartDraft;
    body.innerHTML = `
      <div id="cartItemsList"></div>
      <form id="cartOrderForm" class="cart-order-form" novalidate>
        <div style="font-size:14px; font-weight:700; padding-top:2px;">Оформление заявки (без списания до проверки размеров)</div>
        <div class="field-grid">
          <label class="field">
            <span class="field__label">Имя *</span>
            <input class="field__input" name="name" autocomplete="name" required placeholder="Как к вам обращаться" value="${esc(d.name)}">
          </label>
          <label class="field">
            <span class="field__label">Телефон *</span>
            <input class="field__input" name="phone" type="tel" autocomplete="tel" required placeholder="+7 (999) 000-00-00" value="${esc(d.phone)}">
          </label>
        </div>
        <div class="field-grid">
          <label class="field">
            <span class="field__label">Telegram / Email</span>
            <input class="field__input" name="tg" autocomplete="email" placeholder="@username или email" value="${esc(d.tg)}">
          </label>
          <label class="field">
            <span class="field__label">Город доставки *</span>
            <input class="field__input" name="city" autocomplete="address-level2" required placeholder="Москва, СПб, Казань..." value="${esc(d.city)}">
          </label>
        </div>
        <label class="field">
          <span class="field__label">Способ доставки</span>
          <select class="field__select" name="delivery">
            <option value="cdek" ${d.delivery === 'cdek' ? 'selected' : ''}>СДЭК по РФ</option>
            <option value="pek" ${d.delivery === 'pek' ? 'selected' : ''}>ПЭК в обрешётке (мебель)</option>
            <option value="yandex" ${d.delivery === 'yandex' ? 'selected' : ''}>Яндекс Доставка (СПб)</option>
            <option value="pickup" ${d.delivery === 'pickup' ? 'selected' : ''}>Самовывоз (промзона Пески)</option>
          </select>
        </label>
        <label class="field">
          <span class="field__label">Код RAL\u00A0K7 или комментарий к размерам</span>
          <textarea class="field__textarea field__textarea--compact" rows="2" name="comment" placeholder="Укажите код RAL K7, размеры ниши или пожелания по срокам">${esc(d.comment)}</textarea>
        </label>
        <label class="check-row">
          <input type="checkbox" name="isDesigner" id="cartDesignerChk" ${d.isDesigner ? 'checked' : ''}>
          <span><strong>Я дизайнер / комплектатор</strong> — учесть базовый бонус 10% (скидка клиенту или агентское вознаграждение)</span>
        </label>
        <label class="check-row cart-pd-box">
          <input type="checkbox" name="pdConsent" id="cartPdChk" ${d.pdConsent ? 'checked' : ''} required>
          <span>Соглашаюсь с <a href="#/politika_konf" data-close-cart style="text-decoration:underline;">Политикой обработки персональных данных</a> и <a href="#/public_oferta" data-close-cart style="text-decoration:underline;">Публичной офертой</a> ИП Бельчевской М.Ю.</span>
        </label>
        <div class="review-note">Чекбокс 152-ФЗ снят по умолчанию и не сохраняется между сессиями; ссылки ведут на #/politika_konf и #/public_oferta.</div>
      </form>
    `;

    renderCartItemsList();
    updateCartFooter();

    const form = body.querySelector('#cartOrderForm');
    const syncDraft = () => {
      state.cartDraft = {
        name: form.elements.name.value,
        phone: form.elements.phone.value,
        tg: form.elements.tg.value,
        city: form.elements.city.value,
        delivery: form.elements.delivery.value,
        comment: form.elements.comment.value,
        isDesigner: form.elements.isDesigner.checked,
        pdConsent: form.elements.pdConsent.checked
      };
      saveCartDraftSession(state.cartDraft);
    };

    form.addEventListener('input', e => {
      if (e.target.classList) e.target.classList.remove('is-invalid');
      syncDraft();
    });
    form.addEventListener('change', e => {
      syncDraft();
      if (e.target.id === 'cartDesignerChk') updateCartFooter();
    });

    form.addEventListener('submit', e => {
      e.preventDefault();
      syncDraft();
      const nameVal = state.cartDraft.name.trim();
      const phoneVal = state.cartDraft.phone.trim();
      const cityVal = state.cartDraft.city.trim();

      if (!nameVal) {
        form.elements.name.classList.add('is-invalid');
        form.elements.name.focus();
        showToast('Укажите ваше имя');
        return;
      }
      if (!validatePhone(phoneVal)) {
        form.elements.phone.classList.add('is-invalid');
        form.elements.phone.focus();
        showToast('Введите корректный номер телефона (минимум 10 цифр)');
        return;
      }
      if (!cityVal) {
        form.elements.city.classList.add('is-invalid');
        form.elements.city.focus();
        showToast('Укажите город доставки');
        return;
      }
      if (!state.cartDraft.pdConsent) {
        form.elements.pdConsent.focus();
        showToast('Подтвердите согласие на обработку персональных данных');
        return;
      }

      const totals = calcCartTotals();
      const itemsSnap = state.cart.map(it => `${it.name} × ${Math.round(it.qty)} шт.`).join('; ');
      const delLabels = {
        cdek: 'СДЭК по РФ',
        pek: 'ПЭК в обрешётке',
        yandex: 'Яндекс Доставка по СПб',
        pickup: 'Самовывоз (промзона Пески, 09:00–16:00)'
      };
      const deliveryLabel = delLabels[state.cartDraft.delivery] || state.cartDraft.delivery;
      const isDesigner = state.cartDraft.isDesigner;
      const orderNum = Math.floor(1000 + Math.random() * 9000);

      state.cart = [];
      state.cartDraft = emptyCartDraft();
      try { sessionStorage.removeItem('sgib_cart_draft_v2'); } catch (_) {}
      try { localStorage.removeItem('sgib_cart_draft_v2'); } catch (_) {}
      updateCartBadge();

      body.innerHTML = `
        <div style="padding:20px 0;">
          <div style="display:inline-flex; padding:5px 10px; background:var(--ok-bg); color:var(--ok-ink); font-size:12px; font-weight:700; margin-bottom:14px;">ЗАЯВКА № SG-${orderNum} ПРИНЯТА</div>
          <h3 class="h3" style="margin-bottom:10px;">Спасибо, ${esc(nameVal)}!</h3>
          <p style="font-size:14px; color:var(--ink-2); margin:0 0 16px;">
            Менеджер SGIB проверит размеры, наличие цвета RAL и свяжется с вами по телефону <strong>${esc(phoneVal)}</strong>.
          </p>
          <div style="padding:14px; background:var(--bg-sheet); border:1px solid var(--line); font-size:12px; color:var(--ink-2); margin-bottom:16px; display:flex; flex-direction:column; gap:6px;">
            <div><strong>Состав заказа:</strong> ${esc(itemsSnap)}</div>
            <div><strong>Город и доставка:</strong> ${esc(cityVal)} · ${esc(deliveryLabel)}</div>
            ${isDesigner ? `<div style="color:var(--ok-ink);"><strong>Статус дизайнера:</strong> ${totals.designerBonus ? 'учтён бонус 10% (−' + fmt(totals.designerBonus) + (totals.hasNonDiscountableFan ? '; веер покрытий 1\u00A0000\u00A0₽ без скидки' : '') + ')' : (totals.hasNonDiscountableFan && !totals.hasOnRequest ? 'веер покрытий (1\u00A0000\u00A0₽) не участвует в скидке 10%' : 'бонус 10% подтверждается менеджером')}</div>` : ''}
            <div><strong>Сумма заказа:</strong> ${formatCartTotalDisplay(totals)}</div>
            <div style="border-top:1px solid var(--line); padding-top:6px; margin-top:4px;"><strong>Юридический продавец:</strong> ${esc(DATA.brand.legalName)}, ИНН ${esc(DATA.brand.inn)}</div>
          </div>
          <div class="review-note" style="margin-bottom:16px;">Подтверждение остаётся на HTTPS без редиректа на http:// и без реквизитов старого ИП.</div>
          <button type="button" class="btn btn--primary btn--block" data-close-cart>Вернуться на сайт</button>
        </div>`;
      foot.innerHTML = '';
    });
  }

  // ==================== SHARED PRODUCT CARD ====================
  function renderProductCard(p, opts) {
    const activeRal = state.cardSwatches[p.id] || p.defaultColor || 'ral9005';
    const hasInteractiveSwatches = Boolean(p.colorImages);
    const mainImg = (hasInteractiveSwatches && p.colorImages[activeRal]) ? p.colorImages[activeRal] : p.gallery[0].src;
    const base4 = DATA.ralColors.filter(r => r.group === 'base');
    const golds3 = DATA.ralColors.filter(r => r.group === 'gold');
    const activeObj = DATA.ralColors.find(r => r.id === activeRal) || DATA.ralColors[0];
    const priceInfo = getDisplayPrice(p, opts);
    const tagMod = p.badgeType === 'red' ? 'prod-card__tag--red'
      : p.badgeType === 'dark' ? 'prod-card__tag--dark'
      : p.badgeType === 'stock' ? 'prod-card__tag--stock'
      : p.badgeType === 'blank' ? 'prod-card__tag--blank'
      : '';
    const imgFocusCls = p.id === 'polka-7' ? 'prod-card__img--polka7' : '';
    const stainFinishId = (opts && opts.stainlessOnly) ? getFirstStainlessFinishId(p) : null;
    const cardHref = stainFinishId
      ? `#/product/${p.id}?finish=${encodeURIComponent(stainFinishId)}`
      : `#/product/${p.id}`;

    return `
      <article class="prod-card" data-prod-card="${p.id}">
        <a href="${cardHref}" class="prod-card__media">
          <img class="img-main ${imgFocusCls}" src="${mainImg}" alt="${esc(p.seoTitle)}${hasInteractiveSwatches ? ' — ' + esc(activeObj.name) : ''}" loading="lazy">
          ${p.badge ? `<span class="prod-card__tag ${tagMod}">${esc(p.badge)}</span>` : ''}
        </a>
        <div class="prod-card__info">
          <div class="prod-card__top">
            <a href="${cardHref}" class="prod-card__name">${esc(p.shortTitle)}</a>
            <span class="prod-card__price tabular">${priceInfo.label}</span>
          </div>
          <div class="prod-card__dims tabular">${esc(p.dims)}</div>
          ${p.cardPriceNote ? `<div class="prod-card__price-note tabular">${esc(p.cardPriceNote)}</div>` : ''}
          ${hasInteractiveSwatches ? `
            <div class="swatch-row prod-card__swatches" role="group" aria-label="Выбор цвета ${esc(p.shortTitle)}">
              ${base4.map(s => `
                <button type="button"
                  class="swatch ${s.light ? 'swatch--light' : ''} ${activeRal === s.id ? 'is-active' : ''}"
                  style="background:${s.hex};"
                  title="${esc(s.code)} · ${esc(s.name)}"
                  aria-label="${esc(p.shortTitle)} — ${esc(s.name)}"
                  aria-pressed="${activeRal === s.id}"
                  data-card-swatch="${p.id}:${s.id}">
                </button>
              `).join('')}
              <span class="swatch-divider" aria-hidden="true"></span>
              ${golds3.map(s => `
                <button type="button"
                  class="swatch ${activeRal === s.id ? 'is-active' : ''}"
                  style="background:${s.hex};"
                  title="${esc(s.code)} · ${esc(s.name)}"
                  aria-label="${esc(p.shortTitle)} — ${esc(s.name)}"
                  aria-pressed="${activeRal === s.id}"
                  data-card-swatch="${p.id}:${s.id}">
                </button>
              `).join('')}
            </div>
          ` : `
            <div class="prod-card__price-note prod-card__swatches">7 базовых + 216 оттенков RAL\u00A0K7</div>
          `}
        </div>
      </article>
    `;
  }

  function bindCardSwatches(scope) {
    (scope || document).querySelectorAll('[data-card-swatch]').forEach(btn => {
      btn.addEventListener('click', () => {
        const [pid, ralId] = btn.dataset.cardSwatch.split(':');
        const p = DATA.products.find(x => x.id === pid);
        const r = DATA.ralColors.find(x => x.id === ralId);
        if (!p || !p.colorImages || !p.colorImages[ralId]) return;
        state.cardSwatches[pid] = ralId;
        const card = btn.closest('[data-prod-card]');
        if (!card) return;
        card.querySelectorAll('[data-card-swatch]').forEach(s => {
          const on = s === btn;
          s.classList.toggle('is-active', on);
          s.setAttribute('aria-pressed', String(on));
        });
        const img = card.querySelector('.img-main');
        if (img) {
          swapImgSmooth(img, p.colorImages[ralId], `${p.seoTitle} — ${r ? r.name : ''}`);
        }
      });
    });
  }

  // ==================== VIEWS ====================

  function viewHome() {
    const v3 = DATA.products.find(p => p.id === 'v3');
    const v3Img = v3.colorImages[state.homeV3Ral] || 'assets/img/v3_ral9005.webp';
    const v3RalObj = DATA.ralColors.find(r => r.id === state.homeV3Ral) || DATA.ralColors[0];
    const base4 = DATA.ralColors.filter(r => r.group === 'base');
    const golds3 = DATA.ralColors.filter(r => r.group === 'gold');
    const filtered = getHomeProducts(state.homeFilter);

    return `
      <!-- HERO -->
      <section class="hero">
        <div class="hero-grid">
          <div class="hero-copy">
            <div class="hero-copy__main">
              <h1 class="h1 h1--hero">Металлические полки под плитку и мебель из стали от производителя</h1>
              <p class="lead">
                Собственный цех в Ленинградской области. Нержавеющая сталь AISI 304, порошковый муар по каталогу RAL\u00A0K7 и ручное сатинирование. Изготовление точно под размер вашей ниши и доставка по всей России.
              </p>
              <div class="hero-cta">
                <a href="#/polki-v-nishu" class="btn btn--primary">Рассчитать Полку В3 в нишу ${ICONS.arrow}</a>
                <a href="#/catalog" class="btn btn--outline">Весь каталог (${DATA.products.length} ${plural(DATA.products.length, ['модель', 'модели', 'моделей'])})</a>
              </div>
            </div>
            <div class="hero-ledger tabular">
              <div class="hero-ledger__item"><strong>Сталь 2–3 мм · AISI 304</strong>Прямой контакт с водой без коррозии</div>
              <div class="hero-ledger__item"><strong>Точность до 1 мм</strong>Под размер вашей ниши без подрезки плитки</div>
              <div class="hero-ledger__item"><strong>216 оттенков RAL\u00A0K7</strong>7 базовых цветов + ручное сатинирование</div>
              <div class="hero-ledger__item"><strong>Саморезы в комплекте</strong>+ монтажные перчатки для сатинирования</div>
            </div>
          </div>
          <div class="hero-media">
            <img src="assets/img/v3_1.webp" alt="Встроенные полки SGIB В3 в душевой нише" width="1100" height="1466" fetchpriority="high">
            <a href="#/polki-v-nishu" class="hero-media__caption">
              <div>
                <strong>Полка В3 скрытого монтажа под плитку</strong>
                <div class="hero-media__caption-sub">от 8\u00A0000\u00A0₽ (Пластина) / от 9\u00A0000\u00A0₽ (Г-профиль) · 4 конструктива · срочно за 7 раб. дн. (+30%)</div>
              </div>
              <span class="hero-media__caption-cta">Калькулятор ${ICONS.arrow}</span>
            </a>
          </div>
        </div>
      </section>

      <!-- PROOF & PRESS BAR -->
      <section class="proof-bar">
        <div class="wrap">
          <div class="proof-grid">
            <div class="proof-cell">
              <div class="proof-cell__title">Цех в промзоне Пески (ЛО)</div>
              <p class="proof-cell__desc">Цельная гибка, сварка и ручная шлифовка на собственном производстве.</p>
            </div>
            <div class="proof-cell">
              <div class="proof-cell__title">Доставка по всей РФ</div>
              <p class="proof-cell__desc">СДЭК для полок, ПЭК в жёсткой обрешётке для мебели, Яндекс по СПб.</p>
            </div>
            <div class="proof-cell">
              <div class="proof-cell__title">Дизайнерам 10% (до 15%)</div>
              <p class="proof-cell__desc">${DATA.models3d.length} 3D-моделей на 3ddd.ru, образцы, безналичный расчёт и эскизы.</p>
            </div>
            <div class="proof-cell">
              <div class="proof-cell__title">Официальная гарантия</div>
              <p class="proof-cell__desc">12 месяцев, единые условия и документы от ИП Бельчевской М.Ю.</p>
            </div>
          </div>
          <div class="press-row">
            <span class="press-row__label">О нас пишут</span>
            <div class="press-links">
              <a class="press-link" href="https://realty.yandex.ru/journal/post/mebel-iz-metalla-rossiyskie-brendy/" target="_blank" rel="noopener noreferrer">
                Яндекс Недвижимость <span>· 11 июля 2026</span> ${ICONS.ext}
              </a>
              <a class="press-link" href="https://t-j.ru/short/shoe-racks/" target="_blank" rel="noopener noreferrer">
                Т—Ж · подборка обувниц <span>· Обувница 3</span> ${ICONS.ext}
              </a>
              <a class="press-link" href="#/product/polka-7">
                Коллаборация AV INTERIORS <span>· Полка 7</span> ${ICONS.arrow}
              </a>
            </div>
          </div>
        </div>
      </section>

      <!-- FLAGSHIP V3 WITH LIVE 7-COLOR RAL PREVIEW -->
      <section class="section">
        <div class="wrap">
          <div class="v3-band">
            <div>
              <div class="v3-band__visual">
                <img id="homeV3Img" src="${v3Img}" alt="Полка В3 в цвете ${esc(v3RalObj.name)}">
                <div class="pdp-stage__badge tabular" id="homeV3Badge">${esc(v3RalObj.code)} · ${esc(v3RalObj.name)}</div>
              </div>
              <div style="display:flex; align-items:center; justify-content:space-between; gap:12px; margin-top:14px; flex-wrap:wrap;">
                <span style="font-size:13px; color:var(--ink-2);">Выберите цвет порошкового муара:</span>
                <div class="swatch-row">
                  ${base4.map(s => `
                    <button type="button"
                      class="swatch swatch--lg ${s.light ? 'swatch--light' : ''} ${state.homeV3Ral === s.id ? 'is-active' : ''}"
                      style="background:${s.hex};"
                      title="${esc(s.code)} · ${esc(s.name)}"
                      aria-label="Полка В3 ${esc(s.name)}"
                      aria-pressed="${state.homeV3Ral === s.id}"
                      data-home-v3-ral="${s.id}">
                    </button>
                  `).join('')}
                  <span class="swatch-divider" aria-hidden="true"></span>
                  ${golds3.map(s => `
                    <button type="button"
                      class="swatch swatch--lg ${state.homeV3Ral === s.id ? 'is-active' : ''}"
                      style="background:${s.hex};"
                      title="${esc(s.code)} · ${esc(s.name)}"
                      aria-label="Полка В3 ${esc(s.name)}"
                      aria-pressed="${state.homeV3Ral === s.id}"
                      data-home-v3-ral="${s.id}">
                    </button>
                  `).join('')}
                </div>
              </div>
              <div id="homeV3MetallicNote" style="font-size:12px; color:var(--ink-muted); margin-top:6px; ${v3RalObj.isMetallic ? '' : 'display:none;'}">
                Металлик и перламутр меняют оттенок в зависимости от освещения — точный тон сверяйте по физическому вееру SGIB.
              </div>
            </div>

            <div>
              <h2 class="h2">Полка В3 под плитку — главный бестселлер SGIB</h2>
              <p class="lead" style="margin-top:16px;">
                Встраивается в душевую нишу со скрытым креплением на этапе укладки плитки или в межплиточный шов. В отличие от серийных полок с маркетплейсов (40 или 60 см), изготавливается точно под вашу нишу — плитку не приходится подрезать.
              </p>
              <div class="v3-specs-list tabular">
                <div class="v3-specs-list__cell">
                  <div class="v3-specs-list__val">от 8\u00A0000\u00A0₽</div>
                  <div class="v3-specs-list__lbl">Пластина · от 9\u00A0000\u00A0₽ Г-профиль (AISI 304)</div>
                </div>
                <div class="v3-specs-list__cell">
                  <div class="v3-specs-list__val">4 конструктива</div>
                  <div class="v3-specs-list__lbl">Пластина · Г · П · 3 стенки</div>
                </div>
                <div class="v3-specs-list__cell">
                  <div class="v3-specs-list__val">7 раб. дней</div>
                  <div class="v3-specs-list__lbl">срочный слот (+30% к цене)</div>
                </div>
              </div>
              <div style="display:flex; gap:12px; flex-wrap:wrap;">
                <a href="#/polki-v-nishu" class="btn btn--primary">Открыть калькулятор ниши В3 ${ICONS.arrow}</a>
                <a href="#/product/v3" class="btn btn--outline">Карточка Полки В3</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 7 SEO CATEGORIES -->
      <section class="section section--sheet">
        <div class="wrap">
          <div class="sec-head">
            <div>
              <h2 class="h2">Каталог по категориям</h2>
              <p class="sec-head__sub">Каждая категория — отдельная страница с фильтрами, точными габаритами и выбором цвета RAL.</p>
            </div>
            <a href="#/catalog" class="link-arrow">Все изделия ${ICONS.arrow}</a>
          </div>
          <div class="cat-grid">
            ${DATA.categories.map(c => {
              const st = getCategoryStats(c.id);
              return `
                <a href="${c.route}" class="cat-tile ${c.wide ? 'cat-tile--wide' : ''}">
                  <div class="cat-tile__img"><img src="${c.img}" alt="${esc(c.title)}" class="${c.studioFit ? 'is-studio-fit' : ''}" loading="lazy"></div>
                  <div class="cat-tile__body">
                    <div>
                      <div class="cat-tile__title">${esc(c.title)}</div>
                      <div class="cat-tile__meta tabular">${st.count} ${plural(st.count, ['позиция', 'позиции', 'позиций'])} · ${st.isVariable ? 'от\u00A0' : ''}${fmt(st.priceFrom)}</div>
                    </div>
                    ${ICONS.arrow}
                  </div>
                </a>
              `;
            }).join('')}
          </div>
          <div class="review-note">В макете представлены ${DATA.products.length} ключевых моделей из полного ассортимента 42 позиций Tilda — при переносе на боевой sgib.ru подгружаются все 42 карточки с сохранением SEO-URL.</div>
        </div>
      </section>

      <!-- FEATURED PRODUCTS WITH LIVE COLOR SWITCHING -->
      <section class="section">
        <div class="wrap">
          <div class="sec-head">
            <div>
              <h2 class="h2">Популярные модели SGIB</h2>
              <p class="sec-head__sub">Выберите цвет на карточке, чтобы сразу увидеть изделие в нужном оттенке палитры RAL.</p>
            </div>
            <a href="#/catalog" class="link-arrow">Открыть полный каталог ${ICONS.arrow}</a>
          </div>
          <div class="filter-bar" role="tablist" aria-label="Фильтр популярных моделей">
            <button type="button" role="tab" aria-selected="${state.homeFilter === 'all'}" class="filter-tab ${state.homeFilter === 'all' ? 'is-active' : ''}" data-home-filter="all">Хиты (12)</button>
            ${DATA.categories.map(c => `
              <button type="button" role="tab" aria-selected="${state.homeFilter === c.id}" class="filter-tab ${state.homeFilter === c.id ? 'is-active' : ''}" data-home-filter="${c.id}">${esc(c.title)}</button>
            `).join('')}
          </div>
          <div class="prod-grid" id="homeProdGrid">
            ${filtered.map(p => renderProductCard(p)).join('')}
          </div>
          <div class="home-catalog-more">
            <a href="#/catalog" class="btn btn--outline">Смотреть все ${DATA.products.length} моделей в каталоге ${ICONS.arrow}</a>
          </div>
        </div>
      </section>

      <!-- COATINGS & FINISHES -->
      <section class="section section--sheet">
        <div class="wrap">
          <div class="sec-head">
            <div>
              <h2 class="h2">Покрытия и текстуры металла</h2>
              <p class="sec-head__sub">4 вида обработки металла + 216 цветов RAL\u00A0K7 — от бархатного порошкового муара до ручного сатинирования AISI 304.</p>
            </div>
            <a href="#/pokrytiya" class="link-arrow">4 вида обработки + 216 цветов RAL\u00A0K7 ${ICONS.arrow}</a>
          </div>
          <div class="coat-grid">
            <a href="#/pokrytiya" class="coat-card">
              <div class="coat-card__img"><img src="assets/img/finish_powder.webp" alt="Порошковый муар RAL K7" loading="lazy"></div>
              <div class="coat-card__body">
                <h3 class="h3">Порошковый муар RAL\u00A0K7</h3>
                <p style="font-size:13px; color:var(--ink-2); margin:0;">7 стандартных цветов без доплаты + 216 оттенков RAL\u00A0K7. Мелкозернистая бархатная текстура без бликов (В3: Пластина от 8\u00A0000\u00A0₽ / Г-профиль от 9\u00A0000\u00A0₽).</p>
                <div class="coat-card__meta tabular"><span>В3 от 8\u00A0000 / 9\u00A0000\u00A0₽</span><span>14–19 раб. дн.</span></div>
              </div>
            </a>
            <a href="#/pokrytiya" class="coat-card">
              <div class="coat-card__img"><img src="assets/img/finish_satin.webp" alt="Ручное сатинирование AISI 304" loading="lazy"></div>
              <div class="coat-card__body">
                <h3 class="h3">Ручное сатинирование</h3>
                <p style="font-size:13px; color:var(--ink-2); margin:0;">Направленная линейная шлифовка AISI 304 вручную с мягким шёлковым блеском, сборка гибом без сварки.</p>
                <div class="coat-card__meta tabular"><span>В3 от 14\u00A0000\u00A0₽</span><span>17 раб. дн.</span></div>
              </div>
            </a>
            <a href="#/pokrytiya" class="coat-card">
              <div class="coat-card__img"><img src="assets/img/finish_matte.webp" alt="Матование нержавеющей стали" loading="lazy"></div>
              <div class="coat-card__body">
                <h3 class="h3">Матование нержавеющей стали</h3>
                <p style="font-size:13px; color:var(--ink-2); margin:0;">Равномерная мелкозернистая матовая текстура без направленных полос и бликов от точечного света.</p>
                <div class="coat-card__meta tabular"><span>По запросу</span><span>14 раб. дн.</span></div>
              </div>
            </a>
            <a href="#/pokrytiya" class="coat-card">
              <div class="coat-card__img"><img src="assets/img/finish_titanium.webp" alt="Сатинирование и нитрид титана золотой" loading="lazy"></div>
              <div class="coat-card__body">
                <h3 class="h3">Сатин + нитрид титана</h3>
                <p style="font-size:13px; color:var(--ink-2); margin:0;">Вакуумное PVD-напыление поверх ручной шлифовки — благородный тон брашированного золота под сантехнику.</p>
                <div class="coat-card__meta tabular"><span>В3 от 16\u00A0000\u00A0₽</span><span>21 раб. день</span></div>
              </div>
            </a>
          </div>
        </div>
      </section>

      <!-- 5 STEPS -->
      <section class="section">
        <div class="wrap">
          <div class="sec-head">
            <h2 class="h2">Как устроен заказ</h2>
          </div>
          <div class="steps-strip">
            <div class="step-col">
              <div class="step-col__num tabular">01</div>
              <div class="step-col__title">Выбор или замер ниши</div>
              <p class="step-col__text">Рассчитываете размеры в калькуляторе В3 или выбираете модель в каталоге.</p>
            </div>
            <div class="step-col">
              <div class="step-col__num tabular">02</div>
              <div class="step-col__title">Согласование чертежа</div>
              <p class="step-col__text">Менеджер проверяет конструктив, толщину плитки и наличие порошка RAL\u00A0K7.</p>
            </div>
            <div class="step-col">
              <div class="step-col__num tabular">03</div>
              <div class="step-col__title">Удобная оплата</div>
              <p class="step-col__text">СБП, банковская карта или безналичный расчёт для студий и юрлиц на ИП Бельчевскую М.Ю.</p>
            </div>
            <div class="step-col">
              <div class="step-col__num tabular">04</div>
              <div class="step-col__title">Производство в Песках</div>
              <p class="step-col__text">14–21 рабочий день (или срочный слот за 7 раб. дн. +30%) с контролем геометрии.</p>
            </div>
            <div class="step-col">
              <div class="step-col__num tabular">05</div>
              <div class="step-col__title">Бережная доставка</div>
              <p class="step-col__text">Жёсткая упаковка: СДЭК, ПЭК по России, Яндекс Доставка по СПб или самовывоз с производства.</p>
            </div>
          </div>
        </div>
      </section>

      <!-- WORKSHOP & CRAFT (portrait video + 2 clean stacked photos, zero 68% video crop!) -->
      <section class="section section--sheet">
        <div class="wrap">
          <div class="split-2">
            <div>
              <h2 class="h2">Собственное производство в Ленинградской области</h2>
              <p class="lead" style="margin-top:16px;">
                Работаем с цельным металлическим листом: лазерная резка, гибка, точная сварка и ручная доводка поверхности. При ручном сатинировании мастер вручную зачищает следы гибочного станка, чтобы полка выглядела как единая монолитная деталь.
              </p>
              <div style="margin-top:24px; padding-top:20px; border-top:1px solid var(--line); display:flex; flex-direction:column; gap:10px; font-size:14px; color:var(--ink-2);">
                <div><strong>Адрес производства и самовывоза:</strong> ${esc(DATA.brand.address)}</div>
                <div><strong>Услуги дизайнера и проектирование:</strong> ${esc(DATA.brand.designServiceText)}</div>
                <div><strong>Спецпроекты и стеновые панели:</strong> изготавливаем индивидуальные изделия по чертежам и стеновые панели из заводской сатинированной нержавеющей стали.</div>
              </div>
              <div style="margin-top:24px; display:flex; gap:12px; flex-wrap:wrap;">
                <a href="#/dostavka" class="btn btn--outline">Упаковка и доставка</a>
                <a href="#/contact" class="btn btn--outline">Карта проезда</a>
              </div>
            </div>
            <div class="workshop-gallery">
              <div class="workshop-gallery__video">
                <img src="assets/img/v3_4.webp" alt="Готовые полки В3 в ручном сатинировании AISI 304 в цехе SGIB" loading="lazy">
              </div>
              <div class="workshop-gallery__stack">
                <div class="workshop-gallery__item">
                  <img src="assets/img/v2_satin_macro.webp" alt="Ручная шлифовка нержавеющей стали SGIB" loading="lazy">
                </div>
                <div class="workshop-gallery__item">
                  <img src="assets/img/samples_plates_clean.webp" alt="Фирменные металлические образцы с гравировкой SGIB" loading="lazy">
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- B2B DESIGNERS BAND -->
      <section class="section section--dark">
        <div class="wrap">
          <div class="split-2" style="align-items:center;">
            <div>
              <h2 class="h2">Дизайнерам, архитекторам и комплектаторам</h2>
              <p class="lead" style="margin-top:16px;">
                Работаем напрямую с интерьерными студиями по единой розничной цене: базовый бонус 10% (на комплексные проекты — до 15%) можно отдать скидкой клиенту или получить по агентскому договору после отгрузки на объект.
              </p>
              <div style="display:flex; gap:12px; flex-wrap:wrap; margin-top:28px;">
                <a href="#/designers" class="btn btn--on-dark">Условия и база 3D-моделей ${ICONS.arrow}</a>
                <a href="#/pokrytiya?section=ral" class="btn btn--on-dark-outline">Заказать веер RAL\u00A0K7 и образцы SGIB</a>
              </div>
            </div>
            <div class="b2b-rows">
              <div class="b2b-row"><span>Дизайнерский бонус</span><strong class="tabular">10% (проекты до 15%)</strong></div>
              <div class="b2b-row"><span>Готовые 3D-модели на 3ddd.ru</span><strong class="tabular">${DATA.models3d.length} моделей</strong></div>
              <div class="b2b-row"><span>Веер RAL + металлические образцы</span><strong>Студиям при регистрации</strong></div>
              <div class="b2b-row"><span>Индивидуальные эскизы и стеновые панели</span><strong>Безналичный расчёт (ИП Бельчевская М.Ю.)</strong></div>
            </div>
          </div>
          <div class="review-note">Уточнить у Марии: фиксируем бонус строго 10% или порог перехода на 15%, и условия бесплатной отправки веера студиям.</div>
        </div>
      </section>

      <!-- REALIZED INTERIOR PROJECTS (zero fake client quotes!) -->
      <section class="section">
        <div class="wrap">
          <div class="sec-head">
            <div>
              <h2 class="h2">Изделия SGIB в реализованных интерьерах</h2>
              <p class="sec-head__sub">Живые фотографии из проектов с нашими полками в нишу, столиками и компактными обувницами.</p>
            </div>
            <a href="#/catalog" class="link-arrow">Смотреть все модели ${ICONS.arrow}</a>
          </div>
          <div class="review-grid">
            <article class="review-card">
              <div class="review-card__img"><img src="assets/img/v3_0.webp" alt="Полка В3 в душевой нише" style="object-position:center 50%;" loading="lazy"></div>
              <div class="review-card__body">
                <p class="review-card__text"><strong>Душевая ниша с Полкой В3.</strong> Изготовление точно в чистовой размер ниши из AISI 304 с «парящим» зазором 3 мм по бокам и скрытым креплением под керамогранит.</p>
                <div class="review-card__foot">
                  <span>Г-образный профиль · RAL 9005</span>
                  <a href="#/product/v3" style="font-weight:700; color:var(--ink);">Полка В3 →</a>
                </div>
              </div>
            </article>
            <article class="review-card">
              <div class="review-card__img"><img src="assets/img/stolik2_gal_1.webp" alt="Журнальный столик 2 в гостиной" style="object-position:center 72%;" loading="lazy"></div>
              <div class="review-card__body">
                <p class="review-card__text"><strong>Гостиная со Столиком 2 и стеновыми панелями.</strong> Модульный столик в белом матовом муаре RAL 9003 в паре со стеновыми панелями из сатинированной нержавеющей стали.</p>
                <div class="review-card__foot">
                  <span>2 секции · RAL 9003</span>
                  <a href="#/product/stolik-2" style="font-weight:700; color:var(--ink);">Столик 2 →</a>
                </div>
              </div>
            </article>
            <article class="review-card">
              <div class="review-card__img"><img src="assets/img/obuv3_1.webp" alt="Обувница 3 в прихожей" style="object-position:center 56%;" loading="lazy"></div>
              <div class="review-card__body">
                <p class="review-card__text"><strong>Компактная прихожая с Обувницей 3.</strong> Узкий настенный корпус глубиной 144 мм, отмеченный редакцией Т—Ж в подборке решений для небольших прихожих.</p>
                <div class="review-card__foot">
                  <span>350 × 600 × 144 мм</span>
                  <a href="#/product/obuv-3" style="font-weight:700; color:var(--ink);">Обувница 3 →</a>
                </div>
              </div>
            </article>
          </div>
          <div class="review-note">После получения от Марии 3–5 реальных отзывов с согласием клиентов и ссылки на карточку SGIB в Яндекс Картах добавим прямые цитаты покупателей.</div>
        </div>
      </section>

      <!-- FAQ & QUICK LEAD FORM -->
      <section class="section section--sheet">
        <div class="wrap">
          <div class="split-2">
            <div>
              <h2 class="h2" style="margin-bottom:24px;">Частые вопросы</h2>
              <div class="faq-list">
                <details class="faq-item" open>
                  <summary>Можно ли ставить Полку В3 прямо под струи воды в душевой?</summary>
                  <div class="faq-item__body">Да. Полки В3, В1 и встроенные ниши изготавливаются из нержавеющей стали марки AISI 304, которая не ржавеет при прямом контакте с водой и паром. Для накладной Полки В2 доступны варианты из углеродистой стали (для сухих зон) и из нержавеющей стали AISI 304 (для душевых).</div>
                </details>
                <details class="faq-item">
                  <summary>Как правильно измерить нишу до укладки плитки?</summary>
                  <div class="faq-item__body">Для Г-образной полки из черновой ширины ниши вычитается удвоенная толщина плитки с клеем и 6 мм (по 3 мм зазора с боков). Для варианта на 3 стенки замер делается строго по ГКЛ (гипсокартону) или штукатурке до плитки. Калькулятор на странице <a href="#/polki-v-nishu" style="text-decoration:underline;">Полки в нишу В3</a> рассчитывает всё автоматически.</div>
                </details>
                <details class="faq-item">
                  <summary>Можно ли ускорить изготовление, если плиточник уже на объекте?</summary>
                  <div class="faq-item__body">Да, для стандартных цветов порошкового окрашивания полок В1, В2 и В3 доступна опция срочного производства за 7 рабочих дней (+30% к стоимости). Количество срочных слотов в неделю ограничено, свободный слот подтверждается менеджером до оплаты.</div>
                </details>
                <details class="faq-item">
                  <summary>Как устанавливать и ухаживать за сатинированной нержавеющей сталью?</summary>
                  <div class="faq-item__body">Монтаж выполняется строго в чистых перчатках из комплекта — штукатурка, плиточный клей и краска не удаляются с сатинированной поверхности без повреждения. Для ежедневной уборки используйте мягкую микрофибру и нейтральный мыльный раствор. Хлор, кислоты, средства от известкового налёта и абразивы категорически запрещены.</div>
                </details>
              </div>
            </div>
            <div style="background:#fff; border:1px solid var(--ink); padding:28px;">
              <h3 class="h3" style="margin-bottom:8px;">Прислать размеры ниши или эскиз</h3>
              <p style="font-size:14px; color:var(--ink-2); margin:0 0 20px;">Подберём конструктив, рассчитаем точную стоимость и подскажем свободный срок производства.</p>
              <form class="quick-lead-form" data-form-type="quick" novalidate>
                <label class="field"><span class="field__label">Ваше имя *</span><input class="field__input" name="name" autocomplete="name" required placeholder="Иван"></label>
                <label class="field"><span class="field__label">Телефон или Telegram *</span><input class="field__input" name="contact" autocomplete="tel" required placeholder="+7 999 000-00-00 или @username"></label>
                <label class="field"><span class="field__label">Размеры ниши и желаемый цвет</span><textarea class="field__textarea" name="details" placeholder="Например: ниша 380×150 мм, 3 полки, чёрный муар RAL 9005"></textarea></label>
                <label class="check-row"><input type="checkbox" name="pdConsent" required><span>Соглашаюсь с <a href="#/politika_konf" style="text-decoration:underline;">Политикой обработки ПДн</a> ИП Бельчевской М.Ю.</span></label>
                <button type="submit" class="btn btn--primary btn--block">Получить расчёт</button>
              </form>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function viewPolkiVNishu() {
    const bathProds = DATA.products.filter(p => p.category === 'vannaya' && p.id !== 'v3');
    return `
      <div class="wrap">
        <nav class="breadcrumbs" aria-label="Хлебные крошки">
          <a href="#/">Главная</a> <span>/</span> <a href="#/catalog/vannaya">Для ванной и ниш</a> <span>/</span> <span>Полки в нишу под плитку В3</span>
        </nav>
      </div>

      <!-- 1ST SCREEN: COMPACT EDITORIAL HEADER + INTERACTIVE V3 CALCULATOR -->
      <section class="section section--tight" id="calc-v3-anchor" style="border-top:1px solid var(--line);">
        <div class="wrap">
          <div class="v3-page-head">
            <div class="v3-page-head__top">
              <div>
                <h1 class="h1">Полки в нишу под плитку В3</h1>
                <p class="v3-page-head__sub">
                  Нержавеющая сталь AISI 304 (2–3 мм), шаг 1 мм, 7 базовых и 216 оттенков RAL\u00A0K7, срочно за 7 раб. дн. (+30%).
                </p>
              </div>
              <div class="v3-jump-links" role="navigation" aria-label="Быстрые переходы по странице В3">
                <button type="button" class="v3-jump-link" data-scroll-to="v3-schemas">4 конструктива и схемы ↓</button>
                <button type="button" class="v3-jump-link" data-scroll-to="v3-compare">SGIB vs маркетплейсы ↓</button>
                <a href="#/product/v3" class="v3-jump-link">Все фото и видео В3 →</a>
              </div>
            </div>
          </div>
          <div id="v3CalcMount"></div>
          <div class="design-service-box">
            <strong>Проектирование и сопровождение дизайнера:</strong> ${esc(DATA.brand.designServiceText)}
          </div>
        </div>
      </section>

      <!-- 4 CONSTRUCTS REFERENCE SCHEMAS (CLICKABLE LIGHTBOX) + DOWNLOADABLE PDFS -->
      <section class="section section--sheet" id="v3-schemas">
        <div class="wrap">
          <div class="sec-head" style="margin-bottom:20px;">
            <div>
              <h2 class="h2">4 конструктива, чертежи для плиточника и уход</h2>
              <p class="sec-head__sub">Нажмите на любую схему, чтобы открыть её во весь экран с 2× лупой, или скачайте готовые PDF для мастера.</p>
            </div>
          </div>
          <div class="schema-grid schema-grid--4">
            ${V3_SCHEMA_CARDS.map((sc, idx) => `
              <button type="button" class="schema-card" data-schema-idx="${idx}" aria-label="Увеличить чертёж: ${esc(sc.title)}">
                <span class="schema-card__media">
                  <img src="${sc.src}" alt="${esc(sc.lightboxCap)}" loading="lazy">
                  <span class="schema-card__zoom">⊕ Лупа</span>
                </span>
                <span class="schema-card__title">${esc(sc.title)}</span>
                <span class="schema-card__cap">${esc(sc.cap)}</span>
              </button>
            `).join('')}
          </div>
          <div class="split-2" style="margin-top:24px; align-items:start;">
            <div style="display:flex; flex-direction:column; gap:10px;">
              <a class="model-link" href="assets/docs/SGIB_Polka_V3_Konstruktiv.pdf" target="_blank" rel="noopener noreferrer" style="border:1px solid var(--ink);">
                <span style="display:flex; align-items:center; gap:10px; font-weight:700;">${ICONS.doc} Варианты конструкции Полки В3 (4 схемы, PDF)</span>
                ${ICONS.ext}
              </a>
              <a class="model-link" href="assets/docs/SGIB_Polka_V3_Montazh.pdf" target="_blank" rel="noopener noreferrer" style="border:1px solid var(--ink);">
                <span style="display:flex; align-items:center; gap:10px; font-weight:700;">${ICONS.doc} Пошаговая взрыв-схема монтажа под плитку (PDF)</span>
                ${ICONS.ext}
              </a>
              <a class="model-link" href="assets/docs/SGIB_Satin_Rekomendacii.pdf" target="_blank" rel="noopener noreferrer" style="border:1px solid var(--ink);">
                <span style="display:flex; align-items:center; gap:10px; font-weight:700;">${ICONS.doc} Рекомендации по установке и уходу за сатинированием (PDF)</span>
                ${ICONS.ext}
              </a>
            </div>
            <div style="padding:18px 20px; background:#fff; border:1px solid var(--line); font-size:13px; color:var(--ink-2); line-height:1.5; display:flex; flex-direction:column; gap:10px;">
              <div><strong>Важно для сатинированной стали:</strong> монтаж строго в чистых перчатках из комплекта — штукатурка, плиточный клей и краска не удаляются без повреждения шлифовки.</div>
              <div><strong>Ежедневный уход:</strong> мягкая микрофибра и нейтральный мыльный раствор. Хлор, кислоты, средства от известкового налёта и абразивы категорически запрещены.</div>
              <div><a href="#/pokrytiya" class="link-arrow" style="font-size:13px;">Сравнить фактуры и посмотреть видео из цеха ${ICONS.arrow}</a></div>
            </div>
          </div>
        </div>
      </section>

      <!-- COMPARISON VS MARKETPLACES -->
      <section class="section" id="v3-compare">
        <div class="wrap">
          <div class="sec-head">
            <div>
              <h2 class="h2">Почему SGIB В3, а не готовые полки с маркетплейсов</h2>
              <p class="sec-head__sub">На маркетплейсах продаются серийные отрезки 40 или 60 см — под них приходится переделывать раскладку плитки.</p>
            </div>
          </div>
          <div class="data-table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Критерий</th>
                  <th>SGIB Полка В3 (наше производство)</th>
                  <th>Готовые полки с маркетплейсов</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td data-label="Критерий"><strong>Размеры ниши</strong></td>
                  <td data-label="SGIB Полка В3" class="data-table__hl">Точно под вашу нишу с шагом 1 мм (ширина до 1000 мм для Г/Пластины или глубина до 300 мм для 3 стенок)</td>
                  <td data-label="Маркетплейсы">Только фиксированные длины (400 / 600 мм) — плитку режут под полку</td>
                </tr>
                <tr>
                  <td data-label="Критерий"><strong>Конструкция под этап ремонта</strong></td>
                  <td data-label="SGIB Полка В3" class="data-table__hl">4 инженерных варианта: Пластина, Г-образный, П-образный, 3 стенки</td>
                  <td data-label="Маркетплейсы">1 универсальный профиль без учёта глубины и жёсткости</td>
                </tr>
                <tr>
                  <td data-label="Критерий"><strong>Металл и антикоррозия</strong></td>
                  <td data-label="SGIB Полка В3" class="data-table__hl">Нержавеющая сталь AISI 304 (2–3 мм), ручное сатинирование без сварки</td>
                  <td data-label="Маркетплейсы">Часто тонкая сталь 1–1,5 мм или AISI 430 (подвержена коррозии во влажной зоне)</td>
                </tr>
                <tr>
                  <td data-label="Критерий"><strong>Цвет под сантехнику</strong></td>
                  <td data-label="SGIB Полка В3" class="data-table__hl">7 стандартных цветов + 216 оттенков RAL\u00A0K7 + нитрид титана</td>
                  <td data-label="Маркетплейсы">Обычно только чёрный и белый</td>
                </tr>
                <tr>
                  <td data-label="Критерий"><strong>Комплектация</strong></td>
                  <td data-label="SGIB Полка В3" class="data-table__hl">Саморезы в комплекте + перчатки для сатинирования + схемы монтажа для плиточника</td>
                  <td data-label="Маркетплейсы">Базовая поставка без техподдержки замера</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <!-- CROSS-SELL BATHROOM -->
      <section class="section section--sheet">
        <div class="wrap">
          <div class="sec-head">
            <div>
              <h2 class="h2">В том же цвете RAL для вашей ванной</h2>
              <p class="sec-head__sub">Красим в одну партию с Полкой В3, чтобы оттенки держателей, ниши и полок совпадали на 100%.</p>
            </div>
            <a href="#/catalog/vannaya" class="link-arrow">Вся коллекция для ванной ${ICONS.arrow}</a>
          </div>
          <div class="prod-grid prod-grid--4">
            ${bathProds.slice(0, 4).map(p => renderProductCard(p)).join('')}
          </div>
        </div>
      </section>
    `;
  }

  function filterAndSortCatalog(baseItems) {
    const c = state.catalogControls;
    const q = (c.query || '').trim().toLowerCase();
    let res = baseItems.filter(p => {
      if (q) {
        const hay = `${p.shortTitle} ${p.seoTitle} ${p.sku} ${p.material} ${p.summary || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (c.stainless && !/нержав|aisi\s*304/i.test(p.material || '')) return false;
      if (c.inStock && !p.inStock) return false;
      if (c.has3d && !p.model3d) return false;
      return true;
    });
    const sortPrice = p => getDisplayPrice(p, { stainlessOnly: c.stainless }).price;
    if (c.sort === 'price_asc') res = res.slice().sort((a, b) => sortPrice(a) - sortPrice(b));
    else if (c.sort === 'price_desc') res = res.slice().sort((a, b) => sortPrice(b) - sortPrice(a));
    return res;
  }

  function viewCatalog(catId) {
    if (catId && !DATA.categories.some(c => c.id === catId)) {
      return viewNotFound(`Категория «${catId}» не найдена`);
    }
    const activeCat = catId || 'all';
    const catObj = DATA.categories.find(c => c.id === activeCat);
    const baseItems = activeCat === 'all' ? DATA.products : DATA.products.filter(p => p.category === activeCat);
    const items = filterAndSortCatalog(baseItems);
    const cc = state.catalogControls;

    return `
      <div class="wrap">
        <nav class="breadcrumbs" aria-label="Хлебные крошки">
          <a href="#/">Главная</a> <span>/</span> <span>${catObj ? esc(catObj.title) : 'Каталог'}</span>
        </nav>
      </div>
      <section class="section section--tight" style="border-top:1px solid var(--line);">
        <div class="wrap">
          <div class="sec-head">
            <div>
              <h1 class="h1">${catObj ? esc(catObj.title) : 'Каталог изделий SGIB'}</h1>
              <p class="sec-head__sub">${catObj ? esc(catObj.desc) : 'Архитектурные полки под плитку и мебель из стали собственного производства с выбором цвета по каталогу RAL\u00A0K7.'}</p>
            </div>
            ${activeCat === 'vannaya' ? `<a href="#/polki-v-nishu" class="btn btn--primary">Калькулятор Полки В3 ${ICONS.arrow}</a>` : ''}
          </div>
          <div class="filter-bar cat-tabs">
            <a href="#/catalog" class="filter-tab ${activeCat === 'all' ? 'is-active' : ''}">Все (${DATA.products.length})</a>
            ${DATA.categories.map(c => {
              const st = getCategoryStats(c.id);
              const tabLabel = CAT_TAB_LABELS[c.id] || c.title;
              return `<a href="#/catalog/${c.id}" class="filter-tab ${activeCat === c.id ? 'is-active' : ''}">${esc(tabLabel)} (${st.count})</a>`;
            }).join('')}
          </div>
          <div class="catalog-toolbar" id="catalogToolbar" data-cat-id="${esc(activeCat)}">
            <div class="catalog-toolbar__left">
              <div class="catalog-search">
                <input type="search" id="catalogSearch" class="catalog-search__input" placeholder="Поиск (В3, Стеллаж, SG-...)" value="${esc(cc.query)}" aria-label="Поиск по каталогу">
                <button type="button" class="catalog-search__clear" id="catalogSearchClear" aria-label="Очистить поиск" ${cc.query ? '' : 'hidden'}>×</button>
              </div>
              <div class="catalog-chips" role="group" aria-label="Быстрые фильтры каталога">
                <button type="button" class="chip-toggle ${cc.stainless ? 'is-active' : ''}" data-cat-chip="stainless" aria-pressed="${cc.stainless}">Нержавеющая сталь</button>
                <button type="button" class="chip-toggle ${cc.inStock ? 'is-active' : ''}" data-cat-chip="inStock" aria-pressed="${cc.inStock}">В наличии · 2–6 дн.</button>
                <button type="button" class="chip-toggle ${cc.has3d ? 'is-active' : ''}" data-cat-chip="has3d" aria-pressed="${cc.has3d}">С 3D-моделью</button>
              </div>
            </div>
            <div class="catalog-toolbar__right">
              <span class="catalog-count tabular" id="catalogCount">Показано: ${items.length} из ${baseItems.length}</span>
              <select id="catalogSort" class="catalog-sort" aria-label="Сортировка каталога">
                <option value="default" ${cc.sort === 'default' ? 'selected' : ''}>По популярности</option>
                <option value="price_asc" ${cc.sort === 'price_asc' ? 'selected' : ''}>Сначала дешевле</option>
                <option value="price_desc" ${cc.sort === 'price_desc' ? 'selected' : ''}>Сначала дороже</option>
              </select>
            </div>
          </div>
          <div class="prod-grid" id="catalogProdGrid">
            ${items.length ? items.map(p => renderProductCard(p, { stainlessOnly: cc.stainless })).join('') : `
              <div style="grid-column:1/-1; padding:42px 24px; border:1px solid var(--line); background:var(--bg-sheet); text-align:center;">
                <div style="font-size:17px; font-weight:700; margin-bottom:8px;">По выбранным параметрам ничего не найдено</div>
                <p style="font-size:14px; color:var(--ink-2); margin:0 0 18px;">Попробуйте снять один из фильтров или очистить строку поиска.</p>
                <button type="button" class="btn btn--primary" id="catalogResetFilters">Сбросить фильтры</button>
              </div>
            `}
          </div>
          ${activeCat === 'zerkala' ? `
            <div class="panels-b2b-card" style="margin-top:32px;">
              <div class="panels-b2b-card__body">
                <h2 class="h2" style="color:#ffffff; margin:0;">Стеновые панели из нержавеющей стали на заказ</h2>
                <p style="font-size:14px; color:#d4d4cf; margin:0; line-height:1.55;">
                  Изготавливаем плоские интерьерные стеновые панели, облицовку порталов и фартуков из нержавеющей стали AISI 304 в заводском сатинировании — идеально ровное зерно на крупном формате под размеры вашего проекта.
                </p>
                <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:4px;">
                  <a href="${waLink('Здравствуйте! Интересует расчёт стеновых панелей из нержавеющей стали (заводское сатинирование).')}" target="_blank" rel="noopener noreferrer" class="btn btn--on-dark">Запросить расчёт панелей</a>
                  <a href="#/pokrytiya" class="btn btn--on-dark-outline">Сравнить фактуры стали</a>
                </div>
              </div>
              <div class="panels-b2b-card__media">
                <img src="assets/img/finish_wall_panel.webp" alt="Стеновые панели из нержавеющей стали AISI 304 в заводском сатинировании" loading="lazy">
              </div>
            </div>
          ` : ''}
        </div>
      </section>
    `;
  }

  function viewProduct(prodId) {
    const p = DATA.products.find(x => x.id === prodId);
    if (!p) return viewNotFound('Товар не найден');
    const catObj = DATA.categories.find(c => c.id === p.category);
    const relatedIds = new Set();
    const related = [];
    const pushRel = item => {
      if (!item || item.id === p.id || relatedIds.has(item.id) || related.length >= 4) return;
      relatedIds.add(item.id);
      related.push(item);
    };
    DATA.products.filter(x => x.category === p.category).forEach(pushRel);
    ['v3', 'holder-1', 'stolik-2', 'polka-1', 'konsol', 'v4', 'obuv-3'].forEach(id => {
      pushRel(DATA.products.find(x => x.id === id));
    });
    if (related.length < 4) DATA.products.forEach(pushRel);

    return `
      <div class="wrap">
        <nav class="breadcrumbs" aria-label="Хлебные крошки">
          <a href="#/">Главная</a> <span>/</span>
          <a href="#/catalog/${p.category}">${catObj ? esc(catObj.title) : 'Каталог'}</a> <span>/</span>
          <span>${esc(p.shortTitle)}</span>
        </nav>
      </div>
      <section class="section section--tight pdp-section" style="border-top:1px solid var(--line);">
        <div class="wrap" id="pdpMount" data-prod-id="${p.id}"></div>
      </section>
      <section class="section section--sheet">
        <div class="wrap">
          <div class="sec-head">
            <h2 class="h2">С этим товаром берут</h2>
            <a href="#/catalog/${p.category}" class="link-arrow">Смотреть категорию ${ICONS.arrow}</a>
          </div>
          <div class="prod-grid prod-grid--4">
            ${related.map(item => renderProductCard(item)).join('')}
          </div>
        </div>
      </section>
    `;
  }

  // PDP mounts static shell ONCE so <video> never resets and <details> never collapse!
  function mountPDP(prodId, initOpts) {
    const mount = document.getElementById('pdpMount');
    const p = DATA.products.find(x => x.id === prodId);
    if (!mount || !p) return;

    const opts = initOpts || {};
    let initialFinishIdx = 0;
    const rawFinish = opts.initialFinish != null
      ? opts.initialFinish
      : new URLSearchParams(((window.location.hash || '').split('?')[1]) || '').get('finish');
    if (rawFinish && p.finishes) {
      const idx = p.finishes.findIndex(f => f.id === rawFinish);
      if (idx >= 0) initialFinishIdx = idx;
    }

    let initialRal = state.cardSwatches[p.id] || p.defaultColor || 'ral9005';
    let initialCustomRal = '';
    if (opts.initialRal) {
      const rawInit = String(opts.initialRal).trim();
      const normId = rawInit.toLowerCase();
      if (normId === 'custom') {
        initialRal = 'custom';
        initialCustomRal = '';
      } else {
        const stdMatch = DATA.ralColors.find(r => r.id !== 'custom' && r.id.toLowerCase() === normId);
        const freeHit = stdMatch ? { ralId: stdMatch.id } : findFreeBaseRal(rawInit);
        if (freeHit) {
          initialRal = freeHit.ralId;
        } else {
          const m = lookupRalK7(rawInit);
          initialRal = 'custom';
          initialCustomRal = m ? m.code : rawInit;
        }
      }
    }

    const extraSelections = {};
    (p.extraOptions || []).forEach(g => { extraSelections[g.id] = 0; });

    const defaultPowderIdx = p.finishes ? p.finishes.findIndex(f => f.usesRal) : 0;
    const initFinishObj = p.finishes ? p.finishes[initialFinishIdx] : null;
    const initLastPowderIdx = (initFinishObj && initFinishObj.usesRal)
      ? initialFinishIdx
      : (defaultPowderIdx >= 0 ? defaultPowderIdx : 0);
    const initExplicitThumb = Boolean(initFinishObj && !initFinishObj.usesRal && initFinishObj.img && p.gallery.some(g => !g.isPrimaryStudio && g.src === initFinishObj.img));

    const pdpState = {
      finishIdx: initialFinishIdx,
      lastPowderFinishIdx: initLastPowderIdx,
      sizeIdx: 0,
      extraSelections,
      ralId: initialRal,
      customRal: initialCustomRal,
      fanOpen: false,
      customRecolorKey: '',
      customRecolorUrl: null,
      customRecolorThumb: null,
      recolorFailed: false,
      urgent: false,
      activeGallerySrc: '',
      activeCaption: '',
      activeContain: false,
      activeIsStudio: true,
      showingStudioSlot: !initExplicitThumb
    };
    let customRecolorReqId = 0;

    function getCurrentMapKey() {
      const sizeOpt = p.sizeOptions ? p.sizeOptions[pdpState.sizeIdx] : null;
      return (window.SGIB_RECOLOR && window.SGIB_RECOLOR.getMapKeyForProduct(p.id, sizeOpt && sizeOpt.id)) || null;
    }

    function getPowderStudioImage() {
      const sizeOpt = p.sizeOptions ? p.sizeOptions[pdpState.sizeIdx] : null;
      const sizePrefix = (sizeOpt && sizeOpt.shortLabel && p.sizeOptions.some(s => s.colorImages)) ? `${sizeOpt.shortLabel} · ` : '';
      const activeColorImages = (sizeOpt && sizeOpt.colorImages) || p.colorImages;
      if (activeColorImages) {
        if (pdpState.ralId !== 'custom' && activeColorImages[pdpState.ralId]) {
          const r = DATA.ralColors.find(x => x.id === pdpState.ralId);
          return { src: activeColorImages[pdpState.ralId], caption: `${sizePrefix}${r.code} · ${r.name}` };
        }
        if (pdpState.ralId === 'custom') {
          const matched = lookupRalK7(pdpState.customRal);
          if (matched) {
            const baseMatch = DATA.ralColors.find(r => r.code === matched.code);
            if (baseMatch && activeColorImages[baseMatch.id]) {
              return { src: activeColorImages[baseMatch.id], caption: `${sizePrefix}${baseMatch.code} · ${baseMatch.name}` };
            }
            const mk = getCurrentMapKey();
            const wantedKey = mk ? `${mk}:${matched.hex.toUpperCase()}` : '';
            const liveUrl = (pdpState.customRecolorKey === wantedKey && pdpState.customRecolorUrl)
              || (mk && window.SGIB_RECOLOR && window.SGIB_RECOLOR.getCached(mk, matched.hex, false));
            if (liveUrl) {
              return { src: liveUrl, caption: `${sizePrefix}${matched.code} · ${matched.name} (ориентир оттенка)` };
            }
          }
        }
        const defSrc = activeColorImages[p.defaultColor] || p.gallery[0].src;
        const baseCap = sizePrefix ? `${sizePrefix}${p.gallery[0].caption}` : p.gallery[0].caption;
        return { src: defSrc, caption: baseCap };
      }
      return { src: p.gallery[0].src, caption: p.gallery[0].caption };
    }

    function getStudioImageForCurrentState() {
      const finish = p.finishes ? p.finishes[pdpState.finishIdx] : null;
      const sizeOpt = p.sizeOptions ? p.sizeOptions[pdpState.sizeIdx] : null;
      const usesRal = finish ? finish.usesRal : true;
      const sizePrefix = (sizeOpt && sizeOpt.shortLabel && p.sizeOptions.some(s => s.colorImages)) ? `${sizeOpt.shortLabel} · ` : '';
      if (!usesRal && finish && finish.img) {
        return { src: finish.img, caption: `${sizePrefix}${finish.label}` };
      }
      return getPowderStudioImage();
    }

    function hasLiveRecoloredPhoto() {
      const finish = p.finishes ? p.finishes[pdpState.finishIdx] : null;
      const usesRal = finish ? finish.usesRal : true;
      if (!usesRal || pdpState.ralId !== 'custom' || !pdpState.showingStudioSlot) return false;
      if (!window.SGIB_RECOLOR || window.SGIB_RECOLOR.isFileProtocol()) return false;
      const matched = lookupRalK7(pdpState.customRal);
      if (!matched) return false;
      const mk = getCurrentMapKey();
      if (!mk) return false;
      const wantedKey = `${mk}:${matched.hex.toUpperCase()}`;
      return Boolean((pdpState.customRecolorKey === wantedKey && pdpState.customRecolorUrl)
        || window.SGIB_RECOLOR.getCached(mk, matched.hex, false));
    }

    function triggerCustomRecolorIfNeeded() {
      const finish = p.finishes ? p.finishes[pdpState.finishIdx] : null;
      const usesRal = finish ? finish.usesRal : true;
      if (!usesRal || pdpState.ralId !== 'custom' || !window.SGIB_RECOLOR) return;
      const mk = getCurrentMapKey();
      if (!mk) return;
      const matched = lookupRalK7(pdpState.customRal);
      if (!matched) {
        pdpState.customRecolorKey = '';
        pdpState.customRecolorUrl = null;
        pdpState.customRecolorThumb = null;
        pdpState.recolorFailed = false;
        if (pdpState.showingStudioSlot) {
          const stCur = getStudioImageForCurrentState();
          pdpState.activeGallerySrc = stCur.src;
          pdpState.activeCaption = stCur.caption;
          updateStageVisuals();
          renderThumbs();
        }
        return;
      }
      const baseMatch = DATA.ralColors.find(r => r.code === matched.code);
      if (baseMatch) {
        if (pdpState.showingStudioSlot) {
          const stCur = getStudioImageForCurrentState();
          pdpState.activeGallerySrc = stCur.src;
          pdpState.activeCaption = stCur.caption;
          updateStageVisuals();
          renderThumbs();
        }
        return;
      }
      if (window.SGIB_RECOLOR.isFileProtocol()) {
        pdpState.recolorFailed = true;
        updateStageVisuals();
        updateCustomRalLiveFeedback();
        return;
      }
      const wantedKey = `${mk}:${matched.hex.toUpperCase()}`;
      const cachedFull = window.SGIB_RECOLOR.getCached(mk, matched.hex, false);
      const cachedThumb = window.SGIB_RECOLOR.getCached(mk, matched.hex, true);
      if (cachedFull) {
        pdpState.customRecolorKey = wantedKey;
        pdpState.customRecolorUrl = cachedFull;
        pdpState.customRecolorThumb = cachedThumb || cachedFull;
        pdpState.recolorFailed = false;
        if (pdpState.showingStudioSlot) {
          const stCur = getStudioImageForCurrentState();
          pdpState.activeGallerySrc = stCur.src;
          pdpState.activeCaption = stCur.caption;
          updateStageVisuals();
          renderThumbs();
        }
        return;
      }
      const reqId = ++customRecolorReqId;
      window.SGIB_RECOLOR.render(mk, matched.hex).then(url => {
        if (reqId !== customRecolorReqId) return;
        if (!url) {
          pdpState.recolorFailed = true;
          updateStageVisuals();
          updateCustomRalLiveFeedback();
          return;
        }
        pdpState.customRecolorKey = wantedKey;
        pdpState.customRecolorUrl = url;
        pdpState.customRecolorThumb = window.SGIB_RECOLOR.getCached(mk, matched.hex, true) || url;
        pdpState.recolorFailed = false;
        if (pdpState.showingStudioSlot && pdpState.ralId === 'custom') {
          const stCur = getStudioImageForCurrentState();
          pdpState.activeGallerySrc = stCur.src;
          pdpState.activeCaption = stCur.caption;
          updateStageVisuals();
          renderThumbs();
        }
      }).catch(() => {
        if (reqId !== customRecolorReqId) return;
        pdpState.recolorFailed = true;
        updateStageVisuals();
        updateCustomRalLiveFeedback();
      });
    }

    function isMirroredForCurrentState() {
      return (p.extraOptions || []).some(g => {
        const v = g.values[pdpState.extraSelections[g.id] || 0];
        return Boolean(v && v.mirrorImg);
      });
    }

    const initStudio = getStudioImageForCurrentState();
    pdpState.activeGallerySrc = initStudio.src;
    pdpState.activeCaption = initStudio.caption;
    const initSpecs = (p.sizeOptions && p.sizeOptions[0] && p.sizeOptions[0].specs) ? p.sizeOptions[0].specs : p.specs;
    const badgeColorStyle = p.badgeType === 'blank'
      ? 'color:var(--ink-2);'
      : (p.badgeType === 'stock' ? 'color:var(--ok-ink);' : 'color:var(--accent);');

    // Static outer layout (video + accordions stay untouched across clicks!)
    mount.innerHTML = `
      <div class="pdp-grid ${p.video ? '' : 'pdp-grid--no-video'}">
        <div class="pdp-gallery">
          <div class="pdp-stage" id="pdpStage" title="Нажмите, чтобы увеличить фото во весь экран">
            <img id="pdpMainImg" src="${esc(pdpState.activeGallerySrc)}" alt="${esc(p.seoTitle)}">
            <button type="button" class="pdp-zoom-btn" id="pdpZoomBtn" aria-label="Увеличить фото во весь экран">⊕ Увеличить</button>
            <div class="pdp-stage__badge" id="pdpStageBadge">${esc(pdpState.activeCaption)}</div>
            <div id="pdpPipHolder"></div>
          </div>
          <div class="pdp-thumbs" id="pdpThumbs"></div>
        </div>

        ${p.video ? `
          <div class="pdp-video-wrap">
            <div class="video-side-card">
              <div class="video-frame">
                <video src="${esc(p.video.src)}" poster="${esc(p.video.poster || p.gallery[0].src)}" preload="metadata" autoplay muted loop playsinline controls aria-label="${esc(p.video.caption)}"></video>
              </div>
              <div>
                <div style="font-size:14px; font-weight:700; margin-bottom:6px;">Видео с производства</div>
                <p style="font-size:13px; color:var(--ink-2); margin:0;">${esc(p.video.caption)}</p>
              </div>
            </div>
          </div>
        ` : ''}

        <div class="pdp-buy">
          <div>
            <div class="pdp-sku tabular">
              <span>Арт. ${esc(p.sku)}</span>
              <span>·</span>
              <span>${esc(p.dimsLabel || 'В × Ш × Г')}: <span id="pdpDimsVal">${esc((p.sizeOptions && p.sizeOptions[0] && p.sizeOptions[0].dims) || p.dims)}</span></span>
              ${p.badge ? `<span style="${badgeColorStyle} font-weight:700;">· ${esc(p.badge)}</span>` : ''}
            </div>
            <h1 class="pdp-title">${esc(p.seoTitle)}</h1>
            <p style="font-size:14px; color:var(--ink-2); margin:10px 0 0;">${esc(p.summary)}</p>
            <div style="font-size:13px; color:var(--ink-2); margin-top:8px;"><strong>Материал:</strong> ${esc(p.material)}</div>
            ${p.inStockNote ? `<div style="margin-top:10px;"><span class="stock-pill ${p.badgeType === 'blank' ? 'stock-pill--blank' : ''}">${esc(p.inStockNote)}</span></div>` : ''}
          </div>

          <div id="pdpDynamicControls" class="pdp-controls"></div>

          <div class="trust-strip">
            <div class="trust-strip__item">${ICONS.check} <span>${p.hasMountingHardware ? 'Саморезы / крепёж в комплекте' : 'Бережная жёсткая упаковка / обрешётка'}</span></div>
            <div class="trust-strip__item">${ICONS.check} <span>Гарантия 12 месяцев</span></div>
            <div class="trust-strip__item">${ICONS.check} <span>${esc(p.deliveryNote)}</span></div>
            <div class="trust-strip__item">${ICONS.check} <span><a href="#/dostavka" style="text-decoration:underline;">Доставка, оплата и возврат</a></span></div>
          </div>

          ${p.included && p.included.length ? `
            <div style="font-size:12px; color:var(--ink-2); padding:10px 14px; border:1px solid var(--line); background:#fff;">
              <strong>В комплекте:</strong> ${p.included.map(esc).join(' · ')}
            </div>
          ` : ''}

          ${p.model3d ? `
            <a href="${p.model3d}" target="_blank" rel="noopener noreferrer" class="model-link" style="border:1px solid var(--line);">
              <span><strong>Для дизайнеров:</strong> скачать 3D-модель на 3ddd.ru</span>
              ${ICONS.ext}
            </a>
          ` : ''}

          <div class="faq-list">
            <details class="faq-item" open>
              <summary>Характеристики и монтаж</summary>
              <div class="faq-item__body">
                <div class="spec-rows tabular" id="pdpSpecsRows" style="border-bottom:none; padding-bottom:0;">
                  ${initSpecs.map(([k, v]) => `<div class="spec-row"><span>${esc(k)}</span><span>${esc(v)}</span></div>`).join('')}
                </div>
              </div>
            </details>
            <details class="faq-item">
              <summary>Доставка и упаковка</summary>
              <div class="faq-item__body">
                ${esc(p.deliveryNote)}. Все изделия отправляются в жёсткой защитной упаковке с производства в промзоне Пески (ЛО). Доставка оплачивается отдельно по тарифам транспортной компании.
              </div>
            </details>
          </div>
        </div>
      </div>
    `;

    const stageEl = mount.querySelector('#pdpStage');
    const mainImgEl = mount.querySelector('#pdpMainImg');
    const badgeEl = mount.querySelector('#pdpStageBadge');
    const pipEl = mount.querySelector('#pdpPipHolder');
    const thumbsEl = mount.querySelector('#pdpThumbs');
    const dynEl = mount.querySelector('#pdpDynamicControls');

    function buildPdpGallerySlides() {
      const studioCur = getStudioImageForCurrentState();
      const finish = p.finishes ? p.finishes[pdpState.finishIdx] : null;
      const usesRal = finish ? finish.usesRal : true;
      const finishImgIsExplicitThumb = Boolean(!usesRal && finish && finish.img && p.gallery.some(g => !g.isPrimaryStudio && g.src === finish.img));
      const primarySlideData = finishImgIsExplicitThumb ? getPowderStudioImage() : studioCur;
      const mirrorOnStudio = isMirroredForCurrentState();

      const seen = new Set();
      const list = [];
      p.gallery.forEach(g => {
        const entry = g.isPrimaryStudio
          ? {
              src: primarySlideData.src,
              caption: primarySlideData.caption,
              isPrimaryStudio: true,
              isStudio: true,
              switchToPowderFinish: finishImgIsExplicitThumb,
              mirror: mirrorOnStudio,
              contain: false
            }
          : {
              src: g.src,
              caption: g.caption,
              contain: Boolean(g.contain),
              finishId: g.finishId,
              isStudio: Boolean(g.finishId),
              mirror: false
            };
        if (seen.has(entry.src)) return;
        seen.add(entry.src);
        list.push(entry);
      });
      return list;
    }

    function updateStageVisuals() {
      const finish = p.finishes ? p.finishes[pdpState.finishIdx] : null;
      const usesRal = finish ? finish.usesRal : true;
      const ralObj = DATA.ralColors.find(r => r.id === pdpState.ralId) || DATA.ralColors[0];
      const mirroredNow = Boolean(pdpState.showingStudioSlot && isMirroredForCurrentState());
      const isLifestyle = !pdpState.showingStudioSlot && !pdpState.activeContain && !pdpState.activeIsStudio;

      swapImgSmooth(mainImgEl, pdpState.activeGallerySrc, `${p.seoTitle} — ${pdpState.activeCaption}`);
      mainImgEl.classList.toggle('is-contain', Boolean(pdpState.activeContain));
      mainImgEl.classList.toggle('is-lifestyle', isLifestyle);
      mainImgEl.classList.toggle('is-mirrored', mirroredNow);
      badgeEl.textContent = pdpState.activeCaption;

      // Corner PiP inset ONLY when Custom RAL K7 has NO live recolored stage photo (zero double badge!) or non-rendered SKU
      let pipHtml = '';
      if (usesRal && pdpState.ralId === 'custom' && !hasLiveRecoloredPhoto()) {
        const matched = lookupRalK7(pdpState.customRal);
        const codeTxt = pdpState.customRal.trim() || 'Укажите код RAL\u00A0K7';
        const isFile = Boolean(window.SGIB_RECOLOR && window.SGIB_RECOLOR.isFileProtocol());
        const extraHint = (matched && (isFile || pdpState.recolorFailed))
          ? ' · предпросмотр фото доступен по HTTP/HTTPS'
          : '';
        pipHtml = `
          <div class="pip-inset">
            <div class="pip-inset__chip" style="${matched ? 'background:' + matched.hex + ';' : ''}">
              ${matched ? '' : '<img src="assets/img/veer_0.webp" alt="Веер RAL K7">'}
            </div>
            <div class="pip-inset__text">
              <strong>Индивидуальный RAL\u00A0K7</strong>
              <span>${esc(codeTxt)}${matched ? ' · ' + esc(matched.name) : ''}${esc(extraHint)}</span>
            </div>
          </div>
        `;
      } else if (usesRal && !p.colorImages) {
        pipHtml = `
          <div class="pip-inset">
            <div class="pip-inset__chip" style="background:${ralObj.hex};"></div>
            <div class="pip-inset__text">
              <strong>Выбран для заказа: ${esc(ralObj.code)}</strong>
              <span>${esc(ralObj.name)} (на фото образец)</span>
            </div>
          </div>
        `;
      }
      pipEl.innerHTML = pipHtml;
      stageEl.classList.toggle('has-pip', Boolean(pipHtml));
    }

    // Click on PDP photo or zoom button opens fullscreen Lightbox with deduplicated current gallery (persisting mirror flip!)
    const openCurrentPdpLightbox = () => {
      const slides = buildPdpGallerySlides().map(g => ({ src: g.src, caption: g.caption, mirror: Boolean(g.mirror) }));
      let idx = slides.findIndex(s => s.src === pdpState.activeGallerySrc);
      if (idx < 0) {
        slides.unshift({
          src: pdpState.activeGallerySrc,
          caption: pdpState.activeCaption,
          mirror: Boolean(pdpState.showingStudioSlot && isMirroredForCurrentState())
        });
        idx = 0;
      }
      openLightbox(slides, idx);
    };
    stageEl.addEventListener('click', e => {
      if (e.target.closest('.pip-inset')) return;
      openCurrentPdpLightbox();
    });
    const zoomBtnEl = mount.querySelector('#pdpZoomBtn');
    if (zoomBtnEl) {
      zoomBtnEl.addEventListener('click', e => {
        e.stopPropagation();
        openCurrentPdpLightbox();
      });
    }

    function renderThumbs(focusIdx) {
      const thumbs = buildPdpGallerySlides();
      if (thumbs.length <= 1) {
        thumbsEl.innerHTML = '';
        thumbsEl.style.display = 'none';
        return;
      }
      thumbsEl.style.display = '';
      thumbsEl.innerHTML = thumbs.map((t, idx) => `
        <button type="button" class="pdp-thumb ${t.src === pdpState.activeGallerySrc ? 'is-active' : ''}" data-thumb-idx="${idx}" aria-label="${esc(t.caption)}">
          <img src="${esc(t.src)}" alt="${esc(t.caption)}" class="${t.contain ? 'is-contain' : ''} ${t.mirror ? 'is-mirrored' : ''}">
        </button>
      `).join('');

      thumbsEl.querySelectorAll('[data-thumb-idx]').forEach(b => {
        b.addEventListener('click', () => {
          const clickedIdx = Number(b.dataset.thumbIdx);
          const t = thumbs[clickedIdx];
          if (t.switchToPowderFinish && p.finishes) {
            const savedPow = p.finishes[pdpState.lastPowderFinishIdx];
            const powIdx = (savedPow && savedPow.usesRal)
              ? pdpState.lastPowderFinishIdx
              : p.finishes.findIndex(f => f.usesRal);
            if (powIdx >= 0) pdpState.finishIdx = powIdx;
            const stCur = getStudioImageForCurrentState();
            pdpState.activeGallerySrc = stCur.src;
            pdpState.activeCaption = stCur.caption;
            pdpState.activeContain = false;
            pdpState.activeIsStudio = true;
            pdpState.showingStudioSlot = true;
            updateStageVisuals();
            renderDynamicControls();
            renderThumbs(clickedIdx);
            triggerCustomRecolorIfNeeded();
            return;
          }
          pdpState.activeGallerySrc = t.src;
          pdpState.activeCaption = t.caption;
          pdpState.activeContain = Boolean(t.contain);
          pdpState.activeIsStudio = Boolean(t.isStudio);
          pdpState.showingStudioSlot = Boolean(t.isPrimaryStudio);
          // Sync finish if thumbnail corresponds to a specific finish
          if (t.finishId && p.finishes) {
            const fi = p.finishes.findIndex(f => f.id === t.finishId);
            if (fi >= 0) {
              pdpState.finishIdx = fi;
              if (p.finishes[fi].usesRal) {
                pdpState.lastPowderFinishIdx = fi;
              } else {
                customRecolorReqId++;
                pdpState.fanOpen = false;
              }
              if (!p.finishes[fi].urgentAllowed) pdpState.urgent = false;
              renderDynamicControls();
            }
          }
          updateStageVisuals();
          renderThumbs(clickedIdx);
        });
      });

      if (typeof focusIdx === 'number') {
        const activeBtn = thumbsEl.querySelector('.pdp-thumb.is-active') || thumbsEl.querySelector(`[data-thumb-idx="${focusIdx}"]`);
        if (activeBtn) {
          try { activeBtn.focus({ preventScroll: true }); } catch (_) {}
        }
      }
    }

    function computePdpPricing() {
      const finish = p.finishes ? p.finishes[pdpState.finishIdx] : null;
      const sizeOpt = p.sizeOptions ? p.sizeOptions[pdpState.sizeIdx] : null;
      const usesRal = finish ? finish.usesRal : true;
      const isPriceOnRequest = Boolean(finish && finish.priceOnRequest);

      let basePrice = 0;
      if (!isPriceOnRequest) {
        if (sizeOpt) {
          basePrice = sizeOpt.price + (finish && typeof finish.priceAdd === 'number' ? finish.priceAdd : 0);
        } else if (finish && typeof finish.price === 'number') {
          basePrice = finish.price;
        } else {
          basePrice = p.price;
        }
        (p.extraOptions || []).forEach(g => {
          const v = g.values[pdpState.extraSelections[g.id] || 0];
          if (v && v.priceAdd) basePrice += v.priceAdd;
        });
      }

      const urgentAllowed = Boolean(p.supportsUrgent && (!finish || finish.urgentAllowed) && (!usesRal || pdpState.ralId !== 'custom'));
      const urgentEffective = Boolean(pdpState.urgent && urgentAllowed);
      if (urgentEffective && !isPriceOnRequest) {
        basePrice = Math.round(basePrice * 1.3);
      }

      const isCustomRal = usesRal && pdpState.ralId === 'custom';
      const orderExtra = isCustomRal ? 1500 : 0;

      let leadLabel = finish ? finish.days : p.leadTime;
      if (!urgentAllowed || isCustomRal) {
        leadLabel = String(leadLabel || '').replace(/\s*\([^)]*срочно[^)]*\)/gi, '').trim();
      }
      if (urgentEffective) leadLabel = 'Срочно: 7 раб. дн. (+30%)';
      else if (isCustomRal) leadLabel = `${leadLabel} (+5 раб. дн. под свой RAL\u00A0K7)`;

      return { finish, sizeOpt, usesRal, isPriceOnRequest, basePrice, urgentAllowed, urgentEffective, isCustomRal, orderExtra, leadLabel };
    }

    function buildPdpWaHref(pr) {
      const ralObj = DATA.ralColors.find(r => r.id === pdpState.ralId) || DATA.ralColors[0];
      const parts = [`Здравствуйте! Интересует ${p.shortTitle} (арт. ${p.sku}).`];
      if (pr.finish) parts.push(`Исполнение: ${pr.finish.label}`);
      if (pr.sizeOpt) parts.push(`Размер: ${pr.sizeOpt.label}`);
      (p.extraOptions || []).forEach(g => {
        const v = g.values[pdpState.extraSelections[g.id] || 0];
        if (v) parts.push(`${g.label.split(' (')[0]}: ${v.label}`);
      });
      if (pr.usesRal) {
        if (pr.isCustomRal) {
          const m = lookupRalK7(pdpState.customRal);
          const colorTxt = m ? `${m.code} (${m.name})` : (pdpState.customRal.trim() || 'уточнить код');
          parts.push(`Цвет: свой RAL K7 — ${colorTxt}`);
        } else {
          parts.push(`Цвет: ${ralObj.code} (${ralObj.name})`);
        }
      }
      if (pr.urgentEffective) parts.push('Срочное изготовление за 7 раб. дн. (+30%)');
      return waLink(parts.join('\n'));
    }

    function syncPdpWaLink() {
      const waBtn = dynEl.querySelector('#pdpWaBtn');
      if (waBtn) waBtn.setAttribute('href', buildPdpWaHref(computePdpPricing()));
    }

    // Auto-switch to free standard swatch when user picks or types any of the 6 free base RAL codes (P0 #1)
    function focusStudioSlot() {
      pdpState.activeContain = false;
      pdpState.activeIsStudio = true;
      pdpState.showingStudioSlot = true;
      const stCur = getStudioImageForCurrentState();
      pdpState.activeGallerySrc = stCur.src;
      pdpState.activeCaption = stCur.caption;
    }

    function tryAutoSwitchFreeBaseRal(rawVal) {
      const hit = findFreeBaseRal(rawVal);
      if (!hit) return false;
      customRecolorReqId++;
      pdpState.ralId = hit.ralId;
      pdpState.customRal = '';
      pdpState.fanOpen = false;
      pdpState.customRecolorKey = '';
      pdpState.customRecolorUrl = null;
      pdpState.customRecolorThumb = null;
      pdpState.recolorFailed = false;
      if (p.colorImages) state.cardSwatches[p.id] = hit.ralId;
      focusStudioSlot();
      updateStageVisuals();
      renderThumbs();
      renderDynamicControls(`[data-pdp-ral="${hit.ralId}"]`);
      showToast(`RAL ${hit.digits} входит в 7 стандартных цветов SGIB — без доплаты +1\u00A0500\u00A0₽ и без +5\u00A0дней!`);
      return true;
    }

    function updateCustomRalLiveFeedback() {
      const holder = dynEl.querySelector('#pdpRalLiveChip');
      const m = lookupRalK7(pdpState.customRal);
      if (holder) {
        const isFile = Boolean(window.SGIB_RECOLOR && window.SGIB_RECOLOR.isFileProtocol());
        if (m) {
          const hint = (isFile || pdpState.recolorFailed)
            ? ' · живой предпросмотр фото работает по HTTP/HTTPS'
            : ' (ориентир оттенка)';
          holder.innerHTML = `<span class="ral-live-chip"><span class="ral-live-chip__dot" style="background:${m.hex};"></span><span><strong>${esc(m.code)}</strong> · ${esc(m.name)}${esc(hint)}</span></span>`;
        } else if (extractRalCodes(pdpState.customRal).length) {
          holder.innerHTML = `<span class="ral-live-chip ral-live-chip--warn"><span>Код не найден в веере RAL\u00A0Classic\u00A0K7 (216 цветов) — проверьте номер или выберите из веера ниже</span></span>`;
        } else {
          holder.innerHTML = '';
        }
      }
      const labelStrong = dynEl.querySelector('#pdpRalSelectedLabel');
      if (labelStrong && pdpState.ralId === 'custom') {
        const customRalObj = DATA.ralColors.find(r => r.id === 'custom');
        labelStrong.textContent = m
          ? `${m.code} · ${m.name}`
          : (pdpState.customRal.trim()
              ? `RAL K7 · ${pdpState.customRal.trim()}`
              : (customRalObj ? `${customRalObj.code} · ${customRalObj.name}` : 'RAL K7 · Свой цвет по RAL K7'));
      }
    }

    function renderDynamicControls(focusSelector) {
      const pr = computePdpPricing();
      const ralObj = DATA.ralColors.find(r => r.id === pdpState.ralId) || DATA.ralColors[0];
      const base4 = DATA.ralColors.filter(r => r.group === 'base');
      const golds3 = DATA.ralColors.filter(r => r.group === 'gold');
      const customObj = DATA.ralColors.find(r => r.group === 'custom');

      const finishPriceTag = f => {
        if (f.priceOnRequest) return 'по запросу';
        if (typeof f.priceAdd === 'number') return f.priceAdd > 0 ? `+${fmt(f.priceAdd)}` : 'базовая';
        if (typeof f.price === 'number') return fmt(f.price);
        return '';
      };

      const ctaLabel = pr.isPriceOnRequest
        ? 'Запросить расчёт цены'
        : `В корзину · ${fmt(pr.basePrice)}`;

      const waHref = buildPdpWaHref(pr);
      const customMatchNow = pdpState.ralId === 'custom' ? lookupRalK7(pdpState.customRal) : null;
      const selectedRalHeading = pdpState.ralId === 'custom'
        ? (customMatchNow
            ? `${customMatchNow.code} · ${customMatchNow.name}`
            : (pdpState.customRal.trim() ? `RAL K7 · ${pdpState.customRal.trim()}` : `${ralObj.code} · ${ralObj.name}`))
        : `${ralObj.code} · ${ralObj.name}`;

      dynEl.innerHTML = `
        <div class="pdp-price-row tabular">
          <div>
            <div class="pdp-price">${pr.isPriceOnRequest ? 'По запросу' : fmt(pr.basePrice)}</div>
            ${pr.isCustomRal ? '<div style="font-size:12px; color:var(--ink-2); margin-top:2px;">+ закупка порошка RAL\u00A0K7 от 1\u00A0500\u00A0₽ на заказ</div>' : ''}
          </div>
          <div class="pdp-leadtime">Срок: <strong>${esc(pr.leadLabel)}</strong></div>
        </div>

        ${p.hasCalculatorLink ? `
          <a href="#/polki-v-nishu" style="display:flex; justify-content:space-between; align-items:center; gap:12px; padding:12px 14px; background:var(--bg-sheet); border:1px solid var(--ink); font-size:13px; font-weight:700;">
            <span>Нужен расчёт точно под размеры ниши и 4 конструктива (Пластина от 8\u00A0000\u00A0₽ / Г-профиль от 9\u00A0000\u00A0₽)?</span>
            <span style="white-space:nowrap; display:inline-flex; align-items:center; gap:6px;">Калькулятор В3 ${ICONS.arrow}</span>
          </a>
        ` : ''}

        ${p.finishes ? `
          <div class="opt-group">
            <div class="opt-group__label"><span>Материал / покрытие</span><strong>${esc(pr.finish.label)}</strong></div>
            <div class="pill-opts">
              ${p.finishes.map((f, idx) => {
                const tag = finishPriceTag(f);
                return `
                  <button type="button" class="pill-opt ${pdpState.finishIdx === idx ? 'is-active' : ''}" aria-pressed="${pdpState.finishIdx === idx}" data-pdp-finish="${idx}">
                    <span>${esc(f.label)}</span>${tag ? ` <span class="pill-opt__price tabular">· ${esc(tag)}</span>` : ''}
                  </button>
                `;
              }).join('')}
            </div>
            ${pr.finish.note ? `<div style="font-size:12px; color:var(--ink-2);">${esc(pr.finish.note)}</div>` : ''}
          </div>
        ` : ''}

        ${p.sizeOptions ? `
          <div class="opt-group">
            <div class="opt-group__label"><span>Размер / конфигурация</span><strong>${esc(pr.sizeOpt.label)}</strong></div>
            <div class="pill-opts">
              ${p.sizeOptions.map((s, idx) => {
                const sizePriceTag = (pr.finish && pr.finish.priceOnRequest)
                  ? 'по запросу'
                  : fmt(s.price + (pr.finish && typeof pr.finish.priceAdd === 'number' ? pr.finish.priceAdd : 0));
                return `
                  <button type="button" class="pill-opt ${pdpState.sizeIdx === idx ? 'is-active' : ''}" aria-pressed="${pdpState.sizeIdx === idx}" data-pdp-size="${idx}">
                    <span>${esc(s.label)}</span> <span class="pill-opt__price tabular">· ${sizePriceTag}</span>
                  </button>
                `;
              }).join('')}
            </div>
          </div>
        ` : ''}

        ${(p.extraOptions || []).map(g => {
          const curIdx = pdpState.extraSelections[g.id] || 0;
          return `
            <div class="opt-group">
              <div class="opt-group__label"><span>${esc(g.label)}</span><strong>${esc(g.values[curIdx].label)}</strong></div>
              <div class="pill-opts">
                ${g.values.map((v, idx) => `
                  <button type="button" class="pill-opt ${curIdx === idx ? 'is-active' : ''}" aria-pressed="${curIdx === idx}" data-pdp-extra="${esc(g.id)}:${idx}">${esc(v.label)}</button>
                `).join('')}
              </div>
            </div>
          `;
        }).join('')}

        ${pr.usesRal ? `
          <div class="opt-group">
            <div class="opt-group__label">
              <span>Цвет порошкового окрашивания${p.colorImages ? ' (клик меняет цвет на фото)' : ''}</span>
              <strong id="pdpRalSelectedLabel">${esc(selectedRalHeading)}</strong>
            </div>
            <div class="swatch-row">
              ${base4.map(s => `
                <button type="button"
                  class="swatch swatch--lg ${s.light ? 'swatch--light' : ''} ${pdpState.ralId === s.id ? 'is-active' : ''}"
                  style="background:${s.hex};"
                  title="${esc(s.code)} · ${esc(s.name)}"
                  aria-label="${esc(s.code)} ${esc(s.name)}"
                  aria-pressed="${pdpState.ralId === s.id}"
                  data-pdp-ral="${s.id}">
                </button>
              `).join('')}
              <span class="swatch-divider" aria-hidden="true"></span>
              ${golds3.map(s => `
                <button type="button"
                  class="swatch swatch--lg ${pdpState.ralId === s.id ? 'is-active' : ''}"
                  style="background:${s.hex};"
                  title="${esc(s.code)} · ${esc(s.name)}"
                  aria-label="${esc(s.code)} ${esc(s.name)}"
                  aria-pressed="${pdpState.ralId === s.id}"
                  data-pdp-ral="${s.id}">
                </button>
              `).join('')}
              <span class="swatch-divider" aria-hidden="true"></span>
              <button type="button"
                class="swatch swatch--lg swatch--custom ${pdpState.ralId === 'custom' ? 'is-active' : ''}"
                title="${esc(customObj.code)} · ${esc(customObj.name)}"
                aria-label="${esc(customObj.code)} ${esc(customObj.name)}"
                aria-pressed="${pdpState.ralId === 'custom'}"
                data-pdp-ral="custom">
              </button>
            </div>
            ${ralObj.isMetallic ? `
              <span class="field__hint">Металлик и перламутр меняют оттенок в зависимости от освещения и экрана — точный тон сверяйте по физическому вееру SGIB.</span>
            ` : ''}
            ${pdpState.ralId === 'custom' ? `
              <input class="field__input" type="text" placeholder="Введите код RAL K7 (например: RAL 6016)" value="${esc(pdpState.customRal)}" id="pdpCustomRal" aria-label="Введите код цвета по каталогу RAL K7" style="margin-top:4px;">
              <div id="pdpRalLiveChip"></div>
              <div class="ral-fan-wrap">
                <button type="button" class="ral-fan-toggle" id="pdpRalFanBtn" aria-expanded="${pdpState.fanOpen ? 'true' : 'false'}" aria-controls="pdpRalFanPanel">
                  <span>Выбрать из веера RAL\u00A0K7 (216 цветов)</span>
                  <span class="ral-fan-toggle__chev" aria-hidden="true">▾</span>
                </button>
                <div class="ral-fan-panel ${pdpState.fanOpen ? 'is-open' : ''}" id="pdpRalFanPanel"></div>
              </div>
              <span class="field__hint">+5 раб. дн. + доплата за закупку порошка (от 1\u00A0500\u00A0₽ на заказ по счёту цеха; по NCS не красим).</span>
            ` : ''}
          </div>
        ` : `
          <div style="padding:12px 14px; background:var(--bg-sheet); border:1px solid var(--line); font-size:12px; color:var(--ink-2);">
            Для неокрашенной нержавеющей стали выбор порошкового цвета RAL не требуется.
          </div>
        `}

        ${p.supportsUrgent ? `
          <label class="urgent-box ${pr.urgentEffective ? 'is-active' : ''} ${!pr.urgentAllowed ? 'is-disabled' : ''}">
            <div style="display:flex; gap:10px; align-items:flex-start;">
              <input type="checkbox" id="pdpUrgent" ${pr.urgentEffective ? 'checked' : ''} ${!pr.urgentAllowed ? 'disabled' : ''}>
              <div style="font-size:13px;">
                <strong>Срочное изготовление за 7 раб. дн. (+30%)</strong>
                <div style="font-size:11px; color:var(--ink-2);">${pr.urgentAllowed ? 'Лимит срочных слотов в неделю — подтверждается до оплаты' : 'Доступно для стандартных цветов порошкового окрашивания с фиксированной ценой'}</div>
              </div>
            </div>
            <strong class="tabular" style="font-size:13px; color:var(--accent); white-space:nowrap;">+30%</strong>
          </label>
        ` : ''}

        <div class="pdp-cta">
          <button type="button" class="btn btn--primary" id="pdpAddCart">${ctaLabel}</button>
          <a href="${waHref}" id="pdpWaBtn" target="_blank" rel="noopener noreferrer" class="btn btn--outline">${ICONS.wa} Спросить в WhatsApp</a>
        </div>
      `;

      // Update mobile sticky buy bar (shown ONLY <= 720px on PDP where 2-col layout stacks)
      const sticky = document.getElementById('mobileStickyBar');
      if (sticky) {
        sticky.classList.remove('mobile-sticky-bar--calc');
        sticky.classList.add('is-active', 'mobile-sticky-bar--pdp');
        document.body.classList.add('has-sticky-bar', 'has-sticky-bar--pdp');
        sticky.innerHTML = `
          <div>
            <div style="font-size:12px; color:var(--ink-muted);">${esc(p.shortTitle)}${pr.isCustomRal ? ' · + порошок от 1\u00A0500\u00A0₽' : ''}</div>
            <strong class="tabular" style="font-size:18px;">${pr.isPriceOnRequest ? 'По запросу' : fmt(pr.basePrice)}</strong>
          </div>
          <button type="button" class="btn btn--primary btn--sm" id="stickyAddBtn">${pr.isPriceOnRequest ? 'Запросить расчёт' : 'В корзину'}</button>
        `;
        sticky.querySelector('#stickyAddBtn').addEventListener('click', () => {
          const btn = dynEl.querySelector('#pdpAddCart');
          if (btn) btn.click();
        });
      }

      // Bind dynamic controls (preserving keyboard focus across rerenders!)
      dynEl.querySelectorAll('[data-pdp-finish]').forEach(b => b.addEventListener('click', () => {
        pdpState.finishIdx = Number(b.dataset.pdpFinish);
        const f = p.finishes[pdpState.finishIdx];
        if (f.usesRal) {
          pdpState.lastPowderFinishIdx = pdpState.finishIdx;
        } else {
          customRecolorReqId++;
          pdpState.fanOpen = false;
        }
        if (!f.urgentAllowed) pdpState.urgent = false;
        const stCur = getStudioImageForCurrentState();
        const isExplicitThumb = Boolean(!f.usesRal && f.img && p.gallery.some(g => !g.isPrimaryStudio && g.src === f.img));
        pdpState.activeGallerySrc = stCur.src;
        pdpState.activeCaption = stCur.caption;
        pdpState.activeContain = false;
        pdpState.activeIsStudio = true;
        pdpState.showingStudioSlot = !isExplicitThumb;
        updateStageVisuals();
        renderThumbs();
        renderDynamicControls(`[data-pdp-finish="${pdpState.finishIdx}"]`);
        triggerCustomRecolorIfNeeded();
      }));

      dynEl.querySelectorAll('[data-pdp-size]').forEach(b => b.addEventListener('click', () => {
        pdpState.sizeIdx = Number(b.dataset.pdpSize);
        const curSz = p.sizeOptions && p.sizeOptions[pdpState.sizeIdx];
        const dimsEl = mount.querySelector('#pdpDimsVal');
        if (dimsEl && curSz && curSz.dims) dimsEl.textContent = curSz.dims;
        const specsEl = mount.querySelector('#pdpSpecsRows');
        if (specsEl) {
          const nextSpecs = (curSz && curSz.specs) ? curSz.specs : p.specs;
          specsEl.innerHTML = nextSpecs.map(([k, v]) => `<div class="spec-row"><span>${esc(k)}</span><span>${esc(v)}</span></div>`).join('');
        }
        if (p.sizeOptions && p.sizeOptions.some(s => s.colorImages)) {
          const stCur = getStudioImageForCurrentState();
          pdpState.activeGallerySrc = stCur.src;
          pdpState.activeCaption = stCur.caption;
          pdpState.activeContain = false;
          pdpState.activeIsStudio = true;
          pdpState.showingStudioSlot = true;
          updateStageVisuals();
          renderThumbs();
          triggerCustomRecolorIfNeeded();
        }
        renderDynamicControls(`[data-pdp-size="${pdpState.sizeIdx}"]`);
      }));

      dynEl.querySelectorAll('[data-pdp-extra]').forEach(b => b.addEventListener('click', () => {
        const rawAttr = b.dataset.pdpExtra;
        const [gid, idx] = rawAttr.split(':');
        pdpState.extraSelections[gid] = Number(idx);
        if ((p.extraOptions || []).some(g => g.values.some(v => v.mirrorImg))) {
          pdpState.showingStudioSlot = true;
          pdpState.activeIsStudio = true;
          const stCur = getStudioImageForCurrentState();
          pdpState.activeGallerySrc = stCur.src;
          pdpState.activeCaption = stCur.caption;
          updateStageVisuals();
          renderThumbs();
        }
        renderDynamicControls(`[data-pdp-extra="${rawAttr}"]`);
      }));

      dynEl.querySelectorAll('[data-pdp-ral]').forEach(b => b.addEventListener('click', () => {
        pdpState.ralId = b.dataset.pdpRal;
        pdpState.recolorFailed = false;
        if (pdpState.ralId !== 'custom') {
          customRecolorReqId++;
          pdpState.fanOpen = false;
        }
        if (pdpState.ralId === 'custom') {
          pdpState.urgent = false;
          const mk = getCurrentMapKey();
          if (mk && window.SGIB_RECOLOR) window.SGIB_RECOLOR.prepare(mk);
        }
        if (p.colorImages && pdpState.ralId !== 'custom') {
          state.cardSwatches[p.id] = pdpState.ralId;
        }
        focusStudioSlot();
        updateStageVisuals();
        renderThumbs();
        renderDynamicControls(`[data-pdp-ral="${pdpState.ralId}"]`);
        triggerCustomRecolorIfNeeded();
      }));

      const custInp = dynEl.querySelector('#pdpCustomRal');
      const fanBtn = dynEl.querySelector('#pdpRalFanBtn');
      const fanPanel = dynEl.querySelector('#pdpRalFanPanel');
      let fanApi = null;
      if (fanBtn && fanPanel && window.SGIB_RECOLOR) {
        fanApi = window.SGIB_RECOLOR.mountRalFan(fanBtn, fanPanel, () => pdpState.customRal, pickedCode => {
          if (tryAutoSwitchFreeBaseRal(pickedCode)) return;
          const wasNonStudio = !pdpState.showingStudioSlot || pdpState.activeContain;
          pdpState.customRal = `RAL ${pickedCode}`;
          pdpState.recolorFailed = false;
          if (custInp) {
            custInp.value = pdpState.customRal;
            custInp.classList.remove('is-invalid');
          }
          focusStudioSlot();
          updateCustomRalLiveFeedback();
          triggerCustomRecolorIfNeeded();
          updateStageVisuals();
          if (wasNonStudio) renderThumbs();
          syncPdpWaLink();
        });
        fanBtn.addEventListener('click', () => {
          pdpState.fanOpen = fanPanel.classList.contains('is-open');
        });
        if (pdpState.fanOpen && fanApi) {
          fanApi.refresh();
        }
      }
      if (custInp) {
        custInp.addEventListener('input', () => {
          if (tryAutoSwitchFreeBaseRal(custInp.value)) return;
          const wasNonStudio = !pdpState.showingStudioSlot || pdpState.activeContain;
          pdpState.customRal = custInp.value;
          pdpState.recolorFailed = false;
          custInp.classList.remove('is-invalid');
          focusStudioSlot();
          updateCustomRalLiveFeedback();
          triggerCustomRecolorIfNeeded();
          updateStageVisuals();
          if (wasNonStudio) renderThumbs();
          syncPdpWaLink();
          if (fanApi) fanApi.refresh({ syncGroup: true });
        });
        updateCustomRalLiveFeedback();
      }

      const urgChk = dynEl.querySelector('#pdpUrgent');
      if (urgChk) {
        urgChk.addEventListener('change', () => {
          pdpState.urgent = urgChk.checked;
          renderDynamicControls('#pdpUrgent');
        });
      }

      dynEl.querySelector('#pdpAddCart').addEventListener('click', () => {
        if (pr.isCustomRal && !pdpState.customRal.trim()) {
          const inp = dynEl.querySelector('#pdpCustomRal');
          if (inp) {
            inp.classList.add('is-invalid');
            inp.focus();
          }
          showToast('Укажите код цвета по каталогу RAL K7 (например, RAL 6016)');
          return;
        }
        const optsList = [];
        if (pr.finish) optsList.push(`Исполнение: ${pr.finish.label}`);
        if (pr.sizeOpt) optsList.push(`Размер: ${pr.sizeOpt.label}`);
        else optsList.push(`Габариты: ${p.dims}`);
        (p.extraOptions || []).forEach(g => {
          const v = g.values[pdpState.extraSelections[g.id] || 0];
          if (v) optsList.push(`${g.label.split(' (')[0]}: ${v.label}`);
        });
        if (pr.usesRal) {
          optsList.push(pr.isCustomRal
            ? `Цвет: Свой RAL\u00A0K7 (${pdpState.customRal.trim()}) · +5 раб. дн., порошок от +1\u00A0500\u00A0₽`
            : `Цвет: ${ralObj.code} · ${ralObj.name}`);
        }
        if (pr.urgentEffective) optsList.push('Срок: Срочно 7 раб. дн. (+30%)');

        const extraKey = (p.extraOptions || []).map(g => `${g.id}${pdpState.extraSelections[g.id] || 0}`).join('-');
        const ralNormKey = pr.isCustomRal ? normalizeCustomRalKey(pdpState.customRal) : '';
        const colorKey = pr.usesRal
          ? (pr.isCustomRal ? `custom_${ralNormKey}` : pdpState.ralId)
          : 'noral';
        const mirrored = isMirroredForCurrentState();
        const studioForCart = getStudioImageForCurrentState();
        const activeColorImagesForCart = (pr.sizeOpt && pr.sizeOpt.colorImages) || p.colorImages;
        const fallbackImgSrc = (activeColorImagesForCart && activeColorImagesForCart[p.defaultColor]) || p.gallery[0].src;

        const commitAddToCart = imgSrc => {
          addToCart({
            key: `${p.id}-${pdpState.finishIdx}-${pdpState.sizeIdx}-${extraKey}-${colorKey}-${pr.urgentEffective}`,
            sku: p.sku,
            name: p.shortTitle,
            price: pr.basePrice,
            priceOnRequest: pr.isPriceOnRequest,
            isEstimateOnly: pr.isCustomRal,
            orderExtra: pr.orderExtra,
            customRalKey: ralNormKey,
            mirror: mirrored,
            qty: 1,
            img: imgSrc,
            options: optsList
          });
        };

        if (pr.isCustomRal) {
          const mCart = lookupRalK7(pdpState.customRal);
          const mkCart = getCurrentMapKey();
          if (mCart && mkCart && window.SGIB_RECOLOR && !window.SGIB_RECOLOR.isFileProtocol()) {
            const tCached = window.SGIB_RECOLOR.getCached(mkCart, mCart.hex, true);
            if (tCached) {
              commitAddToCart(tCached);
            } else {
              const addBtn = dynEl.querySelector('#pdpAddCart');
              if (addBtn) addBtn.disabled = true;
              window.SGIB_RECOLOR.render(mkCart, mCart.hex, { thumb: true }).then(thumbUrl => {
                if (addBtn && addBtn.isConnected) addBtn.disabled = false;
                commitAddToCart(thumbUrl || fallbackImgSrc);
              }).catch(() => {
                if (addBtn && addBtn.isConnected) addBtn.disabled = false;
                commitAddToCart(fallbackImgSrc);
              });
            }
          } else {
            commitAddToCart(studioForCart.src.startsWith('data:') ? fallbackImgSrc : studioForCart.src);
          }
        } else {
          commitAddToCart(studioForCart.src);
        }
      });

      if (focusSelector) {
        const toFocus = dynEl.querySelector(focusSelector);
        if (toFocus && !toFocus.disabled) {
          try { toFocus.focus({ preventScroll: true }); } catch (_) {}
        }
      }
    }

    updateStageVisuals();
    renderThumbs();
    renderDynamicControls();
    triggerCustomRecolorIfNeeded();
  }

  function viewDesigners() {
    return `
      <div class="wrap">
        <nav class="breadcrumbs" aria-label="Хлебные крошки"><a href="#/">Главная</a> <span>/</span> <span>Дизайнерам и архитекторам</span></nav>
      </div>
      <section class="section section--tight" style="border-top:1px solid var(--line);">
        <div class="wrap">
          <div class="split-2" style="align-items:center;">
            <div>
              <h1 class="h1">Сотрудничество с дизайнерами и архитекторами</h1>
              <p class="lead" style="margin-top:16px;">
                Прямое производство в Ленинградской области без посредников. Изготавливаем полки В3 под любые ниши, авторскую мебель по вашим чертежам и стеновые панели из нержавеющей стали.
              </p>
              <div class="v3-specs-list tabular">
                <div class="v3-specs-list__cell">
                  <div class="v3-specs-list__val">10% (до 15%)</div>
                  <div class="v3-specs-list__lbl">дизайнерский бонус</div>
                </div>
                <div class="v3-specs-list__cell">
                  <div class="v3-specs-list__val">${DATA.models3d.length} моделей</div>
                  <div class="v3-specs-list__lbl">готовы на 3ddd.ru</div>
                </div>
                <div class="v3-specs-list__cell">
                  <div class="v3-specs-list__val">Образцы</div>
                  <div class="v3-specs-list__lbl">веер RAL + бирки SGIB</div>
                </div>
              </div>
              <div class="hero-cta" style="margin-bottom:16px;">
                <button type="button" class="btn btn--primary" data-scroll-to="designers-3d">Скачать 3D-модели (3ddd.ru) ${ICONS.arrow}</button>
                <button type="button" class="btn btn--outline" data-scroll-to="designers-form">Запросить веер и условия 10–15%</button>
              </div>
              <div style="font-size:13px; color:var(--ink-2);">
                Прямая почта для дизайнеров и комплектаторов: <a href="mailto:${DATA.brand.email}" style="font-weight:700; text-decoration:underline;">${DATA.brand.email}</a>
              </div>
              <div class="review-note">Почта исправлена с ошибочного домена skdesign.ru на info@sgib.ru.</div>
            </div>
            <div style="border:1px solid var(--line); background:var(--bg-studio-soft);">
              <img src="assets/img/samples_plates_clean.webp" alt="Металлические образцы SGIB для дизайнеров" style="width:100%; aspect-ratio:4/3; object-fit:cover; object-position:center 48%;">
              <div style="padding:16px 20px; background:#fff; border-top:1px solid var(--line); font-size:13px; color:var(--ink-2);">
                <strong>Комплект образцов для вашей студии:</strong> веер порошковых покрытий + гравированные образцы из нержавеющей стали SGIB (ручное сатинирование и матование).
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="section section--sheet">
        <div class="wrap">
          <div class="split-2">
            <div>
              <h2 class="h2">Прозрачные условия работы</h2>
              <div style="margin-top:20px; display:flex; flex-direction:column; gap:14px; font-size:14px; color:var(--ink-2);">
                <div style="padding:16px; background:#fff; border:1px solid var(--line);">
                  <strong style="color:var(--ink); display:block; margin-bottom:4px;">Гибкое использование бонуса (базовый 10%, на комплексные проекты — до 15%)</strong>
                  Бонус заложен в розничную цену: вы сами решаете — отдать его скидкой клиенту или получить агентское вознаграждение после отгрузки изделий на объект.
                </div>
                <div style="padding:16px; background:#fff; border:1px solid var(--line);">
                  <strong style="color:var(--ink); display:block; margin-bottom:4px;">Спецпроекты и стеновые панели из нержавеющей стали</strong>
                  Производим нестандартные стеллажи, консоли (включая серию с AV INTERIORS) и плоские стеновые панели из заводской сатинированной нержавеющей стали.
                </div>
                <div style="padding:16px; background:#fff; border:1px solid var(--line);">
                  <strong style="color:var(--ink); display:block; margin-bottom:4px;">Услуги дизайнера и проектирование под ваш объект</strong>
                  ${esc(DATA.brand.designServiceText)}
                </div>
                <div style="padding:16px; background:#fff; border:1px solid var(--line);">
                  <strong style="color:var(--ink); display:block; margin-bottom:4px;">Подтверждение статуса за 1 рабочий день</strong>
                  Достаточно ссылки на портфолио или документа о профессиональной деятельности. Оплата по безналичному счёту на ИП Бельчевскую М.Ю.
                </div>
              </div>
            </div>

            <div id="designers-form" style="background:#fff; border:1px solid var(--ink); padding:28px;">
              <h3 class="h3" style="margin-bottom:8px;">Зарегистрироваться в программе дизайнеров</h3>
              <p style="font-size:13px; color:var(--ink-2); margin:0 0 18px;">Вышлем актуальный прайс-лист, условия выплат и согласуем отправку комплекта образцов.</p>
              <form class="quick-lead-form" data-form-type="b2b" novalidate>
                <label class="field"><span class="field__label">Имя и студия *</span><input class="field__input" name="name" autocomplete="name" required placeholder="Елена · Бюро ..."></label>
                <div class="field-grid">
                  <label class="field"><span class="field__label">Телефон / Telegram *</span><input class="field__input" name="contact" autocomplete="tel" required placeholder="+7 999 000-00-00 / @studio"></label>
                  <label class="field"><span class="field__label">Email *</span><input class="field__input" name="email" type="email" autocomplete="email" required placeholder="studio@domain.ru"></label>
                </div>
                <label class="field"><span class="field__label">Ссылка на портфолио / сайт *</span><input class="field__input" name="portfolio" type="url" required placeholder="https://..."></label>
                <label class="check-row"><input type="checkbox" name="needSamples" checked><span>Нужен комплект образцов (веер RAL + металлические образцы SGIB)</span></label>
                <label class="check-row"><input type="checkbox" name="pdConsent" required><span>Соглашаюсь с <a href="#/politika_konf" style="text-decoration:underline;">Политикой обработки ПДн</a> ИП Бельчевской М.Ю.</span></label>
                <button type="submit" class="btn btn--primary btn--block">Отправить заявку дизайнера</button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <!-- CLICKABLE 3D MODELS LIBRARY -->
      <section class="section" id="designers-3d">
        <div class="wrap">
          <div class="sec-head">
            <div>
              <h2 class="h2">Библиотека 3D-моделей SGIB на 3ddd.ru</h2>
              <p class="sec-head__sub">Прямые ссылки на готовые 3D-модели изделий SGIB для визуализаций и комплектации проектов.</p>
            </div>
            <a href="https://3ddd.ru/3dmodels?query=sgib" target="_blank" rel="noopener noreferrer" class="link-arrow">Все модели SGIB на 3ddd.ru (${DATA.models3d.length}) ${ICONS.ext}</a>
          </div>
          <div class="models-grid">
            ${DATA.models3d.map(m => `
              <a href="${m.url}" target="_blank" rel="noopener noreferrer" class="model-link">
                <span>${esc(m.name)}</span>
                ${ICONS.ext}
              </a>
            `).join('')}
          </div>
          <div class="review-note">В плане дальнейшего развития — расширение библиотеки 3D и семейств Revit (.rfa) для Полок В3, В1, В2, Стеллажа 2 и Консоли.</div>

          <div class="panels-b2b-card">
            <div class="panels-b2b-card__body">
              <h2 class="h2" style="color:#ffffff; margin:0;">Стеновые панели из нержавеющей стали на заказ</h2>
              <p style="font-size:14px; color:#d4d4cf; margin:0; line-height:1.55;">
                Помимо гнутых полок (которые шлифуются вручную после гибки), мы изготавливаем плоские интерьерные стеновые панели, облицовку порталов и фартуков из нержавеющей стали AISI 304 в заводском сатинировании — идеально ровное зерно на больших форматах.
              </p>
              <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:4px;">
                <a href="${waLink('Здравствуйте! Интересует расчёт стеновых панелей из нержавеющей стали (заводское сатинирование).')}" target="_blank" rel="noopener noreferrer" class="btn btn--on-dark">Запросить расчёт панелей</a>
                <a href="#/pokrytiya" class="btn btn--on-dark-outline">Сравнить фактуры стали</a>
              </div>
            </div>
            <div class="panels-b2b-card__media">
              <img src="assets/img/finish_wall_panel.webp" alt="Стеновые панели из нержавеющей стали AISI 304 в заводском сатинировании" loading="lazy">
            </div>
          </div>
        </div>
      </section>
    `;
  }

  const POKRYTIYA_LAB = [
    {
      id: 'satin',
      title: 'Ручное сатинирование',
      shortTitle: 'Ручное сатинирование',
      shortNote: 'Линейная риска · шёлковый блик',
      img: 'assets/img/finish_satin.webp',
      caption: 'Ручное сатинирование AISI 304 — направленная линейная шлифовка с мягким переливом',
      priceTag: 'В3 от 14\u00A0000\u00A0₽ · 17 раб. дн.',
      look: 'Тончайшие параллельные линии вдоль полки и живой мягкий шёлковый блик, играющий при смене угла света.',
      feel: 'Гладкая, прохладная живая сталь с едва заметным направлением шлифовки.',
      care: 'Капли воды и следы рук видны чуть сильнее, чем на матовании — убираются мягкой микрофиброй.',
      build: 'Только гиб без сварки (чтобы не было следов побежалости); следы станка зачищаются вручную.',
      lead: '17 раб. дн. · В3 от 14\u00A0000\u00A0₽ (монтажные перчатки в комплекте)',
      fits: 'Интерьеры с хромированной и брашированной сантехникой, минимализм, камень и бетон.'
    },
    {
      id: 'matte',
      title: 'Матование AISI 304',
      shortTitle: 'Матование стали',
      shortNote: 'Мелкое зерно · без бликов',
      img: 'assets/img/finish_matte.webp',
      caption: 'Матование нержавеющей стали AISI 304 — равномерная мелкозернистая текстура без бликов',
      priceTag: 'По запросу · 14 раб. дн.',
      look: 'Ровная светло-серебристая поверхность с однородным мелким зерном — мягко рассеивает свет без полос и бликов.',
      feel: 'Спокойная бархатисто-матовая сталь без выраженного направления.',
      care: 'Меньше заметны мелкие отпечатки пальцев и лёгкие разводы в зоне ярких точечных спотов.',
      build: 'Сборка гибом без сварки. Доступно для Полок В2, В3, Полки 1 и Столика 5.',
      lead: '14 раб. дн. · стоимость подтверждается по размерам изделия',
      fits: 'Ванные с ярким направленным светом, где нужен спокойный матовый металл без блеска.'
    },
    {
      id: 'titanium',
      title: 'Сатин + нитрид титана (золото)',
      shortTitle: 'Нитрид титана (золото)',
      shortNote: 'PVD-золото · линейная риска',
      img: 'assets/img/finish_titanium.webp',
      caption: 'Ручное сатинирование + вакуумное PVD-напыление нитридом титана (тёплое золото)',
      priceTag: 'В3 от 16\u00A0000\u00A0₽ · 21 раб. день',
      look: 'Тёплое благородное сатинированное золото (шампань / брашированная латунь) — это вакуумное напыление, а не краска.',
      feel: 'Сохраняет живую линейную структуру ручного сатинирования и прохладу настоящего металла.',
      care: 'Сверхстойкое износостойкое PVD-покрытие; уход только мягкой микрофиброй без кислот и абразивов.',
      build: 'Сборка гибом без сварки + ручная шлифовка + вакуумная камера напыления.',
      lead: '21 раб. день · В3 от 16\u00A0000\u00A0₽ (срочность 7 дн. недоступна)',
      fits: 'Проекты с золотыми и латунными смесителями (брашированное золото, шампань, тёплый камень).'
    },
    {
      id: 'powder',
      title: 'Порошковый муар (RAL\u00A0K7)',
      shortTitle: 'Порошковый муар RAL',
      shortNote: 'Песчаная шагрень · любой цвет',
      img: 'assets/img/finish_powder.webp',
      caption: 'Порошковый муар RAL 9005 — мелкозернистое матовое полимерное покрытие с запеканием в печи',
      priceTag: 'В3 от 8\u00A0000 / 9\u00A0000\u00A0₽ · 14–19 раб. дн.',
      look: 'Плотный ровный цвет с благородной бархатистой «песчаной» микрошагренью. Полностью матовый, без бликов.',
      feel: 'Тёплая, сухая, мелкозернистая тактильная поверхность (не скользит, не холодит руку).',
      care: 'Самый практичный вариант в быту: не остаются отпечатки, легко моется нейтральным мылом.',
      build: 'Полностью скрывает сварные швы — доступен скрытый крепёж на В2 и сварной конструктив В3.',
      lead: '14 раб. дн. · В3 от 8\u00A0000\u00A0₽ (Пластина) / от 9\u00A0000\u00A0₽ (Г-профиль), 7 базовых цветов без доплаты; RAL\u00A0K7 — от 19 раб. дн. (+5 раб. дн. к базовому сроку, порошок от +1\u00A0500\u00A0₽)',
      fits: 'Попадание в цвет плитки, стен или чёрной/цветной сантехники; подходит для всех 18 моделей каталога.'
    }
  ];

  function viewPokrytiya() {
    const base7 = DATA.ralColors.filter(r => r.id !== 'custom');
    const leftDef = POKRYTIYA_LAB[0];
    const rightDef = POKRYTIYA_LAB[1];
    const compareChevronSvg = '<svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true"><path d="M7 6L3 10L7 14"/><path d="M13 6L17 10L13 14"/></svg>';

    return `
      <div class="wrap">
        <nav class="breadcrumbs" aria-label="Хлебные крошки"><a href="#/">Главная</a> <span>/</span> <span>Покрытия, фактуры и палитра RAL</span></nav>
      </div>

      <!-- 1. HERO + INTERACTIVE 2K TEXTURE COMPARE LAB -->
      <section class="section section--tight" style="border-top:1px solid var(--line);" id="pokrytiya-lab">
        <div class="wrap">
          <div class="sec-head" style="margin-bottom:14px;">
            <div>
              <h1 class="h1">4 вида обработки металла + 216 цветов RAL\u00A0K7</h1>
              <p class="sec-head__sub" style="max-width:68ch;">Сравните 4 технологии обработки стали на одном и том же изделии в макро, включите лупу 2,2× для проверки зерна и примерьте любой из 216 оттенков RAL\u00A0Classic\u00A0K7 на Полке В3.</p>
            </div>
          </div>

          <div class="pokrytiya-anchors" role="navigation" aria-label="Разделы страницы покрытий">
            <button type="button" class="pokrytiya-anchor" data-scroll-to="pokrytiya-lab">Сравнить фактуры вживую</button>
            <button type="button" class="pokrytiya-anchor" data-scroll-to="pokrytiya-details">4 вида обработки + панели</button>
            <button type="button" class="pokrytiya-anchor" data-scroll-to="pokrytiya-choose">Как выбрать за 30 сек.</button>
            <button type="button" class="pokrytiya-anchor" data-scroll-to="pokrytiya-ral">Палитра 216 цветов RAL\u00A0K7</button>
            <button type="button" class="pokrytiya-anchor" data-scroll-to="pokrytiya-care">Монтаж и уход</button>
          </div>

          <div class="compare-box" id="satinMatteCompare">
            <div class="compare-toolbar">
              <div class="compare-toolbar__pickers">
                <label class="compare-picker">
                  <span class="compare-picker__side">Слева:</span>
                  <select id="compareLeftSelect" class="compare-picker__select" aria-label="Покрытие на левой стороне сравнения">
                    ${POKRYTIYA_LAB.map(f => `<option value="${f.id}" ${f.id === 'satin' ? 'selected' : ''}>${esc(f.title)}</option>`).join('')}
                  </select>
                </label>
                <span class="compare-toolbar__vs" aria-hidden="true">↔</span>
                <label class="compare-picker">
                  <span class="compare-picker__side">Справа:</span>
                  <select id="compareRightSelect" class="compare-picker__select" aria-label="Покрытие на правой стороне сравнения">
                    ${POKRYTIYA_LAB.map(f => `<option value="${f.id}" ${f.id === 'matte' ? 'selected' : ''}>${esc(f.title)}</option>`).join('')}
                  </select>
                </label>
              </div>
              <div class="compare-tools">
                <button type="button" class="compare-tool-btn" id="compareZoomBtn" aria-pressed="false">Лупа 2,2×</button>
                <button type="button" class="compare-tool-btn" id="compareLightboxBtn">На весь экран</button>
              </div>
            </div>

            <div class="compare-stage" id="compareStage">
              <img src="${rightDef.img}" id="compareRightImg" alt="${esc(rightDef.caption)}">
              <div class="compare-stage__top" id="compareTopLayer">
                <img src="${leftDef.img}" id="compareLeftImg" alt="${esc(leftDef.caption)}">
              </div>
              <div class="compare-stage__divider" id="compareDivider">
                <div class="compare-stage__knob" aria-hidden="true">${compareChevronSvg}</div>
              </div>
              <div class="compare-stage__zoom-tag" aria-hidden="true">Макро-лупа 2,2× · центр сгиба полки AISI 304 (2 мм)</div>
              <div class="compare-stage__label compare-stage__label--left" id="compareLeftLabel">
                <strong>${esc(leftDef.shortTitle)}</strong>
                <span>${esc(leftDef.shortNote)}</span>
              </div>
              <div class="compare-stage__label compare-stage__label--right" id="compareRightLabel">
                <strong>${esc(rightDef.shortTitle)}</strong>
                <span>${esc(rightDef.shortNote)}</span>
              </div>
              <input type="range" min="5" max="95" value="50" id="satinMatteSlider" class="compare-stage__range" aria-label="Ползунок сравнения двух покрытий металла">
            </div>

            <div class="compare-hint">
              <span>Потяните белую линию влево-вправо: обе половины сняты с одной и той же полки AISI 304 — меняются только фактура и игра света.</span>
              <strong class="tabular" id="compareScaleHint">Full HD макро · масштаб 1:1</strong>
            </div>

            <div class="compare-diff-grid" id="compareDiffGrid"></div>
          </div>
        </div>
      </section>

      <!-- 2. ALL 5 FINISHES IN DETAIL + LIVE WORKSHOP PROOF -->
      <section class="section section--sheet" id="pokrytiya-details">
        <div class="wrap">
          <div class="sec-head" style="margin-bottom:22px;">
            <div>
              <h2 class="h2">4 основных покрытия для полок и мебели</h2>
              <p class="sec-head__sub">Нажмите на любую фотографию, чтобы открыть макро-снимок на весь экран и рассмотреть структуру металла вплотную.</p>
            </div>
          </div>

          <div class="finish-showcase-grid">
            ${POKRYTIYA_LAB.map((f, idx) => `
              <article class="finish-card">
                <button type="button" class="finish-card__media" data-pokr-zoom="${idx}" aria-label="Увеличить макро-фото: ${esc(f.title)}">
                  <img src="${f.img}" alt="${esc(f.caption)}" loading="lazy">
                  <span class="finish-card__zoom">⊕ Увеличить</span>
                  <span class="finish-card__price-pill tabular">${esc(f.priceTag)}</span>
                </button>
                <div class="finish-card__body">
                  <h3 class="h3">${esc(f.title)}</h3>
                  <p class="finish-card__lead">${esc(f.look)}</p>
                  <ul class="finish-card__specs">
                    <li><span>На ощупь</span><strong>${esc(f.feel)}</strong></li>
                    <li><span>Конструктив</span><strong>${esc(f.build)}</strong></li>
                    <li><span>Уход и следы</span><strong>${esc(f.care)}</strong></li>
                    <li><span>Куда подходит</span><strong>${esc(f.fits)}</strong></li>
                  </ul>
                </div>
              </article>
            `).join('')}
          </div>

          <div class="panels-b2b-card" style="margin-top:24px;">
            <div class="panels-b2b-card__body">
              <h3 class="h2" style="color:#ffffff; font-size:clamp(1.25rem, 2vw, 1.65rem); margin:0;">Заводское сатинирование — для стеновых панелей</h3>
              <p style="font-size:14px; color:#d4d4cf; margin:0; line-height:1.55;">
                Плоский лист с фабричной шлифовкой не подходит для гнутых полок (гибочный станок оставляет следы, поэтому полки шлифуем вручную). Но для крупных плоских стеновых панелей, фартуков и облицовки порталов заводское сатинирование даёт безупречную однородную фактуру на всю высоту помещения.
              </p>
              <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:4px;">
                <a href="${waLink('Здравствуйте! Интересует расчёт стеновых панелей из нержавеющей стали (заводское сатинирование).')}" target="_blank" rel="noopener noreferrer" class="btn btn--on-dark">Рассчитать стеновые панели</a>
                <a href="#/designers" class="btn btn--on-dark-outline">Раздел для дизайнеров</a>
              </div>
            </div>
            <button type="button" class="panels-b2b-card__media panels-b2b-card__media--btn" data-pokr-zoom-src="assets/img/finish_wall_panel.webp" data-pokr-zoom-cap="Заводское сатинирование AISI 304 — крупноформатные стеновые панели в интерьере" aria-label="Увеличить фото стеновых панелей из нержавеющей стали">
              <img src="assets/img/finish_wall_panel.webp" alt="Стеновые панели из нержавеющей стали AISI 304 в заводском сатинировании" loading="lazy">
            </button>
          </div>

          <div style="margin-top:32px;">
            <h3 class="h3" style="font-size:18px; margin-bottom:6px;">Как эти покрытия выглядят на реальных полках в нашем цехе</h3>
            <p style="font-size:13px; color:var(--ink-2); margin:0;">Без ретуши — живые кадры готовых заказов перед отправкой клиентам (нажмите на фото для увеличения).</p>
            <div class="workshop-proof-grid">
              <figure class="workshop-proof-item">
                <div class="workshop-proof-item__media">
                  <video src="assets/video/v3_satin_demo.mp4" poster="assets/img/v3_4.webp" muted loop playsinline controls preload="metadata" aria-label="Видео из цеха: полки В3 в ручном сатинировании"></video>
                </div>
                <figcaption>
                  <strong>Живое видео из цеха · Полки В3</strong>
                  Показывает реальный перелив света по ручному сатинированию без сварных швов.
                </figcaption>
              </figure>
              <figure class="workshop-proof-item">
                <div class="workshop-proof-item__media">
                  <button type="button" class="workshop-proof-item__btn" data-pokr-zoom-src="assets/img/v3_4.webp" data-pokr-zoom-cap="Готовые полки В3 в ручном сатинировании AISI 304 (фото из цеха SGIB)" aria-label="Увеличить фото: готовые полки В3 в ручном сатинировании AISI 304">
                    <img src="assets/img/v3_4.webp" alt="Готовые полки В3 в ручном сатинировании" loading="lazy">
                  </button>
                </div>
                <figcaption>
                  <strong>Ручное сатинирование · Готовая В3</strong>
                  Видно чистый гиб 90° и направленную линейную риску на реальном изделии.
                </figcaption>
              </figure>
              <figure class="workshop-proof-item">
                <div class="workshop-proof-item__media">
                  <button type="button" class="workshop-proof-item__btn" data-pokr-zoom-src="assets/img/v3_7.webp" data-pokr-zoom-cap="Готовая полка В3 в покрытии сатинирование + нитрид титана (золото) с металлическими образцами SGIB" aria-label="Увеличить фото: готовая полка В3 в нитриде титана (золото)">
                    <img src="assets/img/v3_7.webp" alt="Готовая полка В3 в нитриде титана (золото)" loading="lazy">
                  </button>
                </div>
                <figcaption>
                  <strong>Нитрид титана (золото) · Готовая В3</strong>
                  Рядом на столе — металлические образцы SGIB для сверки оттенка.
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      <!-- 3. 30-SECOND CHOICE GUIDE + SUMMARY TABLE -->
      <section class="section" id="pokrytiya-choose">
        <div class="wrap">
          <div class="sec-head" style="margin-bottom:20px;">
            <div>
              <h2 class="h2">Какое покрытие выбрать за 30 секунд</h2>
              <p class="sec-head__sub">Четыре самых частых сценария в проектах — и точная сводная таблица по срокам и конструктиву.</p>
            </div>
            <a href="#/polki-v-nishu" class="link-arrow">Калькулятор Полки В3 ${ICONS.arrow}</a>
          </div>

          <div class="choose-guide-grid">
            <div class="choose-guide-card">
              <div>
                <div class="choose-guide-card__q">Задача: попасть точно в цвет плитки, стен или чёрных смесителей</div>
                <div class="choose-guide-card__a" style="margin-top:6px;">→ Порошковый муар (7 базовых + 216 оттенков RAL\u00A0K7)</div>
                <div class="choose-guide-card__why" style="margin-top:6px;">Не бликует, не собирает отпечатки, позволяет делать скрытый крепёж на В2 и срочное изготовление за 7 раб. дней.</div>
              </div>
              <div><a href="#/catalog" class="link-arrow" style="font-size:13px;">Смотреть каталог в 7 цветах ${ICONS.arrow}</a></div>
            </div>
            <div class="choose-guide-card">
              <div>
                <div class="choose-guide-card__q">Задача: живой благородный металл под хром или брашированный никель</div>
                <div class="choose-guide-card__a" style="margin-top:6px;">→ Ручное сатинирование AISI 304</div>
                <div class="choose-guide-card__why" style="margin-top:6px;">Тонкая направленная шлифовка с мягким шёлковым блеском — выглядит как премиальная сантехника, сборка без сварки.</div>
              </div>
              <div><a href="#/polki-v-nishu?finish=satin" class="link-arrow" style="font-size:13px;">Рассчитать В3 в сатинировании ${ICONS.arrow}</a></div>
            </div>
            <div class="choose-guide-card">
              <div>
                <div class="choose-guide-card__q">Задача: спокойная сталь без бликов от ярких спотов и следов рук</div>
                <div class="choose-guide-card__a" style="margin-top:6px;">→ Матование нержавеющей стали AISI 304</div>
                <div class="choose-guide-card__why" style="margin-top:6px;">Равномерное мелкое зерно без полос — мягко рассеивает свет и сохраняет чистый вид в душевой зоне.</div>
              </div>
              <div><a href="#/polki-v-nishu?finish=matte" class="link-arrow" style="font-size:13px;">Запросить расчёт в матовании ${ICONS.arrow}</a></div>
            </div>
            <div class="choose-guide-card">
              <div>
                <div class="choose-guide-card__q">Задача: в тон золотых или латунных смесителей</div>
                <div class="choose-guide-card__a" style="margin-top:6px;">→ Нитрид титана (PVD) или порошковое золото RAL 1035 / 1036</div>
                <div class="choose-guide-card__why" style="margin-top:6px;">Нитрид титана даёт живой блеск брашированной латуни (21 раб. день); порошковое золото — более спокойный матовый тон (14 раб. дн.).</div>
              </div>
              <div><a href="#/product/v3?finish=titanium" class="link-arrow" style="font-size:13px;">Посмотреть Полку В3 в золоте ${ICONS.arrow}</a></div>
            </div>
          </div>

          <div class="data-table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Покрытие</th>
                  <th>Внешний вид и блик</th>
                  <th>Сборка</th>
                  <th>Срочно 7 дн.</th>
                  <th>Срок изготовления</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td data-label="Покрытие"><strong>Порошковый муар (7 базовых)</strong></td>
                  <td data-label="Внешний вид">Бархатная мелкая шагрень, без бликов</td>
                  <td data-label="Сборка">Сварка или гиб (швы скрыты)</td>
                  <td data-label="Срочно 7 дн.">Да (+30%)</td>
                  <td data-label="Срок" class="tabular">14 раб. дн.</td>
                </tr>
                <tr>
                  <td data-label="Покрытие"><strong>Порошковый муар (RAL\u00A0K7)</strong></td>
                  <td data-label="Внешний вид">Любой из 216 оттенков RAL\u00A0K7</td>
                  <td data-label="Сборка">Сварка или гиб (швы скрыты)</td>
                  <td data-label="Срочно 7 дн.">Нет</td>
                  <td data-label="Срок" class="tabular">от 19 раб. дн. (+5 раб. дн. к базовому сроку, порошок от +1\u00A0500\u00A0₽)</td>
                </tr>
                <tr>
                  <td data-label="Покрытие"><strong>Ручное сатинирование</strong></td>
                  <td data-label="Внешний вид">Линейная риска, мягкий шёлковый блик</td>
                  <td data-label="Сборка">Только гиб без сварки</td>
                  <td data-label="Срочно 7 дн.">Нет</td>
                  <td data-label="Срок" class="tabular">17 раб. дн.</td>
                </tr>
                <tr>
                  <td data-label="Покрытие"><strong>Матование AISI 304</strong></td>
                  <td data-label="Внешний вид">Ровное мелкое зерно, без бликов</td>
                  <td data-label="Сборка">Только гиб без сварки</td>
                  <td data-label="Срочно 7 дн.">Нет</td>
                  <td data-label="Срок" class="tabular">14 раб. дн.</td>
                </tr>
                <tr>
                  <td data-label="Покрытие"><strong>Нитрид титана (золото)</strong></td>
                  <td data-label="Внешний вид">Линейная риска + PVD-золото</td>
                  <td data-label="Сборка">Только гиб без сварки</td>
                  <td data-label="Срочно 7 дн.">Нет</td>
                  <td data-label="Срок" class="tabular">21 раб. день</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <!-- 4. RAL K7 PALETTE + LIVE CODE EXPLORER + PHYSICAL FAN -->
      <section class="section section--sheet" id="pokrytiya-ral">
        <div class="wrap">
          <div class="sec-head" style="margin-bottom:20px;">
            <div>
              <h2 class="h2">Палитра порошкового окрашивания RAL\u00A0K7</h2>
              <p class="sec-head__sub">7 базовых цветов всегда в работе без доплаты за закупку порошка. Нажмите на карточку, чтобы увеличить.</p>
            </div>
          </div>

          <div class="pokrytiya-grid">
            ${base7.map(s => `
              <div style="border:1px solid var(--line); background:#fff;">
                <button type="button" style="aspect-ratio:4/5; width:100%; padding:0; border:0; border-bottom:1px solid var(--line); background:var(--bg-studio); overflow:hidden; cursor:zoom-in; display:block;" data-pokr-zoom-src="${s.swatchImg}" data-pokr-zoom-cap="Полка В3 — ${esc(s.code)} · ${esc(s.name)}" aria-label="Увеличить цвет ${esc(s.code)} ${esc(s.name)}">
                  <img src="${s.swatchImg}" alt="${esc(s.code)} ${esc(s.name)}" style="width:100%; height:100%; object-fit:cover; display:block;" loading="lazy">
                </button>
                <div style="padding:14px; display:flex; align-items:center; justify-content:space-between; gap:10px;">
                  <div>
                    <div style="font-weight:700; font-size:14px;">${esc(s.code)}</div>
                    <div style="font-size:12px; color:var(--ink-2);">${esc(s.name)}</div>
                  </div>
                  <span class="swatch ${s.light ? 'swatch--light' : ''}" style="background:${s.hex}; cursor:default;"></span>
                </div>
              </div>
            `).join('')}
            <div style="border:1px solid var(--ink); background:#fff;">
              <button type="button" style="aspect-ratio:4/5; width:100%; padding:0; border:0; border-bottom:1px solid var(--line); background:var(--bg-studio-soft); overflow:hidden; cursor:zoom-in; display:block;" data-pokr-zoom-src="assets/img/veer_0.webp" data-pokr-zoom-cap="Физический веер покрытий SGIB и палитра RAL K7 (216 оттенков)" aria-label="Увеличить фото веера покрытий SGIB">
                <img src="assets/img/veer_0.webp" alt="Свой цвет по каталогу RAL K7" style="width:100%; height:100%; object-fit:cover; display:block;" loading="lazy">
              </button>
              <div style="padding:14px; display:flex; align-items:center; justify-content:space-between; gap:10px;">
                <div>
                  <div style="font-weight:700; font-size:14px;">216 оттенков</div>
                  <div style="font-size:12px; color:var(--ink-2);">Свой цвет RAL\u00A0K7 (+5 раб. дн.)</div>
                </div>
                <span class="swatch swatch--custom" style="cursor:default;"></span>
              </div>
            </div>
          </div>
          <div class="review-note">Уточнить у Марии 3 названия стандартных цветов: белый RAL 9003 или 9016; красный RAL 3020 или 3000; Турецкое золото или Голд металлик.</div>

          <div class="ral-explorer">
            <div class="ral-explorer__controls">
              <strong style="font-size:17px;">Интерактивная примерка 216 цветов RAL\u00A0Classic\u00A0K7 на Полке В3</strong>
              <p style="margin:0; font-size:13px; color:var(--ink-2); line-height:1.45;">
                По NCS не красим. Введите 4 цифры кода или выберите оттенок в веере ниже — Полка В3 сразу перекрасится в реальном времени.
              </p>
              <div class="ral-explorer__input-row">
                <input type="text" id="pokrytiyaRalInput" class="ral-explorer__input" value="7016" maxlength="16" placeholder="Например: 7016 или RAL 6016" aria-label="Поиск оттенка по коду RAL K7">
                <button type="button" id="pokrytiyaRalApplyBtn" class="btn btn--outline btn--sm">Применить</button>
              </div>
              <div class="ral-explorer__chips" role="group" aria-label="Популярные оттенки RAL K7">
                <button type="button" class="ral-explorer__chip" data-ral-sample="7016"><span class="ral-explorer__dot" style="background:#293133;"></span>7016 Антрацит</button>
                <button type="button" class="ral-explorer__chip" data-ral-sample="7044"><span class="ral-explorer__dot" style="background:#CAC4B0;"></span>7044 Серый шёлк</button>
                <button type="button" class="ral-explorer__chip" data-ral-sample="1015"><span class="ral-explorer__dot" style="background:#E6D690;"></span>1015 Слоновая кость</button>
                <button type="button" class="ral-explorer__chip" data-ral-sample="6005"><span class="ral-explorer__dot" style="background:#2F4538;"></span>6005 Зелёный мох</button>
                <button type="button" class="ral-explorer__chip" data-ral-sample="8017"><span class="ral-explorer__dot" style="background:#45322E;"></span>8017 Шоколад</button>
                <button type="button" class="ral-explorer__chip" data-ral-sample="5008"><span class="ral-explorer__dot" style="background:#26252D;"></span>5008 Серо-синий</button>
              </div>
              <div class="ral-fan-wrap">
                <button type="button" class="ral-fan-toggle ral-fan-toggle--light" id="pokrytiyaRalFanBtn" aria-expanded="false" aria-controls="pokrytiyaRalFanPanel">
                  <span>Открыть веер RAL\u00A0Classic\u00A0K7 (216 цветов)</span>
                  <span class="ral-fan-toggle__chev" aria-hidden="true">▾</span>
                </button>
                <div class="ral-fan-panel" id="pokrytiyaRalFanPanel"></div>
              </div>
              <div>
                <a href="#/polki-v-nishu?ral=7016" id="pokrytiyaRalCalcLink" class="btn btn--primary">Рассчитать Полку В3 в этом цвете ${ICONS.arrow}</a>
              </div>
            </div>
            <div class="ral-explorer__preview-col">
              <div class="ral-explorer__stage" id="pokrytiyaRalStage" title="Нажмите, чтобы увеличить Полку В3 во весь экран">
                <img id="pokrytiyaRalImg" src="assets/img/v3_ral7037.webp" alt="Полка В3 — примерка RAL 7016">
                <div class="calc-stage__shimmer" aria-hidden="true"></div>
                <button type="button" class="pdp-zoom-btn" id="pokrytiyaRalZoomBtn" aria-label="Увеличить превью Полки В3">⊕ Увеличить</button>
                <div class="pdp-stage__badge tabular" id="pokrytiyaRalBadge">RAL 7016 · Антрацитово-серый</div>
              </div>
              <div class="ral-explorer__preview" id="pokrytiyaRalPreview">
                <div class="ral-explorer__swatch" id="pokrytiyaRalSwatch" style="background:#293133;"></div>
                <div style="min-width:0;">
                  <div style="font-size:14px; font-weight:700;" id="pokrytiyaRalTitle">RAL 7016 · Антрацитово-серый</div>
                  <div style="font-size:12px; color:var(--ink-2); margin-top:4px; line-height:1.4;" id="pokrytiyaRalMeta">Заказной порошок RAL\u00A0K7: +5 раб. дн. к базовому сроку, доплата от 1\u00A0500\u00A0₽ на весь объём заказа.</div>
                </div>
              </div>
            </div>
          </div>

          <div style="margin-top:20px; padding:20px 24px; background:#ffffff; border:1px solid var(--ink); display:flex; justify-content:space-between; align-items:center; gap:20px; flex-wrap:wrap;">
            <div style="max-width:68ch;">
              <strong>Не уверены, как оттенок ляжет при освещении вашей ванной?</strong>
              <p style="margin:6px 0 0; font-size:13px; color:var(--ink-2); line-height:1.5;">
                Экран смартфона искажает металлик, перламутр и оттенки золота. Закажите наш физический веер покрытий SGIB — приложите живые металлические пластины прямо к вашей плитке и смесителям.
              </p>
            </div>
            <button type="button" class="btn btn--primary" id="buyVeerBtn">Заказать веер покрытий · 1\u00A0000\u00A0₽</button>
          </div>
        </div>
      </section>

      <!-- 5. MOUNTING & CARE RULES -->
      <section class="section" id="pokrytiya-care">
        <div class="wrap">
          <div class="sec-head" style="margin-bottom:20px;">
            <div>
              <h2 class="h2">Памятка по монтажу и уходу за металлом</h2>
              <p class="sec-head__sub">Простые правила, с которыми полки AISI 304 и порошковое покрытие сохраняют идеальный вид годами.</p>
            </div>
          </div>

          <div class="care-split">
            <div class="care-box care-box--ok">
              <div class="care-box__head">Правильно — безопасно для покрытия</div>
              <ul>
                <li><strong>Надевайте перчатки из комплекта</strong> при монтаже сатинированных и матовых полок, чтобы не оставлять монтажных следов.</li>
                <li><strong>Защищайте полку В3 при укладке плитки:</strong> заклейте рабочую плоскость малярной плёнкой до завершения затирки и отделочных работ.</li>
                <li><strong>Убирайте водный налёт мягкой микрофиброй</strong> с тёплой водой и нейтральным мыльным раствором (например, Fairy).</li>
                <li><strong>Вытирайте насухо</strong> в регионах с очень жёсткой водой — как любую премиальную сантехнику.</li>
              </ul>
            </div>
            <div class="care-box care-box--no">
              <div class="care-box__head">Запрещено — повреждает металл</div>
              <ul>
                <li><strong>Штукатурка, плиточный клей и краска:</strong> не удаляются с сатинированной стали без повреждения шлифовки — снимайте их немедленно до высыхания.</li>
                <li><strong>Хлор, кислоты и средства от налёта (Cillit и аналоги):</strong> вызывают химическую коррозию и пятна на нержавейке без возможности восстановления.</li>
                <li><strong>Абразивные губки, порошки и жёсткие щётки:</strong> царапают направленную риску ручного сатинирования и стирают матовую фактуру.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function viewDostavka() {
    return `
      <div class="wrap">
        <nav class="breadcrumbs" aria-label="Хлебные крошки"><a href="#/">Главная</a> <span>/</span> <span>Доставка, оплата и гарантия</span></nav>
      </div>
      <section class="section section--tight" style="border-top:1px solid var(--line);">
        <div class="wrap">
          <h1 class="h1" style="margin-bottom:28px;">Доставка, оплата, сроки и гарантия</h1>
          <div class="data-table-wrap" style="margin-bottom:36px;">
            <table class="data-table">
              <thead><tr><th>Направление / категория</th><th>Способ доставки</th><th>Условия</th></tr></thead>
              <tbody>
                <tr>
                  <td data-label="Категория"><strong>Россия — полки и аксессуары</strong></td>
                  <td data-label="Способ доставки">СДЭК (ПВЗ или курьер)</td>
                  <td data-label="Условия">Оплата доставки отдельно по тарифу ТК при получении или по ссылке</td>
                </tr>
                <tr>
                  <td data-label="Категория"><strong>Россия — крупногабаритная мебель</strong></td>
                  <td data-label="Способ доставки">ПЭК (забор с производства, жёсткая обрешётка)</td>
                  <td data-label="Условия">Для столиков, стеллажей, консолей, вешалок, зеркал, высоких обувниц и напольных рейлов</td>
                </tr>
                <tr>
                  <td data-label="Категория"><strong>Санкт-Петербург</strong></td>
                  <td data-label="Способ доставки">Яндекс Доставка</td>
                  <td data-label="Условия">По согласованию удобного времени после готовности заказа</td>
                </tr>
                <tr>
                  <td data-label="Категория"><strong>Самовывоз с производства</strong></td>
                  <td data-label="Способ доставки">${esc(DATA.brand.addressShort)}</td>
                  <td data-label="Условия">Бесплатно · ${esc(DATA.brand.workHoursPickup)} · <a href="${DATA.brand.yandexMapUrl}" target="_blank" rel="noopener noreferrer" style="font-weight:700; text-decoration:underline;">Яндекс Навигатор ↗</a></td>
                </tr>
              </tbody>
            </table>
          </div>

          <div style="margin-bottom:36px;">
            <h2 class="h2" style="margin-bottom:16px;">Сроки изготовления</h2>
            <div class="data-table-wrap">
              <table class="data-table">
                <thead><tr><th>Тип заказа / покрытия</th><th>Срок производства</th><th>Примечание</th></tr></thead>
                <tbody>
                  <tr>
                    <td data-label="Тип заказа"><strong>Позиции в наличии (Полка В4, Консоль)</strong></td>
                    <td data-label="Срок" class="tabular"><strong>2–6 раб. дн.</strong></td>
                    <td data-label="Примечание">Готовые позиции на складе в базовых цветах; под заказ — 14–17 раб. дн.</td>
                  </tr>
                  <tr>
                    <td data-label="Тип заказа"><strong>Порошковый муар (7 стандартных цветов)</strong></td>
                    <td data-label="Срок" class="tabular">14–17 раб. дн.</td>
                    <td data-label="Примечание">Полки В1–В4, держатели, столики, обувницы, рейлы и зеркала</td>
                  </tr>
                  <tr>
                    <td data-label="Тип заказа"><strong>Ручное сатинирование / крупногабаритная мебель</strong></td>
                    <td data-label="Срок" class="tabular">17–21 раб. день</td>
                    <td data-label="Примечание">Стеллаж 2, ручная шлифовка AISI 304 (17 раб. дн.), нитрид титана (21 раб. день)</td>
                  </tr>
                  <tr>
                    <td data-label="Тип заказа"><strong>Индивидуальный цвет по RAL\u00A0K7</strong></td>
                    <td data-label="Срок" class="tabular">+5 раб. дн.</td>
                    <td data-label="Примечание">Закупка порошка под заказ (от +1\u00A0500\u00A0₽ на весь объём заказа по счёту цеха)</td>
                  </tr>
                  <tr>
                    <td data-label="Тип заказа"><strong>Срочное изготовление (Полки В1, В2, В3)</strong></td>
                    <td data-label="Срок" class="tabular"><strong>7 раб. дн. (+30%)</strong></td>
                    <td data-label="Примечание">Для стандартных цветов порошкового окрашивания; свободный слот подтверждается до оплаты</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div class="split-2 split-2--stretch">
            <div class="info-card info-card--sheet">
              <h2 class="h3" style="margin-bottom:10px;">Порядок оплаты</h2>
              <p style="font-size:14px; color:var(--ink-2); margin:0 0 12px;">
                После оформления заказа менеджер проверяет параметры заказа, размеры (для индивидуальных изделий) и наличие выбранного цвета RAL\u00A0K7. Затем направляется ссылка на оплату (СБП / банковская карта) или безналичный счёт для юрлиц и дизайнеров на <strong>ИП Бельчевскую Марию Юрьевну</strong>.
              </p>
              <div style="display:flex; gap:14px; flex-wrap:wrap; font-size:13px; margin-top:auto; padding-top:8px;">
                <a href="#/public_oferta" style="font-weight:700; text-decoration:underline;">Публичная оферта</a>
                <a href="#/politika_konf" style="font-weight:700; text-decoration:underline;">Политика обработки ПДн</a>
                <a href="#/prioritysystem" style="font-weight:700; text-decoration:underline;">Система лояльности</a>
              </div>
            </div>
            <div class="info-card">
              <h2 class="h3" style="margin-bottom:10px;">Гарантия и условия возврата</h2>
              <p style="font-size:14px; color:var(--ink-2); margin:0 0 12px;">
                Гарантийный срок на изделия SGIB составляет <strong>12 месяцев</strong> с момента получения заказа.
              </p>
              <p style="font-size:14px; color:var(--ink-2); margin:0 0 12px;">
                <strong>Стандартные серийные изделия:</strong> покупатель вправе отказаться от товара надлежащего качества в течение <strong>7 дней</strong> после получения при сохранении товарного вида и потребительских свойств (ст. 26.1 п. 4 Закона РФ «О защите прав потребителей»).
              </p>
              <p style="font-size:14px; color:var(--ink-2); margin:0;">
                <strong>Индивидуальные заказы:</strong> изделия, изготовленные по индивидуальным размерам ниши, чертежам или в заказном цвете RAL\u00A0K7, относятся к индивидуально-определённым товарам и возврату надлежащего качества не подлежат (ст. 26.1 ЗоЗПП).
              </p>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function viewContact() {
    return `
      <div class="wrap">
        <nav class="breadcrumbs" aria-label="Хлебные крошки"><a href="#/">Главная</a> <span>/</span> <span>Контакты и реквизиты</span></nav>
      </div>
      <section class="section section--tight" style="border-top:1px solid var(--line);">
        <div class="wrap">
          <h1 class="h1" style="margin-bottom:28px;">Контакты производства SGIB</h1>

          <div class="split-2 split-2--stretch">
            <div class="contact-card contact-card--primary">
              <div class="contact-card__eyebrow">Связь и самовывоз</div>
              <div style="display:flex; flex-direction:column; gap:6px;">
                <a href="${DATA.brand.phoneHref}" style="font-size:24px; font-weight:700; line-height:1.2;" class="tabular">${esc(DATA.brand.phoneDisplay)}</a>
                <a href="mailto:${DATA.brand.email}" style="font-size:15px; text-decoration:underline; width:fit-content;">${esc(DATA.brand.email)}</a>
              </div>
              <div style="display:flex; gap:10px; flex-wrap:wrap;">
                <a href="${waLink('Здравствуйте! Подскажите по заказу SGIB.')}" target="_blank" rel="noopener noreferrer" class="btn btn--primary btn--sm">${ICONS.wa} Написать в WhatsApp</a>
                <a href="${DATA.brand.yandexMapUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--outline btn--sm">Яндекс Навигатор ${ICONS.ext}</a>
              </div>
              <div class="contact-card__divider">
                <div style="font-size:14.5px; font-weight:700; line-height:1.4;">${esc(DATA.brand.address)}</div>
                <div class="contact-hours tabular">
                  <div><strong>Офис (удалённый):</strong> ${esc(DATA.brand.workHoursOffice)}</div>
                  <div><strong>Производство (цех):</strong> ${esc(DATA.brand.workHoursShop)}</div>
                  <div><strong>Самовывоз:</strong> ${esc(DATA.brand.workHoursPickup)}</div>
                </div>
              </div>
              <div class="review-note">Согласовано с Марией: на сайте только рабочие контакты +7 950 004-46-51 и info@sgib.ru, новый адрес цеха и обновлённый график работы офиса, цеха и самовывоза.</div>
            </div>

            <div class="contact-card">
              <div class="contact-card__eyebrow">Юридические реквизиты продавца</div>
              <div class="spec-rows tabular" style="border-bottom:none; padding-bottom:0;">
                <div class="spec-row"><span>Продавец</span><span>${esc(DATA.brand.legalName)}</span></div>
                <div class="spec-row"><span>Регистрация</span><span>${esc(DATA.brand.legalCity)}</span></div>
                <div class="spec-row"><span>ИНН</span><span>${esc(DATA.brand.inn)}</span></div>
                <div class="spec-row"><span>ОГРНИП</span><span>${esc(DATA.brand.ogrnip)}</span></div>
                <div class="spec-row"><span>Банк</span><span>${esc(DATA.brand.bankName)}</span></div>
                <div class="spec-row"><span>Р/с</span><span>${esc(DATA.brand.bankAccount)}</span></div>
                <div class="spec-row"><span>БИК</span><span>${esc(DATA.brand.bankBik)}</span></div>
                <div class="spec-row"><span>К/с</span><span>${esc(DATA.brand.bankCorr)}</span></div>
              </div>
              <div class="contact-card__foot">
                <button type="button" class="btn btn--outline btn--sm" id="copyReqBtn">Скопировать реквизиты</button>
              </div>
            </div>
          </div>

          <div class="map-frame map-frame--wide">
            <div style="padding:16px 20px; display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap; background:#fff; border-bottom:1px solid var(--line);">
              <div>
                <div style="font-size:14px; font-weight:700;">Карта проезда — цех SGIB (промзона Пески)</div>
                <div style="font-size:12px; color:var(--ink-muted);">${esc(DATA.brand.addressMapNote)}</div>
              </div>
              <a href="${DATA.brand.yandexMapUrl}" target="_blank" rel="noopener noreferrer" class="link-arrow">Открыть в Яндекс Навигаторе ${ICONS.ext}</a>
            </div>
            <div class="map-frame__embed">
              <iframe
                src="${esc(DATA.brand.mapEmbedUrl)}"
                title="${esc(DATA.brand.mapTitle)}"
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
                allowfullscreen>
              </iframe>
            </div>
            <div style="padding:16px 20px; background:var(--bg-sheet); border-top:1px solid var(--line); font-size:13px; color:var(--ink-2); display:flex; align-items:center; justify-content:space-between; gap:14px; flex-wrap:wrap;">
              <span>Координаты для навигатора: <strong class="tabular">${esc(DATA.brand.coordsLabel)}</strong> · самовывоз строго с 09:00 до 16:00 по согласованию с менеджером.</span>
              <a href="${DATA.brand.phoneHref}" class="btn btn--sm btn--primary tabular">Позвонить перед выездом</a>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function viewOferta() {
    return `
      <div class="wrap">
        <nav class="breadcrumbs" aria-label="Хлебные крошки"><a href="#/">Главная</a> <span>/</span> <span>Публичная оферта</span></nav>
      </div>
      <section class="section section--tight" style="border-top:1px solid var(--line);">
        <div class="wrap">
          <h1 class="h1" style="margin-bottom:20px;">Публичная оферта</h1>
          <div class="review-note" style="margin-bottom:20px;">Структура оферты приведена к новому ИП Бельчевская М.Ю. и 12-месячной гарантии. После проверки юристом подставляется утверждённый текст.</div>
          <div class="prose">
            <p><strong>Продавец:</strong> ${esc(DATA.brand.legalName)} (${esc(DATA.brand.legalCity)}), ИНН ${esc(DATA.brand.inn)}, ОГРНИП ${esc(DATA.brand.ogrnip)}, р/с ${esc(DATA.brand.bankAccount)} в ${esc(DATA.brand.bankName)}, БИК ${esc(DATA.brand.bankBik)}, к/с ${esc(DATA.brand.bankCorr)}. Адрес производства: ${esc(DATA.brand.address)}. Контакты: ${esc(DATA.brand.phoneDisplay)}, ${esc(DATA.brand.email)}.</p>
            <h2>1. Предмет договора</h2>
            <p>Продавец обязуется изготовить и передать в собственность Покупателю металлические полки и мебель SGIB по согласованной спецификации, а Покупатель обязуется оплатить и принять товар на условиях настоящей оферты.</p>
            <p>${esc(DATA.brand.designServiceText)}</p>
            <h2>2. Порядок оформления и оплаты заказа</h2>
            <p>Оформление заявки на сайте не является списанием средств. После проверки размеров, конструктива и наличия выбранного порошка RAL\u00A0K7 менеджер направляет Покупателю подтверждённую спецификацию и ссылку на оплату (СБП / карта) или счёт на безналичный расчёт. Оплата означает акцепт настоящей оферты.</p>
            <h2>3. Сроки изготовления и доставка</h2>
            <p>Для позиций в наличии на складе (Полка В4, Консоль в базовых цветах) отгрузка составляет <strong>2–6 рабочих дней</strong>. Стандартный срок изготовления под заказ — <strong>14–21 рабочий день</strong> в зависимости от модели и покрытия (+5 рабочих дней при индивидуальном цвете RAL\u00A0K7). Для полок В1, В2 и В3 в стандартных цветах порошкового окрашивания доступно <strong>срочное изготовление за 7 рабочих дней (+30% к стоимости)</strong> при наличии свободного производственного слота. Доставка по России осуществляется транспортными компаниями СДЭК и ПЭК (в жёсткой обрешётке для крупногабаритной мебели), по Санкт-Петербургу — Яндекс Доставкой, либо самовывозом с производства.</p>
            <h2>4. Гарантия и возврат (ст. 19, 26.1 ЗоЗПП)</h2>
            <ul>
              <li>Гарантийный срок на все изделия SGIB составляет <strong>12 месяцев</strong> со дня передачи товара Покупателю.</li>
              <li>Серийные товары надлежащего качества можно вернуть в течение <strong>7 календарных дней</strong> после получения при сохранении товарного вида и потребительских свойств.</li>
              <li>Изделия, изготовленные по индивидуальным размерам ниши, чертежам или в заказном цвете RAL\u00A0K7, относятся к индивидуально-определённым товарам и возврату надлежащего качества не подлежат (ст. 26.1 п. 4 ЗоЗПП).</li>
            </ul>
          </div>
        </div>
      </section>
    `;
  }

  function viewPolitika() {
    return `
      <div class="wrap">
        <nav class="breadcrumbs" aria-label="Хлебные крошки"><a href="#/">Главная</a> <span>/</span> <span>Политика обработки персональных данных</span></nav>
      </div>
      <section class="section section--tight" style="border-top:1px solid var(--line);">
        <div class="wrap">
          <h1 class="h1" style="margin-bottom:20px;">Политика обработки персональных данных</h1>
          <div class="review-note" style="margin-bottom:20px;">Документ подготовлен в соответствии со ст. 18.1 152-ФЗ на реквизиты нового ИП Бельчевская М.Ю. (подлежит финальной сверке с юристом и уведомлению РКН).</div>
          <div class="prose">
            <p><strong>Оператор персональных данных:</strong> ${esc(DATA.brand.legalName)} (${esc(DATA.brand.legalCity)}, ИНН ${esc(DATA.brand.inn)}, ОГРНИП ${esc(DATA.brand.ogrnip)}). Обращения по вопросам ПДн: <a href="mailto:${DATA.brand.email}" style="text-decoration:underline;">${esc(DATA.brand.email)}</a>.</p>
            <h2>1. Состав обрабатываемых данных</h2>
            <p>Имя, номер телефона, адрес электронной почты, имя пользователя в мессенджере, город и адрес доставки, ссылка на портфолио (для программы дизайнеров), а также технические данные посещения сайта.</p>
            <h2>2. Цели обработки</h2>
            <ul>
              <li>Расчёт стоимости, согласование чертежей и исполнение договоров изготовления и доставки изделий SGIB.</li>
              <li>Обратная связь по заявкам и регистрация в партнёрской программе для дизайнеров и комплектаторов.</li>
            </ul>
            <h2>3. Хранение и отзыв согласия</h2>
            <p>Обработка осуществляется с согласия субъекта персональных данных, выражаемого простановкой отдельной отметки в форме на сайте. Субъект вправе в любой момент отозвать согласие, направив уведомление на <a href="mailto:${DATA.brand.email}" style="text-decoration:underline;">${esc(DATA.brand.email)}</a>.</p>
          </div>
        </div>
      </section>
    `;
  }

  function viewPrioritySystem() {
    return `
      <div class="wrap">
        <nav class="breadcrumbs" aria-label="Хлебные крошки"><a href="#/">Главная</a> <span>/</span> <span>Система лояльности SGIB</span></nav>
      </div>
      <section class="section section--tight" style="border-top:1px solid var(--line);">
        <div class="wrap">
          <h1 class="h1" style="margin-bottom:18px;">Система лояльности SGIB</h1>
          <p class="lead" style="margin-bottom:28px;">
            Приятные бонусы и специальные условия для постоянных клиентов, студий и покупателей, которые делятся фотографиями готовых интерьеров с нашими изделиями.
          </p>
          <div class="split-2">
            <div style="border:1px solid var(--line); padding:24px; background:#fff;">
              <h2 class="h3" style="margin-bottom:10px;">Бонус за живые фото в интерьере</h2>
              <p style="font-size:14px; color:var(--ink-2); margin:0 0 12px;">
                Поделитесь фотографиями установленных полок или мебели SGIB в вашем интерьере — пришлите снимки менеджеру в <a href="${waLink('Здравствуйте! Хочу отправить фото установленных изделий SGIB в интерьере.')}" target="_blank" rel="noopener noreferrer" style="text-decoration:underline; font-weight:700;">WhatsApp</a> или на <a href="mailto:${DATA.brand.email}" style="text-decoration:underline; font-weight:700;">${esc(DATA.brand.email)}</a>, либо оставьте отзыв в Яндекс Картах — мы закрепим за вами привилегию на следующий заказ.
              </p>
              <div class="review-note">Упоминания сторонних соцсетей убраны из основного блока; акцент на отзывах в Яндекс Картах и отправке фото менеджеру. Точный размер скидки уточнить у Марии.</div>
            </div>
            <div style="border:1px solid var(--ink); padding:24px; background:var(--bg-sheet);">
              <h2 class="h3" style="margin-bottom:10px;">Программа для дизайнеров и комплектаторов</h2>
              <p style="font-size:14px; color:var(--ink-2); margin:0 0 16px;">
                Для профессиональных дизайнеров и архитектурных бюро действует отдельная программа: базовый бонус 10% (на комплексные проекты — до 15%), готовые 3D-модели и комплекты образцов покрытий.
              </p>
              <a href="#/designers" class="btn btn--primary btn--sm">Условия для дизайнеров ${ICONS.arrow}</a>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function viewNotFound(reason) {
    return `
      <section class="section">
        <div class="wrap" style="max-width:680px; padding-top:24px; padding-bottom:24px;">
          <h1 class="h2" style="margin-bottom:12px;">404 — ${esc(reason || 'Страница не найдена')}</h1>
          <p class="lead" style="margin:0 0 24px;">Проверьте адрес или перейдите в каталог изделий SGIB или калькулятор Полки В3.</p>
          <div style="display:flex; gap:12px; flex-wrap:wrap;">
            <a href="#/catalog" class="btn btn--primary">Открыть каталог ${ICONS.arrow}</a>
            <a href="#/polki-v-nishu" class="btn btn--outline">Калькулятор Полки В3</a>
            <a href="#/" class="btn btn--outline">На главную</a>
          </div>
        </div>
      </section>
    `;
  }

  // ==================== ROUTING & SHELL ====================

  function renderHeaderFooter() {
    document.getElementById('siteHeader').innerHTML = `
      <div class="wrap header-inner">
        <a href="#/" class="brand-link" aria-label="SGIB — на главную">
          ${SG_LOGO_SVG}
          <span class="brand-word">SGIB<br>Metal Furniture</span>
        </a>

        <nav class="nav-desktop" aria-label="Основная навигация">
          <div class="nav-dropdown" id="catalogDropdown">
            <a href="#/catalog" class="nav-link" data-nav="catalog" aria-haspopup="true" aria-expanded="false">Каталог</a>
            <div class="nav-dropdown__menu" role="menu">
              ${DATA.categories.map(c => {
                const st = getCategoryStats(c.id);
                return `
                  <a href="${c.route}" class="nav-dropdown__item" role="menuitem">
                    <span>${esc(c.title)}</span>
                    <span class="nav-dropdown__count tabular">${st.count}</span>
                  </a>
                `;
              }).join('')}
            </div>
          </div>
          <a href="#/polki-v-nishu" class="nav-link nav-link--flagship" data-nav="polki-v-nishu">
            <span class="nav-dot"></span>Полки в нишу В3
          </a>
          <a href="#/pokrytiya" class="nav-link" data-nav="pokrytiya">Покрытия</a>
          <a href="#/designers" class="nav-link" data-nav="designers">Дизайнерам</a>
          <a href="#/dostavka" class="nav-link" data-nav="dostavka">Доставка</a>
          <a href="#/contact" class="nav-link" data-nav="contact">Контакты</a>
        </nav>

        <div class="header-actions">
          <a href="${DATA.brand.phoneHref}" class="header-phone tabular">${esc(DATA.brand.phoneDisplay)}</a>
          <a href="${waLink('Здравствуйте! Вопрос по изделиям SGIB.')}" target="_blank" rel="noopener noreferrer" class="icon-btn" aria-label="Написать в WhatsApp SGIB">${ICONS.wa}</a>
          <button type="button" class="cart-trigger" id="openCartBtn" aria-label="Открыть корзину" aria-expanded="false" aria-controls="cartDrawer">
            ${ICONS.cart}
            <span>Корзина</span>
            <span class="cart-badge tabular" data-cart-count>0</span>
          </button>
          <button type="button" class="burger-btn" id="burgerBtn" aria-label="Открыть меню" aria-expanded="false" aria-controls="mobileNav">${ICONS.menu}</button>
        </div>
      </div>
    `;

    document.getElementById('mobileNav').innerHTML = `
      <div class="mobile-nav__head">
        <a href="#/" class="brand-link" data-close-mob aria-label="SGIB — на главную">${SG_LOGO_SVG}</a>
        <button type="button" class="mobile-nav__close" id="closeMobileNavBtn" aria-label="Закрыть меню">${ICONS.close}</button>
      </div>
      <div class="mobile-nav__group">
        <a href="#/polki-v-nishu" class="mobile-nav__link" data-close-mob><span>Полки в нишу В3 (Калькулятор)</span>${ICONS.arrow}</a>
        <a href="#/catalog" class="mobile-nav__link" data-close-mob><span>Весь каталог (${DATA.products.length})</span>${ICONS.arrow}</a>
        ${DATA.categories.map(c => `<a href="${c.route}" class="mobile-nav__sub" data-close-mob>${esc(c.title)}</a>`).join('')}
        <a href="#/pokrytiya" class="mobile-nav__link" data-close-mob><span>Покрытия и RAL</span>${ICONS.arrow}</a>
        <a href="#/designers" class="mobile-nav__link" data-close-mob><span>Дизайнерам (10–15%)</span>${ICONS.arrow}</a>
        <a href="#/dostavka" class="mobile-nav__link" data-close-mob><span>Доставка и оплата</span>${ICONS.arrow}</a>
        <a href="#/contact" class="mobile-nav__link" data-close-mob><span>Контакты</span>${ICONS.arrow}</a>
      </div>
      <div style="display:flex; flex-direction:column; gap:10px; margin-top:8px;">
        <a href="${DATA.brand.phoneHref}" class="btn btn--primary btn--block tabular">${esc(DATA.brand.phoneDisplay)}</a>
        <a href="${waLink('Здравствуйте! Подскажите по заказу SGIB.')}" target="_blank" rel="noopener noreferrer" class="btn btn--outline btn--block">${ICONS.wa} Написать в WhatsApp</a>
      </div>
    `;

    document.getElementById('siteFooter').innerHTML = `
      <div class="wrap">
        <div class="footer-grid">
          <div>
            <a href="#/" style="display:inline-block; color:#fff; margin-bottom:14px;" aria-label="SGIB — на главную">${SG_LOGO_SVG}</a>
            <p style="font-size:13px; color:var(--ink-on-dark-2); max-width:34ch; margin:0;">
              Собственное производство архитектурной мебели и полок из листового металла в Ленинградской области. Доставка по всей России.
            </p>
          </div>
          <div>
            <div class="footer-col__title">Каталог</div>
            <div class="footer-links">
              <a href="#/polki-v-nishu">Полки в нишу под плитку В3</a>
              ${DATA.categories.map(c => `<a href="${c.route}">${esc(c.title)}</a>`).join('')}
            </div>
          </div>
          <div>
            <div class="footer-col__title">Покупателям и B2B</div>
            <div class="footer-links">
              <a href="#/designers">Дизайнерам и архитекторам</a>
              <a href="#/pokrytiya">Покрытия RAL и уход</a>
              <a href="#/dostavka">Доставка, оплата и гарантия</a>
              <a href="#/prioritysystem">Система лояльности</a>
              <a href="#/contact">Контакты и самовывоз</a>
            </div>
          </div>
          <div>
            <div class="footer-col__title">Связь</div>
            <div class="footer-links">
              <a href="${DATA.brand.phoneHref}" class="tabular"><strong>${esc(DATA.brand.phoneDisplay)}</strong></a>
              <a href="mailto:${DATA.brand.email}">${esc(DATA.brand.email)}</a>
              <a href="${waLink('Здравствуйте! Вопрос по заказу SGIB.')}" target="_blank" rel="noopener noreferrer">WhatsApp (менеджер)</a>
              <a href="${DATA.brand.telegramUrl}" target="_blank" rel="noopener noreferrer">Канал Telegram (@sgibru)</a>
              <a href="${DATA.brand.vkUrl}" target="_blank" rel="noopener noreferrer">ВКонтакте (@sgibru)</a>
            </div>
          </div>
        </div>
        <div class="footer-bottom">
          <div>
            <strong>${esc(DATA.brand.legalName)}</strong> (${esc(DATA.brand.legalCity)}) · ИНН ${esc(DATA.brand.inn)} · ОГРНИП ${esc(DATA.brand.ogrnip)}<br>
            Производство: ${esc(DATA.brand.addressShort)} · Офис: ${esc(DATA.brand.workHoursOffice)} · Самовывоз: Пн–Пт 09:00–16:00
          </div>
          <div>
            <a href="#/public_oferta" style="text-decoration:underline; margin-right:16px;">Публичная оферта</a>
            <a href="#/politika_konf" style="text-decoration:underline; margin-right:16px;">Политика ПДн</a>
            <span>© SGIB, 2026</span>
          </div>
        </div>
      </div>
    `;

    document.getElementById('openCartBtn').addEventListener('click', openCart);
    document.getElementById('burgerBtn').addEventListener('click', () => {
      if (state.mobileNavOpen) closeMobileNav();
      else openMobileNav();
    });
    document.getElementById('closeMobileNavBtn').addEventListener('click', closeMobileNav);
    document.querySelectorAll('[data-close-mob]').forEach(a => a.addEventListener('click', closeMobileNav));

    // Dropdown hover, keyboard focus & item-click cleanup (never drops focus to BODY)
    const dd = document.getElementById('catalogDropdown');
    if (dd) {
      const trigger = dd.querySelector('[data-nav="catalog"]');
      let suppressFocusOpen = false;
      const closeDd = (returnFocusToTrigger) => {
        dd.classList.remove('is-open');
        dd.classList.add('is-closed');
        if (trigger) trigger.setAttribute('aria-expanded', 'false');
        if (returnFocusToTrigger && trigger) {
          suppressFocusOpen = true;
          try { trigger.focus({ preventScroll: true }); } catch (_) {}
          setTimeout(() => { suppressFocusOpen = false; }, 0);
        }
      };
      dd._closeDd = closeDd;
      dd.addEventListener('mouseenter', () => {
        dd.classList.remove('is-closed');
        if (trigger) trigger.setAttribute('aria-expanded', 'true');
      });
      dd.addEventListener('mouseleave', () => {
        dd.classList.remove('is-open');
        if (!dd.matches(':focus-within')) {
          dd.classList.remove('is-closed');
          if (trigger) trigger.setAttribute('aria-expanded', 'false');
        } else if (dd.classList.contains('is-closed')) {
          if (trigger) trigger.setAttribute('aria-expanded', 'false');
        }
      });
      dd.addEventListener('focusin', () => {
        if (suppressFocusOpen) return;
        dd.classList.remove('is-closed');
        if (trigger) trigger.setAttribute('aria-expanded', 'true');
      });
      dd.addEventListener('focusout', e => {
        if (!dd.contains(e.relatedTarget)) {
          dd.classList.remove('is-open');
          if (!dd.matches(':hover')) {
            dd.classList.remove('is-closed');
            if (trigger) trigger.setAttribute('aria-expanded', 'false');
          } else if (dd.classList.contains('is-closed')) {
            if (trigger) trigger.setAttribute('aria-expanded', 'false');
          }
        }
      });
      const ddItems = Array.from(dd.querySelectorAll('.nav-dropdown__item'));
      dd.addEventListener('keydown', e => {
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
          if (!ddItems.length) return;
          e.preventDefault();
          dd.classList.remove('is-closed');
          dd.classList.add('is-open');
          if (trigger) trigger.setAttribute('aria-expanded', 'true');
          const curIdx = ddItems.indexOf(document.activeElement);
          let nextIdx;
          if (curIdx === -1) {
            nextIdx = e.key === 'ArrowDown' ? 0 : ddItems.length - 1;
          } else {
            nextIdx = (curIdx + (e.key === 'ArrowDown' ? 1 : -1) + ddItems.length) % ddItems.length;
          }
          ddItems[nextIdx].focus();
        }
      });
      dd.querySelectorAll('.nav-dropdown__item, [data-nav="catalog"]').forEach(link => {
        link.addEventListener('click', () => {
          const sameRoute = link.getAttribute('href') === (window.location.hash || '#/');
          closeDd(sameRoute);
        });
      });
    }

    // Review mode toggle in prototype strip
    const revToggle = document.getElementById('reviewModeToggle');
    if (revToggle) {
      revToggle.checked = Boolean(state.reviewMode);
      document.body.classList.toggle('review-mode', Boolean(state.reviewMode));
      revToggle.addEventListener('change', () => {
        state.reviewMode = revToggle.checked;
        document.body.classList.toggle('review-mode', state.reviewMode);
        saveStorage('sgib_review_mode', state.reviewMode);
      });
    }

    updateCartBadge();
  }

  function bindGlobalPageEvents() {
    bindCardSwatches(document);

    // Homepage V3 7-color interactive preview switcher
    document.querySelectorAll('[data-home-v3-ral]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.homeV3Ral = btn.dataset.homeV3Ral;
        const v3 = DATA.products.find(p => p.id === 'v3');
        const r = DATA.ralColors.find(x => x.id === state.homeV3Ral);
        const img = document.getElementById('homeV3Img');
        const badge = document.getElementById('homeV3Badge');
        const note = document.getElementById('homeV3MetallicNote');
        if (img && v3.colorImages[state.homeV3Ral]) {
          swapImgSmooth(img, v3.colorImages[state.homeV3Ral], `Полка В3 в цвете ${r.name}`);
        }
        if (badge) badge.textContent = `${r.code} · ${r.name}`;
        if (note) note.style.display = r.isMetallic ? '' : 'none';
        document.querySelectorAll('[data-home-v3-ral]').forEach(b => {
          const on = b === btn;
          b.classList.toggle('is-active', on);
          b.setAttribute('aria-pressed', String(on));
        });
      });
    });

    // Global smooth in-page scroll anchors (Pokrytiya, Polki-v-nishu, Designers)
    document.querySelectorAll('[data-scroll-to]').forEach(btn => {
      btn.addEventListener('click', () => {
        const el = document.getElementById(btn.dataset.scrollTo);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    // Clickable 4-construct .schema-card illustrations on /polki-v-nishu -> fullscreen Lightbox with zoom
    const schemaBtns = document.querySelectorAll('[data-schema-idx]');
    if (schemaBtns.length) {
      const schemaSlides = V3_SCHEMA_CARDS.map(sc => ({ src: sc.src, caption: sc.lightboxCap }));
      schemaBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          openLightbox(schemaSlides, Number(btn.dataset.schemaIdx) || 0);
        });
      });
    }

    // Homepage category filter — updates ONLY #homeProdGrid WITHOUT calling route() (zero scroll jump!)
    document.querySelectorAll('[data-home-filter]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.homeFilter = btn.dataset.homeFilter;
        document.querySelectorAll('[data-home-filter]').forEach(b => {
          const on = b === btn;
          b.classList.toggle('is-active', on);
          b.setAttribute('aria-selected', String(on));
        });
        const grid = document.getElementById('homeProdGrid');
        if (grid) {
          const filtered = getHomeProducts(state.homeFilter);
          grid.innerHTML = filtered.map(p => renderProductCard(p)).join('');
          bindCardSwatches(grid);
        }
      });
    });

    // Catalog search, quick filter chips & sort (updates ONLY #catalogProdGrid!)
    const catToolbar = document.getElementById('catalogToolbar');
    if (catToolbar) {
      const activeCat = catToolbar.dataset.catId || 'all';
      const baseItems = activeCat === 'all' ? DATA.products : DATA.products.filter(p => p.category === activeCat);
      const searchEl = document.getElementById('catalogSearch');
      const clrBtn = document.getElementById('catalogSearchClear');
      const sortEl = document.getElementById('catalogSort');
      const gridEl = document.getElementById('catalogProdGrid');
      const countEl = document.getElementById('catalogCount');

      const syncClearBtn = () => {
        if (clrBtn && searchEl) {
          clrBtn.hidden = !searchEl.value;
        }
      };

      const resetAllFilters = () => {
        state.catalogControls = { query: '', stainless: false, inStock: false, has3d: false, sort: 'default' };
        if (searchEl) searchEl.value = '';
        if (sortEl) sortEl.value = 'default';
        catToolbar.querySelectorAll('[data-cat-chip]').forEach(c => {
          c.classList.remove('is-active');
          c.setAttribute('aria-pressed', 'false');
        });
        syncClearBtn();
        updateCatalogGrid();
      };

      const updateCatalogGrid = () => {
        const items = filterAndSortCatalog(baseItems);
        const cardOpts = { stainlessOnly: state.catalogControls.stainless };
        if (countEl) countEl.textContent = `Показано: ${items.length} из ${baseItems.length}`;
        if (gridEl) {
          gridEl.innerHTML = items.length ? items.map(p => renderProductCard(p, cardOpts)).join('') : `
            <div style="grid-column:1/-1; padding:42px 24px; border:1px solid var(--line); background:var(--bg-sheet); text-align:center;">
              <div style="font-size:17px; font-weight:700; margin-bottom:8px;">По выбранным параметрам ничего не найдено</div>
              <p style="font-size:14px; color:var(--ink-2); margin:0 0 18px;">Попробуйте снять один из фильтров или очистить строку поиска.</p>
              <button type="button" class="btn btn--primary" id="catalogResetFilters">Сбросить фильтры</button>
            </div>
          `;
          bindCardSwatches(gridEl);
          const resetBtn = gridEl.querySelector('#catalogResetFilters');
          if (resetBtn) resetBtn.addEventListener('click', resetAllFilters);
        }
      };

      if (searchEl) {
        searchEl.addEventListener('input', () => {
          state.catalogControls.query = searchEl.value;
          syncClearBtn();
          updateCatalogGrid();
        });
      }
      if (clrBtn && searchEl) {
        clrBtn.addEventListener('click', () => {
          state.catalogControls.query = '';
          searchEl.value = '';
          syncClearBtn();
          searchEl.focus();
          updateCatalogGrid();
        });
      }
      syncClearBtn();
      catToolbar.querySelectorAll('[data-cat-chip]').forEach(chip => {
        chip.addEventListener('click', () => {
          const key = chip.dataset.catChip;
          state.catalogControls[key] = !state.catalogControls[key];
          const on = state.catalogControls[key];
          chip.classList.toggle('is-active', on);
          chip.setAttribute('aria-pressed', String(on));
          updateCatalogGrid();
        });
      });
      if (sortEl) {
        sortEl.addEventListener('change', () => {
          state.catalogControls.sort = sortEl.value;
          updateCatalogGrid();
        });
      }
      const initReset = document.getElementById('catalogResetFilters');
      if (initReset) initReset.addEventListener('click', resetAllFilters);
    }

    // Interactive 4x4 Finishes Compare Lab + Macro Zoom + RAL Explorer on /pokrytiya
    const smSlider = document.getElementById('satinMatteSlider');
    if (smSlider) {
      const topLayer = document.getElementById('compareTopLayer');
      const divider = document.getElementById('compareDivider');
      const stageEl = document.getElementById('compareStage');
      const leftImg = document.getElementById('compareLeftImg');
      const rightImg = document.getElementById('compareRightImg');
      const leftLabel = document.getElementById('compareLeftLabel');
      const rightLabel = document.getElementById('compareRightLabel');
      const leftSel = document.getElementById('compareLeftSelect');
      const rightSel = document.getElementById('compareRightSelect');
      const diffGrid = document.getElementById('compareDiffGrid');
      const zoomBtn = document.getElementById('compareZoomBtn');
      const lbBtn = document.getElementById('compareLightboxBtn');
      const presetBtns = Array.from(document.querySelectorAll('[data-compare-preset]'));

      const findFinish = id => POKRYTIYA_LAB.find(x => x.id === id) || POKRYTIYA_LAB[0];

      const syncSlider = () => {
        const v = Number(smSlider.value);
        if (topLayer) topLayer.style.clipPath = `inset(0 ${100 - v}% 0 0)`;
        if (divider) divider.style.left = `${v}%`;
      };

      const renderDiffCol = (f, sideLabel) => `
        <div class="compare-diff-col">
          <div class="compare-diff-col__head">
            <span class="compare-diff-col__title">${esc(f.title)}</span>
            <span class="compare-diff-col__tag">${esc(sideLabel)} · ${esc(f.priceTag)}</span>
          </div>
          <ul class="compare-diff-list">
            <li><span>Вид и свет</span><strong>${esc(f.look)}</strong></li>
            <li><span>На ощупь</span><strong>${esc(f.feel)}</strong></li>
            <li><span>Следы и вода</span><strong>${esc(f.care)}</strong></li>
            <li><span>Сборка</span><strong>${esc(f.build)}</strong></li>
            <li><span>Срок и цена</span><strong>${esc(f.lead)}</strong></li>
          </ul>
        </div>
      `;

      const scaleHintEl = document.getElementById('compareScaleHint');
      let prevLeftVal = leftSel ? leftSel.value : 'satin';
      let prevRightVal = rightSel ? rightSel.value : 'matte';

      const syncPair = () => {
        const lf = findFinish(leftSel ? leftSel.value : 'satin');
        const rf = findFinish(rightSel ? rightSel.value : 'matte');
        prevLeftVal = lf.id;
        prevRightVal = rf.id;
        if (leftImg) { leftImg.src = lf.img; leftImg.alt = lf.caption; }
        if (rightImg) { rightImg.src = rf.img; rightImg.alt = rf.caption; }
        if (leftLabel) leftLabel.innerHTML = `<strong>${esc(lf.shortTitle)}</strong><span>${esc(lf.shortNote)}</span>`;
        if (rightLabel) rightLabel.innerHTML = `<strong>${esc(rf.shortTitle)}</strong><span>${esc(rf.shortNote)}</span>`;
        if (diffGrid) diffGrid.innerHTML = renderDiffCol(lf, 'Слева') + renderDiffCol(rf, 'Справа');
        const pairKey = `${lf.id}:${rf.id}`;
        presetBtns.forEach(b => b.classList.toggle('is-active', b.dataset.comparePreset === pairKey));
      };

      smSlider.addEventListener('input', syncSlider);
      if (leftSel) leftSel.addEventListener('change', () => {
        if (rightSel && leftSel.value === rightSel.value) {
          rightSel.value = prevLeftVal;
        }
        syncPair();
      });
      if (rightSel) rightSel.addEventListener('change', () => {
        if (leftSel && rightSel.value === leftSel.value) {
          leftSel.value = prevRightVal;
        }
        syncPair();
      });

      presetBtns.forEach(b => {
        b.addEventListener('click', () => {
          const [lId, rId] = (b.dataset.comparePreset || 'satin:matte').split(':');
          if (leftSel) leftSel.value = lId;
          if (rightSel) rightSel.value = rId;
          smSlider.value = '50';
          syncSlider();
          syncPair();
        });
      });

      if (zoomBtn && stageEl) {
        zoomBtn.addEventListener('click', () => {
          const on = stageEl.classList.toggle('is-zoomed');
          zoomBtn.classList.toggle('is-active', on);
          zoomBtn.setAttribute('aria-pressed', String(on));
          zoomBtn.textContent = on ? 'Общий план 1×' : 'Лупа 2,2×';
          if (scaleHintEl) {
            scaleHintEl.textContent = on ? 'Full HD макро · масштаб 2,2× (увеличение сгиба)' : 'Full HD макро · масштаб 1:1';
          }
        });
      }

      if (lbBtn) {
        lbBtn.addEventListener('click', () => {
          const lf = findFinish(leftSel ? leftSel.value : 'satin');
          const rf = findFinish(rightSel ? rightSel.value : 'matte');
          const slides = [
            { src: lf.img, caption: `Слева: ${lf.caption}` },
            { src: rf.img, caption: `Справа: ${rf.caption}` }
          ];
          openLightbox(slides, 0);
        });
      }

      // Lightbox on the 4 finish showcase cards
      const labSlides = POKRYTIYA_LAB.map(f => ({ src: f.img, caption: f.caption }));
      document.querySelectorAll('[data-pokr-zoom]').forEach(btn => {
        btn.addEventListener('click', () => {
          openLightbox(labSlides, Number(btn.dataset.pokrZoom) || 0);
        });
      });

      // Lightbox on single photos (wall panel, workshop proofs, RAL swatches)
      document.querySelectorAll('[data-pokr-zoom-src]').forEach(el => {
        el.addEventListener('click', () => {
          openLightbox([{ src: el.dataset.pokrZoomSrc, caption: el.dataset.pokrZoomCap || '' }], 0);
        });
      });

      // Interactive Live V3 Recolor RAL K7 Explorer + 216-Color Fan on /pokrytiya
      const ralInp = document.getElementById('pokrytiyaRalInput');
      const ralApplyBtn = document.getElementById('pokrytiyaRalApplyBtn');
      const ralSw = document.getElementById('pokrytiyaRalSwatch');
      const ralTit = document.getElementById('pokrytiyaRalTitle');
      const ralMeta = document.getElementById('pokrytiyaRalMeta');
      const ralCalcLink = document.getElementById('pokrytiyaRalCalcLink');
      const ralStageEl = document.getElementById('pokrytiyaRalStage');
      const ralImgEl = document.getElementById('pokrytiyaRalImg');
      const ralBadgeEl = document.getElementById('pokrytiyaRalBadge');
      const ralZoomBtn = document.getElementById('pokrytiyaRalZoomBtn');
      const ralFanBtn = document.getElementById('pokrytiyaRalFanBtn');
      const ralFanPanel = document.getElementById('pokrytiyaRalFanPanel');

      const v3Prod = DATA.products.find(p => p.id === 'v3');
      const defaultExplorerSrc = 'assets/img/v3_ral7037.webp';
      let ralExpReqId = 0;
      let currentExplorerSrc = defaultExplorerSrc;
      let currentExplorerCap = 'Полка В3 · RAL 7016 · Антрацитово-серый';
      let pokrFanApi = null;

      const openExplorerLightbox = () => {
        if (!currentExplorerSrc) return;
        openLightbox([{ src: currentExplorerSrc, caption: currentExplorerCap }], 0);
      };
      if (ralStageEl) ralStageEl.addEventListener('click', openExplorerLightbox);
      if (ralZoomBtn) ralZoomBtn.addEventListener('click', e => { e.stopPropagation(); openExplorerLightbox(); });

      const syncRalExplorer = (syncFanGroup) => {
        if (!ralInp || !ralSw || !ralTit || !ralMeta) return;
        const val = ralInp.value.trim();
        const m = lookupRalK7(val);
        if (m) {
          ralSw.style.background = m.hex;
          const freeHit = findFreeBaseRal(m.digits);
          const baseMatch = freeHit ? DATA.ralColors.find(r => r.id === freeHit.ralId) : null;
          const isFile = Boolean(window.SGIB_RECOLOR && window.SGIB_RECOLOR.isFileProtocol());
          ralTit.textContent = baseMatch
            ? `${m.code} · ${m.name} (базовый цвет SGIB: «${baseMatch.name}»)`
            : `${m.code} · ${m.name}`;
          if (ralBadgeEl) ralBadgeEl.textContent = `${m.code} · ${m.name}`;
          currentExplorerCap = `Полка В3 · ${m.code} · ${m.name}`;
          if (ralCalcLink) {
            ralCalcLink.setAttribute('href', `#/polki-v-nishu?ral=${m.digits}`);
          }

          if (baseMatch && v3Prod && v3Prod.colorImages && v3Prod.colorImages[baseMatch.id]) {
            ralExpReqId++;
            const stdSrc = v3Prod.colorImages[baseMatch.id];
            currentExplorerSrc = stdSrc;
            if (ralStageEl) ralStageEl.classList.remove('is-recoloring');
            if (ralImgEl) {
              ralImgEl.src = stdSrc;
              ralImgEl.alt = currentExplorerCap;
            }
            ralMeta.textContent = 'Входит в 7 стандартных цветов SGIB — без доплаты +1\u00A0500\u00A0₽ и без +5\u00A0дней (срок 14 раб. дн.).';
          } else {
            ralMeta.textContent = isFile
              ? 'Заказной порошок RAL\u00A0K7 (+5 раб. дн., от 1\u00A0500\u00A0₽). Живой предпросмотр фото работает по HTTP/HTTPS.'
              : 'Заказной порошок RAL\u00A0K7: +5 раб. дн. к базовому сроку, доплата от 1\u00A0500\u00A0₽ на весь объём заказа.';
            if (window.SGIB_RECOLOR && !isFile) {
              const cached = window.SGIB_RECOLOR.getCached('v3', m.hex, false);
              if (cached) {
                ralExpReqId++;
                currentExplorerSrc = cached;
                if (ralStageEl) ralStageEl.classList.remove('is-recoloring');
                if (ralImgEl) {
                  ralImgEl.src = cached;
                  ralImgEl.alt = currentExplorerCap;
                }
              } else {
                const reqId = ++ralExpReqId;
                if (ralStageEl) ralStageEl.classList.add('is-recoloring');
                window.SGIB_RECOLOR.render('v3', m.hex, { thumb: false }).then(url => {
                  if (reqId !== ralExpReqId) return;
                  if (ralStageEl && ralStageEl.isConnected) ralStageEl.classList.remove('is-recoloring');
                  if (!url) {
                    currentExplorerSrc = defaultExplorerSrc;
                    currentExplorerCap = `Полка В3 · ${m.code} · ${m.name} (образец)`;
                    if (ralImgEl && ralImgEl.isConnected) {
                      ralImgEl.src = defaultExplorerSrc;
                      ralImgEl.alt = currentExplorerCap;
                    }
                    if (ralBadgeEl && ralBadgeEl.isConnected) ralBadgeEl.textContent = `${m.code} · ${m.name} (образец)`;
                    ralMeta.textContent = 'Заказной порошок RAL\u00A0K7 (+5 раб. дн., от 1\u00A0500\u00A0₽). Показан цветовой образец.';
                    return;
                  }
                  currentExplorerSrc = url;
                  if (ralImgEl && ralImgEl.isConnected) {
                    ralImgEl.src = url;
                    ralImgEl.alt = currentExplorerCap;
                  }
                });
              }
            } else {
              ralExpReqId++;
              currentExplorerSrc = defaultExplorerSrc;
              currentExplorerCap = `Полка В3 · ${m.code} · ${m.name} (живой предпросмотр фото работает по HTTP/HTTPS)`;
              if (ralStageEl) ralStageEl.classList.remove('is-recoloring');
              if (ralImgEl) {
                ralImgEl.src = defaultExplorerSrc;
                ralImgEl.alt = currentExplorerCap;
              }
              if (ralBadgeEl) ralBadgeEl.textContent = `${m.code} · ${m.name} (фото по HTTP/HTTPS)`;
            }
          }
        } else {
          ralExpReqId++;
          currentExplorerSrc = defaultExplorerSrc;
          currentExplorerCap = 'Полка В3 · выберите код RAL Classic K7';
          if (ralStageEl) ralStageEl.classList.remove('is-recoloring');
          if (ralImgEl) {
            ralImgEl.src = defaultExplorerSrc;
            ralImgEl.alt = 'Полка В3 — образец для примерки RAL K7';
          }
          ralSw.style.background = 'conic-gradient(from 0deg, #c7372c, #d9a032, #387a52, #2b5a8a, #7b4b8a, #c7372c)';
          const hasDigits = extractRalCodes(val).length > 0;
          ralTit.textContent = hasDigits
            ? `Код «${val}» не найден в веере RAL\u00A0Classic\u00A0K7`
            : (val ? `Код «${val}» — введите 4 цифры RAL\u00A0K7` : 'Введите 4 цифры кода RAL\u00A0Classic\u00A0K7');
          ralMeta.textContent = 'Выберите оттенок из веера 216 цветов ниже или введите 4-значный номер (например, 7016 или 6016).';
          if (ralBadgeEl) ralBadgeEl.textContent = 'Выберите код RAL\u00A0K7';
          if (ralCalcLink) ralCalcLink.setAttribute('href', '#/polki-v-nishu');
        }
        if (pokrFanApi && syncFanGroup) pokrFanApi.refresh({ syncGroup: true });
      };

      if (ralFanBtn && ralFanPanel && window.SGIB_RECOLOR && ralInp) {
        pokrFanApi = window.SGIB_RECOLOR.mountRalFan(ralFanBtn, ralFanPanel, () => ralInp.value, pickedCode => {
          ralInp.value = pickedCode;
          syncRalExplorer(false);
        });
      }

      if (ralInp) {
        ralInp.addEventListener('input', () => syncRalExplorer(true));
        ralInp.addEventListener('keydown', e => {
          if (e.key === 'Enter') {
            e.preventDefault();
            syncRalExplorer(true);
          }
        });
        if (ralApplyBtn) {
          ralApplyBtn.addEventListener('click', () => syncRalExplorer(true));
        }
        document.querySelectorAll('[data-ral-sample]').forEach(ch => {
          ch.addEventListener('click', () => {
            ralInp.value = ch.dataset.ralSample;
            syncRalExplorer(true);
          });
        });
        syncRalExplorer(false);
      }

      syncSlider();
      syncPair();
    }

    // Smooth scroll button to V3 calculator (pins summary total + CTA cleanly in viewport)
    const scrollBtn = document.getElementById('scrollToCalc');
    if (scrollBtn) {
      scrollBtn.addEventListener('click', () => {
        const target = document.getElementById('v3CalcMount') || document.getElementById('calc-v3-anchor');
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }

    // Buy veer button on /pokrytiya (excluded from 10% designer discount)
    const veerBtn = document.getElementById('buyVeerBtn');
    if (veerBtn) {
      veerBtn.addEventListener('click', () => {
        addToCart({
          key: 'veer',
          sku: 'SG-SW-FAN',
          name: 'Веер покрытий и образцы SGIB',
          price: 1000,
          noDesignerDiscount: true,
          qty: 1,
          img: 'assets/img/veer_0.webp',
          options: ['7 стандартных порошковых муаров + металлические образцы нержавеющей стали']
        });
      });
    }

    // Respect prefers-reduced-motion: disable autoplay on all videos
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.querySelectorAll('video').forEach(v => {
        v.removeAttribute('autoplay');
        try { v.pause(); } catch (_) {}
      });
    }

    // Copy requisites with clipboard fallback (only public legal/bank/work details, no personal home address/phone/email)
    const copyReq = document.getElementById('copyReqBtn');
    if (copyReq) {
      copyReq.addEventListener('click', () => {
        const txt = [
          `${DATA.brand.legalName} (${DATA.brand.legalCity})`,
          `ИНН ${DATA.brand.inn} · ОГРНИП ${DATA.brand.ogrnip}`,
          `Банк: ${DATA.brand.bankName} (${DATA.brand.bankBranch})`,
          `Р/с: ${DATA.brand.bankAccount}`,
          `БИК: ${DATA.brand.bankBik}`,
          `К/с: ${DATA.brand.bankCorr}`,
          `Контакты: ${DATA.brand.phoneDisplay}, ${DATA.brand.email}`,
          `Производство и самовывоз: ${DATA.brand.addressShort}`
        ].join('\n');
        copyText(txt, 'Реквизиты ИП Бельчевской М.Ю. скопированы');
      });
    }

    // Quick lead & B2B forms with real validation & feedback
    document.querySelectorAll('.quick-lead-form').forEach(f => {
      f.addEventListener('input', e => {
        if (e.target.classList) e.target.classList.remove('is-invalid');
      });
      f.addEventListener('submit', e => {
        e.preventDefault();
        const type = f.dataset.formType || 'quick';
        const nameEl = f.elements.name;
        const contactEl = f.elements.contact;
        const pdEl = f.elements.pdConsent;

        if (!nameEl || !nameEl.value.trim()) {
          if (nameEl) { nameEl.classList.add('is-invalid'); nameEl.focus(); }
          showToast('Укажите ваше имя');
          return;
        }
        if (!contactEl || !validateContactOrPhone(contactEl.value)) {
          if (contactEl) { contactEl.classList.add('is-invalid'); contactEl.focus(); }
          showToast('Укажите корректный телефон (≥10 цифр) или @username в Telegram');
          return;
        }
        if (type === 'b2b') {
          const emailEl = f.elements.email;
          const portEl = f.elements.portfolio;
          if (!emailEl || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(emailEl.value.trim())) {
            if (emailEl) { emailEl.classList.add('is-invalid'); emailEl.focus(); }
            showToast('Укажите корректный адрес электронной почты');
            return;
          }
          if (!portEl || !validateUrl(portEl.value)) {
            if (portEl) { portEl.classList.add('is-invalid'); portEl.focus(); }
            showToast('Укажите ссылку на портфолио или сайт (например, https://studio.ru)');
            return;
          }
        }
        if (!pdEl || !pdEl.checked) {
          if (pdEl) pdEl.focus();
          showToast('Подтвердите согласие на обработку персональных данных');
          return;
        }

        const submittedName = nameEl.value.trim();
        const submittedContact = contactEl.value.trim();
        const wantSamples = type === 'b2b' && f.elements.needSamples && f.elements.needSamples.checked;
        f.reset();
        f.hidden = true;

        const parent = f.parentNode;
        const oldCard = parent && parent.querySelector('.lead-confirm-card');
        if (oldCard) oldCard.remove();

        const card = document.createElement('div');
        card.className = 'lead-confirm-card';
        card.setAttribute('role', 'status');
        card.innerHTML = `
          <span class="lead-confirm-card__badge">Заявка принята</span>
          <h4 class="h3">Спасибо, ${esc(submittedName)}!</h4>
          <p class="lead-confirm-card__text">
            ${type === 'b2b'
              ? `Заявка в программу дизайнеров SGIB получена. Свяжемся с вами по контакту <strong>${esc(submittedContact)}</strong> в течение 1 рабочего дня${wantSamples ? ' и согласуем отправку комплекта образцов SGIB' : ''}.`
              : `Ваш запрос передан инженеру SGIB. Свяжемся с вами по контакту <strong>${esc(submittedContact)}</strong> в рабочее время офиса (${esc(DATA.brand.workHoursOffice)}).`}
          </p>
          <button type="button" class="btn btn--outline btn--sm" data-lead-reset>Отправить ещё одну заявку</button>
        `;
        if (parent) parent.insertBefore(card, f.nextSibling);
        const resetBtn = card.querySelector('[data-lead-reset]');
        if (resetBtn) {
          resetBtn.addEventListener('click', () => {
            card.remove();
            f.hidden = false;
            if (f.elements.name) f.elements.name.focus();
          });
        }

        showToast(type === 'b2b'
          ? `Заявка дизайнера (${submittedName}) принята${wantSamples ? ' — согласуем отправку образцов' : ''}!`
          : `Спасибо, ${submittedName}! Заявка принята — менеджер SGIB свяжется с вами в рабочее время.`);
      });
    });
  }

  function route() {
    // Always close overlays & stale toasts on route change / Back button
    closeLightbox();
    const lbModal = document.getElementById('lightboxModal');
    if (lbModal && !state.lightboxOpen) lbModal.innerHTML = '';
    closeCart();
    closeMobileNav();
    clearTimeout(showToast._t);
    const toastEl = document.getElementById('toast');
    if (toastEl) toastEl.classList.remove('is-show');

    const raw = (window.location.hash || '#/').replace(/^#/, '');
    const [rawPath, rawQuery] = raw.split('?');
    const queryParams = new URLSearchParams(rawQuery || '');
    const parts = rawPath.split('/').filter(Boolean);
    const app = document.getElementById('app');

    // Reset mobile sticky bar unless mounted by PDP or Calculator
    const sticky = document.getElementById('mobileStickyBar');
    if (sticky) {
      sticky.classList.remove('is-active', 'mobile-sticky-bar--pdp', 'mobile-sticky-bar--calc');
      sticky.innerHTML = '';
      document.body.classList.remove('has-sticky-bar', 'has-sticky-bar--pdp', 'has-sticky-bar--calc');
    }

    let activeNav = '';
    if (!parts.length) {
      setPageMeta(
        'SGIB — Металлические полки под плитку и мебель из стали от производителя',
        'Собственное производство в Ленинградской области: встроенные полки В3 под плитку из AISI 304, мебель из стали в цветах RAL K7 и ручное сатинирование.'
      );
      app.innerHTML = viewHome();
    } else if (parts[0] === 'polki-v-nishu') {
      activeNav = 'polki-v-nishu';
      setPageMeta(
        'Полки в нишу под плитку SGIB В3 — инженерный калькулятор и 4 конструктива',
        'Рассчитайте встроенную полку В3 из нержавеющей стали AISI 304 точно под размеры вашей ниши с учётом толщины плитки и клея.'
      );
      app.innerHTML = viewPolkiVNishu();
      const v3CalcMount = document.getElementById('v3CalcMount');
      if (typeof window.mountV3Calculator === 'function') {
        window.mountV3Calculator(v3CalcMount, {
          initialFinish: queryParams.get('finish'),
          initialRal: queryParams.get('ral')
        });
      } else if (v3CalcMount) {
        v3CalcMount.innerHTML = `
          <div class="alert-box">
            <div>
              <strong>Калькулятор Полки В3 временно не загрузился.</strong>
              Обновите страницу или свяжитесь с инженером SGIB по телефону <a href="${DATA.brand.phoneHref}" style="text-decoration:underline; font-weight:700;">${esc(DATA.brand.phoneDisplay)}</a> / в <a href="${waLink('Здравствуйте! Нужен расчёт Полки В3 под размеры ниши.')}" target="_blank" rel="noopener noreferrer" style="text-decoration:underline; font-weight:700;">WhatsApp</a> — рассчитаем конструктив вручную.
            </div>
          </div>
        `;
      }
    } else if (parts[0] === 'catalog') {
      activeNav = 'catalog';
      const targetCat = parts[1] || 'all';
      if (state.lastCatalogCat !== null && state.lastCatalogCat !== targetCat) {
        state.catalogControls.query = '';
        const targetBase = targetCat === 'all' ? DATA.products : DATA.products.filter(p => p.category === targetCat);
        const cc = state.catalogControls;
        if ((cc.stainless || cc.inStock || cc.has3d) && filterAndSortCatalog(targetBase).length === 0) {
          cc.stainless = false;
          cc.inStock = false;
          cc.has3d = false;
        }
      }
      state.lastCatalogCat = targetCat;
      const cObj = parts[1] ? DATA.categories.find(c => c.id === parts[1]) : null;
      setPageMeta(
        cObj ? `${cObj.title} — каталог SGIB` : 'Каталог полок и мебели из стали — SGIB',
        cObj ? cObj.desc : 'Каталог металлических полок под плитку и дизайнерской мебели из стали от производителя SGIB.'
      );
      app.innerHTML = viewCatalog(parts[1]);
    } else if (parts[0] === 'product') {
      activeNav = 'catalog';
      const pObj = DATA.products.find(x => x.id === parts[1]);
      setPageMeta(
        pObj ? `${pObj.seoTitle} — SGIB` : 'Товар не найден — SGIB',
        pObj ? pObj.summary : 'Страница товара SGIB.'
      );
      app.innerHTML = viewProduct(parts[1]);
      if (pObj) {
        mountPDP(parts[1], {
          initialFinish: queryParams.get('finish'),
          initialRal: queryParams.get('ral')
        });
      }
    } else if (parts[0] === 'designers' || parts[0] === 'for-designers') {
      activeNav = 'designers';
      setPageMeta(
        'Дизайнерам и архитекторам — бонус 10–15% и 3D-модели SGIB',
        'Партнёрская программа SGIB для дизайнеров интерьеров: бонус 10–15%, библиотека 3D-моделей на 3ddd.ru, комплекты образцов и безналичный расчёт.'
      );
      app.innerHTML = viewDesigners();
    } else if (parts[0] === 'pokrytiya') {
      activeNav = 'pokrytiya';
      setPageMeta(
        'Покрытия металла, палитра RAL K7 и уход за сатинированием — SGIB',
        '7 стандартных цветов порошкового муара, 216 оттенков RAL K7, ручное сатинирование, матование и нитрид титана.'
      );
      app.innerHTML = viewPokrytiya();
    } else if (parts[0] === 'dostavka' || parts[0] === 'delivery') {
      activeNav = 'dostavka';
      setPageMeta(
        'Доставка, оплата, гарантия 12 месяцев и возврат — SGIB',
        'Условия доставки СДЭК, ПЭК и Яндекс Доставкой, порядок оплаты на ИП Бельчевскую М.Ю., гарантия 12 месяцев и правила возврата.'
      );
      app.innerHTML = viewDostavka();
    } else if (parts[0] === 'contact') {
      activeNav = 'contact';
      setPageMeta(
        'Контакты и реквизиты производства SGIB (промзона Пески, ЛО)',
        'Телефон +7 950 004-46-51, WhatsApp, почта info@sgib.ru, адрес производства напротив ул. Магистральная, д. 47, график работы и реквизиты ИП Бельчевской М.Ю.'
      );
      app.innerHTML = viewContact();
    } else if (parts[0] === 'public_oferta') {
      setPageMeta('Публичная оферта — SGIB', 'Условия публичной оферты ИП Бельчевской М.Ю.');
      app.innerHTML = viewOferta();
    } else if (parts[0] === 'politika_konf') {
      setPageMeta('Политика обработки персональных данных — SGIB', 'Политика в отношении обработки персональных данных ИП Бельчевской М.Ю.');
      app.innerHTML = viewPolitika();
    } else if (parts[0] === 'prioritysystem') {
      setPageMeta('Система лояльности — SGIB', 'Бонусы и условия программы лояльности SGIB.');
      app.innerHTML = viewPrioritySystem();
    } else {
      setPageMeta('Страница не найдена — SGIB', 'Запрошенная страница не найдена.');
      app.innerHTML = viewNotFound('Страница не найдена');
    }

    document.querySelectorAll('[data-nav]').forEach(a => {
      a.classList.toggle('is-active', a.dataset.nav === activeNav);
    });

    bindGlobalPageEvents();

    if (parts[0] === 'polki-v-nishu' && (queryParams.get('finish') || queryParams.get('ral'))) {
      const anchor = document.getElementById('v3CalcMount') || document.getElementById('calc-v3-anchor');
      if (anchor) anchor.scrollIntoView({ behavior: 'instant', block: 'start' });
      else window.scrollTo({ top: 0, behavior: 'instant' });
    } else if (parts[0] === 'pokrytiya' && queryParams.get('section') === 'ral') {
      const ralAnchor = document.getElementById('pokrytiya-ral');
      if (ralAnchor) {
        requestAnimationFrame(() => ralAnchor.scrollIntoView({ behavior: 'smooth', block: 'start' }));
      } else {
        window.scrollTo({ top: 0, behavior: 'instant' });
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }

    if (state.hasRoutedOnce && app) {
      try { app.focus({ preventScroll: true }); } catch (_) {}
    }
    state.hasRoutedOnce = true;
  }

  window.SGIB_APP = { addToCart, openCart, closeCart, openLightbox, toast: showToast, copyText, normalizeCustomRalKey };

  document.addEventListener('DOMContentLoaded', () => {
    renderHeaderFooter();
    document.getElementById('cartBackdrop').addEventListener('click', closeCart);
    document.getElementById('closeCartBtn').addEventListener('click', closeCart);
    document.addEventListener('click', e => {
      if (e.target.closest('[data-close-cart]')) closeCart();
    });
    // Global keyboard handler: focus trap + Escape/Arrow keys for Lightbox, Cart, Mobile Nav, and Catalog Dropdown
    document.addEventListener('keydown', e => {
      if (state.lightboxOpen) {
        if (e.key === 'Tab') { trapFocusInContainer(e, document.getElementById('lightboxModal')); return; }
        if (e.key === 'Escape') { closeLightbox(); return; }
        if (e.key === 'ArrowRight') { stepLightbox(1); return; }
        if (e.key === 'ArrowLeft') { stepLightbox(-1); return; }
      }
      if (state.cartOpen && e.key === 'Tab') {
        trapFocusInContainer(e, document.getElementById('cartDrawer'));
        return;
      }
      if (state.mobileNavOpen && e.key === 'Tab') {
        trapFocusInContainer(e, document.getElementById('mobileNav'));
        return;
      }
      if (e.key === 'Escape') {
        if (state.cartOpen) {
          closeCart();
          return;
        }
        if (state.mobileNavOpen) {
          closeMobileNav();
          return;
        }
        const dd = document.getElementById('catalogDropdown');
        if (dd && (dd.matches(':hover') || dd.matches(':focus-within') || dd.classList.contains('is-open'))) {
          if (typeof dd._closeDd === 'function') {
            dd._closeDd(dd.contains(document.activeElement));
          } else {
            dd.classList.remove('is-open');
            dd.classList.add('is-closed');
            const tr = dd.querySelector('[data-nav="catalog"]');
            if (tr) tr.setAttribute('aria-expanded', 'false');
          }
        }
      }
    });
    window.addEventListener('hashchange', route);
    route();
  });
})();
