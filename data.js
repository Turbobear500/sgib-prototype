// SGIB Redesign Prototype — Verified Catalog & Site Data (19.12.2026)
window.SGIB_DATA = {
  brand: {
    phoneDisplay: '+7 950 004-46-51',
    phoneHref: 'tel:+79500044651',
    email: 'info@sgib.ru',
    telegramUrl: 'https://t.me/sgibru',
    whatsappUrl: 'https://wa.me/79500044651',
    vkUrl: 'https://vk.ru/sgibru',
    address: 'Ленинградская область, Аннинское г.п., д. Пески, ул. Кооперативная, 6',
    legalName: 'ИП Бельчевская Мария Юрьевна',
    inn: '632414394158',
    ogrnip: '326774600536249',
    workHours: 'Пн–Пт 10:00–19:00 (самовывоз по предварительному согласованию)*'
  },

  ralColors: [
    { id: 'ral9005', code: 'RAL 9005', name: 'Чёрный муар', hex: '#141416', swatchImg: 'assets/img/sw_9005_0.webp', isBase4: true },
    { id: 'ral7037', code: 'RAL 7037', name: 'Серый муар', hex: '#7A7B7A', swatchImg: 'assets/img/sw_7037_0.webp', isBase4: true },
    { id: 'ral9003', code: 'RAL 9003*', name: 'Белый муар', hex: '#F4F4F4', light: true, swatchImg: 'assets/img/sw_9016_0.webp', isBase4: true },
    { id: 'ral3020', code: 'RAL 3020*', name: 'Красный муар', hex: '#BB1E10', swatchImg: 'assets/img/sw_3020_0.webp', isBase4: true },
    { id: 'ral1035', code: 'RAL 1035', name: 'Золотой перламутр', hex: '#8F8370', swatchImg: 'assets/img/sw_1035_0.webp', isBase4: false },
    { id: 'ral1036', code: 'RAL 1036', name: 'Тёмное золото', hex: '#80643F', swatchImg: 'assets/img/sw_1036_0.webp', isBase4: false },
    { id: 'gold', code: 'Металлик*', name: 'Турецкое золото', hex: '#C5A25D', swatchImg: 'assets/img/sw_gold_0.webp', isBase4: false },
    { id: 'custom', code: 'RAL K7', name: 'Свой цвет по RAL K7', hex: 'custom', swatchImg: 'assets/img/veer_0.webp', isBase4: false, extraDays: 5 }
  ],

  categories: [
    { id: 'vannaya', title: 'Для ванной и ниш', count: 11, priceFrom: 1400, img: 'assets/img/v3_0.webp', wide: true, route: '#/catalog/vannaya', desc: 'Полки В3 под плитку, В1–В6, встроенные ниши, держатели и крючки из AISI 304' },
    { id: 'stoliki', title: 'Журнальные столики', count: 7, priceFrom: 27000, img: 'assets/img/stolik2_ral3020.webp', wide: false, route: '#/catalog/stoliki', desc: 'Листовая сталь, модульные и круглые модели' },
    { id: 'polki', title: 'Настенные полки', count: 7, priceFrom: 8000, img: 'assets/img/polka1_0.webp', wide: false, route: '#/catalog/polki', desc: 'Архитектурные полки для гостиной, кухни и кабинета' },
    { id: 'stelazhi', title: 'Стеллажи и консоли', count: 4, priceFrom: 29700, img: 'assets/img/stellazh2_0.webp', wide: false, route: '#/catalog/stelazhi', desc: 'Высокие стеллажи, консоли и коллаборация AV Interiors' },
    { id: 'obuvnici', title: 'Обувницы', count: 6, priceFrom: 14300, img: 'assets/img/obuv3_0.webp', wide: false, route: '#/catalog/obuvnici', desc: 'Узкие настенные и вертикальные обувницы (выбор Т—Ж)' },
    { id: 'reili', title: 'Рейлы и вешалки', count: 6, priceFrom: 10000, img: 'assets/img/creil1_0.webp', wide: false, route: '#/catalog/reili', desc: 'Напольные и потолочные рейлы, дизайнерская вешалка' },
    { id: 'zerkala', title: 'Зеркала и стеновые панели', count: 2, priceFrom: 27500, img: 'assets/img/zerkalo_0.webp', wide: false, route: '#/catalog/zerkala', desc: 'Зеркала в стальной раме и стеновые панели из нержавейки' }
  ],

  products: [
    {
      id: 'v3',
      sku: 'SG-BN-V3',
      category: 'vannaya',
      shortTitle: 'Полка В3 под плитку',
      seoTitle: 'Полка в нишу под плитку SGIB В3 (AISI 304, скрытый монтаж)',
      price: 9000,
      dims: 'Инд. до 400 × 200 мм (2/3 мм)',
      material: 'Нержавеющая сталь AISI 304 (медицинская)',
      leadTime: '14 раб. дн. (или срочно за 7 дн. +30%)',
      deliveryNote: 'СДЭК по РФ, Яндекс по СПб, самовывоз д. Пески',
      badge: 'Хит продаж',
      badgeType: 'red',
      hasColorSwitch: true,
      supportsUrgent: true,
      hasCalculatorLink: true,
      defaultColor: 'ral9005',
      defaultFinish: 'powder',
      finishes: [
        { id: 'powder', label: 'Порошковый муар', price: 9000, days: '14 раб. дн.', usesRal: true },
        { id: 'satin', label: 'Ручное сатинирование', price: 14000, days: '17 раб. дн.', usesRal: false, img: 'assets/img/v3_4.webp', note: 'Сборка гибом без сварки · Монтажные перчатки в комплекте' },
        { id: 'matte', label: 'Матование нержавейки*', price: 11500, days: '14 раб. дн.', usesRal: false, img: 'assets/img/maria_satin_vs_matte.webp', note: 'Бюджетная матовая фактура стали · Точный прайс уточняется' },
        { id: 'titanium', label: 'Нитрид титана (золото)', price: 16000, days: '21 раб. дн.', usesRal: false, img: 'assets/img/v3_ed2.webp', note: 'Ручное сатинирование + вакуумное напыление под золото' }
      ],
      colorImages: {
        ral9005: 'assets/img/v3_ral9005.webp',
        ral7037: 'assets/img/v3_ral7037.webp',
        ral9003: 'assets/img/v3_ral9003.webp',
        ral3020: 'assets/img/v3_ral3020.webp',
        ral1035: 'assets/img/sw_1035_0.webp',
        ral1036: 'assets/img/sw_1036_0.webp',
        gold: 'assets/img/sw_gold_0.webp',
        custom: 'assets/img/veer_0.webp'
      },
      gallery: [
        { src: 'assets/img/v3_ral9005.webp', caption: 'Студия · Чёрный муар RAL 9005' },
        { src: 'assets/img/v3_0.webp', caption: 'В душевой нише · «парящий» зазор 3 мм' },
        { src: 'assets/img/v3_1.webp', caption: 'Реализованная душевая колонна из 5 полок В3' },
        { src: 'assets/img/v3_4.webp', caption: 'Ручное сатинирование AISI 304 (без сварки)' },
        { src: 'assets/img/v3_ed2.webp', caption: 'Сатинирование + нитрид титана (золото)' },
        { src: 'assets/img/schema_v3_g_satin.webp', caption: 'Чертёж Г-образного конструктива (гиб)' }
      ],
      video: { src: 'assets/video/v3_satin_demo.mp4', caption: 'Живое видео из цеха: 6 полок В3 в ручном сатинировании' },
      hoverImg: 'assets/img/v3_0.webp',
      included: ['Саморезы для монтажа в комплекте', 'Перчатки в комплекте для сатинирования', 'Изготовление точно под вашу нишу с точностью 1 мм'],
      specs: [
        ['Марка стали', 'Нержавеющая сталь AISI 304 (2–3 мм), прямой контакт с водой'],
        ['Конструктивы', 'Пластина · Г-образный · П-образный · Совмещённый (3 стенки)'],
        ['Зазор по бокам (Г-образный)', 'По 3 мм с каждой стороны для эффекта парения'],
        ['Закладные', 'Для стен из ГКЛ требуются закладные в зоне крепления'],
        ['Комплектация', 'Саморезы в комплекте (+ монтажные перчатки для сатинирования)']
      ],
      summary: 'Флагманская полка скрытого монтажа под керамогранит. В отличие от стандартных полок с маркетплейсов, изготавливается точно в размер вашей ниши — плитку не нужно подрезать под типовой шаг.'
    },
    {
      id: 'stolik-2',
      sku: 'SG-TB-02',
      category: 'stoliki',
      shortTitle: 'Журнальный столик 2',
      seoTitle: 'Модульный журнальный столик из стали SGIB 2 (2 или 3 секции)',
      price: 37500,
      dims: '450 × 400 × 400 мм (26 кг)',
      material: 'Углеродистая листовая сталь 3 мм',
      leadTime: '14–17 раб. дн.',
      deliveryNote: 'ПЭК по РФ, Яндекс по СПб, самовывоз д. Пески',
      badge: '6 цветов в студийном превью',
      badgeType: 'dark',
      hasColorSwitch: true,
      defaultColor: 'ral3020',
      defaultFinish: 'powder',
      sizeOptions: [
        { id: '2sec', label: '2 секции (450 × 400 × 400 мм)', price: 37500 },
        { id: '3sec', label: '3 секции (450 × 600 × 400 мм)', price: 56000 }
      ],
      colorImages: {
        ral9005: 'assets/img/stolik2_ral9005.webp',
        ral7037: 'assets/img/stolik2_ral7037.webp',
        ral9003: 'assets/img/stolik2_ral9003.webp',
        ral3020: 'assets/img/stolik2_ral3020.webp',
        ral1035: 'assets/img/stolik2_ral1035.webp',
        ral1036: 'assets/img/stolik2_ral1036.webp',
        gold: 'assets/img/sw_gold_0.webp',
        custom: 'assets/img/veer_0.webp'
      },
      gallery: [
        { src: 'assets/img/stolik2_ral3020.webp', caption: 'Красный муар RAL 3020' },
        { src: 'assets/img/stolik2_ral9005.webp', caption: 'Чёрный муар RAL 9005' },
        { src: 'assets/img/stolik2_ral9003.webp', caption: 'Белый муар RAL 9003' },
        { src: 'assets/img/stolik2_ral7037.webp', caption: 'Серый муар RAL 7037' },
        { src: 'assets/img/stolik2_ral1035.webp', caption: 'Золотой RAL 1035' },
        { src: 'assets/img/stolik2_ral1036.webp', caption: 'Золотой RAL 1036' }
      ],
      hoverImg: 'assets/img/stolik2_gal_1.webp',
      model3d: 'https://3ddd.ru/3dmodels/show/sgib_zhurnalnyi_stol_2_2_sektsii',
      specs: [
        ['Габариты (В × Ш × Г)', '450 × 400 × 400 мм (2 секции) · Допуск гибки ±40 мм'],
        ['Вес', '26 кг (2 секции)'],
        ['Материал', 'Цельногнутая листовая сталь, порошковый муар RAL K7'],
        ['3D-модель', 'Доступна для дизайнеров на 3ddd.ru (2, 4 и 6 секций)']
      ],
      summary: 'Скульптурный журнальный столик из цельных согнутых модулей. Реальный пример нативной перекраски: все 6 базовых цветов сняты с одного ракурса — клик по кружку справа мгновенно меняет цвет без скачка кадра.'
    },
    {
      id: 'v2',
      sku: 'SG-BN-V2',
      category: 'vannaya',
      shortTitle: 'Полка В2 (скрытый монтаж)',
      seoTitle: 'Полка для ванной с бортиком SGIB В2 (скрытый/открытый монтаж, AISI 304)',
      price: 6500,
      dims: '50 × 300 × 100 мм (0,6 кг)',
      material: 'Нержавеющая сталь AISI 304',
      leadTime: '12–14 раб. дн. (или срочно за 7 дн. +30%)',
      deliveryNote: 'СДЭК по РФ, Яндекс по СПб, самовывоз д. Пески',
      badge: 'Новый скрытый крепёж',
      badgeType: 'dark',
      supportsUrgent: true,
      defaultColor: 'ral9005',
      finishes: [
        { id: 'powder_hidden', label: 'Порошок · скрытый крепёж (сварка)', price: 6500, days: '14 раб. дн.', usesRal: true },
        { id: 'powder_open', label: 'Порошок · открытый крепёж', price: 6500, days: '12 раб. дн.', usesRal: true },
        { id: 'satin', label: 'Ручное сатинирование (открытый крепёж)', price: 9900, days: '17 раб. дн.', usesRal: false, img: 'assets/img/maria_satin_v2_1.webp', note: 'В сатинировании сборка без сварки — крепление открытое' },
        { id: 'titanium', label: 'Нитрид титана (золото)', price: 12000, days: '21 раб. дн.', usesRal: false, img: 'assets/img/v2_4.webp' }
      ],
      gallery: [
        { src: 'assets/img/v2_0.webp', caption: 'Полка В2 в чёрном муаре RAL 9005' },
        { src: 'assets/img/schema_v2_hidden.webp', caption: 'Аксонометрия нового скрытого крепежа поверх керамогранита' },
        { src: 'assets/img/maria_satin_v2_1.webp', caption: 'Вариант в ручном сатинировании (открытый монтаж)' },
        { src: 'assets/img/v2_1.webp', caption: 'В интерьере ванной комнаты' }
      ],
      video: { src: 'assets/video/v2_hidden_demo.mp4', caption: 'Живое видео из цеха: узел скрытого крепления Полки В2 поверх плитки' },
      hoverImg: 'assets/img/v2_1.webp',
      specs: [
        ['Габариты (В × Ш × Г)', '50 × 300 × 100 мм (возможен индивидуальный размер, глубина до 200 мм)'],
        ['Монтаж поверх плитки', 'Новый сварной короб со скрытыми замочными прорезями (только в порошке)'],
        ['Слив воды', 'Опциональные прорези в основании полки'],
        ['Комплектация', 'Саморезы в комплекте']
      ],
      summary: 'Универсальная полка с передним стопером-кантиком для установки уже поверх готового керамогранита. В порошковом окрашивании теперь доступна с полностью скрытым крепежом.'
    },
    {
      id: 'v1',
      sku: 'SG-BN-V1',
      category: 'vannaya',
      shortTitle: 'Полка В1',
      seoTitle: 'Полка для ванной со скрытым крепежом SGIB В1 (AISI 304), 500–1200 мм',
      price: 12500,
      dims: '90 × 500–1200 × 100 мм (4 кг)',
      material: 'Нержавеющая сталь AISI 304 (2+3 мм)',
      leadTime: '14 раб. дн. (или срочно +30%)',
      deliveryNote: 'СДЭК по РФ, Яндекс по СПб',
      supportsUrgent: true,
      defaultColor: 'ral9005',
      sizeOptions: [
        { id: '500', label: 'Длина 500 мм', price: 12500 },
        { id: '600', label: 'Длина 600 мм', price: 14000 },
        { id: '900', label: 'Длина 900 мм', price: 18500 },
        { id: '1200', label: 'Длина 1200 мм', price: 21500 }
      ],
      gallery: [
        { src: 'assets/img/v1_0.webp', caption: 'Полка В1 (прямоугольная / овальная, с крючками)' },
        { src: 'assets/img/v1_1.webp', caption: 'Вариант в интерьере' },
        { src: 'assets/img/v1_2.webp', caption: 'Деталь геометрии' }
      ],
      hoverImg: 'assets/img/v1_1.webp',
      specs: [
        ['Габариты (В × Ш × Г)', '90 × 500 / 600 / 900 / 1200 × 100 мм · Инд. размер +20%'],
        ['Опции', 'Овальная или прямоугольная форма · Крючки слева, справа или без'],
        ['Конструкция', 'Усиленный скрытый крепёж из стали 2+3 мм (вес 4 кг)']
      ],
      summary: 'Длинная минималистичная полка под зеркало или в душевую зону с усиленным скрытым креплением и выбором расположения крючков.'
    },
    {
      id: 'nisha',
      sku: 'SG-BN-N1',
      category: 'vannaya',
      shortTitle: 'Встроенная ниша',
      seoTitle: 'Встроенная ниша под плитку из нержавеющей стали AISI 304 SGIB, 600×300×150 мм',
      price: 27500,
      dims: '600 × 300 × 150 мм',
      material: 'Нержавеющая сталь AISI 304',
      leadTime: '14–17 раб. дн.',
      deliveryNote: 'СДЭК / ПЭК по РФ, Яндекс по СПб',
      defaultColor: 'ral9005',
      model3d: 'https://3ddd.ru/3dmodels/show/vstroennaia-nisha-iz-nerzhaveiushchei-stali-sgib',
      gallery: [
        { src: 'assets/img/nisha_0.webp', caption: 'Встроенная ниша из AISI 304' },
        { src: 'assets/img/nisha_1.webp', caption: 'Вид в интерьере душевой' }
      ],
      hoverImg: 'assets/img/nisha_1.webp',
      specs: [
        ['Габариты (В × Ш × Г)', '600 × 300 × 150 мм'],
        ['Материал', 'Нержавеющая сталь AISI 304, порошковый муар RAL K7'],
        ['3D-модель', 'Готовая модель на 3ddd.ru']
      ],
      summary: 'Готовый герметичный встраиваемый короб для душевой ниши — избавляет от сложной запиловки керамогранита под 45°.'
    },
    {
      id: 'v4',
      sku: 'SG-BN-V4',
      category: 'vannaya',
      shortTitle: 'Полка В4',
      seoTitle: 'Настенная полка для ванной SGIB В4 (AISI 304), 500×100 мм',
      price: 7500,
      dims: '100 × 500 × 100 мм (0,8 кг)',
      material: 'Нержавеющая сталь AISI 304',
      leadTime: '5–6 раб. дн. (быстрая отгрузка)',
      deliveryNote: 'СДЭК по РФ, Яндекс по СПб',
      badge: 'Быстрый срок · 5–6 дн.',
      badgeType: 'default',
      defaultColor: 'ral9005',
      gallery: [
        { src: 'assets/img/v4_0.webp', caption: 'Полка В4' },
        { src: 'assets/img/v4_1.webp', caption: 'В интерьере ванной' }
      ],
      hoverImg: 'assets/img/v4_1.webp',
      specs: [
        ['Габариты (В × Ш × Г)', '100 × 500 × 100 мм · Вес 0,8 кг'],
        ['Срок отгрузки', 'Заготовки на складе — покраска и отгрузка за 5–6 раб. дней']
      ],
      summary: 'Лаконичная полка открытого монтажа из нержавеющей стали AISI 304 с ускоренной отгрузкой.'
    },
    {
      id: 'holder-1',
      sku: 'SG-BN-H1',
      category: 'vannaya',
      shortTitle: 'Держатель бумаги #1',
      seoTitle: 'Держатель туалетной бумаги с полкой SGIB №1 (AISI 304), 170×140 мм',
      price: 6500,
      dims: '130 × 170 × 140 мм',
      material: 'Нержавеющая сталь AISI 304',
      leadTime: '12–14 раб. дн.',
      deliveryNote: 'СДЭК по РФ',
      defaultColor: 'ral9005',
      gallery: [{ src: 'assets/img/holder1_0.webp', caption: 'Держатель бумаги #1 (левый/правый)' }],
      specs: [['Габариты (В × Ш × Г)', '130 × 170 × 140 мм'], ['Расположение', 'Левосторонний или правосторонний']],
      summary: 'Прямоугольный держатель с верхней полочкой для телефона. Красится в один цвет RAL с Полкой В3.'
    },
    {
      id: 'holder-2',
      sku: 'SG-BN-H2',
      category: 'vannaya',
      shortTitle: 'Держатель бумаги #2',
      seoTitle: 'Держатель туалетной бумаги с широкой полкой SGIB №2 (AISI 304), 200×150 мм',
      price: 6500,
      dims: '95 × 200 × 150 мм',
      material: 'Нержавеющая сталь AISI 304',
      leadTime: '12–14 раб. дн.',
      deliveryNote: 'СДЭК по РФ',
      badge: 'Новинка',
      badgeType: 'default',
      defaultColor: 'ral9005',
      gallery: [{ src: 'assets/img/holder2_0.webp', caption: 'Держатель бумаги #2 (новинка)' }],
      specs: [['Габариты (В × Ш × Г)', '95 × 200 × 150 мм'], ['Расположение', 'Левосторонний или правосторонний']],
      summary: 'Обновлённая низкопрофильная модель держателя с расширенной полкой 200 мм.'
    },
    {
      id: 'stellazh-2',
      sku: 'SG-ST-02',
      category: 'stelazhi',
      shortTitle: 'Стеллаж 2',
      seoTitle: 'Напольный металлический стеллаж из стали SGIB 2, 1969×810×300 мм',
      price: 85000,
      dims: '1969 × 810 × 300 мм',
      material: 'Листовая сталь, порошковый муар',
      leadTime: '7–10 раб. дн. (заготовка на складе)',
      deliveryNote: 'ПЭК по РФ, Яндекс Грузовой по СПб',
      badge: 'Популярная модель',
      badgeType: 'dark',
      defaultColor: 'ral9005',
      gallery: [
        { src: 'assets/img/stellazh2_0.webp', caption: 'Стеллаж 2 — популярная модель SGIB' },
        { src: 'assets/img/stellazh2_1.webp', caption: 'Стеллаж 2 в интерьере' }
      ],
      hoverImg: 'assets/img/stellazh2_1.webp',
      specs: [
        ['Габариты (В × Ш × Г)', '1969 × 810 × 300 мм'],
        ['Наличие', 'Есть готовая заготовка под быструю покраску в ваш RAL'],
        ['Доставка', 'Крупногабарит — бережная обрешётка ПЭК']
      ],
      summary: 'Один из главных интерьерных бестселлеров SGIB. Выразительный тонкий силуэт и высокая жёсткость конструкции.'
    },
    {
      id: 'konsol',
      sku: 'SG-CN-01',
      category: 'stelazhi',
      shortTitle: 'Консоль',
      seoTitle: 'Металлическая консоль в прихожую и гостиную SGIB, 1100×900×300 мм',
      price: 55400,
      dims: '900 × 1100 × 300 мм',
      material: 'Листовая сталь, порошковый муар',
      leadTime: 'В наличии (RAL 9005) / под заказ 14–17 дн.',
      deliveryNote: 'ПЭК по РФ, Яндекс по СПб',
      badge: 'Есть в наличии RAL 9005',
      badgeType: 'default',
      defaultColor: 'ral9005',
      gallery: [
        { src: 'assets/img/konsol_0.webp', caption: 'Консоль SGIB' },
        { src: 'assets/img/konsol_1.webp', caption: 'В минималистичной прихожей' }
      ],
      hoverImg: 'assets/img/konsol_1.webp',
      specs: [['Габариты (В × Ш × Г)', '900 × 1100 × 300 мм'], ['Быстрая отгрузка', 'Готовый экземпляр в чёрном муаре RAL 9005 на складе в д. Пески']],
      summary: 'Графичная консоль с тонкой столешницей для прихожей, гостиной или шоурума.'
    },
    {
      id: 'polka-1',
      sku: 'SG-SH-01',
      category: 'polki',
      shortTitle: 'Полка 1',
      seoTitle: 'Настенная металлическая полка SGIB 1, 500×150 мм',
      price: 8000,
      dims: '90 × 500 × 150 мм (2 кг)',
      material: 'Углеродистая сталь или нержавейка AISI 304',
      leadTime: '12–14 раб. дн.',
      deliveryNote: 'СДЭК по РФ',
      defaultColor: 'ral9005',
      finishes: [
        { id: 'powder', label: 'Сталь + порошковый муар', price: 8000, days: '12 раб. дн.', usesRal: true },
        { id: 'inox', label: 'Нержавеющая сталь (порошок / сатин)', price: 10000, days: '17 раб. дн.', usesRal: false, img: 'assets/img/maria_satin_macro.webp' }
      ],
      gallery: [
        { src: 'assets/img/polka1_0.webp', caption: 'Настенная полка 1' },
        { src: 'assets/img/polka1_1.webp', caption: 'В интерьере' }
      ],
      hoverImg: 'assets/img/polka1_1.webp',
      specs: [['Габариты (В × Ш × Г)', '90 × 500 × 150 мм · Вес 2 кг'], ['Исполнения', 'Порошковый муар RAL K7 · Ручное сатинирование · Матование']],
      summary: 'Базовая универсальная полка из гнутого листа для кухни, гостиной, спальни или ванной.'
    },
    {
      id: 'polka-7',
      sku: 'SG-SH-07',
      category: 'polki',
      shortTitle: 'Полка 7 (AV Interiors)',
      seoTitle: 'Дизайнерская настенная полка из стали SGIB 7 (AV Interiors), 475×250 мм',
      price: 13700,
      dims: '475 × 250 × 150 мм (4 кг)',
      material: 'Сталь или нержавеющая сталь (+5 000 ₽)',
      leadTime: '14 раб. дн.',
      deliveryNote: 'СДЭК по РФ',
      badge: 'Коллаборация AV Interiors',
      badgeType: 'default',
      defaultColor: 'ral9005',
      gallery: [
        { src: 'assets/img/polka7_0.webp', caption: 'Полка 7 × AV Interiors' },
        { src: 'assets/img/polka7_1.webp', caption: 'Деталь' }
      ],
      hoverImg: 'assets/img/polka7_1.webp',
      specs: [['Габариты (В × Ш × Г)', '475 × 250 × 150 мм · Вес 4 кг'], ['Коллаборация', 'Совместная серия с архитектурной студией AV INTERIORS']],
      summary: 'Архитектурная полка из совместной коллекции с бюро AV INTERIORS.'
    },
    {
      id: 'stolik-1',
      sku: 'SG-TB-01',
      category: 'stoliki',
      shortTitle: 'Журнальный столик 1',
      seoTitle: 'Дизайнерский журнальный столик из стали SGIB 1, 984×410×400 мм',
      price: 51500,
      dims: '400 × 984 × 410 мм (30 кг)',
      material: 'Листовая сталь, порошковый муар',
      leadTime: '17 раб. дн.',
      deliveryNote: 'ПЭК по РФ, Яндекс по СПб',
      defaultColor: 'ral9005',
      model3d: 'https://3ddd.ru/3dmodels/show/sgib_zhurnalnyi_stol_1',
      gallery: [
        { src: 'assets/img/stolik1_0.webp', caption: 'Журнальный столик 1' },
        { src: 'assets/img/stolik1_1.webp', caption: 'В гостиной' }
      ],
      hoverImg: 'assets/img/stolik1_1.webp',
      specs: [['Габариты (В × Ш × Г)', '400 × 984 × 410 мм · Допуск ±40 мм · Вес 30 кг'], ['3D-модель', 'Доступна на 3ddd.ru']],
      summary: 'Цельногнутый низкий стол с характерным радиусным изгибом металла.'
    },
    {
      id: 'stolik-5',
      sku: 'SG-TB-05',
      category: 'stoliki',
      shortTitle: 'Журнальный столик 5',
      seoTitle: 'Круглый металлический столик SGIB 5 (Ø400 / Ø600 мм)',
      price: 27000,
      dims: '430 × Ø400 / Ø600 мм (11/15 кг)',
      material: 'Сталь · AISI 430 (сухая зона) · AISI 304 (влажная)',
      leadTime: '14–17 раб. дн.',
      deliveryNote: 'СДЭК / ПЭК по РФ',
      defaultColor: 'ral9005',
      model3d: 'https://3ddd.ru/3dmodels/show/sgib_zhurnalnyi_stol_5_1',
      sizeOptions: [
        { id: 'd400', label: 'Диаметр 400 мм (сталь)', price: 27000 },
        { id: 'd600', label: 'Диаметр 600 мм (сталь)', price: 32900 },
        { id: 'd400_satin', label: 'Ø400 мм · Нержавейка сатин', price: 42000 },
        { id: 'd600_satin', label: 'Ø600 мм · Нержавейка сатин', price: 47900 }
      ],
      gallery: [
        { src: 'assets/img/stolik5_0.webp', caption: 'Круглый столик 5' },
        { src: 'assets/img/stolik5_1.webp', caption: 'В интерьере' }
      ],
      hoverImg: 'assets/img/stolik5_1.webp',
      specs: [['Габариты', 'Высота 430 мм · Диаметр 400 или 600 мм'], ['Влажная зона', 'Доступно исполнение из AISI 304 в сатинировании или матовании']],
      summary: 'Круглый придиванный или прикроватный столик с выбором диаметра и исполнением для влажных помещений.'
    },
    {
      id: 'obuv-3',
      sku: 'SG-SR-03',
      category: 'obuvnici',
      shortTitle: 'Обувница 3',
      seoTitle: 'Настенная металлическая обувница SGIB 3 (выбор Т—Ж), 600×350×144 мм',
      price: 16500,
      dims: '350 × 600 × 144 мм (7 кг)',
      material: 'Листовая сталь, порошковый муар',
      leadTime: '14 раб. дн.',
      deliveryNote: 'СДЭК / ПЭК по РФ',
      badge: 'Выбор Т—Ж',
      badgeType: 'default',
      defaultColor: 'ral9005',
      gallery: [
        { src: 'assets/img/obuv3_0.webp', caption: 'Обувница 3 — участник подборки Т—Ж' },
        { src: 'assets/img/obuv3_1.webp', caption: 'В прихожей' }
      ],
      hoverImg: 'assets/img/obuv3_1.webp',
      specs: [['Габариты (В × Ш × Г)', '350 × 600 × 144 мм · Вес 7 кг'], ['Публикация', 'Вошла в подборку «10 обувниц для компактного хранения» Т—Ж']],
      summary: 'Ультраузкая подвесная обувница глубиной всего 144 мм для компактных прихожих.'
    },
    {
      id: 'creil-1',
      sku: 'SG-RL-C1',
      category: 'reili',
      shortTitle: 'Потолочный рейл 1',
      seoTitle: 'Потолочный металлический рейл SGIB 1 (до 900×1300 мм)',
      price: 10000,
      dims: 'Инд. до 900 × 1300 мм',
      material: 'Сталь или нержавеющая сталь (+5 000 ₽)',
      leadTime: '14 раб. дн.',
      deliveryNote: 'СДЭК / ПЭК по РФ',
      defaultColor: 'ral9005',
      sizeOptions: [
        { id: 'steel', label: 'Сталь (без крючков)', price: 10000 },
        { id: 'steel_2h', label: 'Сталь + 2 крючка', price: 13000 },
        { id: 'inox', label: 'Нержавеющая сталь (влажная зона)', price: 15000 }
      ],
      gallery: [
        { src: 'assets/img/creil1_0.webp', caption: 'Потолочный рейл 1' },
        { src: 'assets/img/creil1_1.webp', caption: 'В гардеробной' }
      ],
      hoverImg: 'assets/img/creil1_1.webp',
      specs: [['Габариты', 'Индивидуально до 900 × 1300 мм'], ['Монтаж в ГКЛ / натяжной потолок', 'Требуется закладная из фанеры толщиной от 10 мм']],
      summary: 'Подвесной потолочный рейл для прихожей, гардеробной или полотенец в ванной (в исполнении из нержавейки).'
    },
    {
      id: 'veshalka-1',
      sku: 'SG-RL-H1',
      category: 'reili',
      shortTitle: 'Вешалка 1',
      seoTitle: 'Дизайнерская напольная вешалка из стали SGIB 1, высота 1800 мм',
      price: 61600,
      dims: '1800 × 300 × 300 мм (20 кг)',
      material: 'Листовая сталь, порошковый муар',
      leadTime: '17 раб. дн.',
      deliveryNote: 'ПЭК по РФ, Яндекс по СПб',
      defaultColor: 'ral9005',
      model3d: 'https://3ddd.ru/3dmodels/show/om_sgib_veshalka_1_1',
      gallery: [
        { src: 'assets/img/veshalka1_0.webp', caption: 'Напольная вешалка 1' },
        { src: 'assets/img/veshalka1_1.webp', caption: 'В интерьере' }
      ],
      hoverImg: 'assets/img/veshalka1_1.webp',
      specs: [['Габариты (В × Ш × Г)', '1800 × 300 × 300 мм · Вес 20 кг'], ['3D-модель', 'Доступна на 3ddd.ru']],
      summary: 'Устойчивая арт-вешалка из толстостенной стали для жилых и коммерческих пространств.'
    },
    {
      id: 'zerkalo',
      sku: 'SG-MR-01',
      category: 'zerkala',
      shortTitle: 'Зеркало в стальной раме',
      seoTitle: 'Настенное зеркало в металлической раме SGIB, 1500×700 мм',
      price: 27500,
      dims: '1500 × 700 мм',
      material: 'Стальная рама + зеркальное полотно',
      leadTime: '14–17 раб. дн.',
      deliveryNote: 'ПЭК (жёсткая обрешётка) / Яндекс по СПб',
      defaultColor: 'ral9005',
      model3d: 'https://3ddd.ru/3dmodels/show/sgib_zerkalo',
      gallery: [
        { src: 'assets/img/zerkalo_0.webp', caption: 'Зеркало SGIB 1500×700 мм' },
        { src: 'assets/img/zerkalo_1.webp', caption: 'В прихожей' }
      ],
      hoverImg: 'assets/img/zerkalo_1.webp',
      specs: [['Габариты (В × Ш)', '1500 × 700 мм'], ['Окрашивание', 'Любой цвет из каталога RAL K7'], ['3D-модель', 'Доступна на 3ddd.ru']],
      summary: 'Минималистичное ростовое зеркало в тонкой стальной раме с покраской в цвет мебели SGIB.'
    }
  ],

  models3d: [
    { name: 'Встроенная ниша из нержавейки', url: 'https://3ddd.ru/3dmodels/show/vstroennaia-nisha-iz-nerzhaveiushchei-stali-sgib' },
    { name: 'Полка 3 (высокая вертикальная)', url: 'https://3ddd.ru/3dmodels/show/metallicheskaia_polka_sgib_polka_3' },
    { name: 'Настенная полка-стеллаж SGIB', url: 'https://3ddd.ru/3dmodels/show/nastennaia_polka_stellazh_ot_sgib' },
    { name: 'Стеллаж 1 (алюминиевый)', url: 'https://3ddd.ru/3dmodels/show/sgib_stellazh_1' },
    { name: 'Зеркало в металлической раме', url: 'https://3ddd.ru/3dmodels/show/sgib_zerkalo' },
    { name: 'Вешалка напольная 1', url: 'https://3ddd.ru/3dmodels/show/om_sgib_veshalka_1_1' },
    { name: 'Рейл напольный 1', url: 'https://3ddd.ru/3dmodels/show/om_sgib_reil_1' },
    { name: 'Рейл напольный 2', url: 'https://3ddd.ru/3dmodels/show/om_sgib_reil_2' },
    { name: 'Рейл напольный 3', url: 'https://3ddd.ru/3dmodels/show/om_sgib_reil_3' },
    { name: 'Рейл напольный 4', url: 'https://3ddd.ru/3dmodels/show/om_sgib_reil_4' },
    { name: 'Журнальный столик 1', url: 'https://3ddd.ru/3dmodels/show/sgib_zhurnalnyi_stol_1' },
    { name: 'Журнальный столик 2 (2 секции)', url: 'https://3ddd.ru/3dmodels/show/sgib_zhurnalnyi_stol_2_2_sektsii' },
    { name: 'Журнальный столик 2 (4 секции)', url: 'https://3ddd.ru/3dmodels/show/sgib_zhurnalnyi_stol_2_4_sektsii' },
    { name: 'Журнальный столик 2 (6 секций)', url: 'https://3ddd.ru/3dmodels/show/sgib_zhurnalnyi_stol_2_6_sektsii' },
    { name: 'Журнальный столик 3', url: 'https://3ddd.ru/3dmodels/show/sgib_zhurnalnyi_stol_3' },
    { name: 'Журнальный столик 4', url: 'https://3ddd.ru/3dmodels/show/sgib_zhurnalnyi_stol_4' },
    { name: 'Журнальный столик 5', url: 'https://3ddd.ru/3dmodels/show/sgib_zhurnalnyi_stol_5_1' },
    { name: 'Журнальный столик 5 (разборный)', url: 'https://3ddd.ru/3dmodels/show/om_sgib_zhurnalnyi_stolik_5_razbornyi' },
    { name: 'Журнальный столик 6', url: 'https://3ddd.ru/3dmodels/show/sgib_zhurnalnyi_stol_6' }
  ]
};
