    if (!items || !items.length) return null;
    if (!enabled()) { if (opts.onError) opts.onError('disabled'); return null; }
    if (!synth) { if (opts.onError) opts.onError('unsupported'); return null; }

    var ctrl = { cancelled: false, index: -1, timer: null };
    seq = ctrl;

    function finish() {
      if (ctrl.cancelled) return;
      if (ctrl.timer) { clearTimeout(ctrl.timer); ctrl.timer = null; }
      if (seq === ctrl) seq = null;
      if (opts.onDone) { try { opts.onDone(); } catch (e) { /* ignore */ } }
    }

    function playAt(i) {
      if (ctrl.cancelled) return;
      if (i >= items.length) { finish(); return; }
      ctrl.index = i;
      if (opts.onStart) { try { opts.onStart(i); } catch (e) { /* ignore */ } }
      var text = items[i];
      var rate = Number(opts.rate) || currentRate();
      var u;
      try { u = makeUtterance(text, { rate: rate }); } catch (e) { finish(); return; }
      var moved = false;
      function next() {
        if (moved || ctrl.cancelled) return;
        moved = true;
        if (ctrl.timer) { clearTimeout(ctrl.timer); ctrl.timer = null; }
        if (opts.onEnd) { try { opts.onEnd(i); } catch (e) { /* ignore */ } }
        ctrl.timer = setTimeout(function () { playAt(i + 1); }, 260);
      }
      u.onend = next;
      u.onerror = function () { next(); };
      var words = String(text).split(/\s+/).length;
      var fallback = Math.max(1800, (words * 420 + 1400) / Math.max(0.5, rate));
      ctrl.timer = setTimeout(function () { if (!ctrl.cancelled && seq === ctrl) { if (!moved) { if (opts.onError) opts.onError('timeout'); } next(); } }, fallback);
      try {
        /* در Chrome گاهی cancel و speak پشت سر هم مشکل می‌سازد؛ مکث کوتاه کمک می‌کند */
        synth.cancel();
        setTimeout(function () {
          if (ctrl.cancelled) return;
          try { synth.speak(u); } catch (e) { next(); }
        }, 70);
      } catch (e) { next(); }
    }

    playAt(0);
    return {
      stop: function () { if (!ctrl.cancelled) { ctrl.cancelled = true; if (ctrl.timer) clearTimeout(ctrl.timer); if (seq === ctrl) seq = null; try { synth.cancel(); } catch (e) { /* ignore */ } } },
      isActive: function () { return !ctrl.cancelled && seq === ctrl; }
    };
  }

  function pause() { try { if (synth && synth.speaking) synth.pause(); } catch (e) { /* ignore */ } }
  function resume() { try { if (synth && synth.paused) synth.resume(); } catch (e) { /* ignore */ } }
  function isPlaying() { return !!seq; }

  /* افکت‌های کوتاه با WebAudio؛ اگر مرورگر پشتیبانی نکند، بی‌صدا رد می‌شود */
  function beep(freq, dur, type, vol) {
    if (!enabled()) return;
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      var o = audioCtx.createOscillator();
      var g = audioCtx.createGain();
      o.type = type || 'sine';
      o.frequency.value = freq || 600;
      g.gain.setValueAtTime(vol == null ? 0.08 : vol, audioCtx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + (dur || 0.12));
      o.connect(g); g.connect(audioCtx.destination);
      o.start(); o.stop(audioCtx.currentTime + (dur || 0.12));
    } catch (e) { /* audio is optional */ }
  }
  function okSound() { beep(660, 0.12); setTimeout(function () { beep(880, 0.18); }, 100); }
  function noSound() { beep(190, 0.2, 'square', 0.05); }
  function winSound() { [523, 659, 784, 1047].forEach(function (f, i) { setTimeout(function () { beep(f, 0.2, 'triangle', 0.07); }, i * 110); }); }
  function clickSound() { beep(520, 0.05, 'triangle', 0.04); }

  EA.audio = {
    supported: !!synth,
    enabled: enabled, setEnabled: setEnabled, toggle: toggle,
    currentRate: currentRate, setRate: setRate,
    speak: speak, sayWord: sayWord, saySlow: saySlow,
    playSequence: playSequence, stop: stop, pause: pause, resume: resume, isPlaying: isPlaying,
    beep: beep, ok: okSound, no: noSound, win: winSound, click: clickSound,
    refreshVoices: loadVoice
  };
})();


