/* بانک واژگان موضوعی: ۱۶ موضوع، کارت کلمه، مثال و تمرین تشخیص در متن */
(function () {
  'use strict';
  window.EA = window.EA || {};
  EA.views = EA.views || {};
  EA.actions = EA.actions || {};
  EA.state = EA.state || {};

  function cat(id) { return EA.DATA.vocab.find(function (c) { return c.id === id; }); }
  function back(route, label) { return '<div class="crumb-row"><button type="button" class="btn btn-ghost btn-small" data-act="nav" data-route="' + route + '">← ' + label + '</button></div>'; }
  function learnedCount(c) {
    var st = EA.store.getState();
    return c.words.filter(function (w) { return !!st.vocab.learned[w.w]; }).length;
  }
  function wordKnown(w) { return !!EA.store.getState().vocab.learned[w]; }

  function renderHome() {
    var total = 0, known = 0;
    EA.DATA.vocab.forEach(function (c) { total += c.words.length; known += learnedCount(c); });
    var h = '';
    h += '<div class="page-hero card" style="--hero-color:#7C6BE8;--hero-soft:#EFECFE"><div><span class="section-kicker">🧠 دایره لغات</span><h2>' + EA.DATA.vocab.length + ' موضوع، ' + total + ' کلمه برای کشف کردن</h2><p>برای هر کلمه: تصویر، معنی فارسی، تلفظ، جمله نمونه، تمرین نوشتن و پیدا کردن کلمه در جمله. کلمه‌ها را در داستان‌ها و تمرین‌ها هم دوباره می‌بینی.</p><div class="hero-actions"><button type="button" class="btn btn-primary btn-large" data-act="nav" data-route="/spelling">📕 رفتن به املا</button><button type="button" class="btn btn-ghost" data-act="nav" data-route="/stories">📚 کلمه‌ها را در داستان ببین</button></div></div><div class="hero-stat"><div class="ring" style="--p:' + (total ? Math.round(known / total * 100) : 0) + '"><span>' + known + '/' + total + '</span></div><small>کلمه یاد گرفته‌شده</small></div></div>';
    h += '<div class="vocab-grid">';
    EA.DATA.vocab.forEach(function (c) {
      var k = learnedCount(c), p = Math.round(k / c.words.length * 100);
      h += '<button type="button" class="vocab-cat card" style="--vc:' + c.color + ';--vsoft:' + (c.soft || '#F3F3F3') + '" data-act="nav" data-route="/vocab/' + c.id + '"><span class="vc-icon">' + c.icon + '</span><span class="vc-copy"><b>' + EA.ui.esc(c.fa) + '</b><small class="en" dir="ltr">' + EA.ui.esc(c.title) + '</small><span class="mini-progress"><span class="mini-progress-label"><span>' + k + ' از ' + c.words.length + ' کلمه</span><b>' + p + '٪</b></span><span class="bar"><i style="width:' + p + '%;background:' + c.color + '"></i></span></span></span><span class="mode-arrow">←</span></button>';
    });
    h += '</div>';
    return h;
  }

  function renderCat(id) {
    var c = cat(id);
    if (!c) return '<div class="empty-state card">موضوع پیدا نشد. <button type="button" class="btn btn-primary" data-act="nav" data-route="/vocab">بازگشت به واژگان</button></div>';
    var k = learnedCount(c);
    var h = back('/vocab', 'همه موضوع‌ها');
    h += '<div class="vocab-head card" style="--vc:' + c.color + ';--vsoft:' + (c.soft || '#F3F3F3') + '"><span class="vh-icon">' + c.icon + '</span><div><span class="section-kicker">موضوع واژگان</span><h2>' + EA.ui.esc(c.fa) + ' <small class="en" dir="ltr">' + EA.ui.esc(c.title) + '</small></h2><p class="fa">' + k + ' از ' + c.words.length + ' کلمه را یاد گرفته‌ای. روی هر کلمه بزن تا تلفظ، مثال و تمرین نوشتنش را ببینی.</p></div></div>';
    h += '<div class="word-card-grid">';
    c.words.forEach(function (w, i) {
      var known = wordKnown(w.w);
      h += '<button type="button" class="word-card card' + (known ? ' known' : '') + '" data-act="nav" data-route="/vocab/' + c.id + '/' + encodeURIComponent(w.w) + '"><span class="wc-emoji">' + w.e + '</span><b class="en" dir="ltr">' + EA.ui.esc(w.w) + '</b><small class="fa">' + EA.ui.esc(w.fa) + '</small><span class="wc-state">' + (known ? '✓ یاد گرفته شد' : 'ببین و یاد بگیر') + '</span></button>';
    });
    h += '</div>';
    h += '<div class="vocab-cat-actions"><button type="button" class="btn btn-primary" data-act="nav" data-route="/writing/words/play?mode=picture&src=vocab&cat=' + c.id + '">✍️ تمرین نوشتن کلمه‌های این موضوع</button><button type="button" class="btn btn-ghost" data-act="nav" data-route="/spelling">📕 دفترچه املا</button></div>';
    return h;
  }

  /* «کلمه را در جمله پیدا کن» */
  function ensureFind(c, idx) {
    var f = EA.state.vocabFind;
    var key = c.id + ':' + idx;
    if (!f || f.key !== key) {
      var words = c.words.map(function (x) { return x.w; });
      var others = EA.ui.shuffle(words.filter(function (x) { return x !== c.words[idx].w; })).slice(0, 2);
      f = { key: key, cat: c.id, idx: idx, word: c.words[idx].w, extras: others, wrong: [], solved: false, tried: [] };
      EA.state.vocabFind = f;
    }
    return f;
  }
  EA.actions['vocab-find'] = function (d, el) {
    var f = EA.state.vocabFind; if (!f || f.solved) return;
    var word = d.word;
    if (word === f.word) {
      f.solved = true;
      var c = cat(f.cat);
      var newly = EA.store.markInText(f.word, c ? c.title : '', false);
      EA.audio.ok(); EA.ui.celebrate(newly, { always: true, small: true });
      document.querySelectorAll('[data-vocab-find] .find-opt').forEach(function (b) {
        b.disabled = true;
        if (b.dataset.word === f.word) b.classList.add('ok');
      });
      var fb = document.querySelector('[data-find-feedback]');
      if (fb) fb.textContent = '✅ آفرین! کلمه «' + f.word + '» را در جمله پیدا کردی.';
    } else {
      if (f.wrong.indexOf(word) < 0) f.wrong.push(word);
      if (el) { el.classList.add('bad'); el.disabled = true; }
      EA.audio.no();
      var fb2 = document.querySelector('[data-find-feedback]');
      if (fb2) fb2.textContent = '🔎 این کلمه در جمله نیست. جمله را دوباره بخوان.';
    }
  };

  function findInSentence(text, target, f) {
    /* جمله را به کلمه‌ها می‌شکنیم و کلمه هدف را با نقطه‌گذاری حفظ می‌کنیم */
    var tokens = String(text).split(/\s+/);
    return tokens.map(function (tok) {
      var m = tok.match(/^([^A-Za-z]*)([A-Za-z’']+)([^A-Za-z]*)$/);
      if (!m) return EA.ui.esc(tok) + ' ';
      var core = m[2], low = core.toLowerCase();
      var isTarget = low === target;
      var isExtra = f.extras.indexOf(low) >= 0;
      if (isTarget || isExtra) {
        var cls = 'rword marked vocab-find-word';
        if (f.solved && isTarget) cls += ' found';
        return EA.ui.esc(m[1]) + '<button type="button" class="' + cls + '" dir="ltr" data-act="vocab-find" data-word="' + EA.ui.attr(low) + '">' + EA.ui.esc(core) + '</button>' + EA.ui.esc(m[3]) + ' ';
      }
      return EA.ui.esc(tok) + ' ';
    }).join('');
  }

  function renderWord(catId, wordId) {
    var c = cat(catId);
    if (!c) return '<div class="empty-state card">موضوع پیدا نشد.</div>';
    var idx = c.words.findIndex(function (w) { return w.w === wordId; });
    if (idx < 0) return '<div class="empty-state card">کلمه پیدا نشد. <button type="button" class="btn btn-primary" data-act="nav" data-route="/vocab/' + c.id + '">بازگشت به موضوع</button></div>';
    var w = c.words[idx];
    var st = EA.store.getState();
    var known = !!st.vocab.learned[w.w];
    var f = ensureFind(c, idx);
    var prev = c.words[(idx - 1 + c.words.length) % c.words.length];
    var next = c.words[(idx + 1) % c.words.length];
    var h = back('/vocab/' + c.id, c.icon + ' ' + c.fa);
    h += '<div class="word-detail card" style="--vc:' + c.color + ';--vsoft:' + (c.soft || '#F3F3F3') + '">';
    h += '<div class="wd-visual"><span class="wd-emoji">' + w.e + '</span></div>';
    h += '<div class="wd-main"><span class="section-kicker">' + c.icon + ' ' + EA.ui.esc(c.fa) + ' · کلمه ' + (idx + 1) + ' از ' + c.words.length + '</span><div class="wd-word-row"><h2 class="en" dir="ltr">' + EA.ui.esc(w.w) + '</h2><button type="button" class="big-speak-btn small" data-act="say" data-text="' + EA.ui.attr(w.w) + '" aria-label="پخش تلفظ">🔊</button><button type="button" class="btn btn-small btn-ghost" data-act="say" data-text="' + EA.ui.attr(w.w) + '" data-rate="0.55">🐢 آهسته</button></div><div class="wd-fa">' + EA.ui.esc(w.fa) + '</div>';
    h += '<div class="wd-example"><span class="ex-label">جمله نمونه:</span><div class="ex-sentence en" dir="ltr">' + EA.ui.esc(w.ex) + '</div><div class="ex-actions"><button type="button" class="btn btn-small btn-accent" data-act="say" data-text="' + EA.ui.attr(w.ex) + '">🔊 شنیدن جمله</button></div></div>';
    h += '<div class="wd-actions"><button type="button" class="btn ' + (known ? 'btn-success-soft' : 'btn-success') + '" data-act="vocab-learn" data-word="' + EA.ui.attr(w.w) + '" data-cat="' + EA.ui.attr(c.title) + '">' + (known ? '✓ یاد گرفته‌ام' : '✅ یاد گرفتم') + '</button><button type="button" class="btn btn-primary" data-act="nav" data-route="/writing/words/play?mode=picture&src=vocab&cat=' + c.id + '&word=' + encodeURIComponent(w.w) + '">✍️ تمرین نوشتن این کلمه</button></div></div>';
    h += '</div>';

    /* find word in sentence */
    h += '<div class="vocab-find card" data-vocab-find><div class="section-heading"><div><span class="section-kicker">🔎 کلمه را در جمله پیدا کن</span><h3>روی کلمه «' + EA.ui.esc(w.w) + '» در جمله زیر بزن</h3></div><button type="button" class="btn btn-small btn-ghost" data-act="say" data-text="' + EA.ui.attr(w.ex) + '">🔊 شنیدن جمله</button></div>';
    h += '<div class="find-sentence en" dir="ltr">' + findInSentence(w.ex, w.w, f) + '</div>';
    h += '<p class="fa small-note">در جمله، کلمه هدف و دو کلمه دیگر قابل انتخاب هستند. کلمه‌ای را انتخاب کن که معنی «' + EA.ui.esc(w.fa) + '» را دارد.</p>';
    h += '<div class="find-feedback" data-find-feedback>' + (f.solved ? '✅ آفرین! کلمه «' + EA.ui.esc(w.w) + '» را در جمله پیدا کردی.' : '') + '</div></div>';

    h += '<div class="story-pager"><button type="button" class="btn btn-ghost" data-act="nav" data-route="/vocab/' + c.id + '/' + encodeURIComponent(prev.w) + '">→ ' + prev.e + ' ' + EA.ui.esc(prev.w) + '</button><button type="button" class="btn btn-primary" data-act="nav" data-route="/vocab/' + c.id + '/' + encodeURIComponent(next.w) + '">' + next.e + ' ' + EA.ui.esc(next.w) + ' ←</button></div>';
    return h;
  }
  EA.actions['vocab-learn'] = function (d, el) {
    var newly = EA.store.markVocab(d.word, d.cat, false);
    EA.audio.ok(); EA.ui.celebrate(newly, { always: true, small: true });
    if (el) { el.classList.remove('btn-success'); el.classList.add('btn-success-soft'); el.textContent = '✓ یاد گرفته‌ام'; }
    if (!newly.length) EA.ui.toast('این کلمه قبلاً یاد گرفته شده بود. ✅', 'info', 1800);
  };

  EA.views.vocab = {
    render: function (params) {
      var a = params[0] || '', b = params[1] || '';
      if (!a) return renderHome();
      if (!b) return renderCat(a);
      return renderWord(a, b);
    }
  };
})();
