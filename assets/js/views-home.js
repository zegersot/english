/* ==== assets/js/views/home.js ==== */
/* خانه: یک صفحه آرام و ساده — اول نوشتن کلمه با راهنمای آسان، بعد روان‌خوانی داستان */
(function () {
  'use strict';
  window.EA = window.EA || {};
  EA.views = EA.views || {};
  EA.actions = EA.actions || {};
  EA.state = EA.state || {};

  function wordInfo(w) {
    var x = EA.DATA.wordIndex[String(w).toLowerCase()];
    return x || { w: String(w).toLowerCase(), fa: '', e: '📝' };
  }
  function tipFor(w) {
    w = String(w || '').toLowerCase();
    var out = [];
    var rep = w.match(/(.)\1/);
    if (rep) out.push('حرف «' + rep[1] + '» دو بار آمده است.');
    if (w.endsWith('e') && w.length > 3) out.push('e آخر بی‌صداست اما نوشته می‌شود.');
    if (w.indexOf('sh') >= 0) out.push('sh با هم صدای «ش» می‌دهند.');
    if (w.indexOf('ch') >= 0) out.push('ch با هم صدای «چ» می‌دهند.');
    if (w.indexOf('th') >= 0) out.push('th با هم یک صدا می‌دهند.');
    if (w.indexOf('ee') >= 0 || w.indexOf('ea') >= 0) out.push('ee و ea صدای بلند «ای» می‌دهند.');
    if (w.indexOf('oo') >= 0) out.push('oo با دو حرف o نوشته می‌شود.');
    if (w.indexOf('ck') >= 0) out.push('صدای «ک» در پایان با ck نوشته می‌شود.');
    if (!out.length) out.push('کلمه را بخش‌بخش کن و آهسته بنویس.');
    return out.slice(0, 2).join(' ');
  }

  /* ---------- تمرین سریع نوشتن کلمه در خانه ---------- */
  function ensureHomeWord() {
    var hw = EA.state.homeWord;
    if (hw && hw.v === 3 && Array.isArray(hw.pool) && hw.pool.length) return hw;
    var step = EA.store.currentWordStep();
    if (!step) step = { len: 3, title: 'کلمه‌های ۳ حرفی', words: [], target: 8 };
    var st = EA.store.getState();
    function isDone(w) { return !!(st.writing.words[w] && st.writing.words[w].done); }
    var notDone = step.words.filter(function (w) { return !isDone(w); });
    var doneW = step.words.filter(isDone);
    var words = EA.store.pickFresh(notDone.concat(doneW), 8);
    if (!words.length) words = EA.store.pickFresh(EA.DATA.wordBank.filter(function (x) { return x.w.length === 3; }).map(function (x) { return x.w; }), 8);
    hw = {
      v: 3, stepLen: step.len, stepTitle: step.title,
      pool: words.map(function (w) { var x = wordInfo(w); return { w: x.w, fa: x.fa || '', e: x.e || '📝' }; }),
      i: 0, phase: 'input', draft: '', attempts: 0, firstTry: true, hintUsed: false, hintCount: 1, showHint: false,
      lastAttempt: '', diff: '', hint: '', revealed: false, results: [], newly: null, done: false, score: 0
    };
    EA.state.homeWord = hw;
    return hw;
  }
  function resetHomeItem(hw) {
    hw.phase = 'input'; hw.draft = ''; hw.attempts = 0; hw.firstTry = true; hw.hintUsed = false; hw.showHint = false; hw.hintCount = 1;
    hw.lastAttempt = ''; hw.diff = ''; hw.hint = ''; hw.revealed = false;
  }
  function currentItem(hw) { return hw.pool[hw.i] || hw.pool[0]; }
  function advanceHome(hw) {
    hw.i++;
    if (hw.i >= hw.pool.length) { hw.done = true; hw.phase = 'done'; EA.render(); EA.ui.celebrate([], { always: true, small: true }); return; }
    resetHomeItem(hw); EA.render();
  }
  EA.actions['home-word-submit'] = function () {
    var hw = ensureHomeWord();
    var input = document.querySelector('[data-home-word-input]');
    var raw = input ? input.value : hw.draft;
    var val = EA.ui.stripPunct(raw);
    if (!val) { EA.ui.toast('اول کلمه را بنویس. ✍️', 'warn', 1800); if (input) input.focus(); return; }
    var it = currentItem(hw);
    if (val === it.w) {
      var cleanFirst = hw.firstTry && !hw.hintUsed;
      EA.store.recordWordWrite(it.w, true, true);
      EA.store.recordSpelling(it.w, true);
      hw.results.push(cleanFirst); hw.score++;
      hw.newly = EA.store.complete({ task: 'writing', type: 'writing', label: 'کلمه نوشته شد: ' + it.w, stars: cleanFirst ? 2 : 1, icon: '✍️' });
      hw.phase = 'ok'; hw.revealed = false;
      EA.audio.ok(); EA.render(); EA.ui.celebrate(hw.newly, { always: true, small: true });
      return;
    }
    hw.firstTry = false; hw.attempts++;
    if (hw.attempts === 1) { EA.store.recordWordWrite(it.w, false); EA.store.recordSpelling(it.w, false); }
    hw.lastAttempt = String(raw).trim(); hw.diff = EA.ui.diffRow(it.w, hw.lastAttempt);
    hw.hintCount = Math.min(it.w.length, Math.max(hw.hintCount || 1, (hw.hintCount || 1) + 1));
    hw.hint = tipFor(it.w); hw.revealed = hw.attempts >= 2 || hw.hintCount >= it.w.length; hw.phase = 'hint'; hw.draft = '';
    EA.audio.no(); EA.render();
  };
  EA.actions['home-word-hint'] = function () {
    var hw = ensureHomeWord(); var it = currentItem(hw);
    if ((hw.hintCount || 1) >= it.w.length) { EA.ui.toast('همه حروف را نشان دادم. حالا با دقت نگاه کن و کلمه را بنویس. ✍️', 'info', 2300); return; }
    hw.hintUsed = true; hw.firstTry = false; hw.showHint = true;
    hw.hintCount = (hw.hintCount || 1) + 1;
    hw.revealed = hw.attempts >= 2 || hw.hintCount >= it.w.length;
    if (hw.phase === 'input') { hw.hint = tipFor(it.w); }
    EA.audio.click(); EA.render();
  };
  EA.actions['home-word-spell'] = function () {
    var hw = ensureHomeWord(); var it = currentItem(hw);
    if (!EA.audio.enabled()) { EA.ui.toast('🔇 صدا خاموش است. با دکمه 🔊 بالای صفحه روشنش کن.', 'warn'); return; }
    EA.audio.speak(it.w.split('').join(', ') + '. ' + it.w, { rate: Math.min(0.7, EA.audio.currentRate()) });
  };
  EA.actions['home-word-retry'] = function () {
    var hw = ensureHomeWord(); hw.phase = 'input'; hw.revealed = false; hw.lastAttempt = ''; hw.diff = ''; hw.draft = '';
    EA.render();
    var el = document.querySelector('[data-home-word-input]');
    if (el) { try { el.focus({ preventScroll: true }); } catch (e) { el.focus(); } }
  };
  EA.actions['home-word-next'] = function () { advanceHome(ensureHomeWord()); };
  EA.actions['home-word-skip'] = function () {
    var hw = ensureHomeWord(); hw.results.push(false); hw.firstTry = false; advanceHome(hw);
  };
  EA.actions['home-word-restart'] = function () { EA.state.homeWord = null; EA.render(); };
  EA.actions['home-word-focus'] = function () {
    var el = document.querySelector('[data-home-word-input]');
    if (el) { el.focus(); try { el.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) { /* ignore */ } }
    else { var spot = document.getElementById('wordMix'); if (spot) spot.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  };

  function renderWordMix() {
    var hw = ensureHomeWord();
    var it = currentItem(hw);
    var h = '<article class="h-card h-write" id="wordMix">';
    h += '<div class="h-card-head"><div><span class="h-kicker">✍️ اول بنویس</span><h3>کلمه‌های ' + EA.ui.faNum(hw.stepLen) + ' حرفی</h3></div>';
    h += '<div class="h-step-pills" aria-label="مرحله‌های نوشتن">' + [3, 4, 5, 6].map(function (n) { return '<button type="button" class="h-step-pill' + (n === hw.stepLen ? ' on' : '') + '" data-act="nav" data-route="/writing/words/play?mode=picture&src=step&len=' + n + '">' + EA.ui.faNum(n) + '</button>'; }).join('<span>‹</span>') + '</div></div>';
    if (hw.done) {
      var ok = hw.results.filter(Boolean).length;
      var stars = ok >= hw.pool.length - 1 ? 3 : ok >= hw.pool.length / 2 ? 2 : 1;
      h += '<div class="h-word-result"><div class="h-result-emoji">' + (stars === 3 ? '🏆' : stars === 2 ? '🎖️' : '💪') + '</div><b>' + (stars === 3 ? 'عالی! کلمه‌ها را خوب نوشتی!' : 'خوب بود! یک بار دیگر تمرین کن.') + '</b><span>' + ok + ' از ' + hw.pool.length + ' کلمه از تلاش اول درست · ' + EA.ui.starsText(stars) + '</span><div class="h-actions"><button type="button" class="btn btn-primary" data-act="home-word-restart">🔄 یک دور دیگر</button><button type="button" class="btn btn-soft" data-act="nav" data-route="/writing/words/play?mode=picture&src=step&len=' + hw.stepLen + '">تمرین کامل این مرحله ←</button></div></div>';
      h += '</article>';
      return h;
    }
    h += '<div class="h-progress"><div class="h-bar"><i style="width:' + Math.round(hw.i / hw.pool.length * 100) + '%"></i></div><span>کلمه ' + (hw.i + 1) + ' از ' + hw.pool.length + '</span><b>⭐ ' + hw.score + '</b></div>';
    if (hw.phase === 'ok') {
      h += '<div class="h-word-body h-success"><div class="h-big-emoji">' + it.e + '</div><div class="h-ok-title">🎉 آفرین! درست نوشتی</div><div class="h-success-word en" dir="ltr">' + EA.ui.esc(it.w) + '</div><div class="h-meaning">' + EA.ui.esc(it.fa) + '</div>' + EA.ui.letterBoxes(it.w, it.w.length) + '<p class="h-tip">💡 ' + EA.ui.esc(tipFor(it.w)) + '</p><button type="button" class="btn btn-primary btn-large" data-act="home-word-next">' + (hw.i + 1 >= hw.pool.length ? 'دیدن نتیجه 🏁' : 'کلمه بعدی ←') + '</button></div>';
    } else if (hw.phase === 'hint') {
      h += '<div class="h-word-body h-wrong"><div class="h-wrong-title">' + (hw.revealed ? '💡 نگاه کن و دوباره بنویس' : '🤔 نزدیک بود! بیا درستش کنیم') + '</div>';
      h += '<div class="h-attempt-label">نوشته تو:</div>' + hw.diff;
      h += '<div class="h-guide">' + EA.ui.letterBoxes(it.w, hw.hintCount) + '<p class="h-guide-text">' + EA.ui.esc(EA.ui.kidHint(it.w, hw.hintCount)) + '</p></div>';
      h += '<div class="h-hint"><b>💡 نکته:</b> ' + EA.ui.esc(hw.hint || tipFor(it.w));
      if (hw.revealed) h += '<br><b>پاسخ درست:</b> <span class="en h-answer" dir="ltr">' + EA.ui.esc(it.w) + '</span>';
      h += '</div>';
      h += '<p class="h-note">' + (hw.revealed ? 'حرف‌های سبز درست بوده‌اند. حالا کلمه را با دقت نگاه کن، گوش بده و خودت دوباره بنویس.' : 'نگران نباش! یک حرف بیشتر نشانت می‌دهم. بعد دوباره امتحان کن.') + '</p>';
      h += '<div class="h-actions">';
      h += '<button type="button" class="btn btn-primary btn-large" data-act="home-word-retry">🔄 دوباره بنویس</button>';
      if (hw.hintCount < it.w.length) h += '<button type="button" class="btn btn-soft" data-act="home-word-hint">💡 یک حرف بیشتر</button>';
      h += '<button type="button" class="btn btn-ghost" data-act="home-word-spell">🔤 حرف‌به‌حرف</button><button type="button" class="btn btn-ghost" data-act="say" data-text="' + EA.ui.attr(it.w) + '">🔊 بشنو</button></div>';
      h += '</div>';
    } else {
      h += '<div class="h-word-body">';
      h += '<div class="h-word-top"><div class="h-big-emoji">' + it.e + '</div><div class="h-word-copy"><div class="h-meaning">' + EA.ui.esc(it.fa || 'این تصویر را به انگلیسی بنویس') + '</div><div class="h-word-len">' + EA.ui.faNum(it.w.length) + ' حرف دارد</div></div><button type="button" class="h-speak" data-act="say" data-text="' + EA.ui.attr(it.w) + '" aria-label="پخش صدا">🔊</button></div>';
      h += '<div class="h-guide"><div class="h-guide-letters" dir="ltr">' + EA.ui.letterBoxes(it.w, hw.hintCount) + '</div><p class="h-guide-text">' + EA.ui.esc(EA.ui.kidHint(it.w, hw.hintCount)) + '</p></div>';
      h += '<div class="h-input-row"><input class="h-input en" dir="ltr" lang="en" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="کلمه را اینجا بنویس…" value="' + EA.ui.attr(hw.draft) + '" data-home-word-input aria-label="نوشتن کلمه انگلیسی"><button type="button" class="btn btn-primary btn-large" data-act="home-word-submit">بررسی</button></div>';
      h += '<div class="h-actions h-actions-quiet"><button type="button" class="btn btn-soft" data-act="home-word-hint"' + (hw.hintCount >= it.w.length ? ' disabled' : '') + '>💡 ' + (hw.hintCount >= it.w.length ? 'همه حروف نمایان شد' : 'یک حرف بیشتر نشانم بده') + '</button><button type="button" class="btn btn-ghost" data-act="home-word-spell">🔤 حرف‌به‌حرف</button><button type="button" class="btn btn-ghost" data-act="home-word-skip">رد کردن ←</button></div>';
      h += '</div>';
    }
    h += '</article>';
    return h;
  }

  /* ---------- داستان امروز: فقط روان‌خوانی، بدون سؤال ---------- */
  function renderStorySpot() {
    var rec = EA.store.recommendedStory();
    var s = rec.story;
    var st = EA.store.getState();
    var done = !!st.reading.storyDone[s.id];
    var lvName = s.level === 1 ? 'آسان' : s.level === 2 ? 'متوسط' : 'پیشرفته';
    var totalDone = EA.store.countKeys(st.reading.storyDone);
    var h = '<article class="h-card h-story" id="storySpot">';
    h += '<div class="h-card-head"><div><span class="h-kicker blue">📖 بعد بخوان</span><h3>داستان امروز</h3></div><span class="h-soft-badge">بدون سؤال</span></div>';
    h += '<div class="h-story-box"><div class="h-story-emoji">' + s.emoji + '</div><div class="h-story-copy"><b>' + EA.ui.esc(s.titleFa) + '</b><small class="en" dir="ltr">' + EA.ui.esc(s.title) + '</small><span>' + lvName + ' · ' + s.minutes + ' دقیقه · ' + s.sentences.length + ' جمله</span></div></div>';
    h += '<div class="h-read-steps"><span>🎧 گوش کن</span><span>🗣️ بلند بخوان</span><span>👀 خودت بخوان</span></div>';
    h += '<p class="h-note">' + (done ? 'این داستان را خوانده‌ای؛ یک بار دیگر بخوان تا روان‌تر شوی.' : 'نگران سؤال نباش! فقط گوش کن و با صدای بلند بخوان. هر جمله را دوست داشتی تکرار کن.') + '</p>';
    if (s.lesson) h += '<div class="h-lesson"><b>🌟 پیام داستان:</b> ' + EA.ui.esc(s.lesson) + '</div>';
    h += '<div class="h-actions"><button type="button" class="btn btn-teal btn-large" data-act="nav" data-route="/stories/' + s.id + '">▶️ ' + (done ? 'خواندن دوباره' : 'شروع خواندن') + '</button><button type="button" class="btn btn-soft" data-act="nav" data-route="/writing/sentences?mode=listen&story=' + s.id + '">✍️ نوشتن جمله‌های داستان</button></div>';
    h += '<div class="h-story-foot"><span>' + EA.ui.faNum(totalDone) + ' از ' + EA.ui.faNum(EA.DATA.stories.length) + ' داستان خوانده‌شده</span><button type="button" class="h-text-link" data-act="nav" data-route="/stories">همه ' + EA.ui.faNum(EA.DATA.stories.length) + ' داستان ←</button></div>';
    h += '</article>';
    return h;
  }

  function renderPlanStrip() {
    var st = EA.store.getState();
    var plan = EA.store.getPlan();
    var short = { writing: 'نوشتن کلمه', spelling: 'املا', reading: 'خواندن', story: 'داستان' };
    var h = '<section class="h-today">';
    h += '<div class="h-row-head"><h3>کارهای امروز</h3><span>' + plan.filter(function (p) { return st.today.done[p.task]; }).length + ' از ' + plan.length + ' انجام شد</span></div>';
    h += '<div class="h-today-row">';
    plan.forEach(function (p) {
      var done = !!st.today.done[p.task];
      h += '<button type="button" class="h-today-item' + (done ? ' done' : '') + '" data-act="nav" data-route="' + EA.ui.attr(p.route) + '"><span class="h-today-icon">' + p.icon + '</span><span class="h-today-text"><b>' + short[p.task] + '</b><small>' + (done ? 'انجام شد ✓' : 'هنوز انجام نشده') + '</small></span><span class="h-today-arrow">' + (done ? '✓' : '←') + '</span></button>';
    });
    h += '</div></section>';
    return h;
  }

  function renderLinks() {
    var st = EA.store.getState();
    var wordsDone = Object.keys(st.writing.words).filter(function (k) { return st.writing.words[k] && st.writing.words[k].done; }).length;
    var storiesDone = EA.store.countKeys(st.reading.storyDone);
    var readDone = EA.DATA.readingStages.reduce(function (sum, s) { return sum + EA.store.stageStats(s.id).done; }, 0);
    var readTotal = EA.DATA.readingStages.reduce(function (sum, s) { return sum + EA.store.stageStats(s.id).total; }, 0);
    var spelling = EA.store.spellingList();
    var mastered = EA.store.masteredWords().length;
    var due = EA.store.dueWords().length;
    var badges = EA.store.countKeys(st.achievements);
    var gamesKinds = EA.store.countKeys(st.games.counts);
    var links = [
      { icon: '✍️', color: '#F08A3C', soft: '#FFF3E8', title: 'نوشتن', meta: wordsDone + ' کلمه نوشته‌شده', route: '/writing' },
      { icon: '📚', color: '#B5653C', soft: '#FBEFE8', title: 'داستان‌ها', meta: storiesDone + ' از ' + EA.DATA.stories.length + ' داستان', route: '/stories' },
      { icon: '📖', color: '#3E8EDE', soft: '#EDF5FD', title: 'خواندن', meta: readDone + ' از ' + readTotal + ' تمرین', route: '/reading' },
      { icon: '🔤', color: '#7C6BE8', soft: '#F1EFFE', title: 'املا', meta: due + ' کلمه برای مرور' + (spelling.length ? ' · ' + mastered + ' مسلط' : ''), route: '/spelling' },
      { icon: '🎮', color: '#2A9D8F', soft: '#EAF7F4', title: 'بازی‌ها', meta: gamesKinds + ' بازی امتحان‌شده', route: '/games' },
      { icon: '📊', color: '#D46A8A', soft: '#FDEEF2', title: 'پیشرفت', meta: badges + ' نشان گرفته‌شده', route: '/progress' }
    ];
    var h = '<section class="h-links"><div class="h-row-head"><h3>همه بخش‌ها</h3><span>هر وقت خواستی، بیشتر تمرین کن</span></div><div class="h-links-grid">';
    links.forEach(function (l) {
      h += '<button type="button" class="h-link" data-act="nav" data-route="' + l.route + '" style="--lc:' + l.color + ';--ls:' + l.soft + '"><span class="h-link-icon">' + l.icon + '</span><span class="h-link-text"><b>' + l.title + '</b><small>' + l.meta + '</small></span><span class="h-link-arrow">←</span></button>';
    });
    h += '</div></section>';
    return h;
  }

  function render() {
    var st = EA.store.getState();
    var badges = EA.store.countKeys(st.achievements);
    var hello = st.profile.name ? 'سلام ' + EA.ui.esc(st.profile.name) + '!' : 'سلام!';
    var h = '';
    h += '<section class="h-hero">';
    h += '<div class="h-hero-main"><span class="h-hi">🦉 من هشی هستم؛ همراه تو در یادگیری</span><h2>' + hello + ' امروز چی می‌نویسیم؟</h2><p>اول <b>کلمه‌های کوتاه</b> را می‌نویسیم، بعد یک <b>داستان قشنگ</b> می‌خوانیم. همه چیز در همین صفحه است و هیچ مرحله‌ای قفل نیست.</p><div class="h-hero-actions"><button type="button" class="btn btn-primary btn-large" data-act="home-word-focus">✍️ شروع نوشتن</button><button type="button" class="btn btn-soft btn-large" data-act="nav" data-route="/stories">📖 خواندن داستان</button></div></div>';
    h += '<div class="h-hero-side"><div class="h-stat"><span>⭐</span><b>' + st.stars + '</b><small>ستاره</small></div><div class="h-stat"><span>🔥</span><b>' + (st.streak.count || 0) + '</b><small>روز پیاپی</small></div><div class="h-stat"><span>🏅</span><b>' + badges + '</b><small>نشان</small></div></div>';
    h += '</section>';
    h += '<div class="h-grid">' + renderWordMix() + renderStorySpot() + '</div>';
    h += renderPlanStrip();
    h += renderLinks();
    h += '<p class="h-footer-tip">💡 <b>نکته هشی:</b> هر روز فقط ۱۵ دقیقه بنویس و بخوان. اشتباه کردن قسمتی از یادگیری است؛ مهم این است که دوباره تلاش کنی.</p>';
    return h;
  }

  function mount() {
    var input = document.querySelector('[data-home-word-input]');
    if (!input) return;
    var hw = ensureHomeWord();
    input.addEventListener('input', function () { hw.draft = input.value; });
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); EA.actions['home-word-submit']({}); } });
  }

  EA.views.home = { render: render, mount: mount };
})();

