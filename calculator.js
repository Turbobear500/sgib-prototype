// SGIB Polka V3 Visual-First Engineering Niche Calculator (v3 Redesigned — portable to Tilda T123)
(function () {
  'use strict';

  const CONSTRUCTS = {
    g: {
      id: 'g',
      code: 'V2-G',
      name: 'Вариант 2 · Г-профиль',
      shortName: 'Г-профиль',
      short: 'Хит · зазор 3 мм · глубина до 200 мм',
      maxW: 1000,
      recW: 500,
      maxD: 200,
      basePrice: 9000,
      needsPreTile: false,
      needsRoughBack: true,
      note: 'Крепление через заднюю стенку на саморезы (в комплекте) ДО облицовки задней стены. Для стен из ГКЛ требуются закладные. Допустима лёгкая вибрация; при ширине >500 мм усиливаем перемычками.'
    },
    p: {
      id: 'p',
      code: 'V3-P',
      name: 'Вариант 3 · П-профиль',
      shortName: 'П-профиль',
      short: 'На боковые стенки · ширина до 300 мм',
      maxW: 300,
      recW: 300,
      maxD: 250,
      basePrice: 9000,
      needsPreTile: true,
      needsRoughBack: true,
      note: 'Монтаж через боковые стенки (50–100 мм) строго ДО укладки плитки. При ширине свыше 300 мм возможен прогиб — нужен вариант на 3 стенки. Для ГКЛ требуются закладные.'
    },
    u3: {
      id: 'u3',
      code: 'V4-3W',
      name: 'Вариант 4 · На 3 стенки',
      shortName: 'На 3 стенки',
      short: 'Макс. жёсткость · глубина до 300 мм',
      maxW: 800,
      recW: 800,
      maxD: 300,
      basePrice: 9000,
      needsPreTile: true,
      needsRoughBack: true,
      note: 'Максимальная жёсткость без вибрации. Замер строго по ГКЛ (гипсокартону) / штукатурке ДО укладки плитки; плитка укладывается только после монтажа полок.'
    },
    plate: {
      id: 'plate',
      code: 'V1-PLATE',
      name: 'Вариант 1 · Пластина в шов',
      shortName: 'Пластина в шов',
      short: 'В межплиточный шов · глубина до 250 мм',
      maxW: 1000,
      recW: 500,
      maxD: 250,
      basePrice: 8000,
      needsPreTile: false,
      needsRoughBack: false,
      note: 'В углу пластины выполняется технологическое отверстие для подвеса в покрасочной камере. Глубина захода в шов уточняется по чертежу. Допустима лёгкая вибрация при нажатии.'
    }
  };

  // 4 top-level finish cards (2x2 grid); Custom RAL K7 is selected via rainbow swatch inside Powder mode
  const FINISH_CARDS = ['powder', 'satin', 'matte', 'titanium'];

  const FINISHES = {
    powder: { id: 'powder', label: 'Порошковый муар', subLabel: '7 базовых + 216 RAL K7', addBase: 0, days: 14, usesRal: true, urgentAllowed: true },
    ral_custom: { id: 'ral_custom', label: 'Порошковый муар · RAL K7', subLabel: '216 цветов RAL Classic K7', addBase: 0, orderExtra: 1500, days: 19, usesRal: false, isCustomRal: true, urgentAllowed: false },
    satin: { id: 'satin', label: 'Ручное сатинирование', subLabel: 'Нерж. сталь AISI 304', fixedBase: 14000, days: 17, usesRal: false, urgentAllowed: false },
    matte: { id: 'matte', label: 'Матование нерж. стали', subLabel: 'Равномерный мат AISI 304', priceOnRequest: true, days: 14, usesRal: false, urgentAllowed: false },
    titanium: { id: 'titanium', label: 'Нитрид титана (золото)', subLabel: 'Сатин + PVD-напыление', fixedBase: 16000, days: 21, usesRal: false, urgentAllowed: false }
  };

  // 6 free base RAL Classic codes included in SGIB standard palette (no +1 500 ₽ / +5 days)
  const FREE_BASE_RAL_MAP = {
    '9005': 'ral9005',
    '7037': 'ral7037',
    '9003': 'ral9003',
    '3020': 'ral3020',
    '1035': 'ral1035',
    '1036': 'ral1036'
  };

  // Compact isometric vectors traced from SGIB_Polka_V3_Konstruktiv.pdf
  const MINI_SVGS = {
    plate: `<svg viewBox="0 0 180 82" width="54" height="25" fill="none" stroke="#111" stroke-width="2.1" stroke-linejoin="round" aria-hidden="true">
      <polygon points="24,41 56,53 56,56 24,44" fill="#c7c7c3"/>
      <polygon points="56,53 156,37 156,40 56,56" fill="#b8b8b3"/>
      <polygon points="24,41 124,25 156,37 56,53" fill="#e8e8e5"/>
      <line x1="56" y1="42" x2="126" y2="30.8" stroke="#111" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="123" cy="29.5" r="2.6" fill="#bb1e10" stroke="none"/>
    </svg>`,
    g: `<svg viewBox="0 0 180 82" width="54" height="25" fill="none" stroke="#111" stroke-width="2.1" stroke-linejoin="round" aria-hidden="true">
      <polygon points="24,24 124,8 124,44 24,60" fill="#d2d2ce"/>
      <circle cx="38" cy="47" r="2.8" fill="#ffffff"/>
      <circle cx="110" cy="36" r="2.8" fill="#ffffff"/>
      <polygon points="24,24 124,8 156,20 56,36" fill="#e8e8e5"/>
      <line x1="56" y1="25" x2="126" y2="13.8" stroke="#111" stroke-width="2.4" stroke-linecap="round"/>
    </svg>`,
    p: `<svg viewBox="0 0 180 82" width="54" height="25" fill="none" stroke="#111" stroke-width="2.1" stroke-linejoin="round" aria-hidden="true">
      <polygon points="124,8 156,20 156,50 124,38" fill="#c4c4c0"/>
      <polygon points="24,24 124,8 156,20 56,36" fill="#e8e8e5"/>
      <line x1="56" y1="25" x2="126" y2="13.8" stroke="#111" stroke-width="2.4" stroke-linecap="round"/>
      <polygon points="24,24 56,36 56,66 24,54" fill="#d6d6d2"/>
      <circle cx="34" cy="44" r="2.6" fill="#ffffff"/>
      <circle cx="48" cy="50" r="2.6" fill="#ffffff"/>
    </svg>`,
    u3: `<svg viewBox="0 0 180 82" width="54" height="25" fill="none" stroke="#111" stroke-width="2.1" stroke-linejoin="round" aria-hidden="true">
      <polygon points="24,24 124,8 124,38 24,54" fill="#c9c9c5"/>
      <polygon points="124,8 156,20 156,50 124,38" fill="#bdbdb9"/>
      <polygon points="24,24 124,8 156,20 56,36" fill="#e8e8e5"/>
      <line x1="56" y1="25" x2="126" y2="13.8" stroke="#111" stroke-width="2.4" stroke-linecap="round"/>
      <polygon points="24,24 56,36 56,66 24,54" fill="#d6d6d2"/>
      <circle cx="34" cy="44" r="2.6" fill="#ffffff"/>
      <circle cx="48" cy="50" r="2.6" fill="#ffffff"/>
    </svg>`
  };

  let activeMountCleanup = null;

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function clamp(n, min, max) {
    return Math.max(min, Math.min(max, n));
  }

  function fmt(n) {
    return Number(n).toLocaleString('ru-RU') + '\u00A0₽';
  }

  function pluralDays(n) {
    const num = Math.abs(Math.round(Number(n) || 0));
    if (num % 100 >= 11 && num % 100 <= 14) return `${num}\u00A0раб.\u00A0дн.`;
    if (num % 10 === 1) return `${num}\u00A0раб.\u00A0день`;
    return `${num}\u00A0раб.\u00A0дн.`;
  }

  function hexLuminance(hex) {
    const m = String(hex || '').trim().replace('#', '');
    if (!/^[0-9a-fA-F]{6}$/.test(m)) return 0;
    const ch = [0, 2, 4].map(i => {
      const c = parseInt(m.slice(i, i + 2), 16) / 255;
      return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2];
  }

  function bestContrastOnBg(hex) {
    const l = hexLuminance(hex);
    const crWhite = 1.05 / (l + 0.05);
    const crBlack = (l + 0.05) / 0.05;
    if (crBlack >= crWhite) {
      return { text: '#000000', isLight: true };
    }
    return { text: '#ffffff', isLight: false };
  }

  function extractRalCodes(raw) {
    const str = String(raw || '');
    const out = [];
    const re = /(?:^|\D)([1-9]\d{3})(?!\d)/g;
    let m;
    while ((m = re.exec(str)) !== null) out.push(m[1]);
    return out;
  }

  function normalizeRalKey(raw) {
    if (window.SGIB_APP && typeof window.SGIB_APP.normalizeCustomRalKey === 'function') {
      return window.SGIB_APP.normalizeCustomRalKey(raw);
    }
    const str = String(raw || '').trim().toLowerCase();
    const codes = extractRalCodes(str);
    if (codes.length) return 'ral_' + Array.from(new Set(codes)).sort().join('_');
    return 'ral_' + str.replace(/\s+/g, '_');
  }

  function lookupRalK7(raw) {
    const codes = extractRalCodes(raw);
    if (!codes.length) return null;
    const map = window.SGIB_DATA && window.SGIB_DATA.ralK7Map;
    for (let i = 0; i < codes.length; i++) {
      if (map && map[codes[i]]) {
        return { digits: codes[i], code: 'RAL ' + codes[i], hex: map[codes[i]][0], name: map[codes[i]][1] };
      }
    }
    return null;
  }

  function findFreeBaseRal(raw) {
    const codes = extractRalCodes(raw);
    for (let i = 0; i < codes.length; i++) {
      if (FREE_BASE_RAL_MAP[codes[i]]) {
        return { digits: codes[i], ralId: FREE_BASE_RAL_MAP[codes[i]] };
      }
    }
    return null;
  }

  function createState() {
    return {
      viewMode: 'photo',     // 'photo' | 'blueprint'
      repairStage: 'rough',  // 'rough' | 'sides_tiled' | 'all_tiled'
      construct: 'g',
      wNiche: 380,
      dNiche: 150,
      tTile: 10,
      tGlue: 4,
      flushFront: true,
      rearGap: false,
      qty: 1,                // Default qty 1 (9 000 ₽ immediately on open)
      finish: 'powder',      // 'powder' | 'ral_custom' | 'satin' | 'matte' | 'titanium'
      ralId: 'ral9005',
      customRal: '',
      urgent: false,
      fanOpen: false,
      tileSpoilerOpen: false,
      baseRalSwitchNote: ''
    };
  }

  function isConstructDisabled(st, c) {
    if (st.repairStage === 'all_tiled') return c.needsRoughBack;
    if (st.repairStage === 'sides_tiled') return c.needsPreTile;
    return false;
  }

  function disabledReasonForConstruct(st, c) {
    if (st.repairStage === 'all_tiled' && c.needsRoughBack) return 'Только до укладки плитки';
    if (st.repairStage === 'sides_tiled' && c.needsPreTile) return 'Только до плитки на боковых';
    return '';
  }

  function compute(st) {
    const c = CONSTRUCTS[st.construct];
    const f = FINISHES[st.finish];
    const rawTile = Number(st.tTile);
    const rawGlue = Number(st.tGlue);
    const tTile = Number.isFinite(rawTile) ? Math.max(0, rawTile) : 0;
    const tGlue = Number.isFinite(rawGlue) ? Math.max(0, rawGlue) : 0;
    const tTotal = tTile + tGlue;

    const wIn = Number.isFinite(Number(st.wNiche)) ? Number(st.wNiche) : 0;
    const dIn = Number.isFinite(Number(st.dNiche)) ? Number(st.dNiche) : 0;
    const qty = clamp(Math.round(Number(st.qty) || 1), 1, 10);
    const sidesTiled = st.repairStage === 'sides_tiled' || st.repairStage === 'all_tiled';
    const rearGapAllowed = st.construct === 'p' || st.construct === 'plate';
    const rearGapActive = Boolean(st.rearGap && rearGapAllowed);

    let wProdRaw = wIn;
    let dProdRaw = dIn;
    let formulaText = '';
    let depthNote = '';

    if (st.construct === 'plate') {
      wProdRaw = wIn;
      dProdRaw = rearGapActive ? (dIn - 5) : dIn;
      formulaText = rearGapActive
        ? 'Ширина с опорой в боковые швы (глубина − 5 мм сзади); заход в шов по чертежу'
        : 'Габарит по нише; глубина захода пластины в шов уточняется конструктором';
      depthNote = rearGapActive ? 'Задний зазор 5 мм для слива воды' : 'Без заднего зазора';
    } else if (st.construct === 'g') {
      wProdRaw = sidesTiled ? (wIn - 6) : (wIn - 2 * tTotal - 6);
      dProdRaw = st.flushFront ? (dIn + tTotal) : dIn;
      formulaText = sidesTiled
        ? 'чистовая − 6 мм (зазоры 3+3 мм)'
        : 'ниша − 2×(плитка+клей) − 6 мм';
      depthNote = st.flushFront
        ? `+${tTotal} мм заподлицо с лицевой плиткой`
        : 'без выступа на лицевую плитку';
    } else if (st.construct === 'p') {
      wProdRaw = wIn;
      dProdRaw = dIn - (rearGapActive ? 5 : 0);
      formulaText = 'Строго по ГКЛ/штукатурке до плитки (зазор 0 мм)';
      depthNote = rearGapActive ? 'Задний зазор 5 мм для слива воды' : 'Лицевая плитка учитывается по чертежу';
    } else {
      wProdRaw = wIn;
      dProdRaw = dIn;
      formulaText = 'Строго по ГКЛ/штукатурке до плитки (3 стенки)';
      depthNote = 'Плитка укладывается поверх полок после их монтажа';
    }

    const wProd = Math.max(0, Math.round(wProdRaw));
    const dProd = Math.max(0, Math.round(dProdRaw));
    const steelMm = (wProd > 500 || dProd > 200) ? 3 : 2;
    const wallH = st.construct === 'plate'
      ? '0 мм (в межплиточный шов)'
      : (st.construct === 'g' ? `${clamp(dProd, 50, 200)} мм` : '50–100 мм');

    const errors = [];
    const warnings = [];
    let switchSuggestion = null;

    if (rawTile < 0 || rawGlue < 0) {
      errors.push('Толщина плитки и слоя клея не могут быть отрицательными.');
    }
    if (wProdRaw < 100 || dProdRaw < 70) {
      errors.push('Расчётный размер полки слишком мал (минимум 100 × 70 мм). Проверьте ширину ниши и толщину плитки.');
    }
    if (wProdRaw > 1400 || dProdRaw > 350) {
      errors.push(`Габариты ${Math.round(wProdRaw)} × ${Math.round(dProdRaw)} мм превышают предельные возможности линии (макс. 1400 × 350 мм). Свяжитесь с менеджером для спецпроекта.`);
    }

    if (!errors.length) {
      if (st.construct === 'g' && dProd > 200) {
        if (st.repairStage === 'rough') {
          warnings.push(`Глубина ${dProd} мм превышает лимит Г-профиля (200 мм). Рекомендуем конструктив на 3 стенки для максимальной жёсткости.`);
          switchSuggestion = { target: 'u3', label: 'Переключить на 3 стенки' };
        } else {
          warnings.push(`Глубина ${dProd} мм превышает лимит Г-профиля (200 мм). Так как боковые стены уже в плитке, вариант на 3 стенки невозможен — согласуйте усиление с инженером.`);
        }
      }
      if (st.construct === 'p' && wProd > 300) {
        warnings.push(`Ширина ${wProd} мм превышает рекомендованный лимит П-профиля (300 мм — риск провисания по центру).`);
        if (st.repairStage === 'rough') {
          switchSuggestion = { target: 'u3', label: 'Переключить на 3 стенки' };
        }
      }
      if ((st.construct === 'g' || st.construct === 'plate') && wProd > c.recW && wProd <= c.maxW) {
        warnings.push(`При ширине свыше ${c.recW} мм усиливаем лист до 3 мм и делим сливную прорезь перемычками для жёсткости.`);
      }
      if ((wProd > c.maxW || dProd > c.maxD) && !switchSuggestion) {
        warnings.push(`Габариты ${wProd} × ${dProd} мм выходят за стандартный диапазон конструктива (${c.maxW} × ${c.maxD} мм) — потребуется подтверждение конструктора.`);
      }
      if (st.construct === 'u3' && (st.finish === 'satin' || st.finish === 'matte' || st.finish === 'titanium')) {
        warnings.push('Для 3 стенок без порошкового окрашивания полка выполняется гибом без сварки с технологическими вырезами в углах под плитку (подтверждается технологом).');
      }
    }

    const urgentEffective = Boolean(st.urgent && f.urgentAllowed);
    const isOversizePrice = wProd > 400 || dProd > 200;
    const isPriceOnRequest = Boolean(f.priceOnRequest);
    const isEstimateOnly = isOversizePrice || st.construct === 'plate' || st.finish === 'ral_custom';
    const isCustomReview = isPriceOnRequest || wProd > c.maxW || dProd > c.maxD;

    let baseUnit = f.fixedBase ? f.fixedBase : c.basePrice;
    let sizeStepAdd = 0;
    if (wProd > 400 && wProd <= 500) sizeStepAdd += 1500;
    else if (wProd > 500 && wProd <= 600) sizeStepAdd += 3000;
    else if (wProd > 600 && wProd <= 800) sizeStepAdd += 5000;
    else if (wProd > 800) sizeStepAdd += 7000;

    if (dProd > 200 && dProd <= 250) sizeStepAdd += 1500;
    else if (dProd > 250) sizeStepAdd += 3000;

    let unitPrice = isPriceOnRequest ? 0 : (baseUnit + sizeStepAdd);
    if (urgentEffective && !isPriceOnRequest) {
      unitPrice = Math.round(unitPrice * 1.3);
    }
    const itemsSubtotal = isPriceOnRequest ? 0 : (unitPrice * qty);
    const orderExtra = f.orderExtra || 0;
    const totalPrice = isPriceOnRequest ? 0 : (itemsSubtotal + orderExtra);
    const leadDays = urgentEffective ? 7 : f.days;

    // Preview image: FULL-RES studio image for the large stage (NEVER thumb for main stage!)
    const pV3 = window.SGIB_DATA.products.find(p => p.id === 'v3');
    const ralObj = window.SGIB_DATA.ralColors.find(r => r.id === st.ralId) || window.SGIB_DATA.ralColors[0];
    const customMatch = st.finish === 'ral_custom' ? lookupRalK7(st.customRal) : null;

    let stageImg = (pV3 && pV3.colorImages && pV3.colorImages[st.ralId]) || 'assets/img/v3_ral9005.webp';
    let cartThumbImg = stageImg;
    let needsAsyncRecolor = false;

    if (st.finish === 'satin') {
      stageImg = cartThumbImg = 'assets/img/v3_satin.webp';
    } else if (st.finish === 'matte') {
      stageImg = cartThumbImg = 'assets/img/v3_matte.webp';
    } else if (st.finish === 'titanium') {
      stageImg = cartThumbImg = 'assets/img/v3_titanium.webp';
    } else if (st.finish === 'ral_custom') {
      if (customMatch) {
        const cachedFull = window.SGIB_RECOLOR && window.SGIB_RECOLOR.getCached('v3', customMatch.hex, false);
        const cachedThumb = window.SGIB_RECOLOR && window.SGIB_RECOLOR.getCached('v3', customMatch.hex, true);
        if (cachedFull) {
          stageImg = cachedFull;
          cartThumbImg = cachedThumb || cachedFull;
        } else {
          stageImg = 'assets/img/v3_ral7037.webp';
          cartThumbImg = cachedThumb || 'assets/img/v3_ral7037.webp';
          needsAsyncRecolor = Boolean(window.SGIB_RECOLOR && !window.SGIB_RECOLOR.isFileProtocol());
        }
      } else {
        stageImg = cartThumbImg = 'assets/img/v3_ral7037.webp';
      }
    }

    const stageCaption = st.finish === 'powder'
      ? `Порошковый муар · ${ralObj.code} ${ralObj.name}`
      : st.finish === 'ral_custom'
        ? (customMatch
          ? `Свой RAL K7 · ${customMatch.code} ${customMatch.name}`
          : (st.customRal.trim() ? `Свой RAL K7 · ${st.customRal.trim()}` : 'Свой RAL K7 · укажите код цвета'))
        : f.label;

    const finishSummaryPlain = st.finish === 'powder'
      ? `Порошковый муар · ${ralObj.code} (${ralObj.name})`
      : st.finish === 'ral_custom'
        ? `Свой цвет RAL K7: ${customMatch ? `${customMatch.code} (${customMatch.name})` : (st.customRal.trim() || 'указать код')}`
        : f.label;

    const tileParticipates = st.construct === 'g' && (st.repairStage === 'rough' || (st.repairStage === 'sides_tiled' && st.flushFront));

    return {
      construct: c,
      finish: f,
      wProd,
      dProd,
      tTotal,
      tileParticipates,
      rearGapAllowed,
      rearGapActive,
      steelMm,
      wallH,
      qty,
      formulaText,
      depthNote,
      errors,
      warnings,
      switchSuggestion,
      isOversizePrice,
      isPriceOnRequest,
      isEstimateOnly,
      isCustomReview,
      urgentEffective,
      unitPrice,
      itemsSubtotal,
      orderExtra,
      totalPrice,
      leadDays,
      stageImg,
      cartThumbImg,
      needsAsyncRecolor,
      stageCaption,
      customMatch,
      finishSummaryPlain,
      ralObj
    };
  }

  function renderLiveBlueprintSvg(st, res) {
    const wN = Math.max(120, Number(st.wNiche) || 380);
    const dN = Math.max(80, Number(st.dNiche) || 150);
    const wP = Math.max(60, res.wProd);
    const dP = Math.max(60, res.dProd);
    const tTot = res.tTotal || 0;

    const maxW = 208;
    const maxD = 92;
    const scale = Math.min(maxW / wN, maxD / Math.max(dN, dP));
    const nW = Math.max(86, Math.round(wN * scale));
    const nD = Math.max(52, Math.round(dN * scale));
    const nx = Math.round((336 - nW) / 2);
    const ny = 44;

    const showSideTiles = st.construct === 'g' && st.repairStage === 'rough' && tTot > 0;
    const tilePx = showSideTiles ? Math.min(12, Math.max(5, Math.round(tTot * scale))) : 0;
    const hasSideGap = st.construct === 'g';
    const gapPx = hasSideGap ? 5 : 0;
    const rearGapPx = res.rearGapActive ? 6 : 0;

    const sLeft = nx + (st.construct === 'g' ? tilePx + gapPx : (st.construct === 'plate' ? 2 : 0));
    const sRight = nx + nW - (st.construct === 'g' ? tilePx + gapPx : (st.construct === 'plate' ? 2 : 0));
    const sW = Math.max(36, sRight - sLeft);
    const sTop = ny + rearGapPx;
    const extraFront = (st.construct === 'g' && st.flushFront && tTot > 0)
      ? Math.min(10, Math.max(4, Math.round(tTot * scale)))
      : 0;
    const sD = Math.max(38, Math.min(112, nD - rearGapPx + extraFront));

    let fill = '#222224';
    let stroke = '#111111';
    let textOnShelf = '#ffffff';
    let isLightShelf = false;

    if (st.finish === 'powder') {
      fill = res.ralObj.hex || '#141416';
      const tone = bestContrastOnBg(fill);
      isLightShelf = tone.isLight;
      textOnShelf = tone.text;
      if (isLightShelf) stroke = '#6b6b67';
    } else if (st.finish === 'ral_custom') {
      const m = lookupRalK7(st.customRal);
      fill = m ? m.hex : '#5a5a56';
      const tone = bestContrastOnBg(fill);
      isLightShelf = tone.isLight;
      textOnShelf = tone.text;
      if (isLightShelf) stroke = '#6b6b67';
    } else if (st.finish === 'satin') {
      fill = 'url(#sgSatinGrad)';
      stroke = '#6d7074';
      textOnShelf = '#000000';
      isLightShelf = true;
    } else if (st.finish === 'matte') {
      fill = '#c5c7ca';
      stroke = '#6d7074';
      textOnShelf = '#000000';
      isLightShelf = true;
    } else if (st.finish === 'titanium') {
      fill = 'url(#sgTitanGrad)';
      stroke = '#8c6e2f';
      textOnShelf = '#000000';
      isLightShelf = true;
    }

    const slotY = sTop + Math.min(14, Math.max(8, Math.round(sD * 0.24)));
    const slotColor = isLightShelf ? 'rgba(17,17,17,0.48)' : 'rgba(255,255,255,0.52)';
    const slotPad = Math.min(14, Math.max(6, Math.round(sW * 0.14)));
    let slotsSvg = '';
    if (wP > 500 && sW >= 54) {
      const segW = Math.max(12, Math.round((sW - slotPad * 2 - 8) / 2));
      slotsSvg = `
        <rect x="${sLeft + slotPad}" y="${slotY}" width="${segW}" height="3" rx="1.5" fill="${slotColor}"/>
        <rect x="${sLeft + slotPad + segW + 8}" y="${slotY}" width="${segW}" height="3" rx="1.5" fill="${slotColor}"/>
      `;
    } else {
      slotsSvg = `<rect x="${sLeft + slotPad}" y="${slotY}" width="${Math.max(14, sW - slotPad * 2)}" height="3" rx="1.5" fill="${slotColor}"/>`;
    }

    let flangeSvg = '';
    if (st.construct === 'g') {
      flangeSvg = `<rect x="${sLeft}" y="${ny - 3}" width="${sW}" height="4" fill="#bb1e10"/>`;
    } else if (st.construct === 'p') {
      flangeSvg = `
        <rect x="${nx - 3}" y="${sTop}" width="4" height="${sD}" fill="#bb1e10"/>
        <rect x="${nx + nW - 1}" y="${sTop}" width="4" height="${sD}" fill="#bb1e10"/>
      `;
    } else if (st.construct === 'u3') {
      flangeSvg = `
        <rect x="${nx - 3}" y="${ny - 3}" width="${nW + 6}" height="4" fill="#bb1e10"/>
        <rect x="${nx - 3}" y="${ny}" width="4" height="${sD}" fill="#bb1e10"/>
        <rect x="${nx + nW - 1}" y="${ny}" width="4" height="${sD}" fill="#bb1e10"/>
      `;
    }

    let tileSvg = '';
    if (tilePx > 0) {
      tileSvg = `
        <rect x="${nx}" y="${ny}" width="${tilePx}" height="${nD}" fill="#e6dfd3" stroke="#b9ad99" stroke-width="0.7"/>
        <rect x="${nx + nW - tilePx}" y="${ny}" width="${tilePx}" height="${nD}" fill="#e6dfd3" stroke="#b9ad99" stroke-width="0.7"/>
      `;
    }
    if (extraFront > 0 && res.tileParticipates) {
      tileSvg += `
        <rect x="${nx - 14}" y="${ny + nD}" width="${14 + tilePx}" height="${extraFront}" fill="#e6dfd3" stroke="#b9ad99" stroke-width="0.7"/>
        <rect x="${nx + nW - tilePx}" y="${ny + nD}" width="${14 + tilePx}" height="${extraFront}" fill="#e6dfd3" stroke="#b9ad99" stroke-width="0.7"/>
      `;
    }

    const cx = sLeft + sW / 2;
    let shelfLabelSvg = '';
    if (sW >= 114) {
      shelfLabelSvg = `
        <text x="${cx}" y="${sTop + Math.round(sD * 0.68)}" text-anchor="middle" font-family="Arial,sans-serif" font-size="10.5" font-weight="700" fill="${textOnShelf}">
          ${wP} × ${dP} мм · ${res.steelMm} мм
        </text>`;
    } else if (sW >= 62) {
      const midY = sTop + Math.max(26, Math.round(sD * 0.56));
      shelfLabelSvg = `
        <text x="${cx}" y="${midY}" text-anchor="middle" font-family="Arial,sans-serif" font-size="9" font-weight="700" fill="${textOnShelf}">${wP}×${dP}</text>
        <text x="${cx}" y="${midY + 11}" text-anchor="middle" font-family="Arial,sans-serif" font-size="8" font-weight="700" fill="${textOnShelf}">лист ${res.steelMm} мм</text>`;
    } else {
      const pillW = 94;
      const pillH = 18;
      const pillX = Math.max(8, Math.min(352 - pillW, cx - pillW / 2));
      const pillY = sTop + Math.round(sD * 0.52);
      shelfLabelSvg = `
        <rect x="${pillX}" y="${pillY}" width="${pillW}" height="${pillH}" fill="#ffffff" stroke="#111111" stroke-width="0.9"/>
        <text x="${pillX + pillW / 2}" y="${pillY + 12.5}" text-anchor="middle" font-family="Arial,sans-serif" font-size="8.5" font-weight="700" fill="#111111">${wP}×${dP} · ${res.steelMm} мм</text>`;
    }

    const dimBotY = ny + Math.max(nD + extraFront, sD + rearGapPx) + 16;
    const dimRightX = Math.min(nx + nW + 20, 304);
    const nicheCx = nx + nW / 2;

    return `
      <svg class="calc-blueprint__svg" viewBox="0 0 360 212" role="img" aria-label="Динамический чертёж ниши ${wN}×${dN} мм и полки ${wP}×${dP} мм">
        <defs>
          <pattern id="sgWallHatch" width="6" height="6" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
            <line x1="0" y1="0" x2="0" y2="6" stroke="#c7c7c2" stroke-width="1.2"/>
          </pattern>
          <linearGradient id="sgSatinGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#cfd2d5"/><stop offset="45%" stop-color="#eceef0"/><stop offset="100%" stop-color="#b9bdc2"/>
          </linearGradient>
          <linearGradient id="sgTitanGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#c39d52"/><stop offset="50%" stop-color="#ecd394"/><stop offset="100%" stop-color="#b1883c"/>
          </linearGradient>
        </defs>

        <path d="M ${nx - 14} ${ny + nD} V ${ny - 14} H ${nx + nW + 14} V ${ny + nD} H ${nx + nW} V ${ny} H ${nx} V ${ny + nD} Z"
              fill="url(#sgWallHatch)" stroke="#62625f" stroke-width="1"/>
        ${tileSvg}
        ${hasSideGap ? `
          <rect x="${nx + tilePx}" y="${sTop}" width="${gapPx}" height="${sD}" fill="rgba(187,30,16,0.16)"/>
          <rect x="${nx + nW - tilePx - gapPx}" y="${sTop}" width="${gapPx}" height="${sD}" fill="rgba(187,30,16,0.16)"/>
        ` : ''}
        ${rearGapPx ? `<rect x="${sLeft}" y="${ny}" width="${sW}" height="${rearGapPx}" fill="rgba(27,84,42,0.22)"/>` : ''}

        <rect x="${sLeft}" y="${sTop}" width="${sW}" height="${sD}" fill="${fill}" stroke="${stroke}" stroke-width="1.2"/>
        ${slotsSvg}
        ${flangeSvg}
        ${shelfLabelSvg}

        <line x1="${nx}" y1="22" x2="${nx + nW}" y2="22" stroke="#111111" stroke-width="1"/>
        <line x1="${nx}" y1="18" x2="${nx}" y2="26" stroke="#111111" stroke-width="1"/>
        <line x1="${nx + nW}" y1="18" x2="${nx + nW}" y2="26" stroke="#111111" stroke-width="1"/>
        <text x="${nicheCx}" y="13" text-anchor="middle" font-family="Arial,sans-serif" font-size="10" font-weight="700" fill="#111111">
          Ниша: ${wN} мм${tilePx ? ' (плитка+клей ' + tTot + ' мм)' : (extraFront ? ' (выступ +' + tTot + ' мм)' : '')}
        </text>

        <line x1="${sLeft}" y1="${dimBotY}" x2="${sLeft + sW}" y2="${dimBotY}" stroke="#bb1e10" stroke-width="1.1"/>
        <line x1="${sLeft}" y1="${dimBotY - 4}" x2="${sLeft}" y2="${dimBotY + 4}" stroke="#bb1e10" stroke-width="1.1"/>
        <line x1="${sLeft + sW}" y1="${dimBotY - 4}" x2="${sLeft + sW}" y2="${dimBotY + 4}" stroke="#bb1e10" stroke-width="1.1"/>
        <text x="${nicheCx}" y="${dimBotY + 14}" text-anchor="middle" font-family="Arial,sans-serif" font-size="10" font-weight="700" fill="#bb1e10">
          Чистая полка: ${wP} мм${hasSideGap ? ' (зазоры по 3 мм)' : (rearGapPx ? ' (слив 5 мм сзади)' : '')}
        </text>

        <line x1="${dimRightX}" y1="${sTop}" x2="${dimRightX}" y2="${sTop + sD}" stroke="#111111" stroke-width="1"/>
        <line x1="${dimRightX - 4}" y1="${sTop}" x2="${dimRightX + 4}" y2="${sTop}" stroke="#111111" stroke-width="1"/>
        <line x1="${dimRightX - 4}" y1="${sTop + sD}" x2="${dimRightX + 4}" y2="${sTop + sD}" stroke="#111111" stroke-width="1"/>
        <text x="${dimRightX + 6}" y="${sTop + sD / 2 + 3}" text-anchor="start" font-family="Arial,sans-serif" font-size="9.5" font-weight="700" fill="#111111">
          ${dP} мм
        </text>
      </svg>
    `;
  }

  function renderBlueprintLegendHtml(st, res) {
    const items = [];
    if (st.construct !== 'plate') {
      items.push('<span><i class="calc-blueprint__dot" style="background:#bb1e10;"></i>Стенка крепления</span>');
    }
    if (st.construct === 'g') {
      items.push('<span><i class="calc-blueprint__dot" style="background:rgba(187,30,16,0.22);border:1px solid #bb1e10;"></i>Зазор 3 мм по бокам</span>');
    } else if (st.construct === 'p') {
      items.push('<span><i class="calc-blueprint__dot" style="background:#111111;"></i>Зазор 0 мм (до плитки)</span>');
    } else if (st.construct === 'u3') {
      items.push('<span><i class="calc-blueprint__dot" style="background:#111111;"></i>На 3 стенки до плитки</span>');
    } else if (st.construct === 'plate') {
      items.push('<span><i class="calc-blueprint__dot" style="background:#111111;"></i>Монтаж в межплиточный шов</span>');
    }
    if (res.rearGapActive) {
      items.push('<span><i class="calc-blueprint__dot" style="background:#1b542a;"></i>Задний зазор 5 мм (слив воды)</span>');
    }
    if (res.tileParticipates && res.tTotal > 0) {
      items.push('<span><i class="calc-blueprint__dot" style="background:#e6dfd3;border:1px solid #b9ad99;"></i>Плитка + клей</span>');
    }
    if (res.wProd > 500) {
      items.push('<span>• Перемычки жёсткости (лист 3 мм)</span>');
    }
    return `<div class="calc-blueprint__legend">${items.join('')}</div>`;
  }

  function printViaIframe(html) {
    let frame = document.getElementById('sgibPrintFrame');
    if (!frame) {
      frame = document.createElement('iframe');
      frame.id = 'sgibPrintFrame';
      frame.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden;';
      document.body.appendChild(frame);
    }
    const doc = frame.contentWindow.document;
    doc.open();
    doc.write(html);
    doc.close();
    const prevFocus = document.activeElement;
    setTimeout(() => {
      try {
        frame.contentWindow.focus();
        frame.contentWindow.print();
      } catch (_) { /* headless fallback */ }
      if (prevFocus && typeof prevFocus.focus === 'function') {
        try { prevFocus.focus({ preventScroll: true }); } catch (_) {}
      }
    }, 120);
  }

  function printTilerSheet(st, res) {
    const brand = (window.SGIB_DATA && window.SGIB_DATA.brand) || {};
    const svgMarkup = renderLiveBlueprintSvg(st, res);
    const stageText = st.repairStage === 'rough'
      ? 'Черновая ниша (плитка ещё не уложена)'
      : (st.repairStage === 'sides_tiled' ? 'Боковые стены в плитке, задняя черновая' : 'Плитка уже на всех стенах');
    const html = `<!doctype html><html lang="ru"><head><meta charset="utf-8"><title>SGIB — Чертёж-задание плиточнику (Полка В3)</title>
      <style>
        @page{size:A4;margin:14mm;}
        *{box-sizing:border-box;} body{font-family:Arial,Helvetica,sans-serif;color:#111;margin:0;font-size:10pt;line-height:1.45;}
        .hd{display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #111;padding-bottom:10px;margin-bottom:16px;}
        .brand{display:flex;align-items:center;gap:12px;} .brand svg{height:24px;}
        h1{margin:0 0 6px;font-size:18pt;} .sub{color:#484846;margin:0 0 16px;}
        .bp{border:1px solid #111;padding:14px;background:#fafaf8;margin-bottom:16px;}
        .bp svg{width:100%;max-height:260px;}
        table{width:100%;border-collapse:collapse;margin-bottom:16px;}
        td{padding:7px 8px;border-bottom:1px solid #dcdcd7;} td:first-child{color:#62625f;width:42%;} td:last-child{font-weight:700;text-align:right;}
        .box{border:1px solid #111;background:#f4f4f2;padding:12px 14px;font-size:9.3pt;}
        .box ul{margin:6px 0 0;padding-left:18px;}
        .ft{margin-top:20px;padding-top:8px;border-top:1px solid #dcdcd7;display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;font-size:8.5pt;color:#62625f;}
      </style></head><body>
      <div class="hd">
        <div class="brand">
          <svg viewBox="0 0 132 68" fill="none" stroke="#111" stroke-width="2.8" stroke-linecap="square" stroke-linejoin="miter"><path d="M56 8 H8 V34 H96 A16 16 0 0 1 96 66 H84 A28 28 0 0 1 56 38 V34 A26 26 0 0 1 82 8 H124"/></svg>
          <strong>SGIB · Техническое задание для мастера / плиточника</strong>
        </div>
        <div>Полка в нишу В3 · ${new Date().toLocaleDateString('ru-RU')}</div>
      </div>
      <h1>Спецификация полки SGIB В3 (${res.wProd} × ${res.dProd} мм)</h1>
      <p class="sub">${esc(res.construct.name)} · ${esc(res.finishSummaryPlain)}</p>
      <div class="bp">${svgMarkup}</div>
      <table>
        <tr><td>Стадия ремонта</td><td>${esc(stageText)}</td></tr>
        <tr><td>Размер ниши (Ш × Г)</td><td>${st.wNiche} × ${st.dNiche} мм</td></tr>
        ${res.tileParticipates ? `<tr><td>Толщина плитки + клея</td><td>${st.tTile} + ${st.tGlue} = ${res.tTotal} мм</td></tr>` : ''}
        <tr><td>Чистый размер полки (Ш × Г)</td><td>${res.wProd} × ${res.dProd} мм</td></tr>
        <tr><td>Формула ширины</td><td>${esc(res.formulaText)}</td></tr>
        <tr><td>Формула глубины</td><td>${esc(res.depthNote)}</td></tr>
        <tr><td>Материал и толщина листа</td><td>Нержавеющая сталь AISI 304 · ${res.steelMm} мм</td></tr>
        <tr><td>Монтажная стенка</td><td>${esc(res.wallH)}</td></tr>
        <tr><td>Количество и срок</td><td>${res.qty} шт. · ${pluralDays(res.leadDays)}</td></tr>
        <tr><td>${res.isEstimateOnly ? 'Ориентировочная стоимость' : 'Стоимость изделий'}</td><td>${res.isPriceOnRequest ? 'По запросу' : (res.isEstimateOnly ? 'ориент. ' : '') + fmt(res.totalPrice)}${res.orderExtra ? ' (вкл. порошок RAL K7 от 1\u00A0500\u00A0₽)' : ''}</td></tr>
      </table>
      <div class="box">
        <strong>Чек-лист для плиточника перед монтажом:</strong>
        <ul>
          <li>Для стен из гипсокартона (ГКЛ) обязательно предусмотреть закладные из фанеры 10 мм или профиля в зоне крепления.</li>
          <li>Выставлять полки по лазерному уровню с минимальным уклоном 1–2 мм вперёд для идеального схода воды.</li>
          <li>${esc(res.construct.note)}</li>
          <li>При ручном сатинировании работать строго в монтажных перчатках из комплекта; не применять хлор и кислоты.</li>
        </ul>
      </div>
      <div class="ft">
        <span>${esc(brand.legalName || 'SGIB')} · ${esc(brand.phoneDisplay || '')} · ${esc(brand.email || '')}</span>
        <span>${esc(brand.address || '')}</span>
      </div>
      </body></html>`;

    window.__SGIB_LAST_PRINT_HTML = html;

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

    window.SGIB_APP.toast('Чертёж-задание для плиточника готов — сохраните как PDF в окне печати');
  }

  window.mountV3Calculator = function (rootEl, initOpts) {
    if (!rootEl) return;
    if (typeof activeMountCleanup === 'function') {
      activeMountCleanup();
      activeMountCleanup = null;
    }

    const state = createState();
    const opts = initOpts || {};

    if (opts.initialFinish && FINISHES[opts.initialFinish]) {
      state.finish = opts.initialFinish;
      if (!FINISHES[state.finish].urgentAllowed) state.urgent = false;
    }
    if (opts.initialRal) {
      const rawInit = String(opts.initialRal).trim();
      const normId = rawInit.toLowerCase();
      if (normId === 'custom') {
        state.finish = 'ral_custom';
        state.customRal = '';
        state.urgent = false;
      } else {
        const stdMatch = (window.SGIB_DATA && window.SGIB_DATA.ralColors || []).find(
          r => r.id !== 'custom' && r.id.toLowerCase() === normId
        );
        const freeHit = stdMatch ? { ralId: stdMatch.id } : findFreeBaseRal(rawInit);
        if (freeHit) {
          state.finish = 'powder';
          state.ralId = freeHit.ralId;
        } else {
          const m = lookupRalK7(rawInit);
          state.finish = 'ral_custom';
          state.customRal = m ? m.code : rawInit;
          state.urgent = false;
        }
      }
    }

    // Static outer layout: Left 48% Sticky Visual Showcase + Right 52% Clean 3-Step Form + Horizontal Upsell Strip below
    rootEl.innerHTML = `
      <div class="calc-root" id="calcV3Root">
        <div class="calc-layout">
          <aside class="calc-visual-col" id="calcVisualCol" aria-label="Просмотр и расчёт Полки В3">
            <div class="calc-view-tabs" role="tablist" aria-label="Режим отображения Полки В3">
              <button type="button" role="tab" class="calc-view-tab is-active" id="calcTabPhoto" data-view-mode="photo" aria-selected="true">
                Фото полки
              </button>
              <button type="button" role="tab" class="calc-view-tab" id="calcTabBlueprint" data-view-mode="blueprint" aria-selected="false">
                Чертёж ниши · <span class="tabular" id="calcTabDims">346×164 мм</span>
              </button>
            </div>
            <div class="calc-stage-host" id="calcStageHost"></div>
            <div class="calc-visual-body">
              <div class="calc-meta-strip tabular" id="calcMetaStrip"></div>
              <div id="calcAlerts"></div>
              <div class="calc-price-block tabular" id="calcPriceBlock"></div>
              <button type="button" class="btn btn--primary btn--block" id="calcAddCart"></button>
              <div id="calcEstimateNote"></div>
              <details class="calc-details" id="calcDetailsAccordion">
                <summary class="calc-details__summary">
                  <span>Подробная спецификация и чертёж для плиточника (PDF)</span>
                  <span class="calc-details__chev" aria-hidden="true">▾</span>
                </summary>
                <div class="calc-details__body" id="calcDetailsBody"></div>
              </details>
            </div>
          </aside>

          <div class="calc-steps-col" id="calcStepsCol"></div>
        </div>

        <div class="calc-upsell-strip" id="calcUpsellStrip"></div>
      </div>
    `;

    const calcRoot = rootEl.querySelector('#calcV3Root');
    const visualCol = rootEl.querySelector('#calcVisualCol');
    const stageHost = rootEl.querySelector('#calcStageHost');
    const tabPhotoBtn = rootEl.querySelector('#calcTabPhoto');
    const tabBlueprintBtn = rootEl.querySelector('#calcTabBlueprint');
    const tabDimsEl = rootEl.querySelector('#calcTabDims');
    const metaStripEl = rootEl.querySelector('#calcMetaStrip');
    const alertsEl = rootEl.querySelector('#calcAlerts');
    const priceBlockEl = rootEl.querySelector('#calcPriceBlock');
    const addCartBtn = rootEl.querySelector('#calcAddCart');
    const estimateNoteEl = rootEl.querySelector('#calcEstimateNote');
    const detailsBodyEl = rootEl.querySelector('#calcDetailsBody');
    const stepsCol = rootEl.querySelector('#calcStepsCol');
    const upsellStrip = rootEl.querySelector('#calcUpsellStrip');

    let stageRecolorReqId = 0;
    let upsellRecolorReqId = 0;
    let lastUpsellSig = null;
    let currentStageFullSrc = '';
    let currentStageCaption = '';
    let lastRenderedStageMode = '';

    // Mobile sticky bar visibility computed live from viewport geometry (handles instant/fast scroll past #calcAddCart)
    // Shown ONLY on mobile (<= 900px) while inside calculator AND #calcAddCart has scrolled off the top past the 68px sticky header
    let latestRes = compute(state);

    function syncMobileStickyBar(res) {
      if (res) latestRes = res;
      if (!rootEl.isConnected) {
        if (typeof activeMountCleanup === 'function') {
          activeMountCleanup();
          activeMountCleanup = null;
        }
        return;
      }
      const sticky = document.getElementById('mobileStickyBar');
      if (!sticky) return;

      const r = latestRes;
      sticky.classList.remove('mobile-sticky-bar--pdp');
      sticky.classList.add('mobile-sticky-bar--calc');

      const priceText = r.isPriceOnRequest
        ? 'По запросу'
        : (r.isEstimateOnly ? 'ориент. ' : '') + fmt(r.totalPrice);
      const subText = `Полка В3 · ${r.wProd} × ${r.dProd} мм${r.qty > 1 ? ` · за ${r.qty} шт.` : ''}`;

      const existingSub = sticky.querySelector('#stickyCalcSub');
      const existingPrice = sticky.querySelector('#stickyCalcPrice');
      if (existingSub && existingPrice) {
        existingSub.textContent = subText;
        existingPrice.textContent = priceText;
      } else {
        sticky.innerHTML = `
          <div class="tabular" style="min-width:0;">
            <div id="stickyCalcSub" style="font-size:12px; color:var(--ink-muted); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${esc(subText)}</div>
            <strong id="stickyCalcPrice" style="font-size:17px;">${priceText}</strong>
          </div>
          <button type="button" class="btn btn--primary btn--sm" id="stickyToCalcSummary">К итогу</button>
        `;
        const jumpBtn = sticky.querySelector('#stickyToCalcSummary');
        if (jumpBtn) {
          jumpBtn.addEventListener('click', () => {
            if (addCartBtn && addCartBtn.isConnected) {
              addCartBtn.scrollIntoView({ behavior: 'smooth', block: 'center' });
            } else {
              visualCol.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
          });
        }
      }

      const calcRect = calcRoot.getBoundingClientRect();
      const ctaRect = addCartBtn.getBoundingClientRect();
      const shouldShow = window.innerWidth <= 900
        && calcRect.bottom > 120
        && ctaRect.height > 0
        && ctaRect.bottom < 72;

      sticky.classList.toggle('is-active', shouldShow);
      document.body.classList.toggle('has-sticky-bar', shouldShow);
      document.body.classList.toggle('has-sticky-bar--calc', shouldShow);
    }

    let stickyRaf = 0;
    const scheduleStickySync = () => {
      if (stickyRaf) return;
      stickyRaf = requestAnimationFrame(() => {
        stickyRaf = 0;
        syncMobileStickyBar();
      });
    };

    let rootObserver = null;
    let ctaObserver = null;
    const onHashCleanup = () => {
      if (!rootEl.isConnected && typeof activeMountCleanup === 'function') {
        activeMountCleanup();
        activeMountCleanup = null;
      }
    };

    if (typeof IntersectionObserver === 'function') {
      rootObserver = new IntersectionObserver(() => {
        scheduleStickySync();
      }, { threshold: [0, 0.02] });
      rootObserver.observe(calcRoot);

      ctaObserver = new IntersectionObserver(() => {
        scheduleStickySync();
      }, { rootMargin: '-68px 0px 0px 0px', threshold: [0, 0.05] });
      ctaObserver.observe(addCartBtn);
    }
    window.addEventListener('scroll', scheduleStickySync, { passive: true });
    window.addEventListener('resize', scheduleStickySync, { passive: true });
    window.addEventListener('hashchange', onHashCleanup);

    activeMountCleanup = () => {
      if (stickyRaf) { cancelAnimationFrame(stickyRaf); stickyRaf = 0; }
      if (rootObserver) { rootObserver.disconnect(); rootObserver = null; }
      if (ctaObserver) { ctaObserver.disconnect(); ctaObserver = null; }
      window.removeEventListener('scroll', scheduleStickySync);
      window.removeEventListener('resize', scheduleStickySync);
      window.removeEventListener('hashchange', onHashCleanup);
      const sticky = document.getElementById('mobileStickyBar');
      if (sticky && sticky.classList.contains('mobile-sticky-bar--calc')) {
        sticky.classList.remove('is-active', 'mobile-sticky-bar--calc');
        document.body.classList.remove('has-sticky-bar', 'has-sticky-bar--calc');
      }
    };

    function openStageLightbox() {
      if (!currentStageFullSrc) return;
      if (window.SGIB_APP && typeof window.SGIB_APP.openLightbox === 'function') {
        window.SGIB_APP.openLightbox([{ src: currentStageFullSrc, caption: `Полка В3 · ${currentStageCaption}` }], 0);
      }
    }

    function normalizeNumericState() {
      const nQty = clamp(Math.round(Number(state.qty) || 1), 1, 10);
      const nTile = clamp(Math.round(Number(state.tTile) || 0), 0, 30);
      const nGlue = clamp(Math.round(Number(state.tGlue) || 0), 0, 20);
      state.qty = nQty;
      state.tTile = nTile;
      state.tGlue = nGlue;
      [['qty', nQty], ['tTile', nTile], ['tGlue', nGlue]].forEach(([k, v]) => {
        const el = stepsCol.querySelector(`[data-field="${k}"]`);
        if (el && el.value !== String(v)) el.value = v;
      });
      syncQtyControlsUI();
      updateTileLabelsUI();
    }

    function validateCustomRalOrWarn() {
      if (state.finish === 'ral_custom' && !state.customRal.trim()) {
        const inp = stepsCol.querySelector('[data-field="customRal"]');
        if (inp) {
          inp.classList.add('is-invalid');
          inp.focus();
        }
        window.SGIB_APP.toast('Укажите код цвета по каталогу RAL K7 (например: RAL 6016)');
        return false;
      }
      return true;
    }

    function syncQtyControlsUI() {
      stepsCol.querySelectorAll('[data-qty-pick]').forEach(btn => {
        const val = Number(btn.dataset.qtyPick);
        const on = state.qty === val;
        btn.classList.toggle('is-active', on);
        btn.setAttribute('aria-pressed', String(on));
      });
      const inp = stepsCol.querySelector('[data-field="qty"]');
      if (inp && document.activeElement !== inp) inp.value = state.qty;
      const decBtn = stepsCol.querySelector('#calcQtyDec');
      const incBtn = stepsCol.querySelector('#calcQtyInc');
      if (decBtn) decBtn.disabled = state.qty <= 1;
      if (incBtn) incBtn.disabled = state.qty >= 10;
    }

    function updateTileLabelsUI() {
      const tT = Math.max(0, Number(state.tTile) || 0);
      const tG = Math.max(0, Number(state.tGlue) || 0);
      const tot = tT + tG;
      const flushEl = stepsCol.querySelector('#calcFlushMm');
      if (flushEl) flushEl.textContent = `+${tot}\u00A0мм`;
      const spTile = stepsCol.querySelector('#calcSpoilerTile');
      const spGlue = stepsCol.querySelector('#calcSpoilerGlue');
      const spTot = stepsCol.querySelector('#calcSpoilerTotal');
      if (spTile) spTile.textContent = String(tT);
      if (spGlue) spGlue.textContent = String(tG);
      if (spTot) spTot.textContent = String(tot);
    }

    function updateCustomChipInForm() {
      const holder = stepsCol.querySelector('#calcRalLiveChip');
      if (!holder) return;
      const m = lookupRalK7(state.customRal);
      const fileHint = window.SGIB_RECOLOR && window.SGIB_RECOLOR.isFileProtocol()
        ? ' · локальный режим file://'
        : '';
      if (m) {
        holder.innerHTML = `<span class="ral-live-chip"><span class="ral-live-chip__dot" style="background:${m.hex};"></span><span><strong>${esc(m.code)}</strong> · ${esc(m.name)}${fileHint}</span></span>`;
      } else if (extractRalCodes(state.customRal).length) {
        holder.innerHTML = `<span class="ral-live-chip"><span>Код не найден в веере RAL Classic K7 (216 цветов) — проверьте номер или выберите из веера ниже</span></span>`;
      } else {
        holder.innerHTML = '';
      }
      const labelStrong = stepsCol.querySelector('#calcRalSelectedLabel');
      if (labelStrong && state.finish === 'ral_custom') {
        labelStrong.textContent = m
          ? `${m.code} · ${m.name}`
          : (state.customRal.trim() || 'Свой цвет по RAL K7');
      }
    }

    // Auto-switch to free standard powder when user picks or types one of the 6 free base RAL codes (P0 #1)
    function tryAutoSwitchFreeBaseRal(rawVal) {
      const hit = findFreeBaseRal(rawVal);
      if (!hit) return false;
      state.finish = 'powder';
      state.ralId = hit.ralId;
      state.customRal = '';
      state.fanOpen = false;
      state.baseRalSwitchNote = `RAL ${hit.digits} входит в 7 базовых цветов SGIB — без доплаты +1\u00A0500\u00A0₽ и без +5\u00A0дней!`;
      if (window.SGIB_APP && window.SGIB_APP.toast) {
        window.SGIB_APP.toast(state.baseRalSwitchNote);
      }
      renderSteps(`[data-ral="${hit.ralId}"]`);
      renderVisualAndUpsell();
      return true;
    }

    function renderStage(res) {
      tabPhotoBtn.classList.toggle('is-active', state.viewMode === 'photo');
      tabPhotoBtn.setAttribute('aria-selected', String(state.viewMode === 'photo'));
      tabBlueprintBtn.classList.toggle('is-active', state.viewMode === 'blueprint');
      tabBlueprintBtn.setAttribute('aria-selected', String(state.viewMode === 'blueprint'));
      tabDimsEl.textContent = `${res.wProd}×${res.dProd}\u00A0мм`;

      currentStageCaption = res.stageCaption;

      if (state.viewMode === 'blueprint') {
        lastRenderedStageMode = 'blueprint';
        stageHost.innerHTML = `
          <div class="calc-stage calc-stage--blueprint">
            <div class="calc-stage__bp-head">
              <span>Вид сверху · ${esc(res.construct.shortName)}</span>
              <span class="tabular">${res.wProd} × ${res.dProd}\u00A0мм</span>
            </div>
            ${renderLiveBlueprintSvg(state, res)}
            ${renderBlueprintLegendHtml(state, res)}
          </div>
        `;
        return;
      }

      // Photo mode: avoid tearing down DOM if already in photo mode (zero flicker while typing dimensions!)
      let stageEl = stageHost.querySelector('.calc-stage--photo');
      let imgEl = stageHost.querySelector('#calcStageImg');
      let capEl = stageHost.querySelector('#calcStageCap');

      if (!stageEl || !imgEl || lastRenderedStageMode !== 'photo') {
        lastRenderedStageMode = 'photo';
        stageHost.innerHTML = `
          <div class="calc-stage calc-stage--photo" id="calcPhotoStage" title="Нажмите, чтобы увеличить фото во весь экран">
            <img id="calcStageImg" src="${esc(res.stageImg)}" alt="Полка В3 — ${esc(res.stageCaption)}">
            <div class="calc-stage__shimmer" aria-hidden="true"></div>
            <button type="button" class="pdp-zoom-btn" id="calcZoomBtn" aria-label="Увеличить фото во весь экран">⊕ Увеличить</button>
            <div class="calc-stage__cap" id="calcStageCap">${esc(res.stageCaption)}</div>
          </div>
        `;
        stageEl = stageHost.querySelector('#calcPhotoStage');
        imgEl = stageHost.querySelector('#calcStageImg');
        capEl = stageHost.querySelector('#calcStageCap');
        const zoomBtn = stageHost.querySelector('#calcZoomBtn');

        stageEl.addEventListener('click', openStageLightbox);
        if (zoomBtn) {
          zoomBtn.addEventListener('click', e => {
            e.stopPropagation();
            openStageLightbox();
          });
        }
        currentStageFullSrc = res.stageImg;
      }

      if (capEl) capEl.textContent = res.stageCaption;

      if (res.needsAsyncRecolor && res.customMatch && window.SGIB_RECOLOR) {
        const wantedHex = res.customMatch.hex;
        const reqId = ++stageRecolorReqId;
        stageEl.classList.add('is-recoloring');
        window.SGIB_RECOLOR.render('v3', wantedHex, { thumb: false }).then(fullUrl => {
          if (reqId !== stageRecolorReqId) return;
          if (stageEl && stageEl.isConnected) stageEl.classList.remove('is-recoloring');
          if (!fullUrl || state.finish !== 'ral_custom') return;
          const curM = lookupRalK7(state.customRal);
          if (!curM || curM.hex !== wantedHex) return;
          currentStageFullSrc = fullUrl;
          if (imgEl && imgEl.isConnected && imgEl.getAttribute('src') !== fullUrl) {
            imgEl.src = fullUrl;
            imgEl.alt = `Полка В3 — ${res.stageCaption}`;
          }
        }).catch(() => {
          if (reqId !== stageRecolorReqId) return;
          if (stageEl && stageEl.isConnected) stageEl.classList.remove('is-recoloring');
        });
      } else {
        stageRecolorReqId++;
        stageEl.classList.remove('is-recoloring');
        currentStageFullSrc = res.stageImg;
        if (imgEl && imgEl.getAttribute('src') !== res.stageImg) {
          imgEl.src = res.stageImg;
          imgEl.alt = `Полка В3 — ${res.stageCaption}`;
        }
      }
    }

    function renderUpsellStrip(res) {
      const isPowder = state.finish === 'powder';
      const isCustomRal = state.finish === 'ral_custom';
      const canMatchUpsell = isPowder || isCustomRal;

      const upsellSig = canMatchUpsell
        ? `${state.finish}|${isPowder ? state.ralId : (res.customMatch ? res.customMatch.digits : state.customRal.trim())}`
        : 'non_powder';
      if (upsellSig === lastUpsellSig) return;
      lastUpsellSig = upsellSig;

      const pHolder1 = window.SGIB_DATA.products.find(p => p.id === 'holder-1');
      const pV4 = window.SGIB_DATA.products.find(p => p.id === 'v4');

      if (!canMatchUpsell) {
        upsellStrip.innerHTML = `
          <div class="calc-upsell-note">
            <div>
              <strong>Аксессуары в комплект:</strong> Держатель бумаги #1 и Полка В4 выпускаются в порошковом окрашивании — их можно подобрать в контрастном или нейтральном оттенке RAL в каталоге для ванной.
            </div>
            <a href="#/catalog/vannaya" class="btn btn--outline btn--sm">Каталог для ванной →</a>
          </div>
        `;
        return;
      }

      const upsellColorLabel = isPowder
        ? `${res.ralObj.code} (${res.ralObj.name})`
        : (res.customMatch ? `${res.customMatch.code} (${res.customMatch.name})` : (state.customRal.trim() || 'выбранный RAL K7'));

      const upsellItems = [pHolder1, pV4].filter(Boolean);
      const hexForRecolor = (isCustomRal && res.customMatch) ? res.customMatch.hex : null;

      upsellStrip.innerHTML = `
        <div class="calc-upsell-strip__head">
          <div>
            <div class="calc-upsell-strip__title">Добавить аксессуары в том же цвете (${esc(upsellColorLabel)})</div>
            <div class="calc-upsell-strip__sub">Красим в одну партию с Полкой В3 — точное совпадение оттенка без повторной закупки порошка.</div>
          </div>
        </div>
        <div class="calc-upsell-grid">
          ${upsellItems.map(prod => {
            let thumbSrc = (isPowder && prod.colorImages && prod.colorImages[state.ralId])
              ? prod.colorImages[state.ralId]
              : (prod.colorImages && prod.colorImages.ral7037) || prod.gallery[0].src;
            if (hexForRecolor && window.SGIB_RECOLOR) {
              const cached = window.SGIB_RECOLOR.getCached(prod.id, hexForRecolor, true);
              if (cached) thumbSrc = cached;
            }
            return `
              <div class="calc-upsell-card">
                <div class="calc-upsell-card__thumb">
                  <img src="${esc(thumbSrc)}" alt="${esc(prod.shortTitle)}" data-upsell-img="${prod.id}">
                </div>
                <div class="calc-upsell-card__info">
                  <div class="calc-upsell-card__name">${esc(prod.shortTitle)}</div>
                  <div class="calc-upsell-card__meta tabular">${esc(prod.dims)}</div>
                  <div class="calc-upsell-card__price tabular">${fmt(prod.price)}</div>
                </div>
                <button type="button" class="btn btn--outline btn--sm" data-upsell="${prod.id}">+ Добавить</button>
              </div>
            `;
          }).join('')}
        </div>
      `;

      // Render live recolored thumbnails for upsell cards when Custom RAL K7 matches a code
      if (hexForRecolor && window.SGIB_RECOLOR && !window.SGIB_RECOLOR.isFileProtocol()) {
        const uReq = ++upsellRecolorReqId;
        upsellItems.forEach(prod => {
          if (window.SGIB_RECOLOR.getCached(prod.id, hexForRecolor, true)) return;
          window.SGIB_RECOLOR.render(prod.id, hexForRecolor, { thumb: true }).then(thumbUrl => {
            if (uReq !== upsellRecolorReqId || !thumbUrl) return;
            const img = upsellStrip.querySelector(`[data-upsell-img="${prod.id}"]`);
            if (img && img.isConnected) img.src = thumbUrl;
          }).catch(() => {});
        });
      }

      upsellStrip.querySelectorAll('[data-upsell]').forEach(btn => {
        btn.addEventListener('click', () => {
          if (isCustomRal && !validateCustomRalOrWarn()) return;
          const prod = upsellItems.find(p => p.id === btn.dataset.upsell);
          if (!prod) return;

          const ralNormKey = isCustomRal ? normalizeRalKey(state.customRal) : '';
          const uColorKey = isCustomRal ? `custom_${ralNormKey}` : state.ralId;
          const extraKey = (prod.extraOptions || []).map(g => `${g.id}0`).join('-');
          const unifiedKey = `${prod.id}-0-0-${extraKey}-${uColorKey}-false`;
          const uOpts = [`Габариты: ${prod.dims}`];
          (prod.extraOptions || []).forEach(g => {
            const v = g.values && g.values[0];
            if (v) uOpts.push(`${g.label.split(' (')[0]}: ${v.label}`);
          });
          uOpts.push(isCustomRal
            ? `Цвет: Свой RAL\u00A0K7 (${state.customRal.trim()}) · +5 раб. дн., порошок от +1\u00A0500\u00A0₽`
            : `Цвет: ${res.ralObj.code} · ${res.ralObj.name}`);

          const pushItem = imgUrl => {
            window.SGIB_APP.addToCart({
              key: unifiedKey,
              sku: prod.sku,
              name: prod.shortTitle,
              price: prod.price,
              isEstimateOnly: isCustomRal,
              orderExtra: isCustomRal ? 1500 : 0,
              customRalKey: ralNormKey,
              mirror: false,
              qty: 1,
              img: imgUrl,
              options: uOpts
            }, { silentOpen: true });
          };

          if (isCustomRal && hexForRecolor && window.SGIB_RECOLOR && !window.SGIB_RECOLOR.isFileProtocol()) {
            const cached = window.SGIB_RECOLOR.getCached(prod.id, hexForRecolor, true);
            if (cached) {
              pushItem(cached);
            } else {
              window.SGIB_RECOLOR.render(prod.id, hexForRecolor, { thumb: true }).then(thumbUrl => {
                pushItem(thumbUrl || prod.gallery[0].src);
              }).catch(() => {
                pushItem(prod.gallery[0].src);
              });
            }
          } else {
            const uImg = (isPowder && prod.colorImages && prod.colorImages[state.ralId])
              ? prod.colorImages[state.ralId]
              : prod.gallery[0].src;
            pushItem(uImg);
          }
        });
      });
    }

    function renderVisualAndUpsell() {
      const res = compute(state);
      renderStage(res);

      // Compact metadata strip
      metaStripEl.innerHTML = `
        <span class="calc-meta-chip"><strong>${esc(res.construct.shortName)}</strong></span>
        <span class="calc-meta-chip">${res.wProd} × ${res.dProd}\u00A0мм</span>
        <span class="calc-meta-chip">AISI 304 · ${res.steelMm}\u00A0мм</span>
        <span class="calc-meta-chip">${pluralDays(res.leadDays)}${res.urgentEffective ? ' (срочно)' : ''}</span>
      `;

      // Errors / Smart warnings + 1-click switch
      let alertsHtml = '';
      if (res.errors.length) {
        alertsHtml += `<div class="alert-box alert-box--error">${res.errors.map(esc).join('<br>')}</div>`;
      }
      if (res.warnings.length) {
        alertsHtml += `
          <div class="alert-box">
            <div>${res.warnings.map(esc).join('<br>')}</div>
            ${res.switchSuggestion ? `<div><button type="button" class="btn btn--sm btn--primary" data-switch="${res.switchSuggestion.target}">${esc(res.switchSuggestion.label)}</button></div>` : ''}
          </div>
        `;
      }
      alertsEl.innerHTML = alertsHtml;
      alertsEl.style.display = alertsHtml ? '' : 'none';

      alertsEl.querySelectorAll('[data-switch]').forEach(btn => {
        btn.addEventListener('click', () => {
          if (state.repairStage !== 'rough') return;
          state.construct = btn.dataset.switch;
          renderSteps(`[data-construct="${state.construct}"]`);
          renderVisualAndUpsell();
        });
      });

      // Clean price block with explicit "за N шт." inline whenever qty > 1
      let mainPriceHtml = '';
      let inlineQtyHtml = '';
      let extraLineHtml = '';
      if (res.isPriceOnRequest) {
        mainPriceHtml = 'По запросу';
        if (res.qty > 1) inlineQtyHtml = `<span class="calc-price-qty">за ${res.qty}\u00A0шт.</span>`;
      } else if (res.orderExtra > 0) {
        const prefixItems = (res.isOversizePrice || state.construct === 'plate') ? 'ориент. ' : '';
        mainPriceHtml = prefixItems + fmt(res.itemsSubtotal);
        if (res.qty > 1) {
          inlineQtyHtml = `<span class="calc-price-qty">за ${res.qty}\u00A0шт. · ${fmt(res.unitPrice)}/шт.</span>`;
        }
        extraLineHtml = `<div class="calc-price-extra">+ закупка порошка от\u00A0${fmt(res.orderExtra)} · итого ориент. ${fmt(res.totalPrice)}</div>`;
      } else {
        mainPriceHtml = (res.isEstimateOnly ? 'ориент. ' : '') + fmt(res.totalPrice);
        if (res.qty > 1) {
          inlineQtyHtml = `<span class="calc-price-qty">за ${res.qty}\u00A0шт. · ${fmt(res.unitPrice)}/шт.</span>`;
        }
      }

      priceBlockEl.innerHTML = `
        <div class="calc-price-main">
          <div class="calc-price-row-inline">
            <span class="calc-total__price">${mainPriceHtml}</span>
            ${inlineQtyHtml}
          </div>
          ${extraLineHtml}
        </div>
        <div class="calc-price-delivery">
          доставка отдельно<br>СДЭК · Яндекс · самовывоз
        </div>
      `;

      // Primary CTA
      addCartBtn.disabled = res.errors.length > 0;
      if (res.isCustomReview) {
        addCartBtn.textContent = 'Отправить на расчёт';
      } else if (res.orderExtra > 0) {
        addCartBtn.textContent = `В корзину · ориент. ${fmt(res.totalPrice)}`;
      } else {
        addCartBtn.textContent = `В корзину · ${res.isEstimateOnly ? 'ориент. ' : ''}${fmt(res.totalPrice)}`;
      }

      // Estimate note (concise)
      estimateNoteEl.innerHTML = (res.isEstimateOnly || res.isPriceOnRequest)
        ? `
          <div class="calc-total__note">
            Точную стоимость нестандартных габаритов, матования или заказного порошка RAL K7 инженер подтвердит до оплаты.
          </div>
          <div class="review-note">
            <strong>Для согласования с Марией:</strong> уточнить сетку цен свыше 400×200 мм, прайс матования и доплаты RAL K7 (от 1\u00A0500\u00A0₽ по счёту цеха).
          </div>
        `
        : '';
      estimateNoteEl.style.display = estimateNoteEl.innerHTML ? '' : 'none';

      // Details accordion body (spec breakdown + copy + print PDF)
      detailsBodyEl.innerHTML = `
        <div class="alert-box alert-box--info" style="font-size:12px;">
          <strong>Техническое примечание:</strong> ${esc(res.construct.note)}
        </div>
        <div class="spec-rows tabular">
          <div class="spec-row"><span>Чистый размер полки (Ш × Г)</span><span>${res.wProd} × ${res.dProd}\u00A0мм</span></div>
          <div class="spec-row"><span>Расчёт ширины</span><span style="font-weight:400; max-width:240px;">${esc(res.formulaText)}</span></div>
          <div class="spec-row"><span>Расчёт глубины</span><span style="font-weight:400; max-width:240px;">${esc(res.depthNote)}</span></div>
          <div class="spec-row"><span>Покрытие и цвет</span><span>${esc(res.finishSummaryPlain)}</span></div>
          <div class="spec-row"><span>Сталь и толщина</span><span>AISI 304 · ${res.steelMm}\u00A0мм</span></div>
          <div class="spec-row"><span>Стенка крепления</span><span>${esc(res.wallH)}</span></div>
          <div class="spec-row"><span>Количество</span><span>${res.qty}\u00A0шт.${res.isPriceOnRequest ? '' : ' × ' + fmt(res.unitPrice)}</span></div>
          ${res.orderExtra ? `<div class="spec-row"><span>Закупка порошка RAL K7</span><span>от +${fmt(res.orderExtra)} на заказ</span></div>` : ''}
          <div class="spec-row"><span>Срок производства</span><span>${pluralDays(res.leadDays)}${res.urgentEffective ? ' (срочно)' : ''}</span></div>
          <div class="spec-row"><span>Комплектация</span><span>Саморезы${state.finish === 'satin' || state.finish === 'titanium' ? ' + перчатки' : ''}</span></div>
        </div>
        <div class="calc-details__actions">
          <button type="button" class="btn btn--outline btn--sm btn--block" id="calcCopyTg" ${res.errors.length ? 'disabled' : ''}>
            Скопировать спецификацию для менеджера
          </button>
          <button type="button" class="btn btn--outline btn--sm btn--block" id="calcPrintSheet" ${res.errors.length ? 'disabled' : ''}>
            Чертёж-задание плиточнику (PDF / печать)
          </button>
        </div>
      `;

      const copyBtn = detailsBodyEl.querySelector('#calcCopyTg');
      if (copyBtn) {
        copyBtn.addEventListener('click', () => {
          if (!validateCustomRalOrWarn()) return;
          normalizeNumericState();
          const curRes = compute(state);
          if (curRes.errors.length) { renderVisualAndUpsell(); return; }
          const text = [
            'Запрос расчёта SGIB Полка В3:',
            `• Стадия ремонта: ${state.repairStage === 'rough' ? 'Черновая ниша' : (state.repairStage === 'sides_tiled' ? 'Боковые в плитке, задняя черновая' : 'Плитка на всех стенах')}`,
            `• Конструктив: ${curRes.construct.name}`,
            curRes.tileParticipates
              ? `• Ниша: ${state.wNiche}×${state.dNiche} мм (плитка+клей ${curRes.tTotal} мм)`
              : `• Ниша: ${state.wNiche}×${state.dNiche} мм`,
            `• Чистый размер полки: ${curRes.wProd}×${curRes.dProd} мм (сталь AISI 304, ${curRes.steelMm} мм)`,
            `• Расчёт глубины: ${curRes.depthNote}`,
            `• Покрытие: ${curRes.finishSummaryPlain}`,
            `• Количество: ${curRes.qty} шт.`,
            `• Срок: ${pluralDays(curRes.leadDays)}${curRes.urgentEffective ? ' (СРОЧНО +30%)' : ''}`,
            `• Стоимость: ${curRes.isPriceOnRequest ? 'по запросу' : (curRes.isEstimateOnly ? 'ориент. ' : '') + fmt(curRes.totalPrice)}${curRes.orderExtra ? ' (вкл. ориентир закупки порошка от 1\u00A0500\u00A0₽)' : ''}`
          ].join('\n');
          window.SGIB_APP.copyText(text, 'Спецификация скопирована — готова к отправке менеджеру');
        });
      }

      const printBtn = detailsBodyEl.querySelector('#calcPrintSheet');
      if (printBtn) {
        printBtn.addEventListener('click', () => {
          if (!validateCustomRalOrWarn()) return;
          normalizeNumericState();
          const curRes = compute(state);
          if (curRes.errors.length) { renderVisualAndUpsell(); return; }
          printTilerSheet(state, curRes);
        });
      }

      renderUpsellStrip(res);
      syncMobileStickyBar(res);
    }

    // Bind static left-column controls ONCE
    [tabPhotoBtn, tabBlueprintBtn].forEach(tb => {
      tb.addEventListener('click', () => {
        const mode = tb.dataset.viewMode;
        if (state.viewMode === mode) return;
        state.viewMode = mode;
        renderStage(compute(state));
      });
    });

    addCartBtn.addEventListener('click', () => {
      if (!validateCustomRalOrWarn()) return;
      normalizeNumericState();
      const curRes = compute(state);
      if (curRes.errors.length) {
        renderVisualAndUpsell();
        return;
      }
      const ralNormKey = state.finish === 'ral_custom' ? normalizeRalKey(state.customRal) : '';
      const customKey = state.finish === 'ral_custom' ? ralNormKey : state.ralId;
      const itemOpts = [
        curRes.tileParticipates
          ? `Ниша: ${state.wNiche}×${state.dNiche} мм (плитка+клей ${curRes.tTotal} мм)`
          : `Ниша: ${state.wNiche}×${state.dNiche} мм`,
        `Чистый размер: ${curRes.wProd}×${curRes.dProd} мм · сталь AISI 304 (${curRes.steelMm} мм)`,
        curRes.depthNote.startsWith('Глубина:') ? curRes.depthNote : `Глубина: ${curRes.depthNote}`,
        `Покрытие: ${curRes.finishSummaryPlain}`,
        `Срок: ${curRes.urgentEffective ? 'Срочно 7 раб. дн. (+30%)' : pluralDays(curRes.leadDays)}`
      ];
      if (curRes.orderExtra) {
        itemOpts.push(`Индивидуальный порошок RAL K7: от +${fmt(curRes.orderExtra)} на заказ`);
      }
      if (curRes.isEstimateOnly && !curRes.isPriceOnRequest) {
        itemOpts.push('Ориентировочный расчёт — инженер подтвердит точную цену до оплаты');
      }

      const pushToCart = imgUrl => {
        window.SGIB_APP.addToCart({
          key: `v3-${state.construct}-${curRes.wProd}x${curRes.dProd}-${state.finish}-${customKey}-${curRes.urgentEffective}`,
          sku: `SG-BN-V3-${curRes.construct.code}-${curRes.wProd}x${curRes.dProd}`,
          name: `Полка В3 (${curRes.construct.shortName}, ${curRes.wProd}×${curRes.dProd} мм)`,
          price: curRes.unitPrice,
          priceOnRequest: curRes.isPriceOnRequest,
          isEstimateOnly: curRes.isEstimateOnly,
          orderExtra: curRes.orderExtra,
          customRalKey: ralNormKey,
          orderExtraLabel: curRes.orderExtra ? 'Закупка порошка RAL K7 (от 1\u00A0500\u00A0₽, по счёту цеха)' : '',
          qty: curRes.qty,
          img: imgUrl,
          options: itemOpts
        });
      };

      // Use lightweight thumb for cart thumbnail when custom RAL is selected
      if (state.finish === 'ral_custom' && curRes.customMatch && window.SGIB_RECOLOR && !window.SGIB_RECOLOR.isFileProtocol()) {
        const cachedThumb = window.SGIB_RECOLOR.getCached('v3', curRes.customMatch.hex, true);
        if (cachedThumb) {
          pushToCart(cachedThumb);
        } else {
          window.SGIB_RECOLOR.render('v3', curRes.customMatch.hex, { thumb: true }).then(thumbUrl => {
            pushToCart(thumbUrl || curRes.cartThumbImg);
          });
        }
      } else {
        pushToCart(curRes.cartThumbImg);
      }
    });

    function renderSteps(focusSelector) {
      const res = compute(state);
      const base4 = window.SGIB_DATA.ralColors.filter(r => r.group === 'base');
      const golds3 = window.SGIB_DATA.ralColors.filter(r => r.group === 'gold');
      const customObj = window.SGIB_DATA.ralColors.find(r => r.group === 'custom');
      const isPowderFamily = state.finish === 'powder' || state.finish === 'ral_custom';
      const isCustomRal = state.finish === 'ral_custom';
      const urgentAllowed = res.finish.urgentAllowed;

      const selectedColorLabel = isCustomRal
        ? (res.customMatch ? `${res.customMatch.code} · ${res.customMatch.name}` : 'Свой цвет по RAL K7')
        : `${res.ralObj.code} · ${res.ralObj.name}`;

      // Smart tile/glue/flush/rearGap block — ZERO dead inputs!
      let geomExtrasHtml = '';
      if (state.construct === 'g' && state.repairStage === 'rough') {
        geomExtrasHtml = `
          <details class="calc-inline-spoiler" id="calcTileSpoiler" ${state.tileSpoilerOpen ? 'open' : ''}>
            <summary class="calc-inline-spoiler__sum">
              <span>Учтены плитка <strong id="calcSpoilerTile">${state.tTile}</strong>\u00A0мм + клей <strong id="calcSpoilerGlue">${state.tGlue}</strong>\u00A0мм (итого <strong id="calcSpoilerTotal">${res.tTotal}</strong>\u00A0мм) · <u>Изменить</u></span>
              <span class="calc-inline-spoiler__chev" aria-hidden="true">▾</span>
            </summary>
            <div class="field-grid calc-inline-spoiler__body">
              <label class="field">
                <span class="field__label">Толщина плитки, мм</span>
                <input class="field__input tabular" type="number" inputmode="numeric" min="0" max="30" step="1" value="${state.tTile}" data-field="tTile">
              </label>
              <label class="field">
                <span class="field__label">Слой клея, мм</span>
                <input class="field__input tabular" type="number" inputmode="numeric" min="0" max="20" step="1" value="${state.tGlue}" data-field="tGlue">
              </label>
            </div>
          </details>
          <label class="check-row" style="margin-top:12px;">
            <input type="checkbox" data-check="flushFront" ${state.flushFront ? 'checked' : ''}>
            <span>Выступ полки вровень с лицевой плиткой (<span id="calcFlushMm" class="tabular">+${res.tTotal}\u00A0мм</span> к глубине)</span>
          </label>
        `;
      } else if (state.construct === 'g' && state.repairStage === 'sides_tiled') {
        geomExtrasHtml = `
          <label class="check-row" style="margin-top:12px;">
            <input type="checkbox" data-check="flushFront" ${state.flushFront ? 'checked' : ''}>
            <span>Выступ полки вровень с лицевой плиткой (<span id="calcFlushMm" class="tabular">+${res.tTotal}\u00A0мм</span> к глубине)</span>
          </label>
          ${state.flushFront ? `
            <details class="calc-inline-spoiler" id="calcTileSpoiler" ${state.tileSpoilerOpen ? 'open' : ''}>
              <summary class="calc-inline-spoiler__sum">
                <span>Лицевая плитка <strong id="calcSpoilerTile">${state.tTile}</strong>\u00A0мм + клей <strong id="calcSpoilerGlue">${state.tGlue}</strong>\u00A0мм (итого <strong id="calcSpoilerTotal">${res.tTotal}</strong>\u00A0мм) · <u>Изменить</u></span>
                <span class="calc-inline-spoiler__chev" aria-hidden="true">▾</span>
              </summary>
              <div class="field-grid calc-inline-spoiler__body">
                <label class="field">
                  <span class="field__label">Толщина плитки, мм</span>
                  <input class="field__input tabular" type="number" inputmode="numeric" min="0" max="30" step="1" value="${state.tTile}" data-field="tTile">
                </label>
                <label class="field">
                  <span class="field__label">Слой клея, мм</span>
                  <input class="field__input tabular" type="number" inputmode="numeric" min="0" max="20" step="1" value="${state.tGlue}" data-field="tGlue">
                </label>
              </div>
            </details>
          ` : ''}
        `;
      } else if (state.construct === 'p' || state.construct === 'plate') {
        geomExtrasHtml = `
          <label class="check-row" style="margin-top:12px;">
            <input type="checkbox" data-check="rearGap" ${state.rearGap ? 'checked' : ''}>
            <span>${state.construct === 'plate' ? 'Задний зазор 5 мм для слива воды (опора в боковые швы)' : 'Задний зазор 5 мм для слива воды'}</span>
          </label>
        `;
      } else {
        geomExtrasHtml = `
          <div class="field__hint" style="margin-top:10px;">
            Замер строго по ГКЛ (гипсокартону) / штукатурке до плитки — плитка укладывается на все 3 стены поверх полки.
          </div>
        `;
      }

      stepsCol.innerHTML = `
        <!-- ШАГ 1: ПОКРЫТИЕ И ЦВЕТ -->
        <section class="calc-step">
          <div class="calc-step__head">
            <h3 class="calc-step__title">Шаг 1. Покрытие и цвет</h3>
            <span class="calc-step__num tabular">01 / 03</span>
          </div>

          <div class="calc-finish-grid">
            ${FINISH_CARDS.map(fid => {
              const f = FINISHES[fid];
              const isAct = fid === 'powder' ? isPowderFamily : state.finish === fid;
              const priceStr = f.priceOnRequest
                ? 'по запросу'
                : f.fixedBase
                  ? `от ${fmt(f.fixedBase)}`
                  : `от ${fmt(res.construct.basePrice)}`;
              return `
                <button type="button" class="finish-opt ${isAct ? 'is-active' : ''}" aria-pressed="${isAct}" data-finish="${fid}">
                  <div class="finish-opt__title">${esc(f.label)}</div>
                  <div class="finish-opt__sub tabular">${priceStr} · ${pluralDays(f.days)}</div>
                </button>
              `;
            }).join('')}
          </div>

          ${isPowderFamily ? `
            <div class="opt-group" style="margin-top:14px;">
              <div class="opt-group__label">
                <span>Цвет порошкового муара:</span>
                <strong id="calcRalSelectedLabel">${esc(selectedColorLabel)}</strong>
              </div>
              <div class="swatch-row" role="group" aria-label="Выбор цвета порошкового окрашивания">
                ${base4.map(s => `
                  <button type="button"
                    class="swatch swatch--lg ${s.light ? 'swatch--light' : ''} ${!isCustomRal && state.ralId === s.id ? 'is-active' : ''}"
                    style="background:${s.hex};"
                    title="${esc(s.code)} · ${esc(s.name)}"
                    aria-label="${esc(s.code)} ${esc(s.name)}"
                    aria-pressed="${!isCustomRal && state.ralId === s.id}"
                    data-ral="${s.id}">
                  </button>
                `).join('')}
                <span class="swatch-divider" aria-hidden="true"></span>
                ${golds3.map(s => `
                  <button type="button"
                    class="swatch swatch--lg ${!isCustomRal && state.ralId === s.id ? 'is-active' : ''}"
                    style="background:${s.hex};"
                    title="${esc(s.code)} · ${esc(s.name)}"
                    aria-label="${esc(s.code)} ${esc(s.name)}"
                    aria-pressed="${!isCustomRal && state.ralId === s.id}"
                    data-ral="${s.id}">
                  </button>
                `).join('')}
                <span class="swatch-divider" aria-hidden="true"></span>
                <button type="button"
                  class="swatch swatch--lg swatch--custom ${isCustomRal ? 'is-active' : ''}"
                  title="${esc(customObj ? customObj.code + ' · ' + customObj.name : 'Свой цвет по RAL K7')}"
                  aria-label="Свой цвет из 216 оттенков RAL K7"
                  aria-pressed="${isCustomRal}"
                  data-ral="custom">
                </button>
              </div>

              ${state.baseRalSwitchNote ? `
                <div class="calc-hint-ok" role="status">${esc(state.baseRalSwitchNote)}</div>
              ` : ''}

              ${!isCustomRal && res.ralObj.isMetallic ? `
                <span class="field__hint">Металлик и перламутр меняют оттенок в зависимости от освещения — точный тон сверяйте по физическому вееру SGIB.</span>
              ` : ''}

              ${isCustomRal ? `
                <div class="calc-custom-ral-box">
                  <label for="calcCustomRalInput" class="field__label">Код цвета по каталогу RAL Classic K7 (по NCS не красим) *</label>
                  <input id="calcCustomRalInput" class="field__input" type="text" placeholder="Код RAL K7, например: RAL 6016" value="${esc(state.customRal)}" data-field="customRal">
                  <div id="calcRalLiveChip"></div>
                  <div class="ral-fan-wrap">
                    <button type="button" class="ral-fan-toggle ral-fan-toggle--light" id="calcRalFanBtn" aria-expanded="${state.fanOpen ? 'true' : 'false'}" aria-controls="calcRalFanPanel">
                      <span>Выбрать из веера RAL K7 (216 цветов)</span>
                      <span class="ral-fan-toggle__chev" aria-hidden="true">▾</span>
                    </button>
                    <div class="ral-fan-panel ${state.fanOpen ? 'is-open' : ''}" id="calcRalFanPanel"></div>
                  </div>
                  <span class="field__hint">Закупка порошка под заказ: +5 раб. дн., от 1\u00A0500\u00A0₽ на весь объём заказа. 6 базовых оттенков RAL отмечены точкой и доступны без доплаты.</span>
                </div>
              ` : ''}
            </div>
          ` : ''}
        </section>

        <!-- ШАГ 2: РАЗМЕРЫ НИШИ И СТАДИЯ РЕМОНТА -->
        <section class="calc-step">
          <div class="calc-step__head">
            <h3 class="calc-step__title">Шаг 2. Размеры ниши и стадия ремонта</h3>
            <span class="calc-step__num tabular">02 / 03</span>
          </div>

          <div class="seg-toggle" role="group" aria-label="Стадия ремонта ниши">
            <button type="button" class="seg-toggle__btn ${state.repairStage === 'rough' ? 'is-active' : ''}" aria-pressed="${state.repairStage === 'rough'}" data-stage="rough">
              Черновая ниша<br><span class="seg-toggle__sub">плитка ещё не уложена</span>
            </button>
            <button type="button" class="seg-toggle__btn ${state.repairStage === 'sides_tiled' ? 'is-active' : ''}" aria-pressed="${state.repairStage === 'sides_tiled'}" data-stage="sides_tiled">
              Боковые в плитке<br><span class="seg-toggle__sub">задняя ещё черновая</span>
            </button>
            <button type="button" class="seg-toggle__btn ${state.repairStage === 'all_tiled' ? 'is-active' : ''}" aria-pressed="${state.repairStage === 'all_tiled'}" data-stage="all_tiled">
              Все стены в плитке<br><span class="seg-toggle__sub">ремонт завершён</span>
            </button>
          </div>

          ${state.repairStage === 'all_tiled' ? `
            <div class="alert-box" style="margin-bottom:14px;">
              <div>
                <strong>Скрытый монтаж Г-, П-профиля и 3 стенок под плитку на готовую стену невозможен.</strong>
                Для установки поверх керамогранита рекомендуем накладную <strong>Полку В2 со скрытым крепежом</strong> — либо Пластину в существующий межплиточный шов.
              </div>
              <div>
                <a href="#/product/v2" class="btn btn--sm btn--primary">Открыть Полку В2 (поверх плитки) →</a>
              </div>
            </div>
          ` : ''}

          <div class="field-grid">
            <label class="field">
              <span class="field__label">Ширина ниши, мм</span>
              <input class="field__input tabular" type="number" inputmode="numeric" min="120" max="1400" step="1" data-field="wNiche" value="${state.wNiche}">
              <span class="field__hint">${state.construct === 'u3' || state.construct === 'p' ? 'По ГКЛ / штукатурке ДО плитки' : (state.repairStage !== 'rough' ? 'Чистовая между боковыми плитками' : 'Черновая между стенами до плитки')}</span>
            </label>
            <label class="field">
              <span class="field__label">Глубина ниши, мм</span>
              <input class="field__input tabular" type="number" inputmode="numeric" min="80" max="350" step="1" data-field="dNiche" value="${state.dNiche}">
              <span class="field__hint">Лимит конструктива: до ${res.construct.maxD}\u00A0мм</span>
            </label>
          </div>

          ${geomExtrasHtml}

          <div class="calc-construct-block">
            <div class="field__label" style="margin-bottom:8px;">Конструктив полки (подобран под стадию ремонта)</div>
            <div class="construct-pills-grid">
              ${Object.values(CONSTRUCTS).map(c => {
                const disabled = isConstructDisabled(state, c);
                const active = state.construct === c.id;
                const reason = disabledReasonForConstruct(state, c);
                return `
                  <button type="button"
                    class="construct-pill ${active ? 'is-active' : ''} ${disabled ? 'is-disabled' : ''}"
                    aria-pressed="${active}"
                    data-construct="${c.id}" ${disabled ? 'disabled' : ''}>
                    <div class="construct-pill__top">
                      <span class="construct-pill__svg">${MINI_SVGS[c.id]}</span>
                      <div class="construct-pill__head">
                        <span class="construct-pill__name">${esc(c.shortName)}</span>
                        <span class="construct-pill__price tabular">от ${fmt(c.basePrice)}</span>
                      </div>
                    </div>
                    <div class="construct-pill__desc">${disabled ? esc(reason) : esc(c.short)}</div>
                  </button>
                `;
              }).join('')}
            </div>
          </div>
        </section>

        <!-- ШАГ 3: КОЛИЧЕСТВО И СРОЧНОСТЬ -->
        <section class="calc-step">
          <div class="calc-step__head">
            <h3 class="calc-step__title">Шаг 3. Количество и срочность</h3>
            <span class="calc-step__num tabular">03 / 03</span>
          </div>

          <div class="opt-group" style="margin-bottom:14px;">
            <div class="field__label">Количество полок в нишу (1–10 шт.)</div>
            <div class="calc-qty-bar">
              <div class="calc-qty-quick" role="group" aria-label="Быстрый выбор количества полок">
                ${[1, 2, 3, 4].map(n => `
                  <button type="button" class="calc-qty-btn tabular ${state.qty === n ? 'is-active' : ''}" aria-pressed="${state.qty === n}" data-qty-pick="${n}">
                    ${n}\u00A0шт.
                  </button>
                `).join('')}
              </div>
              <div class="calc-qty-stepper tabular">
                <button type="button" id="calcQtyDec" aria-label="Уменьшить количество" ${state.qty <= 1 ? 'disabled' : ''}>−</button>
                <input type="number" inputmode="numeric" min="1" max="10" step="1" value="${state.qty}" data-field="qty" aria-label="Количество полок">
                <button type="button" id="calcQtyInc" aria-label="Увеличить количество" ${state.qty >= 10 ? 'disabled' : ''}>+</button>
              </div>
            </div>
          </div>

          <label class="urgent-box ${res.urgentEffective ? 'is-active' : ''} ${!urgentAllowed ? 'is-disabled' : ''}">
            <div style="display:flex; gap:12px; align-items:flex-start;">
              <input type="checkbox" data-check="urgent" ${res.urgentEffective ? 'checked' : ''} ${!urgentAllowed ? 'disabled' : ''}>
              <div>
                <div style="font-weight:700; font-size:14px;">Срочное изготовление за 7 рабочих дней (+30%)</div>
                <div style="font-size:12px; color:var(--ink-2); margin-top:3px;">
                  ${urgentAllowed
                    ? 'Ограниченное число срочных слотов в неделю — менеджер подтверждает свободный слот до оплаты.'
                    : 'Доступно для 7 стандартных цветов порошкового муара (для заказного RAL K7, сатинирования, матования и нитрида титана требуется технологический срок).'}
                </div>
              </div>
            </div>
            <span class="tabular" style="font-weight:700; font-size:13px; color:var(--accent); white-space:nowrap;">+30%</span>
          </label>
        </section>
      `;

      // Bind Step 1: Finishes (2x2)
      stepsCol.querySelectorAll('[data-finish]').forEach(btn => {
        btn.addEventListener('click', () => {
          const fid = btn.dataset.finish;
          if (fid === 'powder' && (state.finish === 'powder' || state.finish === 'ral_custom')) return;
          if (fid === state.finish) return;
          state.baseRalSwitchNote = '';
          state.finish = fid;
          if (fid !== 'powder') state.fanOpen = false;
          if (!FINISHES[state.finish].urgentAllowed) state.urgent = false;
          renderSteps(`[data-finish="${fid}"]`);
          renderVisualAndUpsell();
        });
      });

      // Bind Step 1: 7 Standard Swatches + Rainbow Custom RAL Swatch
      stepsCol.querySelectorAll('[data-ral]').forEach(btn => {
        btn.addEventListener('click', () => {
          const rid = btn.dataset.ral;
          state.baseRalSwitchNote = '';
          if (rid === 'custom') {
            state.finish = 'ral_custom';
            state.urgent = false;
            if (window.SGIB_RECOLOR) window.SGIB_RECOLOR.prepare('v3');
            renderSteps('#calcCustomRalInput');
            renderVisualAndUpsell();
          } else {
            state.finish = 'powder';
            state.ralId = rid;
            state.fanOpen = false;
            renderSteps(`[data-ral="${rid}"]`);
            renderVisualAndUpsell();
          }
        });
      });

      // Bind Step 1: 216-Color RAL Fan (with P0 #1 free-base auto-switch!)
      const calcFanBtn = stepsCol.querySelector('#calcRalFanBtn');
      const calcFanPanel = stepsCol.querySelector('#calcRalFanPanel');
      const calcCustInp = stepsCol.querySelector('#calcCustomRalInput');
      let calcFanApi = null;
      if (calcFanBtn && calcFanPanel && window.SGIB_RECOLOR) {
        calcFanApi = window.SGIB_RECOLOR.mountRalFan(calcFanBtn, calcFanPanel, () => state.customRal, pickedCode => {
          if (tryAutoSwitchFreeBaseRal(pickedCode)) return;
          state.customRal = `RAL ${pickedCode}`;
          if (calcCustInp) {
            calcCustInp.value = state.customRal;
            calcCustInp.classList.remove('is-invalid');
          }
          updateCustomChipInForm();
          renderVisualAndUpsell();
        });
        calcFanBtn.addEventListener('click', () => {
          state.fanOpen = calcFanPanel.classList.contains('is-open');
        });
        if (state.fanOpen && calcFanApi) {
          calcFanApi.refresh();
        }
      }

      // Bind Step 2: Repair Stage (auto-picks best construct!)
      stepsCol.querySelectorAll('[data-stage]').forEach(btn => {
        btn.addEventListener('click', () => {
          const prevStage = state.repairStage;
          state.repairStage = btn.dataset.stage;
          if (state.repairStage === 'all_tiled') {
            state.construct = 'plate';
          } else if (state.repairStage === 'sides_tiled') {
            if (isConstructDisabled(state, CONSTRUCTS[state.construct]) || prevStage === 'all_tiled') {
              state.construct = 'g';
            }
          } else if (state.repairStage === 'rough' && prevStage === 'all_tiled') {
            state.construct = 'g';
          }
          renderSteps(`[data-stage="${state.repairStage}"]`);
          renderVisualAndUpsell();
        });
      });

      // Bind Step 2: Constructive pills
      stepsCol.querySelectorAll('[data-construct]').forEach(btn => {
        btn.addEventListener('click', () => {
          if (btn.disabled) return;
          state.construct = btn.dataset.construct;
          renderSteps(`[data-construct="${state.construct}"]`);
          renderVisualAndUpsell();
        });
      });

      // Bind Step 2: Tile spoiler open/close persistence
      const tileSpoiler = stepsCol.querySelector('#calcTileSpoiler');
      if (tileSpoiler) {
        tileSpoiler.addEventListener('toggle', () => {
          state.tileSpoilerOpen = tileSpoiler.open;
        });
      }

      // Bind Step 3: Quantity quick picks & stepper
      stepsCol.querySelectorAll('[data-qty-pick]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.qty = clamp(Number(btn.dataset.qtyPick) || 1, 1, 10);
          syncQtyControlsUI();
          renderVisualAndUpsell();
        });
      });

      const qtyDec = stepsCol.querySelector('#calcQtyDec');
      const qtyInc = stepsCol.querySelector('#calcQtyInc');
      if (qtyDec) {
        qtyDec.addEventListener('click', () => {
          state.qty = clamp(state.qty - 1, 1, 10);
          syncQtyControlsUI();
          renderVisualAndUpsell();
        });
      }
      if (qtyInc) {
        qtyInc.addEventListener('click', () => {
          state.qty = clamp(state.qty + 1, 1, 10);
          syncQtyControlsUI();
          renderVisualAndUpsell();
        });
      }

      // Bind all numeric & text inputs without losing focus
      stepsCol.querySelectorAll('[data-field]').forEach(inp => {
        inp.addEventListener('input', () => {
          const k = inp.dataset.field;
          inp.classList.remove('is-invalid');
          if (inp.type === 'number') {
            state[k] = inp.value === '' ? 0 : Number(inp.value);
            if (k === 'tTile' || k === 'tGlue') updateTileLabelsUI();
            if (k === 'qty') syncQtyControlsUI();
          } else {
            state[k] = inp.value;
            if (k === 'customRal') {
              if (tryAutoSwitchFreeBaseRal(inp.value)) return;
              updateCustomChipInForm();
              if (calcFanApi) calcFanApi.refresh({ syncGroup: true });
            }
          }
          renderVisualAndUpsell();
        });

        const normalizeField = () => {
          const k = inp.dataset.field;
          let clamped;
          if (k === 'qty') clamped = clamp(Math.round(Number(inp.value) || 1), 1, 10);
          else if (k === 'tTile') clamped = clamp(Math.round(Number(inp.value) || 0), 0, 30);
          else if (k === 'tGlue') clamped = clamp(Math.round(Number(inp.value) || 0), 0, 20);
          else return;
          const changed = state[k] !== clamped;
          state[k] = clamped;
          if (inp.value !== String(clamped)) inp.value = clamped;
          if (changed) {
            if (k === 'tTile' || k === 'tGlue') updateTileLabelsUI();
            if (k === 'qty') syncQtyControlsUI();
            setTimeout(renderVisualAndUpsell, 0);
          }
        };
        inp.addEventListener('blur', normalizeField);
        inp.addEventListener('change', normalizeField);
      });

      // Bind checkboxes (flushFront in sides_tiled toggles tile spoiler!)
      stepsCol.querySelectorAll('[data-check]').forEach(chk => {
        chk.addEventListener('change', () => {
          const key = chk.dataset.check;
          state[key] = chk.checked;
          if (key === 'urgent') {
            chk.closest('.urgent-box').classList.toggle('is-active', chk.checked);
            renderVisualAndUpsell();
          } else if (key === 'flushFront' && state.repairStage === 'sides_tiled') {
            renderSteps('[data-check="flushFront"]');
            renderVisualAndUpsell();
          } else {
            renderVisualAndUpsell();
          }
        });
      });

      updateCustomChipInForm();

      if (focusSelector) {
        const toFocus = stepsCol.querySelector(focusSelector);
        if (toFocus && !toFocus.disabled) {
          try { toFocus.focus({ preventScroll: true }); } catch (_) {}
        }
      }
    }

    renderSteps();
    renderVisualAndUpsell();
  };
})();
