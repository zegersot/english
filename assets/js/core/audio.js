/* صدا: تلفظ انگلیسی با SpeechSynthesis، پخش جمله‌به‌جمله و افکت‌های کوتاه */
(function () {
  'use strict';
  window.EA = window.EA || {};

  var synth = (typeof window !== 'undefined' && 'speechSynthesis' in window) ? window.speechSynthesis : null;
  var voice = null;
  var seq = null;
  var singleTimer = null;
  var audioCtx = null;

  function loadVoice() {
    if (!synth) return;
    try {
      var list = synth.getVoices() || [];
      if (!list.length) return;
      var prefs = ['Google US English', 'Google UK English Female', 'Microsoft Aria Online (Natural) - English (United States)', 'Microsoft Zira - English (United States)', 'Samantha', 'Daniel', 'Karen', 'Alex'];
      var pick = null;
      for (var p = 0; p < prefs.length && !pick; p++) {
        pick = list.find(function (v) { return v.name === prefs[p] || v.voiceURI === prefs[p]; }) || null;
      }
      if (!pick) pick = list.find(function (v) { return v.lang === 'en-US'; }) || list.find(function (v) { return v.lang === 'en-GB'; }) || list.find(function (v) { return /^en/i.test(v.lang || ''); }) || null;
      voice = pick || voice;
    } catch (e) { /* voices are optional */ }
  }
  if (synth) {
    loadVoice();
    try { synth.addEventListener('voiceschanged', loadVoice); } catch (e) { synth.onvoiceschanged = loadVoice; }
    setTimeout(loadVoice, 300);
    setTimeout(loadVoice, 1200);
  }

  function enabled() {
    try { return EA.store.getState().profile.sound !== false; } catch (e) { return true; }
  }
  function setEnabled(on) {
    try { EA.store.getState().profile.sound = !!on; EA.store.save(); } catch (e) { /* ignore */ }
    if (!on) stop();
  }
  function toggle() { var next = !enabled(); setEnabled(next); return next; }
  function currentRate() {
    try { return Number(EA.store.getState().profile.rate) || 0.85; } catch (e) { return 0.85; }
  }
  function setRate(rate) {
    rate = Math.max(0.5, Math.min(1.25, Number(rate) || 0.85));
    try { EA.store.getState().profile.rate = rate; EA.store.save(); } catch (e) { /* ignore */ }
    return rate;
  }

  function stopSequence() {
    if (seq) {
      seq.cancelled = true;
      if (seq.timer) clearTimeout(seq.timer);
      seq = null;
    }
  }

  function stop() {
    stopSequence();
    if (singleTimer) { clearTimeout(singleTimer); singleTimer = null; }
    try { if (synth) synth.cancel(); } catch (e) { /* ignore */ }
  }

  function makeUtterance(text, opts) {
    opts = opts || {};
    var u = new SpeechSynthesisUtterance(String(text));
    u.lang = opts.lang || 'en-US';
    u.rate = Number(opts.rate) || currentRate();
    u.pitch = opts.pitch == null ? 1 : opts.pitch;
    u.volume = opts.volume == null ? 1 : opts.volume;
    if (voice && u.lang.indexOf('en') === 0) u.voice = voice;
    return u;
  }

  /* خواندن یک متن کوتاه. اگر sound خاموش باشد false برمی‌گرداند. */
  function speak(text, opts) {
    opts = opts || {};
    if (!text || !enabled()) return false;
    if (!synth) {
      if (opts.onUnsupported) opts.onUnsupported();
      return false;
    }
    stop();
    var delay = opts.delay == null ? 50 : opts.delay;
    singleTimer = setTimeout(function () {
      singleTimer = null;
      if (opts.isCancelled && opts.isCancelled()) return;
      try {
        var u = makeUtterance(text, opts);
        if (opts.onstart) u.onstart = function () { try { opts.onstart(); } catch (e) { /* ignore */ } };
        if (opts.onend) u.onend = function () { try { opts.onend(); } catch (e) { /* ignore */ } };
        if (opts.onerror) u.onerror = function () { try { opts.onerror(); } catch (e) { /* ignore */ } };
        synth.speak(u);
      } catch (e) {
        if (opts.onerror) opts.onerror(e);
      }
    }, delay);
    return true;
  }

  /* خواندن کلمه با سرعت مشخص */
  function sayWord(word, rate) { return speak(word, { rate: rate || currentRate() }); }
  function saySlow(word) { return speak(word, { rate: Math.max(0.5, currentRate() - 0.25) }); }

  /*
    پخش چند جمله پشت سر هم. رویداد onStart(i) هنگام شروع هر جمله و onDone هنگام پایان صدا زده می‌شود.
    هیچ همگام‌سازی کلمه‌به‌کلمه‌ای انجام نمی‌شود؛ فقط جمله فعال مشخص می‌شود.
  */
  function playSequence(items, opts) {
    opts = opts || {};
    stop();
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
