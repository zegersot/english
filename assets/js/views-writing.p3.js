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

