/* Общая логика: тексты, шапка, подвал. */
(function () {
  'use strict';

  var M = window.MACHO;
  var C = M.config;
  var html = document.documentElement;
  var lang = html.getAttribute('data-lang');
  var root = html.getAttribute('data-root') || '';
  var page = html.getAttribute('data-page');
  var NBSP = ' ';
  var FILES = { home: 'index.html', barbers: 'barbers.html', booking: 'booking.html' };

  function number(n) {
    return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, NBSP);
  }

  function price(n) {
    return number(n) + NBSP + '₸';
  }

  var vars = {
    open: C.open,
    close: C.close,
    rating: C.rating,
    ratings: number(C.ratingsCount),
    followers: number(C.instagramFollowers),
    certMin: number(M.certificates.min),
    certMax: price(M.certificates.max)
  };

  /* Подстановка {слов} за один проход: введённый пользователем текст повторно не обрабатывается */
  function fill(str, extra) {
    return str.replace(/\{(\w+)\}/g, function (match, key) {
      if (extra && Object.prototype.hasOwnProperty.call(extra, key)) return extra[key];
      if (Object.prototype.hasOwnProperty.call(vars, key)) return vars[key];
      return match;
    });
  }

  function raw(path, useLang) {
    return path.split('.').reduce(function (o, k) {
      return o == null ? o : o[k];
    }, M.i18n[useLang || lang]);
  }

  function t(path, extra, useLang) {
    var value = raw(path, useLang);
    return typeof value === 'string' ? fill(value, extra) : '';
  }

  /* Значение вида 'строка' или { ru: '' } */
  function pick(value, useLang) {
    if (value == null) return '';
    if (typeof value === 'string') return value;
    return value[useLang || lang] || value.ru || '';
  }

  /* Мини-конструктор элементов */
  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (key) {
      var value = attrs[key];
      if (value === null || value === undefined || value === false) return;
      if (key === 'text') node.textContent = value;
      else node.setAttribute(key, value === true ? '' : value);
    });
    [].concat(children || []).forEach(function (child) {
      if (child === null || child === undefined || child === false) return;
      node.appendChild(typeof child === 'string' ? document.createTextNode(child) : child);
    });
    return node;
  }

  function external(attrs) {
    attrs.target = '_blank';
    attrs.rel = 'noopener';
    return attrs;
  }

  var links = {
    page: function (name) { return FILES[name]; },
    section: function (id) { return (page === 'home' ? '' : FILES.home) + '#' + id; },
    asset: function (path) { return /^(https?:|data:)/.test(path) ? path : root + path; },
    whatsapp: function (message) {
      return 'https://wa.me/' + C.whatsapp + (message ? '?text=' + encodeURIComponent(message) : '');
    },
    phone: 'tel:' + C.phone
  };

  function logo(size) {
    return el('img', { src: links.asset('assets/img/logo.png'), width: size, height: size, alt: 'MACHO Barbershop' });
  }

  function renderHeader() {
    var header = document.getElementById('header');

    var nav = el('nav', { 'class': 'header__nav', id: 'site-nav', 'aria-label': t('common.mainNav') }, [
      el('a', { href: links.section('services'), text: t('nav.services') }),
      el('a', { href: links.page('barbers'), text: t('nav.barbers'), 'aria-current': page === 'barbers' ? 'page' : null }),
      el('a', { href: links.section('reviews'), text: t('nav.reviews') }),
      el('a', { href: links.section('contacts'), text: t('nav.contacts') }),
      el('a', external({ 'class': 'header__insta', href: C.instagram, text: t('common.instagram') }))
    ]);

    var menu = el('button', {
      type: 'button', 'class': 'header__menu', 'aria-expanded': 'false', 'aria-controls': 'site-nav',
      text: t('common.menu')
    });

    function setMenu(open) {
      header.classList.toggle('is-open', open);
      menu.setAttribute('aria-expanded', String(open));
      menu.textContent = t(open ? 'common.close' : 'common.menu');
    }

    menu.addEventListener('click', function () { setMenu(!header.classList.contains('is-open')); });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && header.classList.contains('is-open')) { setMenu(false); menu.focus(); }
    });
    document.addEventListener('click', function (e) {
      if (header.classList.contains('is-open') && !header.contains(e.target)) setMenu(false);
    });

    header.appendChild(el('div', { 'class': 'wrap header__row' }, [
      el('a', { 'class': 'header__logo', href: links.page('home'), 'aria-label': t('common.home') }, logo(52)),
      menu,
      nav,
      el('a', { 'class': 'btn btn--primary header__book', href: links.page('booking'), text: t('common.book') })
    ]));
  }

  function renderFooter() {
    var footer = document.getElementById('footer');

    function row(label, content) {
      return el('div', { 'class': 'footer__row' }, [el('dt', { text: label }), el('dd', {}, content)]);
    }

    footer.appendChild(el('div', { 'class': 'wrap footer__grid' }, [
      el('a', { 'class': 'footer__logo', href: links.page('home'), 'aria-label': t('common.home') }, logo(104)),
      el('dl', { 'class': 'footer__list' }, [
        row(t('common.address'), t('common.addressValue')),
        row(t('common.hours'), t('common.hoursValue')),
        row(t('common.phone'), el('a', { href: links.phone, text: C.phoneDisplay })),
        row(t('common.whatsapp'), el('a', external({ href: links.whatsapp(), text: C.whatsappDisplay }))),
        row(t('common.instagram'), el('a', external({ href: C.instagram, text: C.instagramHandle })))
      ]),
      el('p', { 'class': 'footer__store', text: t('common.storeLine') })
    ]));
  }

  M.app = {
    lang: lang, page: page, t: t, raw: raw, fill: fill, pick: pick, el: el,
    external: external, links: links, number: number, price: price,
    reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches
  };

  Array.prototype.forEach.call(document.querySelectorAll('[data-t]'), function (node) {
    node.textContent = t(node.getAttribute('data-t'));
  });
  Array.prototype.forEach.call(document.querySelectorAll('[data-t-label]'), function (node) {
    node.setAttribute('aria-label', t(node.getAttribute('data-t-label')));
  });

  renderHeader();
  renderFooter();
}());
