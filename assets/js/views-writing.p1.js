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
