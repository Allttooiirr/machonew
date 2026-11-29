/*
 * ПРАЙС. Цены в тенге, числом без пробелов.
 * Названия услуг лежат в content/ru.js (разделы categories, services, extras)
 * и связаны с этим файлом по id.
 * Цена «от …» у категории считается автоматически: это самая низкая цена внутри неё.
 */
window.MACHO = window.MACHO || {};

MACHO.prices = [
  {
    id: 'haircut',
    items: [
      { id: 'haircut-men',   price: 4000 },
      { id: 'haircut-long',  price: 5000 },
      { id: 'styling',       price: 1500 },
      { id: 'haircut-kids',  price: 3000 },
      { id: 'beard',         price: 2000 },
      { id: 'edging',        price: 2000 }
    ]
  },
  {
    id: 'face',
    items: [
      { id: 'scrub',         price: 2000 },
      { id: 'black-mask',    price: 1000 },
      { id: 'clay-mask',     price: 1000 },
      { id: 'depilation',    price: 1000 }
    ]
  },
  {
    id: 'color',
    items: [
      { id: 'hair-color',    price: 3000 },
      { id: 'beard-tint',    price: 2000 }
    ]
  },
  {
    id: 'packages',
    items: [
      { id: 'pack-beard',      price: 6000 },
      { id: 'pack-face',       price: 7000 },
      { id: 'pack-beard-face', price: 9000 },
      { id: 'pack-full',       price: 10000 }
    ]
  }
];

/* Блок «Дополнительно»: без цен. Порядок строк = порядок на сайте. */
MACHO.extras = ['razor', 'perm', 'cosmetics', 'certificates', 'boxes', 'training'];

/* Диапазон подарочных сертификатов, ₸ */
MACHO.certificates = { min: 8000, max: 100000 };
