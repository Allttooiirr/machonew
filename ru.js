/*
 * ТЕКСТЫ НА РУССКОМ.
 * Меняйте только текст в кавычках. Слова в фигурных скобках ({rating}, {open} и т. п.)
 * подставляются автоматически из content/config.js — оставляйте их как есть.
 * Заголовки вкладок и описания для поисковиков лежат в самих .html файлах (см. README).
 */
window.MACHO = window.MACHO || {};
MACHO.i18n = MACHO.i18n || {};

MACHO.i18n.ru = {
  common: {
    skip: 'Перейти к содержимому',
    book: 'Записаться',
    menu: 'Меню',
    close: 'Закрыть',
    mainNav: 'Разделы сайта',
    home: 'MACHO Barbershop — на главную',
    phone: 'Телефон',
    whatsapp: 'WhatsApp',
    instagram: 'Instagram',
    address: 'Адрес',
    hours: 'График',
    hoursValue: 'Ежедневно с {open} до {close}',
    addressValue: 'Актобе, 11-й микрорайон, 144а к1 / к2, ЖК «Арай», цокольный этаж',
    storeLine: 'В том же здании работает магазин мужской одежды MACHO.'
  },
  nav: {
    services: 'Услуги',
    barbers: 'Барберы',
    reviews: 'Отзывы',
    contacts: 'Контакты'
  },
  hero: {
    slogan: 'Твой стиль. Твои правила.',
    facts: 'Коротко о барбершопе',
    ratingAfter: 'в 2GIS',
    hours: '{open}–{close}',
    award: 'Лучший барбершоп 2026'
  },
  about: {
    title: 'О барбершопе',
    p1: 'MACHO Barbershop — барбершоп в Актобе. Мужские и детские стрижки, оформление бороды, уход за лицом и покраска.',
    p2: 'Мы находимся в 11-м микрорайоне, в цокольном этаже ЖК «Арай». Работаем ежедневно с {open} до {close}, без выходных.',
    awardSource: '2GIS Awards',
    awardTitle: 'Лучший барбершоп 2026'
  },
  services: {
    title: 'Услуги и цены',
    from: 'от {price}',
    extrasTitle: 'Дополнительно',
    extrasNote: 'Стоимость уточняйте в WhatsApp'
  },
  categories: {
    haircut: 'Стрижка',
    face: 'Уход за лицом',
    color: 'Покраска',
    packages: 'Пакеты'
  },
  serviceNames: {
    'haircut-men': 'Стрижка мужская',
    'haircut-long': 'Стрижка мужская (удлинённая)',
    'styling': 'Укладка волос',
    'haircut-kids': 'Стрижка детская',
    'beard': 'Стрижка бороды',
    'edging': 'Окантовка / под машинку',
    'scrub': 'Скраб лица',
    'black-mask': 'Чёрная маска',
    'clay-mask': 'Маска из глины',
    'depilation': 'Депиляция носа и ушей',
    'hair-color': 'Покраска волос',
    'beard-tint': 'Тонировка бороды',
    'pack-beard': 'Стрижка + борода',
    'pack-face': 'Стрижка + чистка лица',
    'pack-beard-face': 'Стрижка + борода + чистка лица',
    'pack-full': 'Full пакет'
  },
  extras: {
    razor: 'Бритьё опасной бритвой',
    perm: 'Мужская химическая завивка',
    cosmetics: 'Продажа мужской уходовой косметики',
    certificates: 'Подарочные сертификаты: от {certMin} до {certMax}',
    boxes: 'Праздничные боксы',
    training: 'Обучение на барбера'
  },
  advantages: {
    title: 'Преимущества',
    daily: 'Без выходных',
    dailyText: 'Ежедневно с {open} до {close}',
    place: 'Расположение',
    placeText: 'ЖК «Арай», 11-й микрорайон',
    wifi: 'Wi-Fi',
    wifiText: 'Бесплатный',
    pay: 'Оплата',
    payText: 'Банковской картой, наличными или по QR-\u2060коду',
    rating: 'Рейтинг 2GIS',
    ratingText: '{rating} — более {ratings} оценок'
  },
  reviews: {
    title: 'Отзывы',
    ratingLabel: 'Рейтинг в 2GIS',
    countLabel: 'оценок',
    stars: 'Оценка {n} из 5',
    source: 'Отзыв в 2GIS'
  },
  instagram: {
    title: 'Instagram',
    followers: '{followers}+ подписчиков',
    button: 'Перейти в Instagram'
  },
  contacts: {
    title: 'Контакты',
    landmarks: 'Ориентиры',
    landmarksValue: 'ТД Dalida, позади здания World Class',
    writeWhatsapp: 'Написать в WhatsApp',
    open2gis: 'Открыть в 2GIS',
    openGoogle: 'Открыть в Google Maps',
    mapTitle: 'Карта: MACHO Barbershop, 11-й микрорайон, 144а',
    mapWaiting: 'Карта'
  },
  barbers: {
    title: 'Барберы',
    portfolio: 'Работы',
    bookWith: 'Записаться: {name}',
    photoAlt: 'Фото: {name}',
    workAlt: '{name}, работа {n}'
  },
  booking: {
    title: 'Запись',
    step: 'Шаг {n} из {total}',
    back: 'Назад',
    next: 'Далее',
    note: 'Время согласуем в чате',
    q1: 'Выберите услугу',
    q2: 'Выберите мастера',
    q3: 'Выберите дату',
    q4: 'Желаемое время',
    q5: 'Комментарий',
    q5hint: 'По желанию. Например, пожелания к стрижке.',
    anyMaster: 'Любой свободный мастер',
    chosenMaster: 'Выбранный мастер: {name}',
    today: 'Сегодня',
    tomorrow: 'Завтра',
    errService: 'Выберите услугу, чтобы продолжить',
    errMaster: 'Выберите мастера, чтобы продолжить',
    errDate: 'Выберите дату, чтобы продолжить',
    errTime: 'Выберите время, чтобы продолжить',
    summaryTitle: 'Проверьте сообщение',
    labelService: 'Услуга',
    labelMaster: 'Мастер',
    labelDate: 'Дата',
    labelTime: 'Время',
    labelComment: 'Комментарий',
    noComment: 'Без комментария',
    edit: 'Изменить',
    editWhat: 'Изменить: {what}',
    preview: 'Так сообщение придёт в WhatsApp',
    messageLangNote: '',
    open: 'Открыть WhatsApp',
    /* Шаблон сообщения в WhatsApp */
    message: 'Здравствуйте! Хочу записаться в MACHO Barbershop. Услуга: {service}. Мастер: {master}. Дата: {date}. Время: {time}.',
    messageComment: ' Комментарий: {comment}',
    dateFormat: '{day} {month}',
    months: ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'],
    weekdays: ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб']
  }
};
