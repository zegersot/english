/* بخش آموزش خواندن: مسیر مرحله‌ای، تمرین هر مورد، تمرین سریع و پاراگراف */
(function () {
  'use strict';
  window.EA = window.EA || {};
  EA.views = EA.views || {};
  EA.actions = EA.actions || {};
  EA.state = EA.state || {};
  EA.state.reading = EA.state.reading || {};

  function data() { return EA.DATA; }
  function stage(id) { return data().readingStages.find(function (s) { return s.id === id; }); }
  function stageIndex(id) { return data().readingStages.findIndex(function (s) { return s.id === id; }); }
  function encodeId(id) { return encodeURIComponent(String(id)); }
  function mc(correct, pool, n) {
    n = n || 4;
    var opts = [correct];
    EA.ui.shuffle(pool).forEach(function (x) { if (opts.length < n && opts.indexOf(x) < 0) opts.push(x); });
    return { options: EA.ui.shuffle(opts), answer: opts.indexOf(correct) };
  }
  function pickQuiz(list, n, keyFn) { return EA.store.pickFreshReading(list, n, keyFn); }
  function ensureQuiz(stageId) {
    var q = EA.state.reading.quiz;
    if (!q || q.stageId !== stageId) { q = buildQuiz(stageId); EA.state.reading.quiz = q; }
    return q;
  }
  function buildQuiz(stageId) {
    var D = data(); var qs = [];
    if (stageId === 'letters') {
      pickQuiz(D.letters, 10, function (x) { return x.id; }).forEach(function (l) {
        var m = mc(l.word, D.letters.map(function (x) { return x.word; }), 4);
        qs.push({ intro: '🔤 ' + l.upper + l.lower, q: 'کدام کلمه با این حرف شروع می‌شود؟', options: m.options, answer: m.answer, note: l.fa });
      });
    } else if (stageId === 'blend' || stageId === 'cvc') {
      var list = stageId === 'blend' ? D.blendWords : D.cvcWords;
      pickQuiz(list, 10, function (x) { return x.w; }).forEach(function (w) {
        var m = mc(w.w, list.map(function (x) { return x.w; }), 4);
        qs.push({ chips: w.s, q: 'این صداها چه کلمه‌ای می‌سازند؟', options: m.options, answer: m.answer, note: w.e + ' ' + w.fa });
      });
    } else if (stageId === 'digraphs') {
      var pool = []; D.digraphs.forEach(function (d) { d.words.forEach(function (w) { pool.push(w); }); });
      pickQuiz(D.digraphs, 10, function (x) { return x.id; }).forEach(function (d) {
        var m = mc(d.word, pool, 4);
        qs.push({ intro: d.display, q: 'کدام کلمه صدای «' + d.sound + '» را دارد؟', options: m.options, answer: m.answer, note: d.emoji + ' ' + d.fa });
      });
    } else if (stageId === 'tricky') {
      pickQuiz(D.trickyWords, 10, function (x) { return x.w; }).forEach(function (t) {
        var m = mc(t.w, D.trickyWords.map(function (x) { return x.w; }), 4);
        qs.push({ q: 'کدام کلمه معنی «' + t.fa + '» را دارد؟', options: m.options, answer: m.answer });
      });
    } else if (stageId === 'phrases') {
      pickQuiz(D.phrases, 10, function (x) { return x.id; }).forEach(function (p) {
        var m = mc(p.fa, D.phrases.map(function (x) { return x.fa; }), 4);
        qs.push({ intro: p.emoji, q: 'معنی این عبارت چیست؟', big: p.text, options: m.options, answer: m.answer });
      });
    } else if (stageId === 'sentences') {
      var emojis = D.sentences.map(function (s) { return s.emoji; }).filter(function (e, i, a) { return a.indexOf(e) === i; });
      pickQuiz(D.sentences, 10, function (x) { return x.id; }).forEach(function (s) {
        var m = mc(s.emoji, emojis, 4);
        qs.push({ q: 'این جمله درباره کدام تصویر است؟', big: s.text, options: m.options, answer: m.answer });
      });
    } else return null;
    if (!qs.length) return null;
    return { stageId: stageId, qs: qs, i: 0, score: 0, answered: null, correct: false, done: false, newly: null, session: Date.now() };
  }

  function itemTitle(stageId, id) {
    var D = data();
    if (stageId === 'letters') { var l = D.letters.find(function (x) { return x.id === id; }); return l ? l.upper + l.lower + ' — ' + l.word : id; }
    if (stageId === 'blend') { var b = D.blendWords.find(function (x) { return x.w === id; }); return b ? b.w + ' ' + b.emoji : id; }
    if (stageId === 'cvc') { var c = D.cvcWords.find(function (x) { return x.w === id; }); return c ? c.w + ' ' + c.emoji : id; }
    if (stageId === 'digraphs') { var d = D.digraphs.find(function (x) { return x.id === id; }); return d ? d.display + ' — ' + d.word : id; }
    if (stageId === 'tricky') { var t = D.trickyWords.find(function (x) { return x.w === id; }); return t ? t.w + ' — ' + t.fa : id; }
    if (stageId === 'phrases') { var p = D.phrases.find(function (x) { return x.id === id; }); return p ? p.text : id; }
    if (stageId === 'sentences') { var s = D.sentences.find(function (x) { return x.id === id; }); return s ? s.text : id; }
    if (stageId === 'paragraphs') { var g = D.passages.find(function (x) { return x.id === id; }); return g ? g.titleFa : id; }
    if (stageId === 'stories') { var st = D.stories.find(function (x) { return x.id === id; }); return st ? st.titleFa : id; }
    return id;
  }
  function itemSub(stageId, id) {
    var D = data();
    if (stageId === 'letters') { var l = D.letters.find(function (x) { return x.id === id; }); return l ? l.emoji + ' ' + l.fa : ''; }
    if (stageId === 'blend') { var b = D.blendWords.find(function (x) { return x.w === id; }); return b ? b.fa : ''; }
    if (stageId === 'cvc') { var c = D.cvcWords.find(function (x) { return x.w === id; }); return c ? c.fa : ''; }
    if (stageId === 'digraphs') { var d = D.digraphs.find(function (x) { return x.id === id; }); return d ? d.sound + ' · ' + d.fa : ''; }
    if (stageId === 'tricky') { var t = D.trickyWords.find(function (x) { return x.w === id; }); return t ? t.fa : ''; }
    if (stageId === 'phrases') { var p = D.phrases.find(function (x) { return x.id === id; }); return p ? p.fa : ''; }
    if (stageId === 'sentences') { var s = D.sentences.find(function (x) { return x.id === id; }); return s ? s.fa : ''; }
    if (stageId === 'paragraphs') { var g = D.passages.find(function (x) { return x.id === id; }); return g ? g.title + ' · ' + g.emoji : ''; }
    if (stageId === 'stories') { var st = D.stories.find(function (x) { return x.id === id; }); return st ? st.title : ''; }
    return '';
  }
  function nextItem(stageId, id) {
    var ids = EA.store.stageIds(stageId);
    var i = ids.indexOf(id);
    for (var k = i + 1; k < ids.length; k++) if (!EA.store.isReadingDone(stageId, ids[k])) return ids[k];
    for (var j = 0; j < ids.length; j++) if (!EA.store.isReadingDone(stageId, ids[j])) return ids[j];
    return null;
  }

  /* ---------- reading home ---------- */
  function renderHome() {
    var D = data();
    var total = 0, done = 0;
    D.readingStages.forEach(function (st) { var s = EA.store.stageStats(st.id); total += s.total; done += s.done; });
    var overall = total ? Math.round(done / total * 100) : 0;
    var next = EA.store.nextReading();
    var h = '';
    h += '<div class="page-hero card" style="--hero-color:#3E8EDE;--hero-soft:#E8F2FD">';
    h += '<div><span class="section-kicker">📖 آموزش خواندن</span><h2>از صدا تا داستان، قدم‌به‌قدم</h2><p>اول صداها را می‌شناسی، بعد کلمه می‌سازی، بعد جمله و پاراگراف می‌خوانی و در آخر داستان‌های کامل را با لذت می‌خوانی. هر مرحله با تمرین باز می‌شود.</p>';
    h += '<div class="hero-actions"><button type="button" class="btn btn-primary btn-large" data-act="nav" data-route="' + EA.ui.attr(next.allDone ? '/reading/letters' : (next.stage.id === 'stories' ? '/reading/stories' : '/reading/' + next.stage.id + '/' + encodeId(next.itemId))) + '">' + (next.allDone ? '🔄 مرور از اول' : '▶️ ادامه: ' + next.stage.title) + '</button><button type="button" class="btn btn-ghost" data-act="nav" data-route="/stories">📚 رفتن به داستان‌ها</button></div></div>';
    h += '<div class="hero-stat"><div class="ring" style="--p:' + overall + '"><span>' + overall + '٪</span></div><small>' + done + ' از ' + total + ' تمرین</small></div>';
    h += '</div>';

    h += '<div class="section-heading"><div><span class="section-kicker">🪜 مسیر یادگیری</span><h3>مرحله‌های خواندن</h3></div><span class="hint-text">همه مرحله‌ها باز هستند؛ از هر کجا که خواستی شروع کن.</span></div>';
    h += '<div class="stage-list">';
    D.readingStages.forEach(function (st, i) {
      var s = EA.store.stageStats(st.id);
      var cls = 'stage-card' + (s.pct === 100 ? ' complete' : '');
      h += '<button type="button" class="' + cls + '" data-act="nav" data-route="/reading/' + st.id + '" style="--stage-color:' + st.color + ';--stage-soft:' + st.soft + ';animation-delay:' + (i * 45) + 'ms">';
      h += '<span class="stage-no">' + (s.pct === 100 ? '✓' : (i + 1)) + '</span>';
      h += '<span class="stage-icon">' + st.icon + '</span>';
      h += '<span class="stage-info"><b>' + st.title + '</b><small>' + st.sub + '</small><span class="bar"><i style="width:' + s.pct + '%;background:' + st.color + '"></i></span><span class="stage-meta">' + st.desc + '</span></span>';
      h += '<span class="stage-side">' + (s.unlocked ? '<b>' + s.pct + '٪</b><small>' + s.done + '/' + s.total + '</small>' : '<span class="lock-badge">🔒 قفل</span><small>' + (prev ? '۶۰٪ از «' + prev.title + '»' : '') + '</small>') + '</span>';
      h += '</button>';
    });
    h += '</div>';
    return h;
  }

  /* ---------- stage page ---------- */
  function renderStage(stageId, query) {
    var st = stage(stageId);
    if (!st) return '<div class="empty-state">مرحله پیدا نشد. <button class="btn btn-primary" data-act="nav" data-route="/reading">بازگشت</button></div>';
    if (query && query.quiz === '1' && ['letters', 'blend', 'cvc', 'digraphs', 'tricky', 'phrases', 'sentences'].indexOf(stageId) >= 0) return renderQuiz(stageId);
    var s = EA.store.stageStats(stageId);
    var idx = stageIndex(stageId);
    var prev = idx > 0 ? data().readingStages[idx - 1] : null;
    var nextSt = idx < data().readingStages.length - 1 ? data().readingStages[idx + 1] : null;
    var h = '';
    h += '<div class="crumb-row"><button type="button" class="btn btn-ghost btn-small" data-act="nav" data-route="/reading">← همه مراحل</button></div>';
    h += '<div class="stage-hero card" style="--stage-color:' + st.color + ';--stage-soft:' + st.soft + '">';
    h += '<div class="stage-hero-icon">' + st.icon + '</div><div class="stage-hero-copy"><span class="section-kicker">مرحله ' + (idx + 1) + ' از ' + data().readingStages.length + '</span><h2>' + st.title + ' <small>' + st.sub + '</small></h2><p>' + st.desc + '</p>';
    h += '<div class="mini-progress"><div class="mini-progress-label"><span>پیشرفت این مرحله</span><b>' + s.pct + '٪</b></div><div class="bar"><i style="width:' + s.pct + '%;background:' + st.color + '"></i></div></div>';
    h += '<div class="stage-hero-actions">';
    if (s.unlocked) {
      var nextId = EA.store.stageIds(stageId).find(function (id) { return !EA.store.isReadingDone(stageId, id); });
      if (nextId && stageId !== 'stories') h += '<button type="button" class="btn btn-primary" data-act="nav" data-route="/reading/' + stageId + '/' + encodeId(nextId) + '">▶️ ادامه این مرحله</button>';
      if (stageId !== 'stories' && stageId !== 'paragraphs') h += '<button type="button" class="btn btn-accent" data-act="read-quiz-start" data-stage="' + stageId + '">🎯 تمرین سریع (۱۰ سؤال)</button>';
      if (stageId === 'stories') h += '<button type="button" class="btn btn-primary" data-act="nav" data-route="/stories">📚 دیدن همه داستان‌ها</button>';
      if (stageId === 'paragraphs') h += '<button type="button" class="btn btn-primary" data-act="nav" data-route="/reading/paragraphs/' + encodeId(EA.store.stageIds('paragraphs').find(function (id) { return !EA.store.isReadingDone('paragraphs', id); }) || 'pg1') + '">▶️ خواندن پاراگراف</button>';
      var q = EA.store.getState().reading.quizzes[stageId];
      if (q && typeof q === 'object') h += '<span class="best-chip">🏅 بهترین تمرین سریع: ' + q.score + ' از ' + q.total + '</span>';
    }
    h += '</div></div></div>';

    if (!s.unlocked) {
      var ps = prev ? EA.store.stageStats(prev.id) : { pct: 0 };
      h += '<div class="lock-panel card"><div class="lock-emoji">🔒</div><h3>این مرحله هنوز باز نشده است</h3><p>برای باز شدن «' + st.title + '» باید حداقل <b>۶۰٪</b> از مرحله قبل («' + (prev ? prev.title : '') + '») را کامل کنی. الان <b>' + ps.pct + '٪</b> آن را انجام داده‌ای.</p><button type="button" class="btn btn-primary btn-large" data-act="nav" data-route="/reading/' + (prev ? prev.id : 'letters') + '">🚀 رفتن به مرحله قبل</button></div>';
      return h;
    }

    if (stageId === 'stories') {
      h += '<div class="story-grid compact">';
      data().stories.forEach(function (s2) {
        var done = EA.store.isReadingDone('stories', s2.id);
        h += '<button type="button" class="story-card' + (done ? ' done' : '') + '" data-act="nav" data-route="/stories/' + s2.id + '" style="--story-color:' + levelColor(s2.level) + '">';
        h += '<span class="story-emoji">' + s2.emoji + '</span><span class="story-info"><b>' + EA.ui.esc(s2.titleFa) + '</b><small class="en" dir="ltr">' + EA.ui.esc(s2.title) + '</small><span class="story-tags"><i>' + levelName(s2.level) + '</i><i>' + s2.minutes + ' دقیقه</i>' + (done ? '<i class="tag-done">✓ خوانده شد</i>' : '') + '</span></span></button>';
      });
      h += '</div>';
      return h;
    }

    if (stageId === 'paragraphs') {
      h += '<div class="item-grid">';
      data().passages.forEach(function (p) {
        var done = EA.store.isReadingDone('paragraphs', p.id);
        h += '<button type="button" class="item-card' + (done ? ' done' : '') + '" data-act="nav" data-route="/reading/paragraphs/' + encodeId(p.id) + '"><span class="item-emoji">' + p.emoji + '</span><span class="item-text"><b class="en" dir="ltr">' + EA.ui.esc(p.title) + '</b><small>' + EA.ui.esc(p.faTitle) + ' · ' + p.sentences.length + ' جمله</small></span><span class="item-state">' + (done ? '✓' : '←') + '</span></button>';
      });
      h += '</div>';
      if (nextSt) h += '<div class="next-stage-hint card"><span>بعد از پاراگراف‌ها نوبت چیست؟</span><b>' + nextSt.icon + ' ' + nextSt.title + '</b><button type="button" class="btn btn-primary" data-act="nav" data-route="/reading/' + nextSt.id + '">دیدن مرحله بعد ←</button></div>';
      return h;
    }

    /* generic item list */
    var items = dataForStage(stageId);
    h += '<div class="item-grid">';
    items.forEach(function (it) {
      var done = EA.store.isReadingDone(stageId, it.id);
      h += '<button type="button" class="item-card' + (done ? ' done' : '') + '" data-act="nav" data-route="/reading/' + stageId + '/' + encodeId(it.id) + '" style="--stage-color:' + st.color + ';--stage-soft:' + st.soft + '">';
      h += '<span class="item-emoji">' + (it.emoji || '🔤') + '</span><span class="item-text">' + it.main + '<small>' + it.sub + '</small></span><span class="item-state">' + (done ? '✓' : '←') + '</span></button>';
    });
    h += '</div>';
    if (s.pct === 100 && nextSt) {
      var ns = EA.store.stageStats(nextSt.id);
      h += '<div class="next-stage-hint card"><span>این مرحله را کامل کردی! 🎉</span><b>' + nextSt.icon + ' ' + nextSt.title + '</b><button type="button" class="btn btn-primary" data-act="nav" data-route="/reading/' + nextSt.id + '">' + (ns.unlocked ? 'شروع مرحله بعد ←' : 'دیدن مرحله بعد ←') + '</button></div>';
    }
    return h;
  }

  function dataForStage(stageId) {
    var D = data(); var out = [];
    if (stageId === 'letters') D.letters.forEach(function (l) { out.push({ id: l.id, emoji: l.emoji, main: '<b class="en" dir="ltr">' + l.upper + ' ' + l.lower + '</b>', sub: l.word + ' · ' + l.fa }); });
    else if (stageId === 'blend') D.blendWords.forEach(function (w) { out.push({ id: w.w, emoji: w.emoji, main: '<b class="en" dir="ltr">' + w.w + '</b><span class="chips-mini">' + w.s.join(' · ') + '</span>', sub: w.fa }); });
    else if (stageId === 'cvc') D.cvcWords.forEach(function (w) { out.push({ id: w.w, emoji: w.emoji, main: '<b class="en" dir="ltr">' + w.w + '</b>', sub: w.fa }); });
    else if (stageId === 'digraphs') D.digraphs.forEach(function (d) { out.push({ id: d.id, emoji: d.emoji, main: '<b class="en" dir="ltr">' + d.display + '</b>', sub: d.sound + ' · ' + d.word }); });
    else if (stageId === 'tricky') D.trickyWords.forEach(function (t) { out.push({ id: t.w, emoji: '⭐', main: '<b class="en" dir="ltr">' + t.w + '</b>', sub: t.fa }); });
    else if (stageId === 'phrases') D.phrases.forEach(function (p) { out.push({ id: p.id, emoji: p.emoji, main: '<b class="en" dir="ltr">' + p.text + '</b>', sub: p.fa }); });
    else if (stageId === 'chants') D.chants.forEach(function (c) { out.push({ id: c.id, emoji: c.emoji, main: '<b class="en" dir="ltr">' + c.text + '</b>', sub: c.fa }); });
    else if (stageId === 'sentences') D.sentences.forEach(function (s) { out.push({ id: s.id, emoji: s.emoji, main: '<b class="en" dir="ltr">' + s.text + '</b>', sub: s.fa }); });
    return out;
  }

  function levelName(lv) { return lv === 1 ? 'آسان' : lv === 2 ? 'متوسط' : 'پیشرفته'; }
  function levelColor(lv) { return lv === 1 ? '#2A9D8F' : lv === 2 ? '#E08A2E' : '#7C5CE0'; }

  /* ---------- item page ---------- */
  function renderItem(stageId, itemId) {
    var st = stage(stageId);
    if (!st) return '<div class="empty-state">مورد پیدا نشد.</div>';
    if (stageId === 'paragraphs') return renderParagraph(itemId);
    if (stageId === 'stories') {
      var story = data().stories.find(function (s) { return s.id === itemId; });
      if (!story) return '<div class="empty-state">داستان پیدا نشد.</div>';
      return '<div class="card center-card"><div class="big-emoji">' + story.emoji + '</div><h2>' + EA.ui.esc(story.titleFa) + '</h2><p class="en" dir="ltr">' + EA.ui.esc(story.title) + '</p><button type="button" class="btn btn-primary btn-large" data-act="nav" data-route="/stories/' + story.id + '">📚 باز کردن داستان</button></div>';
    }
    var D = data(); var done = EA.store.isReadingDone(stageId, itemId);
    var nextId = nextItem(stageId, itemId);
    var h = '';
    h += '<div class="crumb-row"><button type="button" class="btn btn-ghost btn-small" data-act="nav" data-route="/reading/' + stageId + '">← ' + st.title + '</button><span class="crumb-progress">' + EA.store.stageStats(stageId).done + '/' + EA.store.stageStats(stageId).total + '</span></div>';

    if (stageId === 'letters') {
      var l = D.letters.find(function (x) { return x.id === itemId; });
      if (!l) return missing();
      h += '<div class="learn-card card" style="--stage-color:' + st.color + ';--stage-soft:' + st.soft + '">';
      h += '<div class="learn-top"><span class="big-letter en" dir="ltr">' + l.upper + ' ' + l.lower + '</span><span class="learn-emoji">' + l.emoji + '</span></div>';
      h += '<div class="learn-word"><span class="en" dir="ltr">' + l.word + '</span><span class="fa">' + l.fa + '</span></div>';
      h += '<div class="learn-actions"><button type="button" class="btn btn-primary" data-act="say" data-text="' + EA.ui.attr(l.upper) + '">🔊 نام حرف</button><button type="button" class="btn btn-accent" data-act="say" data-text="' + EA.ui.attr(l.word) + '">🔊 ' + l.word + '</button><button type="button" class="btn btn-ghost" data-act="say" data-text="' + EA.ui.attr(l.word) + '" data-rate="0.55">🐢 آهسته</button></div>';
      h += '<div class="tip-box">💡 <b>نکته صدا:</b> ' + l.tip + '</div>';
      h += '<div class="more-words"><h4>کلمه‌های بیشتر با ' + l.lower + '</h4><div class="chip-row">' + l.more.map(function (m) { return '<button type="button" class="word-chip en" dir="ltr" data-act="say" data-text="' + m[0] + '">' + m[1] + ' ' + m[0] + '</button>'; }).join('') + '</div></div>';
      h += '</div>';
    } else if (stageId === 'blend' || stageId === 'cvc') {
      var list = stageId === 'blend' ? D.blendWords : D.cvcWords;
      var w = list.find(function (x) { return x.w === itemId; });
      if (!w) return missing();
      h += '<div class="learn-card card" style="--stage-color:' + st.color + ';--stage-soft:' + st.soft + '">';
      h += '<div class="learn-emoji big">' + w.emoji + '</div><div class="blend-row" dir="ltr">' + w.s.map(function (part, i) { return '<button type="button" class="blend-part en" data-act="say" data-text="' + EA.ui.attr(part) + '" data-rate="0.55">' + part + '</button>' + (i < w.s.length - 1 ? '<span class="blend-plus">+</span>' : ''); }).join('') + '<span class="blend-eq">=</span><span class="blend-result en">' + w.w + '</span></div>';
      h += '<div class="learn-word"><span class="en" dir="ltr">' + w.w + '</span><span class="fa">' + w.fa + '</span></div>';
      h += '<p class="fa lead-fa">' + (stageId === 'blend' ? 'هر بخش را آهسته بخوان، بعد آن‌ها را سریع‌تر به هم بچسبان تا کلمه ساخته شود.' : 'حالا که صداها را می‌شناسی، این کلمه کوتاه را روان بخوان. کلمه‌های هم‌خانواده را پیدا کن.') + '</p>';
      h += '<div class="learn-actions"><button type="button" class="btn btn-primary" data-act="say" data-text="' + w.w + '">🔊 بخوان: ' + w.w + '</button><button type="button" class="btn btn-ghost" data-act="say" data-text="' + w.w + '" data-rate="0.55">🐢 آهسته‌تر</button></div>';
      if (stageId === 'cvc') {
        var family = w.w.slice(-2);
        var fam = D.cvcWords.filter(function (x) { return x.w.slice(-2) === family; });
        if (fam.length > 1) h += '<div class="more-words"><h4>خانواده کلمه «-' + family + '»</h4><div class="chip-row">' + fam.map(function (f) { return '<button type="button" class="word-chip en' + (f.w === w.w ? ' current' : '') + '" dir="ltr" data-act="nav" data-route="/reading/cvc/' + f.w + '">' + f.emoji + ' ' + f.w + '</button>'; }).join('') + '</div></div>';
      }
      h += '</div>';
    } else if (stageId === 'digraphs') {
      var d = D.digraphs.find(function (x) { return x.id === itemId; });
      if (!d) return missing();
      h += '<div class="learn-card card" style="--stage-color:' + st.color + ';--stage-soft:' + st.soft + '">';
      h += '<div class="pattern-big en" dir="ltr">' + d.display + '</div><div class="pattern-sound">' + d.sound + '</div>';
      h += '<div class="tip-box">💡 ' + d.tip + '</div>';
      h += '<div class="learn-word"><span class="learn-emoji">' + d.emoji + '</span><span class="en" dir="ltr">' + d.word + '</span><span class="fa">' + d.fa + '</span></div>';
      h += '<div class="learn-actions"><button type="button" class="btn btn-primary" data-act="say" data-text="' + d.word + '">🔊 ' + d.word + '</button><button type="button" class="btn btn-ghost" data-act="say" data-text="' + d.word + '" data-rate="0.55">🐢 آهسته</button></div>';
      h += '<div class="more-words"><h4>کلمه‌های این الگو را بخوان</h4><div class="chip-row">' + d.words.map(function (w2) { return '<button type="button" class="word-chip en" dir="ltr" data-act="say" data-text="' + w2 + '">' + w2 + '</button>'; }).join('') + '</div></div>';
      h += '<div class="example-sentence"><span class="fa">جمله نمونه:</span><span class="en" dir="ltr">' + d.example + '</span><button type="button" class="icon-btn speak" data-act="say" data-text="' + EA.ui.attr(d.example) + '">🔊</button></div>';
      h += '</div>';
    } else if (stageId === 'tricky') {
      var t = D.trickyWords.find(function (x) { return x.w === itemId; });
      if (!t) return missing();
      h += '<div class="learn-card card" style="--stage-color:' + st.color + ';--stage-soft:' + st.soft + '"><div class="tricky-big en" dir="ltr">' + t.w + '</div><div class="pattern-sound">' + t.fa + '</div><p class="fa lead-fa">این کلمه را با دیدن و شنیدن بشناس. سعی کن آن را در یک جمله کوتاه بگویی یا بنویسی.</p><div class="learn-actions"><button type="button" class="btn btn-primary" data-act="say" data-text="' + EA.ui.attr(t.w) + '">🔊 بشنو</button><button type="button" class="btn btn-ghost" data-act="say" data-text="' + EA.ui.attr(t.w) + '" data-rate="0.55">🐢 آهسته</button></div><div class="tip-box">✍️ چالش کوچک: کلمه «' + t.w + '» را روی کاغذ بنویس و بلند بخوان.</div></div>';
    } else if (stageId === 'phrases' || stageId === 'sentences' || stageId === 'chants') {
      var list2 = stageId === 'phrases' ? D.phrases : (stageId === 'chants' ? D.chants : D.sentences);
      var it = list2.find(function (x) { return (stageId === 'phrases' ? x.id : x.id) === itemId; });
      if (!it) return missing();
      var text = stageId === 'phrases' ? it.text : it.text;
      h += '<div class="learn-card card" style="--stage-color:' + st.color + ';--stage-soft:' + st.soft + '"><div class="learn-emoji big">' + it.emoji + '</div>';
      h += '<div class="sentence-big en" dir="ltr">' + text.split(/\s+/).map(function (tok) { return '<button type="button" class="word-chip en" dir="ltr" data-act="say" data-text="' + EA.ui.attr(tok.replace(/[.,!?]/g, '')) + '">' + EA.ui.esc(tok) + '</button>'; }).join(' ') + '</div>';
      h += '<div class="pattern-sound">' + it.fa + '</div>';
      h += '<div class="learn-actions"><button type="button" class="btn btn-primary" data-act="say" data-text="' + EA.ui.attr(text) + '">🔊 بخوان</button><button type="button" class="btn btn-ghost" data-act="say" data-text="' + EA.ui.attr(text) + '" data-rate="0.55">🐢 آهسته</button></div>';
      h += '<p class="fa lead-fa">' + (stageId === 'phrases' ? 'کلمه‌ها را با هم و یک‌نفس بخوان؛ لازم نیست بعد از هر کلمه بایستی.' : (stageId === 'chants' ? 'با ضربه زدن و کف زدن ریتم را حس کن، بعد با صدای بلند بخوان.' : 'جمله را با آهنگ طبیعی بخوان. روی هر کلمه بزن تا صدایش را بشنوی.')) + '</p></div>';
    }
    h += '<div class="learn-footer"><button type="button" class="btn ' + (done ? 'btn-success-soft' : 'btn-success') + ' btn-large" data-act="read-mark" data-stage="' + stageId + '" data-item="' + EA.ui.attr(itemId) + '" data-next="' + (nextId ? EA.ui.attr(nextId) : '') + '">' + (done ? '✓ یاد گرفته‌ام (برو به بعدی)' : '✓ یاد گرفتم، برو بعدی') + '</button>' + (nextId ? '<span class="hint-text">بعدی: ' + EA.ui.esc(itemTitle(stageId, nextId)) + '</span>' : '<span class="hint-text">آخرین مورد این مرحله است.</span>') + '</div>';
    return h;
  }

  function missing() { return '<div class="empty-state">این مورد پیدا نشد. <button type="button" class="btn btn-primary" data-act="nav" data-route="/reading">بازگشت به خواندن</button></div>'; }

  function renderParagraph(id) {
    var p = data().passages.find(function (x) { return x.id === id; });
    if (!p) return missing();
    var prefix = 'para-' + p.id;
    var ids = EA.store.stageIds('paragraphs');
    var i = ids.indexOf(id);
    var nextId = ids[(i + 1) % ids.length];
    var meta = { type: 'passage', id: p.id, title: p.title, titleFa: p.faTitle, sentences: p.sentences, fa: p.fa, questions: p.questions, vocab: [], nextRoute: '/reading/paragraphs/' + nextId };
    EA.reader.ensure(prefix, meta);
    var h = '';
    h += '<div class="crumb-row"><button type="button" class="btn btn-ghost btn-small" data-act="nav" data-route="/reading/paragraphs">← پاراگراف‌ها</button><span class="crumb-progress">' + (EA.store.isReadingDone('paragraphs', id) ? '✓ خوانده شد' : 'در حال خواندن') + '</span></div>';
    h += '<div class="story-head card"><div class="story-head-emoji">' + p.emoji + '</div><div><span class="section-kicker">📄 پاراگراف · روان‌خوانی</span><h2>' + EA.ui.esc(p.faTitle) + ' <small class="en" dir="ltr">' + EA.ui.esc(p.title) + '</small></h2><p>' + p.sentences.length + ' جمله · ' + p.sentences.reduce(function (a, s) { return a + s.split(/\s+/).length; }, 0) + ' کلمه · بعد از خواندن، سؤال‌های درک مطلب را جواب بده.</p></div></div>';
    h += EA.reader.render(prefix, meta);
    h += '<section class="comp-section" id="comprehension"><div class="section-heading"><div><span class="section-kicker">🧠 درک مطلب</span><h3>درباره پاراگراف فکر کن</h3></div></div>' + EA.comp.render(prefix, p.questions) + '</section>';
    return h;
  }

  /* ---------- quick quiz ---------- */
  function renderQuiz(stageId) {
    var q = ensureQuiz(stageId);
    var st = stage(stageId);
    if (!q) return '<div class="empty-state">برای این مرحله تمرین سریع نداریم. <button type="button" class="btn btn-primary" data-act="nav" data-route="/reading/' + stageId + '">بازگشت</button></div>';
    var h = '<div class="crumb-row"><button type="button" class="btn btn-ghost btn-small" data-act="nav" data-route="/reading/' + stageId + '">← ' + st.title + '</button><span class="crumb-progress">تمرین سریع</span></div>';
    if (q.done) {
      var pct = Math.round(q.score / q.qs.length * 100);
      var msg = pct >= 90 ? 'فوق‌العاده بود! 🌟' : pct >= 70 ? 'خیلی خوب بود! 🎉' : pct >= 50 ? 'خوب بود، ادامه بده! 👍' : 'اشکالی ندارد؛ یک بار دیگر تمرین کن. 💪';
      h += '<div class="result-card card"><div class="result-emoji">' + (pct >= 70 ? '🏆' : '💪') + '</div><h2>' + msg + '</h2><div class="result-score">' + q.score + ' از ' + q.qs.length + ' درست <span>(' + pct + '٪)</span></div><div class="result-bar"><i style="width:' + pct + '%"></i></div><div class="modal-actions"><button type="button" class="btn btn-primary btn-large" data-act="read-quiz-retry" data-stage="' + stageId + '">🔄 یک بار دیگر</button><button type="button" class="btn btn-ghost" data-act="nav" data-route="/reading/' + stageId + '">بازگشت به مرحله</button></div></div>';
      return h;
    }
    var cur = q.qs[q.i];
    h += '<div class="quiz-card card"><div class="quiz-top"><span class="quiz-count">سؤال ' + (q.i + 1) + ' از ' + q.qs.length + '</span><div class="quiz-dots">';
    q.qs.forEach(function (_, i) { h += '<i class="' + (i === q.i ? 'current' : i < q.i ? (q.results && q.results[i] ? 'ok' : 'bad') : '') + '"></i>'; });
    h += '</div><span class="quiz-score">⭐ ' + q.score + '</span></div>';
    h += '<div class="quiz-subject">';
    if (cur.intro) h += '<div class="quiz-intro en" dir="ltr">' + EA.ui.esc(cur.intro) + '</div>';
    if (cur.chips) h += '<div class="quiz-chips" dir="ltr">' + cur.chips.map(function (c) { return '<span>' + EA.ui.esc(c) + '</span>'; }).join('') + '</div>';
    if (cur.big) h += '<div class="quiz-big en" dir="ltr">' + EA.ui.esc(cur.big) + '</div>';
    h += '<div class="quiz-q fa">' + EA.ui.esc(cur.q) + '</div></div>';
    h += '<div class="quiz-options ' + (cur.options.every(function (o) { return /[\u{1F300}-\u{1FAFF}]/u.test(o) && o.length <= 4; }) ? 'emoji-opts' : '') + '">';
    cur.options.forEach(function (opt, oi) {
      var cls = 'quiz-option en';
      if (q.answered != null) {
        cls += ' disabled';
        if (oi === cur.answer) cls += ' ok';
        else if (oi === q.answered) cls += ' bad';
      }
      h += '<button type="button" class="' + cls + '" dir="auto" data-act="read-quiz-answer" data-stage="' + stageId + '" data-o="' + oi + '"' + (q.answered != null ? ' disabled' : '') + '>' + EA.ui.esc(opt) + '</button>';
    });
    h += '</div>';
    if (q.answered != null) {
      h += '<div class="comp-feedback ' + (q.correct ? 'good' : 'bad') + '">' + (q.correct ? '✅ آفرین! درست بود.' : '❌ درست نبود. جواب درست با رنگ سبز مشخص شده است.') + (cur.note ? ' <span class="fa">(' + EA.ui.esc(cur.note) + ')</span>' : '') + '</div>';
      h += '<div class="quiz-actions"><button type="button" class="btn btn-primary btn-large" data-act="read-quiz-next" data-stage="' + stageId + '">' + (q.i + 1 >= q.qs.length ? 'دیدن نتیجه 🏁' : 'سؤال بعدی ←') + '</button></div>';
    }
    h += '</div>';
    return h;
  }

  EA.actions['read-quiz-start'] = function (d) {
    EA.state.reading.quiz = buildQuiz(d.stage);
    if (!EA.state.reading.quiz) { EA.ui.toast('برای این مرحله تمرین سریع نداریم.', 'warn'); return; }
    EA.go('/reading/' + d.stage + '?quiz=1');
  };
  EA.actions['read-quiz-retry'] = function (d) {
    EA.state.reading.quiz = buildQuiz(d.stage);
    EA.render();
  };
  EA.actions['read-quiz-answer'] = function (d) {
    var q = EA.state.reading.quiz; if (!q || q.answered != null) return;
    q.answered = +d.o; q.correct = q.answered === q.qs[q.i].answer;
    if (!q.results) q.results = [];
    q.results[q.i] = q.correct;
    if (q.correct) { q.score++; EA.audio.ok(); } else EA.audio.no();
    EA.render();
  };
  EA.actions['read-quiz-next'] = function (d) {
    var q = EA.state.reading.quiz; if (!q) return;
    q.i++; q.answered = null; q.correct = false;
    if (q.i >= q.qs.length) {
      q.done = true;
      q.newly = EA.store.recordQuiz(q.stageId, q.score, q.qs.length);
      EA.render();
      EA.ui.celebrate(q.newly, { always: true });
      return;
    }
    EA.render();
  };
  EA.actions['read-mark'] = function (d) {
    var stageId = d.stage, itemId = d.item, nextId = d.next;
    var newly = EA.store.markReading(stageId, itemId);
    EA.audio.ok();
    EA.ui.celebrate(newly, { always: newly.length > 0, small: true });
    var s = EA.store.stageStats(stageId);
    if (!nextId) {
      EA.render();
      var st = stage(stageId);
      var html = '<div class="reward-modal"><div class="reward-emoji">🎉</div><h3>همه تمرین‌های «' + st.title + '» را کامل کردی!</h3><p class="fa">حالا با یک تمرین سریع نشان بده که چقدر یاد گرفته‌ای.</p><div class="modal-actions">';
      if (['letters', 'blend', 'cvc', 'digraphs', 'tricky', 'phrases', 'sentences'].indexOf(stageId) >= 0) html += '<button type="button" class="btn btn-primary btn-large" data-act="read-quiz-start" data-stage="' + stageId + '">🎯 تمرین سریع</button>';
      html += '<button type="button" class="btn btn-ghost" data-act="nav" data-route="/reading/' + stageId + '">بازگشت به مرحله</button></div></div>';
      EA.ui.modal(html);
      return;
    }
    var idx = stageIndex(stageId);
    var ns = data().readingStages[idx + 1];
    if (s.pct >= 60 && ns && EA.store.stageStats(ns.id).unlocked) {
      var prevDone = EA.store.stageStats(ns.id).pct;
      if (prevDone === 0) EA.ui.toast('🔓 مرحله «' + ns.title + '» باز شد!', 'ok', 2600);
    }
    EA.go('/reading/' + stageId + '/' + encodeId(nextId));
  };

  EA.views.reading = {
    render: function (params, query) {
      var stageId = params[0];
      var itemId = params[1];
      if (!stageId) return renderHome();
      if (!itemId) return renderStage(stageId, query || {});
      return renderItem(stageId, itemId);
    }
  };
})();
