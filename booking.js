/*
 * Пошаговая запись. Сайт не проверяет занятость и ничего не подтверждает:
 * он только составляет сообщение и открывает чат WhatsApp.
 */
(function () {
  'use strict';

  var M = window.MACHO;
  var C = M.config;
  var B = C.booking;
  var A = M.app;
  var t = A.t;
  var el = A.el;

  var TOTAL = 5;
  var SUMMARY = TOTAL + 1;
  var STORE = 'macho-booking';
  var ANY = 'any';
  var FIELDS = [null, 'service', 'master', 'date', 'time', 'comment'];
  var ERRORS = [null, 'errService', 'errMaster', 'errDate', 'errTime'];

  var box = document.getElementById('booking');
  var state = { step: 1, service: '', master: '', date: '', time: '', comment: '', reviewed: false };

  /* ---------- Данные ---------- */
  var services = {};
  M.prices.forEach(function (category) {
    category.items.forEach(function (item) { services[item.id] = item; });
  });

  function masterById(id) {
    return M.masters.filter(function (m) { return m.id === id; })[0];
  }

  function masterName(id, lang) {
    if (id === ANY) return t('booking.anyMaster', null, lang);
    var master = masterById(id);
    return master ? A.pick(master.name, lang) : '';
  }

  /* ---------- Дата и время (по часовому поясу Актобе) ---------- */
  function pad(n) { return (n < 10 ? '0' : '') + n; }

  function toMinutes(value) {
    var parts = value.split(':');
    return Number(parts[0]) * 60 + Number(parts[1]);
  }

  function localNow() {
    return new Date(Date.now() + B.utcOffset * 3600000); /* читаем только через getUTC* */
  }

  function allSlots() {
    var slots = [];
    var step = Math.max(5, B.stepMinutes);
    var last = Math.min(toMinutes(B.lastStart), toMinutes(C.close) - 1);
    for (var m = Math.max(toMinutes(B.firstStart), toMinutes(C.open)); m <= last; m += step) {
      slots.push(pad(Math.floor(m / 60)) + ':' + pad(m % 60));
    }
    return slots;
  }

  function slotsFor(iso) {
    var now = localNow();
    if (iso !== now.toISOString().slice(0, 10)) return allSlots();
    var minutes = now.getUTCHours() * 60 + now.getUTCMinutes();
    return allSlots().filter(function (s) { return toMinutes(s) > minutes; });
  }

  function dates() {
    var now = localNow();
    var list = [];
    for (var i = 0; list.length < B.daysAhead && i <= B.daysAhead; i++) {
      var day = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + i));
      var iso = day.toISOString().slice(0, 10);
      if (slotsFor(iso).length) list.push({ iso: iso, offset: i });
    }
    return list;
  }

  function formatDate(iso, lang) {
    var parts = iso.split('-');
    return t('booking.dateFormat', {
      day: Number(parts[2]),
      month: A.raw('booking.months', lang)[Number(parts[1]) - 1]
    }, lang);
  }

  /* ---------- Сообщение ---------- */
  function messageLang() {
    return B.messageLang === 'ui' ? A.lang : 'ru';
  }

  function message() {
    var lang = messageLang();
    var text = t('booking.message', {
      service: t('serviceNames.' + state.service, null, lang),
      master: masterName(state.master, lang),
      date: formatDate(state.date, lang),
      time: state.time
    }, lang);
    var comment = state.comment.trim();
    if (comment) text += t('booking.messageComment', { comment: comment }, lang);
    return text;
  }

  /* ---------- Состояние ---------- */
  function save() {
    try { sessionStorage.setItem(STORE, JSON.stringify(state)); } catch (e) { /* без сохранения */ }
  }

  function restore() {
    try {
      var saved = JSON.parse(sessionStorage.getItem(STORE));
      if (saved) {
        Object.keys(state).forEach(function (key) {
          if (typeof saved[key] === typeof state[key]) state[key] = saved[key];
        });
      }
    } catch (e) { /* начинаем заново */ }
  }

  /* Сбрасываем то, что больше недоступно, и не пускаем дальше первого пустого шага */
  function validate() {
    if (!services.hasOwnProperty(state.service)) state.service = '';
    if (state.master !== ANY && !masterById(state.master)) state.master = '';
    if (!dates().some(function (d) { return d.iso === state.date; })) state.date = '';
    if (state.time && (state.date ? slotsFor(state.date) : allSlots()).indexOf(state.time) < 0) state.time = '';
    state.comment = state.comment.slice(0, B.commentMax);
    state.step = Math.min(Math.max(Math.round(state.step) || 1, 1), SUMMARY);
    for (var i = 1; i < Math.min(state.step, TOTAL); i++) {
      if (!state[FIELDS[i]]) { state.step = i; break; }
    }
    if (state.step < SUMMARY && !(state.service && state.master && state.date && state.time)) state.reviewed = false;
  }

  function go(step) {
    state.step = step;
    validate();
    save();
    render(true);
  }

  /* ---------- Отрисовка ---------- */
  function option(field, value, content, className) {
    var input = el('input', {
      type: 'radio', name: field, value: value, 'class': 'option__input',
      checked: state[field] === value
    });
    input.addEventListener('change', function () {
      state[field] = value;
      if (field === 'date' && state.time && slotsFor(value).indexOf(state.time) < 0) state.time = '';
      save();
      var error = box.querySelector('.step__error');
      if (error) error.textContent = '';
    });
    return el('label', { 'class': 'option ' + (className || '') }, [input, el('span', { 'class': 'option__body' }, content)]);
  }

  var builders = {
    1: function () {
      var groups = M.prices.map(function (category) {
        return el('div', { 'class': 'group' }, [
          el('h3', { 'class': 'group__title', text: t('categories.' + category.id) }),
          el('div', { 'class': 'options options--rows' }, category.items.map(function (item) {
            return option('service', item.id, [
              el('span', { 'class': 'option__name', text: t('serviceNames.' + item.id) }),
              el('span', { 'class': 'leader', 'aria-hidden': 'true' }),
              el('span', { 'class': 'option__price', text: A.price(item.price) })
            ]);
          }))
        ]);
      });
      if (state.master) {
        groups.unshift(el('p', { 'class': 'step__hint', text: t('booking.chosenMaster', { name: masterName(state.master) }) }));
      }
      return groups;
    },
    2: function () {
      var ids = [ANY].concat(M.masters.map(function (m) { return m.id; }));
      return el('div', { 'class': 'options options--rows' }, ids.map(function (id) {
        return option('master', id, el('span', { 'class': 'option__name', text: masterName(id) }));
      }));
    },
    3: function () {
      var weekdays = A.raw('booking.weekdays');
      return el('div', { 'class': 'options options--dates' }, dates().map(function (d) {
        var day = new Date(d.iso + 'T00:00:00Z');
        var label = d.offset === 0 ? t('booking.today') : d.offset === 1 ? t('booking.tomorrow') : weekdays[day.getUTCDay()];
        return option('date', d.iso, [
          el('span', { 'class': 'date__week', text: label }),
          el('span', { 'class': 'date__day', text: String(day.getUTCDate()) }),
          el('span', { 'class': 'date__month', text: A.raw('booking.months')[day.getUTCMonth()] })
        ]);
      }));
    },
    4: function () {
      return el('div', { 'class': 'options options--times' }, slotsFor(state.date).map(function (slot) {
        return option('time', slot, el('span', { text: slot }));
      }));
    },
    5: function () {
      var area = el('textarea', {
        id: 'comment', 'class': 'comment', rows: 4, maxlength: B.commentMax,
        'aria-labelledby': 'step-title', 'aria-describedby': 'comment-hint'
      });
      area.value = state.comment;
      var counter = el('p', { 'class': 'comment__count', 'aria-hidden': 'true' });
      var update = function () { counter.textContent = area.value.length + ' / ' + B.commentMax; };
      area.addEventListener('input', function () { state.comment = area.value; update(); save(); });
      update();
      return [el('p', { 'class': 'step__hint', id: 'comment-hint', text: t('booking.q5hint') }), area, counter];
    }
  };

  function stepView() {
    var n = state.step;
    var error = el('p', { 'class': 'step__error', role: 'alert' });
    var title = el('h2', { 'class': 'step__title', id: 'step-title', tabindex: '-1', text: t('booking.q' + n) });
    var content = el('div', n < 5 ? { role: 'radiogroup', 'aria-labelledby': 'step-title' } : {}, builders[n]());

    var back = n > 1 ? el('button', { type: 'button', 'class': 'btn btn--line', text: t('booking.back') }) : null;
    var next = el('button', { type: 'submit', 'class': 'btn btn--primary', text: t('booking.next') });
    if (back) back.addEventListener('click', function () { go(n - 1); });

    var form = el('form', { 'class': 'step', novalidate: true }, [
      el('p', { 'class': 'step__count', text: t('booking.step', { n: n, total: TOTAL }) }),
      el('div', { 'class': 'progress', 'aria-hidden': 'true' },
        Array.apply(null, Array(TOTAL)).map(function (_, i) { return el('span', { 'class': i < n ? 'is-done' : null }); })),
      title,
      content,
      el('div', { 'class': 'step__bar' }, [
        error,
        el('p', { 'class': 'step__note', text: t('booking.note') }),
        el('div', { 'class': 'step__buttons' }, [back, next])
      ])
    ]);

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (n < TOTAL && !state[FIELDS[n]]) { error.textContent = t('booking.' + ERRORS[n]); return; }
      /* После правки из итогового бланка возвращаемся сразу к нему */
      var complete = state.service && state.master && state.date && state.time;
      if (n === TOTAL) state.reviewed = true;
      go(state.reviewed && complete ? SUMMARY : n + 1);
    });
    return form;
  }

  function summaryView() {
    var values = [
      null,
      t('serviceNames.' + state.service),
      masterName(state.master),
      formatDate(state.date),
      state.time,
      state.comment.trim() || t('booking.noComment')
    ];
    var labels = [null, 'labelService', 'labelMaster', 'labelDate', 'labelTime', 'labelComment'];

    var rows = [1, 2, 3, 4, 5].map(function (n) {
      var label = t('booking.' + labels[n]);
      var edit = el('button', { type: 'button', 'class': 'textlink', text: t('booking.edit'), 'aria-label': t('booking.editWhat', { what: label }) });
      edit.addEventListener('click', function () { go(n); });
      return el('div', { 'class': 'blank__row' }, [
        el('dt', { text: label }),
        el('dd', { 'class': 'blank__value', text: values[n] }),
        el('dd', { 'class': 'blank__edit' }, edit)
      ]);
    });

    var back = el('button', { type: 'button', 'class': 'btn btn--line', text: t('booking.back') });
    back.addEventListener('click', function () { go(TOTAL); });

    var open = el('a', A.external({ 'class': 'btn btn--primary', href: A.links.whatsapp(message()), text: t('booking.open') }));
    open.addEventListener('click', function (e) {
      /* Пока страница была открыта, выбранное время могло пройти */
      validate();
      if (state.step !== SUMMARY || !state.date || !state.time) {
        e.preventDefault();
        go(!state.date ? 3 : 4);
      }
    });

    var note = messageLang() !== A.lang ? t('booking.messageLangNote') : '';

    return el('div', { 'class': 'step' }, [
      el('h2', { 'class': 'step__title', id: 'step-title', tabindex: '-1', text: t('booking.summaryTitle') }),
      el('dl', { 'class': 'blank' }, rows),
      el('h3', { 'class': 'preview__title', text: t('booking.preview') }),
      el('p', { 'class': 'preview', lang: 'ru', text: message() }),
      note ? el('p', { 'class': 'step__hint', text: note }) : null,
      el('div', { 'class': 'step__bar step__bar--static' }, [
        el('p', { 'class': 'step__note', text: t('booking.note') }),
        el('div', { 'class': 'step__buttons' }, [back, open])
      ])
    ]);
  }

  function render(moved) {
    if (state.step === SUMMARY && !(state.service && state.master && state.date && state.time)) {
      state.step = !state.service ? 1 : !state.master ? 2 : !state.date ? 3 : 4;
    }
    box.textContent = '';
    box.appendChild(state.step === SUMMARY ? summaryView() : stepView());
    if (moved) {
      box.firstChild.classList.add('is-entering');
      var top = box.getBoundingClientRect().top;
      var header = document.getElementById('header').offsetHeight;
      if (top < header) window.scrollBy(0, top - header - 16);
      document.getElementById('step-title').focus({ preventScroll: true });
    }
  }

  restore();

  /* Переход со страницы «Барберы»: мастер уже выбран */
  var match = /[?&]master=([^&]*)/.exec(location.search);
  if (match) {
    var chosen = '';
    try { chosen = decodeURIComponent(match[1]); } catch (e) { /* неверный параметр */ }
    if (masterById(chosen)) {
      state.master = chosen;
      state.step = 1;
      state.reviewed = false;
    }
    try { history.replaceState(null, '', location.pathname + location.hash); } catch (e) { /* file:// */ }
  }

  validate();
  save();
  render(false);

  /* Возврат на вкладку: обновляем список дат и времени */
  window.addEventListener('pageshow', function (e) {
    if (e.persisted) { restore(); validate(); render(false); }
  });
}());
