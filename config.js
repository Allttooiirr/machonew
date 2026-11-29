/*
 * ОБЩИЕ НАСТРОЙКИ: контакты, ссылки, цифры, график, параметры записи.
 * Меняйте только значения справа от двоеточия. Сохраняйте файл в кодировке UTF-8.
 */
window.MACHO = window.MACHO || {};

MACHO.config = {
  /* WhatsApp для записи: только цифры, с кодом страны, без «+» */
  whatsapp: '77767944333',
  whatsappDisplay: '+7 776 794 43 33',

  /* Телефон для звонков */
  phone: '+77767944333',
  phoneDisplay: '+7 776 794 43 33',

  instagram: 'https://www.instagram.com/barbershop.macho?knvt=MXYzMjFxd3g1OHoxeA==',
  instagramHandle: '@barbershop.macho',
  instagramFollowers: 6700,

  /* Карточка в 2GIS */
  gis: 'https://go.2gis.com/yaCD8',

  /* Ссылка на карточку в Google Maps. Пока пусто: кнопка открывает поиск по адресу */
  googleMaps: '',

  /* Что ищет карта на главной. Можно заменить на координаты, например '50.0000, 57.0000' */
  mapQuery: '11 микрорайон 144а, Актобе, Казахстан',

  /* Цифры из 2GIS */
  rating: '4.8',
  ratingsCount: 896,

  /* График (ежедневно) */
  open: '10:00',
  close: '20:00',

  booking: {
    firstStart: '10:00',   /* первое время начала */
    lastStart: '19:00',    /* последнее время начала */
    stepMinutes: 60,       /* шаг между кнопками времени, в минутах */
    daysAhead: 14,         /* сколько ближайших дней показывать */
    messageLang: 'ru',     /* язык сообщения в WhatsApp: 'ru' — всегда русский, 'ui' — язык интерфейса */
    utcOffset: 5,          /* часовой пояс Актобе: UTC+5 */
    commentMax: 300        /* максимальная длина комментария */
  }
};
