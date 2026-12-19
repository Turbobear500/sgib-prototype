// SGIB Redesign Interactive Prototype — Multi-page Router, RAL Switcher, Cart & Views
(function () {
  const DATA = window.SGIB_DATA;

  // Authentic SG monogram SVG traced from SGIB technical PDFs (continuous bent-sheet line)
  const SG_LOGO_SVG = `
    <svg class="brand-mark" viewBox="0 0 132 68" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
      <path d="M56 8 H8 V34 H96 A16 16 0 0 1 96 66 H84 A28 28 0 0 1 56 38 V34 A26 26 0 0 1 82 8 H124" />
    </svg>`;

  const ICONS = {
    arrow: `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 8h10M9 4l4 4-4 4"/></svg>`,
    cart: `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M2 3h2l1.6 7.5h7.4L14.5 5H4.8"/><circle cx="6.5" cy="13.2" r="1"/><circle cx="12" cy="13.2" r="1"/></svg>`,
    tg: `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M14.5 2.2 1.8 7.2l4.4 1.5 1.5 4.4 2.3-2.5 3.1 2.2 1.4-10.6Z"/><path d="M6.2 8.7 11.4 5"/></svg>`,
    check: `<svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 8.5 6.3 12 13 4.5"/></svg>`,
    menu: `<svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M2 5h14M2 9h14M2 13h14"/></svg>`,
    close: `<svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 4l10 10M14 4 4 14"/></svg>`,
    ext: `<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6 3h7v7M13 3 6 10M11 9v4H3V5h4"/></svg>`,
    doc: `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M4 2h5.5L13 5.5V14H4V2Z"/><path d="M9.5 2v3.5H13"/></svg>`
  };

  const state = {
    cart: [],
    cartOpen: false,
    mobileNavOpen: false,
    homeFilter: 'all',
    homeV3Ral: 'ral9005',
    cardSwatches: { v3: 'ral9005', 'stolik-2': 'ral3020' }
  };

  function fmt(n) {
    return Number(n).toLocaleString('ru-RU') + ' ₽';
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-show');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove('is-show'), 3200);
  }

  function updateCartBadge() {
    const totalQty = state.cart.reduce((s, i) => s + i.qty, 0);
    document.querySelectorAll('[data-cart-count]').forEach(el => {
      el.textContent = totalQty;
    });
  }

  function openCart() {
    state.cartOpen = true;
    renderCartDrawer();
    document.getElementById('cartBackdrop').classList.add('is-open');
    document.getElementById('cartDrawer').classList.add('is-open');
  }

  function closeCart() {
    state.cartOpen = false;
    document.getElementById('cartBackdrop').classList.remove('is-open');
    document.getElementById('cartDrawer').classList.remove('is-open');
  }

  function addToCart(item) {
    const existing = state.cart.find(c => c.key === item.key);
    if (existing) existing.qty += item.qty || 1;
    else state.cart.push({ ...item, qty: item.qty || 1 });
    updateCartBadge();
    openCart();
    showToast(`Добавлено: ${item.name}`);
  }

  function renderCartDrawer() {
    const body = document.getElementById('cartDrawerBody');
    const foot = document.getElementById('cartDrawerFoot');
    if (!body || !foot) return;

    if (!state.cart.length) {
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

    const subtotal = state.cart.reduce((s, it) => s + it.price * it.qty, 0);

    body.innerHTML = `
      <div>
        ${state.cart.map((it, idx) => `
          <div class="cart-item">
            <div class="cart-item__img"><img src="${it.img}" alt="${it.name}"></div>
            <div>
              <div style="display:flex; justify-content:space-between; gap:8px; align-items:flex-start;">
                <div style="font-weight:700; font-size:14px; line-height:1.25;">${it.name}</div>
                <button type="button" data-cart-rm="${idx}" aria-label="Удалить" style="color:var(--ink-muted); font-size:18px; line-height:1;">×</button>
              </div>
              <div style="font-size:11px; color:var(--ink-muted); margin-top:2px;">Арт. ${it.sku}</div>
              <div class="cart-item__opts">${(it.options || []).join('<br>')}</div>
              <div style="display:flex; justify-content:space-between; align-items:center; gap:10px;">
                <div class="qty-ctrl tabular">
                  <button type="button" data-cart-dec="${idx}">−</button>
                  <span>${it.qty}</span>
                  <button type="button" data-cart-inc="${idx}">+</button>
                </div>
                <strong class="tabular" style="font-size:15px;">${fmt(it.price * it.qty)}</strong>
              </div>
            </div>
          </div>
        `).join('')}
      </div>

      <form id="cartOrderForm" style="display:flex; flex-direction:column; gap:12px;">
        <div style="font-size:14px; font-weight:700; padding-top:4px;">Оформление заявки (без списания до проверки размеров)</div>
        <label class="field">
          <span class="field__label">Имя *</span>
          <input class="field__input" name="name" required placeholder="Как к вам обращаться">
        </label>
        <div class="field-grid">
          <label class="field">
            <span class="field__label">Телефон *</span>
            <input class="field__input" name="phone" type="tel" required placeholder="+7 (___) ___-__-__">
          </label>
          <label class="field">
            <span class="field__label">Telegram / Email</span>
            <input class="field__input" name="tg" placeholder="@username">
          </label>
        </div>
        <label class="field">
          <span class="field__label">Город и способ доставки</span>
          <select class="field__select" name="delivery">
            <option value="cdek">СДЭК по России (авторасчёт после заполнения габаритов)</option>
            <option value="pek">ПЭК — крупногабарит в жёсткой обрешётке</option>
            <option value="yandex">Яндекс Доставка по Санкт-Петербургу</option>
            <option value="pickup">Самовывоз — ЛО, д. Пески, ул. Кооперативная, 6 (бесплатно)</option>
          </select>
        </label>
        <label class="field">
          <span class="field__label">Код RAL K7 или комментарий к размерам</span>
          <textarea class="field__textarea" name="comment" placeholder="Укажите нестандартный код RAL K7, размеры ниши или пожелания по срокам"></textarea>
        </label>
        <label class="check-row">
          <input type="checkbox" name="isDesigner" id="cartDesignerChk">
          <span><strong>Я дизайнер / комплектатор</strong> — учесть дизайнерский бонус 10% (скидка клиенту или агентский договор)</span>
        </label>
        <label class="check-row" style="padding:10px 12px; background:var(--bg-sheet); border:1px solid var(--line);">
          <input type="checkbox" name="pdConsent" id="cartPdChk" required>
          <span>Соглашаюсь с <a href="#/dostavka" data-close-cart style="text-decoration:underline;">Политикой обработки персональных данных</a> и <a href="#/dostavka" data-close-cart style="text-decoration:underline;">Публичной офертой</a> ИП Бельчевская М.Ю. <em>(галочка снята по умолчанию — 152-ФЗ)</em></span>
        </label>
        <button type="submit" class="btn btn--primary btn--block" style="margin-top:4px;">Отправить заявку менеджеру</button>
      </form>
    `;

    foot.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:baseline;">
        <span style="font-size:13px; color:var(--ink-2);">Итого за изделия:</span>
        <strong class="tabular" style="font-size:22px;">${fmt(subtotal)}</strong>
      </div>
      <div style="font-size:11px; color:var(--ink-muted); line-height:1.4;">
        Менеджер проверит размеры, цвет и срок, затем направит ссылку на оплату СБП/картой или счёт для юрлица на <strong>ИП Бельчевская М.Ю.</strong>
      </div>
    `;

    body.querySelectorAll('[data-cart-rm]').forEach(b => b.addEventListener('click', () => {
      state.cart.splice(Number(b.dataset.cartRm), 1);
      updateCartBadge();
      renderCartDrawer();
    }));
    body.querySelectorAll('[data-cart-dec]').forEach(b => b.addEventListener('click', () => {
      const it = state.cart[Number(b.dataset.cartDec)];
      if (it.qty > 1) it.qty--; else state.cart.splice(Number(b.dataset.cartDec), 1);
      updateCartBadge();
      renderCartDrawer();
    }));
    body.querySelectorAll('[data-cart-inc]').forEach(b => b.addEventListener('click', () => {
      state.cart[Number(b.dataset.cartInc)].qty++;
      updateCartBadge();
      renderCartDrawer();
    }));

    const form = body.querySelector('#cartOrderForm');
    if (form) {
      form.addEventListener('submit', e => {
        e.preventDefault();
        const fd = new FormData(form);
        if (!fd.get('pdConsent')) {
          showToast('Подтвердите согласие на обработку персональных данных');
          return;
        }
        const orderNum = Math.floor(1000 + Math.random() * 9000);
        state.cart = [];
        updateCartBadge();
        body.innerHTML = `
          <div style="padding:24px 0;">
            <div style="display:inline-flex; padding:5px 10px; background:var(--ok-bg); color:var(--ok-ink); font-size:12px; font-weight:700; margin-bottom:14px;">ЗАЯВКА № SG-${orderNum} ПРИНЯТА</div>
            <h3 class="h3" style="margin-bottom:10px;">Спасибо, ${fd.get('name')}!</h3>
            <p style="font-size:14px; color:var(--ink-2); margin:0 0 18px;">
              Менеджер SGIB проверит размеры, наличие цвета RAL и свяжется с вами в рабочее время по телефону <strong>${fd.get('phone')}</strong>.
            </p>
            <div style="padding:14px; background:var(--bg-sheet); border:1px solid var(--line); font-size:12px; color:var(--ink-2); margin-bottom:20px;">
              <strong>Юридический продавец:</strong> ${DATA.brand.legalName}, ИНН ${DATA.brand.inn}<br>
              <em>В новом сайте подтверждение остаётся на защищённом HTTPS без редиректа на http:// и без реквизитов старого ИП.</em>
            </div>
            <button type="button" class="btn btn--primary btn--block" data-close-cart>Вернуться на сайт</button>
          </div>`;
        foot.innerHTML = '';
        body.querySelector('[data-close-cart]').addEventListener('click', closeCart);
      });
    }
  }

  function renderProductCard(p) {
    const activeRal = state.cardSwatches[p.id] || p.defaultColor || 'ral9005';
    const mainImg = (p.colorImages && p.colorImages[activeRal]) ? p.colorImages[activeRal] : p.gallery[0].src;
    const base4 = DATA.ralColors.filter(r => r.isBase4);
    const hasInteractiveSwatches = Boolean(p.colorImages);

    return `
      <article class="prod-card" data-prod-card="${p.id}">
        <a href="#/product/${p.id}" class="prod-card__media">
          <img class="img-main" src="${mainImg}" alt="${p.seoTitle}" loading="lazy">
          ${!hasInteractiveSwatches && p.hoverImg ? `<img class="img-hover" src="${p.hoverImg}" alt="${p.shortTitle} в интерьере" loading="lazy">` : ''}
          ${p.badge ? `<span class="prod-card__tag ${p.badgeType === 'red' ? 'prod-card__tag--red' : p.badgeType === 'dark' ? 'prod-card__tag--dark' : ''}">${p.badge}</span>` : ''}
        </a>
        <div class="prod-card__info">
          <div class="prod-card__top">
            <a href="#/product/${p.id}" class="prod-card__name">${p.shortTitle}</a>
            <span class="prod-card__price tabular">от ${fmt(p.price)}</span>
          </div>
          <div class="prod-card__dims tabular">${p.dims}</div>
          <div class="swatch-row" style="margin-top:4px;">
            ${base4.map(s => `
              <button type="button"
                class="swatch ${activeRal === s.id ? 'is-active' : ''}"
                style="background:${s.hex}; ${s.light ? 'border-color:#bbb;' : ''}"
                title="${s.code} · ${s.name}${hasInteractiveSwatches ? ' (нажмите для предпросмотра)' : ''}"
                aria-label="${p.shortTitle} — ${s.name}"
                data-card-swatch="${p.id}:${s.id}">
              </button>
            `).join('')}
            ${hasInteractiveSwatches ? `<span style="font-size:11px; color:var(--ink-muted); margin-left:2px;">клик = цвет</span>` : `<span style="font-size:11px; color:var(--ink-muted); margin-left:2px;">+ RAL K7</span>`}
          </div>
        </div>
      </article>
    `;
  }

  // ==================== VIEWS ====================

  function viewHome() {
    const v3 = DATA.products.find(p => p.id === 'v3');
    const v3Img = v3.colorImages[state.homeV3Ral] || 'assets/img/v3_ral9005.webp';
    const v3RalObj = DATA.ralColors.find(r => r.id === state.homeV3Ral) || DATA.ralColors[0];
    const base4 = DATA.ralColors.filter(r => r.isBase4);

    const filtered = state.homeFilter === 'all'
      ? DATA.products.slice(0, 12)
      : DATA.products.filter(p => p.category === state.homeFilter);

    return `
      <!-- HERO -->
      <section class="hero">
        <div class="hero-grid">
          <div class="hero-copy">
            <div class="hero-copy__main">
              <h1 class="h1">Металлические полки под плитку и мебель из стали от производителя</h1>
              <p class="lead">
                Собственный цех в Ленинградской области. Нержавеющая сталь AISI 304, порошковый муар по каталогу RAL K7 и ручное сатинирование. Изготовление точно под размер вашей ниши и доставка по всей России.
              </p>
              <div class="hero-cta">
                <a href="#/polki-v-nishu" class="btn btn--primary">Рассчитать Полку В3 в нишу ${ICONS.arrow}</a>
                <a href="#/catalog" class="btn btn--outline">Смотреть каталог (42 SKU)</a>
              </div>
            </div>
            <div class="hero-ledger tabular">
              <div class="hero-ledger__item"><strong>Сталь 2–3 мм · AISI 304</strong>Прямой контакт с водой без коррозии</div>
              <div class="hero-ledger__item"><strong>Точность до 1 мм</strong>Под размер вашей ниши без подрезки плитки</div>
              <div class="hero-ledger__item"><strong>200+ оттенков RAL K7</strong>7 базовых цветов + ручное сатинирование</div>
              <div class="hero-ledger__item"><strong>Саморезы в комплекте</strong>+ монтажные перчатки для сатинирования</div>
            </div>
          </div>
          <div class="hero-media">
            <img src="assets/img/v3_1.webp" alt="Встроенные полки SGIB В3 в душевой нише" width="1100" height="1466" fetchpriority="high">
            <a href="#/polki-v-nishu" class="hero-media__caption">
              <div>
                <strong>Полка В3 скрытого монтажа под плитку</strong>
                <div style="color:#c8c8c4; font-size:12px;">от 9 000 ₽ · 4 конструктива · срочно за 7 раб. дн. (+30%)</div>
              </div>
              <span style="display:inline-flex; align-items:center; gap:6px; font-weight:700; white-space:nowrap;">Калькулятор ${ICONS.arrow}</span>
            </a>
          </div>
        </div>
      </section>

      <!-- PROOF & PRESS BAR -->
      <section class="proof-bar">
        <div class="wrap">
          <div class="proof-grid">
            <div class="proof-cell">
              <div class="proof-cell__title">Цех в д. Пески (ЛО)</div>
              <p class="proof-cell__desc">Цельная гибка, сварка и ручная шлифовка на собственном производстве.</p>
            </div>
            <div class="proof-cell">
              <div class="proof-cell__title">Доставка по всей РФ</div>
              <p class="proof-cell__desc">СДЭК для полок, ПЭК в жёсткой обрешётке для мебели, Яндекс по СПб.</p>
            </div>
            <div class="proof-cell">
              <div class="proof-cell__title">Дизайнерам 10–15%*</div>
              <p class="proof-cell__desc">25+ 3D-моделей на 3ddd, образцы, безнал и изготовление по эскизам.</p>
            </div>
            <div class="proof-cell">
              <div class="proof-cell__title">Официальная гарантия</div>
              <p class="proof-cell__desc">Единые условия и документы от ИП Бельчевская М.Ю.</p>
            </div>
          </div>
          <div class="press-row">
            <span class="press-row__label">О нас пишут</span>
            <div class="press-links">
              <a class="press-link" href="https://realty.yandex.ru/journal/post/mebel-iz-metalla-rossiyskie-brendy/" target="_blank" rel="noopener">
                Яндекс Недвижимость <span>· 11 июля 2026</span> ${ICONS.ext}
              </a>
              <a class="press-link" href="https://t-j.ru/short/shoe-racks/" target="_blank" rel="noopener">
                Т—Ж · подборка обувниц <span>· Обувница 3</span> ${ICONS.ext}
              </a>
              <a class="press-link" href="#/designers">
                Коллаборация AV INTERIORS <span>· Полка 7 и Стеллаж 3</span> ${ICONS.arrow}
              </a>
            </div>
          </div>
        </div>
      </section>

      <!-- FLAGSHIP V3 WITH LIVE RAL PREVIEW -->
      <section class="section">
        <div class="wrap">
          <div class="v3-band">
            <div>
              <div class="v3-band__visual">
                <img id="homeV3Img" src="${v3Img}" alt="Полка В3 в цвете ${v3RalObj.name}">
                <div class="pdp-stage__badge tabular" id="homeV3Badge">${v3RalObj.code} · ${v3RalObj.name}</div>
              </div>
              <div style="display:flex; align-items:center; justify-content:space-between; gap:12px; margin-top:14px; flex-wrap:wrap;">
                <span style="font-size:13px; color:var(--ink-2);">Попробуйте переключить базовый цвет муара:</span>
                <div class="swatch-row">
                  ${base4.map(s => `
                    <button type="button"
                      class="swatch swatch--lg ${state.homeV3Ral === s.id ? 'is-active' : ''}"
                      style="background:${s.hex}; ${s.light ? 'border-color:#bbb;' : ''}"
                      title="${s.code} · ${s.name}"
                      aria-label="Полка В3 ${s.name}"
                      data-home-v3-ral="${s.id}">
                    </button>
                  `).join('')}
                </div>
              </div>
            </div>

            <div>
              <h2 class="h2">Полка В3 под плитку — главный бестселлер SGIB</h2>
              <p class="lead" style="margin-top:16px;">
                Встраивается в душевую нишу со скрытым креплением на этапе укладки плитки или в межплиточный шов. В отличие от серийных полок с маркетплейсов (40 или 60 см), изготавливается точно под вашу нишу — плитку не приходится подрезать.
              </p>
              <div class="v3-specs-list tabular">
                <div class="v3-specs-list__cell">
                  <div class="v3-specs-list__val">от 9 000 ₽</div>
                  <div class="v3-specs-list__lbl">порошковый муар (AISI 304)</div>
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
              <p class="sec-head__sub">Каждая категория — отдельная быстрая страница со своими фильтрами, размерами и сроками.</p>
            </div>
            <a href="#/catalog" class="link-arrow">Все изделия ${ICONS.arrow}</a>
          </div>
          <div class="cat-grid">
            ${DATA.categories.map(c => `
              <a href="${c.route}" class="cat-tile ${c.wide ? 'cat-tile--wide' : ''}">
                <div class="cat-tile__img"><img src="${c.img}" alt="${c.title}" loading="lazy"></div>
                <div class="cat-tile__body">
                  <div>
                    <div class="cat-tile__title">${c.title}</div>
                    <div class="cat-tile__meta tabular">${c.count} позиций · от ${fmt(c.priceFrom)}</div>
                  </div>
                  ${ICONS.arrow}
                </div>
              </a>
            `).join('')}
          </div>
        </div>
      </section>

      <!-- FEATURED PRODUCTS WITH LIVE COLOR SWITCHING -->
      <section class="section">
        <div class="wrap">
          <div class="sec-head">
            <div>
              <h2 class="h2">Популярные модели и быстрая отгрузка</h2>
              <p class="sec-head__sub">У Полки В3 и Журнального столика 2 клик по цветному кружку сразу меняет цвет изделия на месте.</p>
            </div>
            <a href="#/catalog" class="link-arrow">Открыть полный каталог ${ICONS.arrow}</a>
          </div>
          <div class="filter-bar" role="tablist">
            <button type="button" class="filter-tab ${state.homeFilter === 'all' ? 'is-active' : ''}" data-home-filter="all">Хиты (12)</button>
            <button type="button" class="filter-tab ${state.homeFilter === 'vannaya' ? 'is-active' : ''}" data-home-filter="vannaya">Для ванной и ниш</button>
            <button type="button" class="filter-tab ${state.homeFilter === 'stoliki' ? 'is-active' : ''}" data-home-filter="stoliki">Столики</button>
            <button type="button" class="filter-tab ${state.homeFilter === 'stelazhi' ? 'is-active' : ''}" data-home-filter="stelazhi">Стеллажи и консоли</button>
            <button type="button" class="filter-tab ${state.homeFilter === 'polki' ? 'is-active' : ''}" data-home-filter="polki">Настенные полки</button>
            <button type="button" class="filter-tab ${state.homeFilter === 'obuvnici' ? 'is-active' : ''}" data-home-filter="obuvnici">Обувницы</button>
          </div>
          <div class="prod-grid">
            ${filtered.map(renderProductCard).join('')}
          </div>
        </div>
      </section>

      <!-- COATINGS & FINISHES -->
      <section class="section section--sheet">
        <div class="wrap">
          <div class="sec-head">
            <div>
              <h2 class="h2">Покрытия и текстуры металла</h2>
              <p class="sec-head__sub">Четыре чётко разделённых технологии — от 200+ оттенков порошкового муара до ручной шлифовки нержавеющей стали.</p>
            </div>
            <a href="#/pokrytiya" class="link-arrow">Справочник покрытий и веер ${ICONS.arrow}</a>
          </div>
          <div class="coat-grid">
            <div class="coat-card">
              <div class="coat-card__img"><img src="assets/img/sw_9005_0.webp" alt="Порошковый муар RAL K7" loading="lazy"></div>
              <div class="coat-card__body">
                <h3 class="h3">Порошковый муар RAL K7</h3>
                <p style="font-size:13px; color:var(--ink-2); margin:0;">7 стандартных цветов без доплаты + любой оттенок из каталога RAL K7 с запеканием в печи.</p>
                <div class="coat-card__meta tabular"><span>В3 от 9 000 ₽</span><span>14–19 раб. дн.</span></div>
              </div>
            </div>
            <div class="coat-card">
              <div class="coat-card__img"><img src="assets/img/v3_4.webp" alt="Ручное сатинирование AISI 304" loading="lazy"></div>
              <div class="coat-card__body">
                <h3 class="h3">Ручное сатинирование</h3>
                <p style="font-size:13px; color:var(--ink-2); margin:0;">Направленная шлифовка AISI 304 мастером вручную, сборка гибом без сварки. Монтажные перчатки в комплекте.</p>
                <div class="coat-card__meta tabular"><span>В3 от 14 000 ₽</span><span>17 раб. дн.</span></div>
              </div>
            </div>
            <div class="coat-card">
              <div class="coat-card__img"><img src="assets/img/maria_satin_vs_matte.webp" alt="Матование нержавеющей стали" loading="lazy"></div>
              <div class="coat-card__body">
                <h3 class="h3">Матование нержавейки</h3>
                <p style="font-size:13px; color:var(--ink-2); margin:0;">Равномерная мелкозернистая матовая текстура без направленных бликов — бюджетная альтернатива сатинированию.</p>
                <div class="coat-card__meta tabular"><span>Прайс уточняется*</span><span>14 раб. дн.</span></div>
              </div>
            </div>
            <div class="coat-card">
              <div class="coat-card__img"><img src="assets/img/v3_ed2.webp" alt="Нитрид титана золотой" loading="lazy"></div>
              <div class="coat-card__body">
                <h3 class="h3">Сатин + нитрид титана</h3>
                <p style="font-size:13px; color:var(--ink-2); margin:0;">Ручное сатинирование с благородным золотым напылением под латунную и золотую сантехнику.</p>
                <div class="coat-card__meta tabular"><span>В3 от 16 000 ₽</span><span>21 раб. день</span></div>
              </div>
            </div>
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
              <p class="step-col__text">Менеджер проверяет конструктив, толщину плитки и наличие порошка RAL K7.</p>
            </div>
            <div class="step-col">
              <div class="step-col__num tabular">03</div>
              <div class="step-col__title">Удобная оплата</div>
              <p class="step-col__text">СБП, банковская карта или безналичный счёт для студий и юрлиц на ИП Бельчевскую.</p>
            </div>
            <div class="step-col">
              <div class="step-col__num tabular">04</div>
              <div class="step-col__title">Производство в д. Пески</div>
              <p class="step-col__text">10–21 рабочий день (или срочный слот за 7 раб. дн. +30%) с контролем геометрии.</p>
            </div>
            <div class="step-col">
              <div class="step-col__num tabular">05</div>
              <div class="step-col__title">Бережная доставка</div>
              <p class="step-col__text">Жёсткая упаковка: СДЭК, ПЭК по России, Яндекс по СПб или самовывоз с цеха.</p>
            </div>
          </div>
        </div>
      </section>

      <!-- WORKSHOP & CRAFT -->
      <section class="section section--sheet">
        <div class="wrap">
          <div class="split-2">
            <div>
              <h2 class="h2">Собственное производство в Ленинградской области</h2>
              <p class="lead" style="margin-top:16px;">
                Мы работаем с цельным металлическим листом: лазерная резка, гибка, точная сварка и ручная доводка поверхности. При ручном сатинировании мастер вручную зачищает следы гибочного станка, чтобы полка выглядела как единая монолитная деталь.
              </p>
              <div style="margin-top:24px; padding-top:20px; border-top:1px solid var(--line); display:flex; flex-direction:column; gap:10px; font-size:14px; color:var(--ink-2);">
                <div><strong>Адрес цеха и самовывоза:</strong> ${DATA.brand.address}</div>
                <div><strong>Спецпроекты и стеновые панели:</strong> делаем индивидуальные изделия по чертежам и стеновые панели из заводской сатинированной нержавейки.</div>
              </div>
              <div style="margin-top:24px; display:flex; gap:12px; flex-wrap:wrap;">
                <a href="#/dostavka" class="btn btn--outline">Упаковка и доставка</a>
                <a href="#/contact" class="btn btn--outline">Карта проезда</a>
              </div>
            </div>
            <div class="workshop-gallery">
              <div class="workshop-gallery__item workshop-gallery__item--wide">
                <video src="assets/video/v3_satin_demo.mp4" autoplay muted loop playsinline controls aria-label="Ручное сатинирование Полок В3 в цехе SGIB"></video>
              </div>
              <div class="workshop-gallery__item">
                <img src="assets/img/maria_satin_v2_1.webp" alt="Ручная шлифовка нержавеющей стали SGIB" loading="lazy">
              </div>
              <div class="workshop-gallery__item">
                <img src="assets/img/maria_samples_plates.webp" alt="Фирменные металлические образцы с гравировкой SGIB" loading="lazy">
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
                40–60% наших заказов — совместные проекты с интерьерными студиями. Работаем по единой розничной цене: бонус 10–15%* можно отдать скидкой клиенту или получить по агентскому договору после отгрузки на объект.
              </p>
              <div style="display:flex; gap:12px; flex-wrap:wrap; margin-top:28px;">
                <a href="#/designers" class="btn btn--on-dark">Условия и база 3D-моделей ${ICONS.arrow}</a>
                <a href="#/pokrytiya" class="btn btn--on-dark-outline">Заказать веер и бирки SGIB</a>
              </div>
            </div>
            <div style="border-top:1px solid var(--line-dark);">
              <div style="display:flex; justify-content:space-between; padding:16px 0; border-bottom:1px solid var(--line-dark);">
                <span>Дизайнерский бонус</span><strong class="tabular">10–15%*</strong>
              </div>
              <div style="display:flex; justify-content:space-between; padding:16px 0; border-bottom:1px solid var(--line-dark);">
                <span>Готовые 3D-модели на 3ddd.ru</span><strong class="tabular">25 моделей</strong>
              </div>
              <div style="display:flex; justify-content:space-between; padding:16px 0; border-bottom:1px solid var(--line-dark);">
                <span>Веер RAL + металлические образцы</span><strong>Бесплатно студиям*</strong>
              </div>
              <div style="display:flex; justify-content:space-between; padding:16px 0; border-bottom:1px solid var(--line-dark);">
                <span>Индивидуальные эскизы и стеновые панели</span><strong>Безнал ИП Бельчевская</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- CLEAN INTERIOR CASES (REPLACES OLD SCREENSHOTS & PEK WAYBILL) -->
      <section class="section">
        <div class="wrap">
          <div class="sec-head">
            <div>
              <h2 class="h2">Реализованные объекты и отзывы</h2>
              <p class="sec-head__sub">Вместо старых ч/б скриншотов переписок и накладной ПЭК — чистые карточки с реальными фото в интерьере и ссылкой на Яндекс Карты.</p>
            </div>
            <span style="font-size:12px; color:var(--ink-muted);">*Тексты заменим на реальные отзывы с согласием клиентов</span>
          </div>
          <div class="review-grid">
            <article class="review-card">
              <div class="review-card__img"><img src="assets/img/v3_0.webp" alt="Полка В3 в душевой нише" loading="lazy"></div>
              <div class="review-card__body">
                <p class="review-card__text">«Заказывали 5 полок В3 точно в размер узкой душевой ниши. Плиточник отметил идеальную геометрию и саморезы в комплекте — боковые зазоры по 3 мм смотрятся как парящие.»</p>
                <div class="review-card__foot">
                  <span>Анна К. · Москва</span>
                  <a href="#/product/v3" style="font-weight:700; color:var(--ink);">Полка В3 →</a>
                </div>
              </div>
            </article>
            <article class="review-card">
              <div class="review-card__img"><img src="assets/img/stolik2_gal_1.webp" alt="Журнальный столик 2 в гостиной" loading="lazy"></div>
              <div class="review-card__body">
                <p class="review-card__text">«Брали модульный столик 2 в проект гостиной — заказчик сразу оценил толщину стали и глубокий матовый муар. Доехал ПЭКом в обрешётке без единой царапины.»</p>
                <div class="review-card__foot">
                  <span>Студия комплектации · Санкт-Петербург</span>
                  <a href="#/product/stolik-2" style="font-weight:700; color:var(--ink);">Столик 2 →</a>
                </div>
              </div>
            </article>
            <article class="review-card">
              <div class="review-card__img"><img src="assets/img/obuv3_1.webp" alt="Обувница 3 в прихожей" loading="lazy"></div>
              <div class="review-card__body">
                <p class="review-card__text">«Узкая прихожая, долго искали настенную обувницу глубиной до 15 см. Увидели SGIB в подборке Т—Ж, покрасили в цвет входной двери по RAL K7 — встала идеально.»</p>
                <div class="review-card__foot">
                  <span>Дмитрий Р. · Казань</span>
                  <a href="#/product/obuv-3" style="font-weight:700; color:var(--ink);">Обувница 3 →</a>
                </div>
              </div>
            </article>
          </div>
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
                  <div class="faq-item__body">Да. Все полки серии В изготавливаются из медицинской нержавеющей стали марки AISI 304 (2–3 мм), которая не ржавеет при прямом контакте с водой и паром.</div>
                </details>
                <details class="faq-item">
                  <summary>Как правильно измерить нишу до укладки плитки?</summary>
                  <div class="faq-item__body">Для Г-образной полки из черновой ширины ниши вычитается удвоенная толщина плитки с клеем и 6 мм (по 3 мм зазора с боков). Для варианта на 3 стенки замер делается строго по гипроку, а плитка укладывается после монтажа полки. Калькулятор на странице <a href="#/polki-v-nishu" style="text-decoration:underline;">/polki-v-nishu</a> считает всё автоматически.</div>
                </details>
                <details class="faq-item">
                  <summary>Можно ли ускорить изготовление, если плиточник уже на объекте?</summary>
                  <div class="faq-item__body">Да, для полок серии В доступна опция срочного производства за 7 рабочих дней (+30% к стоимости). Количество срочных слотов в неделю ограничено, слот подтверждается до оплаты.</div>
                </details>
                <details class="faq-item">
                  <summary>Как ухаживать за сатинированной нержавейкой?</summary>
                  <div class="faq-item__body">Устанавливать строго в монтажных перчатках из комплекта. Для уборки — мягкая ткань и мыльный раствор (например, с Fairy). Кислоты, хлор и абразивы категорически запрещены.</div>
                </details>
              </div>
            </div>
            <div style="background:#fff; border:1px solid var(--ink); padding:28px;">
              <h3 class="h3" style="margin-bottom:8px;">Прислать размеры ниши или эскиз</h3>
              <p style="font-size:14px; color:var(--ink-2); margin:0 0 20px;">Подберём конструктив, рассчитаем точную стоимость и подскажем свободный срок производства.</p>
              <form class="quick-lead-form" style="display:flex; flex-direction:column; gap:12px;">
                <label class="field"><span class="field__label">Ваше имя *</span><input class="field__input" required placeholder="Иван"></label>
                <label class="field"><span class="field__label">Телефон или Telegram *</span><input class="field__input" required placeholder="+7 999 000-00-00 / @nick"></label>
                <label class="field"><span class="field__label">Размеры ниши и желаемый цвет</span><textarea class="field__textarea" placeholder="Например: ниша 380×150 мм, 3 полки, чёрный муар RAL 9005"></textarea></label>
                <label class="check-row"><input type="checkbox" required><span>Соглашаюсь с Политикой обработки ПДн ИП Бельчевская М.Ю.</span></label>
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

      <section class="section section--tight" style="border-top:1px solid var(--line);">
        <div class="wrap">
          <div class="v3-band">
            <div>
              <h1 class="h1">Полки в нишу под плитку со скрытым креплением — точно под ваши размеры</h1>
              <p class="lead" style="margin-top:18px;">
                Встраиваемые полки SGIB В3 из нержавеющей стали AISI 304 (2–3 мм). Подбираем конструктив под любую стадию ремонта, красим в 200+ оттенков RAL K7 или выполняем ручное сатинирование без сварки.
              </p>
              <div class="hero-cta" style="margin-top:22px;">
                <a href="#calc-v3-anchor" class="btn btn--primary" id="scrollToCalc">Перейти к калькулятору В3 ${ICONS.arrow}</a>
                <a href="#/product/v3" class="btn btn--outline">Смотреть все фото В3</a>
              </div>
              <div class="hero-ledger tabular" style="margin-top:28px;">
                <div class="hero-ledger__item"><strong>От 9 000 ₽</strong>Порошковый муар (до 400×200 мм)</div>
                <div class="hero-ledger__item"><strong>Срочно 7 раб. дн. (+30%)</strong>Ограниченные слоты под укладку плитки</div>
              </div>
            </div>
            <div class="v3-band__visual">
              <img src="assets/img/v3_0.webp" alt="Полка SGIB В3 в душевой нише">
            </div>
          </div>
        </div>
      </section>

      <!-- COMPARISON VS MARKETPLACES -->
      <section class="section section--sheet">
        <div class="wrap">
          <div class="sec-head">
            <div>
              <h2 class="h2">Почему SGIB В3, а не готовые полки с маркетплейсов</h2>
              <p class="sec-head__sub">На Ozon и WB продаются серийные отрезки 40 или 60 см — под них приходится переделывать раскладку плитки.</p>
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
                  <td><strong>Размеры ниши</strong></td>
                  <td class="data-table__hl">Точно под вашу нишу с шагом 1 мм (ширина до 1000 мм, глубина до 300 мм)</td>
                  <td>Только фиксированные длины (400 / 600 мм) — плитку режут под полку</td>
                </tr>
                <tr>
                  <td><strong>Конструкция под этап ремонта</strong></td>
                  <td class="data-table__hl">4 инженерных варианта: Пластина, Г-образный, П-образный, 3 стенки</td>
                  <td>1 универсальный профиль без учёта глубины и жёсткости</td>
                </tr>
                <tr>
                  <td><strong>Металл и антикоррозия</strong></td>
                  <td class="data-table__hl">Медицинская нержавейка AISI 304 (2–3 мм), ручное сатинирование без сварки</td>
                  <td>Часто тонкая сталь 1–1,5 мм или AISI 430 (рыжеет во влажной зоне)</td>
                </tr>
                <tr>
                  <td><strong>Цвет под сантехнику</strong></td>
                  <td class="data-table__hl">7 базовых муаров + 200+ цветов RAL K7 + нитрид титана</td>
                  <td>Обычно только чёрный и белый</td>
                </tr>
                <tr>
                  <td><strong>Комплектация</strong></td>
                  <td class="data-table__hl">Саморезы в комплекте + перчатки для сатинирования + схемы плиточнику</td>
                  <td>Базовая поставка без техподдержки замера</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <!-- INTERACTIVE CALCULATOR -->
      <section class="section" id="calc-v3-anchor">
        <div class="wrap">
          <div class="sec-head">
            <div>
              <h2 class="h2">Инженерный калькулятор Полки В3</h2>
              <p class="sec-head__sub">Автоматически рассчитывает чистый размер изделия с учётом плитки, клея и боковых зазоров 3 мм, проверяет пределы жёсткости и передаёт готовую спецификацию в корзину.</p>
            </div>
          </div>
          <div id="v3CalcMount"></div>
        </div>
      </section>

      <!-- MOUNTING & REAL VIDEO + DOWNLOADABLE PDFS -->
      <section class="section section--sheet">
        <div class="wrap">
          <div class="split-2">
            <div>
              <h2 class="h2">Монтаж, чертежи для плиточника и уход</h2>
              <p class="lead" style="margin-top:14px;">
                Передайте готовые PDF-схемы своему мастеру до начала облицовки — в них показаны все 4 конструктива, порядок выравнивания стены и правила обращения с сатинированной сталью.
              </p>
              <div style="display:flex; flex-direction:column; gap:10px; margin-top:24px;">
                <a class="model-link" href="assets/docs/SGIB_Polka_V3_Konstruktiv.pdf" target="_blank" style="border:1px solid var(--ink);">
                  <span style="display:flex; align-items:center; gap:10px; font-weight:700;">${ICONS.doc} Варианты конструкции Полки В3 (4 схемы, PDF)</span>
                  ${ICONS.ext}
                </a>
                <a class="model-link" href="assets/docs/SGIB_Polka_V3_Montazh.pdf" target="_blank" style="border:1px solid var(--ink);">
                  <span style="display:flex; align-items:center; gap:10px; font-weight:700;">${ICONS.doc} Пошаговая взрыв-схема монтажа под плитку (PDF)</span>
                  ${ICONS.ext}
                </a>
                <a class="model-link" href="assets/docs/SGIB_Satin_Rekomendacii.pdf" target="_blank" style="border:1px solid var(--ink);">
                  <span style="display:flex; align-items:center; gap:10px; font-weight:700;">${ICONS.doc} Рекомендации по установке и уходу за сатинированием (PDF)</span>
                  ${ICONS.ext}
                </a>
              </div>
              <div style="margin-top:24px; display:grid; grid-template-columns:1fr 1fr; gap:12px;">
                <div style="border:1px solid var(--line); background:#fff; padding:10px;">
                  <img src="assets/img/schema_v3_g_satin.webp" alt="Схема Г-образной полки В3 гибом">
                  <div style="font-size:12px; color:var(--ink-2); margin-top:8px;">Г-образная В3 (гиб без сварки)</div>
                </div>
                <div style="border:1px solid var(--line); background:#fff; padding:10px;">
                  <img src="assets/img/schema_v3_3walls_satin.webp" alt="Схема В3 на 3 стенки гибом">
                  <div style="font-size:12px; color:var(--ink-2); margin-top:8px;">3 стенки (бесшовный гиб для сатина)</div>
                </div>
              </div>
            </div>
            <div>
              <div class="video-frame">
                <video src="assets/video/v3_satin_demo.mp4" autoplay muted loop playsinline controls aria-label="Живое видео Полок В3 в ручном сатинировании"></video>
              </div>
              <p style="font-size:13px; color:var(--ink-2); margin-top:12px;">
                <strong>Живое видео Полки В3 из цеха:</strong> ручное сатинирование AISI 304 (6 полок с Г-образным креплением).
              </p>
              <div style="margin-top:18px; padding:16px; background:#fff; border:1px solid var(--line); font-size:13px; color:var(--ink-2);">
                <strong>Важно для сатинированной стали:</strong> монтаж только в перчатках из комплекта; нельзя чистить хлором, кислотами и абразивными средствами (типа Cillit) — только мягкая ткань и мыльный раствор.
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- CROSS-SELL BATHROOM -->
      <section class="section">
        <div class="wrap">
          <div class="sec-head">
            <div>
              <h2 class="h2">В том же цвете RAL для вашей ванной</h2>
              <p class="sec-head__sub">Красим в одну партию с Полкой В3, чтобы оттенки держателей, ниши и полок совпадали на 100%.</p>
            </div>
            <a href="#/catalog/vannaya" class="link-arrow">Вся коллекция для ванной ${ICONS.arrow}</a>
          </div>
          <div class="prod-grid">
            ${bathProds.slice(0, 4).map(renderProductCard).join('')}
          </div>
        </div>
      </section>
    `;
  }

  function viewCatalog(catId) {
    const activeCat = catId || 'all';
    const catObj = DATA.categories.find(c => c.id === activeCat);
    const items = activeCat === 'all' ? DATA.products : DATA.products.filter(p => p.category === activeCat);

    return `
      <div class="wrap">
        <nav class="breadcrumbs">
          <a href="#/">Главная</a> <span>/</span> <span>${catObj ? catObj.title : 'Каталог'}</span>
        </nav>
      </div>
      <section class="section section--tight" style="border-top:1px solid var(--line);">
        <div class="wrap">
          <div class="sec-head">
            <div>
              <h1 class="h1" style="font-size:clamp(1.8rem, 3vw, 2.8rem);">${catObj ? catObj.title : 'Каталог изделий SGIB'}</h1>
              <p class="sec-head__sub">${catObj ? catObj.desc : 'Отобранные ключевые модели из 42 позиций каталога в новом стандарте карточек (без 7 пустых заглушек RAL — они перенесены на /pokrytiya).'}</p>
            </div>
            ${activeCat === 'vannaya' ? `<a href="#/polki-v-nishu" class="btn btn--primary">Калькулятор Полки В3 ${ICONS.arrow}</a>` : ''}
          </div>
          <div class="filter-bar">
            <a href="#/catalog" class="filter-tab ${activeCat === 'all' ? 'is-active' : ''}">Все (${DATA.products.length})</a>
            ${DATA.categories.map(c => `
              <a href="#/catalog/${c.id}" class="filter-tab ${activeCat === c.id ? 'is-active' : ''}">${c.title}</a>
            `).join('')}
          </div>
          <div class="prod-grid">
            ${items.map(renderProductCard).join('')}
          </div>
        </div>
      </section>
    `;
  }

  function viewProduct(prodId) {
    const p = DATA.products.find(x => x.id === prodId) || DATA.products[0];
    const catObj = DATA.categories.find(c => c.id === p.category);
    const related = DATA.products.filter(x => x.id !== p.id && (x.category === p.category || x.id === 'v3' || x.id === 'holder-1')).slice(0, 4);

    return `
      <div class="wrap">
        <nav class="breadcrumbs">
          <a href="#/">Главная</a> <span>/</span>
          <a href="#/catalog/${p.category}">${catObj ? catObj.title : 'Каталог'}</a> <span>/</span>
          <span>${p.shortTitle}</span>
        </nav>
      </div>
      <section class="section section--tight" style="border-top:1px solid var(--line);">
        <div class="wrap" id="pdpMount" data-prod-id="${p.id}"></div>
      </section>
      <section class="section section--sheet">
        <div class="wrap">
          <div class="sec-head">
            <h2 class="h2">С этим товаром берут</h2>
            <a href="#/catalog/${p.category}" class="link-arrow">Смотреть категорию ${ICONS.arrow}</a>
          </div>
          <div class="prod-grid">
            ${related.map(renderProductCard).join('')}
          </div>
        </div>
      </section>
    `;
  }

  function mountPDP(prodId) {
    const mount = document.getElementById('pdpMount');
    if (!mount) return;
    const p = DATA.products.find(x => x.id === prodId) || DATA.products[0];

    const pdpState = {
      finishIdx: 0,
      sizeIdx: 0,
      ralId: p.defaultColor || 'ral9005',
      customRal: '',
      urgent: false,
      activeGallerySrc: (p.colorImages && p.colorImages[p.defaultColor]) ? p.colorImages[p.defaultColor] : p.gallery[0].src,
      activeCaption: p.gallery[0].caption
    };

    function render() {
      const finish = p.finishes ? p.finishes[pdpState.finishIdx] : null;
      const sizeOpt = p.sizeOptions ? p.sizeOptions[pdpState.sizeIdx] : null;
      const usesRal = finish ? finish.usesRal : true;
      const ralObj = DATA.ralColors.find(r => r.id === pdpState.ralId) || DATA.ralColors[0];

      let basePrice = sizeOpt ? sizeOpt.price : (finish ? finish.price : p.price);
      if (pdpState.urgent) basePrice = Math.round(basePrice * 1.3 / 100) * 100;
      const leadLabel = pdpState.urgent ? 'Срочно: 7 раб. дн. (+30%)' : (finish ? finish.days : p.leadTime);

      const thumbs = [...p.gallery];
      if (p.colorImages) {
        ['ral9005', 'ral7037', 'ral9003', 'ral3020'].forEach(rid => {
          const src = p.colorImages[rid];
          if (src && !thumbs.some(t => t.src === src)) {
            const r = DATA.ralColors.find(x => x.id === rid);
            thumbs.unshift({ src, caption: `${r.code} · ${r.name}` });
          }
        });
      }

      mount.innerHTML = `
        <div class="pdp-grid">
          <!-- LEFT GALLERY -->
          <div class="pdp-gallery">
            <div class="pdp-stage">
              <img id="pdpMainImg" src="${pdpState.activeGallerySrc}" alt="${p.seoTitle}">
              <div class="pdp-stage__badge">${pdpState.activeCaption}</div>
            </div>
            <div class="pdp-thumbs">
              ${thumbs.slice(0, 6).map(t => `
                <button type="button" class="pdp-thumb ${t.src === pdpState.activeGallerySrc ? 'is-active' : ''}" data-thumb-src="${t.src}" data-thumb-cap="${t.caption}">
                  <img src="${t.src}" alt="${t.caption}">
                </button>
              `).join('')}
            </div>

            ${p.video ? `
              <div style="margin-top:16px; border:1px solid var(--line); background:var(--bg-sheet); padding:16px;">
                <div style="font-size:13px; font-weight:700; margin-bottom:10px;">${p.video.caption}</div>
                <div class="video-frame" style="max-height:380px;">
                  <video src="${p.video.src}" autoplay muted loop playsinline controls></video>
                </div>
              </div>
            ` : ''}
          </div>

          <!-- RIGHT BUY PANEL -->
          <div class="pdp-buy">
            <div>
              <div class="pdp-sku tabular">
                <span>Арт. ${p.sku}</span>
                <span>·</span>
                <span>В × Ш × Г: ${p.dims}</span>
                ${p.badge ? `<span style="color:var(--accent); font-weight:700;">· ${p.badge}</span>` : ''}
              </div>
              <h1 class="h2" style="margin-top:8px;">${p.seoTitle}</h1>
              <p style="font-size:14px; color:var(--ink-2); margin:12px 0 0;">${p.summary}</p>
            </div>

            <div class="pdp-price-row tabular">
              <div class="pdp-price">${fmt(basePrice)}</div>
              <div class="pdp-leadtime">Срок: <strong>${leadLabel}</strong></div>
            </div>

            ${p.hasCalculatorLink ? `
              <a href="#/polki-v-nishu" style="display:flex; justify-content:space-between; align-items:center; padding:14px 16px; background:var(--bg-sheet); border:1px solid var(--ink); font-size:13px; font-weight:700;">
                <span>Нужен точный расчёт под размеры вашей ниши и 4 конструктива?</span>
                <span style="white-space:nowrap; display:inline-flex; align-items:center; gap:6px;">Калькулятор В3 ${ICONS.arrow}</span>
              </a>
            ` : ''}

            ${p.finishes ? `
              <div class="opt-group">
                <div class="opt-group__label"><span>Покрытие / конструктив</span><strong>${finish.label}</strong></div>
                <div class="pill-opts">
                  ${p.finishes.map((f, idx) => `
                    <button type="button" class="pill-opt ${pdpState.finishIdx === idx ? 'is-active' : ''}" data-pdp-finish="${idx}">${f.label}</button>
                  `).join('')}
                </div>
                ${finish.note ? `<div style="font-size:12px; color:var(--ink-2);">${finish.note}</div>` : ''}
              </div>
            ` : ''}

            ${p.sizeOptions ? `
              <div class="opt-group">
                <div class="opt-group__label"><span>Размер / конфигурация</span><strong>${sizeOpt.label}</strong></div>
                <div class="pill-opts">
                  ${p.sizeOptions.map((s, idx) => `
                    <button type="button" class="pill-opt ${pdpState.sizeIdx === idx ? 'is-active' : ''}" data-pdp-size="${idx}">${s.label}</button>
                  `).join('')}
                </div>
              </div>
            ` : ''}

            ${usesRal ? `
              <div class="opt-group">
                <div class="opt-group__label">
                  <span>Цвет порошкового окрашивания ${p.colorImages ? '(клик перекрашивает фото слева)' : ''}</span>
                  <strong>${ralObj.code} · ${ralObj.name}</strong>
                </div>
                <div class="swatch-row">
                  ${DATA.ralColors.map(s => `
                    <button type="button"
                      class="swatch swatch--lg ${s.hex === 'custom' ? 'swatch--custom' : ''} ${pdpState.ralId === s.id ? 'is-active' : ''}"
                      style="${s.hex !== 'custom' ? 'background:' + s.hex + ';' : ''} ${s.light ? 'border-color:#bbb;' : ''}"
                      title="${s.code} · ${s.name}"
                      aria-label="${s.code} ${s.name}"
                      data-pdp-ral="${s.id}">
                    </button>
                  `).join('')}
                </div>
                ${pdpState.ralId === 'custom' ? `
                  <input class="field__input" type="text" placeholder="Введите 2–3 кода RAL K7 (например: RAL 7032, 7030)" value="${pdpState.customRal}" id="pdpCustomRal" style="margin-top:4px;">
                  <span class="field__hint">+5 раб. дн. + доплата за закупку порошка (по NCS не красим).</span>
                ` : ''}
              </div>
            ` : `
              <div style="padding:12px 14px; background:var(--bg-sheet); border:1px solid var(--line); font-size:12px; color:var(--ink-2);">
                Для выбранного покрытия без окрашивания выбор цвета RAL автоматически скрыт (в корзину не попадёт лишний цвет муара).
              </div>
            `}

            ${p.supportsUrgent ? `
              <label class="urgent-box ${pdpState.urgent ? 'is-active' : ''}">
                <div style="display:flex; gap:10px; align-items:flex-start;">
                  <input type="checkbox" id="pdpUrgent" ${pdpState.urgent ? 'checked' : ''} style="width:17px; height:17px; margin-top:2px; accent-color:var(--accent);">
                  <div style="font-size:13px;">
                    <strong>Срочное изготовление за 7 раб. дн. (+30%)</strong>
                    <div style="font-size:11px; color:var(--ink-2);">Лимит срочных слотов в неделю — подтверждается до оплаты</div>
                  </div>
                </div>
                <strong class="tabular" style="font-size:13px; color:var(--accent);">+30%</strong>
              </label>
            ` : ''}

            <div class="pdp-cta">
              <button type="button" class="btn btn--primary" id="pdpAddCart">В корзину · ${fmt(basePrice)}</button>
              <a href="${DATA.brand.telegramUrl}" target="_blank" rel="noopener" class="btn btn--outline">${ICONS.tg} Спросить в Telegram</a>
            </div>

            <div class="trust-strip">
              <div class="trust-strip__item">${ICONS.check} <span>Саморезы / крепёж в комплекте</span></div>
              <div class="trust-strip__item">${ICONS.check} <span>Гарантия 12 месяцев</span></div>
              <div class="trust-strip__item">${ICONS.check} <span>${p.deliveryNote}</span></div>
              <div class="trust-strip__item">${ICONS.check} <span><a href="#/dostavka" style="text-decoration:underline;">Доставка, оплата и возврат</a></span></div>
            </div>

            ${p.model3d ? `
              <a href="${p.model3d}" target="_blank" rel="noopener" class="model-link" style="border:1px solid var(--line);">
                <span><strong>Для дизайнеров:</strong> скачать 3D-модель на 3ddd.ru</span>
                ${ICONS.ext}
              </a>
            ` : ''}

            <div class="faq-list">
              <details class="faq-item" open>
                <summary>Характеристики и монтаж</summary>
                <div class="faq-item__body">
                  <div class="spec-rows tabular" style="border-bottom:none; padding-bottom:0;">
                    ${p.specs.map(([k, v]) => `<div class="spec-row"><span>${k}</span><span>${v}</span></div>`).join('')}
                  </div>
                </div>
              </details>
              <details class="faq-item">
                <summary>Доставка и упаковка</summary>
                <div class="faq-item__body">
                  ${p.deliveryNote}. Все изделия отправляются в жёсткой защитной упаковке с производства в д. Пески (ЛО). Доставка оплачивается отдельно по тарифам ТК.
                </div>
              </details>
            </div>
          </div>
        </div>
      `;

      // Update mobile sticky buy bar
      const sticky = document.getElementById('mobileStickyBar');
      if (sticky) {
        sticky.classList.add('is-active');
        document.body.classList.add('has-sticky-bar');
        sticky.innerHTML = `
          <div>
            <div style="font-size:12px; color:var(--ink-muted);">${p.shortTitle}</div>
            <strong class="tabular" style="font-size:18px;">${fmt(basePrice)}</strong>
          </div>
          <button type="button" class="btn btn--primary btn--sm" id="stickyAddBtn">В корзину</button>
        `;
        sticky.querySelector('#stickyAddBtn').addEventListener('click', () => mount.querySelector('#pdpAddCart').click());
      }

      // Events
      mount.querySelectorAll('[data-thumb-src]').forEach(b => b.addEventListener('click', () => {
        pdpState.activeGallerySrc = b.dataset.thumbSrc;
        pdpState.activeCaption = b.dataset.thumbCap;
        render();
      }));

      mount.querySelectorAll('[data-pdp-finish]').forEach(b => b.addEventListener('click', () => {
        pdpState.finishIdx = Number(b.dataset.pdpFinish);
        const f = p.finishes[pdpState.finishIdx];
        if (!f.usesRal && f.img) {
          pdpState.activeGallerySrc = f.img;
          pdpState.activeCaption = f.label;
        } else if (f.usesRal && p.colorImages && p.colorImages[pdpState.ralId]) {
          const r = DATA.ralColors.find(x => x.id === pdpState.ralId);
          pdpState.activeGallerySrc = p.colorImages[pdpState.ralId];
          pdpState.activeCaption = `${r.code} · ${r.name}`;
        }
        render();
      }));

      mount.querySelectorAll('[data-pdp-size]').forEach(b => b.addEventListener('click', () => {
        pdpState.sizeIdx = Number(b.dataset.pdpSize);
        render();
      }));

      mount.querySelectorAll('[data-pdp-ral]').forEach(b => b.addEventListener('click', () => {
        pdpState.ralId = b.dataset.pdpRal;
        const r = DATA.ralColors.find(x => x.id === pdpState.ralId);
        if (p.colorImages && p.colorImages[pdpState.ralId]) {
          pdpState.activeGallerySrc = p.colorImages[pdpState.ralId];
          pdpState.activeCaption = `${r.code} · ${r.name}${!r.isBase4 ? ' (образец оттенка)' : ''}`;
        }
        render();
      }));

      const custInp = mount.querySelector('#pdpCustomRal');
      if (custInp) custInp.addEventListener('input', () => { pdpState.customRal = custInp.value; });

      const urgChk = mount.querySelector('#pdpUrgent');
      if (urgChk) urgChk.addEventListener('change', () => { pdpState.urgent = urgChk.checked; render(); });

      mount.querySelector('#pdpAddCart').addEventListener('click', () => {
        const opts = [];
        if (finish) opts.push(`Покрытие: ${finish.label}`);
        if (sizeOpt) opts.push(`Размер: ${sizeOpt.label}`);
        else opts.push(`Габариты: ${p.dims}`);
        if (usesRal) {
          opts.push(pdpState.ralId === 'custom'
            ? `Цвет: Свой RAL K7 (${pdpState.customRal || 'уточнить'})`
            : `Цвет: ${ralObj.code} · ${ralObj.name}`);
        }
        if (pdpState.urgent) opts.push('Срок: Срочно 7 раб. дн. (+30%)');

        addToCart({
          key: `${p.id}-${pdpState.finishIdx}-${pdpState.sizeIdx}-${usesRal ? pdpState.ralId : 'noral'}-${pdpState.urgent}`,
          sku: p.sku,
          name: p.shortTitle,
          price: basePrice,
          qty: 1,
          img: pdpState.activeGallerySrc,
          options: opts
        });
      });
    }

    render();
  }

  function viewDesigners() {
    return `
      <div class="wrap">
        <nav class="breadcrumbs"><a href="#/">Главная</a> <span>/</span> <span>Дизайнерам и архитекторам</span></nav>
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
                  <div class="v3-specs-list__val">10–15%*</div>
                  <div class="v3-specs-list__lbl">дизайнерский бонус</div>
                </div>
                <div class="v3-specs-list__cell">
                  <div class="v3-specs-list__val">25 моделей</div>
                  <div class="v3-specs-list__lbl">готовы на 3ddd.ru</div>
                </div>
                <div class="v3-specs-list__cell">
                  <div class="v3-specs-list__val">Бесплатно*</div>
                  <div class="v3-specs-list__lbl">веер RAL + бирки SGIB</div>
                </div>
              </div>
              <div style="font-size:13px; color:var(--ink-2);">
                Прямая почта отдела комплектации: <a href="mailto:${DATA.brand.email}" style="font-weight:700; text-decoration:underline;">${DATA.brand.email}</a> <em>(исправлена ссылка конкурента skdesign.ru)</em>
              </div>
            </div>
            <div style="border:1px solid var(--line); background:var(--bg-studio-soft);">
              <img src="assets/img/maria_samples_plates.webp" alt="Металлические образцы SGIB для дизайнеров" style="width:100%; aspect-ratio:4/3; object-fit:cover;">
              <div style="padding:16px 20px; background:#fff; border-top:1px solid var(--line); font-size:13px; color:var(--ink-2);">
                <strong>Комплект образцов для вашей студии:</strong> веер порошковых покрытий + гравированные металлические бирки SGIB (ручное сатинирование и матование).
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
                  <strong style="color:var(--ink); display:block; margin-bottom:4px;">Гибкое использование бонуса (10% / до 15%*)</strong>
                  Бонус заложен в розничную цену: вы сами решаете — отдать его скидкой клиенту (в любой пропорции) или получить вознаграждение по агентскому договору после получения изделий на объекте.
                </div>
                <div style="padding:16px; background:#fff; border:1px solid var(--line);">
                  <strong style="color:var(--ink); display:block; margin-bottom:4px;">Спецпроекты и стеновые панели из нержавейки</strong>
                  Производим нестандартные стеллажи, консоли (как серия с AV INTERIORS) и плоские стеновые панели из заводской сатинированной нержавеющей стали.
                </div>
                <div style="padding:16px; background:#fff; border:1px solid var(--line);">
                  <strong style="color:var(--ink); display:block; margin-bottom:4px;">Подтверждение статуса за 1 день</strong>
                  Достаточно ссылки на портфолио или любого документа о профессиональной деятельности. Оплата по безналичному счёту на ИП Бельчевская М.Ю.
                </div>
              </div>
            </div>

            <div style="background:#fff; border:1px solid var(--ink); padding:28px;">
              <h3 class="h3" style="margin-bottom:8px;">Зарегистрироваться в программе дизайнеров</h3>
              <p style="font-size:13px; color:var(--ink-2); margin:0 0 18px;">Вышлем актуальный прайс-лист, условия выплат и согласуем отправку комплекта образцов.</p>
              <form class="quick-lead-form" style="display:flex; flex-direction:column; gap:12px;">
                <label class="field"><span class="field__label">Имя и студия *</span><input class="field__input" required placeholder="Елена · Бюро ..."></label>
                <div class="field-grid">
                  <label class="field"><span class="field__label">Телефон / Telegram *</span><input class="field__input" required placeholder="@studio"></label>
                  <label class="field"><span class="field__label">Email *</span><input class="field__input" type="email" required placeholder="studio@domain.ru"></label>
                </div>
                <label class="field"><span class="field__label">Ссылка на портфолио / сайт *</span><input class="field__input" required placeholder="https://..."></label>
                <label class="check-row"><input type="checkbox" checked><span>Нужен комплект образцов (веер RAL + металлические бирки SGIB)</span></label>
                <label class="check-row"><input type="checkbox" required><span>Соглашаюсь с Политикой ПДн ИП Бельчевская М.Ю.</span></label>
                <button type="submit" class="btn btn--primary btn--block">Отправить заявку в B2B-отдел</button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <!-- CLICKABLE 3D MODELS LIBRARY -->
      <section class="section">
        <div class="wrap">
          <div class="sec-head">
            <div>
              <h2 class="h2">Библиотека 3D-моделей SGIB на 3ddd.ru</h2>
              <p class="sec-head__sub">Все проверенные прямые ссылки (в текущем сайте они были некликабельным текстом). В плане Фазы 4 — добавление 3D и семейств Revit (.rfa) для Полок В3, В1, В2, Стеллажа 2 и Консоли.</p>
            </div>
            <a href="https://3ddd.ru/3dmodels?query=sgib" target="_blank" rel="noopener" class="link-arrow">Открыть все 25 моделей на 3ddd ${ICONS.ext}</a>
          </div>
          <div class="models-grid">
            ${DATA.models3d.map(m => `
              <a href="${m.url}" target="_blank" rel="noopener" class="model-link">
                <span>${m.name}</span>
                ${ICONS.ext}
              </a>
            `).join('')}
          </div>
        </div>
      </section>
    `;
  }

  function viewPokrytiya() {
    const base7 = DATA.ralColors.filter(r => r.id !== 'custom');
    return `
      <div class="wrap">
        <nav class="breadcrumbs"><a href="#/">Главная</a> <span>/</span> <span>Покрытия, цвета RAL и уход</span></nav>
      </div>
      <section class="section section--tight" style="border-top:1px solid var(--line);">
        <div class="wrap">
          <div class="sec-head">
            <div>
              <h1 class="h1" style="font-size:clamp(1.8rem, 3.2vw, 3rem);">Покрытия, палитра RAL K7 и уход за металлом</h1>
              <p class="sec-head__sub">7 карточек-заглушек вынесены из товарного магазина на эту отдельную справочную страницу — каталог стал чистым, а выбор цвета прозрачным.</p>
            </div>
          </div>

          <h2 class="h3" style="margin-bottom:16px;">7 стандартных цветов порошкового окрашивания (без доплаты)</h2>
          <div class="prod-grid" style="grid-template-columns:repeat(auto-fill, minmax(210px, 1fr));">
            ${base7.map(s => `
              <div style="border:1px solid var(--line); background:#fff;">
                <div style="aspect-ratio:4/3; background:var(--bg-studio-soft); overflow:hidden; border-bottom:1px solid var(--line);">
                  <img src="${s.swatchImg}" alt="${s.code} ${s.name}" style="width:100%; height:100%; object-fit:cover;" loading="lazy">
                </div>
                <div style="padding:14px; display:flex; align-items:center; justify-content:space-between; gap:10px;">
                  <div>
                    <div style="font-weight:700; font-size:14px;">${s.code}</div>
                    <div style="font-size:12px; color:var(--ink-2);">${s.name}</div>
                  </div>
                  <span class="swatch" style="background:${s.hex}; ${s.light ? 'border-color:#bbb;' : ''} cursor:default;"></span>
                </div>
              </div>
            `).join('')}
          </div>

          <div style="margin-top:24px; padding:20px 24px; background:var(--bg-sheet); border:1px solid var(--ink); display:flex; justify-content:space-between; align-items:center; gap:20px; flex-wrap:wrap;">
            <div style="max-width:68ch;">
              <strong>Индивидуальный цвет по каталогу RAL K7 (+5 раб. дней):</strong>
              <p style="margin:6px 0 0; font-size:13px; color:var(--ink-2);">
                По NCS не работаем. Лучше сразу указать 2–3 подходящих номера RAL K7 — мы запросим наличие порошка у поставщиков покрасочного цеха. Доплата за индивидуальную закупку порошка начисляется на весь объём заказа.
              </p>
            </div>
            <button type="button" class="btn btn--primary" id="buyVeerBtn">Заказать Веер покрытий · 1 000 ₽</button>
          </div>
        </div>
      </section>

      <section class="section section--sheet">
        <div class="wrap">
          <h2 class="h2" style="margin-bottom:24px;">Нержавеющая сталь без окрашивания: 4 понятия без путаницы</h2>
          <div class="split-2">
            <div>
              <img src="assets/img/maria_satin_vs_matte.webp" alt="Сравнение ручного сатинирования и матования" style="border:1px solid var(--line); width:100%;">
            </div>
            <div style="display:flex; flex-direction:column; gap:14px;">
              <div style="padding:18px; background:#fff; border:1px solid var(--line);">
                <h3 class="h3">1. Ручное сатинирование AISI 304</h3>
                <p style="font-size:13px; color:var(--ink-2); margin:6px 0 0;">Направленная линейная шлифовка с мягким блеском. Для полок возможно только ручное: мастер зачищает следы гибочного станка, сборка без сварки. Перчатки в комплекте.</p>
              </div>
              <div style="padding:18px; background:#fff; border:1px solid var(--line);">
                <h3 class="h3">2. Матование (заматованная нержавейка)</h3>
                <p style="font-size:13px; color:var(--ink-2); margin:6px 0 0;">Равномерная ненаправленная мелкозернистая матовая текстура. Бюджетная альтернатива ручному сатинированию для полок В2, В3, В6, Полки 1 и Столика 5.</p>
              </div>
              <div style="padding:18px; background:#fff; border:1px solid var(--line);">
                <h3 class="h3">3. Заводское сатинирование (для стеновых панелей)</h3>
                <p style="font-size:13px; color:var(--ink-2); margin:6px 0 0;">Фабричная шлифовка плоского листа — не подходит для гнутых полок, но идеально для интерьерных стеновых панелей на заказ.</p>
              </div>
              <div style="padding:18px; background:#fff; border:1px solid var(--line);">
                <h3 class="h3">4. Сатинирование + нитрид титана (золото)</h3>
                <p style="font-size:13px; color:var(--ink-2); margin:6px 0 0;">Вакуумное износостойкое напыление поверх ручной шлифовки (срок 21 раб. день).</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function viewDostavka() {
    return `
      <div class="wrap">
        <nav class="breadcrumbs"><a href="#/">Главная</a> <span>/</span> <span>Доставка, оплата и гарантия</span></nav>
      </div>
      <section class="section section--tight" style="border-top:1px solid var(--line);">
        <div class="wrap">
          <h1 class="h1" style="font-size:clamp(1.8rem, 3.2vw, 3rem); margin-bottom:28px;">Доставка, оплата, сроки и гарантия</h1>
          <div class="data-table-wrap" style="margin-bottom:36px;">
            <table class="data-table">
              <thead><tr><th>Направление / категория</th><th>Способ доставки</th><th>Условия</th></tr></thead>
              <tbody>
                <tr><td><strong>Россия — полки и аксессуары</strong></td><td>СДЭК (ПВЗ или курьер)</td><td>Оплата доставки отдельно по тарифу ТК при получении или по ссылке</td></tr>
                <tr><td><strong>Россия — крупногабаритная мебель</strong></td><td>ПЭК (забор с производства, жёсткая обрешётка)</td><td>Обязательна для стеллажей, столиков, зеркал, Полок 3 и 4, Обувницы 5</td></tr>
                <tr><td><strong>Санкт-Петербург</strong></td><td>Яндекс Доставка</td><td>Отправка день в день по готовности заказа</td></tr>
                <tr><td><strong>Самовывоз с производства</strong></td><td>ЛО, Аннинское г.п., д. Пески, ул. Кооперативная, 6</td><td>Бесплатно по согласованию · бесплатное хранение 14 дн., далее 0,3%/день</td></tr>
              </tbody>
            </table>
          </div>

          <div class="split-2">
            <div style="border:1px solid var(--line); padding:24px; background:var(--bg-sheet);">
              <h2 class="h3" style="margin-bottom:10px;">Порядок оплаты</h2>
              <p style="font-size:14px; color:var(--ink-2); margin:0 0 12px;">
                После оформления заказа менеджер проверяет размеры ниши, конструктив и наличие выбранного цвета RAL K7. Затем направляется ссылка на оплату (СБП / банковская карта) или безналичный счёт для юрлиц и дизайнеров на <strong>${DATA.brand.legalName}</strong>.
              </p>
              <p style="font-size:12px; color:var(--ink-muted); margin:0;">
                *Финальный текст Публичной оферты (с учётом ПП № 657, 54-ФЗ и ст. 19/22/26.1 ЗоЗПП) и Политики ПДн загружается после подготовки юристом.
              </p>
            </div>
            <div style="border:1px solid var(--line); padding:24px; background:#fff;">
              <h2 class="h3" style="margin-bottom:10px;">Гарантия и индивидуальные заказы</h2>
              <p style="font-size:14px; color:var(--ink-2); margin:0 0 12px;">
                Гарантийный срок на изделия SGIB — <strong>12 месяцев</strong> (единый срок на сайте и в оферте; прежнее незаконное ограничение «14 дней на выявление недостатков» удалено).
              </p>
              <p style="font-size:14px; color:var(--ink-2); margin:0;">
                Изделия, изготовленные по индивидуальным размерам ниши, чертежам или в нестандартном цвете RAL K7, относятся к индивидуально-определённым товарам (ст. 26.1 ЗоЗПП) и возврату надлежащего качества не подлежат.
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
        <nav class="breadcrumbs"><a href="#/">Главная</a> <span>/</span> <span>Контакты и реквизиты</span></nav>
      </div>
      <section class="section section--tight" style="border-top:1px solid var(--line);">
        <div class="wrap">
          <h1 class="h1" style="font-size:clamp(1.8rem, 3.2vw, 3rem); margin-bottom:28px;">Контакты производства SGIB</h1>
          <div class="split-2">
            <div style="display:flex; flex-direction:column; gap:18px;">
              <div style="padding:22px; border:1px solid var(--ink);">
                <div style="font-size:12px; color:var(--ink-muted); font-weight:700; text-transform:uppercase;">Связь с менеджером</div>
                <div style="margin-top:10px; display:flex; flex-direction:column; gap:8px;">
                  <a href="${DATA.brand.phoneHref}" style="font-size:24px; font-weight:700;" class="tabular">${DATA.brand.phoneDisplay}</a>
                  <a href="mailto:${DATA.brand.email}" style="font-size:16px; text-decoration:underline;">${DATA.brand.email}</a>
                </div>
                <div style="display:flex; gap:10px; margin-top:16px; flex-wrap:wrap;">
                  <a href="${DATA.brand.telegramUrl}" target="_blank" rel="noopener" class="btn btn--primary btn--sm">${ICONS.tg} Telegram</a>
                  <a href="${DATA.brand.whatsappUrl}" target="_blank" rel="noopener" class="btn btn--outline btn--sm">WhatsApp</a>
                  <a href="${DATA.brand.vkUrl}" target="_blank" rel="noopener" class="btn btn--outline btn--sm">ВКонтакте</a>
                </div>
              </div>

              <div style="padding:22px; border:1px solid var(--line); background:var(--bg-sheet);">
                <div style="font-size:12px; color:var(--ink-muted); font-weight:700; text-transform:uppercase;">Производство и самовывоз</div>
                <div style="font-size:16px; font-weight:700; margin-top:8px;">${DATA.brand.address}</div>
                <div style="font-size:13px; color:var(--ink-2); margin-top:6px;">${DATA.brand.workHours}</div>
              </div>
            </div>

            <div style="padding:24px; border:1px solid var(--line); background:#fff;">
              <div style="font-size:12px; color:var(--ink-muted); font-weight:700; text-transform:uppercase; margin-bottom:14px;">Единые юридические реквизиты</div>
              <div class="spec-rows tabular" style="border-bottom:none; padding-bottom:0;">
                <div class="spec-row"><span>Продавец</span><span>${DATA.brand.legalName}</span></div>
                <div class="spec-row"><span>ИНН</span><span>${DATA.brand.inn}</span></div>
                <div class="spec-row"><span>ОГРНИП</span><span>${DATA.brand.ogrnip}</span></div>
                <div class="spec-row"><span>Банковские реквизиты</span><span style="color:var(--ink-muted);">[Подставим после получения от Марии]</span></div>
              </div>
              <button type="button" class="btn btn--outline btn--sm" id="copyReqBtn" style="margin-top:18px;">Скопировать реквизиты</button>
            </div>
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
          <div class="nav-dropdown">
            <a href="#/catalog" class="nav-link" data-nav="catalog">Каталог</a>
            <div class="nav-dropdown__menu">
              ${DATA.categories.map(c => `
                <a href="${c.route}" class="nav-dropdown__item">
                  <span>${c.title}</span>
                  <span class="nav-dropdown__count tabular">${c.count}</span>
                </a>
              `).join('')}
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
          <a href="${DATA.brand.phoneHref}" class="header-phone tabular">${DATA.brand.phoneDisplay}</a>
          <a href="${DATA.brand.telegramUrl}" target="_blank" rel="noopener" class="icon-btn" aria-label="Telegram SGIB">${ICONS.tg}</a>
          <button type="button" class="cart-trigger" id="openCartBtn" aria-label="Открыть корзину">
            ${ICONS.cart}
            <span>Корзина</span>
            <span class="cart-badge tabular" data-cart-count>0</span>
          </button>
          <button type="button" class="burger-btn" id="burgerBtn" aria-label="Меню">${ICONS.menu}</button>
        </div>
      </div>
    `;

    document.getElementById('mobileNav').innerHTML = `
      <div class="mobile-nav__group">
        <a href="#/polki-v-nishu" class="mobile-nav__link" data-close-mob><span>Полки в нишу В3 (Калькулятор)</span>${ICONS.arrow}</a>
        <a href="#/catalog" class="mobile-nav__link" data-close-mob><span>Весь каталог</span>${ICONS.arrow}</a>
        ${DATA.categories.map(c => `<a href="${c.route}" class="mobile-nav__sub" data-close-mob>${c.title}</a>`).join('')}
        <a href="#/pokrytiya" class="mobile-nav__link" data-close-mob><span>Покрытия и RAL</span>${ICONS.arrow}</a>
        <a href="#/designers" class="mobile-nav__link" data-close-mob><span>Дизайнерам (10–15%)</span>${ICONS.arrow}</a>
        <a href="#/dostavka" class="mobile-nav__link" data-close-mob><span>Доставка и оплата</span>${ICONS.arrow}</a>
        <a href="#/contact" class="mobile-nav__link" data-close-mob><span>Контакты</span>${ICONS.arrow}</a>
      </div>
      <div style="display:flex; flex-direction:column; gap:10px; margin-top:8px;">
        <a href="${DATA.brand.phoneHref}" class="btn btn--primary btn--block tabular">${DATA.brand.phoneDisplay}</a>
        <a href="${DATA.brand.telegramUrl}" target="_blank" rel="noopener" class="btn btn--outline btn--block">${ICONS.tg} Написать в Telegram</a>
      </div>
    `;

    document.getElementById('siteFooter').innerHTML = `
      <div class="wrap">
        <div class="footer-grid">
          <div>
            <a href="#/" style="display:inline-block; color:#fff; margin-bottom:14px;">${SG_LOGO_SVG}</a>
            <p style="font-size:13px; color:var(--ink-on-dark-2); max-width:34ch; margin:0;">
              Собственное производство архитектурной мебели и полок из листового металла в Ленинградской области. Доставка по всей России.
            </p>
          </div>
          <div>
            <div class="footer-col__title">Каталог</div>
            <div class="footer-links">
              <a href="#/polki-v-nishu">Полки в нишу под плитку В3</a>
              ${DATA.categories.map(c => `<a href="${c.route}">${c.title}</a>`).join('')}
            </div>
          </div>
          <div>
            <div class="footer-col__title">Покупателям и B2B</div>
            <div class="footer-links">
              <a href="#/designers">Дизайнерам и архитекторам</a>
              <a href="#/pokrytiya">Покрытия RAL и уход</a>
              <a href="#/dostavka">Доставка, оплата и гарантия</a>
              <a href="#/contact">Контакты и самовывоз</a>
            </div>
          </div>
          <div>
            <div class="footer-col__title">Связь</div>
            <div class="footer-links">
              <a href="${DATA.brand.phoneHref}" class="tabular"><strong>${DATA.brand.phoneDisplay}</strong></a>
              <a href="mailto:${DATA.brand.email}">${DATA.brand.email}</a>
              <a href="${DATA.brand.telegramUrl}" target="_blank" rel="noopener">Telegram (@sgibru)</a>
              <a href="${DATA.brand.vkUrl}" target="_blank" rel="noopener">ВКонтакте (@sgibru)</a>
              <a href="${DATA.brand.whatsappUrl}" target="_blank" rel="noopener">WhatsApp</a>
            </div>
          </div>
        </div>
        <div class="footer-bottom">
          <div>
            <strong>${DATA.brand.legalName}</strong> · ИНН ${DATA.brand.inn} · ОГРНИП ${DATA.brand.ogrnip}<br>
            Производство: ${DATA.brand.address}
          </div>
          <div>
            <a href="#/dostavka" style="text-decoration:underline; margin-right:16px;">Публичная оферта</a>
            <a href="#/dostavka" style="text-decoration:underline; margin-right:16px;">Политика ПДн</a>
            <span>© SGIB, 2026</span>
          </div>
        </div>
      </div>
    `;

    document.getElementById('openCartBtn').addEventListener('click', openCart);
    document.getElementById('burgerBtn').addEventListener('click', () => {
      state.mobileNavOpen = !state.mobileNavOpen;
      document.getElementById('mobileNav').classList.toggle('is-open', state.mobileNavOpen);
      document.getElementById('burgerBtn').innerHTML = state.mobileNavOpen ? ICONS.close : ICONS.menu;
    });
    document.querySelectorAll('[data-close-mob]').forEach(a => a.addEventListener('click', () => {
      state.mobileNavOpen = false;
      document.getElementById('mobileNav').classList.remove('is-open');
      document.getElementById('burgerBtn').innerHTML = ICONS.menu;
    }));
  }

  function bindGlobalPageEvents() {
    // Quick color swatch switching on product cards
    document.querySelectorAll('[data-card-swatch]').forEach(btn => {
      btn.addEventListener('click', () => {
        const [pid, ralId] = btn.dataset.cardSwatch.split(':');
        const p = DATA.products.find(x => x.id === pid);
        state.cardSwatches[pid] = ralId;
        const card = btn.closest('[data-prod-card]');
        if (!card || !p) return;
        card.querySelectorAll('[data-card-swatch]').forEach(s => s.classList.toggle('is-active', s === btn));
        if (p.colorImages && p.colorImages[ralId]) {
          const img = card.querySelector('.img-main');
          if (img) img.src = p.colorImages[ralId];
        }
      });
    });

    // Homepage V3 interactive preview switcher
    document.querySelectorAll('[data-home-v3-ral]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.homeV3Ral = btn.dataset.homeV3Ral;
        const v3 = DATA.products.find(p => p.id === 'v3');
        const r = DATA.ralColors.find(x => x.id === state.homeV3Ral);
        const img = document.getElementById('homeV3Img');
        const badge = document.getElementById('homeV3Badge');
        if (img) img.src = v3.colorImages[state.homeV3Ral];
        if (badge) badge.textContent = `${r.code} · ${r.name}`;
        document.querySelectorAll('[data-home-v3-ral]').forEach(b => b.classList.toggle('is-active', b === btn));
      });
    });

    // Homepage category filter
    document.querySelectorAll('[data-home-filter]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.homeFilter = btn.dataset.homeFilter;
        route();
      });
    });

    // Smooth scroll to V3 calculator inside hash-routed page
    const scrollBtn = document.getElementById('scrollToCalc');
    if (scrollBtn) {
      scrollBtn.addEventListener('click', e => {
        e.preventDefault();
        const target = document.getElementById('calc-v3-anchor');
        if (target) target.scrollIntoView({ behavior: 'smooth' });
      });
    }

    // Buy veer button on /pokrytiya
    const veerBtn = document.getElementById('buyVeerBtn');
    if (veerBtn) {
      veerBtn.addEventListener('click', () => {
        addToCart({
          key: 'veer',
          sku: 'SG-SW-FAN',
          name: 'Веер покрытий и образцы SGIB',
          price: 1000,
          qty: 1,
          img: 'assets/img/veer_0.webp',
          options: ['7 базовых порошковых муаров + бирки нержавейки (бесплатно для студий*)']
        });
      });
    }

    // Copy requisites
    const copyReq = document.getElementById('copyReqBtn');
    if (copyReq) {
      copyReq.addEventListener('click', () => {
        const txt = `${DATA.brand.legalName}\nИНН ${DATA.brand.inn}\nОГРНИП ${DATA.brand.ogrnip}\nАдрес: ${DATA.brand.address}`;
        if (navigator.clipboard) navigator.clipboard.writeText(txt).catch(() => {});
        showToast('Реквизиты ИП Бельчевской скопированы');
      });
    }

    // Quick lead forms
    document.querySelectorAll('.quick-lead-form').forEach(f => {
      f.addEventListener('submit', e => {
        e.preventDefault();
        f.reset();
        showToast('Заявка принята! Менеджер SGIB свяжется с вами в рабочее время.');
      });
    });
  }

  function route() {
    const raw = (window.location.hash || '#/').replace(/^#/, '');
    const parts = raw.split('/').filter(Boolean);
    const app = document.getElementById('app');

    // Reset mobile sticky bar unless on PDP
    const sticky = document.getElementById('mobileStickyBar');
    if (sticky) {
      sticky.classList.remove('is-active');
      document.body.classList.remove('has-sticky-bar');
    }

    let activeNav = '';
    if (!parts.length) {
      app.innerHTML = viewHome();
    } else if (parts[0] === 'polki-v-nishu') {
      activeNav = 'polki-v-nishu';
      app.innerHTML = viewPolkiVNishu();
      window.mountV3Calculator(document.getElementById('v3CalcMount'));
    } else if (parts[0] === 'catalog') {
      activeNav = 'catalog';
      app.innerHTML = viewCatalog(parts[1]);
    } else if (parts[0] === 'product') {
      activeNav = 'catalog';
      app.innerHTML = viewProduct(parts[1]);
      mountPDP(parts[1]);
    } else if (parts[0] === 'designers') {
      activeNav = 'designers';
      app.innerHTML = viewDesigners();
    } else if (parts[0] === 'pokrytiya') {
      activeNav = 'pokrytiya';
      app.innerHTML = viewPokrytiya();
    } else if (parts[0] === 'dostavka') {
      activeNav = 'dostavka';
      app.innerHTML = viewDostavka();
    } else if (parts[0] === 'contact') {
      activeNav = 'contact';
      app.innerHTML = viewContact();
    } else {
      app.innerHTML = viewHome();
    }

    document.querySelectorAll('[data-nav]').forEach(a => {
      a.classList.toggle('is-active', a.dataset.nav === activeNav);
    });

    bindGlobalPageEvents();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  window.SGIB_APP = { addToCart, openCart, closeCart, toast: showToast };

  document.addEventListener('DOMContentLoaded', () => {
    renderHeaderFooter();
    document.getElementById('cartBackdrop').addEventListener('click', closeCart);
    document.getElementById('closeCartBtn').addEventListener('click', closeCart);
    document.addEventListener('click', e => {
      if (e.target.closest('[data-close-cart]')) closeCart();
    });
    window.addEventListener('hashchange', route);
    route();
  });
})();
