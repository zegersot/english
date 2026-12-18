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
