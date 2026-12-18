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
