/*
 * МАСТЕРА.
 * id          — латиницей, не меняйте после запуска (используется в ссылке записи).
 * name        — имя мастера: name: { ru: 'Имя' } или просто name: 'Имя'
 * photo       — путь к фото, например 'assets/img/masters/master-1.jpg'. Пусто = рамка со знаком «M».
 * description — короткое описание. Пусто = под именем только кнопка.
 * portfolio   — список фото работ, например ['assets/img/works/1.jpg']. Пусто = блок не показывается.
 */
window.MACHO = window.MACHO || {};

MACHO.masters = [
  {
    id: 'master-1',
    name: { ru: 'Мастер 1' },
    photo: '',
    description: { ru: '' },
    portfolio: []
  },
  {
    id: 'master-2',
    name: { ru: 'Мастер 2' },
    photo: '',
    description: { ru: '' },
    portfolio: []
  },
  {
    id: 'master-3',
    name: { ru: 'Мастер 3' },
    photo: '',
    description: { ru: '' },
    portfolio: []
  }
];
