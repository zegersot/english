/* موضوع‌های تازه واژگان: پوشاک، آب‌وهوا، زمان، مکان‌های شهر، اسباب‌بازی */
(function () {
  'use strict';
  var D = window.EA_DATA;
  D.addVocabBatch([], [
    { id: 'clothes', title: 'Clothes', fa: 'پوشاک', icon: '👕', color: '#D96A86', soft: '#FCEBF0', words: [
      ['shirt', 'پیراهن', '👕'], ['pants', 'شلوار', '👖'], ['jeans', 'شلوار جین', '👖'], ['shorts', 'شورت', '🩳'], ['dress', 'پیراهن زنانه', '👗'],
      ['skirt', 'دامن', '👗'], ['coat', 'پالتو', '🧥'], ['jacket', 'کاپشن', '🧥'], ['sweater', 'پلیور', '🧶'], ['hoodie', 'هودی', '🧥'],
      ['suit', 'کت‌وشلوار', '🤵'], ['tie', 'کراوات', '👔'], ['belt', 'کمربند', '🎽'], ['sock', 'جوراب', '🧦'], ['shoe', 'کفش', '👞'],
      ['boot', 'چکمه', '🥾'], ['sandal', 'صندل', '🩴'], ['slipper', 'دمپایی', '🩴'], ['hat', 'کلاه', '🎩'], ['cap', 'کلاه لبه‌دار', '🧢'],
      ['scarf', 'شال گردن', '🧣'], ['glove', 'دستکش', '🧤'], ['mitten', 'دستکش بی‌انگشتی', '🧤'], ['ring', 'انگشتر', '💍'], ['watch', 'ساعت مچی', '⌚'],
      ['glasses', 'عینک', '👓'], ['sunglasses', 'عینک آفتابی', '🕶️'], ['pocket', 'جیب', '👖'], ['button', 'دکمه', '🔘'], ['zipper', 'زیپ', '🤐'],
      ['collar', 'یقه', '👕'], ['sleeve', 'آستین', '👕'], ['uniform', 'لباس فرم', '👔'], ['pajamas', 'لباس خواب', '🛌'], ['apron', 'پیش‌بند', '👨‍🍳'],
      ['helmet', 'کلاه ایمنی', '⛑️'], ['necklace', 'گردنبند', '📿'], ['bracelet', 'دستبند', '📿'], ['earring', 'گوشواره', '💎'], ['umbrella', 'چتر', '☂️']
    ] },
    { id: 'weather', title: 'Weather', fa: 'آب‌وهوا', icon: '🌦️', color: '#4A90C2', soft: '#E8F2FB', words: [
      ['sunny', 'آفتابی', '☀️'], ['rainy', 'بارانی', '🌧️'], ['windy', 'بادی', '🌬️'], ['cloudy', 'ابری', '☁️'], ['snowy', 'برفی', '🌨️'],
      ['foggy', 'مه‌آلود', '🌫️'], ['stormy', 'طوفانی', '⛈️'], ['hot', 'داغ', '🔥'], ['cold', 'سرد', '🥶'], ['warm', 'گرم', '🌤️'],
      ['cool', 'خنک', '😎'], ['wet', 'خیس', '💦'], ['dry', 'خشک', '🏜️'], ['icy', 'یخی', '🧊'], ['chilly', 'خنک و سرد', '🧥'],
      ['freezing', 'یخبندان', '🥶'], ['clear', 'صاف', '🌞'], ['humid', 'مرطوب', '💧'], ['drizzle', 'نم‌نم باران', '🌦️', 'I see drizzle on the window.'],
      ['hail', 'تگرگ', '🌨️', 'Hail falls like small ice balls.'], ['frost', 'شبنم یخ‌زده', '❄️', 'Frost is white on the grass.'], ['lightning', 'آذرخش', '⚡', 'Lightning shines in the dark sky.'],
      ['forecast', 'پیش‌بینی هوا', '📺', 'The forecast says it will rain.'], ['temperature', 'دما', '🌡️', 'The temperature is high today.'], ['sunlight', 'نور خورشید', '🌞', 'Sunlight comes through the window.'],
      ['season', 'فصل', '🍂', 'Spring is my favorite season.']
    ] },
    { id: 'time', title: 'Time', fa: 'زمان و روزها', icon: '⏰', color: '#8B6BB5', soft: '#F1ECFB', words: [
      ['day', 'روز', '☀️', 'It is a sunny day.'], ['night', 'شب', '🌙', 'I sleep at night.'], ['morning', 'صبح', '🌅', 'I wake up in the morning.'],
      ['noon', 'ظهر', '☀️', 'We eat lunch at noon.'], ['afternoon', 'بعدازظهر', '🌤️', 'We play in the afternoon.'], ['evening', 'عصر', '🌆', 'We read in the evening.'],
      ['today', 'امروز', '📅', 'Today is a good day.'], ['tomorrow', 'فردا', '📅', 'See you tomorrow.'], ['yesterday', 'دیروز', '📅', 'Yesterday was fun.'],
      ['week', 'هفته', '🗓️', 'There are seven days in a week.'], ['month', 'ماه', '🗓️', 'This month is very busy.'], ['year', 'سال', '🗓️', 'A year has twelve months.'],
      ['hour', 'ساعت', '⏰', 'I wait for an hour.'], ['minute', 'دقیقه', '⏱️', 'Wait a minute, please.'], ['second', 'ثانیه', '⏱️', 'One second, please.'],
      ['half', 'نیم', '⏱️', 'I ate half of the cake.'], ['early', 'زود', '🌅', 'I come to school early.'], ['late', 'دیر', '🌙', 'Do not be late.'],
      ['now', 'حالا', '📍', 'We go now.'], ['soon', 'به‌زودی', '⏳', 'I will come soon.'], ['always', 'همیشه', '♾️', 'I always brush my teeth.'],
      ['never', 'هرگز', '🚫', 'I never give up.'], ['often', 'اغلب', '🔁', 'We often play outside.'], ['sometimes', 'گاهی', '🔁', 'I sometimes drink tea.'],
      ['before', 'قبل از', '⬅️', 'Wash your hands before lunch.'], ['after', 'بعد از', '➡️', 'We play after school.'], ['spring', 'بهار', '🌸'],
      ['summer', 'تابستان', '☀️'], ['autumn', 'پاییز', '🍂'], ['winter', 'زمستان', '❄️'],
      ['monday', 'دوشنبه', '1️⃣'], ['tuesday', 'سه‌شنبه', '2️⃣'], ['wednesday', 'چهارشنبه', '3️⃣'], ['thursday', 'پنج‌شنبه', '4️⃣'],
      ['friday', 'جمعه', '5️⃣'], ['saturday', 'شنبه', '6️⃣'], ['sunday', 'یکشنبه', '7️⃣'],
      ['january', 'ژانویه', '1️⃣'], ['february', 'فوریه', '2️⃣'], ['march', 'مارس', '3️⃣'], ['april', 'آپریل', '4️⃣'],
      ['may', 'مه', '5️⃣'], ['june', 'ژوئن', '6️⃣'], ['july', 'ژوئیه', '7️⃣'], ['august', 'اوت', '8️⃣'],
      ['september', 'سپتامبر', '9️⃣'], ['october', 'اکتبر', '🔟'], ['november', 'نوامبر', '🔢'], ['december', 'دسامبر', '🎄']
    ] },
    { id: 'places', title: 'Places', fa: 'مکان‌های شهر', icon: '🏙️', color: '#5E8C6A', soft: '#EAF5ED', words: [
      ['city', 'شهر', '🏙️'], ['town', 'شهرک', '🏘️'], ['village', 'روستا', '🏡'], ['street', 'خیابان', '🛣️'], ['road', 'جاده', '🛣️'],
      ['park', 'پارک', '🏞️'], ['hospital', 'بیمارستان', '🏥'], ['bank', 'بانک', '🏦'], ['shop', 'مغازه', '🏪'], ['store', 'فروشگاه', '🏬'],
      ['supermarket', 'سوپرمارکت', '🛒'], ['market', 'بازار', '🛒'], ['museum', 'موزه', '🏛️'], ['cinema', 'سینما', '🎬'], ['restaurant', 'رستوران', '🍽️'],
      ['cafe', 'کافه', '☕'], ['bakery', 'نانوایی', '🥖'], ['pharmacy', 'داروخانه', '💊'], ['playground', 'زمین بازی', '🛝'], ['stadium', 'ورزشگاه', '🏟️'],
      ['zoo', 'باغ‌وحش', '🦁'], ['farm', 'مزرعه', '🚜'], ['square', 'میدان', '⬜'], ['corner', 'گوشه', '📐'], ['building', 'ساختمان', '🏢'],
      ['office', 'دفتر کار', '🏢'], ['factory', 'کارخانه', '🏭'], ['tower', 'برج', '🗼'], ['castle', 'قلعه', '🏰'], ['fountain', 'فواره', '⛲'],
      ['bridge', 'پل', '🌉'], ['airport', 'فرودگاه', '🛫'], ['station', 'ایستگاه', '🚉'], ['hotel', 'هتل', '🏨'], ['mosque', 'مسجد', '🕌'],
      ['parking', 'پارکینگ', '🅿️']
    ] },
    { id: 'toys', title: 'Toys & Games', fa: 'اسباب‌بازی و بازی', icon: '🧸', color: '#E08A3C', soft: '#FFF0E4', words: [
      ['toy', 'اسباب‌بازی', '🧸'], ['doll', 'عروسک', '🪆'], ['ball', 'توپ', '⚽'], ['balloon', 'بادکنک', '🎈'], ['robot', 'ربات', '🤖'],
      ['puzzle', 'پازل', '🧩'], ['blocks', 'بلوک‌ها', '🧱'], ['marble', 'تیله', '🔮'], ['kite', 'بادبادک', '🪁'], ['puppet', 'عروسک خیمه‌شب‌بازی', '🎭'],
      ['swing', 'تاب', '🛝'], ['slide', 'سرسره', '🛝'], ['sandbox', 'جعبه شن', '🏖️'], ['bubble', 'حباب', '🫧'], ['chess', 'شطرنج', '♟️', 'I play chess with my dad.'],
      ['teddy', 'خرس عروسکی', '🧸'], ['dice', 'تاس', '🎲'], ['cards', 'کارت بازی', '🃏'], ['domino', 'دومینو', '🎲'], ['tag', 'بازی تعقیب', '🏃', 'We play tag in the park.'],
      ['hopscotch', 'لی‌لی', '🦵', 'We play hopscotch outside.'], ['boomerang', 'بومرنگ', '🪃'], ['slingshot', 'تیرکمان', '🎯'], ['top', 'فرفره', '🌀'],
      ['kaleidoscope', 'کالیدوسکوپ', '🔭']
    ] }
  ]);
})();
