/* Главная: плакат, прайс, преимущества, отзывы, контакты, карта, счётчики. */
(function () {
  'use strict';

  var M = window.MACHO;
  var C = M.config;
  var A = M.app;
  var t = A.t;
  var el = A.el;
  var byId = function (id) { return document.getElementById(id); };

  /* ---------- Название на всю ширину ---------- */
  function fitWord() {
    var box = byId('word');
    var inner = box.firstElementChild;
    var ctx = document.createElement('canvas').getContext('2d');
    var lastWidth = 0;

    function fit(force) {
      var width = box.clientWidth;
      if (!width || (!force && width === lastWidth)) return;
      lastWidth = width;

      box.style.fontSize = '100px';
      var natural = inner.getBoundingClientRect().width;
      if (!natural) return;
      var size = Math.floor((100 * width / natural) * 100) / 100;
      box.style.fontSize = size + 'px';

      /* Убираем пустоту над и под буквами с учётом метрик загруженного шрифта */
      var style = getComputedStyle(inner);
      ctx.font = style.fontWeight + ' ' + size + 'px ' + style.fontFamily;
      var m = ctx.measureText('MACHO');
      if (m.fontBoundingBoxAscent === undefined) return;
      var line = size * 1.3;
      var baseline = (line - m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2 + m.fontBoundingBoxAscent;
      var air = size * 0.025;
      box.style.marginTop = -(baseline - m.actualBoundingBoxAscent - air) + 'px';
      box.style.marginBottom = -(line - baseline - m.actualBoundingBoxDescent - air) + 'px';
    }

    fit(true);
    if (document.fonts) {
      document.fonts.ready.then(function () { fit(true); });
      if (document.fonts.addEventListener) {
        document.fonts.addEventListener('loadingdone', function () { fit(true); });
      }
    }
    window.addEventListener('resize', function () { fit(false); });
  }

  /* ---------- Прайс ---------- */
  function renderPrices() {
    var list = byId('price-categories');

    M.prices.forEach(function (category, index) {
      var min = Math.min.apply(null, category.items.map(function (i) { return i.price; }));
      var panelId = 'cat-' + category.id;

      var button = el('button', { type: 'button', 'class': 'cat__button', 'aria-expanded': 'false', 'aria-controls': panelId }, [
        el('span', { 'class': 'cat__num', text: (index < 9 ? '0' : '') + (index + 1) }),
        el('span', { 'class': 'cat__name', text: t('categories.' + category.id) }),
        el('span', { 'class': 'cat__from', text: t('services.from', { price: A.price(min) }) }),
        el('span', { 'class': 'cat__sign', 'aria-hidden': 'true' })
      ]);

      var panel = el('div', { 'class': 'cat__panel', id: panelId },
        el('div', { 'class': 'cat__clip' },
          el('ul', { 'class': 'price-list' }, category.items.map(function (item) {
            return el('li', {}, [
              el('span', { 'class': 'price-list__name', text: t('serviceNames.' + item.id) }),
              el('span', { 'class': 'leader', 'aria-hidden': 'true' }),
              el('span', { 'class': 'price-list__price', text: A.price(item.price) })
            ]);
          }))
        )
      );

      var wrapper = el('div', { 'class': 'cat' }, [el('h3', {}, button), panel]);
      button.addEventListener('click', function () {
        var open = wrapper.classList.toggle('is-open');
        button.setAttribute('aria-expanded', String(open));
      });
      list.appendChild(wrapper);
    });

    var extras = byId('extras-list');
    M.extras.forEach(function (id) {
      extras.appendChild(el('li', { text: t('extras.' + id) }));
    });
    byId('extras-note').href = A.links.whatsapp();
  }

  /* ---------- Преимущества ---------- */
  function renderAdvantages() {
    var list = byId('advantages-list');
    ['daily', 'place', 'wifi', 'pay', 'rating'].forEach(function (key) {
      list.appendChild(el('div', { 'class': 'rows__row' }, [
        el('dt', { text: t('advantages.' + key) }),
        el('dd', { text: t('advantages.' + key + 'Text') })
      ]));
    });
  }

  /* ---------- Отзывы ---------- */
  function stars(count) {
    var ns = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 116 20');
    svg.setAttribute('class', 'stars');
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', t('reviews.stars', { n: count }));
    for (var i = 0; i < 5; i++) {
      var star = document.createElementNS(ns, 'path');
      star.setAttribute('d', 'M10 0l2.45 6.9H20l-6 4.5 2.2 7.3L10 14.3l-6.2 4.4L6 11.4 0 6.9h7.55z');
      star.setAttribute('transform', 'translate(' + i * 24 + ' 0)');
      if (i >= count) star.setAttribute('class', 'is-empty');
      svg.appendChild(star);
    }
    return svg;
  }

  function renderReviews() {
    var list = byId('reviews-list');
    M.reviews.forEach(function (review) {
      list.appendChild(el('li', { 'class': 'review' }, [
        el('p', { 'class': 'review__author', text: review.author, translate: 'no' }),
        stars(review.stars),
        el('blockquote', { 'class': 'review__text', lang: review.lang, text: review.text }),
        el('p', { 'class': 'review__source', text: t('reviews.source') })
      ]));
    });
  }

  /* ---------- Instagram и контакты ---------- */
  function renderContacts() {
    byId('insta-handle').textContent = C.instagramHandle;
    byId('insta-handle').href = C.instagram;
    byId('insta-button').href = C.instagram;

    var phone = byId('contact-phone');
    phone.textContent = C.phoneDisplay;
    phone.href = A.links.phone;

    var wa = byId('contact-whatsapp');
    wa.textContent = C.whatsappDisplay;
    wa.href = A.links.whatsapp();
    byId('contact-whatsapp-button').href = A.links.whatsapp();

    byId('link-2gis').href = C.gis;
    byId('link-google').href = C.googleMaps ||
      'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(C.mapQuery);
  }

  /* ---------- Карта: подгружается при подходе к блоку ---------- */
  function lazyMap() {
    var box = byId('map');
    var loaded = false;

    function load() {
      if (loaded) return;
      loaded = true;
      box.appendChild(el('iframe', {
        src: 'https://maps.google.com/maps?q=' + encodeURIComponent(C.mapQuery) +
             '&z=16&hl=' + 'ru' + '&output=embed',
        title: t('contacts.mapTitle'),
        referrerpolicy: 'no-referrer-when-downgrade',
        allowfullscreen: true
      }));
    }

    if (!('IntersectionObserver' in window)) { load(); return; }
    var observer = new IntersectionObserver(function (entries) {
      if (entries.some(function (e) { return e.isIntersecting; })) { observer.disconnect(); load(); }
    }, { rootMargin: '500px 0px' });
    observer.observe(box);
  }

  /* ---------- Счётчики: рейтинг и количество оценок ---------- */
  function counters() {
    var nodes = Array.prototype.slice.call(document.querySelectorAll('[data-count]'));

    nodes.forEach(function (node) {
      var key = node.getAttribute('data-count');
      var target = key === 'rating' ? parseFloat(C.rating) : C.ratingsCount;
      var decimals = key === 'rating' ? 1 : 0;
      var suffix = node.getAttribute('data-suffix') || '';
      var format = function (v) {
        return (decimals ? v.toFixed(decimals) : A.number(Math.round(v))) + suffix;
      };
      var final = format(target);

      var visible = el('span', { 'aria-hidden': 'true', text: final });
      node.textContent = '';
      node.appendChild(visible);
      node.appendChild(el('span', { 'class': 'sr-only', text: final }));

      if (A.reducedMotion || !('IntersectionObserver' in window)) return;

      node.style.minWidth = final.length + 'ch';
      visible.textContent = format(0);

      var observer = new IntersectionObserver(function (entries) {
        if (!entries.some(function (e) { return e.isIntersecting; })) return;
        observer.disconnect();
        var start = null;
        requestAnimationFrame(function step(now) {
          if (start === null) start = now;
          var progress = Math.min((now - start) / 1300, 1);
          var eased = 1 - Math.pow(1 - progress, 3);
          visible.textContent = progress < 1 ? format(target * eased) : final;
          if (progress < 1) requestAnimationFrame(step);
        });
      }, { threshold: 0.6 });
      observer.observe(node);
    });
  }

  /* Переход по ссылке вида index.html#reviews: прокручиваем после отрисовки */
  function restoreAnchor() {
    var id = location.hash.slice(1);
    var target = id && byId(id);
    if (!target) return;
    var touched = false;
    ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach(function (name) {
      window.addEventListener(name, function () { touched = true; }, { once: true, passive: true });
    });
    var go = function () { if (!touched) target.scrollIntoView(); };
    go();
    window.addEventListener('load', go);
    if (document.fonts) document.fonts.ready.then(go);
  }

  fitWord();
  renderPrices();
  renderAdvantages();
  renderReviews();
  renderContacts();
  lazyMap();
  counters();
  restoreAnchor();
}());
