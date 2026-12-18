/* ==== assets/js/core/store.js ==== */
/* هسته ذخیره‌سازی، انتقال داده‌های قدیمی، مرور فاصله‌دار و پیشرفت */
(function () {
  'use strict';
  window.EA = window.EA || {};

  var KEY = 'english_unified_v1';
  var BACKUP_KEY = 'english_legacy_backup_v1';
  var LEGACY_KEYS = ['pl_prog', 'lv2p', 'lv2stars', 'lv3p', 'lv3s', 'emla_amoz_store', 'emla_exam_best', 'emla_amoz_progress'];
  var OLD_PHONICS_MAP = ['sh', 'ch', 'th', 'wh', 'ck', 'oo', 'ee', 'ea', 'ai', 'ou', 'igh', 'ph', 'er', 'oi', 'aw', 'ar'];

  function pad(n) { return n < 10 ? '0' + n : '' + n; }
  function dateStr(d) { d = d || new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function addDays(ds, n) {
    var p = ds.split('-');
    var d = new Date(+p[0], +p[1] - 1, +p[2]);
    d.setDate(d.getDate() + n);
    return dateStr(d);
  }
  function today() { return dateStr(); }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function countKeys(o) { return o ? Object.keys(o).length : 0; }
  function parseRaw(raw, fallback) {
    try { var v = JSON.parse(raw); return v == null ? fallback : v; } catch (e) { return fallback; }
  }
  function readLS(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function writeLS(k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } }

  function defaultState() {
    return {
      version: 1,
      createdAt: new Date().toISOString(),
      profile: { name: '', avatar: '🦉', sound: true, rate: 0.85, textSize: 19 },
      stars: 0,
      xp: 0,
      streak: { last: '', count: 0 },
      migration: { done: false, date: '', sources: [], counts: {}, errors: [], backupKey: BACKUP_KEY },
      today: { date: today(), done: {} },
      activity: [],
      reading: {
        letters: {}, blend: {}, cvc: {}, digraphs: {}, tricky: {}, phrases: {}, sentences: {}, paragraphs: {},
        extraWords: {}, storyDone: {}, quizzes: {}, legacyStories: {}, legacyPassages: {}, legacySentences: {}, legacyOther: {},
        quizSeen: {},
        fluency: { sessions: 0, bestWpm: 0, totalWords: 0, sentencesRead: 0 }
      },
      writing: {
        letters: {}, words: {},
        dictation: { attempts: 0, firstTry: 0, correct: 0, items: {} },
        sentences: {}, creative: {},
        seen: {}, seenSentences: {}
      },
      spelling: { words: {}, examBest: 0, legacyStars: {}, tests: 0 },
      vocab: { learned: {}, inText: {}, legacyCats: {} },
      games: { best: {}, plays: 0, counts: {} },
      achievements: {}
    };
  }

  function ensureObj(parent, key) {
    if (!parent[key] || typeof parent[key] !== 'object' || Array.isArray(parent[key])) parent[key] = {};
  }

  function normalize(s) {
    var d = defaultState();
    if (!s || typeof s !== 'object') s = {};
    s.version = 1;
    s.profile = Object.assign({}, d.profile, s.profile || {});
    ensureObj(s, 'reading'); ensureObj(s, 'writing'); ensureObj(s, 'spelling'); ensureObj(s, 'vocab'); ensureObj(s, 'games');
    ['letters', 'blend', 'cvc', 'digraphs', 'tricky', 'phrases', 'sentences', 'paragraphs', 'extraWords', 'storyDone', 'quizzes', 'legacyStories', 'legacyPassages', 'legacySentences', 'legacyOther', 'quizSeen'].forEach(function (k) { ensureObj(s.reading, k); });
    s.reading.fluency = Object.assign({}, d.reading.fluency, s.reading.fluency || {});
    ensureObj(s.writing, 'letters'); ensureObj(s.writing, 'words'); ensureObj(s.writing, 'sentences'); ensureObj(s.writing, 'creative'); ensureObj(s.writing, 'seen'); ensureObj(s.writing, 'seenSentences');
    s.writing.dictation = Object.assign({}, d.writing.dictation, s.writing.dictation || {});
    ensureObj(s.writing.dictation, 'items');
    s.spelling.words = s.spelling.words || {};
    ensureObj(s.spelling, 'legacyStars');
    ensureObj(s.vocab, 'learned'); ensureObj(s.vocab, 'inText'); ensureObj(s.vocab, 'legacyCats');
    ensureObj(s.games, 'best'); ensureObj(s.games, 'counts');
    ensureObj(s, 'achievements');
    ensureObj(s, 'today'); s.today.done = s.today.done || {};
    if (!Array.isArray(s.activity)) s.activity = [];
    s.streak = Object.assign({ last: '', count: 0 }, s.streak || {});
    s.migration = Object.assign({}, d.migration, s.migration || {});
    s.migration.counts = s.migration.counts || {};
    s.migration.sources = s.migration.sources || [];
    s.migration.errors = s.migration.errors || [];
    if (typeof s.stars !== 'number' || isNaN(s.stars)) s.stars = 0;
    if (typeof s.xp !== 'number' || isNaN(s.xp)) s.xp = 0;
    if (s.today.date !== today()) { s.today = { date: today(), done: {} }; }
    return s;
  }

  /* ---------- migration from legacy apps ---------- */
  function migrateLegacy() {
    var backup = { at: new Date().toISOString(), keys: {}, data: {} };
    var found = 0;
    LEGACY_KEYS.forEach(function (k) {
      var raw = readLS(k);
      if (raw !== null && raw !== '') {
        found++;
        backup.keys[k] = raw;
        backup.data[k] = parseRaw(raw, raw);
      }
    });
    if (!readLS(BACKUP_KEY) && found > 0) writeLS(BACKUP_KEY, JSON.stringify(backup));

    var report = { done: true, date: new Date().toISOString(), sources: [], counts: {}, errors: [], backupKey: found ? BACKUP_KEY : '' };
    if (!found) return report;
    report.sources = Object.keys(backup.keys);

    try {
      /* 1) Phonics Land: pl_prog */
      var pl = backup.data.pl_prog;
      var cPl = { sounds: 0, words: 0, tricky: 0, quizzes: 0 };
      if (pl && typeof pl === 'object') {
        Object.keys(pl).forEach(function (key) {
          if (key.indexOf('s_') === 0) { state.reading.letters[key.slice(2)] = true; cPl.sounds++; }
          else if (key.indexOf('w_') === 0) {
            var w = key.slice(2);
            if (EA_DATA.cvcWords && EA_DATA.cvcWords.some(function (x) { return x.w === w; })) state.reading.cvc[w] = true;
            else state.reading.extraWords[w] = true;
            cPl.words++;
          } else if (key.indexOf('t_') === 0) { state.reading.tricky[key.slice(2)] = true; cPl.tricky++; }
          else if (key.indexOf('q_') === 0 && pl[key] != null) { state.reading.quizzes['legacy-' + key.slice(2)] = pl[key]; cPl.quizzes++; }
        });
      }
      report.counts.phonicsLand = cPl;

      /* 2) Level 2: lv2p + lv2stars */
      var l2 = backup.data.lv2p;
      var cL2 = { letters: 0, vocab: 0, stories: 0, games: 0 };
      if (l2 && typeof l2 === 'object') {
        Object.keys(l2).forEach(function (key) {
          if (!l2[key]) return;
          if (key.indexOf('l_') === 0) { state.writing.letters[key.slice(2)] = true; cL2.letters++; }
          else if (key.indexOf('v_') === 0) {
            var rest = key.slice(2); var cut = rest.indexOf('_');
            var word = cut >= 0 ? rest.slice(cut + 1) : rest;
            if (word) { state.vocab.learned[word] = { cat: cut >= 0 ? rest.slice(0, cut) : '', migrated: true }; cL2.vocab++; }
          } else if (key.indexOf('st_') === 0) { state.reading.legacyStories['lv2-' + key.slice(3)] = true; cL2.stories++; }
          else if (key.indexOf('q') === 0 || key === 'mb') { state.games.best['legacy_' + key] = l2[key]; cL2.games++; }
        });
      }
      report.counts.level2 = cL2;

      /* 3) Level 3: lv3p */
      var l3 = backup.data.lv3p;
      var cL3 = { sounds: 0, reading: 0, legacyDone: 0 };
      if (l3 && typeof l3 === 'object') {
        Object.keys(l3).forEach(function (key) {
          if (!l3[key]) return;
          if (key.indexOf('ph_') === 0) {
            var id = OLD_PHONICS_MAP[+key.slice(3)];
            if (id) { state.reading.digraphs[id] = true; cL3.sounds++; } else { state.reading.legacyOther['lv3-' + key] = true; }
          } else if (key.indexOf('st_') === 0) { state.reading.legacyStories['lv3-' + key.slice(3)] = true; cL3.legacyDone++; }
          else if (key.indexOf('r_') === 0) { state.reading.legacyPassages['lv3-' + key.slice(2)] = true; cL3.legacyDone++; }
          else if (key.indexOf('v_') === 0) { state.vocab.legacyCats['lv3-' + key.slice(2)] = true; cL3.legacyDone++; }
          else if (key.indexOf('s_') === 0) { state.reading.legacySentences['lv3-' + key.slice(2)] = true; cL3.legacyDone++; }
          else { state.reading.legacyOther['lv3-' + key] = true; cL3.legacyDone++; }
        });
      }
      report.counts.level3 = cL3;

      /* 4) Emla Amoz: emla_amoz_store + emla_exam_best */
      var em = backup.data.emla_amoz_store;
      var cEm = { mastered: 0, review: 0, stars: 0 };
      if (em && typeof em === 'object') {
        Object.keys(em.mastered || {}).forEach(function (lv) {
          (em.mastered[lv] || []).forEach(function (word) {
            if (!word) return;
            var w = String(word).toLowerCase();
            state.writing.words[w] = Object.assign({ correct: 1, wrong: 0, done: true, migrated: true, last: today() }, state.writing.words[w] || {});
            var e = state.spelling.words[w] || newSpellEntry(w);
            e.correct = Math.max(e.correct, 2); e.streak = Math.max(e.streak, 3); e.reps = Math.max(e.reps, 3);
            e.interval = Math.max(e.interval, 14); e.mastered = true; e.due = addDays(today(), 7); e.migrated = true; e.last = today();
            state.spelling.words[w] = e; cEm.mastered++;
          });
        });
        Object.keys(em.review || {}).forEach(function (lv) {
          (em.review[lv] || []).forEach(function (word) {
            if (!word) return;
            var w = String(word).toLowerCase();
            var e = state.spelling.words[w] || newSpellEntry(w);
            e.wrong = Math.max(e.wrong, 1); e.lapses = Math.max(e.lapses, 1); e.streak = 0; e.mastered = false;
            e.interval = 0; e.due = today(); e.migrated = true; e.last = today();
            state.spelling.words[w] = e; cEm.review++;
          });
        });
        Object.keys(em.stars || {}).forEach(function (lv) {
          var n = Number(em.stars[lv]) || 0;
          state.spelling.legacyStars[lv] = n; cEm.stars += n;
        });
      }
      report.counts.spelling = cEm;

      var legacyStars = (Number(backup.data.lv2stars) || 0) + (Number(backup.data.lv3s) || 0) + cEm.stars;
      var examBest = Number(backup.data.emla_exam_best) || 0;
      if (examBest > (state.spelling.examBest || 0)) state.spelling.examBest = examBest;
      if (legacyStars > 0) {
        state.stars += legacyStars;
        state.xp += legacyStars * 2;
        report.counts.stars = legacyStars;
      }
      report.counts.oldExamBest = examBest;
      state.activity.push({
        ts: Date.now(), date: today(), type: 'migration', label: 'پیشرفت نسخه قبلی با موفقیت منتقل شد', stars: legacyStars, icon: '📦'
      });
    } catch (err) {
      report.errors.push(String(err && err.message ? err.message : err));
    }
    return report;
  }

  function newSpellEntry(w) {
    return { w: w, wrong: 0, correct: 0, reps: 0, lapses: 0, interval: 0, due: today(), last: null, streak: 0, mastered: false };
  }

  /* ---------- load / save ---------- */
  var state;
  function load() {
    var raw = readLS(KEY);
    if (raw) {
      state = normalize(parseRaw(raw, null));
      return state;
    }
    state = defaultState();
    state.migration = migrateLegacy();
    save();
    return state;
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); return true; } catch (e) { return false; }
  }

  /* ---------- basic progress ---------- */
  function touchStreak() {
    var t = today();
    if (state.streak.last === t) return;
    var y = addDays(t, -1);
    if (state.streak.last === y) state.streak.count = (state.streak.count || 0) + 1;
    else state.streak.count = 1;
    state.streak.last = t;
  }

  function complete(opts) {
    opts = opts || {};
    touchStreak();
    if (opts.task) state.today.done[opts.task] = true;
    var stars = Number(opts.stars) || 0;
    if (stars > 0) { state.stars += stars; state.xp += stars * 2; }
    if (opts.label) {
      state.activity.push({ ts: Date.now(), date: today(), type: opts.type || opts.task || 'practice', label: opts.label, stars: stars, icon: opts.icon || '⭐' });
      if (state.activity.length > 120) state.activity = state.activity.slice(-120);
    }
    var newly = checkAchievements();
    save();
    return newly;
  }

  function markReading(stageId, itemId) {
    var storeMap = stageId === 'stories' ? state.reading.storyDone : (state.reading[stageId] = state.reading[stageId] || {});
    if (stageId === 'stories') {
      if (storeMap[itemId]) return [];
      storeMap[itemId] = { date: today() };
    } else {
      if (storeMap[itemId]) return [];
      storeMap[itemId] = true;
    }
    return complete({ task: 'reading', type: 'reading', label: 'تمرین خواندن کامل شد: ' + itemId, stars: 2, icon: '📖' });
  }

  function recordQuiz(stageId, score, total) {
    if (!state.reading.quizzes[stageId] || score > state.reading.quizzes[stageId].score) {
      state.reading.quizzes[stageId] = { score: score, total: total, date: today() };
    }
    return complete({ task: 'reading', type: 'reading', label: 'تمرین سریع خواندن: ' + score + ' از ' + total, stars: score >= total * 0.7 ? 3 : 1, icon: '🎯' });
  }

  function markLetter(letter) {
    if (state.writing.letters[letter]) return [];
    state.writing.letters[letter] = true;
    return complete({ task: 'writing', type: 'writing', label: 'نوشتن حرف ' + letter + ' تمرین شد', stars: 2, icon: '✏️' });
  }

  function recordWordWrite(word, ok, firstTry) {
    var w = String(word).toLowerCase();
    var cur = state.writing.words[w] || { correct: 0, wrong: 0, done: false };
    if (ok) { cur.correct++; if (firstTry !== false) cur.done = true; } else { cur.wrong++; }
    cur.last = today();
    state.writing.words[w] = cur;
    save();
  }

  function recordDictation(itemKey, word, ok, attempts) {
    var d = state.writing.dictation;
    if (!d.items[itemKey]) d.items[itemKey] = { attempts: 0, firstTry: 0, solved: false, last: null };
    var rec = d.items[itemKey];
    if (ok) {
      d.attempts++; rec.attempts++;
      d.correct++;
      if (attempts <= 1) { d.firstTry++; rec.firstTry++; }
      rec.solved = true; rec.last = today();
    } else {
      rec.last = today();
    }
    save();
  }

  function recordSentenceLab(mode, id, firstTry) {
    var key = mode + ':' + id;
    if (state.writing.sentences[key]) return [];
    state.writing.sentences[key] = { done: true, firstTry: !!firstTry, date: today() };
    return complete({ task: 'writing', type: 'writing', label: 'تمرین جمله کامل شد', stars: firstTry ? 3 : 2, icon: '📝' });
  }

  function recordCreative(promptId, text, words, attempt) {
    var prev = state.writing.creative[promptId];
    state.writing.creative[promptId] = { text: text, words: words, date: today(), attempts: prev ? (prev.attempts || 1) + 1 : 1 };
    if (prev) { save(); return []; }
    return complete({ task: 'writing', type: 'writing', label: 'نوشتن خلاق: ' + words + ' کلمه نوشتی', stars: 5, icon: '🌟' });
  }

  /* ---------- spelling SRS ---------- */
  function recordSpelling(word, ok) {
    var w = String(word).toLowerCase();
    var e = state.spelling.words[w] ? Object.assign({}, state.spelling.words[w]) : newSpellEntry(w);
    if (ok) {
      e.correct++; e.streak++; e.reps++;
      e.mastered = e.streak >= 4;
      e.interval = e.mastered ? 21 : (e.streak === 1 ? 1 : e.streak === 2 ? 3 : 7);
      e.due = addDays(today(), e.interval);
    } else {
      e.wrong++; e.lapses++; e.reps = 0; e.streak = 0; e.mastered = false; e.interval = 0; e.due = today();
    }
    e.last = today();
    state.spelling.words[w] = e;
    save();
    return e;
  }

  function spellingList() {
    return Object.keys(state.spelling.words).map(function (k) { return state.spelling.words[k]; });
  }
  function dueWords() {
    var t = today();
    return spellingList().filter(function (e) { return !e.mastered && e.due <= t; }).sort(function (a, b) { return (b.wrong - a.wrong) || String(a.due).localeCompare(String(b.due)); });
  }
  function wrongWords() {
    return spellingList().filter(function (e) { return e.wrong > 0 && !e.mastered; }).sort(function (a, b) { return (b.wrong - a.wrong) || (b.lapses - a.lapses); });
  }
  function masteredWords() {
    return spellingList().filter(function (e) { return e.mastered; }).sort(function (a, b) { return String(a.w).localeCompare(String(b.w)); });
  }
  function forgottenWords() {
    return spellingList().filter(function (e) { return !e.mastered && (e.lapses >= 2 || (e.wrong >= 2 && e.streak === 0)); }).sort(function (a, b) { return b.lapses - a.lapses; });
  }

  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  function keyOf(item) { return typeof item === 'string' ? item : String(item); }
  /* مرتب کردن بر اساس دیده‌شدن: اول کلمه‌های تازه، بعد قدیمی‌ترین‌ها تا تکراری پیش نیاید */
  function freshSort(list, seen, keyFn, doShuffle) {
    var arr = doShuffle ? shuffle(list) : list.slice();
    return arr.map(function (x, i) { return { x: x, i: i, t: seen[keyFn(x)] || 0 }; })
      .sort(function (a, b) { return (a.t - b.t) || (a.i - b.i); })
      .map(function (o) { return o.x; });
  }
  function markSeen(seen, list, keyFn) {
    var now = Date.now();
    list.forEach(function (x, i) { seen[keyFn(x)] = now + i; });
    save();
  }
  /* انتخاب کلمه‌های تازه از یک لیست؛ برای نوشتن، املا و جمله‌سازی */
  function pickFresh(list, count, keyFn, bucket) {
    keyFn = keyFn || keyOf;
    bucket = bucket || 'seen';
    ensureObj(state.writing, bucket);
    var seen = state.writing[bucket];
    var picked = freshSort(list, seen, keyFn, true).slice(0, count || list.length);
    markSeen(seen, picked, keyFn);
    return picked;
  }
  /* انتخاب تازه برای آزمون‌های خواندن */
  function pickFreshReading(list, count, keyFn) {
    keyFn = keyFn || keyOf;
    ensureObj(state.reading, 'quizSeen');
    var seen = state.reading.quizSeen;
    var picked = freshSort(list, seen, keyFn, true).slice(0, count || list.length);
    markSeen(seen, picked, keyFn);
    return picked;
  }

  function practiceWords(source, count, extra) {
    count = count || 12;
    var words = [];
    if (source === 'due') words = dueWords().map(function (e) { return e.w; });
    else if (source === 'wrong') words = wrongWords().map(function (e) { return e.w; });
    else if (source === 'forgotten') words = forgottenWords().map(function (e) { return e.w; });
    else if (source === 'mastered') words = shuffle(masteredWords().map(function (e) { return e.w; }));
    else if (source === 'exam') {
      var weak = wrongWords().map(function (e) { return e.w; });
      words = shuffle(weak).slice(0, Math.min(7, Math.ceil(count * 0.7)));
      var rest = shuffle(EA_DATA.wordBank.map(function (x) { return x.w; })).filter(function (w) { return words.indexOf(w) < 0; });
      words = words.concat(rest);
    } else if (source === 'vocab') {
      words = (extra || []).slice();
      var all = shuffle(EA_DATA.wordBank.map(function (x) { return x.w; }));
      for (var i = 0; words.length < count && i < all.length; i++) if (words.indexOf(all[i]) < 0) words.push(all[i]);
    } else if (source === 'mistakes') {
      words = shuffle(wrongWords().map(function (e) { return e.w; }));
      var all2 = shuffle(EA_DATA.wordBank.map(function (x) { return x.w; }));
      for (var j = 0; words.length < count && j < all2.length; j++) if (words.indexOf(all2[j]) < 0) words.push(all2[j]);
    } else {
      var pool = extra && extra.length ? extra.slice() : EA_DATA.wordBank.map(function (x) { return x.w; });
      words = shuffle(pool);
    }
    /* remove duplicates and unknown words */
    var seen = {}; var out = [];
    words.forEach(function (w) {
      w = String(w).toLowerCase();
      if (seen[w]) return;
      if (!EA_DATA.wordIndex[w]) return;
      seen[w] = true; out.push(w);
    });
    if (out.length < count) {
      var allWords = shuffle(EA_DATA.wordBank.map(function (x) { return x.w; }));
      for (var k = 0; out.length < count && k < allWords.length; k++) if (!seen[allWords[k]]) { seen[allWords[k]] = true; out.push(allWords[k]); }
    }
    /* اولویت با کلمه‌هایی است که دیرتر تمرین شده‌اند؛ پس بین جلسه‌ها تکرار کم می‌شود */
    ensureObj(state.writing, 'seen');
    var order = freshSort(out, state.writing.seen, keyOf, false).slice(0, count);
    markSeen(state.writing.seen, order, keyOf);
    return order;
  }

  /* ---------- vocabulary ---------- */
  function markVocab(word, cat, silent) {
    var key = word;
    if (state.vocab.learned[key] && state.vocab.learned[key].cat) return [];
    if (state.vocab.learned[key] === true) return [];
    state.vocab.learned[key] = { cat: cat || '', date: today() };
    if (silent) { save(); return []; }
    return complete({ task: 'vocab', type: 'vocab', label: 'کلمه واژگان یاد گرفته شد: ' + word, stars: 1, icon: '🧠' });
  }
  function markInText(word, cat, silent) {
    if (state.vocab.inText[word]) { save(); return []; }
    state.vocab.inText[word] = { cat: cat || '', date: today() };
    if (silent) { save(); return []; }
    return complete({ task: 'vocab', type: 'vocab', label: 'کلمه را در جمله پیدا کردی: ' + word, stars: 1, icon: '🔎' });
  }

  /* ---------- stories & fluency ---------- */
  function completeParagraph(id, score, total) {
    if (state.reading.paragraphs[id]) return [];
    state.reading.paragraphs[id] = true;
    return complete({ task: 'reading', type: 'reading', label: 'پاراگراف کامل خوانده شد', stars: 3, icon: '📄' });
  }
  function completeStory(id, score, total) {
    var prev = state.reading.storyDone[id];
    if (prev) return [];
    state.reading.storyDone[id] = { date: today(), score: score, total: total };
    var s = EA_DATA.stories.find(function (x) { return x.id === id; });
    return complete({ task: 'story', type: 'story', label: 'داستان کامل شد: ' + (s ? s.title : id), stars: 5, icon: '📚' });
  }
  function recordFluency(words, seconds, meta) {
    meta = meta || {};
    var f = state.reading.fluency;
    f.sessions++; f.totalWords += words;
    var wpm = 0;
    if (seconds > 0) wpm = Math.round(words / (seconds / 60));
    if (wpm > 0 && wpm < 300) { if (meta.isBest !== false) f.bestWpm = Math.max(f.bestWpm || 0, wpm); f.lastWpm = wpm; }
    f.sentencesRead = (f.sentencesRead || 0) + (meta.sentencesRead || 0);
    save();
    return wpm;
  }

  /* ---------- games ---------- */
  function recordGame(id, score, total, lowerIsBetter) {
    state.games.plays++;
    state.games.counts[id] = (state.games.counts[id] || 0) + 1;
    var pct = total ? Math.round(score / total * 100) : 0;
    var cur = state.games.best[id] || { score: 0, total: total, pct: 0 };
    if (lowerIsBetter) {
      if (!cur.score || score < cur.score) cur = { score: score, total: total, pct: pct, moves: score };
    } else if (score > cur.score || pct > cur.pct) {
      cur = { score: score, total: total, pct: pct };
    }
    state.games.best[id] = cur;
    return complete({ task: 'game', type: 'game', label: 'بازی کامل شد: ' + id + ' — ' + score + ' از ' + total, stars: pct >= 70 ? 3 : pct >= 40 ? 2 : 1, icon: '🎮' });
  }

  /* ---------- reading helpers ---------- */
  function stageIds(stageId) {
    var D = EA_DATA;
    if (stageId === 'letters') return D.letters.map(function (x) { return x.id; });
    if (stageId === 'blend') return D.blendWords.map(function (x) { return x.w; });
    if (stageId === 'cvc') return D.cvcWords.map(function (x) { return x.w; });
    if (stageId === 'digraphs') return D.digraphs.map(function (x) { return x.id; });
    if (stageId === 'tricky') return D.trickyWords.map(function (x) { return x.w; });
    if (stageId === 'phrases') return D.phrases.map(function (x) { return x.id; });
    if (stageId === 'chants') return D.chants.map(function (x) { return x.id; });
    if (stageId === 'sentences') return D.sentences.map(function (x) { return x.id; });
    if (stageId === 'paragraphs') return D.passages.map(function (x) { return x.id; });
    if (stageId === 'stories') return D.stories.map(function (x) { return x.id; });
    return [];
  }
  function isReadingDone(stageId, itemId) {
    if (stageId === 'stories') return !!state.reading.storyDone[itemId];
    return !!(state.reading[stageId] && state.reading[stageId][itemId]);
  }
  function stageStats(stageId) {
    var ids = stageIds(stageId);
    var done = ids.filter(function (id) { return isReadingDone(stageId, id); }).length;
    var total = ids.length;
    var pct = total ? Math.round(done / total * 100) : 0;
    /* همه مرحله‌ها همیشه باز هستند؛ کودک از هر کجا که بخواهد تمرین می‌کند. */
    return { done: done, total: total, pct: pct, unlocked: true };
  }
  function nextReading() {
    for (var i = 0; i < EA_DATA.readingStages.length; i++) {
      var st = EA_DATA.readingStages[i];
      var ids = stageIds(st.id);
      var nextId = ids.find(function (id) { return !isReadingDone(st.id, id); });
      if (nextId) return { stage: st, itemId: nextId, stats: stageStats(st.id), allDone: false };
    }
    var last = EA_DATA.readingStages[EA_DATA.readingStages.length - 1];
    return { stage: last, itemId: null, stats: stageStats(last.id), allDone: true };
  }

  /* ---------- achievements ---------- */
  var ACHIEVEMENTS = [
    { id: 'first_steps', title: 'اولین قدم', desc: 'اولین تمرین را کامل کن', icon: '👣', test: function (s) { return s.activity.some(function (a) { return a.type !== 'migration'; }); } },
    { id: 'letter_explorer', title: 'کاوشگر صداها', desc: 'هر ۲۶ صدای حروف را کامل کن', icon: '🔤', test: function (s) { return countKeys(s.reading.letters) >= 26; } },
    { id: 'word_builder', title: 'کلمه‌ساز', desc: '۱۰ کلمه کوتاه را کامل بخوان', icon: '🧩', test: function (s) { return countKeys(s.reading.blend) + countKeys(s.reading.cvc) >= 25; } },
    { id: 'pattern_hunter', title: 'شکارچی الگو', desc: '۵ الگوی صوتی را یاد بگیر', icon: '🔗', test: function (s) { return countKeys(s.reading.digraphs) >= 5; } },
    { id: 'tricky_master', title: 'شناس کلمات', desc: '۲۰ کلمه پرکاربرد را کامل کن', icon: '⭐', test: function (s) { return countKeys(s.reading.tricky) >= 20; } },
    { id: 'spelling_star', title: 'ستاره املا', desc: '۱۰ کلمه را در دفترچه املا مسلط شو', icon: '✍️', test: function (s) { return spellingList().filter(function (e) { return e.mastered; }).length >= 10; } },
    { id: 'dictation_hero', title: 'قهرمان دیکته', desc: '۵ دیکته را از تلاش اول درست بنویس', icon: '🎧', test: function (s) { return s.writing.dictation.firstTry >= 5; } },
    { id: 'story_explorer', title: 'داستان‌خوان', desc: 'اولین داستان را کامل بخوان', icon: '📚', test: function (s) { return countKeys(s.reading.storyDone) >= 1; } },
    { id: 'bookworm', title: 'کتاب‌خوان', desc: '۵ داستان کامل بخوان', icon: '📖', test: function (s) { return countKeys(s.reading.storyDone) >= 5; } },
    { id: 'story_master', title: 'استاد داستان', desc: '۱۵ داستان کامل بخوان', icon: '🏆', test: function (s) { return countKeys(s.reading.storyDone) >= 15; } },
    { id: 'fluent_reader', title: 'خواننده روان', desc: '۵ جلسه روان‌خوانی را کامل کن', icon: '💨', test: function (s) { return s.reading.fluency.sessions >= 5; } },
    { id: 'vocab_explorer', title: 'گنجینه لغت', desc: '۳۰ کلمه واژگان را یاد بگیر', icon: '🧠', test: function (s) { return countKeys(s.vocab.learned) >= 30; } },
    { id: 'little_writer', title: 'نویسنده کوچک', desc: 'اولین متن خلاقانه‌ات را ثبت کن', icon: '🌟', test: function (s) { return countKeys(s.writing.creative) >= 1; } },
    { id: 'game_champion', title: 'قهرمان بازی‌ها', desc: '۵ بازی مختلف انجام بده', icon: '🎮', test: function (s) { return countKeys(s.games.counts) >= 5; } },
    { id: 'week_streak', title: 'هفت روز پیاپی', desc: '۷ روز پشت سر هم تمرین کن', icon: '🔥', test: function (s) { return (s.streak.count || 0) >= 7; } },
    { id: 'star_collector', title: 'ستاره‌چین', desc: '۱۰۰ ستاره جمع کن', icon: '✨', test: function (s) { return s.stars >= 100; } }
  ];

  function checkAchievements() {
    var newly = [];
    ACHIEVEMENTS.forEach(function (a) {
      if (!state.achievements[a.id]) {
        var ok = false;
        try { ok = !!a.test(state); } catch (e) { ok = false; }
        if (ok) { state.achievements[a.id] = { date: today(), title: a.title, icon: a.icon }; newly.push(a); }
      }
    });
    return newly;
  }

  /* ---------- word steps: 3 / 4 / 5 letters ---------- */
  function wordSteps() { return EA_DATA.wordSteps || []; }
  function stepDone(step) {
    return step.words.filter(function (w) { return state.writing.words[w] && state.writing.words[w].done; }).length;
  }
  function currentWordStep() {
    var steps = wordSteps();
    for (var i = 0; i < steps.length; i++) {
      if (stepDone(steps[i]) < Math.min(steps[i].target, steps[i].words.length)) return steps[i];
    }
    return steps[steps.length - 1];
  }

  /* ---------- recommendations / daily plan ---------- */
  function recommendedWriting() {
    /* اولویت: نوشتن کلمه‌ها به ترتیب ۳، ۴ و ۵ حرفی؛ بعد دیکته، جمله، حروف و نوشتن خلاق. */
    var steps = wordSteps();
    for (var i = 0; i < steps.length; i++) {
      var s = steps[i];
      if (stepDone(s) < Math.min(s.target, s.words.length)) {
        return { route: '/writing/words/play?mode=picture&src=step&len=' + s.len, icon: '✍️', title: s.title, desc: 'کلمه‌های کوتاه را با راهنمای حرف‌به‌حرف و دکمه‌های حروف بنویس.', task: 'writing' };
      }
    }
    var d = state.writing.dictation;
    if (d.firstTry < 5) return { route: '/writing/dictation?src=daily', icon: '🎧', title: 'دیکته شنیداری', desc: 'بشنو و کلمه را بنویس؛ اگر اشتباه شد راهنمایی می‌گیری.', task: 'spelling' };
    var sentDone = countKeys(state.writing.sentences);
    if (sentDone < 6) return { route: '/writing/sentences', icon: '📝', title: 'کارگاه جمله', desc: 'جمله‌های درست بساز.', task: 'writing' };
    var lettersDone = countKeys(state.writing.letters);
    var nextLetter = EA_DATA.letterGuides.find(function (l) { return !state.writing.letters[l.id]; });
    if (lettersDone < 26) {
      return { route: nextLetter ? '/writing/letters/' + nextLetter.id : '/writing/letters', icon: '✏️', title: nextLetter ? 'نوشتن حرف ' + nextLetter.upper + nextLetter.lower : 'نوشتن حروف', desc: 'شکل حرف را دنبال کن و بنویس.', task: 'writing' };
    }
    return { route: '/writing/creative', icon: '🌟', title: 'نوشتن خلاق', desc: 'چند جمله از خودت بنویس.', task: 'writing' };
  }

  function recommendedStory() {
    var all = EA_DATA.stories;
    /* اول داستان‌های آسان، بعد متوسط، بعد پیشرفته — با حفظ ترتیب کتاب. */
    var list = all.map(function (s, i) { return { s: s, i: i }; }).sort(function (a, b) { return (a.s.level - b.s.level) || (a.i - b.i); }).map(function (x) { return x.s; });
    var easy = list.filter(function (s) { return s.level === 1; });
    var easyDone = easy.filter(function (s) { return state.reading.storyDone[s.id]; }).length;
    var next = list.find(function (s) { return !state.reading.storyDone[s.id]; });
    if (!next) next = list[list.length - 1];
    var lvl = easyDone >= 4 ? 'می‌توانی سطح متوسط را هم امتحان کنی.' : 'با داستان‌های کوتاه شروع کن.';
    return { story: next, hint: lvl };
  }

  function getPlan() {
    var w = recommendedWriting();
    var due = dueWords();
    var dueCount = due.length;
    var spelling = dueCount > 0
      ? { key: 'spelling', icon: '🔁', title: 'مرور املا: ' + dueCount + ' کلمه', desc: 'کلمه‌هایی که باید امروز مرور شوند.', route: '/writing/dictation?src=due', cta: 'شروع مرور', task: 'spelling' }
      : { key: 'spelling', icon: '🎧', title: 'املا و دیکته', desc: 'یک کلمه تازه را بشنو و بنویس.', route: '/writing/dictation?src=daily', cta: 'شروع دیکته', task: 'spelling' };
    var r = nextReading();
    var reading = {
      key: 'reading', icon: r.stage.icon, title: r.allDone ? 'خواندن را دوباره مرور کن' : 'خواندن: ' + r.stage.title,
      desc: r.allDone ? 'همه مراحل را کامل کرده‌ای! یک مرحله را دوباره بخوان.' : r.stage.desc,
      route: '/reading/' + r.stage.id, cta: 'ادامه خواندن', task: 'reading'
    };
    var st = recommendedStory();
    var story = {
      key: 'story', icon: st.story.emoji, title: 'داستان: ' + st.story.titleFa,
      desc: st.story.title + ' · ' + (st.story.level === 1 ? 'آسان' : st.story.level === 2 ? 'متوسط' : 'پیشرفته') + ' · ' + st.hint,
      route: '/stories/' + st.story.id, cta: 'خواندن داستان', task: 'story'
    };
    return [w, spelling, reading, story];
  }

  function getRecommendations() {
    var out = [];
    var due = dueWords();
    if (due.length) out.push({ icon: '🔁', title: 'مرور روزانه املا', text: due.length + ' کلمه آماده مرور است؛ اول آن‌ها را تمرین کن.', route: '/writing/dictation?src=due', cta: 'مرور کلمات' });
    var wrong = wrongWords();
    if (wrong.length) out.push({ icon: '📕', title: 'دفترچه کلمات اشتباه', text: 'کلمه‌های ' + wrong.slice(0, 4).map(function (e) { return e.w; }).join('، ') + (wrong.length > 4 ? ' و…' : '') + ' را بیشتر تمرین کن.', route: '/spelling', cta: 'دیدن دفترچه' });
    var r = nextReading();
    if (!r.allDone) out.push({ icon: r.stage.icon, title: 'قدم بعدی خواندن', text: r.stage.title + ' — ' + r.stage.sub, route: '/reading/' + r.stage.id, cta: 'ادامه خواندن' });
    var w = recommendedWriting();
    out.push({ icon: w.icon, title: 'قدم بعدی نوشتن', text: w.title + ' — ' + w.desc, route: w.route, cta: 'شروع تمرین' });
    return out.slice(0, 4);
  }

  function weakestSkills() {
    var items = [];
    var stages = EA_DATA.readingStages.filter(function (st) { return st.id !== 'stories'; });
    stages.forEach(function (st) {
      var s = stageStats(st.id);
      if (s.done > 0 && s.pct < 70) items.push({ label: 'خواندن: ' + st.title, pct: s.pct, note: s.done + ' از ' + s.total + ' تمرین' });
    });
    var d = state.writing.dictation;
    if (d.attempts > 0) {
      var acc = Math.round((d.firstTry / d.attempts) * 100);
      if (acc < 75) items.push({ label: 'دیکته (درست از تلاش اول)', pct: acc, note: d.firstTry + ' از ' + d.attempts });
    }
    var sw = spellingList();
    if (sw.length) {
      var master = sw.filter(function (e) { return e.mastered; }).length;
      var pct = Math.round(master / sw.length * 100);
      if (pct < 60) items.push({ label: 'تسلط بر کلمات املا', pct: pct, note: master + ' از ' + sw.length + ' کلمه' });
    }
    items.sort(function (a, b) { return a.pct - b.pct; });
    return items.slice(0, 3);
  }

  function parentSummary() {
    var st = {};
    EA_DATA.readingStages.forEach(function (s) { st[s.id] = stageStats(s.id); });
    var spelling = spellingList();
    var d = state.writing.dictation;
    var storiesDone = countKeys(state.reading.storyDone);
    var byLevel = [1, 2, 3].map(function (lv) {
      var list = EA_DATA.stories.filter(function (s) { return s.level === lv; });
      return { level: lv, done: list.filter(function (s) { return state.reading.storyDone[s.id]; }).length, total: list.length };
    });
    var skills = weakestSkills();
    var totalWrong = spelling.reduce(function (a, e) { return a + (e.wrong || 0); }, 0);
    var totalCorrect = spelling.reduce(function (a, e) { return a + (e.correct || 0); }, 0);
    return {
      name: state.profile.name || 'کودک',
      stars: state.stars, streak: state.streak.count || 0,
      reading: { stages: st, quizzes: state.reading.quizzes, fluency: state.reading.fluency, storyDone: storiesDone, storiesByLevel: byLevel, legacyStories: countKeys(state.reading.legacyStories) },
      writing: { letters: countKeys(state.writing.letters), words: Object.keys(state.writing.words).filter(function (k) { return state.writing.words[k] && state.writing.words[k].done; }).length, dictation: d, sentences: countKeys(state.writing.sentences), creative: countKeys(state.writing.creative), dictationAccuracy: d.attempts ? Math.round((d.firstTry / d.attempts) * 100) : 0 },
      spelling: {
        total: spelling.length, mastered: spelling.filter(function (e) { return e.mastered; }).length,
        due: dueWords().length, wrong: wrongWords().length, forgotten: forgottenWords().length,
        correctAttempts: totalCorrect, wrongAttempts: totalWrong,
        wrongTop: wrongWords().slice(0, 8).map(function (e) { return { w: e.w, wrong: e.wrong, correct: e.correct, mastered: e.mastered }; }),
        accuracy: (totalWrong + totalCorrect) ? Math.round(totalCorrect / (totalWrong + totalCorrect) * 100) : 0,
        examBest: state.spelling.examBest || 0
      },
      vocab: { learned: countKeys(state.vocab.learned), inText: countKeys(state.vocab.inText), total: EA_DATA.wordBank.length },
      games: { plays: state.games.plays, kinds: countKeys(state.games.counts) },
      weakest: skills,
      migration: state.migration
    };
  }

  function resetAll() {
    try {
      var raw = readLS(KEY);
      if (raw) localStorage.setItem('english_unified_backup_reset_' + Date.now(), raw);
    } catch (e) { /* ignore */ }
    var fresh = defaultState();
    fresh.migration = { done: true, date: new Date().toISOString(), sources: ['reset'], counts: {}, errors: [], backupKey: BACKUP_KEY };
    fresh.profile = clone(state.profile);
    state = normalize(fresh);
    save();
    return state;
  }

  window.EA.store = {
    KEY: KEY, BACKUP_KEY: BACKUP_KEY, ACHIEVEMENTS: ACHIEVEMENTS,
    load: load, save: save, getState: function () { return state; },
    today: today, addDays: addDays, clone: clone,
    complete: complete, markReading: markReading, recordQuiz: recordQuiz,
    markLetter: markLetter, recordWordWrite: recordWordWrite, recordDictation: recordDictation,
    recordSentenceLab: recordSentenceLab, recordCreative: recordCreative,
    recordSpelling: recordSpelling, dueWords: dueWords, wrongWords: wrongWords, masteredWords: masteredWords,
    forgottenWords: forgottenWords, practiceWords: practiceWords, spellingList: spellingList,
    pickFresh: pickFresh, pickFreshReading: pickFreshReading,
    markVocab: markVocab, markInText: markInText,
    completeParagraph: completeParagraph, completeStory: completeStory, recordFluency: recordFluency,
    recordGame: recordGame,
    stageIds: stageIds, isReadingDone: isReadingDone, stageStats: stageStats, nextReading: nextReading,
    checkAchievements: checkAchievements, getPlan: getPlan, getRecommendations: getRecommendations,
    recommendedWriting: recommendedWriting, recommendedStory: recommendedStory,
    wordSteps: wordSteps, stepDone: stepDone, currentWordStep: currentWordStep,
    parentSummary: parentSummary, resetAll: resetAll,
    countKeys: countKeys
  };

  state = load();
})();


/* ==== assets/js/core/audio.js ==== */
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

