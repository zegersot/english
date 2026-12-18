/* ==== assets/js/views/spelling.js ==== */
/* بخش املا و واژگان: دفترچه کلمات اشتباه، مرور فاصله‌دار، آزمون و الگوها */
(function () {
  'use strict';
  window.EA = window.EA || {};
  EA.views = EA.views || {};
  EA.actions = EA.actions || {};
  EA.state = EA.state || {};

  function info(w) {
    return EA.DATA.wordIndex[w] || { w: w, fa: '', e: '📝' };
  }
  function back(route, label) { return '<div class="crumb-row"><button type="button" class="btn btn-ghost btn-small" data-act="nav" data-route="' + route + '">← ' + label + '</button></div>'; }
  function dueLabel(e) {
    var t = EA.store.today();
    if (e.due <= t) return 'امروز';
    return e.due;
  }
  function wordRow(e, opts) {
    opts = opts || {};
    var wi = info(e.w);
    var h = '<div class="spell-row">';
    h += '<span class="spell-emoji">' + (wi.e || '📝') + '</span>';
    h += '<span class="spell-word"><b class="en" dir="ltr">' + EA.ui.esc(e.w) + '</b><small class="fa">' + EA.ui.esc(wi.fa || '') + '</small></span>';
    h += '<span class="spell-stats">';
    if (opts.showWrong !== false) h += '<i class="spell-badge bad">✗ ' + e.wrong + ' اشتباه</i>';
    if (opts.showMastered) h += '<i class="spell-badge good">✓ یاد گرفته‌شده</i>';
    else if (e.streak) h += '<i class="spell-badge ok">' + e.streak + ' بار درست پشت سر هم</i>';
    if (!opts.showMastered) h += '<i class="spell-badge">📅 مرور: ' + dueLabel(e) + '</i>';
    h += '</span>';
    h += '<span class="spell-actions"><button type="button" class="icon-btn speak" data-act="say" data-text="' + EA.ui.attr(e.w) + '" aria-label="پخش ' + EA.ui.attr(e.w) + '">🔊</button><button type="button" class="btn btn-small btn-soft" data-act="nav" data-route="/writing/dictation?src=words&words=' + encodeURIComponent(e.w) + '">✍️ تمرین</button></span>';
    h += '</div>';
    return h;
  }

  function renderHub() {
    var st = EA.store.getState();
    var due = EA.store.dueWords(), wrong = EA.store.wrongWords(), mastered = EA.store.masteredWords(), forgotten = EA.store.forgottenWords();
    var vocabCount = EA.DATA.vocab.reduce(function (a, t) { return a + t.words.length; }, 0);
    var h = '';
    h += '<div class="page-hero card" style="--hero-color:#2A9D8F;--hero-soft:#E4F5F1"><div><span class="section-kicker">📕 املا</span><h2>کلمه‌ها را درست بنویس</h2><p>هر روز یک تمرین کوتاه. هر کلمه‌ای را که اشتباه بنویسی، خودکار در دفترچه اشتباه‌ها می‌ماند تا دوباره تمرینش کنی.</p><div class="hero-actions"><button type="button" class="btn btn-primary btn-large" data-act="nav" data-route="/writing/dictation?src=' + (due.length ? 'due' : 'daily') + '">' + (due.length ? '🔁 مرور امروز (' + due.length + ' کلمه)' : '✍️ شروع دیکته تازه') + '</button></div></div><div class="hero-guide small" aria-hidden="true"><div class="owl-bubble">اول دیکته بزن، بعد اشتباه‌ها را مرور کن!</div><div class="owl-big">🦉</div></div></div>';

    h += '<div class="spell-stats">';
    h += '<div class="spell-stat"><b>' + due.length + '</b><small>آماده مرور</small></div>';
    h += '<div class="spell-stat"><b>' + wrong.length + '</b><small>در دفترچه اشتباه</small></div>';
    h += '<div class="spell-stat"><b>' + mastered.length + '</b><small>یاد گرفته‌شده</small></div>';
    h += '</div>';

    h += '<section class="section-block spell-steps"><div class="section-heading"><div><span class="section-kicker">راهنمای امروز</span><h3>از کجا شروع کنم؟</h3></div></div><div class="spell-steps-list">';
    if (due.length) {
      h += '<div class="spell-step card"><span class="step-num">۱</span><div class="step-body"><b>مرور امروز</b><small>' + due.length + ' کلمه آماده است. با هم مرورشان کن.</small></div><button type="button" class="btn btn-primary btn-small" data-act="nav" data-route="/writing/dictation?src=due">شروع</button></div>';
    } else {
      h += '<div class="spell-step card"><span class="step-num">۱</span><div class="step-body"><b>مرور امروز</b><small>الان کلمه‌ای برای مرور نداری. اول یک دیکته تازه بزن.</small></div><button type="button" class="btn btn-primary btn-small" data-act="nav" data-route="/writing/dictation?src=daily">دیکته تازه</button></div>';
    }
    h += '<div class="spell-step card"><span class="step-num">۲</span><div class="step-body"><b>دیکته تازه</b><small>۱۲ کلمه از کلمه‌های پرکاربرد زندگی را می‌شنوی و می‌نویسی.</small></div><button type="button" class="btn btn-soft btn-small" data-act="nav" data-route="/writing/dictation?src=daily">شروع</button></div>';
    h += '<div class="spell-step card"><span class="step-num">۳</span><div class="step-body"><b>دفترچه اشتباه‌ها</b><small>' + (wrong.length ? wrong.length + ' کلمه اینجاست. فقط همین‌ها را تمرین کن.' : 'هنوز خالی است. هر کلمه‌ای را اشتباه بنویسی، اینجا می‌آید.') + '</small></div>' + (wrong.length ? '<button type="button" class="btn btn-soft btn-small" data-act="nav" data-route="/spelling/wrong">دیدن</button>' : '') + '</div>';
    h += '<div class="spell-step card"><span class="step-num">۴</span><div class="step-body"><b>آزمون دوره‌ای</b><small>۱۲ کلمه؛ ببین بعد از چند روز چه چیزهایی یادت مانده. بهترین نتیجه: ' + (st.spelling.examBest || 0) + '٪</small></div><button type="button" class="btn btn-soft btn-small" data-act="nav" data-route="/spelling/test">شروع</button></div>';
    h += '</div></section>';

    h += '<section class="section-block"><div class="section-heading"><div><span class="section-kicker">تمرین‌های بیشتر</span><h3>بیشتر تمرین کن</h3></div></div><div class="spell-more-links">';
    h += '<button type="button" class="spell-link card" data-act="nav" data-route="/spelling/confused"><span>👯 کلمه‌های شبیه هم</span><small>' + EA.DATA.confusedWords.length + ' جمله</small></button>';
    h += '<button type="button" class="spell-link card" data-act="nav" data-route="/spelling/patterns"><span>🧩 الگوهای املایی</span><small>' + EA.DATA.spellingPatterns.length + ' الگو</small></button>';
    h += '<button type="button" class="spell-link card" data-act="nav" data-route="/spelling/mastered"><span>🏅 یادگرفته‌ها</span><small>' + mastered.length + ' کلمه</small></button>';
    h += '<button type="button" class="spell-link card" data-act="nav" data-route="/spelling/forgotten"><span>🧠 فراموش‌شده‌ها</span><small>' + forgotten.length + ' کلمه</small></button>';
    h += '<button type="button" class="spell-link card" data-act="nav" data-route="/vocab"><span>🧠 بانک واژگان</span><small>' + vocabCount + ' کلمه</small></button>';
    h += '</div></section>';
    return h;
  }

  function listPage(kind) {
    var h = back('/spelling', 'املا');
    if (kind === 'wrong') {
      var wrong = EA.store.wrongWords();
      h += '<div class="section-heading"><div><span class="section-kicker">📕 دفترچه کلمات اشتباه</span><h3>کلمه‌هایی که باید بیشتر تمرین شوند</h3></div>' + (wrong.length ? '<button type="button" class="btn btn-primary" data-act="nav" data-route="/writing/dictation?src=wrong">✍️ تمرین همه</button>' : '') + '</div>';
      if (!wrong.length) h += '<div class="empty-state card"><div class="empty-emoji">🎉</div><b>هنوز هیچ کلمه اشتباهی نداری!</b><p class="fa">یک دیکته یا تمرین کلمه انجام بده. هر کلمه‌ای که اشتباه نوشتی، خودکار همین‌جا ذخیره می‌شود.</p><button type="button" class="btn btn-primary" data-act="nav" data-route="/writing/dictation?src=daily">🎧 شروع دیکته</button></div>';
      else {
        h += '<p class="lead-fa">این کلمه‌ها را اشتباه نوشته‌ای. روی «تمرین» هر کلمه بزن تا همان را جداگانه بنویسی، یا همه را با هم تمرین کن. کلمه‌ای که ۴ بار پشت سر هم درست نوشته شود، از این دفترچه بیرون می‌رود.</p>';
        h += '<div class="spell-list card">' + wrong.map(function (e) { return wordRow(e); }).join('') + '</div>';
      }
    } else if (kind === 'mastered') {
      var ms = EA.store.masteredWords();
      h += '<div class="section-heading"><div><span class="section-kicker">🏅 کلمه‌های یادگرفته‌شده</span><h3>کلمه‌هایی که خوب یاد گرفتی</h3></div><span class="level-count">' + ms.length + ' کلمه</span></div>';
      if (!ms.length) h += '<div class="empty-state card"><div class="empty-emoji">🌱</div><b>هنوز کلمه‌ای یادگرفته‌شده نشده.</b><p class="fa">هر کلمه ۴ بار درست نوشته شود، اینجا جایزه می‌گیرد. با مرور روزانه شروع کن.</p><button type="button" class="btn btn-primary" data-act="nav" data-route="/writing/dictation?src=daily">شروع تمرین</button></div>';
      else h += '<div class="spell-list card">' + ms.map(function (e) { return wordRow(e, { showMastered: true, showWrong: false }); }).join('') + '</div>';
    } else if (kind === 'forgotten') {
      var fs = EA.store.forgottenWords();
      h += '<div class="section-heading"><div><span class="section-kicker">🧠 کلمه‌های فراموش‌شده</span><h3>این کلمه‌ها را دوباره محکم کن</h3></div>' + (fs.length ? '<button type="button" class="btn btn-primary" data-act="nav" data-route="/writing/dictation?src=forgotten">تمرین همه</button>' : '') + '</div>';
      if (!fs.length) h += '<div class="empty-state card"><div class="empty-emoji">💪</div><b>فعلاً کلمه فراموش‌شده‌ای نداری.</b><p class="fa">اگر کلمه‌ای چند بار از یادت برود، اینجا نشان داده می‌شود تا دوباره تمرینش کنی.</p><button type="button" class="btn btn-primary" data-act="nav" data-route="/spelling">بازگشت به املا</button></div>';
      else h += '<p class="lead-fa">این کلمه‌ها را بیش از یک بار اشتباه نوشته‌ای یا از یاد برده‌ای. با هم تمرینشان کن.</p><div class="spell-list card">' + fs.map(function (e) { return wordRow(e); }).join('') + '</div>';
    } else if (kind === 'test') {
      var st = EA.store.getState();
      var wrong = EA.store.wrongWords();
      h += '<div class="result-card card test-intro"><div class="result-emoji">📝</div><h2>آزمون دوره‌ای املا</h2><p class="fa">در این آزمون ۱۲ کلمه می‌شنوی و می‌نویسی. اگر کلمه‌های سختی در دفترچه اشتباه داشته باشی، بیشترشان در آزمون می‌آیند. هر کلمه را می‌توانی چند بار بشنوی. نگران نباش؛ این آزمون برای این است که بفهمیم چه چیزی را باید بیشتر تمرین کنی.</p><div class="test-facts"><span>🎧 ۱۲ کلمه</span><span>🏅 بهترین نتیجه: ' + (st.spelling.examBest || 0) + '٪</span><span>📕 ' + wrong.length + ' کلمه در دفترچه اشتباه</span></div><div class="modal-actions"><button type="button" class="btn btn-primary btn-large" data-act="nav" data-route="/writing/dictation?src=exam">🚀 شروع آزمون</button><button type="button" class="btn btn-ghost" data-act="nav" data-route="/spelling">بازگشت</button></div><small class="fa small-note">آزمون را می‌توانی هر وقت خواستی تکرار کنی؛ نتیجه بهتر جایگزین قبلی می‌شود.</small></div>';
    }
    return h;
  }

  /* confused words quiz */
  function ensureQuiz() {
    var q = EA.state.spellingQuiz;
    if (q && !q.done) return q;
    var pool = EA.store.pickFresh(EA.DATA.confusedWords, 10, function (item) { return item.sentence; }, 'seenSentences').map(function (item) {
      var opts = EA.ui.shuffle([item.a, item.b]);
      return Object.assign({}, item, { opts: opts });
    });
    q = { pool: pool, i: 0, picked: [], attempts: 0, firstTry: true, answered: false, score: 0, results: [], newly: null, done: false, feedback: '' };
    EA.state.spellingQuiz = q;
    return q;
  }
  function renderConfused() {
    var q = ensureQuiz();
    var h = back('/spelling', 'املا');
    h += '<div class="session-top"><div><span class="section-kicker">👯 کلمه‌های شبیه هم</span><h3>کلمه درست را در جمله پیدا کن</h3></div><span class="session-count">' + Math.min(q.i + 1, q.pool.length) + ' از ' + q.pool.length + '</span></div>';
    if (q.done) {
      var stars = q.score >= q.pool.length - 1 ? 3 : q.score >= q.pool.length / 2 ? 2 : 1;
      h += '<div class="result-card card"><div class="result-emoji">' + (stars === 3 ? '🏆' : stars === 2 ? '🎖️' : '💪') + '</div><h2>' + (stars === 3 ? 'عالی! تفاوت کلمه‌ها را خوب تشخیص می‌دهی!' : 'خوب بود! این کلمه‌ها را دوباره مرور کن.') + '</h2><div class="result-score">' + q.score + ' از ' + q.pool.length + ' جمله از تلاش اول درست</div><div class="result-stars">' + EA.ui.starsText(stars) + '</div><div class="modal-actions"><button type="button" class="btn btn-primary btn-large" data-act="confused-again">🔄 یک دور دیگر</button><button type="button" class="btn btn-ghost" data-act="nav" data-route="/spelling">بازگشت به املا</button></div></div>';
      return h;
    }
    var it = q.pool[q.i];
    var parts = it.sentence.split('___');
    h += '<div class="bar session-bar"><i style="width:' + Math.round(q.i / q.pool.length * 100) + '%;background:#2A9D8F"></i></div>';
    h += '<div class="confused-card card"><span class="confused-kicker">جمله را بخوان و جای خالی را پر کن</span>';
    h += '<div class="confused-sentence en" dir="ltr">' + EA.ui.esc(parts[0]) + '<span class="blank-word">___</span>' + EA.ui.esc(parts[1] || '') + '</div>';
    h += '<div class="choose-options two">' + it.opts.map(function (op) {
      var cls = 'quiz-option en';
      if (q.answered && op === it.answer) cls += ' good';
      if (q.picked.indexOf(op) >= 0) cls += ' bad';
      return '<button type="button" class="' + cls + '" dir="ltr" data-act="confused-pick" data-choice="' + EA.ui.attr(op) + '"' + (q.answered || q.picked.indexOf(op) >= 0 ? ' disabled' : '') + '><b>' + EA.ui.esc(op) + '</b><small class="fa">' + EA.ui.esc(op === it.a ? it.faA : it.faB) + '</small></button>';
    }).join('') + '</div>';
    if (q.answered) {
      h += '<div class="comp-feedback good"><b>✅ درست است!</b> ' + EA.ui.esc(it.explain) + '</div>';
      h += '<div class="center-row"><button type="button" class="btn btn-primary btn-large" data-act="confused-next">' + (q.i + 1 >= q.pool.length ? 'دیدن نتیجه 🏁' : 'جمله بعدی ←') + '</button><button type="button" class="btn btn-ghost" data-act="say" data-text="' + EA.ui.attr(it.sentence.replace('___', it.answer)) + '">🔊 شنیدن جمله کامل</button></div>';
    } else if (q.picked.length) {
      h += '<div class="comp-feedback bad">این کلمه در این جمله درست نیست. به معنی جمله فکر کن و دوباره انتخاب کن. اگر خواستی، جمله را بشنو.</div><div class="center-row"><button type="button" class="btn btn-ghost" data-act="say" data-text="' + EA.ui.attr(it.sentence.replace('___', it.answer)) + '">🔊 شنیدن جمله</button></div>';
    }
    h += '</div>';
    return h;
  }
  EA.actions['confused-pick'] = function (d) {
    var q = EA.state.spellingQuiz; if (!q || q.done || q.answered) return;
    var it = q.pool[q.i]; var choice = d.choice;
    if (choice === it.answer) {
      q.answered = true;
      var firstTry = q.firstTry;
      if (firstTry) EA.store.recordSpelling(it.answer, true);
      if (firstTry) q.score++;
      q.results.push(firstTry);
      q.newly = EA.store.complete({ task: 'spelling', type: 'spelling', label: 'تفاوت کلمه‌های مشابه: ' + it.answer, stars: firstTry ? 2 : 1, icon: '👯' });
      EA.audio.ok(); EA.render(); EA.ui.celebrate(q.newly, { always: true, small: true });
    } else {
      if (q.picked.indexOf(choice) < 0) q.picked.push(choice);
      if (q.attempts === 0) { EA.store.recordSpelling(it.answer, false); }
      q.firstTry = false; q.attempts++; EA.audio.no(); EA.render();
    }
  };
  EA.actions['confused-next'] = function () {
    var q = EA.state.spellingQuiz; if (!q) return;
    q.i++;
    if (q.i >= q.pool.length) { q.done = true; EA.render(); EA.ui.celebrate([], { always: true, small: true }); return; }
    q.picked = []; q.attempts = 0; q.firstTry = true; q.answered = false; EA.render();
  };
  EA.actions['confused-again'] = function () { EA.state.spellingQuiz = null; EA.render(); };

  /* spelling patterns */
  function patternWords(p) { return p.examples.filter(function (w) { return !!EA.DATA.wordIndex[w]; }); }
  function renderPatterns() {
    var h = back('/spelling', 'املا');
    h += '<div class="section-heading"><div><span class="section-kicker">🧩 الگوهای املایی</span><h3>قاعده‌های نوشتن کلمه‌های انگلیسی</h3></div><span class="level-count">' + EA.DATA.spellingPatterns.length + ' الگو</span></div>';
    h += '<p class="lead-fa">بعضی صداها با چند حرف نوشته می‌شوند. وقتی الگو را بشناسی، نوشتن کلمه‌های جدید راحت‌تر می‌شود. روی هر الگو بزن تا قاعده، مثال‌ها و تمرین دیکته‌اش را ببینی.</p>';
    h += '<div class="pattern-grid big">';
    EA.DATA.spellingPatterns.forEach(function (p) {
      h += '<button type="button" class="pattern-card card" data-act="nav" data-route="/spelling/patterns/' + p.id + '"><b>' + EA.ui.esc(p.title) + '</b><small class="en" dir="ltr">' + EA.ui.esc(p.examples.slice(0, 5).join(' · ')) + '</small><span class="pattern-arrow">←</span></button>';
    });
    h += '</div>';
    return h;
  }
  function renderPattern(id) {
    var p = EA.DATA.spellingPatterns.find(function (x) { return x.id === id; });
    if (!p) return back('/spelling/patterns', 'الگوها') + '<div class="empty-state card">الگو پیدا نشد.</div>';
    var ws = patternWords(p);
    var h = back('/spelling/patterns', 'همه الگوها');
    h += '<div class="pattern-detail card"><span class="section-kicker">🧩 الگوی املایی</span><h2>' + EA.ui.esc(p.title) + '</h2><div class="p-rule fa"><b>قاعده:</b> ' + EA.ui.esc(p.rule) + '</div><div class="tip-box">👀 <b>دقت کن:</b> ' + EA.ui.esc(p.look) + '</div>';
    h += '<h4>کلمه‌های نمونه (برای شنیدن روی هر کدام بزن):</h4><div class="pattern-examples">' + p.examples.map(function (w) {
      var wi = info(w);
      return '<button type="button" class="pattern-word-btn" data-act="say" data-text="' + EA.ui.attr(w) + '"><span class="en" dir="ltr">' + EA.ui.esc(w) + '</span>' + (EA.DATA.wordIndex[w] ? '<small class="fa">' + EA.ui.esc(wi.fa || '') + '</small>' : '') + '<i>🔊</i></button>';
    }).join('') + '</div>';
    if (ws.length) h += '<div class="center-row"><button type="button" class="btn btn-primary btn-large" data-act="nav" data-route="/writing/dictation?src=words&words=' + encodeURIComponent(ws.slice(0, 12).join(',')) + '">🎧 دیکته این کلمه‌ها (' + Math.min(12, ws.length) + ' کلمه)</button><button type="button" class="btn btn-accent" data-act="nav" data-route="/spelling/patterns">الگوهای دیگر</button></div>';
    else h += '<p class="fa small-note">از این کلمه‌ها برای تمرین نوشتن استفاده کن: با انگشت روی هوا یا روی کاغذ بنویس و بلند بخوان.</p>';
    h += '</div>';
    var others = EA.DATA.spellingPatterns.filter(function (x) { return x.id !== id; }).slice(0, 5);
    h += '<div class="section-block"><h4 class="fa">الگوهای دیگر را هم ببین:</h4><div class="chip-row">' + others.map(function (o) { return '<button type="button" class="chip-btn" data-act="nav" data-route="/spelling/patterns/' + o.id + '">' + EA.ui.esc(o.title) + '</button>'; }).join('') + '</div></div>';
    return h;
  }

  EA.views.spelling = {
    render: function (params) {
      var a = params[0] || '', b = params[1] || '';
      if (!a) return renderHub();
      if (a === 'wrong' || a === 'mastered' || a === 'forgotten' || a === 'test') return listPage(a);
      if (a === 'confused') return renderConfused();
      if (a === 'patterns') return b ? renderPattern(b) : renderPatterns();
      return renderHub();
    }
  };
})();


/* ==== assets/js/views/vocab.js ==== */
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

