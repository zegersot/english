/* ==== assets/js/app.js ==== */
/* هسته برنامه: مسیریابی، رندر، رویدادها و کنترل‌های سراسری */
(function () {
  'use strict';
  window.EA = window.EA || {};
  EA.DATA = window.EA_DATA;
  EA.views = EA.views || {};
  EA.actions = EA.actions || {};
  EA.state = EA.state || {};
  EA.cleanupFns = [];
  EA.routeChanged = false;

  var SECTIONS = ['home', 'reading', 'writing', 'spelling', 'vocab', 'stories', 'games', 'progress'];
  /* هر بخش یک صفحه HTML جدا دارد */
  var PAGE_FILES = { home: 'index.html', reading: 'reading.html', writing: 'writing.html', spelling: 'spelling.html', vocab: 'vocab.html', stories: 'stories.html', games: 'games.html', progress: 'progress.html' };
  var PAGE = (document.body && document.body.getAttribute('data-page')) || 'home';
  if (SECTIONS.indexOf(PAGE) < 0) PAGE = 'home';
  var SPELL_TITLES = { wrong: 'دفترچه کلمات اشتباه', mastered: 'کلمه‌های یادگرفته‌شده', forgotten: 'کلمه‌های فراموش‌شده', test: 'آزمون دوره‌ای املا', confused: 'کلمه‌های شبیه هم', patterns: 'الگوهای املایی' };
  var WRITING_TITLES = { letters: 'نوشتن حروف', words: 'نوشتن کلمه‌ها', dictation: 'دیکته شنیداری', sentences: 'کارگاه جمله‌سازی', creative: 'نوشتن خلاق' };
  var READING_TITLES = { letters: 'حرف‌ها و صداها', blend: 'ترکیب صداها', cvc: 'کلمه‌های کوتاه', digraphs: 'الگوهای صوتی', tricky: 'کلمه‌های پرکاربرد', phrases: 'عبارت‌ها', sentences: 'جمله‌ها', paragraphs: 'پاراگراف‌ها', stories: 'داستان‌ها' };
  var SECTION_TITLES = { home: 'خانه و برنامه امروز', reading: 'آموزش خواندن', writing: 'آموزش نوشتن', spelling: 'املا و واژگان', stories: 'داستان‌ها', games: 'بازی‌ها', progress: 'پیشرفت من' };

  function safeDecode(s) { try { return decodeURIComponent(s); } catch (e) { return s; } }
  function enc(s) { return encodeURIComponent(String(s)); }
  function parseHash(hash) {
    var raw = String(hash == null ? location.hash : hash).replace(/^#\/?/, '');
    var qIdx = raw.indexOf('?');
    var pathPart = qIdx >= 0 ? raw.slice(0, qIdx) : raw;
    var queryPart = qIdx >= 0 ? raw.slice(qIdx + 1) : '';
    var segments = pathPart.split('/').filter(Boolean).map(safeDecode);
    var query = {};
    if (queryPart) {
      queryPart.split('&').forEach(function (pair) {
        if (!pair) return;
        var p = pair.split('=');
        query[safeDecode(p[0].replace(/\+/g, ' '))] = safeDecode((p[1] || '').replace(/\+/g, ' '));
      });
    }
    if (!segments.length) segments = [PAGE];
    if (SECTIONS.indexOf(segments[0]) < 0) segments = [PAGE];
    return { segments: segments, query: query };
  }
  function sectionOf(segments) {
    var sec = segments[0] === 'vocab' ? 'spelling' : segments[0];
    return SECTIONS.indexOf(sec) >= 0 ? sec : 'home';
  }
  function viewFor(sec) {
    if (sec === 'home') return { render: function (params, query) { return EA.views.home.render(params, query); } };
    if (sec === 'reading') return EA.views.reading;
    if (sec === 'writing') return EA.views.writing;
    if (sec === 'spelling') return EA.views.spelling;
    if (sec === 'stories') return EA.views.stories;
    if (sec === 'games') return EA.views.games;
    if (sec === 'progress') return EA.views.progress;
    if (segmentsSection(sec) === 'vocab') return EA.views.vocab;
    return EA.views.home;
  }
  function segmentsSection(s) { return s === 'vocab' ? 'vocab' : s; }

  function titleFor(segments) {
    var sec = segments[0], a = segments[1] || '';
    if (sec === 'home') return 'خانه و برنامه امروز';
    if (sec === 'reading') return a ? 'خواندن: ' + (READING_TITLES[a] || a) : 'آموزش خواندن';
    if (sec === 'writing') return a ? (WRITING_TITLES[a] || 'آموزش نوشتن') : 'آموزش نوشتن';
    if (sec === 'spelling') return a ? (SPELL_TITLES[a] || 'املا و واژگان') : 'املا و واژگان';
    if (sec === 'vocab') return a ? 'بانک واژگان' : 'واژگان';
    if (sec === 'stories') return a ? 'داستان' : 'کتابخانه داستان‌ها';
    if (sec === 'games') return a ? 'بازی آموزشی' : 'بازی‌ها و تمرین‌ها';
    if (sec === 'progress') return a === 'parent' ? 'گزارش والدین' : 'پیشرفت و دستاوردها';
    return 'انگلیسی من';
  }

  function parentRoute(segments, query) {
    var sec = segments[0], a = segments[1], b = segments[2], c = segments[3];
    if (sec === 'home' || !sec) return '';
    if (sec === 'reading') { if (c) return '/reading/' + enc(a); if (b) return '/reading/' + enc(a); if (a) return '/reading'; return ''; }
    if (sec === 'writing') {
      if (a === 'dictation') {
        var src = (query && query.src) || 'daily';
        if (src === 'game') return '/games';
        if (['due', 'wrong', 'forgotten', 'exam', 'daily', 'words'].indexOf(src) >= 0) return '/spelling';
        if (src === 'mistakes') return '/writing/words';
        return '/writing';
      }
      if (a === 'letters') return b ? '/writing/letters' : '/writing';
      if (a === 'words') return b === 'play' ? '/writing/words' : '/writing';
      if (a === 'sentences') return b ? '/writing/sentences' : '/writing';
      if (a === 'creative') return b ? '/writing/creative' : '/writing';
      return '/writing';
    }
    if (sec === 'spelling') {
      if (a === 'patterns' && b) return '/spelling/patterns';
      return a ? '/spelling' : '';
    }
    if (sec === 'vocab') { if (c) return '/vocab/' + enc(a); if (b) return '/vocab'; return ''; }
    if (sec === 'stories') return a ? '/stories' : '';
    if (sec === 'games') return a ? '/games' : '';
    if (sec === 'progress') return a === 'parent' ? '/progress' : '';
    return '';
  }

  function stopMedia() {
    try { if (EA.reader && EA.reader.stopAll) EA.reader.stopAll(); } catch (e) { /* ignore */ }
    try { EA.audio.stop(); } catch (e) { /* ignore */ }
  }
  function cleanup() {
    (EA.cleanupFns || []).forEach(function (fn) { try { fn(); } catch (e) { /* ignore */ } });
    EA.cleanupFns = [];
    EA.ui.closeModal();
  }

  function render() {
    var parsed = parseHash();
    var segments = parsed.segments, query = parsed.query;
    var sec = segments[0], rest = segments.slice(1);
    var main = document.getElementById('main');
    if (!main) return;
    var prevScroll = window.scrollY || 0;
    cleanup();
    var html = '';
    try {
      var view;
      if (sec === 'vocab') view = EA.views.vocab;
      else if (sec === 'home') view = EA.views.home;
      else view = EA.views[sec];
      if (!view || typeof view.render !== 'function') html = '<div class="empty-state card">این بخش پیدا نشد. <button type="button" class="btn btn-primary" data-act="nav" data-route="/home">بازگشت به خانه</button></div>';
      else html = view.render(sec === 'vocab' ? rest : rest, query);
    } catch (err) {
      console.error('Render error:', err);
      html = '<div class="empty-state card"><div class="empty-emoji">😥</div><b>مشکلی در نمایش این بخش پیش آمد.</b><p class="fa">صفحه را دوباره باز کن. اگر مشکل ادامه داشت، به خانه برگرد.</p><code class="error-code" dir="ltr">' + EA.ui.esc(String(err && err.message ? err.message : err)) + '</code><button type="button" class="btn btn-primary" data-act="nav" data-route="/home">بازگشت به خانه</button></div>';
    }
    main.innerHTML = '<div class="page page-' + EA.ui.attr(sec) + '">' + html + '</div>';
    updateChrome(segments, query);
    try {
      if (view && typeof view.mount === 'function') view.mount(rest, query);
    } catch (err2) {
      console.error('Mount error:', err2);
    }
    if (EA.routeChanged) {
      EA.routeChanged = false;
      window.scrollTo(0, 0);
    } else {
      window.scrollTo(0, prevScroll);
    }
  }
  EA.render = render;

  function updateChrome(segments, query) {
    var sec = sectionOf(segments);
    document.querySelectorAll('[data-nav]').forEach(function (el) {
      var on = el.getAttribute('data-nav') === sec;
      el.classList.toggle('active', on);
      if (on) el.setAttribute('aria-current', 'page'); else el.removeAttribute('aria-current');
    });
    document.title = titleFor(segments) + ' · انگلیسی من';
    var tt = document.getElementById('topTitle');
    if (tt) tt.textContent = titleFor(segments);
    var back = document.getElementById('backBtn');
    var parent = parentRoute(segments, query);
    if (back) { back.style.display = parent ? 'inline-flex' : 'none'; back.dataset.route = parent || '/home'; }
    var st = EA.store.getState();
    var sEl = document.getElementById('topStars');
    if (sEl) sEl.textContent = st.stars;
    var stEl = document.getElementById('topStreak');
    if (stEl) stEl.textContent = st.streak.count || 0;
    var soundOn = EA.audio.enabled();
    document.querySelectorAll('[data-sound-toggle]').forEach(function (b) {
      b.textContent = soundOn ? '🔊' : '🔇';
      b.setAttribute('aria-label', soundOn ? 'خاموش کردن صدا' : 'روشن کردن صدا');
      b.classList.toggle('muted', !soundOn);
    });
  }

  function go(route) {
    route = String(route || '/home');
    if (route.charAt(0) !== '/') route = '/' + route;
    stopMedia();
    EA.ui.closeModal();
    var parsed = parseHash('#' + route);
    var sec = parsed.segments[0];
    if (sec !== PAGE) {
      /* بخش دیگر است: برو به فایل HTML همان بخش */
      var file = PAGE_FILES[sec] || 'index.html';
      var root = parsed.segments.length === 1;
      location.href = file + (root ? '' : '#' + route);
      return;
    }
    var target = '#' + route;
    if (location.hash === target) {
      EA.routeChanged = true;
      render();
      return;
    }
    /* اگر مسیر فقط در query تفاوت دارد، hashchange هم اتفاق می‌افتد */
    EA.routeChanged = true;
    location.hash = target;
  }
  EA.go = go;

  /* ---------- global actions ---------- */
  EA.actions['back'] = function () {
    var back = document.getElementById('backBtn');
    go((back && back.dataset.route) || '/home');
  };
  EA.actions['sound-toggle'] = function () {
    var on = EA.audio.toggle();
    document.querySelectorAll('[data-sound-toggle]').forEach(function (b) {
      b.textContent = on ? '🔊' : '🔇';
      b.classList.toggle('muted', !on);
      b.setAttribute('aria-label', on ? 'خاموش کردن صدا' : 'روشن کردن صدا');
    });
    EA.ui.toast(on ? '🔊 صدا روشن شد.' : '🔇 صدا خاموش شد.', 'info', 1600);
    if (on) { try { EA.audio.click(); } catch (e) { /* ignore */ } }
  };
  function setFont(delta) {
    var st = EA.store.getState();
    var cur = Number(st.profile.textSize) || 19;
    var next = Math.max(15, Math.min(28, cur + delta));
    st.profile.textSize = next; EA.store.save();
    EA.render();
    EA.ui.toast('اندازه متن: ' + next + 'px', 'info', 1400);
  }
  EA.actions['font-inc'] = function () { setFont(2); };
  EA.actions['font-dec'] = function () { setFont(-2); };

  /* ---------- delegated events ---------- */
  function handleClick(e) {
    var el = e.target && e.target.closest ? e.target.closest('[data-act]') : null;
    if (!el) return;
    if (el.disabled || el.getAttribute('aria-disabled') === 'true') return;
    var act = el.getAttribute('data-act');
    var d = {};
    Object.keys(el.dataset).forEach(function (k) { d[k] = el.dataset[k]; });
    if (act === 'nav') {
      e.preventDefault();
      go(d.route || '/home');
      return;
    }
    if (act === 'back') {
      e.preventDefault();
      EA.actions['back']();
      return;
    }
    if (act === 'say') {
      if (el.classList.contains('sentence-speak')) e.stopPropagation();
      if (!EA.audio.enabled()) { EA.ui.toast('🔇 صدا خاموش است. با دکمه 🔊 بالای صفحه روشنش کن.', 'warn', 2600); return; }
      if (!EA.audio.supported) { EA.ui.toast('مرورگر تو از پخش صدا پشتیبانی نمی‌کند. Chrome یا Edge را امتحان کن.', 'warn', 3000); return; }
      var rate = parseFloat(d.rate);
      var ok = EA.audio.speak(d.text, { rate: rate > 0 ? rate : EA.audio.currentRate() });
      if (!ok) EA.ui.toast('🔇 صدا خاموش است یا مرورگر صدا را پخش نکرد.', 'warn', 2600);
      return;
    }
    var fn = EA.actions[act];
    if (typeof fn === 'function') {
      e.preventDefault();
      try { fn(d, el, e); }
      catch (err) {
        console.error('Action error [' + act + ']:', err);
        EA.ui.toast('مشکلی پیش آمد. لطفاً دوباره تلاش کن.', 'error', 2800);
      }
    } else {
      console.warn('Unknown action:', act);
    }
  }
  document.addEventListener('click', handleClick);

  document.addEventListener('input', function (e) {
    var t = e.target;
    if (!t || !t.getAttribute) return;
    var prefix = t.getAttribute('data-comp-open');
    if (prefix == null) return;
    var q = t.getAttribute('data-q');
    var c = EA.state.comp && EA.state.comp[prefix];
    if (c && c.open && c.open[q]) c.open[q].draft = t.value;
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { EA.ui.closeModal(); return; }
    if (e.key !== 'Enter' && e.key !== ' ') return;
    var t = e.target;
    if (!t || !t.closest) return;
    if (t.matches('input, textarea, select, button, a')) return;
    var el = t.closest('[data-act]');
    if (el && el.getAttribute('role') === 'button') { e.preventDefault(); el.click(); }
  });

  window.addEventListener('hashchange', function () {
    var p = parseHash();
    var sec = p.segments[0];
    if (sec !== PAGE) {
      var file = PAGE_FILES[sec] || 'index.html';
      var raw = location.hash.replace(/^#\/?/, '');
      stopMedia();
      location.replace(file + (p.segments.length > 1 ? '#/' + raw : ''));
      return;
    }
    EA.routeChanged = true;
    stopMedia();
    render();
  });

  function init() {
    try { EA.store.load(); } catch (e) { console.error('Store init error', e); }
    /* اگر آدرس هَش از بخش دیگری باشد، به فایل HTML همان بخش برو */
    try {
      if (location.hash && location.hash.length > 1) {
        var p = parseHash();
        var sec = p.segments[0];
        if (sec !== PAGE) {
          var file = PAGE_FILES[sec] || 'index.html';
          var raw = location.hash.replace(/^#\/?/, '');
          location.replace(file + (p.segments.length > 1 ? '#/' + raw : ''));
          return;
        }
      }
    } catch (e) { /* ignore */ }
    EA.routeChanged = true;
    render();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

