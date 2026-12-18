/* پیشرفت کودک، نشان‌ها، فعالیت‌ها و گزارش والدین */
(function () {
  'use strict';
  window.EA = window.EA || {};
  EA.views = EA.views || {};
  EA.actions = EA.actions || {};
  EA.state = EA.state || {};

  var AVATARS = ['🦉', '🤖', '🦊', '🐱', '🐰', '🦄', '🐼', '🦁', '🐬', '🚀'];
  var STAGE_NAMES = { letters: 'حروف و صداها', blend: 'ترکیب صداها', cvc: 'کلمه‌های کوتاه', digraphs: 'الگوهای صوتی', tricky: 'کلمه‌های پرکاربرد', phrases: 'عبارت‌ها', sentences: 'جمله‌ها', paragraphs: 'پاراگراف‌ها', stories: 'داستان‌ها' };
  var COUNT_NAMES = { phonicsLand: 'فونیکس‌لند', level2: 'سطح ۲ قدیم', level3: 'سطح ۳ قدیم', spelling: 'املای قدیم', stars: 'ستاره‌های قدیم', oldExamBest: 'بهترین آزمون قدیم' };
  var ACTIVITY_ICONS = { writing: '✏️', spelling: '📕', reading: '📖', story: '📚', vocab: '🧠', game: '🎮', migration: '📦' };

  function bar(label, pct, color, note) {
    pct = Math.max(0, Math.min(100, Math.round(pct || 0)));
    return '<div class="mini-progress"><div class="mini-progress-label"><span>' + label + (note ? ' <small>' + note + '</small>' : '') + '</span><b>' + pct + '٪</b></div><div class="bar"><i style="width:' + pct + '%;background:' + color + '"></i></div></div>';
  }
  function fmtDate(ts) {
    try { var d = new Date(ts); return d.toLocaleDateString('fa-IR', { month: 'short', day: 'numeric' }); } catch (e) { return ''; }
  }
  function faNum(n) { return String(n); }
  function writtenWordsCount() {
    var st = EA.store.getState();
    return Object.keys(st.writing.words).filter(function (k) { return st.writing.words[k] && st.writing.words[k].done; }).length;
  }
  function writingPct() {
    var st = EA.store.getState();
    var p1 = Math.min(1, EA.store.countKeys(st.writing.letters) / 26);
    var p2 = Math.min(1, writtenWordsCount() / 10);
    var p3 = Math.min(1, st.writing.dictation.firstTry / 5);
    var p4 = Math.min(1, EA.store.countKeys(st.writing.sentences) / 6);
    var p5 = Math.min(1, EA.store.countKeys(st.writing.creative) / 1);
    return (p1 + p2 + p3 + p4 + p5) / 5 * 100;
  }
  function readingPct() {
    var d = 0, t = 0;
    EA.DATA.readingStages.forEach(function (s) { if (s.id === 'stories') return; var ss = EA.store.stageStats(s.id); d += ss.done; t += ss.total; });
    return t ? d / t * 100 : 0;
  }

  function renderChild() {
    var st = EA.store.getState();
    var p = EA.store.parentSummary();
    var reading = readingPct();
    var writing = writingPct();
    var vocabPct = p.vocab.total ? p.vocab.learned / p.vocab.total * 100 : 0;
    var spellPct = p.spelling.accuracy;
    var storiesPct = p.reading.storiesByLevel.reduce(function (a, x) { return a + x.done; }, 0) / (EA.DATA.stories.length || 1) * 100;
    var gamesPct = p.games.kinds / 10 * 100;
    var unlocked = Object.keys(st.achievements).length;
    var h = '';

    h += '<div class="profile-card card"><div class="profile-avatar" aria-hidden="true">' + EA.ui.esc(st.profile.avatar || '🦉') + '</div><div class="profile-main"><span class="section-kicker">📊 پیشرفت من</span><h2>' + (st.profile.name ? EA.ui.esc(st.profile.name) : 'قهرمان انگلیسی') + ' <span class="wave">🌟</span></h2><p class="fa">این‌جا می‌بینی چقدر جلو رفته‌ای. قرار نیست با کسی مسابقه بدهی؛ فقط با خودت بهتر شو!</p><div class="profile-edit"><input class="input profile-name-input" type="text" maxlength="24" placeholder="اسمت را بنویس…" value="' + EA.ui.attr(st.profile.name || '') + '" data-profile-name><button type="button" class="btn btn-small btn-primary" data-act="profile-name-save">ذخیره اسم</button><button type="button" class="btn btn-small btn-ghost" data-act="profile-avatar-next">🎨 عوض کردن شکلک</button></div></div><button type="button" class="btn btn-accent" data-act="nav" data-route="/progress/parent">👨‍👩‍👧 گزارش والدین</button></div>';

    h += '<div class="stat-grid five">';
    h += '<div class="stat-card card"><span class="stat-icon" style="background:#FFF4DE">⭐</span><b>' + st.stars + '</b><small>ستاره</small></div>';
    h += '<div class="stat-card card"><span class="stat-icon" style="background:#FDECE4">🔥</span><b>' + (st.streak.count || 0) + '</b><small>روز پیاپی تمرین</small></div>';
    h += '<div class="stat-card card"><span class="stat-icon" style="background:#EFECFE">🏅</span><b>' + unlocked + '/' + EA.store.ACHIEVEMENTS.length + '</b><small>نشان</small></div>';
    h += '<div class="stat-card card"><span class="stat-icon" style="background:#E4F5F1">🎧</span><b>' + p.writing.dictationAccuracy + '٪</b><small>دقت دیکته (تلاش اول)</small></div>';
    h += '<div class="stat-card card"><span class="stat-icon" style="background:#E8F2FD">✏️</span><b>' + (p.writing.letters + p.writing.words + p.writing.sentences + p.writing.creative) + '</b><small>تمرین نوشتن ثبت‌شده</small></div>';
    h += '</div>';

    /* skills */
    h += '<div class="progress-grid">';
    h += '<section class="skill-card card"><div class="section-heading"><div><span class="section-kicker">✏️ نوشتن</span><h3>قوی‌ترین اولویت ما</h3></div><b class="skill-pct">' + Math.round(writing) + '٪</b></div>';
    h += bar('حروف تمرین‌شده', p.writing.letters / 26 * 100, '#F08A3C', p.writing.letters + ' از ۲۶');
    h += bar('کلمه‌های نوشته‌شده', Math.min(100, p.writing.words / 10 * 100), '#3E8EDE', p.writing.words + ' کلمه');
    h += bar('دیکته از تلاش اول', Math.min(100, p.writing.dictation.firstTry / 5 * 100), '#2A9D8F', p.writing.dictation.firstTry + ' از ۵ هدف');
    h += bar('تمرین‌های جمله', Math.min(100, p.writing.sentences / 6 * 100), '#7C6BE8', p.writing.sentences + ' تمرین');
    h += bar('نوشتن خلاق', Math.min(100, p.writing.creative * 100), '#E86A8A', p.writing.creative + ' متن');
    h += '<div class="skill-links"><button type="button" class="btn btn-small btn-soft" data-act="nav" data-route="/writing">رفتن به نوشتن ←</button><button type="button" class="btn btn-small btn-ghost" data-act="nav" data-route="/writing/dictation?src=daily">دیکته روزانه</button></div></section>';

    h += '<section class="skill-card card"><div class="section-heading"><div><span class="section-kicker">📖 خواندن و درک مطلب</span><h3>روان‌خوانی مرحله‌به‌مرحله</h3></div><b class="skill-pct">' + Math.round(reading) + '٪</b></div>';
    h += bar('تمرین‌های خواندن', reading, '#3E8EDE');
    h += bar('داستان‌های خوانده‌شده', storiesPct, '#B5653C', p.reading.storyDone + ' از ' + EA.DATA.stories.length);
    h += bar('روان‌خوانی با صدا', Math.min(100, p.reading.fluency.sessions / 5 * 100), '#2A9D8F', p.reading.fluency.sessions + ' جلسه' + (p.reading.fluency.bestWpm ? ' · بهترین سرعت ' + p.reading.fluency.bestWpm + ' کلمه در دقیقه' : ''));
    h += '<div class="skill-links"><button type="button" class="btn btn-small btn-soft" data-act="nav" data-route="/reading">رفتن به خواندن ←</button><button type="button" class="btn btn-small btn-ghost" data-act="nav" data-route="/stories">داستان‌ها</button></div></section>';

    h += '<section class="skill-card card"><div class="section-heading"><div><span class="section-kicker">📕 املا</span><h3>حافظه کلمه‌ها</h3></div><b class="skill-pct">' + spellPct + '٪</b></div>';
    h += bar('دقت نوشتن کلمه‌ها', spellPct, '#2A9D8F', (p.spelling.correctAttempts || 0) + ' درست / ' + (p.spelling.wrongAttempts || 0) + ' اشتباه');
    h += bar('کلمه‌های یادگرفته‌شده', p.spelling.total ? p.spelling.mastered / p.spelling.total * 100 : 0, '#7C6BE8', p.spelling.mastered + ' از ' + p.spelling.total + ' کلمه');
    h += bar('بهترین آزمون دوره‌ای', p.spelling.examBest, '#E08A2E', p.spelling.examBest + '٪');
    h += '<p class="fa small-note">📅 ' + p.spelling.due + ' کلمه برای مرور امروز · 📕 ' + p.spelling.wrong + ' کلمه در دفترچه اشتباه</p><div class="skill-links"><button type="button" class="btn btn-small btn-soft" data-act="nav" data-route="/spelling">رفتن به املا ←</button><button type="button" class="btn btn-small btn-ghost" data-act="nav" data-route="/spelling/confused">کلمه‌های شبیه هم</button></div></section>';

    h += '<section class="skill-card card"><div class="section-heading"><div><span class="section-kicker">🧠 واژگان و بازی</span><h3>گنجینه کلمه‌ها</h3></div><b class="skill-pct">' + Math.round(vocabPct) + '٪</b></div>';
    h += bar('کلمه‌های یادگرفته‌شده', vocabPct, '#7C6BE8', p.vocab.learned + ' از ' + p.vocab.total);
    h += bar('کلمه پیدا شده در جمله', p.vocab.total ? p.vocab.inText / p.vocab.total * 100 : 0, '#E86A8A', p.vocab.inText + ' کلمه');
    h += bar('تنوع بازی‌ها', gamesPct, '#D95F8A', p.games.kinds + ' از ۱۱ بازی · ' + p.games.plays + ' بار بازی');
    h += '<div class="skill-links"><button type="button" class="btn btn-small btn-soft" data-act="nav" data-route="/vocab">رفتن به واژگان ←</button><button type="button" class="btn btn-small btn-ghost" data-act="nav" data-route="/games">بازی‌ها</button></div></section>';
    h += '</div>';

    /* recommendations */
    var recs = EA.store.getRecommendations();
    h += '<section class="section-block"><div class="section-heading"><div><span class="section-kicker">🎯 پیشنهاد هوشمند برای تو</span><h3>قدم بعدی را از این‌جا بردار</h3></div></div><div class="rec-grid">';
    recs.forEach(function (r) {
      h += '<div class="rec-card card"><span class="rec-icon">' + r.icon + '</span><div><b>' + EA.ui.esc(r.title) + '</b><p class="fa">' + EA.ui.esc(r.text) + '</p><button type="button" class="btn btn-small btn-primary" data-act="nav" data-route="' + EA.ui.attr(r.route) + '">' + EA.ui.esc(r.cta) + ' ←</button></div></div>';
    });
    h += '</div></section>';

    /* achievements */
    h += '<section class="section-block"><div class="section-heading"><div><span class="section-kicker">🏅 نشان‌ها</span><h3>نشان‌هایی که به دست آورده‌ای</h3></div><span class="level-count">' + unlocked + ' از ' + EA.store.ACHIEVEMENTS.length + '</span></div><div class="ach-grid">';
    EA.store.ACHIEVEMENTS.forEach(function (a) {
      var got = !!st.achievements[a.id];
      h += '<div class="ach-card card' + (got ? ' unlocked' : '') + '"><span class="ach-icon">' + a.icon + '</span><div><b>' + a.title + '</b><small>' + a.desc + '</small>' + (got ? '<i class="ach-date">✓ ' + (st.achievements[a.id].date || '') + '</i>' : '<i class="ach-lock">هنوز به دست نیامده</i>') + '</div></div>';
    });
    h += '</div></section>';

    /* activity */
    var acts = (st.activity || []).slice(-12).reverse();
    h += '<section class="section-block"><div class="section-heading"><div><span class="section-kicker">🕒 فعالیت‌های اخیر</span><h3>کارنامه امروز و روزهای قبل</h3></div></div>';
    if (!acts.length) h += '<div class="empty-state card">هنوز فعالیتی ثبت نشده. اولین تمرین را شروع کن!</div>';
    else {
      h += '<div class="activity-list card">' + acts.map(function (a) {
        return '<div class="activity-row"><span class="act-icon">' + (a.icon || ACTIVITY_ICONS[a.type] || '⭐') + '</span><div class="act-copy"><b>' + EA.ui.esc(a.label) + '</b><small>' + (a.date || '') + (a.stars ? ' · ⭐ ' + a.stars : '') + '</small></div><span class="act-type">' + (a.type === 'migration' ? '📦 انتقال' : a.date === EA.store.today() ? 'امروز' : fmtDate(a.ts)) + '</span></div>';
      }).join('') + '</div>';
    }
    h += '</section>';
    return h;
  }

  EA.actions['profile-name-save'] = function () {
    var el = document.querySelector('[data-profile-name]');
    var v = el ? el.value.trim().slice(0, 24) : '';
    EA.store.getState().profile.name = v; EA.store.save();
    EA.ui.toast(v ? 'سلام ' + EA.ui.esc(v) + '! اسمت ذخیره شد. 🌟' : 'اسم ذخیره شد. 🌟', 'ok', 2000);
    EA.render();
  };
  EA.actions['profile-avatar-next'] = function () {
    var st = EA.store.getState();
    var idx = AVATARS.indexOf(st.profile.avatar);
    st.profile.avatar = AVATARS[(idx + 1) % AVATARS.length];
    EA.store.save(); EA.render();
  };

  /* ---------- parent report ---------- */
  function renderParent() {
    var p = EA.store.parentSummary();
    var st = EA.store.getState();
    var h = '<div class="crumb-row"><button type="button" class="btn btn-ghost btn-small" data-act="nav" data-route="/progress">← پیشرفت کودک</button></div>';
    h += '<div class="page-hero card parent-hero" style="--hero-color:#2B4C7E;--hero-soft:#EAF0F8"><div><span class="section-kicker">👨‍👩‍👧 گزارش والدین</span><h2>پیشرفت ' + EA.ui.esc(p.name) + ' در یک نگاه</h2><p>این گزارش از داده‌های واقعی تمرین‌های کودک ساخته شده است. بخش‌هایی که نوار پیشرفت کمتری دارند، پیشنهاد تمرین بیشتری دارند. هدف اصلی، لذت بردن از خواندن و نوشتن است؛ نه رقابت و سرعت.</p><div class="hero-actions"><button type="button" class="btn btn-primary" data-act="nav" data-route="/progress">دیدن صفحه کودک</button><button type="button" class="btn btn-danger-soft" data-act="parent-reset-open">♻️ شروع دوباره (پاک کردن پیشرفت)</button></div></div><div class="hero-stat"><div class="ring" style="--p:' + Math.round(writingPct()) + '"><span>' + Math.round(writingPct()) + '٪</span></div><small>پیشرفت کلی نوشتن</small></div></div>';

    h += '<div class="stat-grid four">';
    h += '<div class="stat-card card"><span class="stat-icon" style="background:#FFF4DE">⭐</span><b>' + p.stars + '</b><small>ستاره</small></div>';
    h += '<div class="stat-card card"><span class="stat-icon" style="background:#FDECE4">🔥</span><b>' + p.streak + '</b><small>روز پیاپی تمرین</small></div>';
    h += '<div class="stat-card card"><span class="stat-icon" style="background:#E4F5F1">📝</span><b>' + p.writing.letters + '/' + p.writing.words + '</b><small>حرف / کلمه نوشته‌شده</small></div>';
    h += '<div class="stat-card card"><span class="stat-icon" style="background:#EFECFE">📚</span><b>' + p.reading.storyDone + '/' + EA.DATA.stories.length + '</b><small>داستان کامل‌شده</small></div>';
    h += '</div>';

    h += '<div class="parent-grid">';
    /* reading */
    h += '<section class="parent-card card"><h3>📖 خواندن و درک مطلب</h3><div class="parent-table">';
    Object.keys(p.reading.stages).forEach(function (id) {
      var s = p.reading.stages[id];
      h += '<div class="parent-row"><span class="pr-label">' + (STAGE_NAMES[id] || id) + '</span><span class="pr-bar"><i style="width:' + s.pct + '%;background:#3E8EDE"></i></span><b>' + s.done + '/' + s.total + '</b></div>';
    });
    h += '</div><ul class="parent-notes fa">';
    p.reading.storiesByLevel.forEach(function (x) { h += '<li>داستان سطح ' + (x.level === 1 ? 'آسان' : x.level === 2 ? 'متوسط' : 'پیشرفته') + ': ' + x.done + ' از ' + x.total + ' خوانده شده.</li>'; });
    h += '<li>جلسه‌های روان‌خوانی: ' + p.reading.fluency.sessions + ' · بهترین سرعت: ' + (p.reading.fluency.bestWpm || 0) + ' کلمه در دقیقه · جمله‌های خوانده‌شده با صدا: ' + (p.reading.fluency.sentencesRead || 0) + '.</li>';
    if (p.reading.legacyStories) h += '<li>از نسخه قبلی: ' + p.reading.legacyStories + ' داستان قدیمی منتقل شده است.</li>';
    h += '</ul></section>';

    /* writing */
    var d = p.writing.dictation;
    h += '<section class="parent-card card"><h3>✏️ نوشتن</h3><div class="parent-table">';
    h += '<div class="parent-row"><span class="pr-label">حروف نوشته‌شده</span><span class="pr-bar"><i style="width:' + Math.min(100, p.writing.letters / 26 * 100) + '%;background:#F08A3C"></i></span><b>' + p.writing.letters + '/۲۶</b></div>';
    h += '<div class="parent-row"><span class="pr-label">کلمه‌های نوشته‌شده</span><span class="pr-bar"><i style="width:' + Math.min(100, p.writing.words / 10 * 100) + '%;background:#3E8EDE"></i></span><b>' + p.writing.words + '</b></div>';
    h += '<div class="parent-row"><span class="pr-label">دقت دیکته (تلاش اول)</span><span class="pr-bar"><i style="width:' + p.writing.dictationAccuracy + '%;background:#2A9D8F"></i></span><b>' + p.writing.dictationAccuracy + '٪</b></div>';
    h += '<div class="parent-row"><span class="pr-label">تمرین‌های جمله</span><span class="pr-bar"><i style="width:' + Math.min(100, p.writing.sentences / 6 * 100) + '%;background:#7C6BE8"></i></span><b>' + p.writing.sentences + '</b></div>';
    h += '<div class="parent-row"><span class="pr-label">متن‌های خلاق</span><span class="pr-bar"><i style="width:' + Math.min(100, p.writing.creative * 50) + '%;background:#E86A8A"></i></span><b>' + p.writing.creative + '</b></div>';
    h += '</div><ul class="parent-notes fa"><li>در دیکته: ' + d.correct + ' پاسخ درست از ' + d.attempts + ' تلاش؛ ' + d.firstTry + ' مورد از تلاش اول.</li><li>کودک در دیکته اشتباه را فوراً نمی‌بیند؛ اول راهنمایی و مقایسه حروف را می‌گیرد و بعد پاسخ را می‌بیند و دوباره می‌نویسد.</li></ul></section>';

    /* spelling */
    h += '<section class="parent-card card"><h3>📕 املا و حافظه کلمه‌ها</h3><div class="parent-table">';
    h += '<div class="parent-row"><span class="pr-label">کلمه‌های تحت تمرین</span><span class="pr-bar"><i style="width:' + Math.min(100, p.spelling.total / 30 * 100) + '%;background:#2A9D8F"></i></span><b>' + p.spelling.total + '</b></div>';
    var masterPct = p.spelling.total ? Math.round(p.spelling.mastered / p.spelling.total * 100) : 0;
    h += '<div class="parent-row"><span class="pr-label">یادگرفته‌شده (مسلط)</span><span class="pr-bar"><i style="width:' + masterPct + '%;background:#7C6BE8"></i></span><b>' + p.spelling.mastered + '</b></div>';
    h += '<div class="parent-row"><span class="pr-label">دقت کلی املا</span><span class="pr-bar"><i style="width:' + p.spelling.accuracy + '%;background:#E08A2E"></i></span><b>' + p.spelling.accuracy + '٪</b></div>';
    h += '<div class="parent-row"><span class="pr-label">آماده مرور امروز</span><span class="pr-bar"><i style="width:' + Math.min(100, p.spelling.due * 10) + '%;background:#F08A3C"></i></span><b>' + p.spelling.due + '</b></div>';
    h += '</div>';
    if (p.spelling.wrongTop.length) {
      h += '<div class="parent-wrong"><b class="fa">کلمه‌های سخت کودک (بیشترین اشتباه):</b><div class="chip-row">' + p.spelling.wrongTop.map(function (e) { var wi = EA.DATA.wordIndex[e.w]; return '<span class="review-chip" title="' + (wi ? EA.ui.attr(wi.fa) : '') + '"><span class="en" dir="ltr">' + EA.ui.esc(e.w) + '</span> <i>×' + e.wrong + '</i></span>'; }).join('') + '</div></div>';
    } else h += '<p class="fa small-note">هنوز کلمه‌ای در دفترچه اشتباه ثبت نشده است.</p>';
    h += '<ul class="parent-notes fa"><li>کلمه‌های اشتباه: ' + p.spelling.wrong + ' · کلمه‌های فراموش‌شده: ' + p.spelling.forgotten + ' · بهترین آزمون دوره‌ای: ' + p.spelling.examBest + '٪.</li></ul></section>';

    /* vocab + games + weak */
    h += '<section class="parent-card card"><h3>🧠 واژگان و بازی‌ها</h3><div class="parent-table">';
    h += '<div class="parent-row"><span class="pr-label">کلمه‌های یادگرفته‌شده</span><span class="pr-bar"><i style="width:' + (p.vocab.total ? Math.round(p.vocab.learned / p.vocab.total * 100) : 0) + '%;background:#7C6BE8"></i></span><b>' + p.vocab.learned + '/' + p.vocab.total + '</b></div>';
    h += '<div class="parent-row"><span class="pr-label">کلمه پیدا شده در جمله</span><span class="pr-bar"><i style="width:' + (p.vocab.total ? Math.round(p.vocab.inText / p.vocab.total * 100) : 0) + '%;background:#E86A8A"></i></span><b>' + p.vocab.inText + '</b></div>';
    h += '<div class="parent-row"><span class="pr-label">بازی‌های امتحان‌شده</span><span class="pr-bar"><i style="width:' + (p.games.kinds * 10) + '%;background:#D95F8A"></i></span><b>' + p.games.kinds + '/۱۰</b></div>';
    h += '</div><ul class="parent-notes fa"><li>مجموع بازی‌ها: ' + p.games.plays + ' بار.</li><li>' + (p.weakest.length ? 'زمینه‌هایی که تمرین بیشتری لازم دارند در پایین مشخص شده‌اند.' : 'هنوز داده کافی برای تشخیص نقطه ضعف وجود ندارد؛ کودک را به تمرین‌های متنوع تشویق کنید.') + '</li></ul></section>';

    h += '<section class="parent-card card"><h3>🎯 زمینه‌های نیازمند تمرین بیشتر</h3>';
    if (!p.weakest.length) h += '<p class="fa small-note">فعلاً موردی که نیاز به توجه ویژه داشته باشد دیده نمی‌شود. با ادامه تمرین‌ها این بخش دقیق‌تر می‌شود.</p>';
    else {
      p.weakest.forEach(function (x) {
        h += '<div class="weak-row"><div class="mini-progress"><div class="mini-progress-label"><span><b>' + EA.ui.esc(x.label) + '</b> <small>' + EA.ui.esc(x.note) + '</small></span><b>' + x.pct + '٪</b></div><div class="bar"><i style="width:' + x.pct + '%;background:#E06C5A"></i></div></div></div>';
      });
      h += '<div class="skill-links">' + EA.store.getRecommendations().slice(0, 3).map(function (r) { return '<button type="button" class="btn btn-small btn-soft" data-act="nav" data-route="' + EA.ui.attr(r.route) + '">' + r.icon + ' ' + EA.ui.esc(r.cta) + ' ←</button>'; }).join('') + '</div>';
    }
    h += '</section>';

    /* migration */
    var m = p.migration || {};
    h += '<section class="parent-card card migration-card"><h3>📦 انتقال اطلاعات نسخه قبلی</h3>';
    if (m.sources && m.sources.length && m.sources.indexOf('reset') < 0) {
      h += '<p class="fa">اطلاعات نسخه‌های قبلی شناسایی و به سیستم جدید منتقل شد. نسخه پشتیبان خام در <code>' + EA.ui.esc(m.backupKey || EA.store.BACKUP_KEY) + '</code> در localStorage نگه داشته شده و کلیدهای قدیمی حذف نشده‌اند.</p>';
      h += '<ul class="parent-notes fa"><li>کلیدهای قدیمی پیدا شده: ' + m.sources.map(function (s) { return '<code>' + EA.ui.esc(s) + '</code>'; }).join('، ') + '</li>';
      if (m.date) h += '<li>تاریخ انتقال: ' + EA.ui.esc(String(m.date).slice(0, 10)) + '</li>';
      if (m.errors && m.errors.length) h += '<li>خطا در انتقال: ' + EA.ui.esc(m.errors.join('; ')) + '</li>';
      h += '</ul>';
      var counts = m.counts || {};
      var countRows = '';
      Object.keys(counts).forEach(function (k) {
        var v = counts[k];
        if (k === 'stars') { countRows += '<li>ستاره‌های منتقل‌شده: ' + v + '</li>'; return; }
        if (typeof v === 'number') { countRows += '<li>' + (COUNT_NAMES[k] || k) + ': ' + v + '</li>'; return; }
        if (v && typeof v === 'object') {
          var parts = Object.keys(v).filter(function (x) { return v[x]; }).map(function (x) {
            var label = x === 'sounds' ? 'صداها' : x === 'words' ? 'کلمه‌ها' : x === 'tricky' ? 'کلمه‌های پرکاربرد' : x === 'quizzes' ? 'تمرین‌های سریع' : x === 'letters' ? 'حروف' : x === 'vocab' ? 'واژگان' : x === 'stories' ? 'داستان‌ها' : x === 'games' ? 'بازی‌ها' : x === 'reading' ? 'خواندن' : x === 'legacyDone' ? 'موارد قدیم' : x === 'mastered' ? 'مسلط' : x === 'review' ? 'در صف مرور' : x === 'stars' ? 'ستاره' : x;
            return label + ': ' + v[x];
          });
          if (parts.length) countRows += '<li>' + (COUNT_NAMES[k] || k) + ' — ' + parts.join(' · ') + '</li>';
        }
      });
      if (countRows) h += '<ul class="parent-notes fa">' + countRows + '</ul>';
    } else if (m.sources && m.sources.indexOf('reset') >= 0) {
      h += '<p class="fa">این پروفایل بعد از «شروع دوباره» از نو ساخته شده است. کلیدهای قدیمی همچنان در مرورگر باقی هستند.</p>';
    } else {
      h += '<p class="fa">اطلاعاتی از نسخه‌های قبلی در این مرورگر پیدا نشد؛ برنامه از یک پروفایل تازه شروع کرده است.</p>';
    }
    h += '</section>';
    h += '</div>';
    return h;
  }
  EA.actions['parent-reset-open'] = function () {
    var html = '<div class="modal-icon">♻️</div><h2 class="modal-title">شروع دوباره و پاک کردن پیشرفت؟</h2><p class="modal-desc fa">با این کار ستاره‌ها، نشان‌ها، داستان‌های خوانده‌شده، کلمه‌های ذخیره‌شده و همه پیشرفت‌های این برنامه پاک می‌شوند. یک نسخه پشتیبان از وضعیت فعلی در مرورگر ذخیره می‌شود و اطلاعات نسخه‌های قدیمی هم حذف نمی‌شوند. اسم و تنظیم صدای کودک می‌ماند.</p><div class="modal-actions"><button type="button" class="btn btn-danger" data-act="parent-reset-confirm">بله، از نو شروع کن</button><button type="button" class="btn btn-ghost" data-modal-close>انصراف</button></div>';
    EA.ui.modal(html);
  };
  EA.actions['parent-reset-confirm'] = function () {
    EA.store.resetAll();
    EA.ui.closeModal();
    EA.state = EA.state || {};
    EA.state.reading = { quiz: null };
    EA.state.homeWord = null;
    EA.state.comp = {};
    EA.state.reader = {};
    EA.state.writing = {};
    EA.state.spellingQuiz = null;
    EA.state.vocabFind = null;
    EA.state.game = null;
    EA.ui.toast('پیشرفت پاک شد و از نو شروع کردیم. 🚀', 'ok', 2400);
    EA.go('/home');
  };

  EA.views.progress = {
    render: function (params) {
      if (params[0] === 'parent') return renderParent();
      return renderChild();
    }
  };
})();
