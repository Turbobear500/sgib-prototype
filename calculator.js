// SGIB Polka V3 Engineering Niche Calculator (v2 Audited — portable to Tilda T123)
(function () {
  const CONSTRUCTS = {
    plate: {
      id: 'plate',
      code: 'V1-PLATE',
      name: 'Вариант 1 · Пластина',
      short: 'Монтаж в межплиточный шов · без задней стенки',
      maxW: 1000,
      recW: 500,
      maxD: 250,
      basePrice: 8000,
      needsPreTile: false,
      needsRoughBack: false,
      note: 'В углу пластины выполняется технологическое отверстие для подвеса в покрасочной камере. Глубина захода в шов уточняется по чертежу. Допустима лёгкая вибрация при нажатии.'
    },
    g: {
      id: 'g',
      code: 'V2-G',
      name: 'Вариант 2 · Г-образный',
      short: 'Хит · «парящий» зазор по 3 мм с боков',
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
      name: 'Вариант 3 · П-образный',
      short: 'На боковые стенки · ширина до 300 мм',
      maxW: 300,
      recW: 300,
      maxD: 250,
      basePrice: 9000,
      needsPreTile: true,
      needsRoughBack: true,
      note: 'Монтаж через боковые стенки (50–100 мм) строго ДО укладки плитки. При ширине свыше 300 мм возможен прогиб — нужен Вариант 4. Для ГКЛ требуются закладные.'
    },
    u3: {
      id: 'u3',
      code: 'V4-3W',
      name: 'Вариант 4 · Три стенки',
      short: 'Макс. жёсткость · глубина до 300 мм',
      maxW: 800,
      recW: 800,
      maxD: 300,
      basePrice: 9000,
      needsPreTile: true,
      needsRoughBack: true,
      note: 'Максимальная жёсткость без вибрации. Замер строго по ГКЛ (гипсокартону) / штукатурке ДО укладки плитки; плитка укладывается только после монтажа полок.'
    }
  };

  const FINISHES = {
    powder: { id: 'powder', label: 'Порошковый муар (7 цветов)', addBase: 0, days: 14, usesRal: true, urgentAllowed: true },
    ral_custom: { id: 'ral_custom', label: 'Свой цвет по RAL K7', addBase: 0, orderExtra: 1500, days: 19, usesRal: false, isCustomRal: true, urgentAllowed: false },
    satin: { id: 'satin', label: 'Ручное сатинирование AISI 304', fixedBase: 14000, days: 17, usesRal: false, urgentAllowed: false },
    matte: { id: 'matte', label: 'Матование нержавеющей стали', priceOnRequest: true, days: 14, usesRal: false, urgentAllowed: false },
    titanium: { id: 'titanium', label: 'Сатинирование + нитрид титана', fixedBase: 16000, days: 21, usesRal: false, urgentAllowed: false }
  };

  const SVGS = {
    plate: `<svg viewBox="0 0 180 76" width="148" height="62" fill="none" stroke="#111" stroke-width="1.3" aria-hidden="true">
      <polygon points="24,42 124,22 156,34 56,54" fill="#e2e2df"/>
      <line x1="60" y1="41" x2="120" y2="29" stroke="#111" stroke-width="1.6"/>
      <circle cx="122" cy="25" r="1.6" fill="#bb1e10" stroke="none"/>
    </svg>`,
    g: `<svg viewBox="0 0 180 76" width="148" height="62" fill="none" stroke="#111" stroke-width="1.3" aria-hidden="true">
      <polygon points="34,24 128,12 154,22 60,34" fill="#e2e2df"/>
      <polygon points="34,24 60,34 60,62 34,52" fill="#d0d0cc"/>
      <polygon points="60,34 154,22 154,50 60,62" fill="#d8d8d4"/>
      <line x1="68" y1="25" x2="122" y2="18" stroke="#111" stroke-width="1.6"/>
      <circle cx="80" cy="48" r="2" fill="#fff"/><circle cx="136" cy="40" r="2" fill="#fff"/>
    </svg>`,
    p: `<svg viewBox="0 0 180 76" width="148" height="62" fill="none" stroke="#111" stroke-width="1.3" aria-hidden="true">
      <polygon points="30,24 126,12 152,22 56,34" fill="#e2e2df"/>
      <polygon points="30,24 56,34 56,62 30,52" fill="#d0d0cc"/>
      <polygon points="126,12 152,22 152,50 126,40" fill="#c7c7c3"/>
      <line x1="64" y1="25" x2="120" y2="18" stroke="#111" stroke-width="1.6"/>
      <circle cx="43" cy="44" r="2" fill="#fff"/><circle cx="140" cy="34" r="2" fill="#fff"/>
    </svg>`,
    u3: `<svg viewBox="0 0 180 76" width="148" height="62" fill="none" stroke="#111" stroke-width="1.3" aria-hidden="true">
      <polygon points="30,24 126,12 152,22 56,34" fill="#e2e2df"/>
      <polygon points="30,24 56,34 56,62 30,52" fill="#c7c7c3"/>
      <polygon points="56,34 152,22 152,50 56,62" fill="#dadad6"/>
      <line x1="64" y1="25" x2="120" y2="18" stroke="#111" stroke-width="1.6"/>
      <circle cx="43" cy="44" r="2" fill="#fff"/><circle cx="84" cy="48" r="2" fill="#fff"/><circle cx="134" cy="41" r="2" fill="#fff"/>
    </svg>`
  };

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
    return Number(n).toLocaleString('ru-RU') + ' ₽';
  }

  function lookupRalK7(raw) {
    const m = String(raw || '').match(/\b([1-9]\d{3})\b/);
    if (!m) return null;
    const map = window.SGIB_DATA && window.SGIB_DATA.ralK7Map;
    if (map && map[m[1]]) return { code: 'RAL ' + m[1], hex: map[m[1]][0], name: map[m[1]][1] };
    return null;
  }

  function createState() {
    return {
      repairStage: 'rough', // 'rough' | 'sides_tiled' | 'all_tiled'
      construct: 'g',
      wNiche: 380,
      dNiche: 150,
      tTile: 10,
      tGlue: 4,
      flushFront: true,
      rearGap: false,
      qty: 3,
      finish: 'powder',
      ralId: 'ral9005',
      customRal: '',
      urgent: false
    };
  }

  function isConstructDisabled(st, c) {
    if (st.repairStage === 'all_tiled') return c.needsRoughBack;
    if (st.repairStage === 'sides_tiled') return c.needsPreTile;
    return false;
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

    let wProdRaw = wIn;
    let dProdRaw = dIn;
    let formulaText = '';
    let depthNote = '';

    if (st.construct === 'plate') {
      // Plate rests inside tile joints (side or back); never subtract both sides AND rearGap simultaneously
      wProdRaw = wIn;
      dProdRaw = st.rearGap ? (dIn - 5) : dIn;
      formulaText = st.rearGap
        ? 'Ширина с опорой в боковые швы (глубина − 5 мм сзади); точный заход в шов по чертежу'
        : 'Габарит по нише; глубина захода пластины в шов уточняется конструктором';
      depthNote = st.rearGap ? 'Задний зазор 5 мм для слива воды' : 'Без заднего зазора';
    } else if (st.construct === 'g') {
      // Official SGIB formula: side gap 3mm each side (-6mm); flushFront adds tile+glue thickness to reach front tile edge
      wProdRaw = sidesTiled ? (wIn - 6) : (wIn - 2 * tTotal - 6);
      dProdRaw = st.flushFront ? (dIn + tTotal) : dIn;
      formulaText = sidesTiled
        ? 'Ширина: чистовая − 6 мм (3+3 мм)'
        : 'Ширина: ниша − 2×(плитка+клей) − 6 мм';
      depthNote = st.flushFront
        ? `Глубина: +${tTotal} мм заподлицо с лицевой плиткой`
        : 'Глубина: без выступа на лицевую плитку';
    } else if (st.construct === 'p') {
      wProdRaw = wIn;
      dProdRaw = dIn - (st.rearGap ? 5 : 0);
      formulaText = 'Строго по ГКЛ/штукатурке до плитки (зазор 0 мм)';
      depthNote = st.rearGap ? 'Задний зазор 5 мм для слива воды' : 'Лицевая плитка учитывается по чертежу';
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
          warnings.push(`Глубина ${dProd} мм превышает лимит Г-образного профиля (200 мм). Рекомендуем Вариант 4 на 3 стенки для жёсткости.`);
          switchSuggestion = { target: 'u3', label: 'Переключить на Вариант 4 (3 стенки)' };
        } else {
          warnings.push(`Глубина ${dProd} мм превышает лимит Г-образного профиля (200 мм). Так как боковые стены уже в плитке, Вариант 4 невозможен — согласуйте усиление с инженером.`);
        }
      }
      if (st.construct === 'p' && wProd > 300) {
        warnings.push(`Ширина ${wProd} мм превышает рекомендованный лимит П-образного профиля (300 мм — риск провисания по центру).`);
        if (st.repairStage === 'rough') {
          switchSuggestion = { target: 'u3', label: 'Переключить на Вариант 4 (3 стенки)' };
        }
      }
      if ((st.construct === 'g' || st.construct === 'plate') && wProd > c.recW && wProd <= c.maxW) {
        warnings.push(`При ширине свыше ${c.recW} мм усиливаем лист до 3 мм и делим сливную прорезь перемычками для жёсткости.`);
      }
      if ((wProd > c.maxW || dProd > c.maxD) && !switchSuggestion) {
        warnings.push(`Габариты ${wProd} × ${dProd} мм выходят за стандартный диапазон конструктива (${c.maxW} × ${c.maxD} мм) — потребуется подтверждение конструктора.`);
      }
      if (st.construct === 'u3' && (st.finish === 'satin' || st.finish === 'matte' || st.finish === 'titanium')) {
        warnings.push('Для 3 стенок без порошкового окрашивания полка выполняется гибом без сварки, с технологическими вырезами в углах под плитку (подтверждается технологом).');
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
    const orderExtra = f.orderExtra || 0;
    const totalPrice = isPriceOnRequest ? 0 : (unitPrice * qty + orderExtra);
    const leadDays = urgentEffective ? 7 : f.days;

    // Preview image — ALWAYS real shelf product photo (NEVER blurry sw_* or veer_0!)
    const pV3 = window.SGIB_DATA.products.find(p => p.id === 'v3');
    let previewImg = (pV3.colorImages && pV3.colorImages[st.ralId]) || 'assets/img/v3_ral9005.webp';
    let thumbChipHex = null;
    const customMatch = st.finish === 'ral_custom' ? lookupRalK7(st.customRal) : null;

    if (st.finish === 'satin') previewImg = 'assets/img/v3_4.webp';
    else if (st.finish === 'matte') previewImg = 'assets/img/finish_matte.webp';
    else if (st.finish === 'titanium') previewImg = 'assets/img/v3_7.webp';
    else if (st.finish === 'ral_custom') {
      previewImg = 'assets/img/v3_ral9005.webp';
      thumbChipHex = customMatch ? customMatch.hex : 'conic';
    }

    const ralObj = window.SGIB_DATA.ralColors.find(r => r.id === st.ralId) || window.SGIB_DATA.ralColors[0];
    const finishSummaryPlain = st.finish === 'powder'
      ? `Порошковый муар · ${ralObj.code} (${ralObj.name})`
      : st.finish === 'ral_custom'
        ? `Свой цвет RAL K7: ${st.customRal.trim() || 'указать код'}`
        : f.label;

    return {
      construct: c,
      finish: f,
      wProd,
      dProd,
      tTotal,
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
      orderExtra,
      totalPrice,
      leadDays,
      previewImg,
      thumbChipHex,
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

    const maxW = 216, maxD = 96;
    const scale = Math.min(maxW / wN, maxD / Math.max(dN, dP));
    const nW = Math.max(96, Math.round(wN * scale));
    const nD = Math.max(54, Math.round(dN * scale));
    const nx = Math.round((360 - nW) / 2);
    const ny = 36;

    const tilePx = (st.repairStage === 'rough' && tTot > 0) ? Math.min(12, Math.max(5, Math.round(tTot * scale))) : 0;
    const hasSideGap = st.construct === 'g';
    const gapPx = hasSideGap ? 5 : 0;
    const rearGapPx = (st.rearGap && (st.construct === 'p' || st.construct === 'plate')) ? 6 : 0;

    const sLeft = nx + (st.construct === 'g' ? tilePx + gapPx : (st.construct === 'plate' ? 2 : 0));
    const sRight = nx + nW - (st.construct === 'g' ? tilePx + gapPx : (st.construct === 'plate' ? 2 : 0));
    const sW = Math.max(44, sRight - sLeft);
    const sTop = ny + rearGapPx;
    const extraFront = (st.construct === 'g' && st.flushFront && st.repairStage === 'rough') ? Math.min(10, tilePx) : 0;
    const sD = Math.max(36, Math.min(116, nD - rearGapPx + extraFront));

    let fill = '#222224';
    let stroke = '#111111';
    let textOnShelf = '#ffffff';
    if (st.finish === 'powder') {
      fill = res.ralObj.hex || '#141416';
      if (res.ralObj.light) { stroke = '#888884'; textOnShelf = '#111111'; }
    } else if (st.finish === 'ral_custom') {
      const m = lookupRalK7(st.customRal);
      fill = m ? m.hex : '#5a5a56';
    } else if (st.finish === 'satin') {
      fill = 'url(#sgSatinGrad)';
      stroke = '#6d7074';
      textOnShelf = '#111111';
    } else if (st.finish === 'matte') {
      fill = '#c5c7ca';
      stroke = '#6d7074';
      textOnShelf = '#111111';
    } else if (st.finish === 'titanium') {
      fill = 'url(#sgTitanGrad)';
      stroke = '#8c6e2f';
      textOnShelf = '#111111';
    }

    const slotY = sTop + Math.min(16, Math.round(sD * 0.28));
    const slotColor = textOnShelf === '#111111' ? 'rgba(17,17,17,0.45)' : 'rgba(255,255,255,0.45)';
    let slotsSvg = '';
    if (wP > 500) {
      const segW = Math.max(14, Math.round((sW - 36) / 2));
      slotsSvg = `
        <rect x="${sLeft + 14}" y="${slotY}" width="${segW}" height="3" rx="1.5" fill="${slotColor}"/>
        <rect x="${sLeft + 22 + segW}" y="${slotY}" width="${segW}" height="3" rx="1.5" fill="${slotColor}"/>
      `;
    } else {
      slotsSvg = `<rect x="${sLeft + 14}" y="${slotY}" width="${Math.max(16, sW - 28)}" height="3" rx="1.5" fill="${slotColor}"/>`;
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

    const dimBotY = ny + Math.max(nD, sD + rearGapPx) + 22;
    const dimRightX = nx + nW + 24;

    return `
      <svg class="calc-blueprint__svg" viewBox="0 0 360 198" role="img" aria-label="Динамический чертёж ниши ${wN}×${dN} мм и полки ${wP}×${dP} мм">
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
        ${rearGapPx ? `<rect x="${sLeft}" y="${ny}" width="${sW}" height="${rearGapPx}" fill="rgba(27,84,42,0.18)"/>` : ''}

        <rect x="${sLeft}" y="${sTop}" width="${sW}" height="${sD}" fill="${fill}" stroke="${stroke}" stroke-width="1.2"/>
        ${slotsSvg}
        ${flangeSvg}

        <text x="${sLeft + sW / 2}" y="${sTop + Math.round(sD * 0.68)}" text-anchor="middle" font-family="Arial,sans-serif" font-size="10.5" font-weight="700" fill="${textOnShelf}">
          ${wP} × ${dP} мм · ${res.steelMm} мм
        </text>

        <line x1="${nx}" y1="15" x2="${nx + nW}" y2="15" stroke="#111111" stroke-width="1"/>
        <line x1="${nx}" y1="11" x2="${nx}" y2="21" stroke="#111111" stroke-width="1"/>
        <line x1="${nx + nW}" y1="11" x2="${nx + nW}" y2="21" stroke="#111111" stroke-width="1"/>
        <text x="180" y="12" text-anchor="middle" font-family="Arial,sans-serif" font-size="10" font-weight="700" fill="#111111">
          Ниша: ${wN} мм${tilePx ? ' (плитка+клей ' + tTot + ' мм)' : ''}
        </text>

        <line x1="${sLeft}" y1="${dimBotY}" x2="${sLeft + sW}" y2="${dimBotY}" stroke="#bb1e10" stroke-width="1.1"/>
        <line x1="${sLeft}" y1="${dimBotY - 4}" x2="${sLeft}" y2="${dimBotY + 4}" stroke="#bb1e10" stroke-width="1.1"/>
        <line x1="${sLeft + sW}" y1="${dimBotY - 4}" x2="${sLeft + sW}" y2="${dimBotY + 4}" stroke="#bb1e10" stroke-width="1.1"/>
        <text x="180" y="${dimBotY + 14}" text-anchor="middle" font-family="Arial,sans-serif" font-size="10" font-weight="700" fill="#bb1e10">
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

  function printTilerSheet(st, res) {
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
        .ft{margin-top:20px;padding-top:8px;border-top:1px solid #dcdcd7;display:flex;justify-content:space-between;font-size:8.5pt;color:#62625f;}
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
        <tr><td>Толщина плитки + клея</td><td>${st.tTile} + ${st.tGlue} = ${res.tTotal} мм</td></tr>
        <tr><td>Чистый размер полки (Ш × Г)</td><td>${res.wProd} × ${res.dProd} мм</td></tr>
        <tr><td>Формула ширины</td><td>${esc(res.formulaText)}</td></tr>
        <tr><td>Формула глубины</td><td>${esc(res.depthNote)}</td></tr>
        <tr><td>Материал и толщина листа</td><td>Нержавеющая сталь AISI 304 · ${res.steelMm} мм</td></tr>
        <tr><td>Монтажная стенка</td><td>${esc(res.wallH)}</td></tr>
        <tr><td>Количество и срок</td><td>${res.qty} шт. · ${res.leadDays} раб. дн.</td></tr>
        <tr><td>Ориентировочная стоимость</td><td>${res.isPriceOnRequest ? 'По запросу' : fmt(res.totalPrice)}${res.orderExtra ? ' (вкл. порошок RAL K7 от 1 500 ₽)' : ''}</td></tr>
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
      <div class="ft"><span>SGIB · +7 950 004-46-51 · info@sgib.ru</span><span>https://sgib.ru · Производство в Ленинградской области</span></div>
      </body></html>`;

    window.__SGIB_LAST_PRINT_HTML = html;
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
    setTimeout(() => {
      try {
        frame.contentWindow.focus();
        frame.contentWindow.print();
      } catch (e) { /* headless fallback */ }
    }, 120);
    window.SGIB_APP.toast('Чертёж-задание для плиточника готов — сохраните как PDF в окне печати');
  }

  window.mountV3Calculator = function (rootEl) {
    if (!rootEl) return;
    const state = createState();

    // Build static 2-column shell ONCE so updating summary never wipes focused inputs!
    rootEl.innerHTML = `
      <div class="calc-shell">
        <div class="calc-form" id="calcFormCol"></div>
        <aside class="calc-summary" id="calcSummaryCol" aria-label="Итоговая спецификация Полки В3"></aside>
      </div>
    `;

    const formCol = rootEl.querySelector('#calcFormCol');
    const summaryCol = rootEl.querySelector('#calcSummaryCol');

    function updateMobileCalcBar(res) {
      const sticky = document.getElementById('mobileStickyBar');
      if (!sticky) return;
      sticky.classList.add('is-active');
      document.body.classList.add('has-sticky-bar');
      sticky.innerHTML = `
        <div class="tabular">
          <div style="font-size:12px; color:var(--ink-muted);">Полка В3 · ${res.wProd} × ${res.dProd} мм (${res.qty} шт.)</div>
          <strong style="font-size:17px;">${res.isPriceOnRequest ? 'По запросу' : fmt(res.totalPrice)}</strong>
        </div>
        <button type="button" class="btn btn--primary btn--sm" id="stickyToCalcSummary">К итогу</button>
      `;
      sticky.querySelector('#stickyToCalcSummary').addEventListener('click', () => {
        summaryCol.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }

    function updateCustomChipInForm() {
      const holder = formCol.querySelector('#calcRalLiveChip');
      if (!holder) return;
      const m = lookupRalK7(state.customRal);
      if (m) {
        holder.innerHTML = `<span class="ral-live-chip"><span class="ral-live-chip__dot" style="background:${m.hex};"></span><span><strong>${esc(m.code)}</strong> · ${esc(m.name)} (ориентир оттенка)</span></span>`;
      } else {
        holder.innerHTML = '';
      }
    }

    function renderSummary() {
      const res = compute(state);
      const isPowder = state.finish === 'powder';
      const isCustomRal = state.finish === 'ral_custom';
      const canMatchUpsell = isPowder || isCustomRal;

      const pHolder1 = window.SGIB_DATA.products.find(p => p.id === 'holder-1');
      const pV4 = window.SGIB_DATA.products.find(p => p.id === 'v4');

      const upsellColorLabel = isPowder
        ? `${res.ralObj.code} (${res.ralObj.name})`
        : (isCustomRal && state.customRal.trim() ? `Свой RAL K7 (${state.customRal.trim()})` : 'Порошковый муар в комплект');

      summaryCol.innerHTML = `
        <div class="calc-summary__media">
          <div class="calc-summary__thumb">
            <img src="${res.previewImg}" alt="Полка В3 — ${esc(res.finishSummaryPlain)}">
            ${res.thumbChipHex ? `<span class="calc-summary__thumb-chip" style="background:${res.thumbChipHex === 'conic' ? 'conic-gradient(#bb1e10,#d4a448,#3d7a5a,#2c5b8c,#bb1e10)' : res.thumbChipHex};" title="Выбранный оттенок RAL K7"></span>` : ''}
          </div>
          <div>
            <div style="font-size:12px; color:var(--ink-muted); font-weight:700;">СПЕЦИФИКАЦИЯ ПОЛКИ В3</div>
            <div style="font-size:16px; font-weight:700; margin-top:4px;">${esc(res.construct.name)}</div>
            <div style="font-size:12px; color:var(--ink-2); margin-top:4px;">${esc(res.finishSummaryPlain)}</div>
          </div>
        </div>

        <div class="calc-summary__body">
          ${res.errors.length ? `<div class="alert-box alert-box--error">${res.errors.map(esc).join('<br>')}</div>` : ''}
          ${res.warnings.length ? `
            <div class="alert-box">
              <div>${res.warnings.map(esc).join('<br>')}</div>
              ${res.switchSuggestion ? `<button type="button" class="btn btn--sm btn--primary" data-switch="${res.switchSuggestion.target}">${esc(res.switchSuggestion.label)}</button>` : ''}
            </div>
          ` : ''}

          <div class="alert-box alert-box--info" style="font-size:12px;">
            <strong>Техническое примечание:</strong> ${esc(res.construct.note)}
          </div>

          <div class="calc-blueprint">
            <div class="calc-blueprint__head">
              <span>Живой чертёж ниши (вид сверху)</span>
              <span class="tabular">${res.wProd} × ${res.dProd} мм</span>
            </div>
            ${renderLiveBlueprintSvg(state, res)}
            <div class="calc-blueprint__legend">
              <span><i class="calc-blueprint__dot" style="background:#bb1e10;"></i>Стенка крепления / зазор 3 мм</span>
              ${state.repairStage === 'rough' && res.tTotal ? '<span><i class="calc-blueprint__dot" style="background:#e6dfd3;border:1px solid #b9ad99;"></i>Плитка + клей</span>' : ''}
              ${res.wProd > 500 ? '<span>• Перемычки жёсткости (лист 3 мм)</span>' : ''}
            </div>
          </div>

          <div class="spec-rows tabular">
            <div class="spec-row"><span>Чистый размер полки (Ш × Г)</span><span>${res.wProd} × ${res.dProd} мм</span></div>
            <div class="spec-row"><span>Расчёт ширины</span><span style="font-weight:400; max-width:215px;">${esc(res.formulaText)}</span></div>
            <div class="spec-row"><span>Расчёт глубины</span><span style="font-weight:400; max-width:215px;">${esc(res.depthNote)}</span></div>
            <div class="spec-row"><span>Сталь и толщина</span><span>AISI 304 · ${res.steelMm} мм</span></div>
            <div class="spec-row"><span>Стенка крепления</span><span>${esc(res.wallH)}</span></div>
            <div class="spec-row"><span>Количество</span><span>${res.qty} шт.${res.isPriceOnRequest ? '' : ' × ' + fmt(res.unitPrice)}</span></div>
            ${res.orderExtra ? `<div class="spec-row"><span>Закупка порошка RAL K7</span><span>от +${fmt(res.orderExtra)} на заказ</span></div>` : ''}
            <div class="spec-row"><span>Срок производства</span><span>${res.leadDays} раб. дн.${res.urgentEffective ? ' (срочно)' : ''}</span></div>
            <div class="spec-row"><span>Комплектация</span><span>Саморезы${state.finish === 'satin' || state.finish === 'titanium' ? ' + перчатки' : ''}</span></div>
          </div>

          <div class="calc-total tabular">
            <div>
              <div style="font-size:12px; color:var(--ink-muted);">${res.isPriceOnRequest ? 'Стоимость' : (res.isEstimateOnly ? 'Ориентировочно итого' : 'Итого за изделия')}</div>
              <div class="calc-total__price">${res.isPriceOnRequest ? 'По запросу' : fmt(res.totalPrice)}</div>
            </div>
            <div style="text-align:right; font-size:12px; color:var(--ink-muted);">
              доставка отдельно<br>СДЭК / Яндекс / самовывоз
            </div>
          </div>

          ${res.isEstimateOnly || res.isPriceOnRequest ? `
            <div class="calc-total__note">
              Точную стоимость нестандартных габаритов, матования или индивидуального порошка RAL K7 инженер подтвердит до оплаты.
            </div>
            <div class="review-note">
              <strong>Для согласования с Марией:</strong> уточнить точную сетку цен свыше 400×200 мм, прайс Пластины (ориентир 8 000 ₽), матования и доплаты RAL K7 (от 1 500 ₽ по счёту цеха).
            </div>
          ` : ''}

          <div style="display:flex; flex-direction:column; gap:10px;">
            <button type="button" class="btn btn--primary btn--block" id="calcAddCart" ${res.errors.length ? 'disabled' : ''}>
              ${res.isCustomReview ? 'Отправить спецификацию на расчёт' : 'Добавить расчёт в корзину'}
            </button>
            <button type="button" class="btn btn--outline btn--block" id="calcCopyTg" ${res.errors.length ? 'disabled' : ''}>
              Скопировать спецификацию для менеджера
            </button>
            <button type="button" class="btn btn--ghost btn--block" id="calcPrintSheet" style="border:1px solid var(--line);" ${res.errors.length ? 'disabled' : ''}>
              Чертёж-задание плиточнику (PDF / печать)
            </button>
          </div>

          <div style="border-top:1px solid var(--line); padding-top:14px;">
            ${canMatchUpsell ? `
              <div style="font-size:12px; font-weight:700; margin-bottom:10px;">
                Добавить в том же цвете (${esc(upsellColorLabel)}):
              </div>
              <div style="display:flex; flex-direction:column; gap:8px;">
                <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; font-size:13px;">
                  <span>Держатель бумаги #1 · <strong class="tabular">6 500 ₽</strong></span>
                  <button type="button" class="btn btn--sm btn--outline" data-upsell="holder-1">+ Добавить</button>
                </div>
                <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; font-size:13px;">
                  <span>Полка В4 (500 мм) · <strong class="tabular">7 500 ₽</strong></span>
                  <button type="button" class="btn btn--sm btn--outline" data-upsell="v4">+ Добавить</button>
                </div>
              </div>
            ` : `
              <div style="font-size:12px; color:var(--ink-2); line-height:1.45;">
                <strong>Аксессуары в комплект:</strong> Держатель бумаги #1 и Полка В4 выпускаются в порошковом окрашивании — их можно подобрать в контрастном или нейтральном оттенке RAL в каталоге ванной.
              </div>
            `}
          </div>
        </div>
      `;

      // Bind summary-side buttons
      summaryCol.querySelectorAll('[data-switch]').forEach(btn => {
        btn.addEventListener('click', () => {
          if (state.repairStage !== 'rough') return;
          state.construct = btn.dataset.switch;
          renderForm();
          renderSummary();
        });
      });

      const addBtn = summaryCol.querySelector('#calcAddCart');
      if (addBtn) {
        addBtn.addEventListener('click', () => {
          if (state.finish === 'ral_custom' && !state.customRal.trim()) {
            const inp = formCol.querySelector('[data-field="customRal"]');
            if (inp) {
              inp.classList.add('is-invalid');
              inp.focus();
            }
            window.SGIB_APP.toast('Укажите 1–3 номера цвета по каталогу RAL K7 (например, RAL 7032)');
            return;
          }
          const customKey = state.finish === 'ral_custom'
            ? state.customRal.trim().toLowerCase().replace(/\s+/g, '_')
            : state.ralId;
          const opts = [
            `Ниша: ${state.wNiche}×${state.dNiche} мм (плитка+клей ${res.tTotal} мм)`,
            `Чистый размер: ${res.wProd}×${res.dProd} мм · сталь AISI 304 (${res.steelMm} мм)`,
            `Глубина: ${res.depthNote}`,
            `Покрытие: ${res.finishSummaryPlain}`,
            `Срок: ${res.urgentEffective ? 'Срочно 7 раб. дн. (+30%)' : res.leadDays + ' раб. дн.'}`
          ];
          if (res.orderExtra) {
            opts.push(`Индивидуальный порошок RAL K7: от +${fmt(res.orderExtra)} на заказ`);
          }
          window.SGIB_APP.addToCart({
            key: `v3-${state.construct}-${res.wProd}x${res.dProd}-${state.finish}-${customKey}-${res.urgentEffective}`,
            sku: `SG-BN-V3-${res.construct.code}-${res.wProd}x${res.dProd}`,
            name: `Полка В3 (${res.construct.name}, ${res.wProd}×${res.dProd} мм)`,
            price: res.unitPrice,
            priceOnRequest: res.isPriceOnRequest,
            orderExtra: res.orderExtra,
            orderExtraLabel: res.orderExtra ? 'Закупка порошка RAL K7 (от 1 500 ₽, по счёту цеха)' : '',
            qty: res.qty,
            img: res.previewImg,
            options: opts
          });
        });
      }

      const copyBtn = summaryCol.querySelector('#calcCopyTg');
      if (copyBtn) {
        copyBtn.addEventListener('click', () => {
          const text = [
            `Запрос расчёта SGIB Полка В3:`,
            `• Стадия ремонта: ${state.repairStage === 'rough' ? 'Черновая ниша' : (state.repairStage === 'sides_tiled' ? 'Боковые в плитке, задняя черновая' : 'Плитка на всех стенах')}`,
            `• Конструктив: ${res.construct.name}`,
            `• Ниша: ${state.wNiche}×${state.dNiche} мм (плитка+клей ${res.tTotal} мм)`,
            `• Чистый размер полки: ${res.wProd}×${res.dProd} мм (сталь AISI 304, ${res.steelMm} мм)`,
            `• Расчёт глубины: ${res.depthNote}`,
            `• Покрытие: ${res.finishSummaryPlain}`,
            `• Количество: ${res.qty} шт.`,
            `• Срок: ${res.leadDays} раб. дн.${res.urgentEffective ? ' (СРОЧНО +30%)' : ''}`,
            `• Стоимость: ${res.isPriceOnRequest ? 'по запросу' : fmt(res.totalPrice)}${res.orderExtra ? ' (вкл. ориентир закупки порошка от 1 500 ₽)' : ''}`
          ].join('\n');
          window.SGIB_APP.copyText(text, 'Спецификация скопирована — готова к отправке менеджеру');
        });
      }

      const printBtn = summaryCol.querySelector('#calcPrintSheet');
      if (printBtn) {
        printBtn.addEventListener('click', () => printTilerSheet(state, res));
      }

      summaryCol.querySelectorAll('[data-upsell]').forEach(btn => {
        btn.addEventListener('click', () => {
          const prod = btn.dataset.upsell === 'holder-1' ? pHolder1 : pV4;
          if (!prod) return;
          const uImg = (isPowder && prod.colorImages && prod.colorImages[state.ralId])
            ? prod.colorImages[state.ralId]
            : prod.gallery[0].src;
          const uKey = isCustomRal ? `custom_${state.customRal.trim().toLowerCase()}` : state.ralId;
          window.SGIB_APP.addToCart({
            key: `${prod.id}-${uKey}`,
            sku: prod.sku,
            name: prod.shortTitle,
            price: prod.price,
            qty: 1,
            img: uImg,
            options: [`Цвет: ${upsellColorLabel}`, `Габариты: ${prod.dims}`]
          }, { silentOpen: true });
        });
      });

      updateMobileCalcBar(res);
    }

    function renderForm() {
      const res = compute(state);
      const base4 = window.SGIB_DATA.ralColors.filter(r => r.group === 'base');
      const golds3 = window.SGIB_DATA.ralColors.filter(r => r.group === 'gold');
      const showTileThickness = state.construct === 'g' || state.construct === 'plate';
      const urgentAllowed = res.finish.urgentAllowed;

      formCol.innerHTML = `
        <!-- STEP 1 -->
        <div class="calc-step">
          <div class="calc-step__head">
            <div class="calc-step__title">Стадия ремонта и вариант конструкции</div>
            <div class="calc-step__num tabular">01 / 04</div>
          </div>
          <div class="seg-toggle" role="group" aria-label="Стадия ремонта ниши">
            <button type="button" class="seg-toggle__btn ${state.repairStage === 'rough' ? 'is-active' : ''}" aria-pressed="${state.repairStage === 'rough'}" data-stage="rough">
              Черновая ниша<br><span style="font-weight:400; font-size:11px; opacity:.85;">плитка ещё не уложена</span>
            </button>
            <button type="button" class="seg-toggle__btn ${state.repairStage === 'sides_tiled' ? 'is-active' : ''}" aria-pressed="${state.repairStage === 'sides_tiled'}" data-stage="sides_tiled">
              Боковые в плитке<br><span style="font-weight:400; font-size:11px; opacity:.85;">задняя ещё черновая</span>
            </button>
            <button type="button" class="seg-toggle__btn ${state.repairStage === 'all_tiled' ? 'is-active' : ''}" aria-pressed="${state.repairStage === 'all_tiled'}" data-stage="all_tiled">
              Плитка на всех стенах<br><span style="font-weight:400; font-size:11px; opacity:.85;">ремонт завершён</span>
            </button>
          </div>

          ${state.repairStage === 'all_tiled' ? `
            <div class="alert-box" style="margin-bottom:14px;">
              <div>
                <strong>Скрытый монтаж Г-, П-профиля и 3 стенок под плитку на готовую стену невозможен.</strong>
                Для установки поверх уложенного керамогранита рекомендуем накладную <strong>Полку В2 со скрытым крепежом</strong> — или согласуйте с инженером установку Пластины в существующий межплиточный шов.
              </div>
              <div>
                <a href="#/product/v2" class="btn btn--sm btn--primary">Открыть Полку В2 (монтаж поверх плитки) →</a>
              </div>
            </div>
          ` : ''}

          <div class="construct-grid">
            ${Object.values(CONSTRUCTS).map(c => {
              const disabled = isConstructDisabled(state, c);
              const active = state.construct === c.id;
              return `
                <button type="button"
                  class="construct-opt ${active ? 'is-active' : ''} ${disabled ? 'is-disabled' : ''}"
                  aria-pressed="${active}"
                  data-construct="${c.id}" ${disabled ? 'disabled' : ''}>
                  <div class="construct-opt__svg">${SVGS[c.id]}</div>
                  <div class="construct-opt__name">${esc(c.name)}</div>
                  <div class="construct-opt__desc">${disabled ? 'Доступно только до укладки плитки на нужные стены' : esc(c.short)}</div>
                </button>
              `;
            }).join('')}
          </div>
        </div>

        <!-- STEP 2 -->
        <div class="calc-step">
          <div class="calc-step__head">
            <div class="calc-step__title">Размеры ниши и толщина отделки (мм)</div>
            <div class="calc-step__num tabular">02 / 04</div>
          </div>
          <div class="field-grid">
            <label class="field">
              <span class="field__label">Ширина ниши (мм)</span>
              <input class="field__input tabular" type="number" inputmode="numeric" min="120" max="1400" step="1" data-field="wNiche" value="${state.wNiche}">
              <span class="field__hint">${state.construct === 'u3' || state.construct === 'p' ? 'Замер по ГКЛ (гипсокартону) / штукатурке ДО плитки' : (state.repairStage !== 'rough' ? 'Чистовой размер между боковыми плитками' : 'Черновой размер между боковыми стенами до плитки')}</span>
            </label>
            <label class="field">
              <span class="field__label">Глубина ниши (мм)</span>
              <input class="field__input tabular" type="number" inputmode="numeric" min="80" max="350" step="1" data-field="dNiche" value="${state.dNiche}">
              <span class="field__hint">Стандартный лимит конструктива: до ${res.construct.maxD} мм</span>
            </label>
          </div>

          ${showTileThickness ? `
            <div class="field-grid field-grid--3" style="margin-top:14px;">
              <label class="field">
                <span class="field__label">Толщина плитки (мм)</span>
                <input class="field__input tabular" type="number" inputmode="numeric" min="0" max="30" step="1" value="${state.tTile}" data-field="tTile">
              </label>
              <label class="field">
                <span class="field__label">Слой клея (мм)</span>
                <input class="field__input tabular" type="number" inputmode="numeric" min="0" max="20" step="1" value="${state.tGlue}" data-field="tGlue">
              </label>
              <label class="field">
                <span class="field__label">Количество полок (шт.)</span>
                <input class="field__input tabular" type="number" inputmode="numeric" min="1" max="10" step="1" value="${state.qty}" data-field="qty">
              </label>
            </div>
            <div style="display:flex; flex-direction:column; gap:10px; margin-top:14px;">
              ${state.construct === 'g' ? `
                <label class="check-row">
                  <input type="checkbox" data-check="flushFront" ${state.flushFront ? 'checked' : ''}>
                  <span>Вывести передний край полки заподлицо с лицевой плиткой (+${res.tTotal} мм к глубине)</span>
                </label>
              ` : `
                <label class="check-row">
                  <input type="checkbox" data-check="rearGap" ${state.rearGap ? 'checked' : ''}>
                  <span>Оставить задний зазор 5 мм для слива воды (опора в боковые швы)</span>
                </label>
              `}
            </div>
          ` : `
            <div class="field-grid" style="margin-top:14px;">
              <label class="field">
                <span class="field__label">Количество полок в нише (шт.)</span>
                <input class="field__input tabular" type="number" inputmode="numeric" min="1" max="10" step="1" value="${state.qty}" data-field="qty">
              </label>
              ${state.construct === 'p' ? `
                <div style="display:flex; align-items:center; padding-top:18px;">
                  <label class="check-row">
                    <input type="checkbox" data-check="rearGap" ${state.rearGap ? 'checked' : ''}>
                    <span>Задний зазор 5 мм для слива воды</span>
                  </label>
                </div>
              ` : `
                <div style="display:flex; align-items:center; padding-top:18px; font-size:12px; color:var(--ink-2);">
                  Плитка на все 3 стены укладывается строго после монтажа полок; выход к лицевой плитке учитывается в глубине.
                </div>
              `}
            </div>
          `}
        </div>

        <!-- STEP 3 -->
        <div class="calc-step">
          <div class="calc-step__head">
            <div class="calc-step__title">Покрытие и цвет по каталогу RAL K7</div>
            <div class="calc-step__num tabular">03 / 04</div>
          </div>
          <div class="finish-grid">
            ${Object.values(FINISHES).map(f => `
              <button type="button" class="finish-opt ${state.finish === f.id ? 'is-active' : ''}" aria-pressed="${state.finish === f.id}" data-finish="${f.id}">
                <div class="finish-opt__title">${esc(f.label)}</div>
                <div class="finish-opt__sub tabular">${f.priceOnRequest ? 'по запросу' : (f.fixedBase ? 'от ' + fmt(f.fixedBase) : 'от ' + fmt(res.construct.basePrice))} · ${f.days} раб. дн.</div>
              </button>
            `).join('')}
          </div>

          ${res.finish.usesRal ? `
            <div class="opt-group">
              <div class="opt-group__label">
                <span>Стандартный цвет без доплаты:</span>
                <strong>${esc(res.ralObj.code)} · ${esc(res.ralObj.name)}</strong>
              </div>
              <div class="swatch-row">
                ${base4.map(s => `
                  <button type="button"
                    class="swatch swatch--lg ${s.light ? 'swatch--light' : ''} ${state.ralId === s.id ? 'is-active' : ''}"
                    style="background:${s.hex};"
                    title="${esc(s.code)} · ${esc(s.name)}"
                    aria-label="${esc(s.code)} ${esc(s.name)}"
                    aria-pressed="${state.ralId === s.id}"
                    data-ral="${s.id}">
                  </button>
                `).join('')}
                <span class="swatch-divider" aria-hidden="true"></span>
                ${golds3.map(s => `
                  <button type="button"
                    class="swatch swatch--lg ${state.ralId === s.id ? 'is-active' : ''}"
                    style="background:${s.hex};"
                    title="${esc(s.code)} · ${esc(s.name)}"
                    aria-label="${esc(s.code)} ${esc(s.name)}"
                    aria-pressed="${state.ralId === s.id}"
                    data-ral="${s.id}">
                  </button>
                `).join('')}
              </div>
              ${res.ralObj.isMetallic ? `
                <span class="field__hint">Металлик и перламутр меняют оттенок в зависимости от освещения и экрана — точный тон сверяйте по физическому вееру SGIB.</span>
              ` : ''}
            </div>
          ` : ''}

          ${res.finish.isCustomRal ? `
            <label class="field">
              <span class="field__label">Укажите 2–3 подходящих номера по каталогу RAL K7 (по NCS не красим) *</span>
              <input class="field__input" type="text" placeholder="Например: RAL 7032, RAL 7030, RAL 7044" value="${esc(state.customRal)}" data-field="customRal">
              <div id="calcRalLiveChip"></div>
              <span class="field__hint">Покрасочный цех закупает порошок под заказ (+5 раб. дн., доплата от 1 500 ₽ на весь объём заказа по счёту цеха).</span>
            </label>
          ` : ''}
        </div>

        <!-- STEP 4 -->
        <div class="calc-step">
          <div class="calc-step__head">
            <div class="calc-step__title">Срок изготовления</div>
            <div class="calc-step__num tabular">04 / 04</div>
          </div>
          <label class="urgent-box ${res.urgentEffective ? 'is-active' : ''} ${!urgentAllowed ? 'is-disabled' : ''}">
            <div style="display:flex; gap:12px; align-items:flex-start;">
              <input type="checkbox" data-check="urgent" ${res.urgentEffective ? 'checked' : ''} ${!urgentAllowed ? 'disabled' : ''}>
              <div>
                <div style="font-weight:700; font-size:14px;">Срочное изготовление за 7 рабочих дней (+30%)</div>
                <div style="font-size:12px; color:var(--ink-2); margin-top:3px;">
                  ${urgentAllowed
                    ? 'Ограниченное число срочных слотов в неделю — менеджер подтверждает свободный слот до оплаты.'
                    : 'Срочный слот за 7 раб. дн. доступен для стандартных цветов порошкового окрашивания (для индивидуального порошка, сатинирования и нитрида титана требуется технологический срок).'}
                </div>
              </div>
            </div>
            <span class="tabular" style="font-weight:700; font-size:13px; color:var(--accent); white-space:nowrap;">+30%</span>
          </label>
        </div>
      `;

      // Bind form events
      formCol.querySelectorAll('[data-stage]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.repairStage = btn.dataset.stage;
          if (isConstructDisabled(state, CONSTRUCTS[state.construct])) {
            state.construct = state.repairStage === 'all_tiled' ? 'plate' : 'g';
          }
          renderForm();
          renderSummary();
        });
      });

      formCol.querySelectorAll('[data-construct]').forEach(btn => {
        btn.addEventListener('click', () => {
          if (btn.disabled) return;
          state.construct = btn.dataset.construct;
          renderForm();
          renderSummary();
        });
      });

      // Live `input` event updates ONLY summaryCol (ZERO swallowed clicks & ZERO focus loss!)
      formCol.querySelectorAll('[data-field]').forEach(inp => {
        inp.addEventListener('input', () => {
          const k = inp.dataset.field;
          inp.classList.remove('is-invalid');
          if (inp.type === 'number') {
            state[k] = inp.value === '' ? 0 : Number(inp.value);
          } else {
            state[k] = inp.value;
            if (k === 'customRal') updateCustomChipInForm();
          }
          renderSummary();
        });
        const normalizeField = () => {
          const k = inp.dataset.field;
          if (k === 'qty') {
            state.qty = clamp(Math.round(Number(inp.value) || 1), 1, 10);
            inp.value = state.qty;
            renderSummary();
          } else if (k === 'tTile') {
            state.tTile = clamp(Math.round(Number(inp.value) || 0), 0, 30);
            inp.value = state.tTile;
            renderSummary();
          } else if (k === 'tGlue') {
            state.tGlue = clamp(Math.round(Number(inp.value) || 0), 0, 20);
            inp.value = state.tGlue;
            renderSummary();
          }
        };
        inp.addEventListener('blur', normalizeField);
        inp.addEventListener('change', normalizeField);
      });

      formCol.querySelectorAll('[data-check]').forEach(chk => {
        chk.addEventListener('change', () => {
          state[chk.dataset.check] = chk.checked;
          if (chk.dataset.check === 'urgent') {
            chk.closest('.urgent-box').classList.toggle('is-active', chk.checked);
          }
          renderSummary();
        });
      });

      formCol.querySelectorAll('[data-finish]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.finish = btn.dataset.finish;
          if (!FINISHES[state.finish].urgentAllowed) state.urgent = false;
          renderForm();
          renderSummary();
        });
      });

      formCol.querySelectorAll('[data-ral]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.ralId = btn.dataset.ral;
          renderForm();
          renderSummary();
        });
      });

      updateCustomChipInForm();
    }

    renderForm();
    renderSummary();
  };
})();
