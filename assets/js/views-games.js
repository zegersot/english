/* ==== assets/js/views/games.js ==== */
/* بازی‌های آموزشی کوتاه: ۱۰ بازی متنوع برای تقویت خواندن، املا و جمله‌سازی */
(function () {
  'use strict';
  window.EA = window.EA || {};
  EA.views = EA.views || {};
  EA.actions = EA.actions || {};
  EA.state = EA.state || {};

  var GAMES = {
    match: { title: 'کلمه و تصویر را وصل کن', icon: '🧩', desc: 'تصویر را به کلمه انگلیسی‌اش وصل کن.', color: '#2A9D8F', soft: '#E4F5F1', rounds: 6, total: 6 },
    missing: { title: 'حرف گمشده', icon: '🔤', desc: 'حرف جاافتاده را پیدا کن تا کلمه کامل شود.', color: '#3E8EDE', soft: '#E8F2FD', rounds: 6, total: 6 },
    listen: { title: 'بشنو و بنویس', icon: '🎧', desc: 'کلمه را بشنو و آن را درست بنویس.', color: '#7C6BE8', soft: '#EFECFE', route: '/writing/dictation?src=game', total: 8 },
    complete: { title: 'جمله را کامل کن', icon: '✏️', desc: 'کلمه درست را در جمله ناقص انتخاب کن.', color: '#E08A2E', soft: '#FFF0E0', rounds: 6, total: 6 },
    reorder: { title: 'کلمه‌ها را مرتب کن', icon: '🧱', desc: 'کلمه‌ها را بچین تا یک جمله درست بسازی.', color: '#D95F8A', soft: '#FDECF3', rounds: 6, total: 6 },
    odd: { title: 'کلمه اشتباه را پیدا کن', icon: '🕵️', desc: 'کدام کلمه با سه کلمه دیگر فرق دارد؟', color: '#8B6B3D', soft: '#F6EEE2', rounds: 6, total: 6 },
    picture: { title: 'بخوان و تصویر درست را پیدا کن', icon: '🖼️', desc: 'جمله را بخوان و تصویر آن را انتخاب کن.', color: '#3D8F6D', soft: '#E8F6EE', rounds: 6, total: 6 },
    order: { title: 'داستان را به ترتیب بچین', icon: '🪜', desc: 'تصویرها را به ترتیب درست داستان بچین.', color: '#C26A3D', soft: '#FDEEE4', rounds: 4, total: 4 },
    mystery: { title: 'معمای سرنخ‌ها', icon: '🔍', desc: 'سرنخ‌ها را بخوان و حدس بزن چه چیزی است.', color: '#5B6ABF', soft: '#EBEEFB', rounds: 4, total: 4 },
    memory: { title: 'بازی حافظه', icon: '🧠', desc: 'کارت‌ها را برگردان و جفت‌های یکسان را پیدا کن.', color: '#C0568A', soft: '#FBEBF3', rounds: 6, total: 6 },
    simon: { title: 'سایمون می‌گوید', icon: '🕺', desc: 'فقط وقتی «سایمون می‌گوید» عمل کن؛ وگرنه دام است!', color: '#D9772E', soft: '#FDF0E2', rounds: 6, total: 6 }
  };
  var ORDER = ['match', 'missing', 'listen', 'complete', 'reorder', 'odd', 'picture', 'order', 'mystery', 'memory', 'simon'];

  function wi(w) { return EA.DATA.wordIndex[w] || { w: w, fa: '', e: '📝' }; }
  function shuffle(a) { return EA.ui.shuffle(a); }
  function pickWords(n, filter) {
    var pool = EA.DATA.wordBank.filter(function (x) { return (!filter || filter(x)) && x.e; });
    return shuffle(pool).slice(0, n);
  }
  function pickN(arr, n) { return shuffle(arr).slice(0, n); }

  function renderHub() {
    var st = EA.store.getState();
    var played = Object.keys(st.games.counts || {}).length;
    var h = '';
    h += '<div class="page-hero card" style="--hero-color:#D95F8A;--hero-soft:#FDECF3"><div><span class="section-kicker">🎮 بازی و تمرین</span><h2>یاد بگیر، بازی کن، لذت ببر!</h2><p>این بازی‌ها امتحان نیستند؛ تمرین‌های کوتاه و شادی هستند که خواندن، املا و جمله‌سازی را قوی می‌کنند. هر بازی فقط چند دقیقه طول می‌کشد.</p><div class="hero-actions"><button type="button" class="btn btn-primary btn-large" data-act="game-random">🎲 یک بازی تصادفی</button><button type="button" class="btn btn-ghost" data-act="nav" data-route="/progress">📊 پیشرفت من</button></div></div><div class="hero-guide small" aria-hidden="true"><div class="owl-bubble">سعی کن هر روز یک بازی کوتاه انجام بدهی!</div><div class="owl-big">🤖</div></div></div>';
    h += '<div class="section-heading"><div><span class="section-kicker">🎯 ' + ORDER.length + ' بازی آموزشی</span><h3>' + played + ' بازی را تا حالا امتحان کرده‌ای</h3></div><span class="hint-text">بهترین نتیجه‌ات در هر بازی ذخیره می‌شود.</span></div>';
    h += '<div class="game-grid">';
    ORDER.forEach(function (id) {
      var g = GAMES[id];
      var best = st.games.best[id];
      var plays = st.games.counts[id] || 0;
      var route = g.route || ('/games/' + id);
      var hclass = plays ? ' played' : '';
      h += '<button type="button" class="game-card card' + hclass + '" style="--gc:' + g.color + ';--gsoft:' + g.soft + '" data-act="nav" data-route="' + route + '">';
      h += '<span class="game-icon">' + g.icon + '</span><span class="game-info"><b>' + g.title + '</b><small>' + g.desc + '</small><span class="game-meta">' + (best ? '🏆 بهترین: ' + best.score + ' از ' + best.total : 'هنوز بازی نکردی') + (plays ? ' · ' + plays + ' بار' : '') + '</span></span><span class="mode-arrow">▶</span></button>';
    });
    h += '</div>';
    return h;
  }
  EA.actions['game-random'] = function () {
    var opts = ['match', 'missing', 'listen', 'complete', 'reorder', 'odd', 'picture', 'order', 'mystery', 'memory', 'simon'];
    EA.go('/games/' + opts[Math.floor(Math.random() * opts.length)]);
  };

  /* ---------- building game sessions ---------- */
  function startGame(id) {
    var g = GAMES[id];
    var s = { id: id, items: [], i: 0, score: 0, mistakes: 0, solved: false, done: false, seenResult: false, newly: null, feedback: '', picked: [], revealClues: 1, wrongPicks: [], opens: [], total: g.total };
    if (id === 'match') {
      var ws = pickWords(6, function (x) { return x.w.length <= 6; });
      var tiles = [];
      ws.forEach(function (x, pi) { tiles.push({ type: 'emoji', pair: pi, text: x.e }); tiles.push({ type: 'word', pair: pi, text: x.w }); });
      /* اطمینان از ۶ جفت یکتا */
      var uniq = [], seen = {};
      ws.forEach(function (x) { if (!seen[x.e]) { seen[x.e] = 1; uniq.push(x); } });
      if (uniq.length < 6) uniq = uniq.concat(pickWords(12, function (x) { return x.w.length <= 6; }).filter(function (x) { return uniq.indexOf(x) < 0 && !uniq.some(function (u) { return u.e === x.e; }); })).slice(0, 6);
      ws = uniq.slice(0, 6); tiles = [];
      ws.forEach(function (x, pi) { tiles.push({ type: 'emoji', pair: pi, text: x.e }); tiles.push({ type: 'word', pair: pi, text: x.w }); });
      s.tiles = shuffle(tiles); s.matched = []; s.selected = null; s.total = 6;
    } else if (id === 'missing') {
      pickWords(6, function (x) { return x.w.length >= 3 && x.w.length <= 6; }).forEach(function (x) {
        var w = x.w, hide = w.length <= 3 ? 1 : (1 + Math.floor(Math.random() * (w.length - 1)));
        if (hide >= w.length) hide = w.length - 1;
        var opts = [w[hide]];
        var pool = 'abcdefghijklmnopqrstuvwxyz'.split('');
        while (opts.length < 4) { var ch = pool[Math.floor(Math.random() * 26)]; if (opts.indexOf(ch) < 0) opts.push(ch); }
        s.items.push({ w: w, fa: x.fa, e: x.e, hide: hide, opts: shuffle(opts), answer: w[hide] });
      });
    } else if (id === 'complete') {
      s.items = pickN(EA.DATA.completeGame, 6).map(function (x) {
        var opts = x.options.map(function (t, i) { return { t: t, correct: i === x.answer }; });
        return { sentence: x.sentence, fa: x.fa, opts: shuffle(opts) };
      });
    } else if (id === 'reorder') {
      s.items = pickN(EA.DATA.sentenceLab.reorder, 6).map(function (x) {
        return { en: x.en, fa: x.fa, emoji: x.emoji, tokens: shuffle(x.en.split(/\s+/).map(function (t, i) { return { t: t, idx: i }; })), picked: [] };
      });
    } else if (id === 'odd') {
      s.items = pickN(EA.DATA.oddWords, 6).map(function (x) {
        return { why: x.why, opts: shuffle(x.words.map(function (w, i) { return { w: w, correct: i === x.answer }; })) };
      });
    } else if (id === 'picture') {
      s.items = pickN(EA.DATA.readPicGame, 6).map(function (x) {
        return { sentence: x.sentence, opts: shuffle(x.options.map(function (e, i) { return { e: e, correct: i === x.answer }; })) };
      });
    } else if (id === 'simon') {
      s.items = pickN(EA.DATA.simonSays, 6).map(function (x) {
        return { sentence: x.sentence, opts: shuffle(x.options.map(function (e, i) { return { e: e, correct: i === x.answer }; })) };
      });
    } else if (id === 'order') {
      s.items = pickN(EA.DATA.pictureStories, 4).map(function (x) {
        return { titleFa: x.titleFa, steps: x.items.map(function (it, i) { return { e: it.emoji, label: it.label, idx: i }; }), placed: [], bank: shuffle(x.items.map(function (it, i) { return { e: it.emoji, label: it.label, idx: i }; })) };
      });
    } else if (id === 'mystery') {
      s.items = pickN(EA.DATA.mysteries, 4).map(function (x) {
        return { titleFa: x.titleFa, clues: x.clues, explain: x.explain, opts: shuffle(x.options.map(function (t, i) { return { t: t, correct: i === x.answer }; })) };
      });
    } else if (id === 'memory') {
      var mw = pickWords(10, function (x) { return x.e && x.w.length <= 6; });
      var unique = [];
      mw.forEach(function (x) { if (!unique.some(function (u) { return u.e === x.e; })) unique.push(x); });
      unique = unique.slice(0, 6);
      var cards = [];
      unique.forEach(function (x, pi) { cards.push({ pair: pi, e: x.e, w: x.w, matched: false }); cards.push({ pair: pi, e: x.e, w: x.w, matched: false }); });
      s.cards = shuffle(cards); s.total = 6; s.moves = 0;
    }
    return s;
  }
  function ensureGame(id) {
    var s = EA.state.game;
    if (s && s.id === id && !s.done) return s;
    if (s && s.id === id && s.done && !s.seenResult) return s;
    s = startGame(id); EA.state.game = s; return s;
  }
  function finishGame(s) {
    s.done = true; s.seenResult = false;
    s.newly = EA.store.recordGame(s.id, s.score, s.total);
    EA.render();
    EA.ui.celebrate(s.newly, { always: true });
  }
  EA.actions['game-restart'] = function () { EA.state.game = null; EA.render(); };

  /* ---------- game render ---------- */
  function top(s, g) {
    var h = '<div class="crumb-row"><button type="button" class="btn btn-ghost btn-small" data-act="nav" data-route="/games">← همه بازی‌ها</button></div>';
    h += '<div class="session-top"><div><span class="section-kicker">' + g.icon + ' بازی آموزشی</span><h3>' + g.title + '</h3></div><span class="session-count">امتیاز: ' + s.score + '</span></div>';
    return h;
  }
  function resultCard(s, g) {
    s.seenResult = true;
    var pct = s.total ? Math.round(s.score / s.total * 100) : 0;
    var stars = pct >= 80 ? 3 : pct >= 50 ? 2 : 1;
    var best = EA.store.getState().games.best[s.id];
    var h = '<div class="result-card card"><div class="result-emoji">' + (stars === 3 ? '🏆' : stars === 2 ? '🎖️' : '💪') + '</div><h2>' + (stars === 3 ? 'آفرین! عالی بازی کردی!' : stars === 2 ? 'خوب بود! باز هم بازی کن.' : 'تمرین خوبی بود! دوباره امتحان کن.') + '</h2><div class="result-score">' + s.score + ' از ' + s.total + (s.id === 'memory' ? ' جفت پیدا شد' : ' درست') + (s.id === 'memory' ? ' <span>(' + s.moves + ' حرکت)</span>' : '') + '</div><div class="result-stars">' + EA.ui.starsText(stars) + '</div>';
    if (best) h += '<p class="fa small-note">🏅 بهترین نتیجه تو در این بازی: ' + best.score + ' از ' + best.total + '</p>';
    h += '<div class="modal-actions"><button type="button" class="btn btn-primary btn-large" data-act="game-restart">🔄 یک بار دیگر</button><button type="button" class="btn btn-accent" data-act="game-random">🎲 بازی دیگر</button><button type="button" class="btn btn-ghost" data-act="nav" data-route="/games">بازگشت به بازی‌ها</button></div></div>';
    return h;
  }
  function nextBtn(s, label) {
    return '<div class="center-row"><button type="button" class="btn btn-primary btn-large" data-act="game-next">' + (s.i + 1 >= s.items.length ? 'دیدن نتیجه 🏁' : (label || 'سؤال بعدی ←')) + '</button></div>';
  }

  function renderMatch(s, g) {
    var h = top(s, g);
    h += '<div class="bar session-bar"><i style="width:' + Math.round(s.matched.length / s.total * 100) + '%;background:' + g.color + '"></i></div>';
    h += '<div class="game-card-wrap card"><p class="fa game-hint">یک تصویر و کلمه انگلیسی آن را انتخاب کن تا جفت شوند. ' + s.matched.length + ' از ' + s.total + ' جفت پیدا شد.</p>';
    h += '<div class="match-grid">' + s.tiles.map(function (t, i) {
      var done = s.matched.indexOf(t.pair) >= 0;
      var sel = s.selected === i;
      var cls = 'match-tile ' + t.type + (done ? ' matched' : '') + (sel ? ' selected' : '');
      return '<button type="button" class="' + cls + '" data-act="game-match-pick" data-i="' + i + '"' + (done ? ' disabled' : '') + '><span class="' + (t.type === 'word' ? 'en' : 'mt-emoji') + '"' + (t.type === 'word' ? ' dir="ltr"' : '') + '>' + EA.ui.esc(t.text) + '</span></button>';
    }).join('') + '</div>';
    if (s.feedback) h += '<div class="comp-feedback bad">' + s.feedback + '</div>';
    h += '</div>';
    return h;
  }
  function itemRound(s, g, promptHtml, optionsHtml, feedbackHtml, extraHtml) {
    var h = top(s, g);
    h += '<div class="bar session-bar"><i style="width:' + Math.round(s.i / s.items.length * 100) + '%;background:' + g.color + '"></i></div>';
    h += '<div class="game-card-wrap card">' + (s.items[s.i] && s.items[s.i].titleFa ? '<span class="section-kicker">' + EA.ui.esc(s.items[s.i].titleFa) + '</span>' : '') + promptHtml + optionsHtml + (feedbackHtml || '') + (extraHtml || '') + '</div>';
    return h;
  }
  function optionButtons(prefix, opts, renderFn, solved, wrongArr, answered) {
    return '<div class="quiz-options' + (prefix === 'pic' ? ' pic' : '') + '">' + opts.map(function (op, i) {
      var cls = 'quiz-option' + (op.correct && answered ? ' good' : '') + (wrongArr.indexOf(i) >= 0 ? ' bad' : '');
      return '<button type="button" class="' + cls + '" data-act="game-pick" data-i="' + i + '"' + ((answered || wrongArr.indexOf(i) >= 0) ? ' disabled' : '') + '>' + renderFn(op) + '</button>';
    }).join('') + '</div>';
  }

  function renderGame(id) {
    if (!GAMES[id]) return renderHub();
    if (id === 'listen') return '<div class="empty-state card"><div class="empty-emoji">🎧</div><b>بشنو و بنویس</b><p class="fa">در این بازی ۱۲ کلمه می‌شنوی و می‌نویسی. هر کلمه را می‌توانی چند بار بشنوی.</p><button type="button" class="btn btn-primary btn-large" data-act="nav" data-route="/writing/dictation?src=game">🚀 شروع بازی</button><button type="button" class="btn btn-ghost" data-act="nav" data-route="/games">بازگشت</button></div>';
    var g = GAMES[id]; var s = ensureGame(id); var h = '';
    if (s.done) return resultCard(s, g);

    if (id === 'match') return renderMatch(s, g);

    if (id === 'memory') {
      h = top(s, g);
      h += '<div class="bar session-bar"><i style="width:' + Math.round(s.score / s.total * 100) + '%;background:' + g.color + '"></i></div>';
      h += '<div class="game-card-wrap card"><p class="fa game-hint">دو کارت را برگردان. اگر تصویرشان یکی بود، جفت شده‌اند! (' + s.score + ' از ' + s.total + ' جفت)</p>';
      h += '<div class="memory-grid">' + s.cards.map(function (c, i) {
        var open = c.matched || s.opens.indexOf(i) >= 0;
        return '<button type="button" class="memory-card' + (open ? ' open' : '') + (c.matched ? ' matched' : '') + '" data-act="game-memory-pick" data-i="' + i + '"' + ((open || s.opens.length >= 2) ? ' disabled' : '') + '><span class="mem-back">?</span><span class="mem-face">' + c.e + '<small class="en" dir="ltr">' + EA.ui.esc(c.w) + '</small></span></button>';
      }).join('') + '</div>';
      if (s.feedback) h += '<div class="comp-feedback bad">' + s.feedback + '</div><div class="center-row"><button type="button" class="btn btn-primary" data-act="game-memory-next">🔄 ادامه بده</button></div>';
      h += '</div>';
      return h;
    }

    var it = s.items[s.i];
    if (id === 'missing') {
      h = itemRound(s, g, '<div class="game-prompt"><div class="big-emoji">' + it.e + '</div><div class="pattern-word" dir="ltr">' + it.w.split('').map(function (ch, k) { return k === it.hide ? '<span class="missing-char">?</span>' : '<span>' + ch + '</span>'; }).join('') + '</div><div class="pattern-sound">' + EA.ui.esc(it.fa) + '</div></div>',
        '<div class="letter-opts" dir="ltr">' + it.opts.map(function (ch, oi) {
          var cls = 'letter-opt' + (s.solved && ch === it.answer ? ' good' : '') + (s.wrongPicks.indexOf(oi) >= 0 ? ' bad' : '');
          return '<button type="button" class="' + cls + '" data-act="game-pick" data-i="' + oi + '"' + ((s.solved || s.wrongPicks.indexOf(oi) >= 0) ? ' disabled' : '') + '>' + ch + '</button>';
        }).join('') + '</div>',
        s.solved ? '<div class="comp-feedback good"><b>✅ آفرین!</b> کلمه درست «' + EA.ui.esc(it.w) + '» است. <button type="button" class="link-btn" data-act="say" data-text="' + EA.ui.attr(it.w) + '">🔊 بشنو</button></div>' + nextBtn(s) : (s.wrongPicks.length ? '<div class="comp-feedback bad">این حرف درست نیست. حرف‌های دیگر را امتحان کن.</div>' : ''));
    } else if (id === 'complete') {
      var cparts = it.sentence.split('___');
      h = itemRound(s, g, '<div class="game-prompt"><div class="choose-sentence en" dir="ltr">' + EA.ui.esc(cparts[0]) + '<span class="blank-word">___</span>' + EA.ui.esc(cparts[1] || '') + '</div></div>',
        optionButtons('word', it.opts, function (op) { return '<span class="en" dir="ltr">' + EA.ui.esc(op.t) + '</span>'; }, s.solved, s.wrongPicks, s.solved),
        s.solved ? '<div class="comp-feedback good"><b>✅ درست است!</b> ' + EA.ui.esc(it.fa) + '</div>' + nextBtn(s) : (s.wrongPicks.length ? '<div class="comp-feedback bad">این کلمه در جمله جا نمی‌گیرد. به معنی جمله فکر کن.</div>' : ''));
    } else if (id === 'odd') {
      h = itemRound(s, g, '<div class="game-prompt"><div class="game-prompt-title">کدام کلمه با بقیه فرق دارد؟</div></div>',
        optionButtons('word', it.opts, function (op) { return '<span class="en" dir="ltr">' + EA.ui.esc(op.w) + '</span>'; }, s.solved, s.wrongPicks, s.solved),
        s.solved ? '<div class="comp-feedback good"><b>✅ درست است!</b> ' + EA.ui.esc(it.why) + '</div>' + nextBtn(s) : (s.wrongPicks.length ? '<div class="comp-feedback bad">این کلمه با بقیه هم‌گروه است. دوباره فکر کن.</div>' : ''));
    } else if (id === 'picture' || id === 'simon') {
      var simonHint = id === 'simon' ? (it.sentence.indexOf('Simon says') >= 0 ? 'سایمون گفت! تصویر درست را انتخاب کن.' : 'سایمون نگفت! نباید کاری کنی؛ گزینهٔ «🚫» را انتخاب کن.') : '';
      h = itemRound(s, g, '<div class="game-prompt"><div class="choose-sentence en" dir="ltr">' + EA.ui.esc(it.sentence) + '</div>' + '<button type="button" class="btn btn-small btn-ghost" data-act="say" data-text="' + EA.ui.attr(it.sentence) + '">🔊 شنیدن جمله</button></div>' + (simonHint ? '<p class="fa small-note">' + simonHint + '</p>' : ''),
        optionButtons('pic', it.opts, function (op) { return '<span class="pic-emoji">' + op.e + '</span>'; }, s.solved, s.wrongPicks, s.solved),
        s.solved ? '<div class="comp-feedback good"><b>✅ آفرین!</b> گزینهٔ درست را انتخاب کردی.</div>' + nextBtn(s) : (s.wrongPicks.length ? '<div class="comp-feedback bad">این گزینه درست نیست. جمله را دوباره بخوان.</div>' : ''));
    } else if (id === 'reorder') {
      var slots = it.tokens.map(function (_, k) { return '<span class="order-slot' + (k < it.picked.length ? ' filled' : '') + '">' + (k < it.picked.length ? EA.ui.esc(it.picked[k].t) : (k + 1)) + '</span>'; }).join('');
      var bank = it.tokens.map(function (tk, ti) { var used = it.picked.some(function (p) { return p.ti === ti; }); return '<button type="button" class="order-token' + (used ? ' used' : '') + '" data-act="game-token" data-ti="' + ti + '"' + (used ? ' disabled' : '') + '>' + EA.ui.esc(tk.t) + '</button>'; }).join('');
      h = itemRound(s, g, '<div class="game-prompt"><div class="sent-meaning fa">' + EA.ui.esc(it.fa) + ' ' + (it.emoji || '') + '</div><div class="order-slots" dir="ltr">' + slots + '</div></div>',
        '<div class="order-bank" dir="ltr">' + bank + '</div><div class="center-row"><button type="button" class="btn btn-small btn-ghost" data-act="game-undo"' + (it.picked.length ? '' : ' disabled') + '>↩️ برداشتن آخری</button><button type="button" class="btn btn-small btn-ghost" data-act="say" data-text="' + EA.ui.attr(it.en) + '">🔊 بشنو</button></div>',
        s.feedback ? '<div class="comp-feedback bad">' + EA.ui.esc(s.feedback) + '</div>' : '',
        s.solved ? '<div class="comp-feedback good"><b>✅ آفرین!</b> جمله درست ساخته شد.</div>' + nextBtn(s) : '');
    } else if (id === 'order') {
      var placed = it.placed.map(function (p, k) { return '<div class="story-step placed"><span class="step-no">' + (k + 1) + '</span><span class="step-emoji">' + p.e + '</span><small class="en" dir="ltr">' + EA.ui.esc(p.label) + '</small></div>'; }).join('');
      var empty = ''; for (var k = it.placed.length; k < it.steps.length; k++) empty += '<div class="story-step empty"><span class="step-no">' + (k + 1) + '</span><span>؟</span></div>';
      var bank2 = it.bank.map(function (p, bi) { var used = it.placed.some(function (x) { return x.idx === p.idx; }); return '<button type="button" class="pic-choice' + (used ? ' used' : '') + '" data-act="game-order-pick" data-idx="' + p.idx + '"' + (used || s.solved ? ' disabled' : '') + '><span class="pic-emoji">' + p.e + '</span><small class="en" dir="ltr">' + EA.ui.esc(p.label) + '</small></button>'; }).join('');
      h = itemRound(s, g, '<div class="game-prompt"><div class="game-prompt-title">' + EA.ui.esc(it.titleFa) + ' — اول چه اتفاقی می‌افتد؟</div><div class="story-steps">' + placed + empty + '</div></div>',
        '<div class="pic-choices">' + bank2 + '</div>',
        s.feedback ? '<div class="comp-feedback bad">' + EA.ui.esc(s.feedback) + '</div>' : '',
        s.solved ? '<div class="comp-feedback good"><b>✅ آفرین!</b> داستان به ترتیب درست چیده شد.</div>' + nextBtn(s) : '');
    } else if (id === 'mystery') {
      var cluesHtml = it.clues.slice(0, s.revealClues).map(function (c, k) { return '<div class="clue-row"><span class="clue-no">' + (k + 1) + '</span><span class="en" dir="ltr">' + EA.ui.esc(c) + '</span><button type="button" class="icon-btn speak" data-act="say" data-text="' + EA.ui.attr(c) + '">🔊</button></div>'; }).join('');
      h = itemRound(s, g, '<div class="game-prompt"><div class="game-prompt-title">🔍 این چیست؟ سرنخ‌ها را بخوان و حدس بزن.</div><div class="clues">' + cluesHtml + '</div>' + (s.revealClues < 3 && !s.solved ? '<div class="center-row"><button type="button" class="btn btn-small btn-soft" data-act="game-clue">سرنخ بعدی را نشان بده ←</button></div>' : '') + '</div>',
        optionButtons('word', it.opts, function (op) { return '<span class="en" dir="ltr">' + EA.ui.esc(op.t) + '</span>'; }, s.solved, s.wrongPicks, s.solved),
        s.solved ? '<div class="comp-feedback good"><b>✅ درست حدس زدی!</b> ' + EA.ui.esc(it.explain) + '</div>' + nextBtn(s) : (s.wrongPicks.length ? '<div class="comp-feedback bad">این جواب با سرنخ‌ها جور نیست. سرنخ‌ها را دوباره بخوان.</div>' : ''));
    }
    return h;
  }

  /* ---------- game actions ---------- */
  function curOpt(s) {
    var it = s.items[s.i];
    return it.opts[+arguments[1]];
  }
  EA.actions['game-pick'] = function (d) {
    var s = EA.state.game; if (!s || s.done || s.solved) return;
    var g = GAMES[s.id]; var i = +d.i; var it = s.items[s.i];
    var correct = false;
    if (s.id === 'missing') correct = it.opts[i] === it.answer;
    else correct = !!(it.opts[i] && it.opts[i].correct);
    if (correct) {
      s.solved = true; s.score++; s.feedback = '';
      EA.audio.ok(); EA.render();
    } else {
      if (s.wrongPicks.indexOf(i) < 0) s.wrongPicks.push(i);
      if (s.wrongPicks.length === 1) s.mistakes++;
      if (s.id === 'mystery' && s.revealClues < 3) s.revealClues++;
      EA.audio.no(); EA.render();
    }
  };
  EA.actions['game-next'] = function () {
    var s = EA.state.game; if (!s) return;
    s.i++;
    if (s.i >= s.items.length) { finishGame(s); return; }
    s.solved = false; s.wrongPicks = []; s.feedback = ''; s.revealClues = 1;
    EA.render();
  };
  EA.actions['game-clue'] = function () {
    var s = EA.state.game; if (!s || s.id !== 'mystery') return;
    s.revealClues = Math.min(3, (s.revealClues || 1) + 1); EA.audio.click(); EA.render();
  };
  EA.actions['game-match-pick'] = function (d) {
    var s = EA.state.game; if (!s || s.id !== 'match' || s.done) return;
    var i = +d.i; var t = s.tiles[i]; if (!t || s.matched.indexOf(t.pair) >= 0) return;
    if (s.selected === i) { s.selected = null; EA.render(); return; }
    if (s.selected == null) { s.selected = i; EA.audio.click(); EA.render(); return; }
    var a = s.tiles[s.selected];
    if (a.type === t.type) { s.selected = i; EA.audio.click(); EA.render(); return; }
    if (a.pair === t.pair) {
      s.matched.push(t.pair); s.score = s.matched.length; s.selected = null; s.feedback = '';
      EA.audio.ok();
      if (s.matched.length >= s.total) { finishGame(s); EA.ui.toast('🎉 همه جفت‌ها را پیدا کردی!', 'ok', 2000); return; }
      EA.render();
    } else {
      s.mistakes++; s.selected = null;
      var w1 = s.tiles[s.selected == null ? i : s.selected];
      s.feedback = 'این دو با هم جفت نیستند. دوباره امتحان کن!';
      EA.audio.no(); EA.render();
    }
  };
  EA.actions['game-token'] = function (d) {
    var s = EA.state.game; if (!s || s.id !== 'reorder' || s.solved) return;
    var it = s.items[s.i]; var ti = +d.ti; if (it.picked.some(function (p) { return p.ti === ti; })) return;
    it.picked.push({ ti: ti, t: it.tokens[ti].t, idx: it.tokens[ti].idx });
    if (it.picked.length === it.tokens.length) {
      var ok = it.picked.every(function (p, k) { return p.idx === k; });
      if (ok) { s.solved = true; s.score++; s.feedback = ''; EA.audio.ok(); EA.render(); }
      else { s.mistakes++; s.feedback = 'ترتیب کلمه‌ها درست نبود. اول کلمه‌هایی را بچین که با هم یک گروه معنی می‌سازند؛ مثلاً "The cat" یا "is playing".'; s.wrongPicks = s.wrongPicks || []; it.picked = []; EA.audio.no(); EA.render(); }
      return;
    }
    EA.audio.click(); EA.render();
  };
  EA.actions['game-undo'] = function () {
    var s = EA.state.game; if (!s || s.id !== 'reorder') return;
    s.items[s.i].picked.pop(); EA.render();
  };
  EA.actions['game-order-pick'] = function (d) {
    var s = EA.state.game; if (!s || s.id !== 'order' || s.solved) return;
    var it = s.items[s.i]; var idx = +d.idx;
    if (it.placed.some(function (x) { return x.idx === idx; })) return;
    var nextNeeded = it.placed.length;
    var step = it.bank.find(function (x) { return x.idx === idx; });
    if (idx === nextNeeded) {
      it.placed.push(step); s.feedback = '';
      EA.audio.ok();
      if (it.placed.length === it.steps.length) { s.solved = true; s.score++; EA.render(); }
      else EA.render();
    } else {
      if (!s.wrongPicks.length) s.mistakes++;
      s.wrongPicks = [s.wrongPicks.length + 1];
      s.feedback = 'این تصویر برای مرحله ' + (nextNeeded + 1) + ' زود است یا دیر. به ترتیب اتفاق‌ها فکر کن.';
      EA.audio.no(); EA.render();
    }
  };
  EA.actions['game-memory-pick'] = function (d) {
    var s = EA.state.game; if (!s || s.id !== 'memory' || s.feedback) return;
    var i = +d.i; var c = s.cards[i]; if (!c || c.matched || s.opens.indexOf(i) >= 0 || s.opens.length >= 2) return;
    s.opens.push(i); EA.audio.click();
    if (s.opens.length === 2) {
      var a = s.cards[s.opens[0]], b = s.cards[s.opens[1]];
      s.moves = (s.moves || 0) + 1;
      if (a.pair === b.pair) {
        a.matched = true; b.matched = true; s.score++; s.opens = []; EA.audio.ok();
        if (s.score >= s.total) { finishGame(s); EA.ui.toast('🎉 همه جفت‌ها را پیدا کردی!', 'ok', 2000); return; }
        EA.render();
      } else { s.mistakes++; s.feedback = 'این دو کارت جفت نبودند. دوباره به خاطر بسپار!'; EA.audio.no(); EA.render(); }
      return;
    }
    EA.render();
  };
  EA.actions['game-memory-next'] = function () {
    var s = EA.state.game; if (!s || s.id !== 'memory') return;
    s.opens = []; s.feedback = ''; EA.render();
  };

  EA.views.games = {
    render: function (params) {
      var a = params[0] || '';
      if (!a) return renderHub();
      return renderGame(a);
    }
  };
})();

