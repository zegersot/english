/* ==== assets/js/views/writing.js ==== */
/* بخش آموزش نوشتن: حروف، کلمه، دیکته، جمله و نوشتن خلاق */
(function () {
  'use strict';
  window.EA = window.EA || {};
  EA.views = EA.views || {};
  EA.actions = EA.actions || {};
  EA.state = EA.state || {};
  EA.state.writing = EA.state.writing || {};

  var WORD_MODES = {
    picture: { title: 'از روی تصویر بنویس', icon: '🖼️', desc: 'تصویر را ببین و نام انگلیسی آن را بنویس.' },
    listen: { title: 'بشنو و بنویس', icon: '🎧', desc: 'کلمه را بشنو و آن را تایپ کن.' },
    cover: { title: 'ببین، بپوشان، بنویس', icon: '🙈', desc: 'چند ثانیه کلمه را ببین، بعد از حفظ بنویس.' },
    missing: { title: 'حروف ناقص', icon: '🧩', desc: 'حرف‌های جاافتاده را پیدا کن و کلمه کامل را بنویس.' },
    scramble: { title: 'حروف به‌هم‌ریخته', icon: '🔀', desc: 'حرف‌ها را مرتب کن تا کلمه درست ساخته شود.' },
    build: { title: 'کلمه را بساز', icon: '🔤', desc: 'از حرف‌های داده‌شده کلمه را کنار هم بگذار.' }
  };
  var SENT_MODES = {
    reorder: { title: 'مرتب کردن کلمات', icon: '🧱', desc: 'کلمه‌ها را به ترتیب درست بچین تا جمله ساخته شود.' },
    fill: { title: 'تکمیل جمله ناقص', icon: '✏️', desc: 'کلمه جاافتاده را با دکمه‌های حروف بچین.' },
    choose: { title: 'انتخاب کلمه مناسب', icon: '🎯', desc: 'از بین گزینه‌ها کلمه درست را انتخاب کن.' },
    picture: { title: 'جمله‌سازی از روی تصویر', icon: '🖼️', desc: 'تصویر را ببین و با کلمه‌های کمک یک جمله بساز.' },
    copy: { title: 'ببین و به‌خاطر بسپار', icon: '🧠', desc: 'جمله را بخوان، پنهانش کن و کلمه‌هایش را از حفظ بچین.' },
    listen: { title: 'بشنو و جمله را بساز', icon: '🎧', desc: 'جمله را بشنو و کلمه‌هایش را به ترتیب بچین.' }
  };
  var SRC_LABEL = {
    default: 'تمرین کلمه‌ها', mistakes: 'کلمه‌های اشتباه قبلی', vocab: 'از بانک واژگان', daily: 'تمرین روزانه املا', due: 'مرور کلمه‌های امروز',
    wrong: 'کلمه‌های اشتباه', forgotten: 'کلمه‌های فراموش‌شده', exam: 'آزمون دوره‌ای املا',     game: 'بازی بشنو و بنویس', words: 'تمرین انتخاب‌شده', sentences: 'دیکته جمله‌ها', story: 'دیکته از داستان', step: 'مرحله‌های کلمه'
  };

  function wordInfo(w) {
    var x = EA.DATA.wordIndex[String(w).toLowerCase()];
    return x || { w: String(w).toLowerCase(), fa: '', e: '📝', ex: '', level: 2 };
  }
  function wordTip(w) {
    w = String(w || '').toLowerCase();
    var out = [];
    var rep = w.match(/(.)\1/);
    if (rep) out.push('در این کلمه حرف «' + rep[1] + '» دو بار آمده است.');
    if (w.endsWith('e') && w.length > 3) out.push('حرف e در پایان بعضی کلمه‌ها بی‌صداست، اما حتماً نوشته می‌شود.');
    if (w.indexOf('ck') >= 0) out.push('صدای «ک» در پایان با ck نوشته می‌شود.');
    if (w.indexOf('sh') >= 0) out.push('sh با هم صدای «ش» می‌دهند.');
    if (w.indexOf('ch') >= 0) out.push('ch با هم صدای «چ» می‌دهند.');
    if (w.indexOf('th') >= 0) out.push('th با هم یک صدا می‌دهند؛ زبان بین دندان‌هاست.');
    if (w.indexOf('ee') >= 0 || w.indexOf('ea') >= 0) out.push('ee و ea صدای بلند «ای» می‌دهند.');
    if (w.indexOf('oo') >= 0) out.push('oo در این کلمه با دو حرف o نوشته می‌شود.');
    if (w.indexOf('ai') >= 0 || w.indexOf('ay') >= 0) out.push('ai و ay صدای «ای» می‌دهند؛ جای آن‌ها در کلمه مهم است.');
    if (w.indexOf('qu') >= 0) out.push('حرف q تقریباً همیشه با u می‌آید: qu.');
    if (w.indexOf('ph') >= 0) out.push('ph صدای «ف» می‌دهد.');
    if (w.indexOf('kn') === 0) out.push('در kn حرف k خوانده نمی‌شود، اما نوشته می‌شود.');
    if (w.indexOf('wr') === 0) out.push('در wr حرف w خوانده نمی‌شود، اما نوشته می‌شود.');
    if (w.indexOf('tion') >= 0) out.push('tion در پایان کلمه صدای «شِن» می‌دهد.');
    if (!out.length) out.push('کلمه را بخش‌بخش کن و هر بخش را آهسته بنویس.');
    return out.slice(0, 2).join(' ');
  }
  function clean(s) { return EA.ui.stripPunct(s); }
  function expand(s) {
    return String(s || '').toLowerCase().replace(/[’‘]/g, "'")
      .replace(/\bi'm\b/g, 'i am').replace(/\bit's\b/g, 'it is').replace(/\bthat's\b/g, 'that is')
      .replace(/\bdon't\b/g, 'do not').replace(/\bcan't\b/g, 'cannot').replace(/\bcan not\b/g, 'cannot')
      .replace(/\blet's\b/g, 'let us').replace(/\bi'll\b/g, 'i will').replace(/\bi've\b/g, 'i have')
      .replace(/\byou're\b/g, 'you are').replace(/\bwe're\b/g, 'we are').replace(/\bthey're\b/g, 'they are')
      .replace(/\bdoesn't\b/g, 'does not').replace(/\bdidn't\b/g, 'did not').replace(/\bisn't\b/g, 'is not');
  }
  function normSent(s) {
    return expand(String(s || '').replace(/[’‘]/g, "'").replace(/[“”]/g, '"'))
      .replace(/[.,!?;:"“”]+/g, ' ').replace(/\s+/g, ' ').trim();
  }
  function tokensOf(s) { return String(s).trim().split(/\s+/).filter(Boolean); }
  function pushCleanup(fn) { EA.cleanupFns = EA.cleanupFns || []; EA.cleanupFns.push(fn); }
  function backBtn(route, label) { return '<div class="crumb-row"><button type="button" class="btn btn-ghost btn-small" data-act="nav" data-route="' + route + '">← ' + label + '</button></div>'; }
  function pct(n, d) { return d ? Math.min(100, Math.round(n / d * 100)) : 0; }
  function uniquePush(arr, v) { if (arr.indexOf(v) < 0) arr.push(v); }
  var ABC = 'abcdefghijklmnopqrstuvwxyz';

  /* ابزار نوشتن با لمس: به‌جای تایپ با صفحه‌کلید گوشی، حرف‌ها و کلمه‌ها را با انگشت می‌چیند. */
  function sentenceTiles(text) {
    return EA.ui.shuffle(tokensOf(text).map(function (t) { return t.replace(/[.,!?;:"“”]+/g, ''); }).filter(Boolean));
  }
  function hiddenIdxs(w) {
    var out = [];
    for (var k = 0; k < w.length; k++) {
      if ((w.length <= 3 && k === 1) || (w.length > 3 && k % 2 === 1) || (w.length > 6 && k === 3)) out.push(k);
    }
    return out;
  }
  /* برای کلمه‌های تمرین: حرف‌های اول (یا حرف‌های معلومِ «حروف ناقص») قفل می‌شوند و بقیه در بانک حروف می‌آیند. */
  function setupWordTiles(s, it) {
    var w = it.w, i;
    s.bank = []; s.bankUsed = []; s.slots = new Array(w.length).fill(null); s.locked = new Array(w.length).fill(false);
    if (s.mode === 'missing') {
      var hid = hiddenIdxs(w);
      for (i = 0; i < w.length; i++) {
        if (hid.indexOf(i) < 0) { s.slots[i] = w[i]; s.locked[i] = true; }
      }
      hid.forEach(function (k) { s.bank.push(w[k]); });
      if (w.length >= 5) { var d1 = ABC[Math.floor(Math.random() * 26)]; if (s.bank.indexOf(d1) < 0) s.bank.push(d1); }
      s.bank = EA.ui.shuffle(s.bank);
    } else if (s.mode === 'scramble' || s.mode === 'build') {
      s.bank = w.split('');
      if (s.mode === 'build') {
        var added = 0, tries = 0;
        while (added < 2 && tries++ < 60) { var ch = ABC[Math.floor(Math.random() * 26)]; if (w.indexOf(ch) < 0 && s.bank.indexOf(ch) < 0) { s.bank.push(ch); added++; } }
      }
      s.bank = EA.ui.shuffle(s.bank);
    } else {
      var lockN = Math.min(Math.max(1, w.length - 1), Math.max(1, s.hintCount || 1));
      for (i = 0; i < lockN; i++) { s.slots[i] = w[i]; s.locked[i] = true; }
      for (i = lockN; i < w.length; i++) s.bank.push(w[i]);
      s.bank = EA.ui.shuffle(s.bank);
    }
    s.bankUsed = new Array(s.bank.length).fill(false);
  }
  /* ثبت حرف در اولین خانه خالی؛ اگر همه خانه‌ها پر شد، کلمه بررسی می‌شود. */
  function placeLetter(s, bankName, slotsName, usedName, lockedName, tileIdx) {
    if (s[usedName][tileIdx]) return null;
    var slot = s[slotsName].indexOf(null);
    if (slot < 0) return null;
    s[slotsName][slot] = s[bankName][tileIdx]; s[usedName][tileIdx] = true;
    return slot;
  }
  function unplaceLetter(s, bankName, slotsName, usedName, lockedName, slotIdx) {
    if (slotIdx == null || s[lockedName][slotIdx] || s[slotsName][slotIdx] == null) return false;
    var ch = s[slotsName][slotIdx];
    var bi = s[bankName].indexOf(ch);
    while (bi >= 0 && !s[usedName][bi]) bi = s[bankName].indexOf(ch, bi + 1);
    if (bi >= 0) s[usedName][bi] = false;
    s[slotsName][slotIdx] = null;
    return true;
  }
  function tapSlotsHtml(s, bankName, slotsName, usedName, lockedName, placeAct, unplaceAct) {
    var w = s[slotsName], out = '<div class="tile-slots" dir="ltr">';
    for (var i = 0; i < w.length; i++) {
      if (s[lockedName][i]) out += '<span class="tile-slot locked" aria-label="حرف راهنما">' + EA.ui.esc(w[i]) + '</span>';
      else if (w[i] != null) out += '<button type="button" class="tile-slot filled" data-act="' + unplaceAct + '" data-slot="' + i + '" aria-label="برداشتن حرف ' + EA.ui.esc(w[i]) + '">' + EA.ui.esc(w[i]) + '</button>';
      else out += '<span class="tile-slot"></span>';
    }
    out += '</div><div class="tile-bank" dir="ltr">';
    s[bankName].forEach(function (ch, ti) {
      out += '<button type="button" class="letter-tile-btn' + (s[usedName][ti] ? ' used' : '') + '" data-act="' + placeAct + '" data-tile="' + ti + '"' + (s[usedName][ti] ? ' disabled' : '') + '>' + EA.ui.esc(ch) + '</button>';
    });
    out += '</div>';
    return out;
  }

  /* ============================================================
     WRITING HOME
  ============================================================ */
  function writingStats() {
    var st = EA.store.getState();
    var letters = EA.store.countKeys(st.writing.letters);
    var wordsDone = Object.keys(st.writing.words).filter(function (k) { return st.writing.words[k] && st.writing.words[k].done; }).length;
    var dict = st.writing.dictation;
    var sentences = EA.store.countKeys(st.writing.sentences);
    var creative = EA.store.countKeys(st.writing.creative);
    return [
      { id: 'letters', icon: 'abc', emoji: '✍️', title: 'نوشتن حروف', sub: 'شکل بزرگ و کوچک ۲۶ حرف', desc: 'الگوی نوشتن را ببین، با انگشت یا ماوس دنبال کن و حرف درست را تشخیص بده.', route: '/writing/letters', done: letters, target: 26, unit: 'حرف', color: '#F08A3C', soft: '#FFF0E4' },
      { id: 'words', icon: '🔤', emoji: '🖼️', title: 'نوشتن کلمه‌ها', sub: 'مرحله‌به‌مرحله: ۳ تا ۶ حرفی', desc: 'با کلمه‌های ۳ حرفی شروع کن. حرف‌ها را با انگشت بچین؛ راهنما گام‌به‌گام کمک می‌کند.', route: '/writing/words', done: wordsDone, target: 10, unit: 'کلمه', color: '#3E8EDE', soft: '#E8F2FD' },
      { id: 'dictation', icon: '🎧', emoji: '🎧', title: 'دیکته شنیداری', sub: 'بشنو و بنویس؛ با راهنمایی و تلاش دوباره', desc: 'برنامه کلمه یا جمله را می‌خواند و تو با دکمه‌های حروف می‌نویسی. اگر اشتباه شد، اول راهنمایی می‌گیری، نه جواب.', route: '/writing/dictation?src=daily', done: dict.firstTry, target: 5, unit: 'دیکته از تلاش اول', color: '#2A9D8F', soft: '#E4F5F1' },
      { id: 'sentences', icon: '📝', emoji: '📝', title: 'کارگاه جمله‌سازی', sub: 'شش نوع تمرین برای ساختن جمله درست', desc: 'کلمه‌ها را مرتب کن، جمله را کامل کن، کلمه مناسب را انتخاب کن، از تصویر جمله بساز، از حفظ بچین و بشنو و بساز.', route: '/writing/sentences', done: sentences, target: 6, unit: 'تمرین جمله', color: '#7C6BE8', soft: '#EFECFE' },
      { id: 'creative', icon: '🌟', emoji: '🌟', title: 'نوشتن خلاق', sub: 'از یک جمله تا یک داستان کوتاه', desc: 'با الگوهای ساده شروع کن. هرچه بیشتر بنویسی، کمک‌ها کمتر می‌شوند تا خودت چند جمله بنویسی.', route: '/writing/creative', done: creative, target: 1, unit: 'متن خلاق', color: '#E86A8A', soft: '#FDECF1' }
    ];
  }

  function renderHome() {
    var stats = writingStats();
    var order = ['letters', 'words', 'dictation', 'sentences', 'creative'];
    stats.sort(function (a, b) { return order.indexOf(a.id) - order.indexOf(b.id); });
    var rec = EA.store.recommendedWriting();
    var wrong = EA.store.wrongWords().length;
    var h = '';
    h += '<div class="page-hero card" style="--hero-color:#F08A3C;--hero-soft:#FFF0E4"><div><span class="section-kicker">✏️ آموزش نوشتن</span><h2>با انگشت بنویس، بازی کن، یاد بگیر!</h2><p>پنج مرحله ساده و به ترتیب. همه چیز با لمس انجام می‌شود؛ لازم نیست چیزی تایپ کنی.</p><div class="hero-actions"><button type="button" class="btn btn-primary btn-large" data-act="nav" data-route="' + EA.ui.attr(rec.route) + '">▶ ادامه یادگیری: ' + rec.icon + ' ' + EA.ui.esc(rec.title) + '</button><button type="button" class="btn btn-ghost" data-act="nav" data-route="/spelling">📕 کلمه‌های اشتباه (' + wrong + ')</button></div></div><div class="hero-guide small" aria-hidden="true"><div class="owl-bubble">اول نگاه کن، بعد با راهنما بنویس، آخر خودت تنها بنویس!</div><div class="owl-big">🤖</div></div></div>';

    h += '<div class="section-heading"><div><span class="section-kicker">🪜 پنج مرحله نوشتن</span><h3>هر مرحله را می‌توانی انتخاب کنی</h3></div><span class="hint-text">همه مراحل باز هستند</span></div>';
    h += '<div class="writing-stages">';
    stats.forEach(function (s, i) {
      var p = pct(s.done, s.target);
      var isRec = rec.route.indexOf('/writing/' + s.id) === 0;
      h += '<article class="writing-stage card' + (isRec ? ' recommended' : '') + '" style="--wc:' + s.color + ';--wsoft:' + s.soft + ';animation-delay:' + (i * 55) + 'ms">';
      h += '<div class="ws-head"><span class="ws-no">' + (p >= 100 ? '✓' : EA.ui.faNum(i + 1)) + '</span><span class="ws-emoji">' + s.emoji + '</span><div class="ws-title"><h4>' + EA.ui.faNum(i + 1) + '. ' + s.title + '</h4><small>' + s.sub + '</small></div>' + (isRec ? '<span class="rec-badge">پیشنهاد ما</span>' : '') + '</div>';
      h += '<p class="ws-desc">' + s.desc + '</p>';
      h += '<div class="mini-progress"><div class="mini-progress-label"><span>' + s.done + ' از ' + s.target + ' ' + s.unit + '</span><b>' + p + '٪</b></div><div class="bar"><i style="width:' + p + '%;background:' + s.color + '"></i></div></div>';
      h += '<div class="ws-actions"><button type="button" class="btn ' + (isRec ? 'btn-primary' : 'btn-soft') + '" data-act="nav" data-route="' + s.route + '">' + (s.done > 0 ? 'ادامه این مرحله' : 'شروع این مرحله') + ' ←</button></div></article>';
    });
    h += '</div>';
    h += '<div class="guide-strip card"><div class="guide-avatar">🤖</div><div><b>نکته نویسی:</b> وقتی کلمه‌ای را اشتباه نوشتی، ناراحت نشو! همان کلمه به دفترچه کلمات اشتباه می‌رود و بعداً دوباره سر راهت می‌آید تا ملکه ذهنت شود.</div></div>';
    return h;
  }

  /* ============================================================
     STAGE 1 — LETTERS + TRACING
  ============================================================ */
  function renderLetters() {
    var done = EA.store.countKeys(EA.store.getState().writing.letters);
    var h = backBtn('/writing', 'نوشتن');
    h += '<div class="section-heading"><div><span class="section-kicker">✍️ مرحله ۱</span><h3>نوشتن حروف بزرگ و کوچک</h3></div><span class="level-count">' + done + ' از ۲۶ حرف</span></div>';
    h += '<p class="lead-fa">روی هر حرف بزن: اول الگوی نوشتن را می‌بینی، بعد شکل بزرگ و کوچک را با انگشت یا ماوس دنبال می‌کنی و در آخر حرف درست را پیدا می‌کنی.</p>';
    h += '<div class="letter-grid">';
    EA.DATA.letterGuides.forEach(function (l) {
      var d = !!EA.store.getState().writing.letters[l.id];
      h += '<button type="button" class="letter-tile' + (d ? ' done' : '') + '" data-act="nav" data-route="/writing/letters/' + l.id + '" aria-label="حرف ' + l.upper + ' ' + l.lower + '"><span class="lt-case en" dir="ltr">' + l.upper + ' ' + l.lower + '</span><span class="lt-state">' + (d ? '✓' : '✍️') + '</span></button>';
    });
    h += '</div>';
    return h;
  }

  function findGuide(id) { return EA.DATA.letterGuides.find(function (x) { return x.id === id; }); }
  function findWordForLetter(id) { var f = EA.DATA.letters.find(function (x) { return x.id === id; }); return f || { word: '', emoji: '🔤', fa: '' }; }

  function initTraceState(letterId) {
    var w = EA.state.writing;
    if (!w.trace || w.trace.letterId !== letterId) w.trace = { letterId: letterId, upper: false, lower: false, showGuide: true };
    if (!w.find || w.find.letterId !== letterId) w.find = { letterId: letterId, correct: false, wrong: [] };
    return w.trace;
  }

  function renderLetter(id) {
    var l = findGuide(id);
    if (!l) return '<div class="empty-state">حرف پیدا نشد. <button type="button" class="btn btn-primary" data-act="nav" data-route="/writing/letters">بازگشت</button></div>';
    var tr = initTraceState(id);
    var fnd = EA.state.writing.find;
    var ex = findWordForLetter(id);
    var idx = EA.DATA.letterGuides.indexOf(l);
    var next = EA.DATA.letterGuides[(idx + 1) % EA.DATA.letterGuides.length];
    var prev = EA.DATA.letterGuides[(idx - 1 + EA.DATA.letterGuides.length) % EA.DATA.letterGuides.length];
    var twins = EA.ui.shuffle((EA.DATA.letterTwins[id] || [id, 'a', 'e', 'o']).slice());
    var done = !!EA.store.getState().writing.letters[id];
    var h = backBtn('/writing/letters', 'همه حروف');
    h += '<div class="trace-card card">';
    h += '<div class="trace-head"><div class="trace-letter-title"><span class="en" dir="ltr">' + l.upper + ' ' + l.lower + '</span></div><div><span class="section-kicker">حرف ' + id + ' · ' + ex.word + ' ' + ex.emoji + '</span><h3>الگو را دنبال کن و بنویس</h3><p class="fa">با انگشت روی صفحه یا با ماوس، شکل حرف را روی خط‌ها دنبال کن. لازم نیست کامل بی‌نقص باشد؛ مهم این است که مسیر نوشتن را یاد بگیری.</p></div><button type="button" class="icon-btn speak big" data-act="say" data-text="' + EA.ui.attr(ex.word) + '" aria-label="پخش کلمه نمونه">🔊</button></div>';

    h += '<div class="trace-grid">';
    ['upper', 'lower'].forEach(function (kind) {
      var ch = kind === 'upper' ? l.upper : l.lower;
      var isDone = tr[kind];
      h += '<div class="trace-box' + (isDone ? ' traced' : '') + '" data-trace-box="' + kind + '">';
      h += '<div class="trace-box-head"><b>' + (kind === 'upper' ? 'حرف بزرگ' : 'حرف کوچک') + ' <span class="en" dir="ltr">' + ch + '</span></b><span class="trace-check">' + (isDone ? '✓ دنبال شد' : 'با انگشت بنویس') + '</span></div>';
      h += '<div class="trace-pad"><span class="trace-guide en' + (tr.showGuide ? '' : ' hidden') + '" aria-hidden="true">' + ch + '</span><canvas class="trace-canvas" data-trace-kind="' + kind + '" data-letter="' + ch + '"></canvas></div>';
      h += '<div class="trace-tools"><button type="button" class="btn btn-small btn-ghost" data-act="trace-clear" data-kind="' + kind + '">🧹 پاک کن</button><button type="button" class="btn btn-small btn-ghost" data-act="trace-guide">👁️ ' + (tr.showGuide ? 'پنهان کردن راهنما' : 'نمایش راهنما') + '</button></div>';
      h += '</div>';
    });
    h += '</div>';

    h += '<div class="trace-steps"><h4>مراحل نوشتن</h4><ol>' + l.steps.map(function (s) { return '<li>' + EA.ui.esc(s) + '</li>'; }).join('') + '</ol><div class="tip-box">💡 ' + l.tip + '</div></div>';

    /* letter recognition */
    h += '<div class="letter-find" data-letter-find><h4>🔎 کدام یکی حرف کوچک «' + l.lower + '» است؟</h4><p class="fa">حروف شبیه هم را با دقت نگاه کن. روی حرف درست بزن.</p><div class="find-options">';
    twins.forEach(function (ch) {
      var cls = 'find-opt en';
      if (fnd.correct && ch === id) cls += ' ok';
      if (fnd.wrong.indexOf(ch) >= 0) cls += ' bad';
      h += '<button type="button" class="' + cls + '" dir="ltr" data-act="letter-find" data-letter="' + id + '" data-choice="' + ch + '"' + (fnd.correct ? ' disabled' : '') + '>' + ch + '</button>';
    });
    h += '</div><div class="find-feedback" data-find-feedback>' + (fnd.correct ? '✅ آفرین! حرف درست را پیدا کردی.' : '') + '</div></div>';

    h += '</div>';
    h += '<div class="learn-footer"><button type="button" class="btn ' + (done ? 'btn-success-soft' : 'btn-success') + ' btn-large" data-act="trace-finish" data-letter="' + id + '" data-next="' + next.id + '">' + (done ? '✓ این حرف را یاد گرفته‌ام (برو بعدی)' : '✓ این حرف را یاد گرفتم') + '</button><button type="button" class="btn btn-ghost" data-act="nav" data-route="/writing/letters/' + prev.id + '">→ حرف قبلی</button><button type="button" class="btn btn-ghost" data-act="nav" data-route="/writing/letters/' + next.id + '">حرف بعدی ←</button></div>';
    return h;
  }

  function mountTrace(id) {
    var tr = initTraceState(id);
    ['upper', 'lower'].forEach(function (kind) {
      var cvs = document.querySelector('canvas[data-trace-kind="' + kind + '"]');
      if (!cvs) return;
      var box = cvs.closest('.trace-box');
      var pad = cvs.parentElement;
      var w = Math.max(120, pad.clientWidth), h = Math.max(120, pad.clientHeight);
      var dpr = window.devicePixelRatio || 1;
      cvs.width = Math.round(w * dpr); cvs.height = Math.round(h * dpr);
      var ctx = cvs.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.lineWidth = Math.max(8, w * 0.055); ctx.strokeStyle = '#F08A3C';
      var drawing = false, last = null, ink = 0;
      var needed = Math.max(70, Math.min(w, h) * 0.55);
      function pos(e) { var r = cvs.getBoundingClientRect(); return { x: (e.clientX - r.left) * (w / r.width), y: (e.clientY - r.top) * (h / r.height) }; }
      function down(e) {
        if (box.classList.contains('traced')) return;
        e.preventDefault(); drawing = true; last = pos(e);
        try { cvs.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
        ctx.beginPath(); ctx.moveTo(last.x, last.y); ctx.lineTo(last.x + 0.1, last.y + 0.1); ctx.stroke();
      }
      function move(e) {
        if (!drawing || !last) return;
        e.preventDefault(); var p = pos(e);
        var dx = p.x - last.x, dy = p.y - last.y, dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 0.5) return;
        ctx.beginPath(); ctx.moveTo(last.x, last.y); ctx.lineTo(p.x, p.y); ctx.stroke();
        ink += dist; last = p;
        if (ink >= needed) {
          drawing = false; tr[kind] = true; box.classList.add('traced');
          var chk = box.querySelector('.trace-check'); if (chk) chk.textContent = '✓ دنبال شد';
          EA.audio.beep(700, 0.12, 'triangle', 0.07);
          updateTraceFinishState();
        }
      }
      function up() { drawing = false; last = null; }
      cvs.addEventListener('pointerdown', down);
      cvs.addEventListener('pointermove', move);
      cvs.addEventListener('pointerup', up);
      cvs.addEventListener('pointercancel', up);
      cvs.addEventListener('pointerleave', up);
    });
  }
  function updateTraceFinishState() {
    var btn = document.querySelector('[data-act="trace-finish"]');
    if (!btn) return;
    var tr = EA.state.writing.trace, f = EA.state.writing.find;
    if (tr && f && tr.upper && tr.lower && f.correct) btn.classList.add('ready-pulse');
  }

  EA.actions['trace-clear'] = function (d) {
    var cvs = document.querySelector('canvas[data-trace-kind="' + d.kind + '"]');
    if (cvs) { var ctx = cvs.getContext('2d'); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, cvs.width, cvs.height); ctx.restore(); }
    var box = cvs && cvs.closest('.trace-box'); if (box) box.classList.remove('traced');
    var chk = box && box.querySelector('.trace-check'); if (chk) chk.textContent = 'با انگشت بنویس';
    if (EA.state.writing.trace) EA.state.writing.trace[d.kind] = false;
  };
  EA.actions['trace-guide'] = function (d, el) {
    var tr = EA.state.writing.trace; if (!tr) return;
    tr.showGuide = !tr.showGuide;
    document.querySelectorAll('.trace-guide').forEach(function (g) { g.classList.toggle('hidden', !tr.showGuide); });
    document.querySelectorAll('[data-act="trace-guide"]').forEach(function (b) { b.textContent = tr.showGuide ? '👁️ پنهان کردن راهنما' : '👁️ نمایش راهنما'; });
  };
  EA.actions['letter-find'] = function (d, el) {
    var f = EA.state.writing.find; if (!f || f.correct) return;
    if (d.choice === d.letter) {
      f.correct = true; EA.audio.ok();
      document.querySelectorAll('.find-opt').forEach(function (b) { b.disabled = true; if (b.dataset.choice === d.letter) b.classList.add('ok'); });
      var fb = document.querySelector('[data-find-feedback]'); if (fb) fb.textContent = '✅ آفرین! حرف درست را پیدا کردی.';
      updateTraceFinishState();
    } else {
      uniquePush(f.wrong, d.choice); EA.audio.no();
      if (el) { el.classList.add('bad'); el.disabled = true; }
      var fb2 = document.querySelector('[data-find-feedback]'); if (fb2) fb2.textContent = '🔎 این یکی شبیه است ولی هدف ما «' + d.letter + '» است. دوباره نگاه کن.';
    }
  };
  EA.actions['trace-finish'] = function (d) {
    var tr = EA.state.writing.trace || {}, f = EA.state.writing.find || {};
    if (!tr.upper || !tr.lower) { EA.ui.toast('اول هر دو شکل بزرگ و کوچک را با انگشت یا ماوس دنبال کن. ✍️', 'warn', 3200); return; }
    if (!f.correct) { EA.ui.toast('حالا حرف کوچک درست را از بین گزینه‌های شبیه هم پیدا کن. 🔎', 'warn', 3200); return; }
    var newly = EA.store.markLetter(d.letter);
    EA.ui.celebrate(newly, { always: newly.length > 0, small: true });
    EA.state.writing.trace = null; EA.state.writing.find = null;
    EA.go('/writing/letters/' + d.next);
  };

  /* ============================================================
     STAGE 2 — WORD PRACTICE
  ============================================================ */
  function renderWordHome() {
    var wrongCount = EA.store.wrongWords().length;
    var cur = EA.store.currentWordStep();
    var h = backBtn('/writing', 'نوشتن');
    h += '<div class="section-heading"><div><span class="section-kicker">🔤 مرحله ۲ · نوشتن کلمه</span><h3>از کلمه‌های ۳ حرفی شروع کن</h3></div><span class="level-count">همه مرحله‌ها باز</span></div>';
    h += '<p class="lead-fa">در هر مرحله کلمه را می‌بینی، معنی و صدایش را داری و حرف‌ها را با انگشت می‌چینی. اول حرف اول نشان داده می‌شود. اگر گیر کردی، «یک حرف بیشتر نشانم بده» را بزن. اشتباه اشکالی ندارد؛ دوباره می‌چینی.</p>';
    h += '<div class="word-steps">';
    var colors = [['#2A9D8F', '#E4F5F1'], ['#3E8EDE', '#E8F2FD'], ['#7C6BE8', '#EFECFE'], ['#E86A8A', '#FDECF1']];
    var stepEmojis = ['🌱', '🌿', '🌳', '🌟'];
    EA.store.wordSteps().forEach(function (step, i) {
      var done = EA.store.stepDone(step);
      var target = Math.min(step.target, step.words.length);
      var p = pct(Math.min(done, target), target);
      var complete = p >= 100;
      var isCur = cur && cur.len === step.len && !complete;
      var col = colors[i % colors.length];
      h += '<article class="word-step card' + (isCur ? ' current' : '') + (complete ? ' complete' : '') + '" style="--ws-color:' + col[0] + ';--ws-soft:' + col[1] + '">';
      h += '<div class="word-step-top"><span class="word-step-no">' + (complete ? '✓' : (i + 1)) + '</span><span class="word-step-emoji">' + (stepEmojis[i % stepEmojis.length]) + '</span><div><b>' + step.title + '</b><small>' + (isCur ? 'الان اینجا هستیم' : complete ? 'این مرحله را تمام کردی' : 'مرحله ' + (i + 1) + ' از ' + EA.store.wordSteps().length) + '</small></div></div>';
      h += '<div class="word-step-sample en" dir="ltr">' + step.words.slice(0, 3).join(' · ') + ' …</div>';
      h += '<div class="mini-progress"><div class="mini-progress-label"><span>' + done + ' کلمه نوشته‌شده</span><b>' + p + '٪</b></div><div class="bar"><i style="width:' + p + '%;background:' + col[0] + '"></i></div></div>';
      h += '<div class="word-step-actions"><button type="button" class="btn ' + (isCur ? 'btn-primary' : 'btn-soft') + '" data-act="nav" data-route="/writing/words/play?mode=picture&src=step&len=' + step.len + '">' + (complete ? '🔄 دوباره تمرین کن' : (isCur ? '✍️ شروع این مرحله' : 'شروع این مرحله')) + ' ←</button>';
      h += '<button type="button" class="btn btn-small btn-ghost" data-act="nav" data-route="/writing/words/play?mode=scramble&src=step&len=' + step.len + '">🧩 حروف به‌هم‌ریخته</button></div></article>';
    });
    h += '</div>';
    h += '<div class="guide-strip card"><div class="guide-avatar">🤖</div><div><b>راهنمای نوشتن:</b> اول کلمه را ببین و صدا را بشنو، بعد حرف‌ها را به ترتیب بچین. هر وقت گیر کردی، «یک حرف بیشتر نشانم بده» را بزن تا یک حرف دیگر برایت باز شود.</div></div>';
    h += '<details class="more-modes card" open><summary>🧰 حالت‌های بیشتر تمرین کلمه (اختیاری)</summary><div class="mode-grid compact">';
    Object.keys(WORD_MODES).forEach(function (m) {
      var info = WORD_MODES[m];
      h += '<button type="button" class="mode-card" data-act="nav" data-route="/writing/words/play?mode=' + m + '&src=default"><span class="mode-icon">' + info.icon + '</span><span><b>' + info.title + '</b><small>' + info.desc + '</small></span><span class="mode-arrow">←</span></button>';
    });
    h += '<button type="button" class="mode-card mistakes" data-act="nav" data-route="/writing/words/play?mode=picture&src=mistakes"><span class="mode-icon">📕</span><span><b>کلمه‌های اشتباه قبلی</b><small>' + (wrongCount ? wrongCount + ' کلمه در دفترچه اشتباه داری؛ همین‌ها را تمرین کن.' : 'اول یک دور تمرین کن؛ کلمه‌های سختت اینجا جمع می‌شوند.') + '</small></span><span class="mode-arrow">←</span></button>';
    h += '</div></details>';
    return h;
  }

  function makeWordItem(w) { var info = wordInfo(w); return { w: info.w, fa: info.fa, e: info.e }; }
  function ensureWordSession(mode, query) {
    query = query || {};
    var src = query.src || 'default';
    var sig = [mode, src, query.cat || '', query.word || '', query.words || '', query.level || ''].join('|');
    var ws = EA.state.writing.wordSession;
    if (ws && ws.sig === sig && (!ws.done || ws.justFinished)) { if (ws.justFinished) ws.justFinished = false; return ws; }
    var pool, stepLen = 0, stepTitle = '';
    if (src === 'step') {
      var steps = EA.store.wordSteps();
      var step = steps.find(function (x) { return x.len === (+query.len || 3); }) || steps[0];
      stepLen = step.len; stepTitle = step.title;
      var st = EA.store.getState();
      var notDone = step.words.filter(function (w) { var r = st.writing.words[w]; return !(r && r.done); });
      var doneW = step.words.filter(function (w) { var r = st.writing.words[w]; return !!(r && r.done); });
      pool = EA.store.pickFresh(notDone.concat(doneW), 12);
      if (!pool.length) pool = EA.store.pickFresh(step.words, 12);
    } else if (src === 'mistakes') pool = EA.store.practiceWords('mistakes', 12);
    else if (src === 'vocab' && query.word && EA.DATA.wordIndex[query.word]) {
      pool = [query.word].concat(EA.store.practiceWords('vocab', 11, [query.word]).filter(function (w) { return w !== query.word; }));
    } else if (src === 'vocab' && query.cat) {
      var cat = EA.DATA.vocab.find(function (c) { return c.id === query.cat; });
      pool = (cat ? cat.words.map(function (x) { return x.w; }) : []).concat(EA.store.practiceWords('vocab', 16)).filter(function (w, i, a) { return EA.DATA.wordIndex[w] && a.indexOf(w) === i; }).slice(0, 12);
    } else pool = EA.store.practiceWords('default', 12);
    var ws2 = { sig: sig, mode: mode, src: src, stepLen: stepLen, stepTitle: stepTitle, items: pool.map(makeWordItem), i: 0, phase: mode === 'cover' ? 'look' : 'input', attempts: 0, firstTry: true, hintUsed: false, showHint: false, reveal: false, lastAttempt: '', diff: '', hint: '', draft: '', hintCount: 1, bank: [], bankUsed: [], slots: [], locked: [], results: [], newly: null, done: false };
    prepareWordItem(ws2);
    EA.state.writing.wordSession = ws2;
    return ws2;
  }
  function prepareWordItem(s) {
    var it = s.items[s.i]; if (!it) return;
    s.phase = s.mode === 'cover' ? 'look' : 'input';
    s.attempts = 0; s.firstTry = true; s.hintUsed = false; s.showHint = false; s.reveal = false; s.lastAttempt = ''; s.diff = ''; s.hint = ''; s.draft = ''; s.hintCount = 1;
    setupWordTiles(s, it);
  }
  function wordModeTitle(s) {
    if (s.src === 'step') return s.stepTitle || 'کلمه‌های کوتاه';
    if (s.src === 'mistakes') return 'کلمه‌های اشتباه قبلی';
    if (s.src === 'vocab') return 'تمرین کلمه از بانک واژگان';
    return WORD_MODES[s.mode].title;
  }
  function renderWordPlay(query) {
    var s = ensureWordSession(query.mode || 'picture', query);
    var h = backBtn('/writing/words', s.src === 'step' ? 'مرحله‌های کلمه' : 'حالت‌های تمرین');
    if (s.done) return h + wordResult(s);
    var it = s.items[s.i]; if (!it) return h + '<div class="empty-state">کلمه‌ای برای تمرین نیست.</div>';
    var mode = s.mode;
    h += '<div class="session-top"><div><span class="section-kicker">' + EA.ui.esc(SRC_LABEL[s.src] || '') + (s.src === 'step' ? ' · ' + EA.ui.esc(WORD_MODES[s.mode].title) : '') + '</span><h3>' + EA.ui.esc(wordModeTitle(s)) + '</h3></div><span class="session-count">کلمه ' + (s.i + 1) + ' از ' + s.items.length + '</span></div>';
    h += '<div class="bar session-bar"><i style="width:' + Math.round(s.i / s.items.length * 100) + '%;background:#3E8EDE"></i></div>';
    h += '<div class="word-play card">';

    if (s.phase === 'look') {
      h += '<div class="look-stage"><div class="look-label">👀 خوب نگاه کن و گوش بده</div><div class="big-emoji">' + it.e + '</div><div class="look-word en" dir="ltr">' + EA.ui.esc(it.w) + '</div><div class="pattern-sound">' + EA.ui.esc(it.fa) + '</div><div class="look-actions"><button type="button" class="btn btn-accent" data-act="say" data-text="' + EA.ui.attr(it.w) + '">🔊 بشنو</button><button type="button" class="btn btn-primary" data-act="word-cover-now">🙈 پوشاندن و نوشتن</button></div><small class="fa cover-count" data-cover-count>به‌زودی کلمه پنهان می‌شود…</small></div>';
    } else if (s.phase === 'success') {
      h += '<div class="word-success"><div class="big-emoji">' + it.e + '</div><div class="success-burst">🎉 آفرین! درست نوشتی</div><div class="success-word en" dir="ltr">' + EA.ui.esc(it.w) + '</div><div class="pattern-sound">' + EA.ui.esc(it.fa) + '</div><div class="tip-box">💡 ' + EA.ui.esc(wordTip(it.w)) + '</div><button type="button" class="btn btn-primary btn-large" data-act="word-next">' + (s.i + 1 >= s.items.length ? 'دیدن نتیجه 🏁' : 'کلمه بعدی ←') + '</button></div>';
    } else if (s.phase === 'wrong') {
      var wrongReveal = revealFor(mode, s.attempts) || s.hintCount >= Math.max(1, it.w.length - 1);
      h += '<div class="wrong-panel"><div class="wrong-emoji">🤔</div><div class="wrong-title">نزدیک بود! بیا با هم درستش کنیم</div>';
      h += '<div class="attempt-label fa">نوشته تو:</div>' + s.diff;
      if (mode !== 'scramble' && mode !== 'build') h += '<div class="kid-guide simple wrong-guide">' + EA.ui.letterBoxes(it.w, s.hintCount) + '<p class="fa kid-guide-text">' + EA.ui.esc(EA.ui.kidHint(it.w, s.hintCount)) + '</p></div>';
      h += '<div class="hint-box"><b>💡 راهنما:</b> ' + EA.ui.esc(s.hint || wordTip(it.w));
      if (wrongReveal) h += '<br><b>پاسخ درست:</b> <span class="en answer-word" dir="ltr">' + EA.ui.esc(it.w) + '</span>';
      else if (mode === 'cover' && s.attempts < 2) h += '<br><b>دوباره نگاه کن:</b> <span class="en answer-word" dir="ltr">' + EA.ui.esc(it.w) + '</span>';
      h += '</div>';
      if (!wrongReveal) h += '<p class="fa small-note">نگران نباش! حرف‌های سبز درست‌اند. کلمه را با دقت نگاه کن و دوباره بچین. اگر سخت بود، «یک حرف بیشتر» را بزن.</p>';
      else h += '<p class="fa small-note">اشکالی ندارد! جواب را دیدی؛ حالا یک بار نگاهش کن، گوش کن و خودت از اول بچین.</p>';
      h += '<div class="wrong-actions"><button type="button" class="btn btn-primary btn-large" data-act="word-retry">🔄 دوباره بچین</button>' + (mode !== 'scramble' && mode !== 'build' && s.hintCount < Math.max(1, it.w.length - 1) ? '<button type="button" class="btn btn-ghost" data-act="word-hint">💡 یک حرف بیشتر</button>' : '') + '<button type="button" class="btn btn-ghost" data-act="word-spell">🔤 حرف‌به‌حرف</button><button type="button" class="btn btn-ghost" data-act="say" data-text="' + EA.ui.attr(it.w) + '">🔊 بشنو</button></div></div>';
    } else {
      /* input stage: نوشتن با لمس، بدون تایپ کردن */
      h += '<div class="word-stage">';
      if (mode !== 'cover') h += '<div class="stage-emoji">' + (mode === 'listen' ? '🎧' : it.e) + '</div>';
      else h += '<div class="stage-emoji small">' + it.e + '</div>';
      if (mode === 'listen') h += '<button type="button" class="big-speak-btn" data-act="say" data-text="' + EA.ui.attr(it.w) + '">🔊</button><div class="pattern-sound">' + EA.ui.esc(it.fa) + '</div><p class="fa small-note">هر چند بار که خواستی گوش کن، بعد حرف‌ها را بچین.</p>';
      else if (mode === 'picture') h += '<div class="pattern-sound">' + EA.ui.esc(it.fa) + '</div><p class="fa small-note">نام انگلیسی این تصویر را با دکمه‌های حروف بساز.</p>';
      else if (mode === 'cover') h += '<div class="pattern-sound">' + EA.ui.esc(it.fa) + '</div><p class="fa small-note">کلمه‌ای که دیدی را از حافظه بچین.</p>';
      else if (mode === 'missing') {
        var hidden = hiddenIdxs(it.w);
        h += '<div class="pattern-word" dir="ltr">' + it.w.split('').map(function (ch, i) { return hidden.indexOf(i) >= 0 ? '<span class="missing-char">?</span>' : '<span>' + ch + '</span>'; }).join('') + '</div><div class="pattern-sound">' + EA.ui.esc(it.fa) + ' ' + it.e + '</div><p class="fa small-note">حرف‌های جاافتاده را از پایین انتخاب کن.</p>';
      } else if (mode === 'scramble' || mode === 'build') {
        h += '<div class="pattern-sound">' + EA.ui.esc(it.fa) + ' ' + it.e + '</div><p class="fa small-note">' + (mode === 'scramble' ? 'حرف‌ها را طوری بچین که کلمه درست ساخته شود.' : 'از حرف‌های زیر کلمه را بساز؛ دو حرف اضافه هم هست!') + '</p>';
      }
      h += tapSlotsHtml(s, 'bank', 'slots', 'bankUsed', 'locked', 'word-place', 'word-unplace');
      if (mode !== 'scramble' && mode !== 'build' && mode !== 'missing') {
        h += '<p class="fa kid-guide-text tap-tip">' + EA.ui.esc(EA.ui.kidHint(it.w, s.hintCount)) + '</p>';
      }
      h += '<div class="word-hints-row"><button type="button" class="btn btn-small btn-soft" data-act="word-hint"' + (s.hintCount >= Math.max(1, it.w.length - 1) || mode === 'scramble' || mode === 'build' || mode === 'missing' ? ' disabled' : '') + '>' + (s.hintCount >= Math.max(1, it.w.length - 1) ? 'بیشترین راهنما' : '💡 یک حرف بیشتر نشانم بده') + '</button><button type="button" class="btn btn-small btn-ghost" data-act="word-spell">🔤 حرف‌به‌حرف</button><button type="button" class="btn btn-small btn-ghost" data-act="say" data-text="' + EA.ui.attr(it.w) + '">🔊 بشنو</button><button type="button" class="btn btn-small btn-ghost" data-act="word-skip">رد کردن ←</button></div>';
      h += '</div>';
    }
    h += '</div>';
    return h;
  }
  function revealFor(mode, attempts) { return attempts >= 2; }

  function wordSuccess(s, item) {
    s.results.push(s.firstTry);
    s.phase = 'success';
    /* هر کلمه که با کمک هم کامل شد، به عنوان «نوشته‌شده» ثبت می‌شود تا مرحله جلو برود. */
    EA.store.recordWordWrite(item.w, true, true);
    EA.store.recordSpelling(item.w, true);
    s.newly = EA.store.complete({ task: 'writing', type: 'writing', label: 'کلمه نوشته شد: ' + item.w, stars: s.firstTry ? 2 : 1, icon: '✏️' });
    EA.audio.ok(); EA.render();
    EA.ui.celebrate(s.newly, { always: true, small: true });
  }
  function wordWrong(s, item, attempt) {
    s.firstTry = false; s.attempts++;
    if (s.attempts === 1) { EA.store.recordWordWrite(item.w, false); EA.store.recordSpelling(item.w, false); }
    s.lastAttempt = attempt; s.diff = EA.ui.diffRow(item.w, attempt);
    s.hint = wordTip(item.w);
    /* بعد از هر اشتباه، یک حرف بیشتر از راهنما را نشان بده تا آسان‌تر شود. */
    if (['picture', 'listen', 'cover'].indexOf(s.mode) >= 0) s.hintCount = Math.min(Math.max(1, item.w.length - 1), (s.hintCount || 1) + 1);
    s.reveal = revealFor(s.mode, s.attempts);
    s.phase = 'wrong'; s.draft = '';
    setupWordTiles(s, item);
    EA.audio.no(); EA.render();
  }
  EA.actions['word-cover-now'] = function () {
    var s = EA.state.writing.wordSession; if (!s) return;
    s.phase = 'input'; EA.render();
  };
  EA.actions['word-place'] = function (d) {
    var s = EA.state.writing.wordSession; if (!s || s.phase !== 'input') return;
    var slot = placeLetter(s, 'bank', 'slots', 'bankUsed', 'locked', +d.tile);
    if (slot == null) return;
    EA.audio.click();
    var item = s.items[s.i];
    if (s.slots.indexOf(null) < 0) {
      var val = s.slots.join('');
      if (val === item.w) wordSuccess(s, item); else wordWrong(s, item, val);
    } else EA.render();
  };
  EA.actions['word-unplace'] = function (d) {
    var s = EA.state.writing.wordSession; if (!s || s.phase !== 'input') return;
    if (unplaceLetter(s, 'bank', 'slots', 'bankUsed', 'locked', +d.slot)) { EA.audio.click(); EA.render(); }
  };
  EA.actions['word-hint'] = function () {
    var s = EA.state.writing.wordSession; if (!s || (s.phase !== 'input' && s.phase !== 'wrong')) return;
    var it = s.items[s.i]; if (!it) return;
    s.hintUsed = true; s.showHint = true; s.firstTry = false;
    var maxHint = Math.max(1, it.w.length - 1);
    if ((s.hintCount || 1) < maxHint) {
      s.hintCount = (s.hintCount || 1) + 1;
      s.reveal = revealFor(s.mode, s.attempts) || s.hintCount >= maxHint;
      setupWordTiles(s, it);
      EA.audio.click();
    } else EA.ui.toast('بیشترین راهنما را دادی. حالا بقیه حروف را خودت بچین. ✍️', 'info', 2400);
    EA.render();
  };
  EA.actions['word-spell'] = function () {
    var s = EA.state.writing.wordSession; if (!s) return;
    var it = s.items[s.i]; if (!it) return;
    if (!EA.audio.enabled()) { EA.ui.toast('🔇 صدا خاموش است. با دکمه 🔊 بالای صفحه روشنش کن.', 'warn'); return; }
    EA.audio.speak(it.w.split('').join(', ') + '. ' + it.w, { rate: Math.min(0.7, EA.audio.currentRate()) });
  };
  EA.actions['word-retry'] = function () {
    var s = EA.state.writing.wordSession; if (!s) return;
    s.phase = 'input'; s.reveal = false; s.lastAttempt = ''; s.diff = ''; s.draft = '';
    setupWordTiles(s, s.items[s.i]);
    EA.render();
  };
  EA.actions['word-skip'] = function () {
    var s = EA.state.writing.wordSession; if (!s) return;
    var item = s.items[s.i]; s.results.push(false); s.firstTry = false;
    EA.state.writing.wordSession.done = false;
    s.i++;
    if (s.i >= s.items.length) { s.done = true; s.phase = 'done'; s.justFinished = true; EA.render(); return; }
    prepareWordItem(s); EA.render();
  };
  EA.actions['word-next'] = function () {
    var s = EA.state.writing.wordSession; if (!s) return;
    s.i++;
    if (s.i >= s.items.length) { s.done = true; s.phase = 'done'; s.justFinished = true; EA.render(); EA.ui.celebrate([], { always: true, small: true }); return; }
    prepareWordItem(s); EA.render();
  };
  function wordResult(s) {
    var total = s.items.length;
    var ok = s.results.filter(Boolean).length;
    var stars = s.results.filter(Boolean).length >= total - 1 ? 3 : s.results.filter(Boolean).length >= total / 2 ? 2 : 1;
    var h = '<div class="result-card card"><div class="result-emoji">' + (stars === 3 ? '🏆' : stars === 2 ? '🎖️' : '💪') + '</div><h2>' + (stars === 3 ? 'عالی بود! کلمه‌ها را خوب نوشتی!' : stars === 2 ? 'خیلی خوب بود! ادامه بده!' : 'تمرین خوبی بود؛ یک بار دیگر امتحان کن!') + '</h2><div class="result-score">' + ok + ' از ' + total + ' کلمه از تلاش اول درست <span>(' + (s.mode === 'scramble' || s.mode === 'build' ? 'با چیدن حروف' : 'با نوشتن') + ')</span></div><div class="result-stars">' + EA.ui.starsText(stars) + '</div>';
    if (s.src === 'mistakes') h += '<p class="fa small-note">کلمه‌های اشتباهت دوباره در مرور روزانه می‌آیند تا کامل یاد بگیری.</p>';
    h += '<div class="modal-actions"><button type="button" class="btn btn-primary btn-large" data-act="word-again">🔄 یک دور دیگر</button>';
    if (s.src === 'step' && s.stepLen && s.stepLen < 6) h += '<button type="button" class="btn btn-accent" data-act="nav" data-route="/writing/words/play?mode=picture&src=step&len=' + (s.stepLen + 1) + '">مرحله بعدی: کلمه‌های ' + EA.ui.faNum(s.stepLen + 1) + ' حرفی ←</button>';
    h += '<button type="button" class="btn btn-ghost" data-act="nav" data-route="/writing/words">بازگشت به مرحله‌ها</button><button type="button" class="btn btn-accent" data-act="nav" data-route="/spelling">📕 دفترچه املا</button></div></div>';
    return h;
  }
  EA.actions['word-again'] = function () { EA.state.writing.wordSession = null; EA.render(); };

  /* ============================================================
     STAGE 3 — DICTATION
  ============================================================ */
  function dictBackRoute(src) {
    if (src === 'game') return '/games';
    if (['due', 'wrong', 'forgotten', 'exam', 'daily', 'words'].indexOf(src) >= 0) return '/spelling';
    if (src === 'sentences' || src === 'story') return '/writing';
    return '/writing';
  }
  function buildDictItems(src, query) {
    var items = [];
    if (src === 'sentences') {
      EA.store.pickFresh(EA.DATA.sentenceLab.listen, 8, function (x) { return x.id; }, 'seenSentences').forEach(function (x) { items.push({ key: 's:' + x.id, type: 'sentence', text: x.en, fa: x.fa, emoji: '✍️' }); });
      return items;
    }
    if (src === 'story' && query.story) {
      var s = EA.DATA.stories.find(function (x) { return x.id === query.story; });
      if (s) EA.ui.shuffle(s.sentences.map(function (t, i) { return { t: t, fa: s.fa[i] }; })).slice(0, 8).forEach(function (x, i) { items.push({ key: 's:story-' + s.id + '-' + i, type: 'sentence', text: x.t, fa: x.fa, emoji: s.emoji }); });
      return items;
    }
    var words = [];
    if (src === 'words') words = String(query.words || '').split(',').map(function (w) { return w.trim().toLowerCase(); }).filter(function (w) { return !!EA.DATA.wordIndex[w]; });
    else if (src === 'exam') words = EA.store.practiceWords('exam', 12);
    else if (src === 'game') {
      var easy = EA.DATA.wordBank.filter(function (x) { return x.w.length <= 5; }).map(function (x) { return x.w; });
      words = EA.store.practiceWords('default', 12, easy);
    }
    else if (src === 'wrong') words = EA.store.practiceWords('wrong', 12);
    else if (src === 'forgotten') words = EA.store.practiceWords('forgotten', 12);
    else if (src === 'due') words = EA.store.practiceWords('due', 12);
    else if (src === 'daily') {
      var step = EA.store.currentWordStep();
      var stepWords = step ? step.words : [];
      words = stepWords.length ? EA.store.practiceWords('default', 12, stepWords) : EA.store.practiceWords('daily', 12);
    }
    else words = EA.store.practiceWords('daily', 12);
    words.forEach(function (w) { var info = wordInfo(w); items.push({ key: 'w:' + w, type: 'word', text: w, fa: info.fa, emoji: info.e }); });
    return items;
  }
  function ensureDict(query) {
    query = query || {};
    var src = query.src || 'daily';
    var sig = [src, query.words || '', query.story || ''].join('|');
    var d = EA.state.writing.dict;
    if (d && d.sig === sig && (!d.done || d.justFinished)) { if (d.justFinished) d.justFinished = false; return d; }
    var items = buildDictItems(src, query);
    d = { sig: sig, src: src, items: items, i: 0, phase: items.length ? 'input' : 'empty', currentAttempts: 0, revealed: false, lastAttempt: '', diff: '', hint: '', results: [], solvedItems: [], newly: null, done: false, draft: '', guideShown: 0, usedGuide: false, letters: [], slots: [], locked: [], bankUsed: [], sTiles: [], sUsed: [], sPicked: [] };
    EA.state.writing.dict = d;
    if (items.length) resetDictItem(d);
    return d;
  }
  /* برای دیکته: حرف‌های کلمه + چند حرف اضافه در بانک حروف می‌آیند. راهنما حرف‌های اول را قفل می‌کند. */
  function setupDictTiles(d, item) {
    if (!item) return;
    if (item.type === 'word') {
      var w = item.text, n = w.length, i;
      var gc = Math.min(Math.max(0, d.guideShown || 0), Math.max(0, n - 1));
      d.slots = new Array(n).fill(null); d.locked = new Array(n).fill(false);
      for (i = 0; i < gc; i++) { d.slots[i] = w[i]; d.locked[i] = true; }
      var rest = [];
      for (i = gc; i < n; i++) rest.push(w[i]);
      var decoys = n <= 3 ? 1 : 2, added = 0, tries = 0;
      while (added < decoys && tries++ < 80) {
        var ch = ABC[Math.floor(Math.random() * 26)];
        if (w.indexOf(ch) < 0 && rest.indexOf(ch) < 0) { rest.push(ch); added++; }
      }
      d.letters = EA.ui.shuffle(rest);
      d.bankUsed = new Array(d.letters.length).fill(false);
      d.sTiles = []; d.sUsed = []; d.sPicked = [];
    } else {
      d.slots = []; d.locked = []; d.letters = []; d.bankUsed = [];
      d.sTiles = sentenceTiles(item.text);
      d.sUsed = new Array(d.sTiles.length).fill(false);
      d.sPicked = [];
    }
  }
  function resetDictItem(d) {
    d.phase = 'input'; d.currentAttempts = 0; d.revealed = false; d.lastAttempt = ''; d.diff = ''; d.hint = ''; d.draft = ''; d.guideShown = 0; d.usedGuide = false;
    setupDictTiles(d, d.items[d.i]);
  }
  function dictHintText(item, d) {
    var n = d.currentAttempts;
    if (item.type === 'word') {
      var w = item.text;
      if (n <= 1) return 'اول کلمه را دوباره گوش کن. ' + wordTip(w) + ' کلمه ' + w.length + ' حرف دارد.';
      return 'حرف اول «' + w[0] + '» است' + (w.length > 2 ? ' و حرف آخر «' + w[w.length - 1] + '»' : '') + '. ' + wordTip(w);
    }
    var words = tokensOf(item.text);
    if (n <= 1) return 'اول جمله را دوباره گوش کن. جمله ' + words.length + ' کلمه دارد.';
    if (n === 2) return 'جمله با کلمه «' + words[0] + '» شروع می‌شود و ' + words.length + ' کلمه دارد.';
    return 'به بخش‌های جمله دقت کن: «' + words.slice(0, 3).join(' ') + (words.length > 3 ? ' …' : '') + '»';
  }
  function dictWrongWords(item) {
    if (item.type !== 'word') return [];
    return [item.text];
  }
  function renderDictation(query) {
    var d = ensureDict(query);
    var h = backBtn(dictBackRoute(d.src), 'بازگشت');
    if (!d.items.length) return h + '<div class="empty-state card">کلمه‌ای برای این تمرین پیدا نشد. <button type="button" class="btn btn-primary" data-act="nav" data-route="/spelling">بازگشت به املا</button></div>';
    if (d.done) return h + dictResult(d);
    var item = d.items[d.i];
    h += '<div class="session-top"><div><span class="section-kicker">🎧 مرحله ۳ · دیکته شنیداری</span><h3>' + EA.ui.esc(SRC_LABEL[d.src] || 'دیکته') + '</h3></div><span class="session-count">' + (d.i + 1) + ' از ' + d.items.length + '</span></div>';
    h += '<div class="bar session-bar"><i style="width:' + Math.round(d.i / d.items.length * 100) + '%;background:#2A9D8F"></i></div>';
    h += '<div class="dict-card card">';
    if (d.phase === 'correct') {
      h += '<div class="word-success"><div class="success-burst">✅ آفرین! درست نوشتی</div>';
      if (item.type === 'word') h += '<div class="big-emoji">' + item.emoji + '</div><div class="success-word en" dir="ltr">' + EA.ui.esc(item.text) + '</div><div class="pattern-sound">' + EA.ui.esc(item.fa) + '</div><div class="tip-box">💡 ' + EA.ui.esc(wordTip(item.text)) + '</div>';
      else h += '<div class="success-sentence en" dir="ltr">' + EA.ui.esc(item.text) + '</div><div class="pattern-sound">' + EA.ui.esc(item.fa) + '</div>';
      h += '<div class="wrong-actions"><button type="button" class="btn btn-primary btn-large" data-act="dict-next">' + (d.i + 1 >= d.items.length ? 'دیدن نتیجه 🏁' : 'عبارت بعدی ←') + '</button><button type="button" class="btn btn-ghost" data-act="dict-play">🔊 بشنو</button></div></div>';
    } else if (d.phase === 'hint') {
      h += '<div class="wrong-panel"><div class="wrong-emoji">' + (d.revealed ? '💡' : '🤔') + '</div><div class="wrong-title">' + (d.revealed ? 'این بار جواب را ببین و دوباره خودت بچین' : 'نزدیک بود! اول خوب گوش کن') + '</div>';
      h += '<div class="attempt-label fa">نوشته تو:</div>' + d.diff;
      h += '<div class="hint-box"><b>💡 راهنما:</b> ' + EA.ui.esc(d.hint) + '</div>';
      if (d.revealed) h += '<div class="answer-reveal"><span class="fa">پاسخ درست:</span><span class="en" dir="ltr">' + EA.ui.esc(item.text) + '</span>' + (item.fa ? '<small class="fa">' + EA.ui.esc(item.fa) + '</small>' : '') + '</div>';
      h += '<p class="fa small-note">' + (d.revealed ? 'حالا پاسخ درست را یک بار بخوان و گوش کن، بعد خودت از اول بچین.' : 'قبل از دیدن جواب، یک بار دیگر تلاش کن. اگر باز هم اشتباه شد، راهنمای بیشتری می‌گیری.') + '</p>';
      h += '<div class="wrong-actions"><button type="button" class="btn btn-primary btn-large" data-act="dict-retry">🔄 تلاش دوباره</button><button type="button" class="btn btn-ghost" data-act="dict-play">🔊 دوباره بشنو</button></div></div>';
    } else {
      h += '<div class="dict-stage"><div class="dict-emoji">' + (item.type === 'word' ? item.emoji : '✍️') + '</div><div class="pattern-sound">' + EA.ui.esc(item.fa) + '</div>';
      h += '<button type="button" class="big-speak-btn" data-act="dict-play">🔊</button><p class="fa small-note">' + (item.type === 'word' ? 'کلمه را بشنو و با دکمه‌های حروف بنویس. هر چند بار که خواستی دوباره گوش کن.' : 'جمله را بشنو و کلمه‌هایش را به ترتیب بچین. هر چند بار که خواستی دوباره گوش کن.') + '</p>';
      if (item.type === 'word') {
        h += tapSlotsHtml(d, 'letters', 'slots', 'bankUsed', 'locked', 'dict-place', 'dict-unplace');
        h += '<div class="word-hints-row"><button type="button" class="btn btn-small btn-soft" data-act="dict-guide"' + ((d.guideShown || 0) >= item.text.length - 1 ? ' disabled' : '') + '>' + ((d.guideShown || 0) >= item.text.length - 1 ? 'بیشترین راهنما' : '💡 یک حرف بیشتر نشانم بده') + '</button><button type="button" class="btn btn-small btn-ghost" data-act="dict-play-slow">🐢 آهسته</button><button type="button" class="btn btn-small btn-ghost" data-act="dict-skip">رد کردن ←</button></div>';
      } else {
        var sn = d.sTiles.length;
        h += '<div class="order-slots" dir="ltr">';
        for (var sk = 0; sk < sn; sk++) {
          var spi = d.sPicked[sk];
          h += spi != null ? '<button type="button" class="order-slot filled" data-act="dict-unpick" data-pos="' + sk + '">' + EA.ui.esc(d.sTiles[spi]) + '</button>' : '<span class="order-slot">' + EA.ui.faNum(sk + 1) + '</span>';
        }
        h += '</div><div class="order-bank" dir="ltr">' + d.sTiles.map(function (t, ti) { return '<button type="button" class="order-token' + (d.sUsed[ti] ? ' used' : '') + '" data-act="dict-pick" data-tile="' + ti + '"' + (d.sUsed[ti] ? ' disabled' : '') + '>' + EA.ui.esc(t) + '</button>'; }).join('') + '</div>';
        h += '<div class="word-hints-row"><button type="button" class="btn btn-small btn-ghost" data-act="dict-unpick-last"' + (d.sPicked.length ? '' : ' disabled') + '>↩️ برداشتن آخری</button><button type="button" class="btn btn-small btn-ghost" data-act="dict-play-slow">🐢 آهسته</button><button type="button" class="btn btn-small btn-ghost" data-act="dict-skip">رد کردن ←</button></div>';
      }
      h += '<div class="tip-box small">🔤 ' + (item.type === 'word' ? 'تعداد حروف: ' + EA.ui.faNum(item.text.length) : 'تعداد کلمه‌ها: ' + EA.ui.faNum(tokensOf(item.text).length)) + ' — اشتباه‌ها به دفترچه املا می‌روند.</div></div>';
    }
    h += '</div>';
    return h;
  }
  EA.actions['dict-guide'] = function () {
    var d = EA.state.writing.dict; if (!d) return;
    var item = d.items[d.i]; if (!item || item.type !== 'word') return;
    var max = Math.max(0, item.text.length - 1);
    if ((d.guideShown || 0) >= max) { EA.ui.toast('بیشترین راهنما را دادی. حالا بقیه حروف را خودت بچین. ✍️', 'info', 2200); return; }
    d.guideShown = Math.min(max, (d.guideShown || 0) + 1);
    d.usedGuide = true;
    setupDictTiles(d, item);
    EA.audio.click(); EA.render();
  };
  EA.actions['dict-place'] = function (d) {
    var s = EA.state.writing.dict; if (!s || s.phase !== 'input') return;
    var item = s.items[s.i]; if (!item || item.type !== 'word') return;
    var slot = placeLetter(s, 'letters', 'slots', 'bankUsed', 'locked', +d.tile);
    if (slot == null) return;
    EA.audio.click();
    if (s.slots.indexOf(null) < 0) dictCheck(s, s.slots.join('')); else EA.render();
  };
  EA.actions['dict-unplace'] = function (d) {
    var s = EA.state.writing.dict; if (!s || s.phase !== 'input') return;
    if (unplaceLetter(s, 'letters', 'slots', 'bankUsed', 'locked', +d.slot)) { EA.audio.click(); EA.render(); }
  };
  EA.actions['dict-pick'] = function (d) {
    var s = EA.state.writing.dict; if (!s || s.phase !== 'input') return;
    var ti = +d.tile; if (s.sUsed[ti]) return;
    s.sUsed[ti] = true; s.sPicked.push(ti); EA.audio.click();
    if (s.sPicked.length === s.sTiles.length) dictCheck(s, s.sPicked.map(function (i) { return s.sTiles[i]; }).join(' '));
    else EA.render();
  };
  EA.actions['dict-unpick'] = function (d) {
    var s = EA.state.writing.dict; if (!s || s.phase !== 'input') return;
    var pos = +d.pos; if (pos < 0 || pos >= s.sPicked.length) return;
    s.sUsed[s.sPicked[pos]] = false; s.sPicked.splice(pos, 1); EA.render();
  };
  EA.actions['dict-unpick-last'] = function () {
    var s = EA.state.writing.dict; if (!s || s.phase !== 'input' || !s.sPicked.length) return;
    s.sUsed[s.sPicked.pop()] = false; EA.render();
  };
  EA.actions['dict-play'] = function (d, el) {
    var s = EA.state.writing.dict; if (!s) return;
    var item = s.items[s.i]; if (!item) return;
    if (!EA.audio.enabled()) { EA.ui.toast('🔇 صدا خاموش است. با دکمه 🔊 بالای صفحه روشنش کن.', 'warn'); return; }
    EA.audio.speak(item.text, { rate: EA.audio.currentRate() });
  };
  EA.actions['dict-play-slow'] = function () {
    var s = EA.state.writing.dict; if (!s) return;
    var item = s.items[s.i]; if (!item) return;
    if (!EA.audio.enabled()) { EA.ui.toast('🔇 صدا خاموش است. با دکمه 🔊 روشنش کن.', 'warn'); return; }
    EA.audio.speak(item.text, { rate: 0.5 });
  };
  function dictCheck(d, raw) {
    var item = d.items[d.i]; if (!item) return;
    var val = normSent(raw);
    if (!val) { EA.ui.toast('اول آنچه شنیدی را با دکمه‌ها بساز. ✍️', 'warn', 1800); return; }
    d.draft = raw;
    if (val === normSent(item.text)) {
      var attempts = d.currentAttempts + 1;
      var firstTry = attempts === 1 && !d.usedGuide;
      EA.store.recordDictation(item.key, item.text, true, firstTry ? 1 : Math.max(2, attempts));
      if (item.type === 'word') { EA.store.recordWordWrite(item.text, true, firstTry); EA.store.recordSpelling(item.text, true); }
      else {
        var targetWords = tokensOf(normSent(item.text));
        targetWords.forEach(function (w) { if (EA.DATA.wordIndex[w]) EA.store.recordSpelling(w, true); });
      }
      d.results.push(firstTry); d.solvedItems.push({ text: item.text, firstTry: firstTry, fa: item.fa });
      d.newly = EA.store.complete({ task: 'spelling', type: 'spelling', label: 'دیکته درست: ' + item.text, stars: firstTry ? 3 : 2, icon: '🎧' });
      d.phase = 'correct'; d.revealed = false;
      EA.audio.ok(); EA.render(); EA.ui.celebrate(d.newly, { always: true, small: true });
      return;
    }
    /* اشتباه: اول راهنما، بعد از سه تلاش پاسخ درست. */
    d.currentAttempts++;
    if (d.currentAttempts === 1) {
      if (item.type === 'word') { EA.store.recordWordWrite(item.text, false); EA.store.recordSpelling(item.text, false); }
      else {
        var target = tokensOf(normSent(item.text));
        target.forEach(function (w) { if (EA.DATA.wordIndex[w]) EA.store.recordSpelling(w, false); });
      }
    }
    d.lastAttempt = raw; d.diff = item.type === 'word' ? EA.ui.diffRow(item.text, String(raw).trim()) : '';
    d.revealed = d.currentAttempts >= 3;
    if (item.type === 'word') d.guideShown = Math.min(Math.max(0, item.text.length - 1), Math.max(1, (d.guideShown || 0) + 1));
    d.hint = dictHintText(item, d);
    d.phase = 'hint'; d.draft = '';
    setupDictTiles(d, item);
    EA.audio.no(); EA.render();
  }
  EA.actions['dict-retry'] = function () {
    var d = EA.state.writing.dict; if (!d) return;
    d.phase = 'input'; d.revealed = false; d.lastAttempt = ''; d.diff = ''; d.hint = ''; d.draft = '';
    setupDictTiles(d, d.items[d.i]);
    EA.render();
  };
  EA.actions['dict-skip'] = function () {
    var d = EA.state.writing.dict; if (!d) return;
    var item = d.items[d.i];
    d.results.push(false); d.solvedItems.push({ text: item.text, firstTry: false, skipped: true, fa: item.fa });
    if (item.type === 'word') { EA.store.recordSpelling(item.text, false); }
    dictAdvance(d);
  };
  EA.actions['dict-next'] = function () { var d = EA.state.writing.dict; if (d) dictAdvance(d); };
  function dictAdvance(d) {
    d.i++;
    if (d.i >= d.items.length) {
      d.done = true; d.phase = 'done'; d.justFinished = true;
      if (d.src === 'game') {
        EA.store.recordGame('listen', d.results.filter(Boolean).length, d.items.length);
      }
      if (d.src === 'exam') {
        var pctn = Math.round(d.results.filter(Boolean).length / d.items.length * 100);
        var st = EA.store.getState();
        if (pctn > (st.spelling.examBest || 0)) { st.spelling.examBest = pctn; st.spelling.tests = (st.spelling.tests || 0) + 1; EA.store.save(); }
        else { st.spelling.tests = (st.spelling.tests || 0) + 1; EA.store.save(); }
      }
      EA.render(); EA.ui.celebrate([], { always: true });
      return;
    }
    resetDictItem(d);
    EA.render();
  }
  function dictResult(d) {
    var total = d.items.length, first = d.results.filter(Boolean).length;
    var pctn = total ? Math.round(first / total * 100) : 0;
    var stars = pctn >= 80 ? 3 : pctn >= 50 ? 2 : 1;
    var wrong = d.solvedItems.filter(function (x) { return !x.firstTry; });
    var h = '<div class="result-card card"><div class="result-emoji">' + (stars === 3 ? '🏆' : stars === 2 ? '🎖️' : '💪') + '</div><h2>' + (stars === 3 ? 'آفرین قهرمان دیکته! 🎉' : stars === 2 ? 'خیلی خوب بود! 🎉' : 'اشکالی ندارد، تمرین کن! 💪') + '</h2><div class="result-score">' + first + ' از ' + total + ' مورد را از تلاش اول درست نوشتی <span>(' + pctn + '٪)</span></div><div class="result-stars">' + EA.ui.starsText(stars) + '</div>';
    if (d.src === 'exam') h += '<p class="fa small-note">🏅 بهترین نتیجه آزمون املا: ' + (EA.store.getState().spelling.examBest || 0) + '٪</p>';
    if (wrong.length) {
      h += '<div class="review-list"><b class="fa">این موردها را بیشتر تمرین کن:</b><div class="chip-row">' + wrong.map(function (x) { return '<span class="review-chip en" dir="ltr">' + EA.ui.esc(x.text) + '</span>'; }).join('') + '</div><small class="fa">این کلمه‌ها در دفترچه املا ذخیره شدند و در مرورهای بعدی اول می‌آیند.</small></div>';
    } else h += '<div class="comp-feedback good">همه را از تلاش اول درست نوشتی! عالی بود.</div>';
    h += '<div class="modal-actions"><button type="button" class="btn btn-primary btn-large" data-act="dict-again">🔄 یک بار دیگر</button>' + (wrong.length ? '<button type="button" class="btn btn-accent" data-act="nav" data-route="/writing/dictation?src=wrong">📕 تمرین کلمه‌های اشتباه</button>' : '') + '<button type="button" class="btn btn-ghost" data-act="nav" data-route="' + dictBackRoute(d.src) + '">بازگشت</button></div></div>';
    return h;
  }
  EA.actions['dict-again'] = function (query) { EA.state.writing.dict = null; EA.render(); };

  /* ============================================================
     STAGE 4 — SENTENCE LAB
  ============================================================ */
  function renderSentenceHome() {
    var h = backBtn('/writing', 'نوشتن');
    var st = EA.store.getState();
    h += '<div class="section-heading"><div><span class="section-kicker">📝 مرحله ۴</span><h3>کارگاه جمله‌سازی</h3></div><span class="hint-text">' + EA.store.countKeys(st.writing.sentences) + ' تمرین انجام شده</span></div>';
    h += '<p class="lead-fa">جمله‌سازی پل بین کلمه و متن است. شش نوع تمرین را امتحان کن؛ هر کدام ۸ سؤال کوتاه دارد.</p>';
    h += '<div class="mode-grid">';
    Object.keys(SENT_MODES).forEach(function (m) {
      var info = SENT_MODES[m];
      h += '<button type="button" class="mode-card card" data-act="nav" data-route="/writing/sentences/' + m + '"><span class="mode-icon">' + info.icon + '</span><span><b>' + info.title + '</b><small>' + info.desc + '</small></span><span class="mode-arrow">←</span></button>';
    });
    h += '</div>';
    return h;
  }
  function pickSent(list, n) {
    return EA.store.pickFresh(list, n, function (x) { return x.id; }, 'seenSentences');
  }
  function sentencePool(mode, query) {
    var L = EA.DATA.sentenceLab;
    if (mode === 'reorder') return pickSent(L.reorder, 8).map(function (x) { return Object.assign({}, x, { tokens: EA.ui.shuffle(tokensOf(x.en).map(function (t, i) { return { t: t, idx: i }; })) }); });
    if (mode === 'fill') return pickSent(L.fill, 8).map(function (x) { return Object.assign({}, x); });
    if (mode === 'choose') return pickSent(L.choose, 8).map(function (x) { return Object.assign({}, x, { opts: EA.ui.shuffle(x.options.map(function (t, i) { return { t: t, orig: i }; })) }); });
    if (mode === 'picture') return pickSent(L.picture, 8).map(function (x) { return Object.assign({}, x); });
    if (mode === 'copy') return pickSent(L.copy, 8).map(function (x) { return Object.assign({}, x); });
    if (mode === 'listen') {
      if (query && query.story) {
        var st = EA.DATA.stories.find(function (x) { return x.id === query.story; });
        if (st) {
          return EA.ui.shuffle(st.sentences.map(function (t, i) { return { t: t, fa: st.fa[i], i: i }; })).slice(0, 8).map(function (x) {
            return { id: 'story-' + st.id + '-' + x.i, en: x.t, fa: x.fa, emoji: st.emoji, fromStory: st.titleFa };
          });
        }
      }
      return pickSent(L.listen, 8).map(function (x) { return Object.assign({ emoji: '🎧' }, x); });
    }
    return [];
  }
  function ensureSentSession(mode, query) {
    query = query || {};
    if (!SENT_MODES[mode]) return null;
    var sig = [mode, query.story || ''].join('|');
    var s = EA.state.writing.sentSession;
    if (s && s.sig === sig && (!s.done || s.justFinished)) { if (s.justFinished) s.justFinished = false; return s; }
    var s2 = { sig: sig, mode: mode, story: query.story || '', items: sentencePool(mode, query), i: 0, phase: 'input', attempts: 0, firstTry: true, draft: '', picked: [], pickedWords: [], picBank: [], wrongPicks: [], results: [], revealed: false, lastAttempt: '', diff: '', hint: '', hintLevel: 0, hidden: false, letters: [], slots: [], locked: [], bankUsed: [], buildTiles: [], buildUsed: [], buildPicked: [], newly: null, done: false };
    EA.state.writing.sentSession = s2;
    resetSentItem(s2);
    return s2;
  }
  /* برای «تکمیل جمله»: حرف‌های کلمهٔ جواب درهم می‌شوند؛ راهنما حرف‌های اول را قفل می‌کند. */
  function setupFillTiles(s, item) {
    var w = item.answer, i;
    var lock = Math.max(0, Math.min(w.length - 1, s.hintLevel || 0));
    s.slots = new Array(w.length).fill(null); s.locked = new Array(w.length).fill(false);
    for (i = 0; i < lock; i++) { s.slots[i] = w[i]; s.locked[i] = true; }
    var rest = [];
    for (i = lock; i < w.length; i++) rest.push(w[i]);
    s.letters = EA.ui.shuffle(rest);
    s.bankUsed = new Array(s.letters.length).fill(false);
  }
  function resetSentItem(s) {
    s.phase = 'input'; s.attempts = 0; s.firstTry = true; s.draft = ''; s.picked = []; s.pickedWords = []; s.wrongPicks = []; s.revealed = false; s.lastAttempt = ''; s.diff = ''; s.hint = ''; s.hintLevel = 0; s.hidden = false;
    var item = s.items[s.i]; if (!item) return;
    s.letters = []; s.slots = []; s.locked = []; s.bankUsed = []; s.buildTiles = []; s.buildUsed = []; s.buildPicked = []; s.picBank = [];
    if (s.mode === 'fill') setupFillTiles(s, item);
    else if (s.mode === 'picture') s.picBank = EA.ui.shuffle(item.bank.slice());
    else if (s.mode === 'copy') s.buildTiles = sentenceTiles(item.text);
    else if (s.mode === 'listen') s.buildTiles = sentenceTiles(item.en);
  }
  function sentBuilderHtml(s) {
    var n = s.buildTiles.length, k, pi;
    var slots = '<div class="order-slots" dir="ltr">';
    for (k = 0; k < n; k++) {
      pi = s.buildPicked[k];
      slots += pi != null ? '<button type="button" class="order-slot filled" data-act="sent-build-unplace" data-pos="' + k + '">' + EA.ui.esc(s.buildTiles[pi]) + '</button>' : '<span class="order-slot">' + EA.ui.faNum(k + 1) + '</span>';
    }
    slots += '</div>';
    var bank = '<div class="order-bank" dir="ltr">' + s.buildTiles.map(function (t, ti) {
      return '<button type="button" class="order-token' + (s.buildUsed[ti] ? ' used' : '') + '" data-act="sent-build-pick" data-tile="' + ti + '"' + (s.buildUsed[ti] ? ' disabled' : '') + '>' + EA.ui.esc(t) + '</button>';
    }).join('') + '</div>';
    return slots + bank + '<div class="word-hints-row"><button type="button" class="btn btn-small btn-ghost" data-act="sent-build-undo"' + (s.buildPicked.length ? '' : ' disabled') + '>↩️ برداشتن آخری</button></div>';
  }
  function sentPictureHtml(s) {
    var slots = '<div class="order-slots pic-slots" dir="ltr">';
    if (!s.pickedWords.length) slots += '<span class="order-slot placeholder fa">جمله‌ات اینجا ساخته می‌شود</span>';
    s.pickedWords.forEach(function (w, k) {
      slots += '<button type="button" class="order-slot filled" data-act="sent-pic-remove" data-pos="' + k + '">' + EA.ui.esc(w) + '</button>';
    });
    slots += '</div>';
    var bank = '<div class="word-bank" dir="ltr">' + s.picBank.map(function (w) {
      return '<button type="button" class="word-chip en" data-act="sent-bank" data-word="' + EA.ui.attr(w) + '">' + EA.ui.esc(w) + '</button>';
    }).join('') + '</div>';
    return slots + bank;
  }
  function sentTarget(item, mode) {
    if (mode === 'fill') return item.before + ' ' + item.answer + ' ' + item.after;
    if (mode === 'picture') return item.answer;
    if (mode === 'copy') return item.text;
    if (mode === 'listen') return item.en;
    if (mode === 'reorder') return item.en;
    if (mode === 'choose') return String(item.sentence || '').replace('___', item.options[item.answer]);
    return item.sentence || '';
  }
  function renderSentencePlay(mode, query) {
    var s = ensureSentSession(mode, query);
    var h = backBtn('/writing/sentences', 'کارگاه جمله');
    if (!s) return h + '<div class="empty-state">این تمرین پیدا نشد.</div>';
    if (!s.items.length) return h + '<div class="empty-state card">تمرینی برای این بخش نیست.</div>';
    if (s.done) return h + sentenceResult(s);
    var item = s.items[s.i]; var info = SENT_MODES[mode];
    h += '<div class="session-top"><div><span class="section-kicker">📝 کارگاه جمله · ' + EA.ui.esc(info.title) + '</span><h3>' + (s.story && mode === 'listen' ? 'جمله‌های داستان «' + EA.ui.esc((EA.DATA.stories.find(function (x) { return x.id === s.story; }) || {}).titleFa || '') + '»' : EA.ui.esc(info.desc)) + '</h3></div><span class="session-count">' + (s.i + 1) + ' از ' + s.items.length + '</span></div>';
    h += '<div class="bar session-bar"><i style="width:' + Math.round(s.i / s.items.length * 100) + '%;background:#7C6BE8"></i></div>';
    h += '<div class="sent-card card">';

    if (s.phase === 'success' || s.phase === 'hint') {
      if (s.phase === 'success') {
        var shownSent = (mode === 'picture' && s.pickedWords.length) ? (s.pickedWords.join(' ') + '.') : sentTarget(item, mode);
        h += '<div class="word-success"><div class="success-burst">✅ آفرین! جمله درست است</div><div class="success-sentence en" dir="ltr">' + EA.ui.esc(shownSent) + '</div>' + (item.fa ? '<div class="pattern-sound">' + EA.ui.esc(item.fa) + '</div>' : '') + '<div class="wrong-actions"><button type="button" class="btn btn-primary btn-large" data-act="sent-next">' + (s.i + 1 >= s.items.length ? 'دیدن نتیجه 🏁' : 'تمرین بعدی ←') + '</button><button type="button" class="btn btn-ghost" data-act="sent-play">🔊 بشنو</button></div></div>';
      } else {
        h += '<div class="wrong-panel"><div class="wrong-emoji">🤔</div><div class="wrong-title">' + (s.revealed ? 'پاسخ را ببین و دوباره خودت بچین' : 'نزدیک بود! دوباره فکر کن') + '</div>';
        if (s.diff) { h += '<div class="attempt-label fa">نوشته تو:</div>' + s.diff; }
        if (s.hint) h += '<div class="hint-box"><b>💡 راهنما:</b> ' + EA.ui.esc(s.hint) + '</div>';
        if (s.revealed) h += '<div class="answer-reveal"><span class="fa">پاسخ درست:</span><span class="en" dir="ltr">' + EA.ui.esc(sentTarget(item, mode)) + '</span></div>';
        h += '<div class="wrong-actions"><button type="button" class="btn btn-primary btn-large" data-act="sent-retry">🔄 تلاش دوباره</button><button type="button" class="btn btn-ghost" data-act="sent-play">🔊 بشنو</button></div></div>';
      }
      h += '</div>';
      return h;
    }

    if (mode === 'reorder') {
      h += '<div class="sent-prompt"><span class="fa">این جمله را به ترتیب درست بچین:</span><div class="sent-meaning fa">' + EA.ui.esc(item.fa) + ' ' + (item.emoji || '') + '</div></div>';
      h += '<div class="order-slots" dir="ltr">' + item.tokens.map(function (_, k) { return '<span class="order-slot' + (k < s.picked.length ? ' filled' : '') + '">' + (k < s.picked.length ? EA.ui.esc(s.picked[k].t) : (k + 1)) + '</span>'; }).join('') + '</div>';
      h += '<div class="order-bank" dir="ltr">' + item.tokens.map(function (tk, ti) { var used = s.picked.some(function (p) { return p.ti === ti; }); return '<button type="button" class="order-token' + (used ? ' used' : '') + '" data-act="sent-token" data-ti="' + ti + '"' + (used ? ' disabled' : '') + '>' + EA.ui.esc(tk.t) + '</button>'; }).join('') + '</div>';
      h += '<div class="word-hints-row"><button type="button" class="btn btn-small btn-ghost" data-act="sent-undo"' + (s.picked.length ? '' : ' disabled') + '>↩️ برداشتن آخری</button><button type="button" class="btn btn-small btn-ghost" data-act="sent-play">🔊 بشنو</button></div>';
    } else if (mode === 'choose') {
      h += '<div class="sent-prompt"><div class="choose-sentence en" dir="ltr">' + EA.ui.esc(item.sentence).replace(/___/g, '<span class="blank-word">___</span>') + '</div><div class="sent-meaning fa">' + EA.ui.esc(item.fa) + '</div></div>';
      h += '<div class="choose-options">' + item.opts.map(function (op) { var cls = 'quiz-option en'; if (s.wrongPicks.indexOf(op.orig) >= 0) cls += ' bad disabled'; return '<button type="button" class="' + cls + '" dir="ltr" data-act="sent-choose" data-orig="' + op.orig + '"' + (s.wrongPicks.indexOf(op.orig) >= 0 ? ' disabled' : '') + '>' + EA.ui.esc(op.t) + '</button>'; }).join('') + '</div>';
      if (s.attempts > 0) h += '<div class="comp-feedback bad">این گزینه درست نیست. به معنی جمله و فعل آن دقت کن و دوباره انتخاب کن.</div>';
    } else if (mode === 'fill') {
      h += '<div class="sent-prompt"><div class="choose-sentence en" dir="ltr">' + EA.ui.esc(item.before) + ' <span class="blank-word">___</span> ' + EA.ui.esc(item.after) + '</div><div class="sent-meaning fa">' + EA.ui.esc(item.fa) + '</div></div>';
      h += tapSlotsHtml(s, 'letters', 'slots', 'bankUsed', 'locked', 'sent-fill-place', 'sent-fill-unplace');
      h += '<div class="word-hints-row"><button type="button" class="btn btn-small btn-soft" data-act="sent-hint"' + (s.hintLevel >= Math.max(0, item.answer.length - 1) ? ' disabled' : '') + '>' + (s.hintLevel >= Math.max(0, item.answer.length - 1) ? 'بیشترین راهنما' : '💡 یک حرف بیشتر') + '</button><button type="button" class="btn btn-small btn-ghost" data-act="say" data-text="' + EA.ui.attr(item.before + ' ' + item.answer + ' ' + item.after) + '">🔊 بشنو</button></div>';
      if (s.hintLevel) h += '<div class="hint-box small"><b>💡 راهنما:</b> ' + EA.ui.esc(item.hint || 'به معنی جمله فکر کن.') + ' — کلمه ' + EA.ui.faNum(item.answer.length) + ' حرف دارد.</div>';
    } else if (mode === 'picture') {
      h += '<div class="sent-prompt"><div class="big-emoji">' + item.emoji + '</div><div class="picture-prompt en" dir="ltr">' + EA.ui.esc(item.promptEn) + '</div><div class="sent-meaning fa">' + EA.ui.esc(item.promptFa) + '</div></div>';
      h += sentPictureHtml(s);
      h += '<div class="word-hints-row"><button type="button" class="btn btn-primary btn-large" data-act="sent-submit"' + (s.pickedWords.length ? '' : ' disabled') + '>بررسی جمله</button><button type="button" class="btn btn-small btn-ghost" data-act="sent-hint">💡 راهنما</button></div>';
      if (!s.pickedWords.length) h += '<p class="fa small-note">روی کلمه‌های پایین بزن تا جمله‌ات ساخته شود. با زدن روی هر کلمه در جمله، آن کلمه برداشته می‌شود.</p>';
      if (s.hintLevel) h += '<div class="hint-box small"><b>💡 راهنما:</b> جمله را با حرف بزرگ شروع کن و با نقطه تمام کن. مثلاً: «' + EA.ui.esc(item.accepts[0].split(' ').slice(0, 3).join(' ')) + ' …»</div>';
    } else if (mode === 'copy') {
      if (!s.hidden) {
        h += '<div class="sent-prompt"><span class="fa">این جمله را با دقت بخوان و خوب به خاطر بسپار:</span><div class="copy-sentence en" dir="ltr">' + EA.ui.esc(item.text) + '</div><div class="sent-meaning fa">' + EA.ui.esc(item.fa) + '</div></div>';
        h += '<div class="word-hints-row"><button type="button" class="btn btn-primary btn-large" data-act="sent-hide">🙈 پنهانش کن و از حفظ بچین</button><button type="button" class="btn btn-small btn-ghost" data-act="sent-play">🔊 بشنو</button></div>';
      } else {
        h += '<div class="sent-prompt"><span class="fa">حالا کلمه‌ها را از حفظ به ترتیب بچین:</span><div class="sent-meaning fa">' + EA.ui.esc(item.fa) + '</div></div>';
        h += sentBuilderHtml(s);
        h += '<div class="word-hints-row"><button type="button" class="btn btn-small btn-ghost" data-act="sent-show">👁️ نمایش جمله</button><button type="button" class="btn btn-small btn-ghost" data-act="sent-skip">رد کردن ←</button></div>';
        if (s.hintLevel) h += '<div class="hint-box small"><b>💡 راهنما:</b> ' + EA.ui.esc(s.hint || 'به ترتیب کلمه‌ها و حرف بزرگ اول دقت کن.') + '</div>';
      }
    } else if (mode === 'listen') {
      h += '<div class="sent-prompt"><div class="dict-emoji">' + (item.emoji || '🎧') + '</div>' + (item.fromStory ? '<span class="from-story fa">از داستان «' + EA.ui.esc(item.fromStory) + '»</span>' : '') + '<div class="pattern-sound">' + EA.ui.esc(item.fa) + '</div><button type="button" class="big-speak-btn" data-act="sent-play">🔊</button><p class="fa small-note">جمله را بشنو و کلمه‌هایش را به ترتیب بچین. هر چند بار که خواستی دوباره گوش کن.</p></div>';
      h += sentBuilderHtml(s);
      h += '<div class="word-hints-row"><button type="button" class="btn btn-small btn-ghost" data-act="sent-play" data-slow="1">🐢 آهسته</button><button type="button" class="btn btn-small btn-ghost" data-act="sent-hint">💡 راهنما</button><button type="button" class="btn btn-small btn-ghost" data-act="sent-skip">رد کردن ←</button></div>';
      if (s.hintLevel) h += '<div class="hint-box small"><b>💡 راهنما:</b> جمله ' + EA.ui.faNum(tokensOf(item.en).length) + ' کلمه دارد و با «' + EA.ui.esc(tokensOf(item.en)[0]) + '» شروع می‌شود.</div>';
    }
    h += '</div>';
    return h;
  }
  function sentSuccess(s, item) {
    s.results.push(s.firstTry); s.phase = 'success';
    s.newly = EA.store.recordSentenceLab(s.mode, item.id, s.firstTry);
    EA.audio.ok(); EA.render(); EA.ui.celebrate(s.newly, { always: true, small: true });
  }
  function sentWrong(s, item, raw) {
    s.firstTry = false; s.attempts++; s.lastAttempt = raw;
    s.hintLevel = s.attempts;
    s.diff = (s.mode === 'fill' && raw != null) ? EA.ui.diffRow(item.answer, raw) : '';
    if (s.mode === 'picture') {
      s.revealed = s.attempts >= 2;
      s.hint = s.attempts <= 1 ? 'از کلمه‌های پیشنهادی استفاده کن، جمله را با حرف بزرگ شروع کن و آخرش نقطه بگذار.' : 'نمونه را ببین، بعد با کلمه‌های خودت دوباره جمله بساز.';
    } else if (s.mode === 'fill') {
      s.revealed = s.attempts >= 3;
      s.hint = (item.hint || 'به معنی جمله فکر کن.') + (s.attempts >= 2 ? ' حرف اول «' + item.answer[0] + '» است و کلمه ' + item.answer.length + ' حرف دارد.' : '');
    } else if (s.mode === 'copy') {
      s.revealed = s.attempts >= 3;
      s.hint = s.attempts === 1 ? 'کلمه‌ها را با جمله اصلی مقایسه کن: حرف بزرگ اول، ترتیب کلمه‌ها و نقطه آخر را فراموش نکن.' : 'جمله با «' + tokensOf(item.text)[0] + '» شروع می‌شود و ' + tokensOf(item.text).length + ' کلمه دارد.';
    } else if (s.mode === 'listen') {
      s.revealed = s.attempts >= 3;
      s.hint = s.attempts === 1 ? 'اول دوباره گوش کن. جمله ' + tokensOf(item.en).length + ' کلمه دارد.' : 'جمله با «' + tokensOf(item.en)[0] + '» شروع می‌شود.';
    } else if (s.mode === 'reorder') {
      s.revealed = s.attempts >= 2;
      s.hint = s.attempts === 1 ? 'جمله با «' + tokensOf(item.en)[0] + '» شروع می‌شود. اول کلمه‌هایی را بچین که با هم معنی می‌دهند.' : 'به معنی فارسی جمله دقت کن و از اول بچین.';
      s.diff = '';
    } else if (s.mode === 'choose') {
      s.revealed = false; s.diff = '';
      s.hint = 'به معنی جمله و درست بودن فعل دقت کن.';
    }
    s.phase = 'hint'; s.draft = ''; EA.audio.no(); EA.render();
  }

  EA.actions['sent-token'] = function (d) {
    var s = EA.state.writing.sentSession; if (!s || s.phase !== 'input' || s.mode !== 'reorder') return;
    var ti = +d.ti; if (s.picked.some(function (p) { return p.ti === ti; })) return;
    var item = s.items[s.i]; s.picked.push({ ti: ti, t: item.tokens[ti].t, idx: item.tokens[ti].idx });
    if (s.picked.length === item.tokens.length) {
      var ok = s.picked.every(function (p, i) { return p.idx === i; });
      if (ok) sentSuccess(s, item); else sentWrong(s, item, null);
      return;
    }
    EA.audio.click(); EA.render();
  };
  EA.actions['sent-undo'] = function () {
    var s = EA.state.writing.sentSession; if (!s || s.phase !== 'input' || s.mode !== 'reorder') return;
    s.picked.pop(); EA.render();
  };
  EA.actions['sent-choose'] = function (d) {
    var s = EA.state.writing.sentSession; if (!s || s.phase !== 'input' || s.mode !== 'choose') return;
    var item = s.items[s.i]; var orig = +d.orig;
    if (s.wrongPicks.indexOf(orig) >= 0) return;
    if (orig === item.answer) { sentSuccess(s, item); return; }
    uniquePush(s.wrongPicks, orig); sentWrong(s, item, null);
  };
  EA.actions['sent-bank'] = function (d) {
    var s = EA.state.writing.sentSession; if (!s || s.phase !== 'input' || s.mode !== 'picture') return;
    if (s.pickedWords.length >= 14) return;
    s.pickedWords.push(d.word); EA.audio.click(); EA.render();
  };
  EA.actions['sent-pic-remove'] = function (d) {
    var s = EA.state.writing.sentSession; if (!s || s.phase !== 'input' || s.mode !== 'picture') return;
    var pos = +d.pos; if (pos < 0 || pos >= s.pickedWords.length) return;
    s.pickedWords.splice(pos, 1); EA.audio.click(); EA.render();
  };
  EA.actions['sent-fill-place'] = function (d) {
    var s = EA.state.writing.sentSession; if (!s || s.phase !== 'input' || s.mode !== 'fill') return;
    if (placeLetter(s, 'letters', 'slots', 'bankUsed', 'locked', +d.tile) == null) return;
    EA.audio.click();
    var item = s.items[s.i];
    if (s.slots.indexOf(null) < 0) {
      var val = clean(s.slots.join(''));
      if (val === clean(item.answer)) sentSuccess(s, item); else sentWrong(s, item, s.slots.join(''));
    } else EA.render();
  };
  EA.actions['sent-fill-unplace'] = function (d) {
    var s = EA.state.writing.sentSession; if (!s || s.phase !== 'input' || s.mode !== 'fill') return;
    if (unplaceLetter(s, 'letters', 'slots', 'bankUsed', 'locked', +d.slot)) { EA.audio.click(); EA.render(); }
  };
  EA.actions['sent-hide'] = function () {
    var s = EA.state.writing.sentSession; if (!s || s.phase !== 'input' || s.mode !== 'copy') return;
    s.hidden = true; EA.audio.click(); EA.render();
  };
  EA.actions['sent-show'] = function () {
    var s = EA.state.writing.sentSession; if (!s || s.phase !== 'input' || s.mode !== 'copy') return;
    s.hidden = false; s.firstTry = false; EA.render();
  };
  EA.actions['sent-build-pick'] = function (d) {
    var s = EA.state.writing.sentSession; if (!s || s.phase !== 'input' || (s.mode !== 'copy' && s.mode !== 'listen')) return;
    var ti = +d.tile; if (s.buildUsed[ti]) return;
    s.buildUsed[ti] = true; s.buildPicked.push(ti); EA.audio.click();
    if (s.buildPicked.length === s.buildTiles.length) {
      var item = s.items[s.i];
      var raw = s.buildPicked.map(function (i) { return s.buildTiles[i]; }).join(' ');
      var target = s.mode === 'copy' ? item.text : item.en;
      if (normSent(raw) === normSent(target)) sentSuccess(s, item);
      else sentWrong(s, item, raw);
    } else EA.render();
  };
  EA.actions['sent-build-unplace'] = function (d) {
    var s = EA.state.writing.sentSession; if (!s || s.phase !== 'input' || (s.mode !== 'copy' && s.mode !== 'listen')) return;
    var pos = +d.pos; if (pos < 0 || pos >= s.buildPicked.length) return;
    s.buildUsed[s.buildPicked[pos]] = false; s.buildPicked.splice(pos, 1); EA.render();
  };
  EA.actions['sent-build-undo'] = function () {
    var s = EA.state.writing.sentSession; if (!s || s.phase !== 'input' || (s.mode !== 'copy' && s.mode !== 'listen') || !s.buildPicked.length) return;
    s.buildUsed[s.buildPicked.pop()] = false; EA.render();
  };
  EA.actions['sent-hint'] = function () {
    var s = EA.state.writing.sentSession; if (!s || s.phase !== 'input') return;
    s.firstTry = false;
    if (s.mode === 'fill') {
      var max = Math.max(0, s.items[s.i].answer.length - 1);
      if ((s.hintLevel || 0) >= max) { EA.ui.toast('بیشترین راهنما را دادی. حالا بقیه حروف را خودت بچین. ✍️', 'info', 2200); return; }
      s.hintLevel = Math.min(max, (s.hintLevel || 0) + 1);
      setupFillTiles(s, s.items[s.i]);
      EA.audio.click();
    } else {
      if (s.mode === 'copy') s.hidden = true;
      s.hintLevel = Math.max(1, s.hintLevel || 0);
    }
    EA.render();
  };
  EA.actions['sent-submit'] = function () {
    var s = EA.state.writing.sentSession; if (!s || s.phase !== 'input' || s.mode !== 'picture') return;
    var item = s.items[s.i];
    var raw = s.pickedWords.join(' ');
    if (!raw.trim()) { EA.ui.toast('اول با کلمه‌های پایین یک جمله بساز. ✍️', 'warn', 1800); return; }
    var ok = item.accepts.some(function (a) { return normSent(a) === normSent(raw); });
    if (ok) sentSuccess(s, item); else sentWrong(s, item, raw);
  };
  EA.actions['sent-play'] = function (d, el) {
    var s = EA.state.writing.sentSession; if (!s) return;
    var item = s.items[s.i]; if (!item) return;
    var target = sentTarget(item, s.mode === 'reorder' ? 'reorder' : (s.mode === 'copy' ? 'copy' : s.mode));
    if (s.mode === 'fill') target = item.before + ' ' + item.answer + ' ' + item.after;
    if (!EA.audio.enabled()) { EA.ui.toast('🔇 صدا خاموش است. با دکمه 🔊 روشنش کن.', 'warn'); return; }
    var slow = d && d.slow === '1' || (el && el.textContent.indexOf('آهسته') >= 0);
    EA.audio.speak(target, { rate: slow ? 0.55 : EA.audio.currentRate() });
  };
  EA.actions['sent-retry'] = function () {
    var s = EA.state.writing.sentSession; if (!s) return;
    var att = s.attempts, hl = s.hintLevel, wp = s.wrongPicks.slice(), wasHidden = s.hidden;
    resetSentItem(s);
    s.attempts = att; s.wrongPicks = wp;
    if (s.mode === 'fill') {
      s.hintLevel = Math.min(Math.max(0, s.items[s.i].answer.length - 1), hl);
      setupFillTiles(s, s.items[s.i]);
    } else s.hintLevel = hl > 0 ? 1 : 0;
    if (s.mode === 'copy') s.hidden = wasHidden && att < 3;
    if (s.mode === 'choose') s.revealed = false;
    EA.render();
  };
  EA.actions['sent-skip'] = function () {
    var s = EA.state.writing.sentSession; if (!s) return;
    s.results.push(false); sentAdvance(s);
  };
  EA.actions['sent-next'] = function () { var s = EA.state.writing.sentSession; if (s) sentAdvance(s); };
  function sentAdvance(s) {
    s.i++;
    if (s.i >= s.items.length) { s.done = true; s.justFinished = true; EA.render(); EA.ui.celebrate([], { always: true }); return; }
    resetSentItem(s); EA.render();
  }
  function sentenceResult(s) {
    var total = s.items.length, first = s.results.filter(Boolean).length, p = total ? Math.round(first / total * 100) : 0;
    var stars = p >= 80 ? 3 : p >= 50 ? 2 : 1;
    return '<div class="result-card card"><div class="result-emoji">' + (stars === 3 ? '🏆' : stars === 2 ? '🎖️' : '💪') + '</div><h2>' + (stars === 3 ? 'عالی! جمله‌ها را قشنگ ساختی!' : stars === 2 ? 'خیلی خوب بود! 🎉' : 'خوب بود؛ یک بار دیگر تمرین کن!') + '</h2><div class="result-score">' + first + ' از ' + total + ' تمرین از تلاش اول درست <span>(' + p + '٪)</span></div><div class="result-stars">' + EA.ui.starsText(stars) + '</div><div class="modal-actions"><button type="button" class="btn btn-primary btn-large" data-act="sent-again">🔄 یک دور دیگر</button><button type="button" class="btn btn-ghost" data-act="nav" data-route="/writing/sentences">بازگشت به کارگاه جمله</button></div></div>';
  }
  EA.actions['sent-again'] = function () { EA.state.writing.sentSession = null; EA.render(); };

  /* ============================================================
     STAGE 5 — CREATIVE WRITING
  ============================================================ */
  var DICT = null;
  function spellingDict() {
    if (DICT) return DICT;
    var d = {};
    var common = 'a an the i am is are was were be been being have has had do does did my your his her its our their we you they he she it this that these those and but or so because in on at to from with for of by up down out off over under near next there here where what who when why how can could will would should must may not no yes very too also like likes liked love loves loved play plays played playing go goes went gone going see sees saw seen seeing eat eats ate eaten eating drink drinks drank drunk drinking sleep sleeps slept sleeping run runs ran running jump jumps jumped jumping sit sits sat sitting read reads reading write writes wrote written writing draw draws drew drawn drawing sing sings sang sung singing make makes made making take takes took taken taking give gives gave given giving come comes came coming get gets got gotten getting look looks looked looking want wants wanted wanting need needs needed needing know knows knew known knowing think thinks thought thinking say says said saying tell tells told telling find finds found finding help helps helped helping walk walks walked walking talk talks talked talking live lives lived living open opens opened opening close closes closed closing start starts started starting stop stops stopped stopping big small good nice new old happy sad fun funny day days night time one two three four five six seven eight nine ten mother father mom dad sister brother family friend friends home house school class teacher student book books cat cats dog dogs bird birds fish fish tree trees flower flowers sun moon star stars water milk food apple apples banana oranges orange car cars bus ball balls doll robot robots robot\'s dragon dragons monster monsters animal animals people person boy boys girl girls man men woman women child children baby babies pet pets toy toys game games name names year years week weeks morning evening today tomorrow yesterday always never sometimes really just only again back still well much many some any every each other another such own same than then them him me us'.split(/\s+/);
    common.forEach(function (w) { d[w] = 1; });
    (EA.DATA.wordBank || []).forEach(function (x) {
      var w = x.w; d[w] = 1;
      if (!/[^aeiou]y$/.test(w)) { d[w + 's'] = 1; d[w + 'es'] = 1; } else { d[w.slice(0, -1) + 'ies'] = 1; }
      if (w.endsWith('e')) { d[w + 'd'] = 1; d[w.slice(0, -1) + 'ing'] = 1; } else { d[w + 'ed'] = 1; d[w + 'ing'] = 1; }
    });
    'running swimming sitting stopping getting putting coming making having riding writing dancing taking giving loving living moving using hiding smiling cooking looking playing going doing saying eating drinking sleeping reading drawing singing jumping walking talking helping wanting needing finding thinking telling knowing seeing feeling showing growing starting opening closing riding flying crying trying carrying studying'.split(/\s+/).forEach(function (w) { d[w] = 1; });
    "i'm it's that's don't can't let's i'll i've you're we're they're he's she's there's what's isn't aren't wasn't weren't doesn't didn't won't couldn't wouldn't shouldn't".split(/\s+/).forEach(function (w) { d[w] = 1; });
    DICT = d; return d;
  }
  function analyzeCreative(text, prompt) {
    var raw = String(text || '').replace(/\r/g, '');
    var trimmed = raw.trim();
    var wl = EA.ui.words(trimmed);
    var mustFix = [], tips = [], praise = [];
    if (wl.length < 3) mustFix.push('حداقل سه کلمه بنویس تا یک جمله کامل شود. می‌توانی از جمله‌های کمکی شروع کنی.');
    var segs = trimmed.match(/[^.!?]+[.!?]*/g) || [];
    var sentences = segs.map(function (x) { return x.trim(); }).filter(Boolean);
    if (trimmed && !sentences.length) sentences = [trimmed];
    sentences.forEach(function (sent, i) {
      var first = sent.match(/[A-Za-z]/);
      var body = sent.replace(/[”"’']+$/g, '');
      if (first && first[0] === first[0].toLowerCase()) mustFix.push('جمله ' + (i + 1) + ' باید با حرف بزرگ شروع شود. حرف اولش را بزرگ بنویس: «' + first[0].toUpperCase() + '».');
      var last = body[body.length - 1] || '';
      if (!/[.!?]/.test(last)) mustFix.push('آخر جمله ' + (i + 1) + ' علامت بگذار: نقطه (.) یا علامت سؤال (؟/?).');
    });
    if (/\bi\b/.test(raw)) tips.push('ضمیر «من» در انگلیسی همیشه با I بزرگ نوشته می‌شود: I am, I like, I have.');
    if (/ {2,}/.test(raw)) tips.push('بین کلمه‌ها فقط یک فاصله بگذار.');
    if (/[,.!?][A-Za-z]/.test(raw)) tips.push('بعد از علامت جمله (نقطه، ویرگول یا علامت سؤال) یک فاصله بگذار.');
    var dict = spellingDict();
    var toks = raw.match(/[A-Za-z]+(?:['’][A-Za-z]+)?/g) || [];
    var unknown = [];
    toks.forEach(function (tok) {
      var w = tok.toLowerCase().replace(/[’‘]/g, "'");
      if (w.length === 1 && w !== 'a' && w !== 'i') return;
      if (!dict[w]) uniquePush(unknown, tok);
    });
    if (unknown.length) tips.push('املای این کلمه‌ها را با دقت بررسی کن: ' + unknown.slice(0, 5).map(function (w) { return '«' + w + '»'; }).join('، ') + (unknown.length > 5 ? ' و…' : '') + '. شاید یکی از حروف کم یا زیاد باشد.');
    if (prompt.keywords && prompt.keywords.length) {
      var low = ' ' + raw.toLowerCase() + ' ';
      var used = prompt.keywords.filter(function (k) { return low.indexOf(k.toLowerCase()) >= 0; });
      if (used.length) praise.push('کلمه‌های موضوع را به کار بردی: ' + used.slice(0, 4).join(', ') + '.');
      else tips.push('سعی کن یکی از کلمه‌های موضوع را هم در نوشته‌ات بیاوری؛ مثلاً: ' + prompt.keywords[0] + '.');
    }
    if (sentences.length >= 2) praise.push('نوشته‌ات ' + sentences.length + ' جمله دارد؛ عالی است!');
    if (wl.length >= 12) praise.push('چه نوشته‌ای مفصل! ' + wl.length + ' کلمه نوشتی.');
    if (raw && raw[0] && /[A-Z]/.test(raw.trim()[0])) praise.push('جمله اول را با حرف بزرگ شروع کرده‌ای. 👏');
    return { wordCount: wl.length, sentenceCount: sentences.length, mustFix: mustFix, tips: tips, praise: praise, unknown: unknown, ready: mustFix.length === 0 && wl.length >= 3 };
  }

  function renderCreativeHome() {
    var st = EA.store.getState();
    var done = EA.store.countKeys(st.writing.creative);
    var h = backBtn('/writing', 'نوشتن');
    h += '<div class="section-heading"><div><span class="section-kicker">🌟 مرحله ۵</span><h3>نوشتن خلاق</h3></div><span class="level-count">' + done + ' متن ثبت‌شده</span></div>';
    h += '<p class="lead-fa">یک موضوع انتخاب کن و از خودت بنویس. در شروع، جمله‌های کمکی به تو کمک می‌کنند. هرچه بیشتر بنویسی، کمک‌ها کمتر می‌شوند تا در آخر خودت یک داستان کوتاه بسازی. نوشته‌ات را بررسی می‌کنیم و خطاها را خودت اصلاح می‌کنی.</p>';
    h += '<div class="creative-grid">';
    EA.DATA.creativePrompts.forEach(function (p) {
      var d = st.writing.creative[p.id];
      h += '<button type="button" class="creative-card card' + (d ? ' done' : '') + '" data-act="nav" data-route="/writing/creative/' + p.id + '"><span class="creative-emoji">' + p.emoji + '</span><span class="creative-info"><b>' + EA.ui.esc(p.titleFa) + '</b><small>«' + EA.ui.esc(p.titleEn) + '»</small>' + (d ? '<i class="tag-done">✓ ' + d.words + ' کلمه نوشته‌ای</i>' : '') + '</span></button>';
    });
    h += '</div>';
    return h;
  }

  function creativeState(id) {
    var cs = EA.state.writing.creativeState;
    if (!cs || cs.promptId !== id) { cs = { promptId: id, draft: '', feedback: null, submitted: false }; EA.state.writing.creativeState = cs; }
    return cs;
  }
  function renderCreative(id) {
    var p = EA.DATA.creativePrompts.find(function (x) { return x.id === id; });
    if (!p) return '<div class="empty-state">موضوع پیدا نشد. <button type="button" class="btn btn-primary" data-act="nav" data-route="/writing/creative">بازگشت</button></div>';
    var cs = creativeState(id);
    var doneCount = EA.store.countKeys(EA.store.getState().writing.creative);
    var starterCount = doneCount === 0 ? 5 : doneCount <= 1 ? 3 : doneCount <= 3 ? 2 : doneCount <= 5 ? 1 : 0;
    var starters = p.starters.slice(0, starterCount);
    var bank = p.keywords.slice(0, 6);
    var h = backBtn('/writing/creative', 'همه موضوع‌ها');
    h += '<div class="creative-head card"><div class="creative-big">' + p.emoji + '</div><div><span class="section-kicker">🌟 نوشتن خلاق</span><h2 class="en" dir="ltr">' + EA.ui.esc(p.titleEn) + '</h2><p class="fa">' + EA.ui.esc(p.titleFa) + '</p></div></div>';
    h += '<div class="creative-editor card">';
    if (starters.length) {
      h += '<div class="starter-box"><b>🌱 جمله‌های کمکی برای شروع (روی هر کدام بزن تا به نوشته‌ات اضافه شود):</b><div class="starter-list">' + starters.map(function (st) { return '<button type="button" class="starter-btn en" dir="ltr" data-act="creative-insert" data-text="' + EA.ui.attr(st) + '">' + EA.ui.esc(st) + '</button>'; }).join('') + '</div></div>';
    } else h += '<div class="starter-box no-help"><b>🚀 حالا نوبت خودت است!</b><span class="fa">بدون جمله کمکی شروع کن: اول شخصیت و مکان را بگو، بعد یک مشکل بساز و در آخر حلش کن.</span></div>';
    if (bank.length) h += '<div class="word-bank-row"><span class="fa">کلمه‌های کمک:</span>' + bank.map(function (w) { return '<button type="button" class="word-chip en" dir="ltr" data-act="creative-insert" data-text="' + EA.ui.attr(w) + '">' + EA.ui.esc(w) + '</button>'; }).join('') + '</div>';
    h += '<textarea class="input en creative-textarea" dir="ltr" lang="en" rows="6" spellcheck="false" autocomplete="off" placeholder="Start writing here…" data-creative-input>' + EA.ui.esc(cs.draft) + '</textarea>';
    h += '<div class="editor-meta"><span data-word-count>کلمه‌ها: ' + EA.ui.words(cs.draft).length + '</span><span>جمله‌ها: ' + (cs.draft.trim() ? (cs.draft.match(/[^.!?]+[.!?]*/g) || []).filter(function (x) { return x.trim(); }).length : 0) + '</span>' + (cs.submitted ? '<span class="saved-tag">✓ ثبت شده</span>' : '') + '</div>';
    h += '<div class="editor-actions"><button type="button" class="btn btn-primary btn-large" data-act="creative-check">🔎 بررسی نوشته‌ام</button><button type="button" class="btn btn-success btn-large" data-act="creative-submit">✅ ثبت نهایی</button>' + (cs.draft.trim() ? '<button type="button" class="btn btn-soft" data-act="say" data-text="' + EA.ui.attr(cs.draft) + '">🔊 بخوان برایم</button>' : '') + '<button type="button" class="btn btn-ghost" data-act="creative-clear">🧹 پاک کردن</button></div>';
    if (cs.feedback) h += renderCreativeFeedback(cs.feedback, cs.submitted);
    else h += '<p class="fa small-note">وقتی نوشتی، روی «بررسی نوشته‌ام» بزن. برنامه املای کلمه‌ها، حرف بزرگ اول جمله و علامت آخر جمله را بررسی می‌کند و به تو راهنمایی می‌دهد تا خودت اصلاح کنی.</p>';
    h += '</div>';
    return h;
  }
  function renderCreativeFeedback(fb, submitted) {
    var h = '<div class="creative-feedback" data-creative-feedback>';
    if (submitted) h += '<div class="fb-banner good">🎉 آفرین! نوشته‌ات ثبت شد. ' + fb.wordCount + ' کلمه در ' + fb.sentenceCount + ' جمله.</div>';
    else if (fb.ready) h += '<div class="fb-banner good">✅ نوشته‌ات آماده است! حالا روی «ثبت نهایی» بزن.</div>';
    else h += '<div class="fb-banner warn">✏️ چند مورد را خودت اصلاح کن، بعد دوباره بررسی کن.</div>';
    if (fb.mustFix.length) h += '<div class="fb-block bad"><b>این‌ها را خودت اصلاح کن:</b><ul>' + fb.mustFix.map(function (x) { return '<li>' + EA.ui.esc(x) + '</li>'; }).join('') + '</ul></div>';
    if (fb.tips.length) h += '<div class="fb-block warn"><b>راهنمای بهتر شدن:</b><ul>' + fb.tips.map(function (x) { return '<li>' + EA.ui.esc(x) + '</li>'; }).join('') + '</ul></div>';
    if (fb.praise.length) h += '<div class="fb-block good"><b>نکته‌های خوب نوشته‌ات:</b><ul>' + fb.praise.map(function (x) { return '<li>' + EA.ui.esc(x) + '</li>'; }).join('') + '</ul></div>';
    h += '<p class="fa small-note">اصلاح کردن بخشی از نوشتن است. لازم نیست نوشته‌ات مثل بزرگ‌ترها بی‌نقص باشد؛ مهم این است که خودت خطا را ببینی و درست کنی.</p></div>';
    return h;
  }
  EA.actions['creative-insert'] = function (d) {
    var cs = EA.state.writing.creativeState; if (!cs) return;
    var cur = cs.draft || '';
    var txt = d.text;
    if (cur && !/\s$/.test(cur)) cur += ' ';
    cs.draft = cur + txt + (/[.!?]$/.test(txt) ? ' ' : ' ');
    cs.feedback = null; cs.submitted = false;
    EA.render();
  };
  EA.actions['creative-clear'] = function () {
    var cs = EA.state.writing.creativeState; if (!cs) return;
    cs.draft = ''; cs.feedback = null; cs.submitted = false; EA.render();
  };
  EA.actions['creative-check'] = function () {
    var cs = EA.state.writing.creativeState; if (!cs) return;
    var ta = document.querySelector('[data-creative-input]'); if (ta) cs.draft = ta.value;
    var p = EA.DATA.creativePrompts.find(function (x) { return x.id === cs.promptId; });
    cs.feedback = analyzeCreative(cs.draft, p);
    EA.audio.click(); EA.render();
    setTimeout(function () { var el = document.querySelector('[data-creative-feedback]'); if (el) { try { el.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) { /* ignore */ } } }, 60);
  };
  EA.actions['creative-submit'] = function () {
    var cs = EA.state.writing.creativeState; if (!cs) return;
    var ta = document.querySelector('[data-creative-input]'); if (ta) cs.draft = ta.value;
    var p = EA.DATA.creativePrompts.find(function (x) { return x.id === cs.promptId; });
    var fb = analyzeCreative(cs.draft, p); cs.feedback = fb;
    if (!fb.ready) {
      EA.audio.no(); EA.render();
      EA.ui.toast('اول موردهای مشخص‌شده را خودت اصلاح کن، بعد دوباره ثبت کن. ✍️', 'warn', 3600);
      setTimeout(function () { var el = document.querySelector('[data-creative-feedback]'); if (el) { try { el.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) { /* ignore */ } } }, 60);
      return;
    }
    var newly = EA.store.recordCreative(cs.promptId, cs.draft.trim(), fb.wordCount, 1);
    cs.submitted = true;
    EA.audio.ok(); EA.render();
    EA.ui.celebrate(newly, { always: true });
    if (!newly || !newly.length) EA.ui.toast('✅ نوشته‌ات دوباره ثبت شد.(' + fb.wordCount + ' کلمه)', 'ok', 2400);
  };

  /* ============================================================
     VIEW + MOUNT
  ============================================================ */
  function bindEnter(selector, actionName) {
    var el = document.querySelector(selector);
    if (!el) return;
    el.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); EA.actions[actionName]({}); }
    });
  }

  function mount(params, query) {
    var a = params[0] || '', b = params[1] || '';
    if (a === 'letters' && b) {
      mountTrace(b);
      return;
    }
    if (a === 'words' && b === 'play') {
      var ws = EA.state.writing.wordSession; if (!ws) return;
      if (ws.phase === 'look' && ws.mode === 'cover') {
        var left = 5;
        var countEl = document.querySelector('[data-cover-count]');
        var tick = setInterval(function () { left--; if (countEl) countEl.textContent = left > 0 ? 'تا پنهان شدن: ' + left + ' ثانیه' : 'کلمه پنهان شد!'; }, 1000);
        var tm = setTimeout(function () {
          clearInterval(tick);
          var curS = EA.state.writing.wordSession;
          if (curS === ws && curS.phase === 'look' && curS.mode === 'cover') { curS.phase = 'input'; EA.render(); }
        }, 5000);
        pushCleanup(function () { clearTimeout(tm); clearInterval(tick); });
      }
      return;
    }
    if (a === 'creative' && b) {
      var cs = creativeState(b);
      var ta = document.querySelector('[data-creative-input]');
      if (ta) {
        ta.addEventListener('input', function () {
          cs.draft = ta.value;
          var wc = document.querySelector('[data-word-count]');
          if (wc) wc.textContent = 'کلمه‌ها: ' + EA.ui.words(ta.value).length;
          if (cs.submitted) cs.submitted = false;
        });
      }
      return;
    }
  }

  EA.views.writing = {
    render: function (params, query) {
      var a = params[0] || '', b = params[1] || '';
      if (!a) return renderHome();
      if (a === 'letters') return b ? renderLetter(b) : renderLetters();
      if (a === 'words') return b === 'play' ? renderWordPlay(query || {}) : renderWordHome();
      if (a === 'dictation') return renderDictation(query || {});
      if (a === 'sentences') return b ? renderSentencePlay(b, query || {}) : renderSentenceHome();
      if (a === 'creative') return b ? renderCreative(b) : renderCreativeHome();
      return renderHome();
    },
    mount: mount
  };
})();