/* ==== assets/js/core/ui.js ==== */
/* ابزارهای رابط کاربری: متن امن، اعلان، پنجره، جشن و مقایسه پاسخ‌ها */
(function () {
  'use strict';
  window.EA = window.EA || {};

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function attr(s) { return esc(s).replace(/\n/g, ' '); }
  function stripPunct(s) {
    return String(s == null ? '' : s)
      .replace(/[’‘`]/g, "'").replace(/[“”]/g, '"')
      .replace(/[.,!?;:"“”]+/g, ' ')
      .replace(/\s+/g, ' ').trim().toLowerCase();
  }
  function normMove(s) { return String(s == null ? '' : s).trim().toLowerCase().replace(/\s+/g, ' '); }
  function plain(s) { return String(s == null ? '' : s).replace(/[.,!?;:"“”]+/g, '').replace(/\s+/g, ' ').trim(); }
  function shuffle(a) {
    a = (a || []).slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function sameSet(a, b) {
    a = (a || []).slice().sort(); b = (b || []).slice().sort();
    return a.length === b.length && a.every(function (x, i) { return String(x) === String(b[i]); });
  }
  function levenshtein(a, b) {
    a = String(a || ''); b = String(b || '');
    var m = a.length, n = b.length, d = [];
    for (var i = 0; i <= m; i++) { d[i] = [i]; }
    for (var j = 0; j <= n; j++) { d[0][j] = j; }
    for (i = 1; i <= m; i++) for (j = 1; j <= n; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    return d[m][n];
  }
  function words(s) { return String(s || '').trim().split(/\s+/).filter(Boolean); }

  function toast(msg, type, ms) {
    var root = document.getElementById('toastRoot');
    if (!root) return;
    var el = document.createElement('div');
    el.className = 'toast toast-' + (type || 'info');
    el.innerHTML = msg;
    root.appendChild(el);
    requestAnimationFrame(function () { el.classList.add('show'); });
    setTimeout(function () { el.classList.remove('show'); setTimeout(function () { el.remove(); }, 260); }, ms || 3200);
  }

  function modal(html) {
    closeModal();
    var wrap = document.createElement('div');
    wrap.className = 'modal-backdrop';
    wrap.id = 'modalBackdrop';
    wrap.innerHTML = '<div class="modal-card" role="dialog" aria-modal="true"><button class="modal-x" type="button" aria-label="بستن" data-modal-close>✕</button>' + html + '</div>';
    document.body.appendChild(wrap);
    requestAnimationFrame(function () { wrap.classList.add('show'); });
    wrap.addEventListener('click', function (e) {
      if (e.target === wrap || e.target.closest('[data-modal-close]')) closeModal();
    });
    return wrap;
  }
  function closeModal() {
    var old = document.getElementById('modalBackdrop');
    if (old) old.remove();
  }

  function confetti(count) {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var layer = document.createElement('div');
    layer.className = 'confetti-layer';
    var emojis = ['⭐', '🎉', '✨', '🌟', '🎈', '💛', '🍬', '🎊'];
    for (var i = 0; i < (count || 24); i++) {
      var p = document.createElement('span');
      p.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      p.style.left = (Math.random() * 100) + 'vw';
      p.style.fontSize = (16 + Math.random() * 20) + 'px';
      p.style.animationDuration = (1.5 + Math.random() * 1.4) + 's';
      p.style.animationDelay = (Math.random() * 0.25) + 's';
      layer.appendChild(p);
    }
    document.body.appendChild(layer);
    setTimeout(function () { layer.remove(); }, 3600);
  }

  /* نمایش نشان‌های تازه. اگر نشان تازه‌ای باشد، جشن کوچک برگزار می‌شود. */
  function celebrate(newAchievements, opts) {
    opts = opts || {};
    if (newAchievements && newAchievements.length) {
      confetti(opts.small ? 14 : 26);
      EA.audio.win();
      newAchievements.forEach(function (a, i) {
        setTimeout(function () {
          toast((a.icon || '🏅') + ' نشان تازه: <b>' + esc(a.title) + '</b><br><small>' + esc(a.desc) + '</small>', 'reward', 4200);
        }, 350 + i * 700);
      });
    } else if (opts.always) {
      confetti(opts.small ? 10 : 22);
      EA.audio.win();
    }
  }

  function speakButton(text, opts) {
    opts = opts || {};
    return '<button type="button" class="icon-btn speak" data-act="say" data-text="' + attr(text) + '" data-rate="' + (opts.rate || '') + '" aria-label="پخش صدا" title="پخش صدا">🔊</button>';
  }
  function starsText(n) { n = Math.max(0, Math.min(5, n || 0)); return '★'.repeat(n) + '☆'.repeat(5 - n); }
  function diffRow(correct, attempt) {
    /* نمایش مقایسه‌ای: حرف‌های درست سبز، حرف‌های اشتباه قرمز. خود پاسخ درست نمایش داده نمی‌شود. */
    correct = String(correct || ''); attempt = String(attempt || '');
    var out = '<div class="diff-row" dir="ltr">';
    for (var i = 0; i < correct.length; i++) {
      var ch = attempt[i];
      if (ch == null) out += '<span class="diff-cell missing">•</span>';
      else if (ch === correct[i]) out += '<span class="diff-cell ok">' + esc(ch) + '</span>';
      else out += '<span class="diff-cell bad">' + esc(ch) + '</span>';
    }
    if (attempt.length > correct.length) {
      for (var j = correct.length; j < attempt.length; j++) out += '<span class="diff-cell extra">' + esc(attempt[j]) + '</span>';
    }
    out += '</div>';
    return out;
  }

  /* جعبه‌های حروف: چند حرف اول را نشان می‌دهد و بقیه جای خالی است تا کودک آسان‌تر بنویسد. */
  function letterBoxes(word, hintCount, opts) {
    opts = opts || {}; word = String(word || '');
    var n = hintCount == null ? 1 : Math.max(0, Math.min(word.length, hintCount));
    var out = '<div class="letter-boxes' + (opts.small ? ' small' : '') + '" dir="ltr" aria-label="تعداد حروف: ' + word.length + '">';
    for (var i = 0; i < word.length; i++) {
      var show = i < n;
      out += '<span class="lbox' + (show ? ' show' : '') + '">' + (show ? esc(word[i]) : '') + '</span>';
    }
    out += '</div>';
    return out;
  }
  function faNum(n) { return String(n == null ? '' : n).replace(/\d/g, function (d) { return '۰۱۲۳۴۵۶۷۸۹'[+d]; }); }
  function kidHint(word, hintCount) {
    word = String(word || '');
    var shown = hintCount == null ? 1 : Math.min(word.length, hintCount);
    var txt = 'این کلمه ' + faNum(word.length) + ' حرف دارد';
    if (shown > 0) txt += ' و با حرف «' + word[0] + '» شروع می‌شود';
    if (shown > 1 && shown < word.length) txt += '. ' + faNum(shown) + ' حرف اول را برایت نشان دادم؛ بقیه را خودت بنویس';
    else if (shown >= word.length) txt += '. همه حروف را نشان دادم؛ حالا با دقت نگاه کن و کلمه را بنویس';
    return txt + '.';
  }

  EA.ui = {
    esc: esc, attr: attr, stripPunct: stripPunct, normMove: normMove, plain: plain, shuffle: shuffle, sameSet: sameSet,
    levenshtein: levenshtein, words: words, toast: toast, modal: modal, closeModal: closeModal, confetti: confetti,
    celebrate: celebrate, speakButton: speakButton, starsText: starsText, diffRow: diffRow,
    letterBoxes: letterBoxes, kidHint: kidHint, faNum: faNum
  };
})();

