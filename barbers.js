/* Страница «Барберы»: строится из content/masters.js */
(function () {
  'use strict';

  var M = window.MACHO;
  var A = M.app;
  var t = A.t;
  var el = A.el;
  var list = document.getElementById('masters');

  function placeholder() {
    return el('img', { 'class': 'frame__mark', src: A.links.asset('assets/img/mark.svg'), alt: '', width: 953, height: 822 });
  }

  M.masters.forEach(function (master) {
    var name = A.pick(master.name);
    var description = A.pick(master.description);
    var frame = el('div', { 'class': 'frame' });

    if (master.photo) {
      var photo = el('img', { 'class': 'frame__photo', src: A.links.asset(master.photo), alt: t('barbers.photoAlt', { name: name }), loading: 'lazy' });
      /* Если файл не найден, возвращается знак «M» */
      photo.addEventListener('error', function () { frame.replaceChild(placeholder(), photo); });
      frame.appendChild(photo);
    } else {
      frame.appendChild(placeholder());
    }

    var works = master.portfolio || [];
    var portfolio = works.length ? el('div', { 'class': 'master__works' }, [
      el('h3', { text: t('barbers.portfolio') }),
      el('ul', {}, works.map(function (src, i) {
        return el('li', {}, el('a', { href: A.links.asset(src), target: '_blank', rel: 'noopener' },
          el('img', { src: A.links.asset(src), alt: t('barbers.workAlt', { name: name, n: i + 1 }), loading: 'lazy' })));
      }))
    ]) : null;

    list.appendChild(el('li', { 'class': 'master' }, [
      frame,
      el('h2', { 'class': 'master__name', text: name }),
      description ? el('p', { 'class': 'master__text', text: description }) : null,
      el('a', {
        'class': 'btn btn--primary master__book',
        href: A.links.page('booking') + '?master=' + encodeURIComponent(master.id),
        'aria-label': t('barbers.bookWith', { name: name }),
        text: t('common.book')
      }),
      portfolio
    ]));
  });
}());
