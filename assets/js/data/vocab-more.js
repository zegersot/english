/* افزودن کلمه‌های تازه به موضوع‌های واژگان و ساخت موضوع‌های جدید */
(function () {
  'use strict';
  window.EA_DATA = window.EA_DATA || {};
  var D = EA_DATA;
  D.vocab = D.vocab || [];
  var seen = {};
  D.vocab.forEach(function (c) { c.words.forEach(function (w) { seen[String(w.w).toLowerCase()] = true; }); });
  function article(w) { return /^[aeiou]/i.test(w) ? 'an' : 'a'; }
  var templates = {
    animals: function (w) { return 'Look at the ' + w + '.'; },
    food: function (w) { return 'I like ' + w + '.'; },
    fruits: function (w) { return 'I like the ' + w + '.'; },
    colors: function (w) { return 'My bag is ' + w + '.'; },
    body: function (w) { return 'This is my ' + w + '.'; },
    family: function (w) { return 'I love my ' + w + '.'; },
    school: function (w) { return 'This is my ' + w + '.'; },
    home: function (w) { return 'This is our ' + w + '.'; },
    nature: function (w) { return 'Look at the ' + w + '.'; },
    travel: function (w) { return 'I take my ' + w + ' on my trip.'; },
    sports: function (w) { return 'I like ' + w + '.'; },
    feelings: function (w) { return 'I am ' + w + '.'; },
    jobs: function (w) { return 'My friend is ' + article(w) + ' ' + w + '.'; },
    vehicles: function (w) { return 'I see ' + article(w) + ' ' + w + '.'; },
    space: function (w) { return 'I see the ' + w + ' in the sky.'; },
    sea: function (w) { return 'Look at the ' + w + ' in the sea.'; },
    actions: function (w) { return 'I can ' + w + '.'; },
    numbers: function (w) { return 'The number is ' + w + '.'; },
    clothes: function (w) { return 'I put on my ' + w + '.'; },
    weather: function (w) { return 'It is ' + w + ' today.'; },
    time: function (w) { return 'I like ' + w + '.'; },
    places: function (w) { return 'I go to the ' + w + '.'; },
    toys: function (w) { return 'I play with my ' + w + '.'; },
    adjectives: function (w) { return 'It is ' + w + '.'; },
    health: function (w) { return 'I use my ' + w + '.'; },
    tools: function (w) { return 'I use ' + article(w) + ' ' + w + '.'; },
    art: function (w) { return 'I like ' + w + '.'; },
    tech: function (w) { return 'I use my ' + w + '.'; },
    farm: function (w) { return 'I see the ' + w + ' on the farm.'; },
    story: function (w) { return 'The story has ' + article(w) + ' ' + w + '.'; },
    kitchen: function (w) { return 'This is my ' + w + '.'; }
  };
  D.addVocabBatch = function (addTo, newTopics) {
    function norm(row, catId, defaultIcon) {
      var w = String(row[0]).toLowerCase().trim();
      if (!/^[a-z]+$/.test(w) || seen[w]) return null;
      seen[w] = true;
      var fa = row[1], e = row[2] || defaultIcon;
      var ex = row[3] || (templates[catId] ? templates[catId](w) : ('This is ' + w + '.'));
      return { w: w, fa: fa, e: e, ex: ex };
    }
    (addTo || []).forEach(function (batch) {
      var c = D.vocab.find(function (x) { return x.id === batch.id; });
      if (!c) return;
      batch.words.forEach(function (row) { var it = norm(row, batch.id, c.icon); if (it) c.words.push(it); });
    });
    (newTopics || []).forEach(function (t) {
      var cat = { id: t.id, title: t.title, fa: t.fa, icon: t.icon, color: t.color, soft: t.soft, words: [] };
      t.words.forEach(function (row) { var it = norm(row, t.id, t.icon); if (it) cat.words.push(it); });
      if (cat.words.length) D.vocab.push(cat);
    });
  };
})();
