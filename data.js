// SGIB Redesign Prototype — Verified Catalog & Site Data (v2 Audited)
window.SGIB_DATA = {
  brand: {
    phoneDisplay: '+7 950 004-46-51',
    phoneHref: 'tel:+79500044651',
    email: 'info@sgib.ru',
    whatsappUrl: 'https://wa.me/79500044651',
    telegramUrl: 'https://t.me/sgibru',
    vkUrl: 'https://vk.ru/sgibru',
    yandexMapUrl: 'https://yandex.ru/maps/?text=%D0%9B%D0%B5%D0%BD%D0%B8%D0%BD%D0%B3%D1%80%D0%B0%D0%B4%D1%81%D0%BA%D0%B0%D1%8F%20%D0%BE%D0%B1%D0%BB%D0%B0%D1%81%D1%82%D1%8C%2C%20%D0%90%D0%BD%D0%BD%D0%B8%D0%BD%D1%81%D0%BA%D0%BE%D0%B5%20%D0%B3.%D0%BF.%2C%20%D0%B4.%20%D0%9F%D0%B5%D1%81%D0%BA%D0%B8%2C%20%D1%83%D0%BB.%20%D0%9A%D0%BE%D0%BE%D0%BF%D0%B5%D1%80%D0%B0%D1%82%D0%B8%D0%B2%D0%BD%D0%B0%D1%8F%2C%206',
    address: 'Ленинградская область, Аннинское г.п., д. Пески, ул. Кооперативная, 6',
    legalName: 'ИП Бельчевская Мария Юрьевна',
    inn: '632414394158',
    ogrnip: '326774600536249',
    workHours: 'Пн–Пт 10:00–19:00 (самовывоз по предварительному согласованию)'
  },

  ralColors: [
    { id: 'ral9005', code: 'RAL 9005', name: 'Чёрный муар', hex: '#141416', swatchImg: 'assets/img/v3_ral9005.webp', isBase4: true, group: 'base' },
    { id: 'ral7037', code: 'RAL 7037', name: 'Серый муар', hex: '#7A7B7A', swatchImg: 'assets/img/v3_ral7037.webp', isBase4: true, group: 'base' },
    { id: 'ral9003', code: 'RAL 9003', name: 'Белый муар', hex: '#F4F4F4', light: true, swatchImg: 'assets/img/v3_ral9003.webp', isBase4: true, group: 'base' },
    { id: 'ral3020', code: 'RAL 3020', name: 'Красный муар', hex: '#BB1E10', swatchImg: 'assets/img/v3_ral3020.webp', isBase4: true, group: 'base' },
    { id: 'ral1035', code: 'RAL 1035', name: 'Золотой перламутр', hex: '#8F8370', swatchImg: 'assets/img/v3_ral1035.webp', isBase4: false, isMetallic: true, group: 'gold' },
    { id: 'ral1036', code: 'RAL 1036', name: 'Тёмное золото', hex: '#80643F', swatchImg: 'assets/img/v3_ral1036.webp', isBase4: false, isMetallic: true, group: 'gold' },
    { id: 'gold', code: 'Металлик', name: 'Турецкое золото', hex: '#C5A25D', swatchImg: 'assets/img/v3_gold.webp', isBase4: false, isMetallic: true, group: 'gold' },
    { id: 'custom', code: 'RAL K7', name: 'Свой цвет по RAL K7', hex: 'custom', swatchImg: 'assets/img/veer_0.webp', isBase4: false, extraDays: 5, group: 'custom' }
  ],

  // Full official RAL Classic K7 register (216 shades) for live custom code preview
  ralK7Map: {
    '1000': ['#BEBD7F', 'Зелёно-бежевый'], '1001': ['#C2B078', 'Бежевый'], '1002': ['#C6A664', 'Песочно-жёлтый'],
    '1003': ['#E5BE01', 'Сигнальный жёлтый'], '1004': ['#CDA434', 'Жёлто-золотой'], '1005': ['#CB8E00', 'Медово-жёлтый'],
    '1006': ['#E29000', 'Кукурузно-жёлтый'], '1007': ['#E88C00', 'Нарциссово-жёлтый'], '1011': ['#8A6642', 'Коричнево-бежевый'],
    '1012': ['#C7B446', 'Лимонно-жёлтый'], '1013': ['#EAE6CA', 'Жемчужно-белый'], '1014': ['#DDC49A', 'Слоновая кость'],
    '1015': ['#E6D690', 'Светлая слоновая кость'], '1016': ['#EDFF21', 'Жёлтая сера'], '1017': ['#F5D033', 'Шафраново-жёлтый'],
    '1018': ['#F8F32B', 'Цинково-жёлтый'], '1019': ['#9E9764', 'Серо-бежевый'], '1020': ['#999950', 'Оливково-жёлтый'],
    '1021': ['#F3DA0B', 'Рапсово-жёлтый'], '1023': ['#FAD201', 'Транспортный жёлтый'], '1024': ['#AEA04B', 'Охра жёлтая'],
    '1026': ['#FFFF00', 'Люминесцентный жёлтый'], '1027': ['#9D9101', 'Карри'], '1028': ['#F4A900', 'Дынно-жёлтый'],
    '1032': ['#D6AE01', 'Жёлтый дрок'], '1033': ['#F3A505', 'Георгиново-жёлтый'], '1034': ['#EFA94A', 'Пастельно-жёлтый'],
    '1035': ['#8F8370', 'Перламутрово-бежевый'], '1036': ['#80643F', 'Перламутрово-золотой'], '1037': ['#EA9300', 'Солнечно-жёлтый'],
    '2000': ['#ED760E', 'Жёлто-оранжевый'], '2001': ['#C93C20', 'Красно-оранжевый'], '2002': ['#CB2821', 'Алый'],
    '2003': ['#FF7514', 'Пастельно-оранжевый'], '2004': ['#F44611', 'Чисто-оранжевый'], '2005': ['#FF2300', 'Люминесцентный оранжевый'],
    '2007': ['#FFA421', 'Люминесцентный светло-оранжевый'], '2008': ['#F75E25', 'Светло-красно-оранжевый'],
    '2009': ['#F54021', 'Транспортный оранжевый'], '2010': ['#D84B20', 'Сигнальный оранжевый'], '2011': ['#EC7C26', 'Глубокий оранжевый'],
    '2012': ['#E55137', 'Лососево-оранжевый'], '2013': ['#954527', 'Перламутрово-оранжевый'], '2017': ['#FC5500', 'RAL оранжевый'],
    '3000': ['#AF2B1E', 'Огненно-красный'], '3001': ['#A52019', 'Сигнальный красный'], '3002': ['#A2231D', 'Карминно-красный'],
    '3003': ['#9B111E', 'Рубиново-красный'], '3004': ['#75151E', 'Пурпурно-красный'], '3005': ['#5E2129', 'Винно-красный'],
    '3007': ['#412227', 'Чёрно-красный'], '3009': ['#642424', 'Оксид красный'], '3011': ['#781F19', 'Коричнево-красный'],
    '3012': ['#C1876B', 'Бежево-красный'], '3013': ['#A12312', 'Томатно-красный'], '3014': ['#D36E70', 'Розовый антик'],
    '3015': ['#EA899A', 'Светло-розовый'], '3016': ['#B32821', 'Кораллово-красный'], '3017': ['#E63244', 'Розовый'],
    '3018': ['#D53032', 'Клубнично-красный'], '3020': ['#BB1E10', 'Транспортный красный'], '3022': ['#D95030', 'Лососево-красный'],
    '3024': ['#FF2A24', 'Люминесцентный красный'], '3026': ['#F71027', 'Люминесцентный светло-красный'],
    '3027': ['#C51D34', 'Малиново-красный'], '3028': ['#CC2C24', 'Чисто-красный'], '3031': ['#B32428', 'Ориент красный'],
    '3032': ['#701D23', 'Перламутрово-рубиновый'], '3033': ['#94352D', 'Перламутрово-розовый'],
    '4001': ['#6D3F5B', 'Красно-сиреневый'], '4002': ['#922B3E', 'Красно-фиолетовый'], '4003': ['#DE4C8A', 'Вересково-фиолетовый'],
    '4004': ['#641C34', 'Бордово-фиолетовый'], '4005': ['#6C4675', 'Сине-сиреневый'], '4006': ['#A03472', 'Транспортный пурпурный'],
    '4007': ['#4A192C', 'Пурпурно-фиолетовый'], '4008': ['#924E7D', 'Сигнальный фиолетовый'], '4009': ['#A18594', 'Пастельно-фиолетовый'],
    '4010': ['#CF3476', 'Телемагента'], '4011': ['#8773A1', 'Перламутрово-фиолетовый'], '4012': ['#6D6B7F', 'Перламутрово-ежевичный'],
    '5000': ['#354D73', 'Фиолетово-синий'], '5001': ['#1F3438', 'Зелёно-синий'], '5002': ['#20214F', 'Ультрамариново-синий'],
    '5003': ['#1D1E33', 'Сапфирово-синий'], '5004': ['#18171C', 'Чёрно-синий'], '5005': ['#1E2460', 'Сигнальный синий'],
    '5007': ['#3E5F8A', 'Бриллиантово-синий'], '5008': ['#26252D', 'Серо-синий'], '5009': ['#025669', 'Лазурно-синий'],
    '5010': ['#0E294B', 'Горечавково-синий'], '5011': ['#231A24', 'Стально-синий'], '5012': ['#3B83BD', 'Голубой'],
    '5013': ['#1E213D', 'Кобальтово-синий'], '5014': ['#606E8C', 'Голубино-синий'], '5015': ['#2271B3', 'Небесно-синий'],
    '5017': ['#063971', 'Транспортный синий'], '5018': ['#3F888F', 'Бирюзово-синий'], '5019': ['#1B5583', 'Синий Капри'],
    '5020': ['#1D334A', 'Океанская синь'], '5021': ['#256D7B', 'Водная синь'], '5022': ['#252850', 'Ночной синий'],
    '5023': ['#49678D', 'Отдалённо-синий'], '5024': ['#5D9B9B', 'Пастельно-синий'], '5025': ['#20697C', 'Перламутрово-горечавковый'],
    '5026': ['#0F3052', 'Перламутрово-ночной синий'],
    '6000': ['#316650', 'Патиново-зелёный'], '6001': ['#287233', 'Изумрудно-зелёный'], '6002': ['#2D572C', 'Лиственно-зелёный'],
    '6003': ['#424632', 'Оливково-зелёный'], '6004': ['#1F3A3D', 'Сине-зелёный'], '6005': ['#2F4538', 'Зелёный мох'],
    '6006': ['#3E3B32', 'Серо-оливковый'], '6007': ['#343B29', 'Бутылочно-зелёный'], '6008': ['#39352A', 'Коричнево-зелёный'],
    '6009': ['#31372B', 'Пихтово-зелёный'], '6010': ['#35682D', 'Травяно-зелёный'], '6011': ['#587246', 'Резедово-зелёный'],
    '6012': ['#343E40', 'Чёрно-зелёный'], '6013': ['#6C7156', 'Тростниково-зелёный'], '6014': ['#47402E', 'Жёлто-оливковый'],
    '6015': ['#3B3C36', 'Чёрно-оливковый'], '6016': ['#1E5945', 'Бирюзово-зелёный'], '6017': ['#4C9141', 'Майский зелёный'],
    '6018': ['#57A639', 'Жёлто-зелёный'], '6019': ['#BDECB6', 'Бело-зелёный'], '6020': ['#2E3A23', 'Хромовый зелёный'],
    '6021': ['#89AC76', 'Бледно-зелёный'], '6022': ['#25221B', 'Коричнево-оливковый'], '6024': ['#308446', 'Транспортный зелёный'],
    '6025': ['#3D642D', 'Папоротниково-зелёный'], '6026': ['#015D52', 'Опалово-зелёный'], '6027': ['#84C3BE', 'Светло-зелёный'],
    '6028': ['#2C5545', 'Сосново-зелёный'], '6029': ['#20603D', 'Мятно-зелёный'], '6032': ['#317F43', 'Сигнальный зелёный'],
    '6033': ['#497E76', 'Мятно-бирюзовый'], '6034': ['#7FB5B5', 'Пастельно-бирюзовый'], '6035': ['#194D25', 'Перламутрово-зелёный'],
    '6036': ['#04574B', 'Перламутрово-опаловый зелёный'], '6037': ['#008B29', 'Чисто-зелёный'], '6038': ['#00B51B', 'Люминесцентный зелёный'],
    '6039': ['#B3C43E', 'Волокнисто-зелёный'],
    '7000': ['#78858B', 'Серая белка'], '7001': ['#8A9597', 'Серебристо-серый'], '7002': ['#7E7B52', 'Оливково-серый'],
    '7003': ['#6C7059', 'Серый мох'], '7004': ['#969992', 'Сигнальный серый'], '7005': ['#646B63', 'Мышино-серый'],
    '7006': ['#6D6552', 'Бежево-серый'], '7008': ['#6A5F31', 'Серое хаки'], '7009': ['#4D5645', 'Зелёно-серый'],
    '7010': ['#4C514A', 'Брезентово-серый'], '7011': ['#434B4D', 'Железно-серый'], '7012': ['#4E5754', 'Базальтово-серый'],
    '7013': ['#464531', 'Коричнево-серый'], '7015': ['#434750', 'Сланцево-серый'], '7016': ['#293133', 'Антрацитово-серый'],
    '7021': ['#23282B', 'Чёрно-серый'], '7022': ['#332F2C', 'Серая умбра'], '7023': ['#686C5E', 'Бетонно-серый'],
    '7024': ['#474A51', 'Графитово-серый'], '7026': ['#2F353B', 'Гранитово-серый'], '7030': ['#8B8C7A', 'Каменно-серый'],
    '7031': ['#474B4E', 'Сине-серый'], '7032': ['#B8B799', 'Галечно-серый'], '7033': ['#7D8471', 'Цементно-серый'],
    '7034': ['#8F8B66', 'Жёлто-серый'], '7035': ['#D7D7D7', 'Светло-серый'], '7036': ['#7F7679', 'Платиново-серый'],
    '7037': ['#7A7B7A', 'Пыльно-серый'], '7038': ['#B5B8B1', 'Агатово-серый'], '7039': ['#6C6960', 'Кварцево-серый'],
    '7040': ['#9DA1AA', 'Серое окно'], '7042': ['#8D948D', 'Транспортный серый А'], '7043': ['#4E5452', 'Транспортный серый В'],
    '7044': ['#CAC4B0', 'Серый шёлк'], '7045': ['#909090', 'Телегрей 1'], '7046': ['#82898F', 'Телегрей 2'],
    '7047': ['#D0D0D0', 'Телегрей 4'], '7048': ['#898176', 'Перламутровый мышино-серый'],
    '8000': ['#826C34', 'Зелёно-коричневый'], '8001': ['#955F20', 'Охра коричневая'], '8002': ['#6C3B2A', 'Сигнальный коричневый'],
    '8003': ['#734222', 'Глиняно-коричневый'], '8004': ['#8E402A', 'Медно-коричневый'], '8007': ['#59351F', 'Олень-коричневый'],
    '8008': ['#6F4F28', 'Оливково-коричневый'], '8011': ['#5B3A29', 'Орехово-коричневый'], '8012': ['#592321', 'Красно-коричневый'],
    '8014': ['#382C1E', 'Сепия коричневый'], '8015': ['#633A34', 'Каштаново-коричневый'], '8016': ['#4C2F27', 'Махагон коричневый'],
    '8017': ['#45322E', 'Шоколадно-коричневый'], '8019': ['#403A3A', 'Серо-коричневый'], '8022': ['#212121', 'Чёрно-коричневый'],
    '8023': ['#A65E2E', 'Оранжево-коричневый'], '8024': ['#79553D', 'Бежево-коричневый'], '8025': ['#755C48', 'Бледно-коричневый'],
    '8028': ['#4E3B31', 'Терракотово-коричневый'], '8029': ['#773C28', 'Перламутрово-медный'],
    '9001': ['#FDF4E3', 'Кремово-белый'], '9002': ['#E7EBDA', 'Серо-белый'], '9003': ['#F4F4F4', 'Сигнальный белый'],
    '9004': ['#282828', 'Сигнальный чёрный'], '9005': ['#141416', 'Глубокий чёрный'], '9006': ['#A5A5A5', 'Бело-алюминиевый'],
    '9007': ['#8F8F8F', 'Серо-алюминиевый'], '9010': ['#FFFFFF', 'Чисто-белый'], '9011': ['#1C1C1C', 'Графитово-чёрный'],
    '9012': ['#F8F2E1', 'Белый для чистых помещений'], '9016': ['#F6F6F6', 'Транспортный белый'], '9017': ['#1E1E1E', 'Транспортный чёрный'],
    '9018': ['#D7D7D7', 'Папирусно-белый'], '9022': ['#858583', 'Перламутрово-светло-серый'], '9023': ['#787B7A', 'Перламутрово-тёмно-серый']
  },

  categories: [
    { id: 'vannaya', title: 'Для ванной и ниш', img: 'assets/img/v3_0.webp', wide: true, route: '#/catalog/vannaya', desc: 'Полки В3 под плитку, накладные полки серии В, встроенные ниши и держатели из нержавеющей стали AISI 304' },
    { id: 'stoliki', title: 'Журнальные столики', img: 'assets/img/stolik2_ral3020.webp', wide: false, studioFit: true, route: '#/catalog/stoliki', desc: 'Цельногнутые, модульные и круглые столики из листовой стали' },
    { id: 'polki', title: 'Настенные полки', img: 'assets/img/polka1_0.webp', wide: false, studioFit: true, route: '#/catalog/polki', desc: 'Архитектурные настенные полки для гостиной, кухни и кабинета' },
    { id: 'stelazhi', title: 'Стеллажи и консоли', img: 'assets/img/stellazh2_0.webp', wide: false, studioFit: true, route: '#/catalog/stelazhi', desc: 'Высокие напольные стеллажи и графичные консоли из стали' },
    { id: 'obuvnici', title: 'Обувницы', img: 'assets/img/obuv3_0.webp', wide: false, studioFit: true, route: '#/catalog/obuvnici', desc: 'Узкие настенные обувницы из листовой стали (подборка Т—Ж)' },
    { id: 'reili', title: 'Рейлы и вешалки', img: 'assets/img/creil1_0.webp', wide: false, studioFit: true, route: '#/catalog/reili', desc: 'Потолочные рейлы и дизайнерские напольные вешалки' },
    { id: 'zerkala', title: 'Зеркала и стеновые панели', img: 'assets/img/zerkalo_0.webp', wide: false, studioFit: true, route: '#/catalog/zerkala', desc: 'Зеркала в стальной раме и стеновые панели из нержавеющей стали' }
  ],

  products: [
    {
      id: 'v3',
      sku: 'SG-BN-V3',
      category: 'vannaya',
      shortTitle: 'Полка В3 под плитку',
      seoTitle: 'Полка в нишу под плитку SGIB В3 (AISI 304, скрытый монтаж)',
      price: 8000,
      cardPriceNote: 'Пластина от 8\u00A0000\u00A0₽ · Г-профиль от 9\u00A0000\u00A0₽',
      dims: 'Инд. до 400 × 200 мм (2–3 мм)',
      dimsLabel: 'Ш × Г',
      material: 'Нержавеющая сталь AISI 304 (прямой контакт с водой)',
      leadTime: '14 раб. дн. (или срочно за 7 раб. дн. +30%)',
      deliveryNote: 'СДЭК по РФ, Яндекс Доставка по СПб, самовывоз д. Пески',
      badge: 'Хит продаж',
      badgeType: 'red',
      hasColorSwitch: true,
      hasMountingHardware: true,
      supportsUrgent: true,
      hasCalculatorLink: true,
      defaultColor: 'ral9005',
      finishes: [
        { id: 'powder', label: 'Порошковый муар · Г-профиль', price: 9000, days: '14 раб. дн.', usesRal: true, urgentAllowed: true, note: 'Хит · скрытый монтаж под плитку (до 400×200 мм). Вариант «Пластина» в межплиточный шов — от 8\u00A0000\u00A0₽' },
        { id: 'powder_plate', label: 'Порошковый муар · Пластина (в шов)', price: 8000, days: '14 раб. дн.', usesRal: true, urgentAllowed: true, note: 'Вариант 1 · монтаж в межплиточный шов без задней стенки (глубина до 250 мм)' },
        { id: 'satin', label: 'Ручное сатинирование', price: 14000, days: '17 раб. дн.', usesRal: false, urgentAllowed: false, img: 'assets/img/v3_satin.webp', note: 'Сборка гибом без сварки · монтажные перчатки в комплекте' },
        { id: 'matte', label: 'Матование нержавеющей стали', price: 0, priceOnRequest: true, days: '14 раб. дн.', usesRal: false, urgentAllowed: false, img: 'assets/img/v3_matte.webp', note: 'Равномерная матовая текстура стали · стоимость подтверждается по размерам ниши' },
        { id: 'titanium', label: 'Нитрид титана (золото)', price: 16000, days: '21 раб. день', usesRal: false, urgentAllowed: false, img: 'assets/img/v3_titanium.webp', note: 'Ручное сатинирование + вакуумное напыление под золото' }
      ],
      colorImages: {
        ral9005: 'assets/img/v3_ral9005.webp',
        ral7037: 'assets/img/v3_ral7037.webp',
        ral9003: 'assets/img/v3_ral9003.webp',
        ral3020: 'assets/img/v3_ral3020.webp',
        ral1035: 'assets/img/v3_ral1035.webp',
        ral1036: 'assets/img/v3_ral1036.webp',
        gold: 'assets/img/v3_gold.webp'
      },
      gallery: [
        { src: 'assets/img/v3_ral9005.webp', caption: 'Студия · Чёрный муар RAL 9005', isPrimaryStudio: true },
        { src: 'assets/img/v3_0.webp', caption: 'В душевой нише · «парящий» зазор 3 мм' },
        { src: 'assets/img/v3_1.webp', caption: 'Реализованная душевая колонна из 5 полок В3' },
        { src: 'assets/img/v3_4.webp', caption: 'Живое фото из цеха · Ручное сатинирование AISI 304 (без сварки)' },
        { src: 'assets/img/v3_7.webp', caption: 'Живое фото из цеха · Сатинирование + нитрид титана (золото)' },
        { src: 'assets/img/schema_v3_g_satin.webp', caption: 'Чертёж Г-образного конструктива (гиб)', contain: true }
      ],
      video: { src: 'assets/video/v3_satin_demo.mp4', poster: 'assets/img/v3_4.webp', caption: 'Живое видео из цеха: 6 полок В3 в ручном сатинировании AISI 304' },
      included: ['Саморезы для монтажа в комплекте', 'Монтажные перчатки в комплекте (для сатинирования)', 'Изготовление в размер ниши с точностью до 1 мм'],
      specs: [
        ['Марка стали', 'Нержавеющая сталь AISI 304 (2–3 мм), прямой контакт с водой'],
        ['Конструктивы', 'Пластина · Г-образный · П-образный · Совмещённый (3 стенки)'],
        ['Зазор по бокам (Г-образный)', 'По 3 мм с каждой стороны для «парящего» эффекта'],
        ['Стены из ГКЛ', 'Требуются закладные в зоне крепления'],
        ['Комплектация', 'Саморезы в комплекте (+ монтажные перчатки для сатинирования)']
      ],
      summary: 'Флагманская полка скрытого монтажа под керамогранит. Изготавливается точно под ширину и глубину вашей ниши — плитку не приходится подрезать под типовой шаг.'
    },
    {
      id: 'stolik-2',
      sku: 'SG-TB-02',
      category: 'stoliki',
      shortTitle: 'Журнальный столик 2',
      seoTitle: 'Модульный журнальный столик из стали SGIB 2 (2 или 3 секции)',
      price: 37500,
      dims: '450 × 400 × 400 мм (26 кг)',
      dimsLabel: 'В × Ш × Г',
      material: 'Цельногнутая листовая сталь, порошковый муар RAL K7',
      leadTime: '14–17 раб. дн.',
      deliveryNote: 'ПЭК в обрешётке по РФ, Яндекс Доставка по СПб, самовывоз д. Пески',
      badge: 'Популярная модель',
      badgeType: 'dark',
      hasColorSwitch: true,
      hasMountingHardware: false,
      defaultColor: 'ral3020',
      sizeOptions: [
        { id: '2sec', label: '2 секции (450 × 400 × 400 мм)', shortLabel: '2 секции', dims: '450 × 400 × 400 мм (26 кг)', price: 37500 },
        {
          id: '3sec',
          label: '3 секции (450 × 600 × 400 мм)',
          shortLabel: '3 секции',
          dims: '450 × 600 × 400 мм',
          price: 56000,
          colorImages: {
            ral9005: 'assets/img/stolik2_3sec_ral9005.webp',
            ral7037: 'assets/img/stolik2_3sec_ral7037.webp',
            ral9003: 'assets/img/stolik2_3sec_ral9003.webp',
            ral3020: 'assets/img/stolik2_3sec_ral3020.webp',
            ral1035: 'assets/img/stolik2_3sec_ral1035.webp',
            ral1036: 'assets/img/stolik2_3sec_ral1036.webp',
            gold: 'assets/img/stolik2_3sec_gold.webp'
          }
        }
      ],
      colorImages: {
        ral9005: 'assets/img/stolik2_ral9005.webp',
        ral7037: 'assets/img/stolik2_ral7037.webp',
        ral9003: 'assets/img/stolik2_ral9003.webp',
        ral3020: 'assets/img/stolik2_ral3020.webp',
        ral1035: 'assets/img/stolik2_ral1035.webp',
        ral1036: 'assets/img/stolik2_ral1036.webp',
        gold: 'assets/img/stolik2_gold.webp'
      },
      gallery: [
        { src: 'assets/img/stolik2_ral3020.webp', caption: 'Студия · Красный муар RAL 3020', isPrimaryStudio: true },
        { src: 'assets/img/stolik2_gal_1.webp', caption: 'В интерьере гостиной (белый муар)' },
        { src: 'assets/img/stolik2_gal_3.webp', caption: 'Сочетание с сатинированными стеновыми панелями SGIB' },
        { src: 'assets/img/stolik2_gal_4.webp', caption: 'В минималистичной зоне отдыха' }
      ],
      model3d: 'https://3ddd.ru/3dmodels/show/sgib_zhurnalnyi_stol_2_2_sektsii',
      specs: [
        ['Габариты (В × Ш × Г)', '450 × 400 × 400 мм (2 секции) · Допуск гибки ±40 мм'],
        ['Вес', '26 кг (2 секции)'],
        ['Материал', 'Цельногнутая листовая сталь, порошковый муар RAL K7'],
        ['3D-модель', 'Доступна на 3ddd.ru (2, 4 и 6 секций)']
      ],
      summary: 'Скульптурный журнальный столик из цельных согнутых модулей листовой стали. Изготавливается в 7 стандартных оттенках или в любом цвете каталога RAL K7.'
    },
    {
      id: 'v2',
      sku: 'SG-BN-V2',
      category: 'vannaya',
      shortTitle: 'Полка В2 (накладная)',
      seoTitle: 'Полка для ванной с бортиком SGIB В2, 50×300×100 мм',
      price: 6500,
      dims: '50 × 300 × 100 мм (0,6 кг)',
      dimsLabel: 'В × Ш × Г',
      material: 'Углеродистая сталь (сухая зона) или нержавеющая сталь AISI 304 (влажная зона)',
      leadTime: '14–17 раб. дн. (или срочно за 7 раб. дн. +30%)',
      deliveryNote: 'СДЭК по РФ, Яндекс Доставка по СПб, самовывоз д. Пески',
      badge: 'Скрытый / открытый крепёж',
      badgeType: 'dark',
      hasColorSwitch: true,
      hasMountingHardware: true,
      supportsUrgent: true,
      defaultColor: 'ral9005',
      finishes: [
        { id: 'carbon_open', label: 'Углеродистая сталь · порошок (открытый крепёж)', price: 6500, days: '14 раб. дн.', usesRal: true, urgentAllowed: true, note: 'Для сухих зон · порошковое окрашивание в любой RAL K7' },
        { id: 'carbon_hidden', label: 'Углеродистая сталь · скрытый крепёж (сварка)', price: 0, priceOnRequest: true, days: '14 раб. дн.', usesRal: true, urgentAllowed: false, note: 'Новый сварной короб поверх плитки · высота бортика-стопера настраивается, глубина ≤200 мм (консольный вынос)' },
        { id: 'inox_powder', label: 'Нержавеющая сталь AISI 304 · порошковый муар', price: 9900, days: '14 раб. дн.', usesRal: true, urgentAllowed: true, note: 'Для влажной и душевой зоны · открытый или скрытый крепёж' },
        { id: 'satin', label: 'Нержавеющая сталь AISI 304 · ручное сатинирование', price: 12000, days: '17 раб. дн.', usesRal: false, urgentAllowed: false, img: 'assets/img/v2_satin.webp', note: 'Сборка гибом без сварки (открытый крепёж) · монтажные перчатки в комплекте' },
        { id: 'matte', label: 'Нержавеющая сталь AISI 304 · матование', price: 0, priceOnRequest: true, days: '14 раб. дн.', usesRal: false, urgentAllowed: false, img: 'assets/img/v2_matte.webp', note: 'Равномерная матовая текстура · стоимость подтверждается менеджером' }
      ],
      colorImages: {
        ral9005: 'assets/img/v2_0.webp',
        ral7037: 'assets/img/v2_ral7037.webp',
        ral9003: 'assets/img/v2_ral9003.webp',
        ral3020: 'assets/img/v2_ral3020.webp',
        ral1035: 'assets/img/v2_ral1035.webp',
        ral1036: 'assets/img/v2_ral1036.webp',
        gold: 'assets/img/v2_gold.webp'
      },
      gallery: [
        { src: 'assets/img/v2_0.webp', caption: 'Студия · Полка В2 в чёрном муаре RAL 9005', isPrimaryStudio: true },
        { src: 'assets/img/schema_v2_hidden.webp', caption: 'Аксонометрия узла скрытого крепежа поверх керамогранита', contain: true },
        { src: 'assets/img/v2_satin_macro.webp', caption: 'Живое фото из цеха · Ручное сатинирование AISI 304 (макро)' },
        { src: 'assets/img/v2_1.webp', caption: 'В интерьере ванной комнаты' },
        { src: 'assets/img/v2_interior_2.webp', caption: 'Парная установка в душевой зоне' }
      ],
      video: { src: 'assets/video/v2_hidden_demo.mp4', poster: 'assets/img/v2_0.webp', caption: 'Живое видео из цеха: узел скрытого крепления Полки В2 поверх плитки' },
      specs: [
        ['Габариты (В × Ш × Г)', '50 × 300 × 100 мм (возможен индивидуальный размер, глубина до 200 мм)'],
        ['Материал', 'Углеродистая сталь (сухая зона) или нержавеющая сталь AISI 304 (влажная зона)'],
        ['Монтаж поверх плитки', 'Открытый крепёж или сварной короб со скрытыми прорезями (в порошковом окрашивании)'],
        ['Стены из ГКЛ', 'Рекомендуются закладные в зоне крепления'],
        ['Комплектация', 'Саморезы в комплекте']
      ],
      summary: 'Универсальная полка с передним бортиком для установки поверх уже уложенного керамогранита. В порошковом окрашивании доступна со скрытым крепежом.'
    },
    {
      id: 'v1',
      sku: 'SG-BN-V1',
      category: 'vannaya',
      shortTitle: 'Полка В1',
      seoTitle: 'Полка для ванной со скрытым крепежом SGIB В1 (AISI 304), 90×500–1200×100 мм',
      price: 12500,
      dims: '90 × 500–1200 × 100 мм',
      dimsLabel: 'В × Ш × Г',
      material: 'Нержавеющая сталь AISI 304',
      leadTime: '14 раб. дн. (или срочно за 7 раб. дн. +30%)',
      deliveryNote: 'СДЭК по РФ, Яндекс Доставка по СПб',
      hasColorSwitch: true,
      hasMountingHardware: true,
      supportsUrgent: true,
      defaultColor: 'ral9005',
      sizeOptions: [
        { id: '500', label: 'Длина 500 мм', dims: '90 × 500 × 100 мм', price: 12500 },
        { id: '600', label: 'Длина 600 мм', dims: '90 × 600 × 100 мм', price: 14000 },
        { id: '900', label: 'Длина 900 мм', dims: '90 × 900 × 100 мм', price: 18500 },
        { id: '1200', label: 'Длина 1200 мм', dims: '90 × 1200 × 100 мм', price: 21500 }
      ],
      extraOptions: [
        { id: 'shape', label: 'Форма торцов', values: [{ id: 'rect', label: 'Прямоугольная' }, { id: 'oval', label: 'Овальная' }] },
        { id: 'hooks', label: 'Расположение крючков', values: [{ id: 'none', label: 'Без крючков' }, { id: 'left', label: 'Слева' }, { id: 'right', label: 'Справа' }] }
      ],
      colorImages: {
        ral9005: 'assets/img/v1_0.webp',
        ral7037: 'assets/img/v1_ral7037.webp',
        ral9003: 'assets/img/v1_ral9003.webp',
        ral3020: 'assets/img/v1_ral3020.webp',
        ral1035: 'assets/img/v1_ral1035.webp',
        ral1036: 'assets/img/v1_ral1036.webp',
        gold: 'assets/img/v1_gold.webp'
      },
      gallery: [
        { src: 'assets/img/v1_0.webp', caption: 'Студия · Полка В1 (чёрный муар RAL 9005)', isPrimaryStudio: true },
        { src: 'assets/img/v1_1.webp', caption: 'В интерьере ванной комнаты' },
        { src: 'assets/img/v1_2.webp', caption: 'Деталь геометрии и крючков' }
      ],
      specs: [
        ['Габариты (В × Ш × Г)', '90 × 500 / 600 / 900 / 1200 × 100 мм'],
        ['Форма и крючки', 'Прямоугольная или овальная форма · крючки слева, справа или без'],
        ['Монтаж', 'Скрытое настенное крепление · для ГКЛ требуются закладные'],
        ['Вес', 'от 4 кг (для длины 500 мм)']
      ],
      summary: 'Длинная минималистичная полка под зеркало или в душевую зону со скрытым креплением, выбором формы торцов и расположения крючков.'
    },
    {
      id: 'nisha',
      sku: 'SG-BN-N1',
      category: 'vannaya',
      shortTitle: 'Встроенная ниша',
      seoTitle: 'Встроенная ниша под плитку из нержавеющей стали AISI 304 SGIB, 600×300×150 мм',
      price: 27500,
      dims: '600 × 300 × 150 мм',
      dimsLabel: 'В × Ш × Г',
      material: 'Нержавеющая сталь AISI 304',
      leadTime: '14–17 раб. дн.',
      deliveryNote: 'СДЭК / ПЭК по РФ, Яндекс Доставка по СПб',
      badge: 'Новинка',
      badgeType: 'default',
      hasColorSwitch: true,
      hasMountingHardware: true,
      defaultColor: 'ral9005',
      model3d: 'https://3ddd.ru/3dmodels/show/vstroennaia-nisha-iz-nerzhaveiushchei-stali-sgib',
      colorImages: {
        ral9005: 'assets/img/nisha_0.webp',
        ral7037: 'assets/img/nisha_ral7037.webp',
        ral9003: 'assets/img/nisha_ral9003.webp',
        ral3020: 'assets/img/nisha_ral3020.webp',
        ral1035: 'assets/img/nisha_ral1035.webp',
        ral1036: 'assets/img/nisha_ral1036.webp',
        gold: 'assets/img/nisha_gold.webp'
      },
      gallery: [
        { src: 'assets/img/nisha_0.webp', caption: 'Студия · Встроенная ниша AISI 304 (RAL 9005)', isPrimaryStudio: true },
        { src: 'assets/img/nisha_interior_1.webp', caption: 'В интерьере ванной комнаты с мраморным керамогранитом' },
        { src: 'assets/img/nisha_interior_2.webp', caption: 'Деталь встраивания в душевой зоне' },
        { src: 'assets/img/nisha_1.webp', caption: 'Пример индивидуального окрашивания по RAL K7 (синий)' }
      ],
      specs: [
        ['Габариты (В × Ш × Г)', '600 × 300 × 150 мм (заказные размеры рассчитываются индивидуально)'],
        ['Материал', 'Нержавеющая сталь AISI 304, порошковый муар RAL K7'],
        ['Монтаж в ГКЛ', 'Требуются закладные в каркасе перегородки'],
        ['3D-модель', 'Готовая модель на 3ddd.ru']
      ],
      summary: 'Готовый встраиваемый короб из нержавеющей стали для душевой ниши — избавляет от сложного запила керамогранита под 45°.'
    },
    {
      id: 'v4',
      sku: 'SG-BN-V4',
      category: 'vannaya',
      shortTitle: 'Полка В4',
      seoTitle: 'Настенная полка для ванной SGIB В4, 100×500×100 мм',
      price: 7500,
      dims: '100 × 500 × 100 мм (0,8 кг)',
      dimsLabel: 'В × Ш × Г',
      material: 'Нержавеющая сталь',
      leadTime: '14 раб. дн.',
      deliveryNote: 'СДЭК по РФ, Яндекс Доставка по СПб',
      badge: 'В наличии · 2–6 дн.',
      badgeType: 'stock',
      inStock: true,
      inStockNote: 'Есть готовые позиции на складе (отгрузка за 2–6 раб. дн., под заказ — 14 раб. дн.)',
      hasColorSwitch: true,
      hasMountingHardware: true,
      defaultColor: 'ral9005',
      colorImages: {
        ral9005: 'assets/img/v4_0.webp',
        ral7037: 'assets/img/v4_ral7037.webp',
        ral9003: 'assets/img/v4_ral9003.webp',
        ral3020: 'assets/img/v4_ral3020.webp',
        ral1035: 'assets/img/v4_ral1035.webp',
        ral1036: 'assets/img/v4_ral1036.webp',
        gold: 'assets/img/v4_gold.webp'
      },
      gallery: [
        { src: 'assets/img/v4_0.webp', caption: 'Студия · Полка В4 (чёрный муар RAL 9005)', isPrimaryStudio: true },
        { src: 'assets/img/v4_1.webp', caption: 'В интерьере ванной комнаты' },
        { src: 'assets/img/v4_interior_2.webp', caption: 'В душевой нише' }
      ],
      specs: [
        ['Габариты (В × Ш × Г)', '100 × 500 × 100 мм · Вес 0,8 кг'],
        ['Материал', 'Нержавеющая сталь, порошковый муар RAL K7'],
        ['Монтаж в ГКЛ', 'Рекомендуются закладные в зоне крепления']
      ],
      summary: 'Лаконичная настенная полка открытого монтажа из нержавеющей стали. Красится в один цвет RAL с Полкой В3.'
    },
    {
      id: 'holder-1',
      sku: 'SG-BN-H1',
      category: 'vannaya',
      shortTitle: 'Держатель бумаги #1',
      seoTitle: 'Держатель туалетной бумаги с полкой SGIB №1, 130×170×140 мм',
      price: 6500,
      dims: '130 × 170 × 140 мм',
      dimsLabel: 'В × Ш × Г',
      material: 'Нержавеющая сталь',
      leadTime: '14 раб. дн.',
      deliveryNote: 'СДЭК по РФ, Яндекс Доставка по СПб',
      hasColorSwitch: true,
      hasMountingHardware: true,
      defaultColor: 'ral9005',
      extraOptions: [
        { id: 'side', label: 'Расположение', values: [{ id: 'left', label: 'Левосторонний' }, { id: 'right', label: 'Правосторонний', mirrorImg: true }] }
      ],
      colorImages: {
        ral9005: 'assets/img/holder1_0.webp',
        ral7037: 'assets/img/holder1_ral7037.webp',
        ral9003: 'assets/img/holder1_ral9003.webp',
        ral3020: 'assets/img/holder1_ral3020.webp',
        ral1035: 'assets/img/holder1_ral1035.webp',
        ral1036: 'assets/img/holder1_ral1036.webp',
        gold: 'assets/img/holder1_gold.webp'
      },
      gallery: [
        { src: 'assets/img/holder1_0.webp', caption: 'Студия · Держатель бумаги #1 (RAL 9005)', isPrimaryStudio: true }
      ],
      specs: [
        ['Габариты (В × Ш × Г)', '130 × 170 × 140 мм'],
        ['Расположение', 'Левосторонний или правосторонний'],
        ['Монтаж в ГКЛ', 'Рекомендуются закладные в зоне крепления']
      ],
      summary: 'Прямоугольный держатель с верхней полочкой для телефона. Красится в одну партию RAL с Полкой В3.'
    },
    {
      id: 'holder-2',
      sku: 'SG-BN-H2',
      category: 'vannaya',
      shortTitle: 'Держатель бумаги #2',
      seoTitle: 'Держатель туалетной бумаги с широкой полкой SGIB №2, 95×200×150 мм',
      price: 6500,
      dims: '95 × 200 × 150 мм',
      dimsLabel: 'В × Ш × Г',
      material: 'Нержавеющая сталь',
      leadTime: '14 раб. дн.',
      deliveryNote: 'СДЭК по РФ, Яндекс Доставка по СПб',
      hasColorSwitch: true,
      hasMountingHardware: true,
      defaultColor: 'ral9005',
      extraOptions: [
        { id: 'side', label: 'Расположение', values: [{ id: 'left', label: 'Левосторонний' }, { id: 'right', label: 'Правосторонний', mirrorImg: true }] }
      ],
      colorImages: {
        ral9005: 'assets/img/holder2_0.webp',
        ral7037: 'assets/img/holder2_ral7037.webp',
        ral9003: 'assets/img/holder2_ral9003.webp',
        ral3020: 'assets/img/holder2_ral3020.webp',
        ral1035: 'assets/img/holder2_ral1035.webp',
        ral1036: 'assets/img/holder2_ral1036.webp',
        gold: 'assets/img/holder2_gold.webp'
      },
      gallery: [
        { src: 'assets/img/holder2_0.webp', caption: 'Студия · Держатель бумаги #2 (RAL 9005)', isPrimaryStudio: true }
      ],
      specs: [
        ['Габариты (В × Ш × Г)', '95 × 200 × 150 мм'],
        ['Расположение', 'Левосторонний или правосторонний'],
        ['Монтаж в ГКЛ', 'Рекомендуются закладные в зоне крепления']
      ],
      summary: 'Низкопрофильная модель держателя с расширенной верхней полкой шириной 200 мм.'
    },
    {
      id: 'stellazh-2',
      sku: 'SG-ST-02',
      category: 'stelazhi',
      shortTitle: 'Стеллаж 2',
      seoTitle: 'Напольный металлический стеллаж из стали SGIB 2, 1969×810×300 мм',
      price: 85000,
      dims: '1969 × 810 × 300 мм',
      dimsLabel: 'В × Ш × Г',
      material: 'Листовая сталь и профиль, порошковый муар RAL K7',
      leadTime: '17–21 раб. день',
      deliveryNote: 'ПЭК в жёсткой обрешётке по РФ, Яндекс Грузовой по СПб',
      badge: 'Популярная модель',
      badgeType: 'dark',
      inStock: false,
      inStockNote: 'Есть заготовка на складе под покраску в ваш RAL (17–21 раб. день, уточняйте у менеджера)',
      hasColorSwitch: true,
      hasMountingHardware: false,
      defaultColor: 'ral9005',
      colorImages: {
        ral9005: 'assets/img/stellazh2_0.webp',
        ral7037: 'assets/img/stellazh2_ral7037.webp',
        ral9003: 'assets/img/stellazh2_ral9003.webp',
        ral3020: 'assets/img/stellazh2_ral3020.webp',
        ral1035: 'assets/img/stellazh2_ral1035.webp',
        ral1036: 'assets/img/stellazh2_ral1036.webp',
        gold: 'assets/img/stellazh2_gold.webp'
      },
      gallery: [
        { src: 'assets/img/stellazh2_0.webp', caption: 'Студия · Стеллаж 2 (чёрный муар RAL 9005)', isPrimaryStudio: true },
        { src: 'assets/img/stellazh2_1.webp', caption: 'Стеллаж 2 в интерьере гостиной' }
      ],
      specs: [
        ['Габариты (В × Ш × Г)', '1969 × 810 × 300 мм'],
        ['Срок изготовления', '17–21 раб. день (точные сроки подтверждаются при оформлении)'],
        ['Доставка', 'Крупногабарит — бережная жёсткая обрешётка ПЭК']
      ],
      summary: 'Один из главных интерьерных бестселлеров SGIB. Графичный тонкий силуэт и высокая жёсткость сварной конструкции.'
    },
    {
      id: 'konsol',
      sku: 'SG-CN-01',
      category: 'stelazhi',
      shortTitle: 'Консоль',
      seoTitle: 'Металлическая консоль в прихожую и гостиную SGIB, 900×1100×300 мм',
      price: 55400,
      dims: '900 × 1100 × 300 мм',
      dimsLabel: 'В × Ш × Г',
      material: 'Листовая сталь, порошковый муар RAL K7',
      leadTime: '14–17 раб. дн.',
      deliveryNote: 'ПЭК в обрешётке по РФ, Яндекс Доставка по СПб',
      badge: 'В наличии · 2–6 дн.',
      badgeType: 'stock',
      inStock: true,
      inStockNote: 'Есть готовые позиции на складе — отгрузка за 2–6 раб. дн. (под заказ 14–17 раб. дн.)',
      hasColorSwitch: true,
      hasMountingHardware: false,
      defaultColor: 'ral9005',
      colorImages: {
        ral9005: 'assets/img/konsol_0.webp',
        ral7037: 'assets/img/konsol_ral7037.webp',
        ral9003: 'assets/img/konsol_ral9003.webp',
        ral3020: 'assets/img/konsol_ral3020.webp',
        ral1035: 'assets/img/konsol_ral1035.webp',
        ral1036: 'assets/img/konsol_ral1036.webp',
        gold: 'assets/img/konsol_gold.webp'
      },
      gallery: [
        { src: 'assets/img/konsol_0.webp', caption: 'Студия · Консоль SGIB (чёрный муар RAL 9005)', isPrimaryStudio: true },
        { src: 'assets/img/konsol_1.webp', caption: 'В минималистичной прихожей' }
      ],
      specs: [
        ['Габариты (В × Ш × Г)', '900 × 1100 × 300 мм'],
        ['Материал', 'Листовая сталь, порошковый муар RAL K7'],
        ['Доставка', 'ПЭК в жёсткой обрешётке по РФ, Яндекс Доставка по СПб']
      ],
      summary: 'Графичная напольная консоль с архитектурными вырезами для прихожей, гостиной или шоурума.'
    },
    {
      id: 'polka-1',
      sku: 'SG-SH-01',
      category: 'polki',
      shortTitle: 'Полка 1',
      seoTitle: 'Настенная металлическая полка SGIB 1, 90×500×150 мм',
      price: 8000,
      dims: '90 × 500 × 150 мм (2 кг)',
      dimsLabel: 'В × Ш × Г',
      material: 'Углеродистая сталь или нержавеющая сталь AISI 304',
      leadTime: '14–17 раб. дн.',
      deliveryNote: 'СДЭК по РФ, Яндекс Доставка по СПб',
      hasColorSwitch: true,
      hasMountingHardware: true,
      defaultColor: 'ral9005',
      finishes: [
        { id: 'carbon_powder', label: 'Углеродистая сталь · порошковый муар', price: 8000, days: '14 раб. дн.', usesRal: true },
        { id: 'inox_powder', label: 'Нержавеющая сталь · порошковый муар', price: 10000, days: '14 раб. дн.', usesRal: true, note: 'Подходит для влажных помещений · любой цвет RAL K7' },
        { id: 'inox_satin', label: 'Нержавеющая сталь · ручное сатинирование', price: 0, priceOnRequest: true, days: '17 раб. дн.', usesRal: false, img: 'assets/img/polka1_satin.webp', note: 'Направленная ручная шлифовка · стоимость подтверждается менеджером' },
        { id: 'inox_matte', label: 'Нержавеющая сталь · матование', price: 0, priceOnRequest: true, days: '14 раб. дн.', usesRal: false, img: 'assets/img/polka1_matte.webp', note: 'Мелкозернистая матовая текстура · стоимость подтверждается менеджером' }
      ],
      colorImages: {
        ral9005: 'assets/img/polka1_0.webp',
        ral7037: 'assets/img/polka1_ral7037.webp',
        ral9003: 'assets/img/polka1_ral9003.webp',
        ral3020: 'assets/img/polka1_ral3020.webp',
        ral1035: 'assets/img/polka1_ral1035.webp',
        ral1036: 'assets/img/polka1_ral1036.webp',
        gold: 'assets/img/polka1_gold.webp'
      },
      gallery: [
        { src: 'assets/img/polka1_0.webp', caption: 'Студия · Настенная полка 1 (RAL 9005)', isPrimaryStudio: true },
        { src: 'assets/img/polka1_1.webp', caption: 'Композиция полок в интерьере' }
      ],
      specs: [
        ['Габариты (В × Ш × Г)', '90 × 500 × 150 мм · Вес 2 кг (цена указана за 1 полку)'],
        ['Исполнения', 'Порошковый муар RAL K7 · Ручное сатинирование · Матование'],
        ['Монтаж в ГКЛ', 'Рекомендуются закладные в зоне крепления']
      ],
      summary: 'Базовая универсальная полка из гнутого листа для кухни, гостиной, спальни или ванной.'
    },
    {
      id: 'polka-7',
      sku: 'SG-SH-07',
      category: 'polki',
      shortTitle: 'Полка 7 (AV Interiors)',
      seoTitle: 'Дизайнерская настенная полка из стали SGIB 7 (AV Interiors), 475×250×150 мм',
      price: 13700,
      dims: '475 × 250 × 150 мм (4 кг)',
      dimsLabel: 'В × Ш × Г',
      material: 'Углеродистая сталь или нержавеющая сталь (+5\u00A0000\u00A0₽)',
      leadTime: '14 раб. дн.',
      deliveryNote: 'СДЭК по РФ, Яндекс Доставка по СПб',
      badge: 'Коллаборация AV Interiors',
      badgeType: 'default',
      hasColorSwitch: true,
      hasMountingHardware: true,
      defaultColor: 'ral9005',
      finishes: [
        { id: 'carbon', label: 'Углеродистая сталь · порошковый муар', price: 13700, days: '14 раб. дн.', usesRal: true },
        { id: 'inox', label: 'Нержавеющая сталь · порошковый муар', price: 18700, days: '14 раб. дн.', usesRal: true, note: 'Влагостойкое исполнение (+5\u00A0000\u00A0₽)' }
      ],
      colorImages: {
        ral9005: 'assets/img/polka7_0.webp',
        ral7037: 'assets/img/polka7_ral7037.webp',
        ral9003: 'assets/img/polka7_ral9003.webp',
        ral3020: 'assets/img/polka7_ral3020.webp',
        ral1035: 'assets/img/polka7_ral1035.webp',
        ral1036: 'assets/img/polka7_ral1036.webp',
        gold: 'assets/img/polka7_gold.webp'
      },
      gallery: [
        { src: 'assets/img/polka7_0.webp', caption: 'Полка 7 × AV Interiors в интерьере (RAL 9005)', isPrimaryStudio: true },
        { src: 'assets/img/polka7_1.webp', caption: 'Деталь геометрии и покрытия' }
      ],
      specs: [
        ['Габариты (В × Ш × Г)', '475 × 250 × 150 мм · Вес 4 кг (цена за 1 полку)'],
        ['Коллаборация', 'Совместная серия с архитектурной студией AV INTERIORS'],
        ['Монтаж в ГКЛ', 'Рекомендуются закладные в зоне крепления']
      ],
      summary: 'Архитектурная настенная полка из совместной коллекции с бюро AV INTERIORS. Доступна в любом цвете каталога RAL K7.'
    },
    {
      id: 'stolik-1',
      sku: 'SG-TB-01',
      category: 'stoliki',
      shortTitle: 'Журнальный столик 1',
      seoTitle: 'Дизайнерский журнальный столик из стали SGIB 1, 400×984×410 мм',
      price: 51500,
      dims: '400 × 984 × 410 мм (30 кг)',
      dimsLabel: 'В × Ш × Г',
      material: 'Листовая сталь, порошковый муар RAL K7',
      leadTime: '17 раб. дн.',
      deliveryNote: 'ПЭК в обрешётке по РФ, Яндекс Доставка по СПб',
      hasColorSwitch: true,
      hasMountingHardware: false,
      defaultColor: 'ral9005',
      model3d: 'https://3ddd.ru/3dmodels/show/sgib_zhurnalnyi_stol_1',
      colorImages: {
        ral9005: 'assets/img/stolik1_0.webp',
        ral7037: 'assets/img/stolik1_ral7037.webp',
        ral9003: 'assets/img/stolik1_ral9003.webp',
        ral3020: 'assets/img/stolik1_ral3020.webp',
        ral1035: 'assets/img/stolik1_ral1035.webp',
        ral1036: 'assets/img/stolik1_ral1036.webp',
        gold: 'assets/img/stolik1_gold.webp'
      },
      gallery: [
        { src: 'assets/img/stolik1_0.webp', caption: 'Студия · Журнальный столик 1 (RAL 9005)', isPrimaryStudio: true },
        { src: 'assets/img/stolik1_1.webp', caption: 'В интерьере гостиной' },
        { src: 'assets/img/stolik1_interior_red.webp', caption: 'В красном муаре RAL 3020 в интерьере' }
      ],
      specs: [
        ['Габариты (В × Ш × Г)', '400 × 984 × 410 мм · Допуск гибки ±40 мм · Вес 30 кг'],
        ['Материал', 'Цельногнутая листовая сталь, порошковый муар RAL K7'],
        ['3D-модель', 'Доступна на 3ddd.ru']
      ],
      summary: 'Цельногнутый низкий журнальный стол с выразительным радиусным изгибом металла.'
    },
    {
      id: 'stolik-5',
      sku: 'SG-TB-05',
      category: 'stoliki',
      shortTitle: 'Журнальный столик 5',
      seoTitle: 'Круглый металлический столик SGIB 5, 430×Ø400 / Ø600 мм',
      price: 27000,
      dims: '430 × Ø400 / Ø600 мм (11 / 15 кг)',
      dimsLabel: 'В × Ø',
      material: 'Углеродистая сталь или нержавеющая сталь',
      leadTime: '14–17 раб. дн.',
      deliveryNote: 'ПЭК в обрешётке по РФ, Яндекс Доставка по СПб',
      hasColorSwitch: true,
      hasMountingHardware: false,
      defaultColor: 'ral9005',
      model3d: 'https://3ddd.ru/3dmodels/show/sgib_zhurnalnyi_stol_5_1',
      sizeOptions: [
        { id: 'd400', label: 'Диаметр Ø400 мм', dims: '430 × Ø400 мм (11 кг)', price: 27000 },
        { id: 'd600', label: 'Диаметр Ø600 мм', dims: '430 × Ø600 мм (15 кг)', price: 32900 }
      ],
      finishes: [
        { id: 'carbon_powder', label: 'Углеродистая сталь · порошковый муар', priceAdd: 0, days: '14 раб. дн.', usesRal: true },
        { id: 'inox_powder', label: 'Нержавеющая сталь · порошковый муар', priceAdd: 15000, days: '17 раб. дн.', usesRal: true, note: 'Для влажных зон и террас · любой цвет RAL K7 (+15\u00A0000\u00A0₽)' },
        { id: 'inox_satin', label: 'Нержавеющая сталь · ручное сатинирование', priceAdd: 0, priceOnRequest: true, days: '17 раб. дн.', usesRal: false, img: 'assets/img/stolik5_satin.webp', note: 'Неокрашенная шлифованная нержавеющая сталь · стоимость по запросу' },
        { id: 'inox_matte', label: 'Нержавеющая сталь · матование', priceAdd: 0, priceOnRequest: true, days: '14 раб. дн.', usesRal: false, img: 'assets/img/stolik5_matte.webp', note: 'Мелкозернистая матовая текстура · стоимость по запросу' }
      ],
      colorImages: {
        ral9005: 'assets/img/stolik5_ral9005.webp',
        ral7037: 'assets/img/stolik5_ral7037.webp',
        ral9003: 'assets/img/stolik5_ral9003.webp',
        ral3020: 'assets/img/stolik5_ral3020.webp',
        ral1035: 'assets/img/stolik5_ral1035.webp',
        ral1036: 'assets/img/stolik5_ral1036.webp',
        gold: 'assets/img/stolik5_gold.webp'
      },
      gallery: [
        { src: 'assets/img/stolik5_ral9005.webp', caption: 'Студия · Столик 5 (чёрный муар RAL 9005)', isPrimaryStudio: true },
        { src: 'assets/img/stolik5_satin.webp', caption: 'Исполнение из нержавеющей стали (сатинирование)', finishId: 'inox_satin' },
        { src: 'assets/img/stolik5_1.webp', caption: 'В интерьере гостиной' },
        { src: 'assets/img/stolik5_0.webp', caption: 'Пример индивидуального окрашивания по RAL K7 (жёлтый)' }
      ],
      specs: [
        ['Габариты (В × Ø)', 'Высота 430 мм · Диаметр 400 или 600 мм · Вес 11 / 15 кг'],
        ['Исполнения', 'Порошковый муар RAL K7 · Нержавеющая сталь (порошок, сатинирование, матование)'],
        ['3D-модель', 'Доступна на 3ddd.ru']
      ],
      summary: 'Круглый придиванный или прикроватный столик в двух диаметрах с выбором материала для сухих и влажных помещений.'
    },
    {
      id: 'obuv-3',
      sku: 'SG-SR-03',
      category: 'obuvnici',
      shortTitle: 'Обувница 3',
      seoTitle: 'Настенная металлическая обувница SGIB 3 (выбор Т—Ж), 350×600×144 мм',
      price: 16500,
      dims: '350 × 600 × 144 мм (7 кг)',
      dimsLabel: 'В × Ш × Г',
      material: 'Листовая сталь, порошковый муар RAL K7',
      leadTime: '14 раб. дн.',
      deliveryNote: 'СДЭК / ПЭК по РФ, Яндекс Доставка по СПб',
      badge: 'Выбор Т—Ж',
      badgeType: 'default',
      hasColorSwitch: true,
      hasMountingHardware: true,
      defaultColor: 'ral9005',
      colorImages: {
        ral9005: 'assets/img/obuv3_0.webp',
        ral7037: 'assets/img/obuv3_ral7037.webp',
        ral9003: 'assets/img/obuv3_ral9003.webp',
        ral3020: 'assets/img/obuv3_ral3020.webp',
        ral1035: 'assets/img/obuv3_ral1035.webp',
        ral1036: 'assets/img/obuv3_ral1036.webp',
        gold: 'assets/img/obuv3_gold.webp'
      },
      gallery: [
        { src: 'assets/img/obuv3_0.webp', caption: 'Студия · Обувница 3 (RAL 9005)', isPrimaryStudio: true },
        { src: 'assets/img/obuv3_1.webp', caption: 'В узкой прихожей' }
      ],
      specs: [
        ['Габариты (В × Ш × Г)', '350 × 600 × 144 мм · Вес 7 кг'],
        ['Публикация', 'Вошла в подборку «10 обувниц для компактного хранения» Т—Ж'],
        ['Монтаж в ГКЛ', 'Рекомендуются закладные в зоне крепления']
      ],
      summary: 'Ультраузкая подвесная обувница глубиной всего 144 мм для компактных прихожих.'
    },
    {
      id: 'creil-1',
      sku: 'SG-RL-C1',
      category: 'reili',
      shortTitle: 'Потолочный рейл 1',
      seoTitle: 'Потолочный металлический рейл SGIB 1, до 900×1300 мм',
      price: 10000,
      dims: 'Инд. до 900 × 1300 мм (труба 20×20 мм)',
      dimsLabel: 'В × Ш',
      material: 'Углеродистая сталь или нержавеющая сталь (труба 20×20 мм)',
      leadTime: '14 раб. дн.',
      deliveryNote: 'СДЭК / ПЭК по РФ, Яндекс Доставка по СПб',
      badge: 'Новинка',
      badgeType: 'default',
      hasColorSwitch: true,
      hasMountingHardware: true,
      defaultColor: 'ral9005',
      finishes: [
        { id: 'steel', label: 'Углеродистая сталь · порошковый муар', price: 10000, days: '14 раб. дн.', usesRal: true },
        { id: 'inox', label: 'Нержавеющая сталь (влажная зона) · порошок', price: 15000, days: '14 раб. дн.', usesRal: true }
      ],
      extraOptions: [
        {
          id: 'hooks',
          label: 'Дополнительные крючки (+1\u00A0500\u00A0₽/шт.)',
          values: [
            { id: '0', label: 'Без крючков', priceAdd: 0 },
            { id: '1', label: '1 крючок (+1\u00A0500\u00A0₽)', priceAdd: 1500 },
            { id: '2', label: '2 крючка (+3\u00A0000\u00A0₽)', priceAdd: 3000 },
            { id: '3', label: '3 крючка (+4\u00A0500\u00A0₽)', priceAdd: 4500 },
            { id: '4', label: '4 крючка (+6\u00A0000\u00A0₽)', priceAdd: 6000 },
            { id: '5', label: '5 крючков (+7\u00A0500\u00A0₽)', priceAdd: 7500 }
          ]
        }
      ],
      colorImages: {
        ral9005: 'assets/img/creil1_0.webp',
        ral7037: 'assets/img/creil1_ral7037.webp',
        ral9003: 'assets/img/creil1_ral9003.webp',
        ral3020: 'assets/img/creil1_ral3020.webp',
        ral1035: 'assets/img/creil1_ral1035.webp',
        ral1036: 'assets/img/creil1_ral1036.webp',
        gold: 'assets/img/creil1_gold.webp'
      },
      gallery: [
        { src: 'assets/img/creil1_0.webp', caption: 'Студия · Потолочный рейл 1 (RAL 9005)', isPrimaryStudio: true },
        { src: 'assets/img/creil1_1.webp', caption: 'В интерьере гардеробной' }
      ],
      specs: [
        ['Габариты (В × Ш)', 'Индивидуально до 900 × 1300 мм · стальная труба 20×20 мм'],
        ['Крючки', 'От 0 до 5 шт. (+1\u00A0500\u00A0₽ за крючок) для любого материала'],
        ['Монтаж', 'Для натяжного потолка или ГКЛ требуется закладная']
      ],
      summary: 'Подвесной потолочный рейл из профильной трубы 20×20 мм для прихожей, гардеробной или полотенец в ванной.'
    },
    {
      id: 'veshalka-1',
      sku: 'SG-RL-H1',
      category: 'reili',
      shortTitle: 'Вешалка 1',
      seoTitle: 'Дизайнерская напольная вешалка из стали SGIB 1, 1800×300×300 мм',
      price: 61600,
      dims: '1800 × 300 × 300 мм (20 кг)',
      dimsLabel: 'В × Ш × Г',
      material: 'Листовая сталь, порошковый муар RAL K7',
      leadTime: '17 раб. дн.',
      deliveryNote: 'ПЭК в обрешётке по РФ, Яндекс Доставка по СПб',
      hasColorSwitch: true,
      hasMountingHardware: false,
      defaultColor: 'ral9005',
      model3d: 'https://3ddd.ru/3dmodels/show/om_sgib_veshalka_1_1',
      colorImages: {
        ral9005: 'assets/img/veshalka1_0.webp',
        ral7037: 'assets/img/veshalka1_ral7037.webp',
        ral9003: 'assets/img/veshalka1_ral9003.webp',
        ral3020: 'assets/img/veshalka1_ral3020.webp',
        ral1035: 'assets/img/veshalka1_ral1035.webp',
        ral1036: 'assets/img/veshalka1_ral1036.webp',
        gold: 'assets/img/veshalka1_gold.webp'
      },
      gallery: [
        { src: 'assets/img/veshalka1_0.webp', caption: 'Студия · Напольная вешалка 1 (RAL 9005)', isPrimaryStudio: true },
        { src: 'assets/img/veshalka1_1.webp', caption: 'В интерьере прихожей' }
      ],
      specs: [
        ['Габариты (В × Ш × Г)', '1800 × 300 × 300 мм · Вес 20 кг'],
        ['Материал', 'Конструкционная листовая сталь, порошковый муар RAL K7'],
        ['3D-модель', 'Доступна на 3ddd.ru']
      ],
      summary: 'Устойчивая напольная арт-вешалка из листовой стали для жилых и общественных пространств.'
    },
    {
      id: 'zerkalo',
      sku: 'SG-MR-01',
      category: 'zerkala',
      shortTitle: 'Зеркало в стальной раме',
      seoTitle: 'Настенное зеркало в металлической раме SGIB, 1500×700 мм',
      price: 27500,
      dims: '1500 × 700 мм',
      dimsLabel: 'В × Ш',
      material: 'Стальная рама + зеркальное полотно',
      leadTime: '14–17 раб. дн.',
      deliveryNote: 'ПЭК (жёсткая обрешётка) по РФ, Яндекс Доставка по СПб',
      hasColorSwitch: true,
      hasMountingHardware: true,
      defaultColor: 'ral9005',
      model3d: 'https://3ddd.ru/3dmodels/show/sgib_zerkalo',
      colorImages: {
        ral9005: 'assets/img/zerkalo_0.webp',
        ral7037: 'assets/img/zerkalo_ral7037.webp',
        ral9003: 'assets/img/zerkalo_ral9003.webp',
        ral3020: 'assets/img/zerkalo_ral3020.webp',
        ral1035: 'assets/img/zerkalo_ral1035.webp',
        ral1036: 'assets/img/zerkalo_ral1036.webp',
        gold: 'assets/img/zerkalo_gold.webp'
      },
      gallery: [
        { src: 'assets/img/zerkalo_0.webp', caption: 'Студия · Зеркало SGIB 1500×700 мм (RAL 9005)', isPrimaryStudio: true },
        { src: 'assets/img/zerkalo_1.webp', caption: 'В интерьере прихожей' }
      ],
      specs: [
        ['Габариты (В × Ш)', '1500 × 700 мм'],
        ['Окрашивание рамы', 'Любой цвет из каталога RAL K7'],
        ['Монтаж в ГКЛ', 'Требуются закладные в зоне навеса'],
        ['3D-модель', 'Доступна на 3ddd.ru']
      ],
      summary: 'Минималистичное ростовое зеркало в тонкой стальной раме с покраской в цвет мебели SGIB.'
    }
  ],

  models3d: [
    { name: 'Встроенная ниша из нержавеющей стали', url: 'https://3ddd.ru/3dmodels/show/vstroennaia-nisha-iz-nerzhaveiushchei-stali-sgib' },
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
