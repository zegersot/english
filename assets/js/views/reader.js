/* موتور روان‌خوانی: پخش جمله‌به‌جمله، تکرار، سرعت، ترجمه و خواندن مستقل */
(function () {
  'use strict';
  window.EA = window.EA || {};
  EA.actions = EA.actions || {};
  EA.state = EA.state || {};
  EA.state.reader = EA.state.reader || {};

  function ensure(prefix, meta) {
    var r = EA.state.reader[prefix];
    if (!r || r.meta.id !== meta.id || r.meta.type !== meta.type) {
      r = {
        prefix: prefix, meta: meta, active: -1, playing: false, mode: 'along', showFa: false,
        startedAt: null, readCounts: meta.sentences.map(function () { return 0; }), finished: false, seq: null
      };
      EA.state.reader[prefix] = r;
    } else {
      r.meta = meta;
    }
    return r;
  }
  function get(prefix) { return EA.state.reader[prefix]; }
  function enabled() { return EA.audio.enabled(); }

  function tokenHtml(token, vocabMap, prefix) {
    var m = String(token).match(/^([^A-Za-z’'\-]*)([A-Za-z’'\-]+)([^A-Za-z’'\-]*)$/);
    if (!m) return EA.ui.esc(token);
    var lead = m[1] || '', word = m[2], tail = m[3] || '';
    var clean = word.toLowerCase().replace(/[’']s$/, '').replace(/’/g, "'");
    var info = vocabMap[clean];
    var cls = 'rword' + (info ? ' marked' : '');
    var title = info ? ' title="' + EA.ui.attr(info.fa) + '"' : '';
    return EA.ui.esc(lead) + '<button type="button" class="' + cls + '" dir="ltr" data-act="reader-word" data-prefix="' + EA.ui.attr(prefix) + '" data-text="' + EA.ui.attr(word) + '"' + title + '>' + EA.ui.esc(word) + '</button>' + EA.ui.esc(tail);
  }

  function buildVocabMap(meta) {
    var map = {};
    (meta.vocab || []).forEach(function (v) { map[String(v.w).toLowerCase()] = v; });
    return map;
  }

  function render(prefix, meta) {
    var r = ensure(prefix, meta);
    var st = EA.store.getState();
    var rate = EA.audio.currentRate();
    var size = st.profile.textSize || 19;
    var vocabMap = buildVocabMap(meta);
    var total = meta.sentences.length;
    var selected = r.readCounts.filter(function (c) { return c > 0; }).length;
    var h = '<div class="reader" data-reader="' + EA.ui.attr(prefix) + '">';
    h += '<div class="reader-tools">';
    /* mode */
    h += '<div class="tool-group"><span class="tool-label">حالت خواندن:</span>';
    h += '<button type="button" class="chip-btn' + (r.mode === 'along' ? ' on' : '') + '" data-act="reader-mode" data-prefix="' + EA.ui.attr(prefix) + '" data-mode="along">🎧 همراه با صدا</button>';
    h += '<button type="button" class="chip-btn' + (r.mode === 'solo' ? ' on' : '') + '" data-act="reader-mode" data-prefix="' + EA.ui.attr(prefix) + '" data-mode="solo">👀 مستقل، بدون صدا</button>';
    h += '</div>';
    /* speed */
    h += '<div class="tool-group"><span class="tool-label">سرعت صدا:</span>';
    [['0.6', '🐢 آهسته'], ['0.75', '🚶'], ['0.9', '🏃'], ['1', '⚡']].forEach(function (pair) {
      var v = parseFloat(pair[0]);
      h += '<button type="button" class="chip-btn' + (Math.abs(rate - v) < 0.04 ? ' on' : '') + '" data-act="reader-rate" data-prefix="' + EA.ui.attr(prefix) + '" data-rate="' + pair[0] + '">' + pair[1] + '</button>';
    });
    h += '</div>';
    /* text size + translation */
    h += '<div class="tool-group"><span class="tool-label">اندازه متن:</span>';
    h += '<button type="button" class="chip-btn" data-act="font-dec" aria-label="کوچک‌تر">A−</button><span class="size-val">' + size + '</span><button type="button" class="chip-btn" data-act="font-inc" aria-label="بزرگ‌تر">A+</button>';
    h += '<button type="button" class="chip-btn' + (r.showFa ? ' on' : '') + '" data-act="reader-fa" data-prefix="' + EA.ui.attr(prefix) + '">' + (r.showFa ? '🙈 پنهان کردن ترجمه' : '🇮🇷 نمایش ترجمه فارسی') + '</button>';
    h += '</div></div>';

    /* main play row */
    h += '<div class="reader-playbar">';
    if (r.mode === 'along') {
      h += '<button type="button" class="btn btn-primary btn-large reader-play" data-act="reader-play" data-prefix="' + EA.ui.attr(prefix) + '">' + (r.playing ? '⏹ توقف پخش' : '▶️ پخش کل متن') + '</button>';
      h += '<button type="button" class="btn btn-ghost" data-act="reader-clear" data-prefix="' + EA.ui.attr(prefix) + '">⏮️ از اول</button>';
      h += '<span class="reader-hint fa">هر جمله که خوانده شود، مشخص می‌شود. برای روان‌خوانی، هر جمله را دو بار گوش کن و بلند تکرار کن. روی هر کلمه بزن تا صدایش را بشنوی.</span>';
    } else {
      h += '<span class="solo-note fa">👀 در حالت مستقل، صدا پخش نمی‌شود. روی هر جمله بزن و خودت با صدای بلند بخوان. اگر کلمه‌ای را نمی‌دانی، به حالت «همراه با صدا» برگرد.</span>';
    }
    h += '</div>';

    /* text */
    h += '<div class="reader-text" style="font-size:' + size + 'px">';
    var inP = false;
    var breaks = meta.breaks || [];
    for (var i = 0; i < total; i++) {
      if (!inP || breaks.indexOf(i) >= 0) {
        if (inP) h += '</div>';
        h += '<div class="reader-para">';
        inP = true;
      }
      var active = r.active === i;
      h += '<div class="reader-sentence' + (active ? ' active' : '') + (r.readCounts[i] > 0 ? ' practiced' : '') + '" data-sentence="' + i + '" data-i="' + i + '" data-act="reader-select" data-prefix="' + EA.ui.attr(prefix) + '" role="button" tabindex="0">';
      h += '<span class="sentence-no">' + (i + 1) + '</span>';
      h += '<span class="sentence-main"><span class="sentence-en en" dir="ltr">';
      h += meta.sentences[i].split(/\s+/).map(function (t) { return tokenHtml(t, vocabMap, prefix); }).join(' ');
      h += '</span>';
      if (r.showFa && meta.fa && meta.fa[i]) h += '<span class="sentence-fa fa">' + EA.ui.esc(meta.fa[i]) + '</span>';
      h += '</span>';
      if (r.mode === 'along') {
        h += '<span class="sentence-speak" role="button" tabindex="0" aria-label="پخش این جمله" data-act="reader-say" data-prefix="' + EA.ui.attr(prefix) + '" data-i="' + i + '">🔊</span>';
      }
      h += '</div>';
    }
    if (inP) h += '</div>';
    h += '</div>';

    /* footer */
    h += '<div class="reader-footer">';
    h += '<div class="reader-progress fa">جملات تمرین‌شده: <b data-reader-count>' + selected + '</b> از ' + total + ' — هر جمله را می‌توانی چند بار بخوانی و بشنوی.</div>';
    h += '<button type="button" class="btn btn-success btn-large" data-act="reader-finish" data-prefix="' + EA.ui.attr(prefix) + '">✅ خواندن را تمام کردم</button>';
    h += '</div></div>';
    return h;
  }

  function paint(prefix, i, shouldScroll) {
    var r = get(prefix); if (!r) return;
    var root = document.querySelector('[data-reader="' + (window.CSS && CSS.escape ? CSS.escape(prefix) : prefix) + '"]');
    if (!root) return;
    root.querySelectorAll('.reader-sentence').forEach(function (el) {
      var idx = +el.getAttribute('data-sentence');
      el.classList.toggle('active', idx === i);
      el.classList.toggle('practiced', r.readCounts[idx] > 0);
      if (idx === i && shouldScroll) {
        try { el.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) { /* ignore */ }
      }
    });
    var count = root.querySelector('[data-reader-count]');
    if (count) count.textContent = r.readCounts.filter(function (c) { return c > 0; }).length;
  }
  function paintPlay(prefix) {
    var r = get(prefix); if (!r) return;
    var root = document.querySelector('[data-reader="' + (window.CSS && CSS.escape ? CSS.escape(prefix) : prefix) + '"]');
    if (!root) return;
    var btn = root.querySelector('.reader-play');
    if (btn) btn.innerHTML = r.playing ? '⏹ توقف پخش' : '▶️ پخش کل متن';
  }
  function stopSequence(prefix) {
    var r = get(prefix);
    if (r && r.seq) { try { r.seq.stop(); } catch (e) { /* ignore */ } r.seq = null; }
    if (r) r.playing = false;
  }
  function stopAll() {
    Object.keys(EA.state.reader || {}).forEach(function (k) { stopSequence(k); });
    EA.audio.stop();
  }

  function startSequence(prefix) {
    var r = get(prefix); if (!r) return;
    var meta = r.meta; var from = r.active;
    if (from < 0 || from >= meta.sentences.length) from = 0;
    r.playing = true; paintPlay(prefix);
    var seqItems = meta.sentences.slice(from);
    r.seq = EA.audio.playSequence(seqItems, {
      rate: EA.audio.currentRate(),
      onStart: function (k) {
        var idx = from + k;
        r.active = idx;
        r.readCounts[idx]++;
        if (!r.startedAt) r.startedAt = Date.now();
        paint(prefix, idx, true);
      },
      onDone: function () {
        r.playing = false; r.seq = null; paintPlay(prefix);
        var last = meta.sentences.length - 1; r.active = last; paint(prefix, last, false);
      },
      onError: function (err) {
        r.playing = false; r.seq = null; paintPlay(prefix);
        if (err === 'disabled') EA.ui.toast('🔇 صدا خاموش است. با دکمه 🔊 بالای صفحه روشنش کن.', 'warn');
        else if (err === 'unsupported') EA.ui.toast('مرورگر تو پخش صدای انگلیسی را پشتیبانی نمی‌کند. می‌توانی مستقل بخوانی.', 'warn', 4200);
      }
    });
    if (!r.seq) { r.playing = false; paintPlay(prefix); }
  }

  EA.actions['reader-play'] = function (d) {
    var r = get(d.prefix); if (!r) return;
    if (!enabled()) { EA.ui.toast('🔇 صدا خاموش است. اول با دکمه 🔊 صدا را روشن کن.', 'warn'); return; }
    if (r.playing) {
      stopSequence(d.prefix); EA.audio.stop(); paintPlay(d.prefix); EA.render();
      return;
    }
    r.mode = 'along';
    if (r.active < 0 || r.active >= r.meta.sentences.length - 1) r.active = 0;
    if (!r.startedAt) r.startedAt = Date.now();
    EA.render();
    setTimeout(function () { startSequence(d.prefix); }, 30);
  };
  EA.actions['reader-clear'] = function (d) {
    var r = get(d.prefix); if (!r) return;
    stopSequence(d.prefix); EA.audio.stop(); r.active = -1; EA.render(); EA.ui.toast('از جمله اول شروع کن. ▶️', 'info', 1800);
  };
  EA.actions['reader-select'] = function (d, el) {
    var r = get(d.prefix); if (!r) return;
    if (el && el.closest('.sentence-speak')) return;
    var i = +d.i;
    stopSequence(d.prefix);
    r.active = i; if (!r.startedAt) r.startedAt = Date.now();
    r.readCounts[i]++;
    paint(d.prefix, i, false); paintPlay(d.prefix);
    if (r.mode === 'along' && enabled()) {
      EA.audio.speak(r.meta.sentences[i], { rate: EA.audio.currentRate() });
    }
  };
  EA.actions['reader-say'] = function (d, el) {
    var r = get(d.prefix); if (!r) return;
    if (el && el.stopPropagation) { /* handled by closest */ }
    var i = +d.i;
    if (!enabled()) { EA.ui.toast('🔇 صدا خاموش است. با دکمه 🔊 روشنش کن.', 'warn'); return; }
    if (r.playing) { stopSequence(d.prefix); EA.audio.stop(); paintPlay(d.prefix); var rr = document.querySelector('.reader-play'); if (rr) rr.innerHTML = '▶️ پخش کل متن'; }
    r.active = i; if (!r.startedAt) r.startedAt = Date.now();
    r.readCounts[i]++;
    paint(d.prefix, i, false);
    EA.audio.speak(r.meta.sentences[i], { rate: EA.audio.currentRate() });
  };
  EA.actions['reader-word'] = function (d) {
    var r = get(d.prefix);
    if (r && r.playing) { stopSequence(d.prefix); EA.audio.stop(); paintPlay(d.prefix); }
    if (!enabled()) { EA.ui.toast('🔇 صدا خاموش است. با دکمه 🔊 روشنش کن.', 'warn'); return; }
    EA.audio.speak(d.text, { rate: Math.max(0.55, EA.audio.currentRate() - 0.1) });
  };
  EA.actions['reader-mode'] = function (d) {
    var r = get(d.prefix); if (!r) return;
    stopSequence(d.prefix); EA.audio.stop();
    r.mode = d.mode === 'solo' ? 'solo' : 'along';
    EA.render();
  };
  EA.actions['reader-rate'] = function (d) {
    var r = get(d.prefix); if (!r) return;
    stopSequence(d.prefix); EA.audio.stop();
    EA.audio.setRate(parseFloat(d.rate));
    EA.render();
  };
  EA.actions['reader-fa'] = function (d) {
    var r = get(d.prefix); if (!r) return;
    r.showFa = !r.showFa; EA.render();
  };
  EA.actions['font-dec'] = function () {
    var s = EA.store.getState(); s.profile.textSize = Math.max(16, (s.profile.textSize || 19) - 2); EA.store.save(); EA.render();
  };
  EA.actions['font-inc'] = function () {
    var s = EA.store.getState(); s.profile.textSize = Math.min(30, (s.profile.textSize || 19) + 2); EA.store.save(); EA.render();
  };

  EA.actions['reader-finish'] = function (d) {
    var r = get(d.prefix); if (!r) return;
    var meta = r.meta;
    if (!r.startedAt) { EA.ui.toast('اول با صدا گوش کن، یا روی جمله‌ها بزن و با صدای بلند بخوان. 🎧', 'warn', 3600); return; }
    var untouched = r.readCounts.filter(function (c) { return c === 0; }).length;
    if (untouched > 0) {
      EA.ui.toast((meta.type === 'story' ? 'برای تمام شدن داستان، ' : 'برای تمام شدن پاراگراف، ') + 'همه جمله‌ها را بخوان. ' + untouched + ' جمله باقی مانده است. 👀', 'warn', 3800);
      return;
    }
    var qs = meta.type === 'story' ? [] : (meta.questions || []);
    if (qs.length && !EA.comp.isDone(d.prefix, qs)) {
      EA.ui.toast('برای ثبت کامل، اول تمرین‌های درک مطلب را کامل کن. 📝', 'warn', 4200);
      var compEl = document.getElementById('comprehension');
      if (compEl) { try { compEl.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) { /* ignore */ } }
      compEl && compEl.classList.add('attention');
      setTimeout(function () { compEl && compEl.classList.remove('attention'); }, 1400);
      return;
    }
    stopSequence(d.prefix); EA.audio.stop();
    var words = meta.sentences.reduce(function (a, s) { return a + s.split(/\s+/).length; }, 0);
    var secs = Math.max(8, (Date.now() - r.startedAt) / 1000);
    var sentencesRead = r.readCounts.filter(function (c) { return c > 0; }).length;
    var wpm = EA.store.recordFluency(words, secs, { sentencesRead: sentencesRead });
    var stats = qs.length ? EA.comp.stats(d.prefix, qs) : { correct: 0, total: 0 };
    var wasDone, newly;
    if (meta.type === 'story') {
      wasDone = !!EA.store.getState().reading.storyDone[meta.id];
      newly = EA.store.completeStory(meta.id, 0, 0);
    } else {
      wasDone = !!EA.store.getState().reading.paragraphs[meta.id];
      newly = EA.store.completeParagraph(meta.id, stats.correct, stats.total);
    }
    r.finished = true; r.playing = false;
    var nextLabel = meta.type === 'story' ? '📚 داستان بعدی' : '📄 پاراگراف بعدی';
    var nextRoute = meta.nextRoute || (meta.type === 'story' ? '/stories' : '/reading/paragraphs');
    var title = meta.type === 'story' ? 'داستان را کامل خواندی!' : 'پاراگراف را کامل خواندی!';
    var html = '<div class="reward-modal">';
    html += '<div class="reward-emoji">' + (wasDone ? '🌟' : '🏆') + '</div>';
    html += '<h3>' + (wasDone ? 'دوباره هم عالی خواندی!' : title) + '</h3>';
    html += '<p class="fa">' + EA.ui.esc(meta.titleFa || meta.title || '') + '</p>';
    html += '<div class="reward-stats">';
    html += '<div><b>' + wpm + '</b><span>کلمه در دقیقه (سرعت تمرین)</span></div>';
    html += '<div><b>' + sentencesRead + ' / ' + meta.sentences.length + '</b><span>جمله‌های خوانده‌شده</span></div>';
    if (meta.type !== 'story') html += '<div><b>' + stats.correct + ' / ' + stats.total + '</b><span>درک مطلب</span></div>';
    html += '</div>';
    if (r.readCounts.some(function (c) { return c > 1; })) html += '<p class="reward-note fa">🔁 بعضی جمله‌ها را بیشتر از یک بار خواندی؛ تکرار، خواندن را روان‌تر می‌کند!</p>';
    if (!wasDone) html += '<p class="reward-stars" style="color:#D99A1E;font-weight:900">+۵ ستاره ⭐</p>';
    html += '<div class="modal-actions">';
    html += '<button type="button" class="btn btn-primary btn-large" data-act="nav" data-route="' + EA.ui.attr(nextRoute) + '">' + nextLabel + ' ←</button>';
    html += '<button type="button" class="btn btn-accent" data-act="reader-write-again" data-prefix="' + EA.ui.attr(d.prefix) + '">🔄 دوباره بخوان</button>';
    if (meta.type === 'story') html += '<button type="button" class="btn btn-secondary" data-act="nav" data-route="/writing/sentences?mode=listen&story=' + EA.ui.attr(meta.id) + '">✍️ تمرین نوشتن از این داستان</button>';
    html += '<button type="button" class="btn btn-ghost" data-modal-close>بستن</button>';
    html += '</div></div>';
    EA.render();
    EA.ui.celebrate(newly, { always: !wasDone });
    EA.ui.modal(html);
  };

  EA.actions['reader-write-again'] = function (d) {
    var r = get(d.prefix); if (!r) return;
    EA.ui.closeModal();
    stopSequence(d.prefix); EA.audio.stop();
    r.active = -1; r.playing = false; r.finished = false; r.startedAt = Date.now();
    r.readCounts = r.meta.sentences.map(function () { return 0; });
    EA.comp.init(d.prefix, r.meta.questions || []);
    delete EA.state.comp[d.prefix];
    EA.comp.init(d.prefix, r.meta.questions || []);
    EA.render();
    EA.ui.toast('از اول شروع کن. این بار می‌توانی روان‌تر بخوانی! 🚀', 'info', 2600);
  };

  EA.reader = { ensure: ensure, render: render, stopAll: stopAll, stopSequence: stopSequence, startSequence: startSequence };
})();
