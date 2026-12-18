/* گسترش خودکار تمرین‌ها از روی بانک کلمه‌ها (بعد از writing.js بارگذاری می‌شود) */
(function () {
  'use strict';
  var D = window.EA_DATA;
  if (!D || !D.wordBank) return;

  /* ۰) یکسان‌سازی داستان‌های قدیمی که ساختار متفاوت داشتند */
  if (D.stories) {
    var legacyInfo = {
      e20: ['طبیعت و رشد', 'چیزهای خوب با آب، نور و صبر رشد می‌کنند.'],
      e21: ['مسئولیت وسایل', 'از وسایل نو خود مراقبت کنیم تا سالم بمانند.'],
      e22: ['مهربانی با حیوانات', 'کمک به حیوان گمشده کار خوبی است.'],
      e23: ['یادگیری رنگ‌ها', 'تکرار و آهنگ به یاد گرفتن رنگ‌ها و کلمه‌ها کمک می‌کند.']
    };
    D.stories.forEach(function (s) {
      if (Array.isArray(s.sentences) && s.sentences.length && typeof s.sentences[0] === 'object') {
        s.fa = s.sentences.map(function (x) { return x.fa || ''; });
        s.sentences = s.sentences.map(function (x) { return x.en || ''; });
      }
      if (!s.minutes) s.minutes = s.mins || 2;
      if (!Array.isArray(s.fa)) s.fa = [];
      if (!s.vocab) s.vocab = [];
      s.vocab = s.vocab.map(function (v) {
        if (typeof v === 'string') {
          var wi = D.wordIndex && D.wordIndex[v];
          return { w: v, fa: (wi && wi.fa) || '', emoji: (wi && wi.e) || '📘' };
        }
        return v;
      });
      if (legacyInfo[s.id]) {
        if (!s.theme) s.theme = legacyInfo[s.id][0];
        if (!s.lesson) s.lesson = legacyInfo[s.id][1];
        if (!s.series) s.series = null;
      }
      if (s.id === 'e20') { s.title = 'The Little Seed Grows'; s.titleFa = 'دانه کوچولو رشد می‌کند'; }
    });
  }

  var bank = D.wordBank;
  var bankWords = [];
  var bankMap = {};
  bank.forEach(function (b) {
    var w = (b.w || b.word || '').toLowerCase();
    if (!/^[a-z]+$/.test(w) || bankMap[w]) return;
    bankMap[w] = b;
    bankWords.push(w);
  });

  /* ۱) کلمه‌های سخت‌خوانی: رساندن به حدود ۳ برابر */
  var trickySet = {};
  D.trickyWords.forEach(function (t) { trickySet[t.w] = true; });
  var trickyTarget = 650;
  for (var i = 0; i < bankWords.length && D.trickyWords.length < trickyTarget; i++) {
    var w = bankWords[i];
    if (trickySet[w] || w.length < 3) continue;
    trickySet[w] = true;
    D.trickyWords.push({ w: w, fa: bankMap[w].fa || '' });
  }

  /* ۲) کلمه‌های بیشتر برای هر صدای ترکیبی */
  var digRe = {
    sh: /sh/, ch: /ch/, th: /th/, wh: /wh/, ck: /ck/, oo: /oo/, ee: /ee/, ea: /ea/,
    ai: /ai/, ou: /ou/, igh: /igh/, ph: /ph/, er: /er/, oi: /oi/, ar: /ar/,
    or: /or/, ng: /ng/, wa: /wa/, tion: /tion/
  };
  D.digraphs.forEach(function (d) {
    var re = digRe[d.id];
    if (!re) return;
    var have = {};
    d.words.forEach(function (x) { have[x] = true; });
    var added = 0;
    for (var j = 0; j < bankWords.length && added < 20; j++) {
      var w = bankWords[j];
      if (have[w] || w.length < 3 || w.length > 9) continue;
      if (!re.test(w)) continue;
      have[w] = true;
      d.words.push(w);
      added++;
    }
  });

  /* ۳) کلمه‌های سه‌حرفی بیشتر برای بخش‌های ترکیب صدا و CVC */
  var shortSet = {};
  D.cvcWords.forEach(function (x) { shortSet[x.w] = true; });
  D.blendWords.forEach(function (x) { shortSet[x.w] = true; });
  bankWords.forEach(function (w) {
    if (w.length !== 3 || shortSet[w]) return;
    shortSet[w] = true;
    var b = bankMap[w];
    var item = { w: w, s: w.split(''), fa: b.fa || '', emoji: b.emoji || '🔤' };
    if (/^[^aeiou][aeiou][^aeiou]$/.test(w)) D.cvcWords.push(item);
    else D.blendWords.push(item);
  });

  /* ۴) جمله‌های بیشتر برای آزمایشگاه جمله (چیدن، شنیدن، رونویسی) */
  var L = D.sentenceLab;
  if (L) {
    /* چند جمله از آزمایشگاه جمله را به جمله‌های خواندن هم اضافه کن */
    var readSet = {};
    D.sentences.forEach(function (s) { readSet[(s.text || '').toLowerCase()] = true; });
    var addRead = function (text, fa, emoji) {
      var key = (text || '').toLowerCase();
      if (!key || readSet[key]) return;
      readSet[key] = true;
      D.sentences.push({ id: 'xs' + D.sentences.length, text: text, fa: fa || '', emoji: emoji || '📝' });
    };
    L.reorder.forEach(function (x) { addRead(x.en, x.fa, x.emoji); });
    L.listen.forEach(function (x) { addRead(x.en, x.fa, '🎧'); });
    L.copy.forEach(function (x) { addRead(x.text, x.fa, '✍️'); });
    var rSet = {}, lSet = {}, cSet = {};
    L.reorder.forEach(function (x) { rSet[(x.en || '').toLowerCase()] = true; });
    L.listen.forEach(function (x) { lSet[(x.en || '').toLowerCase()] = true; });
    L.copy.forEach(function (x) { cSet[(x.text || '').toLowerCase()] = true; });
    var n = 0;
    D.sentences.forEach(function (s) {
      var key = (s.text || '').toLowerCase();
      if (!key) return;
      n++;
      if (!rSet[key]) { rSet[key] = true; L.reorder.push({ id: 'xr' + n, en: s.text, fa: s.fa, emoji: s.emoji || '📝' }); }
      if (!lSet[key]) { lSet[key] = true; L.listen.push({ id: 'xl' + n, en: s.text, fa: s.fa }); }
      if (!cSet[key]) { cSet[key] = true; L.copy.push({ id: 'xc' + n, text: s.text, fa: s.fa }); }
    });

    /* ۵) تصویرنویسی: ساختن تمرین از کلمه‌های عینی واژگان */
    var picWords = [
      ['cat', 'گربه', '🐈'], ['dog', 'سگ', '🐕'], ['bird', 'پرنده', '🐦'], ['fish', 'ماهی', '🐟'],
      ['cow', 'گاو', '🐄'], ['sheep', 'گوسفند', '🐑'], ['horse', 'اسب', '🐎'], ['duck', 'اردک', '🦆'],
      ['rabbit', 'خرگوش', '🐇'], ['elephant', 'فیل', '🐘'], ['lion', 'شیر', '🦁'], ['monkey', 'میمون', '🐒'],
      ['bear', 'خرس', '🐻'], ['frog', 'قورباغه', '🐸'], ['apple', 'سیب', '🍎'], ['banana', 'موز', '🍌'],
      ['orange', 'پرتقال', '🍊'], ['pear', 'گلابی', '🍐'], ['cake', 'کیک', '🎂'], ['bread', 'نان', '🍞'],
      ['milk', 'شیر', '🥛'], ['ball', 'توپ', '⚽'], ['book', 'کتاب', '📖'], ['car', 'ماشین', '🚗'],
      ['bus', 'اتوبوس', '🚌'], ['train', 'قطار', '🚂'], ['bike', 'دوچرخه', '🚲'], ['boat', 'قایق', '⛵'],
      ['plane', 'هواپیما', '✈️'], ['tree', 'درخت', '🌳'], ['flower', 'گل', '🌸'], ['sun', 'خورشید', '☀️'],
      ['moon', 'ماه', '🌙'], ['star', 'ستاره', '⭐'], ['house', 'خانه', '🏠'], ['hat', 'کلاه', '🎩'],
      ['shoe', 'کفش', '👟'], ['cup', 'فنجان', '☕'], ['chair', 'صندلی', '🪑'], ['bed', 'تخت', '🛏️'],
      ['pencil', 'مداد', '✏️'], ['bag', 'کیف', '🎒'], ['clock', 'ساعت', '🕐'], ['key', 'کلید', '🔑'],
      ['egg', 'تخم‌مرغ', '🥚'], ['kite', 'بادبادک', '🪁'], ['drum', 'طبل', '🥁'], ['robot', 'ربات', '🤖']
    ];
    var picHave = {};
    L.picture.forEach(function (p) {
      picHave[(p.answer || '').toLowerCase()] = true;
      /* مطمئن شو همه کلمه‌های جمله‌های پذیرفته‌شده در بانک کلمه‌ها هستند */
      p.accepts.forEach(function (a) {
        a.replace(/[.]/g, '').split(/\s+/).forEach(function (t) {
          if (t && p.bank.indexOf(t) < 0) p.bank.push(t);
        });
      });
    });
    var picTarget = 48;
    var extraTokens = ['I', 'see', 'a', 'an', 'This', 'is', 'Look', 'at', 'the', 'have', 'my', 'like', 'can', 'It'];
    picWords.forEach(function (row, idx) {
      if (L.picture.length >= picTarget) return;
      var w = row[0], fa = row[1], emoji = row[2];
      var art = /^[aeiou]/.test(w) ? 'an' : 'a';
      var answer = 'I see ' + art + ' ' + w + '.';
      if (picHave[answer.toLowerCase()]) return;
      var accepts = [answer, 'This is ' + art + ' ' + w + '.', 'Look at the ' + w + '.'];
      var tokens = [];
      accepts.forEach(function (s) {
        s.replace(/[.]/g, '').split(/\s+/).forEach(function (t) {
          if (t && tokens.indexOf(t) < 0) tokens.push(t);
        });
      });
      extraTokens.forEach(function (t) { if (tokens.indexOf(t) < 0) tokens.push(t); });
      L.picture.push({
        id: 'vp' + (idx + 1), emoji: emoji,
        promptEn: 'Write about the ' + w + '.', promptFa: 'درباره ' + fa + ' بنویس.',
        answer: answer, accepts: accepts, bank: tokens
      });
      picHave[answer.toLowerCase()] = true;
    });
  }

  /* ۶) مثال‌های بیشتر برای الگوهای املایی */
  var patRe = {
    'ck': /ck/,
    'silent-e': /^[a-z]{2,6}[aeiou][^aeiouwxy]e$/,
    'sh-ch-th': /(sh|ch|th)/,
    'ee-ea': /(ee|ea)/,
    'ai-ay': /(ai|ay)/,
    'oo': /oo/,
    'ow-ou': /(ow|ou)/,
    'er-ir-ur': /(er|ir|ur)/,
    'kn-wr': /^(kn|wr)/,
    'double': /(ll|ss|ff|zz|tt|pp|rr|nn|mm|dd|gg|bb|cc|kk)/,
    'tion': /tion$/
  };
  D.spellingPatterns.forEach(function (p) {
    var re = patRe[p.id];
    if (!re) return;
    var have = {};
    p.examples.forEach(function (x) { have[x] = true; });
    var added = 0;
    for (var k = 0; k < bankWords.length && added < 30; k++) {
      var w = bankWords[k];
      if (have[w] || w.length < 3 || w.length > 10) continue;
      if (!re.test(w)) continue;
      have[w] = true;
      p.examples.push(w);
      added++;
    }
  });
})();
