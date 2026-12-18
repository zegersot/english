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

