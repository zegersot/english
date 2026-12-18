/* بخش داستان‌ها: کتابخانه سه‌سطحی، صفحه داستان، واژگان و روان‌خوانی بدون سؤال */
(function () {
  'use strict';
  window.EA = window.EA || {};
  EA.views = EA.views || {};

  var LEVELS = {
    1: { name: 'سطح ۱ — آسان', short: 'آسان', icon: '🌱', color: '#2A9D8F', soft: '#E4F5F1', desc: 'جمله‌های کوتاه، کلمه‌های ساده و داستان‌های کوتاه برای شروع لذت‌بخش.' },
    2: { name: 'سطح ۲ — متوسط', short: 'متوسط', icon: '🌿', color: '#E08A2E', soft: '#FFF0E0', desc: 'داستان‌های طولانی‌تر با گفت‌وگو، شخصیت‌های بیشتر و ماجراهای تازه.' },
    3: { name: 'سطح ۳ — پیشرفته', short: 'پیشرفته', icon: '🌳', color: '#7C5CE0', soft: '#EEEAFE', desc: 'داستان‌های چندپاراگرافی با دیالوگ، معما و واژگان گسترده‌تر.' }
  };
  var SERIES = {
    'milo-bolt': { name: 'ماجراهای مایلو و ربات بولت', icon: '🤖' },
    'secret-map': { name: 'باشگاه نقشه مخفی', icon: '🗺️' }
  };

  function story(id) { return EA.DATA.stories.find(function (s) { return s.id === id; }); }
  function wordCount(s) { return s.sentences.reduce(function (a, x) { return a + x.split(/\s+/).length; }, 0); }
  function seriesParts(key) { return EA.DATA.stories.filter(function (s) { return s.series === key; }).sort(function (a, b) { return a.seriesPart - b.seriesPart; }); }

  function storyCard(s) {
    var done = !!EA.store.getState().reading.storyDone[s.id];
    var lv = LEVELS[s.level];
    var h = '<button type="button" class="story-card' + (done ? ' done' : '') + '" data-act="nav" data-route="/stories/' + s.id + '" style="--story-color:' + lv.color + ';--story-soft:' + lv.soft + '">';
    h += '<span class="story-emoji">' + s.emoji + '</span>';
    h += '<span class="story-info"><b>' + EA.ui.esc(s.titleFa) + '</b><small class="en" dir="ltr">' + EA.ui.esc(s.title) + '</small>';
    h += '<span class="story-tags"><i class="tag-level">' + lv.short + '</i><i>' + s.minutes + ' دقیقه</i><i>' + EA.ui.esc(s.theme) + '</i>' + (s.series ? '<i class="tag-series">' + SERIES[s.series].icon + ' قسمت ' + s.seriesPart + ' از ' + s.seriesTotal + '</i>' : '') + '</span></span>';
    h += '<span class="story-state">' + (done ? '✓' : '←') + '</span></button>';
    return h;
  }

  function renderList() {
    var stories = EA.DATA.stories;
    var done = stories.filter(function (s) { return EA.store.getState().reading.storyDone[s.id]; }).length;
    var rec = EA.store.recommendedStory();
    var h = '';
    h += '<div class="page-hero card" style="--hero-color:#B5653C;--hero-soft:#FBEEE6"><div><span class="section-kicker">📚 کتابخانه داستان‌ها</span><h2>' + EA.ui.faNum(stories.length) + ' داستان کوتاه و آموزنده برای روان‌خوانی</h2><p>داستان را گوش کن و با صدای بلند بخوان. بدون سؤال و بدون آزمون؛ همین که روان و با لذت بخوانی کافی است. بعضی داستان‌ها یک پیام مهربانی، راست‌گویی یا تلاش به تو یاد می‌دهند.</p><div class="hero-actions"><button type="button" class="btn btn-primary btn-large" data-act="nav" data-route="/stories/' + rec.story.id + '">▶️ ' + (EA.store.getState().reading.storyDone[rec.story.id] ? 'خواندن دوباره: ' : 'داستان پیشنهادی: ') + EA.ui.esc(rec.story.titleFa) + '</button><button type="button" class="btn btn-ghost" data-act="nav" data-route="/reading/stories">🪜 دیدن در مسیر خواندن</button></div></div><div class="hero-stat"><div class="ring" style="--p:' + Math.round(done / stories.length * 100) + '"><span>' + done + '/' + stories.length + '</span></div><small>داستان خوانده‌شده</small></div></div>';

    [1, 2, 3].forEach(function (lv) {
      var lvInfo = LEVELS[lv];
      var list = stories.filter(function (s) { return s.level === lv; });
      var lvDone = list.filter(function (s) { return EA.store.getState().reading.storyDone[s.id]; }).length;
      h += '<section class="section-block level-block" style="--level-color:' + lvInfo.color + ';--level-soft:' + lvInfo.soft + '">';
      h += '<div class="section-heading"><div><span class="section-kicker">' + lvInfo.icon + ' ' + lvInfo.name + '</span><h3>' + lvInfo.desc + '</h3></div><span class="level-count">' + lvDone + ' از ' + list.length + ' خوانده شد</span></div>';
      h += '<div class="story-grid">' + list.map(storyCard).join('') + '</div></section>';
    });

    h += '<section class="section-block"><div class="section-heading"><div><span class="section-kicker">📖 داستان‌های دنباله‌دار</span><h3>با شخصیت‌های ثابت، منتظر قسمت بعدی بمان</h3></div></div><div class="series-grid">';
    Object.keys(SERIES).forEach(function (key) {
      var parts = seriesParts(key);
      var read = parts.filter(function (p) { return EA.store.getState().reading.storyDone[p.id]; }).length;
      h += '<div class="series-card card"><div class="series-head"><span class="series-icon">' + SERIES[key].icon + '</span><div><b>' + SERIES[key].name + '</b><small>' + parts.length + ' قسمت · ' + read + ' قسمت خوانده‌شده</small></div></div><div class="series-parts">';
      parts.forEach(function (p) {
        var done = !!EA.store.getState().reading.storyDone[p.id];
        h += '<button type="button" class="series-part' + (done ? ' done' : '') + '" data-act="nav" data-route="/stories/' + p.id + '"><span class="part-no">' + (done ? '✓' : p.seriesPart) + '</span><span><b>' + EA.ui.esc(p.titleFa) + '</b><small>' + LEVELS[p.level].short + ' · ' + p.minutes + ' دقیقه</small></span></button>';
      });
      h += '</div></div>';
    });
    h += '</div></section>';
    return h;
  }

  function renderStory(id) {
    var s = story(id);
    if (!s) return '<div class="empty-state">داستان پیدا نشد. <button type="button" class="btn btn-primary" data-act="nav" data-route="/stories">بازگشت به داستان‌ها</button></div>';
    var lv = LEVELS[s.level];
    var prefix = 'story-' + s.id;
    var list = EA.DATA.stories;
    var idx = list.indexOf(s);
    var next = list[(idx + 1) % list.length];
    var prev = list[(idx - 1 + list.length) % list.length];
    var meta = {
      type: 'story', id: s.id, title: s.title, titleFa: s.titleFa,
      sentences: s.sentences, fa: s.fa, breaks: s.breaks || [], vocab: s.vocab, questions: [],
      nextRoute: '/stories/' + next.id
    };
    EA.reader.ensure(prefix, meta);
    var done = !!EA.store.getState().reading.storyDone[s.id];
    var h = '';
    h += '<div class="crumb-row"><button type="button" class="btn btn-ghost btn-small" data-act="nav" data-route="/stories">← همه داستان‌ها</button><div class="story-nav-mini"><button type="button" class="btn btn-ghost btn-small" data-act="nav" data-route="/stories/' + prev.id + '">→ داستان قبلی</button><button type="button" class="btn btn-ghost btn-small" data-act="nav" data-route="/stories/' + next.id + '">داستان بعدی ←</button></div></div>';

    /* head */
    h += '<div class="story-head card" style="--story-color:' + lv.color + ';--story-soft:' + lv.soft + '">';
    h += '<div class="story-head-emoji">' + s.emoji + '</div><div class="story-head-copy"><div class="story-tags"><i class="tag-level">' + lv.icon + ' ' + lv.name + '</i><i>' + s.minutes + ' دقیقه</i><i>' + EA.ui.esc(s.theme) + '</i>' + (done ? '<i class="tag-done">✓ کامل خوانده‌شده</i>' : '') + '</div>';
    h += '<h2 class="en" dir="ltr">' + EA.ui.esc(s.title) + '</h2><p class="story-title-fa">' + EA.ui.esc(s.titleFa) + ' · ' + s.sentences.length + ' جمله · ' + wordCount(s) + ' کلمه</p></div></div>';

    /* series box */
    if (s.series) {
      var parts = seriesParts(s.series);
      h += '<div class="series-banner card"><span class="series-icon">' + SERIES[s.series].icon + '</span><div><b>' + SERIES[s.series].name + '</b><small>این داستان قسمت ' + s.seriesPart + ' از ' + s.seriesTotal + ' است.</small></div><div class="series-mini-parts">';
      parts.forEach(function (p) {
        h += '<button type="button" class="series-pill' + (p.id === s.id ? ' current' : '') + '" data-act="nav" data-route="/stories/' + p.id + '">' + (EA.store.getState().reading.storyDone[p.id] ? '✓ ' : '') + 'قسمت ' + p.seriesPart + '</button>';
      });
      h += '</div></div>';
    }

    /* vocabulary */
    h += '<section class="section-block vocab-section"><div class="section-heading"><div><span class="section-kicker">🔑 واژه‌های مهم داستان</span><h3>۵ کلمه تازه را یاد بگیر</h3></div><span class="hint-text">کلمه‌های مهم در متن با خط زیر مشخص شده‌اند.</span></div><div class="story-vocab">';
    s.vocab.forEach(function (v) {
      h += '<button type="button" class="sv-card" data-act="say" data-text="' + EA.ui.attr(v.w) + '" aria-label="پخش ' + EA.ui.attr(v.w) + '"><span class="sv-emoji">' + v.emoji + '</span><span class="sv-text"><b class="en" dir="ltr">' + EA.ui.esc(v.w) + '</b><small>' + EA.ui.esc(v.fa) + '</small></span><span class="sv-speak">🔊</span></button>';
    });
    h += '</div></section>';

    /* reader: فقط خواندن روان، بدون سؤال */
    h += EA.reader.render(prefix, meta);

    if (s.lesson) h += '<div class="story-lesson card"><span class="lesson-icon">🌟</span><div><b>پیام داستان</b><p class="fa">' + EA.ui.esc(s.lesson) + '</p></div></div>';

    /* writing link + prev/next */
    h += '<div class="story-bottom card"><div><b>✍️ حالا نوبت نوشتن است!</b><p class="fa">با جملات این داستان، دیکته و جمله‌سازی تمرین کن.</p></div><div class="story-bottom-actions"><button type="button" class="btn btn-accent" data-act="nav" data-route="/writing/sentences?mode=listen&story=' + s.id + '">🎧 نوشتن جمله‌های داستان</button><button type="button" class="btn btn-ghost" data-act="nav" data-route="/writing/creative">🌟 نوشتن خلاق</button></div></div>';
    h += '<div class="story-pager"><button type="button" class="btn btn-ghost" data-act="nav" data-route="/stories/' + prev.id + '">→ ' + EA.ui.esc(prev.titleFa) + '</button><button type="button" class="btn btn-primary" data-act="nav" data-route="/stories/' + next.id + '">' + EA.ui.esc(next.titleFa) + ' ←</button></div>';
    return h;
  }

  EA.views.stories = {
    render: function (params) {
      if (!params[0]) return renderList();
      return renderStory(params[0]);
    }
  };
})();
