// SGIB Polka V3 Engineering Niche Calculator (portable to Tilda T123)
(function () {
  const CONSTRUCTS = {
    plate: {
      id: 'plate',
      code: 'V1-PLATE',
      name: 'Вариант 1 · Пластина',
      short: 'Монтаж в шов между плитками',
      maxW: 1000,
      recW: 600,
      maxD: 250,
      basePrice: 8000, // ориентир (до 14.12 было 7000; уточнить у Марии)
      needsPreTile: false,
      satinAllowed: true,
      note: 'В углу плоскости делается тех. отверстие для подвешивания в покрасочной камере. Допустима лёгкая вибрация.'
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
      satinAllowed: true,
      note: 'Крепление через заднюю стенку на саморезы (в комплекте). Боковые зазоры по 3 мм дают «парящий» эффект.'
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
      satinAllowed: true,
      note: 'Монтаж через боковые стенки (50–100 мм) строго ДО укладки плитки. При ширине свыше 300 мм возможен прогиб — нужен Вариант 4.'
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
      satinAllowed: true, // гнутая бесшовная версия (photo_9) — уточнить с Марией
      note: 'Максимальная жёсткость без вибрации. Замер строго по гипроку ДО плитки; плитка укладывается ТОЛЬКО после монтажа полок.'
    }
  };

  const FINISHES = {
    powder: { id: 'powder', label: 'Порошковый муар (7 цветов)', addBase: 0, days: 14, usesRal: true },
    ral_custom: { id: 'ral_custom', label: 'Свой цвет по RAL K7', addBase: 0, orderExtra: 2500, days: 19, usesRal: false, isCustomRal: true },
    satin: { id: 'satin', label: 'Ручное сатинирование AISI 304', fixedBase: 14000, days: 17, usesRal: false },
    matte: { id: 'matte', label: 'Матование нержавейки*', fixedBase: 11500, days: 14, usesRal: false },
    titanium: { id: 'titanium', label: 'Сатинирование + нитрид титана', fixedBase: 16000, days: 21, usesRal: false }
  };

  const SVGS = {
    plate: `<svg viewBox="0 0 180 76" width="148" height="62" fill="none" stroke="#111" stroke-width="1.3">
      <polygon points="24,42 124,22 156,34 56,54" fill="#e2e2df"/>
      <line x1="60" y1="41" x2="120" y2="29" stroke="#111" stroke-width="1.6"/>
      <circle cx="122" cy="25" r="1.6" fill="#bb1e10" stroke="none"/>
    </svg>`,
    g: `<svg viewBox="0 0 180 76" width="148" height="62" fill="none" stroke="#111" stroke-width="1.3">
      <polygon points="34,24 128,12 154,22 60,34" fill="#e2e2df"/>
      <polygon points="34,24 60,34 60,62 34,52" fill="#d0d0cc"/>
      <polygon points="60,34 154,22 154,50 60,62" fill="#d8d8d4"/>
      <line x1="68" y1="25" x2="122" y2="18" stroke="#111" stroke-width="1.6"/>
      <circle cx="80" cy="48" r="2" fill="#fff"/><circle cx="136" cy="40" r="2" fill="#fff"/>
    </svg>`,
    p: `<svg viewBox="0 0 180 76" width="148" height="62" fill="none" stroke="#111" stroke-width="1.3">
      <polygon points="30,24 126,12 152,22 56,34" fill="#e2e2df"/>
      <polygon points="30,24 56,34 56,62 30,52" fill="#d0d0cc"/>
      <polygon points="126,12 152,22 152,50 126,40" fill="#c7c7c3"/>
      <line x1="64" y1="25" x2="120" y2="18" stroke="#111" stroke-width="1.6"/>
      <circle cx="43" cy="44" r="2" fill="#fff"/><circle cx="140" cy="34" r="2" fill="#fff"/>
    </svg>`,
    u3: `<svg viewBox="0 0 180 76" width="148" height="62" fill="none" stroke="#111" stroke-width="1.3">
      <polygon points="30,24 126,12 152,22 56,34" fill="#e2e2df"/>
      <polygon points="30,24 56,34 56,62 30,52" fill="#c7c7c3"/>
      <polygon points="56,34 152,22 152,50 56,62" fill="#dadad6"/>
      <line x1="64" y1="25" x2="120" y2="18" stroke="#111" stroke-width="1.6"/>
      <circle cx="43" cy="44" r="2" fill="#fff"/><circle cx="84" cy="48" r="2" fill="#fff"/><circle cx="134" cy="41" r="2" fill="#fff"/>
    </svg>`
  };

  function createState() {
    return {
      tileInstalled: false,
      construct: 'g',
      wNiche: 380,
      dNiche: 150,
      tTile: 10,
      tGlue: 4,
      sidesTiled: false,
      backTiled: false,
      flushFront: true,
      rearGap: false,
      qty: 3,
      finish: 'powder',
      ralId: 'ral9005',
      customRal: '',
      urgent: false
    };
  }

  function compute(st) {
    const c = CONSTRUCTS[st.construct];
    const f = FINISHES[st.finish];
    const tTotal = (Number(st.tTile) || 0) + (Number(st.tGlue) || 0);
    const wIn = Number(st.wNiche) || 0;
    const dIn = Number(st.dNiche) || 0;
    const qty = Math.max(1, Math.min(10, Number(st.qty) || 1));

    let wProd = wIn;
    let dProd = dIn;
    let formulaText = '';

    if (st.construct === 'plate') {
      wProd = st.sidesTiled ? wIn : Math.max(0, wIn - 2 * tTotal);
      dProd = dIn - (st.rearGap ? 5 : 0);
      formulaText = st.sidesTiled ? 'Чистовая ширина ниши (в шов)' : 'Ниша − 2×(плитка+клей)';
    } else if (st.construct === 'g') {
      // Official SGIB formula: side gap 3mm each side (-6mm)
      wProd = st.sidesTiled ? (wIn - 6) : (wIn - 2 * tTotal - 6);
      if (st.flushFront) {
        // From finished back wall: +tTotal to sit flush with front tile; from rough back wall: -tTotal + tTotal = dIn
        dProd = st.backTiled ? (dIn + tTotal) : dIn;
      } else {
        dProd = dIn;
      }
      formulaText = st.sidesTiled
        ? 'Чистовая ширина − 6 мм (зазор 3+3 мм)'
        : 'Ниша − 2×(плитка+клей) − 6 мм (зазор 3+3 мм)';
    } else if (st.construct === 'p') {
      wProd = wIn;
      dProd = dIn - (st.rearGap ? 5 : 0);
      formulaText = 'Строго по гипроку до укладки плитки (зазор 0 мм)';
    } else {
      wProd = wIn;
      dProd = dIn;
      formulaText = 'Строго по гипроку до укладки плитки (3 стенки)';
    }

    const steelMm = (wProd > 500 || dProd > 200) ? 3 : 2;
    const wallH = st.construct === 'plate' ? '0 мм (в шов)' : (st.construct === 'g' ? `${Math.min(200, Math.max(50, Math.round(dProd)))} мм` : '50–100 мм');

    const errors = [];
    const warnings = [];
    let switchSuggestion = null;

    if (wProd < 100 || dProd < 70) {
      errors.push('Расчётный размер полки слишком мал (минимум 100 × 70 мм). Проверьте ширину ниши и толщину плитки.');
    }
    if (st.construct === 'g' && dProd > 200) {
      warnings.push(`Глубина ${dProd} мм превышает лимит Г-образного профиля (200 мм). Рекомендуем Вариант 4 на 3 стенки для жёсткости.`);
      switchSuggestion = { target: 'u3', label: 'Переключить на Вариант 4 (3 стенки)' };
    }
    if (st.construct === 'p' && wProd > 300) {
      warnings.push(`Ширина ${wProd} мм превышает лимит П-образного профиля (300 мм — риск провисания по центру).`);
      switchSuggestion = { target: 'u3', label: 'Переключить на Вариант 4 (3 стенки)' };
    }
    if (st.construct === 'g' && wProd > 500 && wProd <= 1000) {
      warnings.push('При ширине свыше 500 мм усиливаем лист до 3 мм и делим прорезь перемычкой для жёсткости.');
    }
    if (wProd > c.maxW || dProd > c.maxD) {
      if (!switchSuggestion) {
        warnings.push(`Габариты ${wProd} × ${dProd} мм выходят за стандартный диапазон конструктива (${c.maxW} × ${c.maxD} мм) — потребуется подтверждение инженера.`);
      }
    }
    if (st.construct === 'u3' && (st.finish === 'satin' || st.finish === 'titanium')) {
      warnings.push('Для 3 стенок в сатинировании применяется бесшовная гнутая конструкция с прорезями в углах (подтверждается технологом).');
    }

    // Orientational pricing matrix (clearly labeled with * above 400x200)
    const isOversizePrice = wProd > 400 || dProd > 200;
    const isCustomReview = wProd > c.maxW || dProd > c.maxD || (st.finish === 'ral_custom' && !st.customRal.trim());
    let baseUnit = f.fixedBase ? f.fixedBase : c.basePrice;
    let sizeStepAdd = 0;
    if (wProd > 400 && wProd <= 500) sizeStepAdd += 1500;
    else if (wProd > 500 && wProd <= 600) sizeStepAdd += 3000;
    else if (wProd > 600 && wProd <= 800) sizeStepAdd += 5000;
    else if (wProd > 800) sizeStepAdd += 7000;

    if (dProd > 200 && dProd <= 250) sizeStepAdd += 1500;
    else if (dProd > 250) sizeStepAdd += 3000;

    let unitPrice = baseUnit + sizeStepAdd;
    if (st.urgent) {
      unitPrice = Math.round(unitPrice * 1.3 / 100) * 100;
    }
    const orderExtra = f.orderExtra || 0;
    const totalPrice = unitPrice * qty + orderExtra;
    const leadDays = st.urgent ? 7 : f.days;

    // Preview image based on finish & RAL
    const pV3 = window.SGIB_DATA.products.find(p => p.id === 'v3');
    let previewImg = pV3.colorImages[st.ralId] || 'assets/img/v3_ral9005.webp';
    if (st.finish === 'satin') previewImg = 'assets/img/v3_4.webp';
    else if (st.finish === 'matte') previewImg = 'assets/img/maria_satin_vs_matte.webp';
    else if (st.finish === 'titanium') previewImg = 'assets/img/v3_ed2.webp';
    else if (st.finish === 'ral_custom') previewImg = 'assets/img/veer_0.webp';

    const ralObj = window.SGIB_DATA.ralColors.find(r => r.id === st.ralId) || window.SGIB_DATA.ralColors[0];
    const finishSummary = st.finish === 'powder'
      ? `Порошковый муар · ${ralObj.code} (${ralObj.name})`
      : st.finish === 'ral_custom'
        ? `Свой цвет RAL K7: ${st.customRal.trim() || 'указать код'}`
        : f.label;

    return {
      construct: c,
      finish: f,
      wProd: Math.round(wProd),
      dProd: Math.round(dProd),
      tTotal,
      steelMm,
      wallH,
      qty,
      formulaText,
      errors,
      warnings,
      switchSuggestion,
      isOversizePrice,
      isCustomReview,
      unitPrice,
      orderExtra,
      totalPrice,
      leadDays,
      previewImg,
      finishSummary,
      ralObj
    };
  }

  function fmt(n) {
    return Number(n).toLocaleString('ru-RU') + ' ₽';
  }

  window.mountV3Calculator = function (rootEl) {
    if (!rootEl) return;
    const state = createState();

    function render() {
      const res = compute(state);
      const baseSwatches = window.SGIB_DATA.ralColors.filter(r => r.id !== 'custom');

      rootEl.innerHTML = `
        <div class="calc-shell">
          <div class="calc-form">
            <!-- STEP 1 -->
            <div class="calc-step">
              <div class="calc-step__head">
                <div class="calc-step__title">Стадия ремонта и вариант конструкции</div>
                <div class="calc-step__num tabular">01 / 04</div>
              </div>
              <div class="seg-toggle" role="group" aria-label="Стадия ремонта">
                <button type="button" class="seg-toggle__btn ${!state.tileInstalled ? 'is-active' : ''}" data-tile="no">
                  Черновая ниша (плитка ещё не уложена)
                </button>
                <button type="button" class="seg-toggle__btn ${state.tileInstalled ? 'is-active' : ''}" data-tile="yes">
                  Плитка уже уложена на стенах
                </button>
              </div>
              <div class="construct-grid">
                ${Object.values(CONSTRUCTS).map(c => {
                  const disabled = state.tileInstalled && c.needsPreTile;
                  const active = state.construct === c.id;
                  return `
                    <button type="button"
                      class="construct-opt ${active ? 'is-active' : ''} ${disabled ? 'is-disabled' : ''}"
                      data-construct="${c.id}" ${disabled ? 'disabled' : ''}>
                      <div class="construct-opt__svg">${SVGS[c.id]}</div>
                      <div class="construct-opt__name">${c.name}</div>
                      <div class="construct-opt__desc">${disabled ? 'Доступно только до укладки плитки' : c.short}</div>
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
                  <input class="field__input tabular" type="number" min="120" max="1400" step="5" data-field="wNiche" value="${state.wNiche}">
                  <span class="field__hint">${state.construct === 'u3' || state.construct === 'p' ? 'Замер по гипроку/штукатурке ДО плитки' : (state.sidesTiled ? 'Чистовой размер между плитками' : 'Черновой размер до укладки плитки')}</span>
                </label>
                <label class="field">
                  <span class="field__label">Глубина ниши (мм)</span>
                  <input class="field__input tabular" type="number" min="80" max="350" step="5" data-field="dNiche" value="${state.dNiche}">
                  <span class="field__hint">Лимит для этого типа: до ${res.construct.maxD} мм</span>
                </label>
              </div>

              ${state.construct === 'g' || state.construct === 'plate' ? `
                <div class="field-grid field-grid--3" style="margin-top:14px;">
                  <label class="field">
                    <span class="field__label">Толщина плитки (мм)</span>
                    <input class="field__input tabular" type="number" min="0" max="25" value="${state.tTile}" data-field="tTile">
                  </label>
                  <label class="field">
                    <span class="field__label">Слой клея (мм)</span>
                    <input class="field__input tabular" type="number" min="0" max="15" value="${state.tGlue}" data-field="tGlue">
                  </label>
                  <label class="field">
                    <span class="field__label">Количество полок (шт.)</span>
                    <input class="field__input tabular" type="number" min="1" max="10" value="${state.qty}" data-field="qty">
                  </label>
                </div>
                <div style="display:flex; flex-direction:column; gap:10px; margin-top:14px;">
                  <label class="check-row">
                    <input type="checkbox" data-check="sidesTiled" ${state.sidesTiled ? 'checked' : ''}>
                    <span>Боковые стенки ниши уже облицованы плиткой (не вычитать толщину плитки по бокам)</span>
                  </label>
                  ${state.construct === 'g' ? `
                    <label class="check-row">
                      <input type="checkbox" data-check="backTiled" ${state.backTiled ? 'checked' : ''}>
                      <span>Замер глубины сделан от чистовой задней стенки (прибавить плитку+клей для выхода заподлицо)</span>
                    </label>
                    <label class="check-row">
                      <input type="checkbox" data-check="flushFront" ${state.flushFront ? 'checked' : ''}>
                      <span>Установить край полки заподлицо с лицевой плиткой</span>
                    </label>
                  ` : `
                    <label class="check-row">
                      <input type="checkbox" data-check="rearGap" ${state.rearGap ? 'checked' : ''}>
                      <span>Оставить задний зазор 5 мм для дополнительного отвода воды</span>
                    </label>
                  `}
                </div>
              ` : `
                <div class="field-grid" style="margin-top:14px;">
                  <label class="field">
                    <span class="field__label">Количество полок в нише (шт.)</span>
                    <input class="field__input tabular" type="number" min="1" max="10" value="${state.qty}" data-field="qty">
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
                      Плитка на все 3 стены укладывается строго после монтажа полок.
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
                  <button type="button" class="finish-opt ${state.finish === f.id ? 'is-active' : ''}" data-finish="${f.id}">
                    <div class="finish-opt__title">${f.label}</div>
                    <div class="finish-opt__sub tabular">${f.fixedBase ? 'от ' + fmt(f.fixedBase) : 'от ' + fmt(res.construct.basePrice)} · ${f.days} раб. дн.</div>
                  </button>
                `).join('')}
              </div>

              ${res.finish.usesRal ? `
                <div class="opt-group">
                  <div class="opt-group__label">
                    <span>Стандартный цвет без доплаты:</span>
                    <strong>${res.ralObj.code} · ${res.ralObj.name}</strong>
                  </div>
                  <div class="swatch-row">
                    ${baseSwatches.map(s => `
                      <button type="button"
                        class="swatch swatch--lg ${state.ralId === s.id ? 'is-active' : ''}"
                        style="background:${s.hex}; ${s.light ? 'border-color:#bbb;' : ''}"
                        title="${s.code} · ${s.name}"
                        aria-label="${s.code} ${s.name}"
                        data-ral="${s.id}">
                      </button>
                    `).join('')}
                  </div>
                </div>
              ` : ''}

              ${res.finish.isCustomRal ? `
                <label class="field">
                  <span class="field__label">Укажите 2–3 подходящих номера по каталогу RAL K7 (по NCS не красим)</span>
                  <input class="field__input" type="text" placeholder="Например: RAL 7032, RAL 7030, RAL 7044" value="${state.customRal}" data-field="customRal">
                  <span class="field__hint">Покрасочный цех закупает порошок под заказ (+5 раб. дн., доплата на весь заказ).</span>
                </label>
              ` : ''}
            </div>

            <!-- STEP 4 -->
            <div class="calc-step">
              <div class="calc-step__head">
                <div class="calc-step__title">Срок изготовления</div>
                <div class="calc-step__num tabular">04 / 04</div>
              </div>
              <label class="urgent-box ${state.urgent ? 'is-active' : ''}">
                <div style="display:flex; gap:12px; align-items:flex-start;">
                  <input type="checkbox" data-check="urgent" ${state.urgent ? 'checked' : ''} style="width:18px; height:18px; margin-top:2px; accent-color:var(--accent);">
                  <div>
                    <div style="font-weight:700; font-size:14px;">Срочное изготовление за 7 рабочих дней (+30%)</div>
                    <div style="font-size:12px; color:var(--ink-2); margin-top:3px;">
                      Ограниченное число срочных слотов в неделю — менеджер подтверждает свободный слот до оплаты.
                    </div>
                  </div>
                </div>
                <span class="tabular" style="font-weight:700; font-size:13px; color:var(--accent); white-space:nowrap;">+30%</span>
              </label>
            </div>
          </div>

          <!-- RIGHT STICKY SPEC -->
          <aside class="calc-summary" aria-label="Итоговая спецификация Полки В3">
            <div class="calc-summary__media">
              <div class="calc-summary__thumb">
                <img src="${res.previewImg}" alt="Превью Полки В3">
              </div>
              <div>
                <div style="font-size:12px; color:var(--ink-muted); font-weight:700;">СПЕЦИФИКАЦИЯ ПОЛКИ В3</div>
                <div style="font-size:16px; font-weight:700; margin-top:4px;">${res.construct.name}</div>
                <div style="font-size:12px; color:var(--ink-2); margin-top:4px;">${res.finishSummary}</div>
              </div>
            </div>

            <div class="calc-summary__body">
              ${res.errors.length ? `<div class="alert-box alert-box--error">${res.errors.join('<br>')}</div>` : ''}
              ${res.warnings.length ? `
                <div class="alert-box">
                  <div>${res.warnings.join('<br>')}</div>
                  ${res.switchSuggestion ? `<button type="button" class="btn btn--sm btn--primary" data-switch="${res.switchSuggestion.target}">${res.switchSuggestion.label}</button>` : ''}
                </div>
              ` : ''}

              <div class="spec-rows tabular">
                <div class="spec-row"><span>Чистый размер полки (Ш × Г)</span><span>${res.wProd} × ${res.dProd} мм</span></div>
                <div class="spec-row"><span>Формула расчёта</span><span style="font-weight:400; max-width:210px;">${res.formulaText}</span></div>
                <div class="spec-row"><span>Сталь и толщина</span><span>AISI 304 · ${res.steelMm} мм</span></div>
                <div class="spec-row"><span>Стенка крепления</span><span>${res.wallH}</span></div>
                <div class="spec-row"><span>Количество</span><span>${res.qty} шт. × ${fmt(res.unitPrice)}</span></div>
                ${res.orderExtra ? `<div class="spec-row"><span>Индивидуальный порошок RAL*</span><span>+${fmt(res.orderExtra)}</span></div>` : ''}
                <div class="spec-row"><span>Срок производства</span><span>${res.leadDays} раб. дн.</span></div>
                <div class="spec-row"><span>Комплектация</span><span>Саморезы${state.finish === 'satin' || state.finish === 'titanium' ? ' + перчатки' : ''}</span></div>
              </div>

              <div class="calc-total tabular">
                <div>
                  <div style="font-size:12px; color:var(--ink-muted);">Итого ориентировочно</div>
                  <div class="calc-total__price">${fmt(res.totalPrice)}</div>
                </div>
                <div style="text-align:right; font-size:12px; color:var(--ink-muted);">
                  доставка отдельно<br>СДЭК / Яндекс / самовывоз
                </div>
              </div>

              ${res.isOversizePrice || state.finish === 'matte' || state.finish === 'ral_custom' || state.construct === 'plate' ? `
                <div class="calc-total__note">
                  *В прототипе шаги свыше 400×200 мм, цена Пластины, матования и доплаты RAL K7 показаны ориентировочно — подставим точный прайс после подтверждения Марии.
                </div>
              ` : ''}

              <div style="display:flex; flex-direction:column; gap:10px;">
                <button type="button" class="btn btn--primary btn--block" id="calcAddCart" ${res.errors.length ? 'disabled' : ''}>
                  ${res.isCustomReview ? 'Отправить спецификацию на проверку инженеру' : 'Добавить расчёт в корзину'}
                </button>
                <button type="button" class="btn btn--outline btn--block" id="calcCopyTg" ${res.errors.length ? 'disabled' : ''}>
                  Скопировать расчёт для Telegram / менеджера
                </button>
              </div>

              <div style="border-top:1px solid var(--line); padding-top:14px;">
                <div style="font-size:12px; font-weight:700; margin-bottom:10px;">
                  Добавить в том же цвете (${res.finish.usesRal ? res.ralObj.code : 'AISI 304'}):
                </div>
                <div style="display:flex; flex-direction:column; gap:8px;">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; font-size:13px;">
                    <span>Держатель бумаги #1 · <strong class="tabular">6 500 ₽</strong></span>
                    <button type="button" class="btn btn--sm btn--outline" data-upsell="holder-1">+ Добавить</button>
                  </div>
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; font-size:13px;">
                    <span>Полка В4 (500 мм, 5–6 дн.) · <strong class="tabular">7 500 ₽</strong></span>
                    <button type="button" class="btn btn--sm btn--outline" data-upsell="v4">+ Добавить</button>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      `;

      // Bind events
      rootEl.querySelectorAll('[data-tile]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.tileInstalled = btn.dataset.tile === 'yes';
          if (state.tileInstalled) {
            state.sidesTiled = true;
            state.backTiled = true;
            if (CONSTRUCTS[state.construct].needsPreTile) state.construct = 'g';
          } else {
            state.sidesTiled = false;
            state.backTiled = false;
          }
          render();
        });
      });

      rootEl.querySelectorAll('[data-construct]').forEach(btn => {
        btn.addEventListener('click', () => {
          if (btn.disabled) return;
          state.construct = btn.dataset.construct;
          render();
        });
      });

      rootEl.querySelectorAll('[data-field]').forEach(inp => {
        inp.addEventListener('change', () => {
          const k = inp.dataset.field;
          state[k] = inp.type === 'number' ? Number(inp.value) : inp.value;
          render();
        });
      });

      rootEl.querySelectorAll('[data-check]').forEach(chk => {
        chk.addEventListener('change', () => {
          state[chk.dataset.check] = chk.checked;
          render();
        });
      });

      rootEl.querySelectorAll('[data-finish]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.finish = btn.dataset.finish;
          render();
        });
      });

      rootEl.querySelectorAll('[data-ral]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.ralId = btn.dataset.ral;
          render();
        });
      });

      rootEl.querySelectorAll('[data-switch]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.tileInstalled = false;
          state.construct = btn.dataset.switch;
          render();
        });
      });

      const addBtn = rootEl.querySelector('#calcAddCart');
      if (addBtn) {
        addBtn.addEventListener('click', () => {
          window.SGIB_APP.addToCart({
            key: `v3-${state.construct}-${res.wProd}x${res.dProd}-${state.finish}-${state.ralId}-${state.urgent}`,
            sku: `SG-BN-V3-${res.construct.code}-${res.wProd}x${res.dProd}`,
            name: `Полка В3 (${res.construct.name}, ${res.wProd}×${res.dProd} мм)`,
            price: res.unitPrice,
            qty: res.qty,
            img: res.previewImg,
            options: [
              `Ниша: ${state.wNiche}×${state.dNiche} мм (плитка+клей ${res.tTotal} мм)`,
              `Чистый размер: ${res.wProd}×${res.dProd} мм · сталь AISI 304 (${res.steelMm} мм)`,
              `Покрытие: ${res.finishSummary}`,
              `Срок: ${state.urgent ? 'Срочно 7 раб. дн. (+30%)' : res.leadDays + ' раб. дн.'}`
            ]
          });
        });
      }

      const copyBtn = rootEl.querySelector('#calcCopyTg');
      if (copyBtn) {
        copyBtn.addEventListener('click', () => {
          const text = [
            `Запрос расчёта SGIB Полка В3:`,
            `• Конструктив: ${res.construct.name}`,
            `• Ниша: ${state.wNiche}×${state.dNiche} мм (плитка+клей ${res.tTotal} мм)`,
            `• Чистый размер полки: ${res.wProd}×${res.dProd} мм (сталь ${res.steelMm} мм)`,
            `• Покрытие: ${res.finishSummary}`,
            `• Количество: ${res.qty} шт.`,
            `• Срок: ${res.leadDays} раб. дн.${state.urgent ? ' (СРОЧНО +30%)' : ''}`,
            `• Ориентир итого: ${fmt(res.totalPrice)}`
          ].join('\n');
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).catch(() => {});
          }
          window.SGIB_APP.toast('Спецификация скопирована — готова к отправке менеджеру в Telegram');
        });
      }

      rootEl.querySelectorAll('[data-upsell]').forEach(btn => {
        btn.addEventListener('click', () => {
          const prod = window.SGIB_DATA.products.find(p => p.id === btn.dataset.upsell);
          if (!prod) return;
          const colorLabel = res.finish.usesRal ? `${res.ralObj.code} (${res.ralObj.name})` : 'В комплект к В3';
          window.SGIB_APP.addToCart({
            key: `${prod.id}-${colorLabel}`,
            sku: prod.sku,
            name: prod.shortTitle,
            price: prod.price,
            qty: 1,
            img: prod.gallery[0].src,
            options: [`Цвет: ${colorLabel}`, `Размер: ${prod.dims}`]
          });
        });
      });
    }

    render();
  };
})();
