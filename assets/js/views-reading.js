/* ==== assets/js/views/comprehension.js ==== */
/* موتور مشترک درک مطلب: چهارگزینه‌ای، چندگزینه‌ای، مرتب‌سازی و پاسخ باز */
(function () {
  'use strict';
  window.EA = window.EA || {};
  EA.actions = EA.actions || {};
  EA.state = EA.state || {};
  EA.state.comp = EA.state.comp || {};

  function initData(prefix, qs) {
    var c = EA.state.comp[prefix];
    if (c && c.total === qs.length) return c;
    c = { total: qs.length, mcq: {}, multi: {}, order: {}, open: {}, orderItems: {}, _qs: qs };
    qs.forEach(function (q, i) {
      if (q.type === 'multi') c.multi[i] = { selected: [], checked: false };
      if (q.type === 'order') {
        var items = q.items.map(function (t, idx) { return { t: t, idx: idx }; });
        var shuffled = EA.ui.shuffle(items);
        if (shuffled.length > 1 && shuffled.every(function (x, k) { return x.idx === k; })) shuffled = shuffled.slice(1).concat(shuffled.slice(0, 1));
        c.orderItems[i] = shuffled;
        c.order[i] = { picked: [], checked: false };
      }
      if (q.type === 'open') c.open[i] = { draft: '', checked: false };
    });
    EA.state.comp[prefix] = c;
    return c;
  }

  function get(prefix) { return EA.state.comp[prefix]; }

  function checkMulti(c, q, i) {
    var st = c.multi[i]; var correct = EA.ui.sameSet(st.selected, q.answers); var correctSet = q.answers.slice().sort().join(',');
    if (st.checked) return correct;
    return false;
  }

  function render(prefix, qs) {
    var c = initData(prefix, qs);
    var html = '<div class="comp-wrap">';
    qs.forEach(function (q, i) {
      var typeLabel = q.type === 'mcq' ? 'انتخابی' : q.type === 'multi' ? 'چند گزینه‌ای' : q.type === 'order' ? 'ترتیب' : 'پاسخ باز';
      html += '<div class="comp-card" data-comp-type="' + q.type + '">';
      html += '<div class="comp-head"><span class="comp-no">' + (i + 1) + '</span><span class="comp-type">' + typeLabel + '</span></div>';
      html += '<div class="comp-q en" dir="ltr">' + EA.ui.esc(q.q) + '</div>';
      if (q.hintFa) html += '<div class="comp-hint fa">' + EA.ui.esc(q.hintFa) + '</div>';

      if (q.type === 'mcq') {
        var sel = c.mcq[i];
        html += '<div class="comp-opts">';
        q.options.forEach(function (opt, oi) {
          var cls = 'comp-opt en';
          if (sel != null) {
            cls += ' disabled';
            if (oi === q.answer) cls += ' ok';
            else if (oi === sel) cls += ' bad';
          }
          html += '<button type="button" class="' + cls + '" dir="ltr" data-act="comp-mcq" data-prefix="' + EA.ui.attr(prefix) + '" data-q="' + i + '" data-o="' + oi + '"' + (sel != null ? ' disabled' : '') + '>' + EA.ui.esc(opt) + '</button>';
        });
        html += '</div>';
        if (sel != null) {
          html += '<div class="comp-feedback ' + (sel === q.answer ? 'good' : 'bad') + '">' + (sel === q.answer ? '✅ آفرین! درست است.' : '❌ درست نبود. گزینه سبز پاسخ درست است.' ) + '</div>';
        }
      } else if (q.type === 'multi') {
        var ms = c.multi[i];
        html += '<div class="comp-opts">';
        q.options.forEach(function (opt, oi) {
          var on = ms.selected.indexOf(oi) >= 0;
          var cls = 'comp-opt comp-multi en' + (on ? ' selected' : '');
          if (ms.checked) {
            var isAns = q.answers.indexOf(oi) >= 0;
            if (isAns && on) cls += ' ok'; else if (!isAns && on) cls += ' bad';
          }
          html += '<button type="button" class="' + cls + '" dir="ltr" data-act="comp-multi-toggle" data-prefix="' + EA.ui.attr(prefix) + '" data-q="' + i + '" data-o="' + oi + '"><span class="check-box">' + (on ? '✓' : '') + '</span>' + EA.ui.esc(opt) + '</button>';
        });
        html += '</div>';
        if (!ms.checked) {
          html += '<button type="button" class="btn btn-small btn-primary" data-act="comp-multi-check" data-prefix="' + EA.ui.attr(prefix) + '" data-q="' + i + '">بررسی پاسخ</button>';
        } else if (EA.ui.sameSet(ms.selected, q.answers)) {
          html += '<div class="comp-feedback good">✅ عالی! همه موارد درست را انتخاب کردی.</div>';
        } else {
          html += '<div class="comp-feedback bad">🔁 هنوز کامل نیست. گزینه‌ها را دوباره نگاه کن و تغییر بده، بعد دوباره بررسی کن.</div><button type="button" class="btn btn-small btn-primary" data-act="comp-multi-check" data-prefix="' + EA.ui.attr(prefix) + '" data-q="' + i + '">بررسی دوباره</button>';
        }
      } else if (q.type === 'order') {
        var os = c.order[i];
        var bank = c.orderItems[i];
        var selectedSet = os.picked;
        html += '<div class="order-slots" dir="ltr">';
        for (var k = 0; k < q.items.length; k++) {
          if (k < os.picked.length) {
            var token = q.items[os.picked[k]];
            var scls = 'order-slot filled';
            if (os.checked) scls += (os.picked.every(function (v, idx) { return v === idx; })) ? ' ok' : ' bad';
            html += '<span class="' + scls + '">' + EA.ui.esc(token) + '</span>';
          } else html += '<span class="order-slot">' + (k + 1) + '</span>';
        }
        html += '</div>';
        html += '<div class="order-bank" dir="ltr">';
        bank.forEach(function (it) {
          var used = selectedSet.indexOf(it.idx) >= 0;
          html += '<button type="button" class="order-token' + (used ? ' used' : '') + '" data-act="comp-order-pick" data-prefix="' + EA.ui.attr(prefix) + '" data-q="' + i + '" data-idx="' + it.idx + '"' + (used || os.checked ? ' disabled' : '') + '>' + EA.ui.esc(it.t) + '</button>';
        });
        html += '</div>';
        if (os.picked.length > 0 && !os.checked) html += '<button type="button" class="btn btn-small btn-ghost" data-act="comp-order-undo" data-prefix="' + EA.ui.attr(prefix) + '" data-q="' + i + '">↩️ برداشتن آخری</button>';
        if (os.checked) {
          var correctOrder = os.picked.every(function (v, idx) { return v === idx; });
          if (correctOrder) html += '<div class="comp-feedback good">✅ آفرین! ترتیب درست است.</div>';
          else html += '<div class="comp-feedback bad">🔁 ترتیب درست نیست. با «برداشتن آخری» یا «از نو» دوباره امتحان کن.</div><button type="button" class="btn btn-small btn-ghost" data-act="comp-order-reset" data-prefix="' + EA.ui.attr(prefix) + '" data-q="' + i + '">🔄 از نو بچین</button>';
        }
      } else if (q.type === 'open') {
        var op = c.open[i];
        html += '<textarea class="input comp-open fa" rows="2" dir="auto" placeholder="پاسخ خودت را اینجا بنویس… (انگلیسی یا فارسی)" data-comp-open="' + EA.ui.attr(prefix) + '" data-q="' + i + '">' + EA.ui.esc(op.draft) + '</textarea>';
        if (!op.checked) {
          html += '<button type="button" class="btn btn-small btn-primary" data-act="comp-open-check" data-prefix="' + EA.ui.attr(prefix) + '" data-q="' + i + '">پاسخم را نوشتم، نمونه را ببین</button>';
        } else {
          html += '<div class="sample-answer"><div class="sample-label">💡 یک پاسخ نمونه:</div><div class="en" dir="ltr">' + EA.ui.esc(q.sample) + '</div><div class="sample-note fa">پاسخ تو هم می‌تواند متفاوت و درست باشد. کافی است درباره داستان فکر کرده باشی.</div></div>';
        }
      }
      html += '</div>';
    });
    html += '</div>';
    return html;
  }

  function isDone(prefix, qs) {
    var c = get(prefix); if (!c) return false;
    for (var i = 0; i < qs.length; i++) {
      var q = qs[i];
      if (q.type === 'mcq') { if (c.mcq[i] == null) return false; }
      else if (q.type === 'multi') { if (!c.multi[i] || !c.multi[i].checked || !EA.ui.sameSet(c.multi[i].selected, q.answers)) return false; }
      else if (q.type === 'order') {
        var o = c.order[i];
        if (!o || !o.checked) return false;
        if (!o.picked.every(function (v, idx) { return v === idx; })) return false;
      } else if (q.type === 'open') { if (!c.open[i] || !c.open[i].checked) return false; }
    }
    return true;
  }

  function stats(prefix, qs) {
    var c = get(prefix); var correct = 0, answered = 0, total = 0;
    if (!c) return { correct: 0, answered: 0, total: 0 };
    qs.forEach(function (q, i) {
      if (q.type === 'mcq') { total++; if (c.mcq[i] != null) { answered++; if (c.mcq[i] === q.answer) correct++; } }
      else if (q.type === 'multi') { total++; if (c.multi[i] && c.multi[i].checked) { answered++; if (EA.ui.sameSet(c.multi[i].selected, q.answers)) correct++; } }
      else if (q.type === 'order') { total++; if (c.order[i] && c.order[i].checked) { answered++; if (c.order[i].picked.every(function (v, idx) { return v === idx; })) correct++; } }
      else if (q.type === 'open') { total++; if (c.open[i] && c.open[i].checked) { answered++; correct++; } }
    });
    return { correct: correct, answered: answered, total: total };
  }

  EA.actions['comp-mcq'] = function (d) {
    var c = get(d.prefix); if (!c || c.mcq[d.q] != null) return;
    c.mcq[d.q] = +d.o;
    if (c.mcq[d.q] === c._qs[+d.q].answer) EA.audio.ok(); else EA.audio.no();
    EA.render();
  };
  EA.actions['comp-multi-toggle'] = function (d) {
    var c = get(d.prefix); if (!c) return;
    var st = c.multi[d.q]; var idx = +d.o; var at = st.selected.indexOf(idx);
    if (at >= 0) st.selected.splice(at, 1); else st.selected.push(idx);
    st.checked = false;
    EA.render();
  };
  EA.actions['comp-multi-check'] = function (d) {
    var c = get(d.prefix); if (!c) return;
    var st = c.multi[d.q]; var q = c._qs[+d.q];
    st.checked = true;
    if (EA.ui.sameSet(st.selected, q.answers)) { EA.audio.ok(); EA.ui.toast('✅ آفرین! پاسخ درست است.', 'ok', 1800); } else { EA.audio.no(); }
    EA.render();
  };
  EA.actions['comp-order-pick'] = function (d) {
    var c = get(d.prefix); if (!c) return;
    var st = c.order[d.q]; if (!st || st.checked) return;
    var idx = +d.idx; if (st.picked.indexOf(idx) >= 0) return;
    st.picked.push(idx);
    var q = c._qs[+d.q];
    if (st.picked.length === q.items.length) {
      st.checked = true;
      var ok = st.picked.every(function (v, i) { return v === i; });
      if (ok) { EA.audio.ok(); EA.ui.toast('✅ ترتیب درست است!', 'ok', 1800); } else { EA.audio.no(); }
    } else EA.audio.click();
    EA.render();
  };
  EA.actions['comp-order-undo'] = function (d) {
    var c = get(d.prefix); if (!c) return;
    var st = c.order[d.q]; if (!st) return;
    st.picked.pop(); st.checked = false; EA.render();
  };
  EA.actions['comp-order-reset'] = function (d) {
    var c = get(d.prefix); if (!c) return;
    var st = c.order[d.q]; if (!st) return;
    st.picked = []; st.checked = false; EA.render();
  };
  EA.actions['comp-open-check'] = function (d) {
    var c = get(d.prefix); if (!c) return;
    var st = c.open[d.q]; if (!st) return;
    if (!st.draft.trim()) { EA.ui.toast('اول پاسخ خودت را بنویس، بعد نمونه را ببین. ✍️', 'warn'); return; }
    st.checked = true; EA.audio.ok(); EA.audio.click(); EA.render();
  };

  EA.comp = { init: initData, render: render, isDone: isDone, stats: stats };
})();


/* ==== assets/js/views/reader.js ==== */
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


/* ==== assets/js/views/reading.js ==== */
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

