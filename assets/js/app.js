
/* ==== assets/js/data/reading.js ==== */
/* داده‌های آموزشی خواندن — کاملاً جدا از منطق نمایش */
(function () {
  'use strict';
  window.EA_DATA = window.EA_DATA || {};

  EA_DATA.letters = [
    { id: 's', lower: 's', upper: 'S', word: 'sun', emoji: '☀️', fa: 'خورشید', tip: 'زبانت را پشت دندان‌ها بگذار و هوا را رد کن: «سسس»، مثل مار.', more: [['snake', '🐍'], ['sock', '🧦'], ['star', '⭐'], ['six', '6️⃣']] },
    { id: 'a', lower: 'a', upper: 'A', word: 'apple', emoji: '🍎', fa: 'سیب', tip: 'دهانت را باز کن و صدای کوتاه «اَ» بده: apple.', more: [['ant', '🐜'], ['axe', '🪓'], ['arm', '💪'], ['add', '➕']] },
    { id: 't', lower: 't', upper: 'T', word: 'tree', emoji: '🌳', fa: 'درخت', tip: 'نوک زبانت را پشت دندان‌های بالا بزن: «ت»!', more: [['top', '🔝'], ['toy', '🧸'], ['tent', '⛺'], ['tiger', '🐯']] },
    { id: 'p', lower: 'p', upper: 'P', word: 'pig', emoji: '🐷', fa: 'خوک', tip: 'لب‌هایت را ببند و با یک فشار کوچک باز کن: «پ»!', more: [['pan', '🍳'], ['pen', '🖊️'], ['panda', '🐼'], ['pizza', '🍕']] },
    { id: 'i', lower: 'i', upper: 'I', word: 'insect', emoji: '🐛', fa: 'حشره', tip: 'دهانت را کمی باز کن و صدای کوتاه «ای» بده: insect.', more: [['igloo', '🧊'], ['ink', '🖋️'], ['ill', '🤒'], ['in', '📥']] },
    { id: 'n', lower: 'n', upper: 'N', word: 'net', emoji: '🥅', fa: 'تور', tip: 'نوک زبانت پشت دندان‌ها باشد و صدا از بینی بیاید: «ن»!', more: [['nut', '🥜'], ['nose', '👃'], ['nest', '🪹'], ['nine', '9️⃣']] },
    { id: 'm', lower: 'm', upper: 'M', word: 'mouse', emoji: '🐭', fa: 'موش', tip: 'لب‌هایت را ببند و از بینی صدا بده: «ممم»!', more: [['map', '🗺️'], ['moon', '🌙'], ['milk', '🥛'], ['monkey', '🐒']] },
    { id: 'd', lower: 'd', upper: 'D', word: 'dog', emoji: '🐶', fa: 'سگ', tip: 'مثل «ت» است، ولی گلویت می‌لرزد: «د»!', more: [['duck', '🦆'], ['door', '🚪'], ['desk', '🪑'], ['drum', '🥁']] },
    { id: 'g', lower: 'g', upper: 'G', word: 'goat', emoji: '🐐', fa: 'بز', tip: 'صدا از ته گلو می‌آید: «گ»!', more: [['grape', '🍇'], ['green', '🟢'], ['gift', '🎁'], ['garden', '🏡']] },
    { id: 'o', lower: 'o', upper: 'O', word: 'octopus', emoji: '🐙', fa: 'هشت‌پا', tip: 'دهانت را گرد کن و صدای کوتاه «آ» بده: octopus.', more: [['orange', '🍊'], ['ox', '🐂'], ['on', '🔛'], ['off', '⏹️']] },
    { id: 'c', lower: 'c', upper: 'C', word: 'cat', emoji: '🐈', fa: 'گربه', tip: 'صدای «ک» از ته گلو: cat.', more: [['cup', '☕'], ['cow', '🐄'], ['car', '🚗'], ['cake', '🎂']] },
    { id: 'k', lower: 'k', upper: 'K', word: 'kite', emoji: '🪁', fa: 'بادبادک', tip: 'این حرف هم صدای «ک» می‌دهد: kite.', more: [['key', '🔑'], ['king', '👑'], ['kid', '🧒'], ['koala', '🐨']] },
    { id: 'e', lower: 'e', upper: 'E', word: 'egg', emoji: '🥚', fa: 'تخم‌مرغ', tip: 'دهانت را کمی باز کن و صدای کوتاه «اِ» بده: egg.', more: [['elf', '🧝'], ['end', '🔚'], ['elephant', '🐘'], ['elbow', '💪']] },
    { id: 'u', lower: 'u', upper: 'U', word: 'umbrella', emoji: '☂️', fa: 'چتر', tip: 'دهانت نیمه‌باز و لب‌هایت کمی جلو: «اَ» کوتاه، مثل umbrella.', more: [['up', '⬆️'], ['under', '👇'], ['uncle', '👨'], ['bus', '🚌']] },
    { id: 'r', lower: 'r', upper: 'R', word: 'rainbow', emoji: '🌈', fa: 'رنگین‌کمان', tip: 'زبانت را بالا ببر و غرغر کن: «ررر»!', more: [['rain', '🌧️'], ['ring', '💍'], ['robot', '🤖'], ['rocket', '🚀']] },
    { id: 'h', lower: 'h', upper: 'H', word: 'hat', emoji: '🎩', fa: 'کلاه', tip: 'مثل بخاری که از دهانت بیرون می‌آید: «هَه»!', more: [['hen', '🐔'], ['hill', '⛰️'], ['house', '🏠'], ['hand', '✋']] },
    { id: 'b', lower: 'b', upper: 'B', word: 'ball', emoji: '⚽', fa: 'توپ', tip: 'لب‌هایت را ببند و با صدا باز کن: «ب»!', more: [['bus', '🚌'], ['bed', '🛏️'], ['bear', '🐻'], ['banana', '🍌']] },
    { id: 'f', lower: 'f', upper: 'F', word: 'fish', emoji: '🐟', fa: 'ماهی', tip: 'دندان بالا را روی لب پایین بگذار و هوا را رد کن: «ف»!', more: [['fox', '🦊'], ['frog', '🐸'], ['food', '🍔'], ['flower', '🌸']] },
    { id: 'l', lower: 'l', upper: 'L', word: 'lion', emoji: '🦁', fa: 'شیر', tip: 'نوک زبانت پشت دندان‌ها باشد: «للل»!', more: [['leaf', '🍃'], ['leg', '🦵'], ['lamp', '💡'], ['lemon', '🍋']] },
    { id: 'j', lower: 'j', upper: 'J', word: 'jam', emoji: '🍯', fa: 'مربا', tip: 'صدای «ج» را از بالا و عقب دهان بساز: jam.', more: [['jug', '🫗'], ['jet', '✈️'], ['juice', '🧃'], ['jacket', '🧥']] },
    { id: 'v', lower: 'v', upper: 'V', word: 'van', emoji: '🚐', fa: 'ون', tip: 'دندان بالا روی لب پایین و لب پایینت می‌لرزد: «و»!', more: [['vet', '👩‍⚕️'], ['violin', '🎻'], ['vase', '🏺'], ['volcano', '🌋']] },
    { id: 'w', lower: 'w', upper: 'W', word: 'whale', emoji: '🐋', fa: 'نهنگ', tip: 'لب‌هایت را گرد کن: «ووو»!', more: [['web', '🕸️'], ['water', '💧'], ['window', '🪟'], ['wolf', '🐺']] },
    { id: 'x', lower: 'x', upper: 'X', word: 'fox', emoji: '🦊', fa: 'روباه', tip: 'حرف x صدای «ک+س» می‌دهد: fox.', more: [['box', '📦'], ['six', '6️⃣'], ['mix', '🔀'], ['fix', '🔧']] },
    { id: 'y', lower: 'y', upper: 'Y', word: 'yak', emoji: '🐂', fa: 'یاک', tip: 'صدای «ی»: yak.', more: [['yes', '✅'], ['yarn', '🧶'], ['yellow', '🟡'], ['yummy', '😋']] },
    { id: 'z', lower: 'z', upper: 'Z', word: 'zebra', emoji: '🦓', fa: 'گورخر', tip: 'مثل «س» است ولی زبانت می‌لرزد: «ززز»!', more: [['zip', '🤐'], ['zoo', '🦁'], ['zero', '0️⃣'], ['zigzag', '⚡']] },
    { id: 'q', lower: 'q', upper: 'Q', word: 'queen', emoji: '👸', fa: 'ملکه', tip: 'حرف q تقریباً همیشه با u می‌آید: «کو»!', more: [['quiz', '📝'], ['quick', '⚡'], ['quiet', '🤫'], ['question', '❓']] }
  ];

  EA_DATA.digraphs = [
    { id: 'sh', display: 'sh', sound: 'صدای «ش»', tip: 'مثل وقتی می‌گویی ساکت باش: shhh!', word: 'ship', emoji: '🚢', fa: 'کشتی', words: ['ship', 'shop', 'shell', 'fish', 'shoe', 'sheep', 'wash', 'wish', 'brush', 'shirt', 'shoes', 'short'], example: 'She sees a big ship.' },
    { id: 'ch', display: 'ch', sound: 'صدای «چ»', tip: 'زبانت را بالا و عقب ببر: ch.', word: 'chair', emoji: '🪑', fa: 'صندلی', words: ['chair', 'cheese', 'lunch', 'teacher', 'chicken', 'peach', 'child', 'much', 'catch', 'beach', 'chocolate', 'cherry'], example: 'The child sits on the chair.' },
    { id: 'th', display: 'th', sound: 'زبان بین دو دندان', tip: 'نوک زبانت را کمی بین دندان‌ها بگذار: th.', word: 'three', emoji: '3️⃣', fa: 'سه', words: ['the', 'this', 'that', 'think', 'three', 'bath', 'then', 'them', 'they', 'there', 'mother', 'father', 'brother', 'thank'], example: 'I think this is three.' },
    { id: 'wh', display: 'wh', sound: 'صدای «و»', tip: 'در بعضی کلمه‌ها h بی‌صداست: wh = «و»!', word: 'whale', emoji: '🐋', fa: 'نهنگ', words: ['what', 'when', 'where', 'why', 'white', 'wheel', 'who', 'whisper', 'whistle', 'whole'], example: 'Where is the white whale?' },
    { id: 'ck', display: 'ck', sound: 'صدای «ک» در پایان کلمه', tip: 'بعد از صدای کوتاه، «ک» آخر اغلب ck نوشته می‌شود: duck.', word: 'duck', emoji: '🦆', fa: 'اردک', words: ['duck', 'back', 'sock', 'neck', 'truck', 'ticket', 'clock', 'kick', 'black', 'pick', 'pack', 'pocket', 'bucket', 'jacket'], example: 'The duck is in the truck.' },
    { id: 'oo', display: 'oo', sound: 'صدای بلند «او»', tip: 'لب‌هایت را گرد کن: «اووو»، مثل moon.', word: 'moon', emoji: '🌙', fa: 'ماه', words: ['moon', 'food', 'school', 'cool', 'zoo', 'spoon', 'book', 'look', 'good', 'foot', 'cook', 'pool', 'room', 'door'], example: 'The moon is over the school.' },
    { id: 'ee', display: 'ee', sound: 'صدای بلند «ای»', tip: 'لب‌هایت را بکش: «اییی»، مثل tree.', word: 'tree', emoji: '🌳', fa: 'درخت', words: ['tree', 'see', 'bee', 'green', 'sleep', 'three', 'feet', 'seed', 'need', 'keep', 'queen', 'sweet', 'street'], example: 'I see a bee in the tree.' },
    { id: 'ea', display: 'ea', sound: 'صدای بلند «ای»', tip: 'این هم مثل ee صدای «ای» می‌دهد: sea.', word: 'sea', emoji: '🌊', fa: 'دریا', words: ['eat', 'read', 'sea', 'tea', 'beach', 'clean', 'meat', 'seat', 'team', 'leaf', 'dream', 'please', 'teacher', 'weather'], example: 'I eat and read by the sea.' },
    { id: 'ai', display: 'ai', sound: 'صدای بلند «ای»', tip: 'ai در وسط کلمه می‌آید: rain.', word: 'rain', emoji: '🌧️', fa: 'باران', words: ['rain', 'train', 'wait', 'tail', 'paint', 'sail', 'mail', 'nail', 'pair', 'chair', 'brain', 'play', 'day', 'today'], example: 'Wait for the train in the rain.' },
    { id: 'ou', display: 'ou / ow', sound: 'صدای «اَو»', tip: 'ou و ow در این کلمه‌ها صدای «اَو» می‌دهند: house, cow.', word: 'house', emoji: '🏠', fa: 'خانه', words: ['house', 'mouse', 'cloud', 'cow', 'town', 'brown', 'round', 'sound', 'found', 'down', 'shout', 'flower', 'clown', 'crown'], example: 'The mouse ran out of the house.' },
    { id: 'igh', display: 'igh', sound: 'صدای بلند «آی»', tip: 'در light حرف‌های gh صدایی ندارند: igh = «آی».', word: 'light', emoji: '💡', fa: 'نور', words: ['night', 'light', 'right', 'high', 'bright', 'sight', 'might', 'fight', 'tight', 'tonight', 'knight'], example: 'The bright light is on at night.' },
    { id: 'ph', display: 'ph', sound: 'صدای «ف»', tip: 'ph هم صدای «ف» می‌دهد: phone.', word: 'phone', emoji: '📱', fa: 'تلفن', words: ['phone', 'photo', 'elephant', 'dolphin', 'alphabet', 'graph', 'trophy', 'nephew', 'phrase'], example: 'I took a photo of the elephant.' },
    { id: 'er', display: 'er / ur / ir', sound: 'صدای «اِر»', tip: 'er، ur و ir اغلب یک صدا دارند: teacher, nurse, bird.', word: 'teacher', emoji: '👩‍🏫', fa: 'معلم', words: ['teacher', 'nurse', 'bird', 'turn', 'hurt', 'dinner', 'water', 'mother', 'father', 'sister', 'brother', 'butter', 'winter', 'summer', 'purple', 'garden', 'shirt', 'girl', 'skirt', 'first', 'third'], example: 'The nurse helps the teacher.' },
    { id: 'oi', display: 'oi / oy', sound: 'صدای «اوی»', tip: 'oi در وسط و oy در پایان کلمه می‌آید: coin, boy.', word: 'coin', emoji: '🪙', fa: 'سکه', words: ['coin', 'oil', 'join', 'boy', 'toy', 'enjoy', 'point', 'noise', 'voice', 'spoil', 'choice', 'joy', 'royal'], example: 'The boy found a gold coin.' },
    { id: 'ar', display: 'ar', sound: 'صدای «آر»', tip: 'ar صدای کشیده «آر» می‌دهد: star.', word: 'star', emoji: '⭐', fa: 'ستاره', words: ['car', 'star', 'park', 'farm', 'dark', 'garden', 'arm', 'art', 'card', 'hard', 'yard', 'march', 'shark', 'bark', 'start', 'party'], example: 'The star is in the dark park.' },
    { id: 'or', display: 'or', sound: 'صدای «اور»', tip: 'or صدای «اور» می‌دهد: fork.', word: 'fork', emoji: '🍴', fa: 'چنگال', words: ['fork', 'corn', 'horn', 'horse', 'short', 'sport', 'born', 'cord', 'pork', 'storm', 'story', 'morning', 'orange', 'doctor', 'actor', 'mirror'], example: 'The horse can run in the sport.' },
    { id: 'ng', display: 'ng', sound: 'صدای «نگ»', tip: 'ng از ته گلو می‌آید: ring.', word: 'ring', emoji: '💍', fa: 'انگشتر', words: ['ring', 'sing', 'king', 'song', 'long', 'strong', 'wing', 'swing', 'thing', 'bring', 'spring', 'morning', 'evening'], example: 'The king can sing a song.' },
    { id: 'wa', display: 'aw / au', sound: 'صدای «او»', tip: 'aw و au صدای «او» می‌دهند: saw, sauce.', word: 'saw', emoji: '🪚', fa: 'دید (گذشته)', words: ['saw', 'draw', 'straw', 'paw', 'August', 'sauce', 'law', 'raw', 'yawn', 'lawn', 'claw', 'dawn', 'author', 'autumn', 'because', 'pause'], example: 'I saw him draw a straw.' },
    { id: 'tion', display: 'tion', sound: 'صدای «شِن»', tip: 'در پایان کلمه‌های بلند، tion صدای «شِن» می‌دهد: station.', word: 'station', emoji: '🚉', fa: 'ایستگاه', words: ['station', 'question', 'action', 'vacation', 'nation', 'invitation', 'direction', 'collection', 'attention', 'fraction', 'section'], example: 'The train is at the station.' }
  ];

  /* ترکیب صداها: هر کلمه به صداهای سازنده‌اش شکسته شده است */
  EA_DATA.blendWords = [
    { w: 'sat', s: ['s', 'a', 't'], fa: 'نشست', emoji: '🧎' },
    { w: 'cap', s: ['c', 'a', 'p'], fa: 'کلاه لبه‌دار', emoji: '🧢' },
    { w: 'tap', s: ['t', 'a', 'p'], fa: 'ضربه زدن', emoji: '👆' },
    { w: 'pin', s: ['p', 'i', 'n'], fa: 'سنجاق', emoji: '📌' },
    { w: 'sip', s: ['s', 'i', 'p'], fa: 'جرعه جرعه نوشیدن', emoji: '🥤' },
    { w: 'nap', s: ['n', 'a', 'p'], fa: 'چرت', emoji: '😴' },
    { w: 'map', s: ['m', 'a', 'p'], fa: 'نقشه', emoji: '🗺️' },
    { w: 'dad', s: ['d', 'a', 'd'], fa: 'بابا', emoji: '👨' },
    { w: 'pot', s: ['p', 'o', 't'], fa: 'قابلمه', emoji: '🍲' },
    { w: 'hot', s: ['h', 'o', 't'], fa: 'داغ', emoji: '🔥' },
    { w: 'run', s: ['r', 'u', 'n'], fa: 'دویدن', emoji: '🏃' },
    { w: 'sun', s: ['s', 'u', 'n'], fa: 'خورشید', emoji: '☀️' },
    { w: 'get', s: ['g', 'e', 't'], fa: 'گرفتن', emoji: '📥' }, { w: 'let', s: ['l', 'e', 't'], fa: 'اجازه دادن', emoji: '🙌' },
    { w: 'wet', s: ['w', 'e', 't'], fa: 'خیس', emoji: '💦' }, { w: 'set', s: ['s', 'e', 't'], fa: 'گذاشتن', emoji: '🧩' },
    { w: 'men', s: ['m', 'e', 'n'], fa: 'مردها', emoji: '👨‍👨' }, { w: 'leg', s: ['l', 'e', 'g'], fa: 'پا', emoji: '🦵' },
    { w: 'web', s: ['w', 'e', 'b'], fa: 'تار', emoji: '🕸️' }, { w: 'kid', s: ['k', 'i', 'd'], fa: 'بچه', emoji: '🧒' },
    { w: 'lid', s: ['l', 'i', 'd'], fa: 'درب', emoji: '🫙' }, { w: 'tin', s: ['t', 'i', 'n'], fa: 'قوطی', emoji: '🥫' },
    { w: 'win', s: ['w', 'i', 'n'], fa: 'بردن', emoji: '🏆' }, { w: 'bit', s: ['b', 'i', 't'], fa: 'تکه', emoji: '🍪' },
    { w: 'fit', s: ['f', 'i', 't'], fa: 'اندازه بودن', emoji: '👕' }, { w: 'kit', s: ['k', 'i', 't'], fa: 'جعبه ابزار', emoji: '🧰' },
    { w: 'mix', s: ['m', 'i', 'x'], fa: 'ترکیب کردن', emoji: '🔀' }, { w: 'six', s: ['s', 'i', 'x'], fa: 'شش', emoji: '6️⃣' },
    { w: 'fix', s: ['f', 'i', 'x'], fa: 'تعمیر کردن', emoji: '🔧' }, { w: 'zip', s: ['z', 'i', 'p'], fa: 'زیپ', emoji: '🤐' },
    { w: 'tip', s: ['t', 'i', 'p'], fa: 'نوک', emoji: '👆' }, { w: 'dip', s: ['d', 'i', 'p'], fa: 'فرو بردن', emoji: '🥣' },
    { w: 'rip', s: ['r', 'i', 'p'], fa: 'پاره کردن', emoji: '🩹' }, { w: 'rod', s: ['r', 'o', 'd'], fa: 'چوب ماهیگیری', emoji: '🎣' },
    { w: 'nod', s: ['n', 'o', 'd'], fa: 'سر تکان دادن', emoji: '🙂' }, { w: 'cot', s: ['c', 'o', 't'], fa: 'تخت کوچک', emoji: '🛏️' },
    { w: 'dot', s: ['d', 'o', 't'], fa: 'نقطه', emoji: '⚫' }, { w: 'jog', s: ['j', 'o', 'g'], fa: 'دویدن آرام', emoji: '🏃' },
    { w: 'fog', s: ['f', 'o', 'g'], fa: 'مه', emoji: '🌫️' }, { w: 'hog', s: ['h', 'o', 'g'], fa: 'خوک بزرگ', emoji: '🐗' },
    { w: 'cub', s: ['c', 'u', 'b'], fa: 'توله', emoji: '🐻' }, { w: 'tub', s: ['t', 'u', 'b'], fa: 'وان', emoji: '🛁' },
    { w: 'rub', s: ['r', 'u', 'b'], fa: 'مالیدن', emoji: '🧴' }, { w: 'mud', s: ['m', 'u', 'd'], fa: 'گِل', emoji: '🟤' },
    { w: 'gum', s: ['g', 'u', 'm'], fa: 'آدامس', emoji: '🍬' }, { w: 'hum', s: ['h', 'u', 'm'], fa: 'زیر لب آواز خواندن', emoji: '🎵' },
    { w: 'sum', s: ['s', 'u', 'm'], fa: 'جمع', emoji: '➕' },     { w: 'bun', s: ['b', 'u', 'n'], fa: 'نان گرد', emoji: '🥯' }, { w: 'fun', s: ['f', 'u', 'n'], fa: 'تفریح', emoji: '🎉' },
    { w: 'pup', s: ['p', 'u', 'p'], fa: 'توله سگ', emoji: '🐶' }, { w: 'cut', s: ['c', 'u', 't'], fa: 'بریدن', emoji: '✂️' },
    { w: 'nut', s: ['n', 'u', 't'], fa: 'آجیل', emoji: '🥜' }, { w: 'hut', s: ['h', 'u', 't'], fa: 'کلبه', emoji: '🛖' },
    { w: 'put', s: ['p', 'u', 't'], fa: 'گذاشتن', emoji: '📦' }, { w: 'bag', s: ['b', 'a', 'g'], fa: 'کیف', emoji: '👝' },
    { w: 'tag', s: ['t', 'a', 'g'], fa: 'برچسب', emoji: '🏷️' }, { w: 'wag', s: ['w', 'a', 'g'], fa: 'دم تکان دادن', emoji: '🐕' },
    { w: 'pad', s: ['p', 'a', 'd'], fa: 'دفترچه', emoji: '📝' }, { w: 'mad', s: ['m', 'a', 'd'], fa: 'عصبانی', emoji: '😡' },
    { w: 'sad', s: ['s', 'a', 'd'], fa: 'غمگین', emoji: '😢' }, { w: 'cab', s: ['c', 'a', 'b'], fa: 'تاکسی', emoji: '🚕' },
    { w: 'ham', s: ['h', 'a', 'm'], fa: 'ژامبون', emoji: '🍖' }, { w: 'jar', s: ['j', 'a', 'r'], fa: 'شیشه', emoji: '🫙' },
    { w: 'bar', s: ['b', 'a', 'r'], fa: 'شکلات', emoji: '🍫' }
  ];

  /* کلمات کوتاه CVC، دسته‌بندی‌شده بر اساس خانواده آوایی */
  EA_DATA.cvcWords = [
    { w: 'bat', s: ['b', 'a', 't'], fa: 'خفاش', emoji: '🦇' }, { w: 'cat', s: ['c', 'a', 't'], fa: 'گربه', emoji: '🐈' },
    { w: 'hat', s: ['h', 'a', 't'], fa: 'کلاه', emoji: '🎩' }, { w: 'mat', s: ['m', 'a', 't'], fa: 'زیرانداز', emoji: '🧶' },
    { w: 'rat', s: ['r', 'a', 't'], fa: 'موش', emoji: '🐀' }, { w: 'man', s: ['m', 'a', 'n'], fa: 'مرد', emoji: '👨' },
    { w: 'pan', s: ['p', 'a', 'n'], fa: 'ماهیتابه', emoji: '🍳' }, { w: 'fan', s: ['f', 'a', 'n'], fa: 'پنکه', emoji: '🪭' },
    { w: 'can', s: ['c', 'a', 'n'], fa: 'می‌تواند', emoji: '💪' }, { w: 'van', s: ['v', 'a', 'n'], fa: 'ون', emoji: '🚐' },
    { w: 'bed', s: ['b', 'e', 'd'], fa: 'تخت‌خواب', emoji: '🛏️' }, { w: 'red', s: ['r', 'e', 'd'], fa: 'قرمز', emoji: '🔴' },
    { w: 'hen', s: ['h', 'e', 'n'], fa: 'مرغ', emoji: '🐔' }, { w: 'pen', s: ['p', 'e', 'n'], fa: 'خودکار', emoji: '🖊️' },
    { w: 'ten', s: ['t', 'e', 'n'], fa: 'ده', emoji: '🔟' }, { w: 'net', s: ['n', 'e', 't'], fa: 'تور', emoji: '🥅' },
    { w: 'jet', s: ['j', 'e', 't'], fa: 'جت', emoji: '✈️' }, { w: 'pet', s: ['p', 'e', 't'], fa: 'حیوان خانگی', emoji: '🐕' },
    { w: 'pig', s: ['p', 'i', 'g'], fa: 'خوک', emoji: '🐷' }, { w: 'big', s: ['b', 'i', 'g'], fa: 'بزرگ', emoji: '🔵' },
    { w: 'dig', s: ['d', 'i', 'g'], fa: 'کندن', emoji: '⛏️' }, { w: 'sit', s: ['s', 'i', 't'], fa: 'نشستن', emoji: '🪑' },
    { w: 'hit', s: ['h', 'i', 't'], fa: 'زدن', emoji: '👊' }, { w: 'lip', s: ['l', 'i', 'p'], fa: 'لب', emoji: '👄' },
    { w: 'dog', s: ['d', 'o', 'g'], fa: 'سگ', emoji: '🐶' }, { w: 'log', s: ['l', 'o', 'g'], fa: 'تنه درخت', emoji: '🪵' },
    { w: 'hop', s: ['h', 'o', 'p'], fa: 'پریدن', emoji: '🐰' }, { w: 'top', s: ['t', 'o', 'p'], fa: 'بالا', emoji: '🔝' },
    { w: 'mop', s: ['m', 'o', 'p'], fa: 'تی', emoji: '🧹' }, { w: 'box', s: ['b', 'o', 'x'], fa: 'جعبه', emoji: '📦' },
    { w: 'fox', s: ['f', 'o', 'x'], fa: 'روباه', emoji: '🦊' }, { w: 'bus', s: ['b', 'u', 's'], fa: 'اتوبوس', emoji: '🚌' },
    { w: 'cup', s: ['c', 'u', 'p'], fa: 'فنجان', emoji: '☕' }, { w: 'bug', s: ['b', 'u', 'g'], fa: 'حشره', emoji: '🐛' },
    { w: 'hug', s: ['h', 'u', 'g'], fa: 'بغل', emoji: '🤗' }, { w: 'jug', s: ['j', 'u', 'g'], fa: 'پارچ', emoji: '🫗' },
    { w: 'fat', s: ['f', 'a', 't'], fa: 'چاق', emoji: '🐖' }, { w: 'pat', s: ['p', 'a', 't'], fa: 'نوازش کردن', emoji: '🤚' },
    { w: 'ran', s: ['r', 'a', 'n'], fa: 'دوید', emoji: '🏃' }, { w: 'bad', s: ['b', 'a', 'd'], fa: 'بد', emoji: '👎' },
    { w: 'dad', s: ['d', 'a', 'd'], fa: 'بابا', emoji: '👨' }, { w: 'rag', s: ['r', 'a', 'g'], fa: 'پارچه', emoji: '🧻' },
    { w: 'dam', s: ['d', 'a', 'm'], fa: 'سد', emoji: '🚧' }, { w: 'yam', s: ['y', 'a', 'm'], fa: 'سیب‌زمینی شیرین', emoji: '🍠' },
    { w: 'car', s: ['c', 'a', 'r'], fa: 'ماشین', emoji: '🚗' }, { w: 'far', s: ['f', 'a', 'r'], fa: 'دور', emoji: '🏞️' },
    { w: 'fed', s: ['f', 'e', 'd'], fa: 'غذا داد', emoji: '🍽️' }, { w: 'den', s: ['d', 'e', 'n'], fa: 'لانه', emoji: '🦊' },
    { w: 'wig', s: ['w', 'i', 'g'], fa: 'کلاه گیس', emoji: '💇' }, { w: 'bin', s: ['b', 'i', 'n'], fa: 'سطل زباله', emoji: '🗑️' },
    { w: 'fin', s: ['f', 'i', 'n'], fa: 'باله', emoji: '🐟' }, { w: 'pin', s: ['p', 'i', 'n'], fa: 'سنجاق', emoji: '📌' },
    { w: 'lit', s: ['l', 'i', 't'], fa: 'روشن', emoji: '💡' }, { w: 'pit', s: ['p', 'i', 't'], fa: 'گودال', emoji: '🕳️' },
    { w: 'pop', s: ['p', 'o', 'p'], fa: 'صدای ترکیدن', emoji: '🎈' }, { w: 'not', s: ['n', 'o', 't'], fa: 'نه', emoji: '🚫' },
    { w: 'bud', s: ['b', 'u', 'd'], fa: 'جوانه', emoji: '🌱' }, { w: 'dug', s: ['d', 'u', 'g'], fa: 'کند', emoji: '⛏️' },
    { w: 'mug', s: ['m', 'u', 'g'], fa: 'لیوان بزرگ', emoji: '🍵' }, { w: 'rug', s: ['r', 'u', 'g'], fa: 'فرش', emoji: '🧶' },
    { w: 'tug', s: ['t', 'u', 'g'], fa: 'کشیدن', emoji: '🪢' }, { w: 'yum', s: ['y', 'u', 'm'], fa: 'خوشمزه', emoji: '😋' },
    { w: 'but', s: ['b', 'u', 't'], fa: 'اما', emoji: '↔️' }, { w: 'lab', s: ['l', 'a', 'b'], fa: 'آزمایشگاه', emoji: '🧪' },
    { w: 'rap', s: ['r', 'a', 'p'], fa: 'ضربه زدن', emoji: '🎤' }, { w: 'gas', s: ['g', 'a', 's'], fa: 'بنزین', emoji: '⛽' },
    { w: 'peg', s: ['p', 'e', 'g'], fa: 'میخ چوبی', emoji: '📌' }, { w: 'beg', s: ['b', 'e', 'g'], fa: 'التماس کردن', emoji: '🥺' },
    { w: 'gem', s: ['g', 'e', 'm'], fa: 'جواهر', emoji: '💎' }, { w: 'dim', s: ['d', 'i', 'm'], fa: 'کم‌نور', emoji: '🔅' },
    { w: 'him', s: ['h', 'i', 'm'], fa: 'او را', emoji: '👦' }, { w: 'job', s: ['j', 'o', 'b'], fa: 'شغل', emoji: '💼' },
    { w: 'sob', s: ['s', 'o', 'b'], fa: 'هق‌هق کردن', emoji: '😭' }, { w: 'cod', s: ['c', 'o', 'd'], fa: 'ماهی روغن', emoji: '🐟' },
    { w: 'pod', s: ['p', 'o', 'd'], fa: 'غلاف نخود', emoji: '🫛' }, { w: 'cop', s: ['c', 'o', 'p'], fa: 'پلیس', emoji: '👮' },
    { w: 'mum', s: ['m', 'u', 'm'], fa: 'مامان', emoji: '👩' }
  ];

  EA_DATA.trickyWords = [
    { w: 'the', fa: 'حرف تعریف' }, { w: 'a', fa: 'یک' }, { w: 'I', fa: 'من' }, { w: 'no', fa: 'نه' },
    { w: 'go', fa: 'برو' }, { w: 'to', fa: 'به' }, { w: 'he', fa: 'او (مرد)' }, { w: 'she', fa: 'او (زن)' },
    { w: 'me', fa: 'من (مفعولی)' }, { w: 'we', fa: 'ما' }, { w: 'be', fa: 'بودن' }, { w: 'was', fa: 'بود' },
    { w: 'you', fa: 'تو' }, { w: 'they', fa: 'آن‌ها' }, { w: 'are', fa: 'هستند' }, { w: 'said', fa: 'گفت' },
    { w: 'has', fa: 'دارد' }, { w: 'his', fa: 'مال او' }, { w: 'her', fa: 'مال او (زن)' }, { w: 'have', fa: 'داشتن' },
    { w: 'like', fa: 'دوست داشتن' }, { w: 'so', fa: 'پس' }, { w: 'do', fa: 'انجام دادن' }, { w: 'come', fa: 'بیا' },
    { w: 'some', fa: 'بعضی' }, { w: 'were', fa: 'بودند' }, { w: 'there', fa: 'آنجا' }, { w: 'here', fa: 'اینجا' },
    { w: 'little', fa: 'کوچک' }, { w: 'one', fa: 'یک' }, { w: 'when', fa: 'وقتی' }, { w: 'what', fa: 'چه' },
    { w: 'who', fa: 'چه کسی' }, { w: 'out', fa: 'بیرون' }, { w: 'their', fa: 'مال آن‌ها' }, { w: 'your', fa: 'مال تو' },
    { w: 'could', fa: 'می‌توانست' }, { w: 'would', fa: 'می‌خواست' }, { w: 'should', fa: 'باید' }, { w: 'about', fa: 'درباره' },
    { w: 'many', fa: 'زیاد' }, { w: 'most', fa: 'بیشتر' }, { w: 'only', fa: 'فقط' }, { w: 'old', fa: 'قدیمی' },
    { w: 'after', fa: 'بعد از' }, { w: 'also', fa: 'همچنین' }, { w: 'back', fa: 'برگشت' }, { w: 'other', fa: 'دیگر' },
    { w: 'find', fa: 'پیدا کردن' }, { w: 'kind', fa: 'مهربان' }, { w: 'behind', fa: 'پشت سر' }, { w: 'want', fa: 'می‌خواهد' },
    { w: 'walk', fa: 'راه رفتن' }, { w: 'talk', fa: 'حرف زدن' }, { w: 'look', fa: 'نگاه کردن' }, { w: 'good', fa: 'خوب' },
    { w: 'school', fa: 'مدرسه' }, { w: 'where', fa: 'کجا' }, { w: 'which', fa: 'کدام' }, { w: 'why', fa: 'چرا' },
    { w: 'because', fa: 'چون' }, { w: 'people', fa: 'مردم' }, { w: 'again', fa: 'دوباره' }, { w: 'every', fa: 'هر' },
    { w: 'know', fa: 'می‌داند' }, { w: 'through', fa: 'از میان' }, { w: 'thought', fa: 'فکر کرد' }, { w: 'enough', fa: 'کافی' },
    { w: 'my', fa: 'مال من' }, { w: 'is', fa: 'هست' }, { w: 'it', fa: 'آن' }, { w: 'in', fa: 'داخل' },
    { w: 'on', fa: 'روی' }, { w: 'up', fa: 'بالا' }, { w: 'at', fa: 'در' }, { w: 'am', fa: 'هستم' },
    { w: 'an', fa: 'یک' }, { w: 'as', fa: 'مثل' }, { w: 'if', fa: 'اگر' }, { w: 'of', fa: 'از' },
    { w: 'or', fa: 'یا' }, { w: 'us', fa: 'ما را' }, { w: 'by', fa: 'با' }, { w: 'all', fa: 'همه' },
    { w: 'and', fa: 'و' }, { w: 'for', fa: 'برای' }, { w: 'not', fa: 'نه' }, { w: 'but', fa: 'اما' },
    { w: 'can', fa: 'می‌تواند' }, { w: 'did', fa: 'انجام داد' }, { w: 'had', fa: 'داشت' }, { w: 'him', fa: 'او را' },
    { w: 'its', fa: 'مال آن' }, { w: 'may', fa: 'ممکن است' }, { w: 'our', fa: 'مال ما' }, { w: 'own', fa: 'خود' },
    { w: 'put', fa: 'گذاشتن' }, { w: 'say', fa: 'گفتن' }, { w: 'see', fa: 'دیدن' }, { w: 'too', fa: 'همچنین' },
    { w: 'use', fa: 'استفاده کردن' }, { w: 'yes', fa: 'بله' }, { w: 'yet', fa: 'هنوز' }, { w: 'from', fa: 'از' },
    { w: 'into', fa: 'به داخل' }, { w: 'over', fa: 'روی' }, { w: 'under', fa: 'زیر' }, { w: 'around', fa: 'دور' },
    { w: 'away', fa: 'دور' }, { w: 'both', fa: 'هر دو' }, { w: 'each', fa: 'هر کدام' }, { w: 'even', fa: 'حتی' },
    { w: 'first', fa: 'اول' }, { w: 'found', fa: 'پیدا کرد' }, { w: 'gave', fa: 'داد' }, { w: 'goes', fa: 'می‌رود' },
    { w: 'going', fa: 'در حال رفتن' }, { w: 'great', fa: 'عالی' }, { w: 'house', fa: 'خانه' }, { w: 'just', fa: 'فقط' },
    { w: 'keep', fa: 'نگه داشتن' }, { w: 'large', fa: 'بزرگ' }, { w: 'learn', fa: 'یاد گرفتن' }, { w: 'left', fa: 'چپ' },
    { w: 'live', fa: 'زندگی کردن' }, { w: 'long', fa: 'بلند' }, { w: 'made', fa: 'ساخت' }, { w: 'make', fa: 'ساختن' },
    { w: 'might', fa: 'ممکن است' }, { w: 'more', fa: 'بیشتر' }, { w: 'move', fa: 'حرکت کردن' }, { w: 'much', fa: 'خیلی زیاد' },
    { w: 'must', fa: 'باید' }, { w: 'name', fa: 'نام' }, { w: 'near', fa: 'نزدیک' }, { w: 'need', fa: 'نیاز داشتن' },
    { w: 'never', fa: 'هرگز' }, { w: 'next', fa: 'بعدی' }, { w: 'night', fa: 'شب' }, { w: 'number', fa: 'عدد' },
    { w: 'often', fa: 'اغلب' }, { w: 'once', fa: 'یک بار' }, { w: 'open', fa: 'باز' }, { w: 'place', fa: 'جا' },
    { w: 'play', fa: 'بازی کردن' }, { w: 'point', fa: 'نقطه' }, { w: 'right', fa: 'درست' }, { w: 'round', fa: 'گرد' },
    { w: 'same', fa: 'یکسان' }, { w: 'second', fa: 'دوم' }, { w: 'seen', fa: 'دیده‌شده' }, { w: 'set', fa: 'گذاشتن' },
    { w: 'show', fa: 'نشان دادن' }, { w: 'small', fa: 'کوچک' }, { w: 'soon', fa: 'به‌زودی' }, { w: 'sound', fa: 'صدا' },
    { w: 'still', fa: 'هنوز' }, { w: 'story', fa: 'داستان' }, { w: 'study', fa: 'درس خواندن' }, { w: 'sure', fa: 'مطمئن' },
    { w: 'take', fa: 'برداشتن' }, { w: 'tell', fa: 'گفتن' }, { w: 'than', fa: 'از (مقایسه)' }, { w: 'that', fa: 'آن' },
    { w: 'them', fa: 'آن‌ها را' }, { w: 'then', fa: 'بعد' }, { w: 'thing', fa: 'چیز' }, { w: 'think', fa: 'فکر کردن' },
    { w: 'this', fa: 'این' }, { w: 'those', fa: 'آن‌ها' }, { w: 'three', fa: 'سه' }, { w: 'time', fa: 'زمان' },
    { w: 'today', fa: 'امروز' }, { w: 'together', fa: 'با هم' }, { w: 'told', fa: 'گفت' }, { w: 'took', fa: 'برد' },
    { w: 'turn', fa: 'چرخیدن' }, { w: 'until', fa: 'تا' }, { w: 'very', fa: 'خیلی' }, { w: 'warm', fa: 'گرم' },
    { w: 'watch', fa: 'تماشا کردن' }, { w: 'water', fa: 'آب' }, { w: 'way', fa: 'راه' }, { w: 'week', fa: 'هفته' },
    { w: 'well', fa: 'خوب' }, { w: 'went', fa: 'رفت' }, { w: 'while', fa: 'در حالی که' }, { w: 'white', fa: 'سفید' },
    { w: 'whole', fa: 'کامل' }, { w: 'will', fa: 'خواهد' }, { w: 'with', fa: 'با' }, { w: 'without', fa: 'بدون' },
    { w: 'woman', fa: 'زن' }, { w: 'word', fa: 'کلمه' }, { w: 'work', fa: 'کار کردن' }, { w: 'world', fa: 'جهان' },
    { w: 'write', fa: 'نوشتن' }, { w: 'year', fa: 'سال' }, { w: 'young', fa: 'جوان' }, { w: 'please', fa: 'لطفاً' },
    { w: 'thank', fa: 'تشکر کردن' }, { w: 'sorry', fa: 'متأسفم' }, { w: 'hello', fa: 'سلام' }, { w: 'goodbye', fa: 'خداحافظ' },
    { w: 'mother', fa: 'مادر' }, { w: 'father', fa: 'پدر' }, { w: 'sister', fa: 'خواهر' }, { w: 'brother', fa: 'برادر' },
    { w: 'family', fa: 'خانواده' }, { w: 'friend', fa: 'دوست' }, { w: 'happy', fa: 'خوشحال' }
  ];

  EA_DATA.phrases = [
    { id: 'p1', text: 'Good morning!', fa: 'صبح بخیر!', emoji: '🌅' },
    { id: 'p2', text: 'How are you?', fa: 'حالت چطور است؟', emoji: '🙂' },
    { id: 'p3', text: 'I am fine.', fa: 'خوبم.', emoji: '👌' },
    { id: 'p4', text: 'Thank you!', fa: 'ممنون!', emoji: '🙏' },
    { id: 'p5', text: 'You are welcome.', fa: 'خواهش می‌کنم.', emoji: '😊' },
    { id: 'p6', text: 'What is your name?', fa: 'اسم تو چیست؟', emoji: '❓' },
    { id: 'p7', text: 'My name is Sara.', fa: 'اسم من سارا است.', emoji: '👧' },
    { id: 'p8', text: 'Nice to meet you!', fa: 'از آشنایی با تو خوشحالم!', emoji: '🤝' },
    { id: 'p9', text: 'I like apples.', fa: 'من سیب دوست دارم.', emoji: '🍎' },
    { id: 'p10', text: 'I can run fast.', fa: 'من می‌توانم تند بدوم.', emoji: '🏃' },
    { id: 'p11', text: 'Look at the dog!', fa: 'به سگ نگاه کن!', emoji: '🐶' },
    { id: 'p12', text: 'Where is my bag?', fa: 'کیف من کجاست؟', emoji: '🎒' },
    { id: 'p13', text: 'It is under the bed.', fa: 'زیر تخت است.', emoji: '🛏️' },
    { id: 'p14', text: 'Let us go and play!', fa: 'بیا برویم بازی کنیم!', emoji: '⚽' },
    { id: 'p15', text: 'I am hungry.', fa: 'گرسنه‌ام.', emoji: '🍽️' },
    { id: 'p16', text: 'Help me, please.', fa: 'لطفاً به من کمک کن.', emoji: '🙋' },
    { id: 'p17', text: 'Be careful!', fa: 'مراقب باش!', emoji: '⚠️' },
    { id: 'p18', text: 'See you tomorrow!', fa: 'فردا می‌بینمت!', emoji: '👋' },
    { id: 'p19', text: 'Good night!', fa: 'شب بخیر!', emoji: '🌙' },
    { id: 'p20', text: 'Well done!', fa: 'آفرین!', emoji: '🌟' },
    { id: 'p21', text: 'Good afternoon!', fa: 'عصر بخیر!', emoji: '☀️' },
    { id: 'p22', text: 'Good evening!', fa: 'عصر بخیر!', emoji: '🌆' },
    { id: 'p23', text: 'What is your name?', fa: 'اسم تو چیست؟', emoji: '❓' },
    { id: 'p24', text: 'My name is Ali.', fa: 'اسم من علی است.', emoji: '🧒' },
    { id: 'p25', text: 'How old are you?', fa: 'چند سال داری؟', emoji: '🎂' },
    { id: 'p26', text: 'I am seven.', fa: 'هفت سال دارم.', emoji: '7️⃣' },
    { id: 'p27', text: 'What is this?', fa: 'این چیست؟', emoji: '🔍' },
    { id: 'p28', text: 'It is a book.', fa: 'این یک کتاب است.', emoji: '📖' },
    { id: 'p29', text: 'Where is my bag?', fa: 'کیفم کجاست؟', emoji: '🎒' },
    { id: 'p30', text: 'It is on the chair.', fa: 'روی صندلی است.', emoji: '🪑' },
    { id: 'p31', text: 'I am hungry.', fa: 'گرسنه‌ام.', emoji: '🍽️' },
    { id: 'p32', text: 'I want water.', fa: 'آب می‌خواهم.', emoji: '💧' },
    { id: 'p33', text: 'Help me, please.', fa: 'لطفاً کمکم کن.', emoji: '🙋' },
    { id: 'p34', text: 'Be careful!', fa: 'مراقب باش!', emoji: '⚠️' },
    { id: 'p35', text: 'Wash your hands.', fa: 'دست‌هایت را بشور.', emoji: '🧼' },
    { id: 'p36', text: 'Brush your teeth.', fa: 'دندان‌هایت را مسواک بزن.', emoji: '🪥' },
    { id: 'p37', text: 'Put on your shoes.', fa: 'کفش‌هایت را بپوش.', emoji: '👟' },
    { id: 'p38', text: 'Let us go!', fa: 'بیا برویم!', emoji: '🚶' },
    { id: 'p39', text: 'Wait for me!', fa: 'منتظرم باش!', emoji: '⏳' },
    { id: 'p40', text: 'Come here, please.', fa: 'لطفاً بیا اینجا.', emoji: '👋' },
    { id: 'p41', text: 'I love you.', fa: 'دوستت دارم.', emoji: '❤️' },
    { id: 'p42', text: 'I am sorry.', fa: 'متأسفم.', emoji: '😔' },
    { id: 'p43', text: 'That is fine.', fa: 'اشکالی ندارد.', emoji: '👌' },
    { id: 'p44', text: 'See you tomorrow.', fa: 'فردا می‌بینمت.', emoji: '👋' },
    { id: 'p45', text: 'Have a nice day!', fa: 'روز خوبی داشته باشی!', emoji: '🌞' },
    { id: 'p46', text: 'Happy birthday!', fa: 'تولدت مبارک!', emoji: '🎂' },
    { id: 'p47', text: 'Good luck!', fa: 'موفق باشی!', emoji: '🍀' },
    { id: 'p48', text: 'Excuse me.', fa: 'ببخشید.', emoji: '🙋' },
    { id: 'p49', text: 'How much is it?', fa: 'قیمتش چند است؟', emoji: '💰' },
    { id: 'p50', text: 'It is too hot.', fa: 'خیلی داغ است.', emoji: '🔥' },
    { id: 'p51', text: 'I feel happy.', fa: 'احساس خوشحالی می‌کنم.', emoji: '😊' },
    { id: 'p52', text: 'It is time to sleep.', fa: 'وقت خواب است.', emoji: '😴' },
    { id: 'p53', text: 'Let us read a book.', fa: 'بیا کتاب بخوانیم.', emoji: '📚' }
  ];

  EA_DATA.sentences = [
    { id: 's01', text: 'The cat sat on the mat.', fa: 'گربه روی زیرانداز نشست.', emoji: '🐈' },
    { id: 's02', text: 'A big red bus.', fa: 'یک اتوبوس بزرگ قرمز.', emoji: '🚌' },
    { id: 's03', text: 'I can see a dog.', fa: 'من یک سگ می‌بینم.', emoji: '🐶' },
    { id: 's04', text: 'The sun is hot.', fa: 'خورشید داغ است.', emoji: '☀️' },
    { id: 's05', text: 'She has a hat.', fa: 'او یک کلاه دارد.', emoji: '🎩' },
    { id: 's06', text: 'He can run fast.', fa: 'او می‌تواند تند بدود.', emoji: '🏃' },
    { id: 's07', text: 'The fish is in the pond.', fa: 'ماهی در برکه است.', emoji: '🐟' },
    { id: 's08', text: 'A fat pig is in the mud.', fa: 'یک خوک چاق در گل است.', emoji: '🐷' },
    { id: 's09', text: 'The man got on the bus.', fa: 'مرد سوار اتوبوس شد.', emoji: '🚌' },
    { id: 's10', text: 'It is a red fox.', fa: 'این یک روباه قرمز است.', emoji: '🦊' },
    { id: 's11', text: 'We like to play.', fa: 'ما دوست داریم بازی کنیم.', emoji: '🎈' },
    { id: 's12', text: 'The hen is on the egg.', fa: 'مرغ روی تخم‌مرغ است.', emoji: '🐔' },
    { id: 's13', text: 'Pat the dog.', fa: 'سگ را نوازش کن.', emoji: '🤚' },
    { id: 's14', text: 'The boy can hop.', fa: 'پسر می‌تواند بپرد.', emoji: '🐰' },
    { id: 's15', text: 'I see the moon and stars.', fa: 'من ماه و ستاره‌ها را می‌بینم.', emoji: '🌙' },
    { id: 's16', text: 'A bug is on the leaf.', fa: 'یک حشره روی برگ است.', emoji: '🐛' },
    { id: 's17', text: 'Come and sit here.', fa: 'بیا و اینجا بنشین.', emoji: '🪑' },
    { id: 's18', text: 'She has a little duck.', fa: 'او یک اردک کوچک دارد.', emoji: '🐥' },
    { id: 's19', text: 'The shop is shut.', fa: 'مغازه بسته است.', emoji: '🏪' },
    { id: 's20', text: 'I want a drink.', fa: 'من یک نوشیدنی می‌خواهم.', emoji: '🥤' },
    { id: 's21', text: 'My mom made a cake.', fa: 'مامانم کیک پخت.', emoji: '🎂' },
    { id: 's22', text: 'We play in the park.', fa: 'ما در پارک بازی می‌کنیم.', emoji: '🏞️' },
    { id: 's23', text: 'The bird can fly high.', fa: 'پرنده می‌تواند بالا بپرد.', emoji: '🐦' },
    { id: 's24', text: 'I have a blue book.', fa: 'من یک کتاب آبی دارم.', emoji: '📘' },
    { id: 's25', text: 'Tom and Max go home happy.', fa: 'تام و مکس خوشحال به خانه می‌روند.', emoji: '🏠' },
    { id: 's26', text: 'She reads a story every night.', fa: 'او هر شب یک داستان می‌خواند.', emoji: '📖' },
    { id: 's27', text: 'The children sang a song together.', fa: 'بچه‌ها با هم آواز خواندند.', emoji: '🎵' },
    { id: 's28', text: 'We must protect the forest.', fa: 'ما باید از جنگل محافظت کنیم.', emoji: '🌲' },
    { id: 's29', text: 'My friend gave me a pencil.', fa: 'دوستم به من یک مداد داد.', emoji: '✏️' },
    { id: 's30', text: 'The little turtle walks very slowly.', fa: 'لاک‌پشت کوچک خیلی آهسته راه می‌رود.', emoji: '🐢' },
    { id: 's31', text: 'I wake up early.', fa: 'زود بیدار می‌شوم.', emoji: '⏰' },
    { id: 's32', text: 'I brush my teeth.', fa: 'دندان‌هایم را مسواک می‌زنم.', emoji: '🪥' },
    { id: 's33', text: 'We eat breakfast together.', fa: 'با هم صبحانه می‌خوریم.', emoji: '🥞' },
    { id: 's34', text: 'My mom packs my lunch.', fa: 'مامان ناهارم را آماده می‌کند.', emoji: '🍱' },
    { id: 's35', text: 'I walk to school with my friend.', fa: 'با دوستم پیاده به مدرسه می‌روم.', emoji: '🎒' },
    { id: 's36', text: 'The teacher reads a book.', fa: 'معلم یک کتاب می‌خواند.', emoji: '👩‍🏫' },
    { id: 's37', text: 'We play in the playground.', fa: 'در زمین بازی بازی می‌کنیم.', emoji: '🛝' },
    { id: 's38', text: 'I drink a glass of milk.', fa: 'یک لیوان شیر می‌خورم.', emoji: '🥛' },
    { id: 's39', text: 'My dad cooks dinner.', fa: 'پدرم شام می‌پزد.', emoji: '🍳' },
    { id: 's40', text: 'I wash the dishes.', fa: 'ظرف‌ها را می‌شویم.', emoji: '🍽️' },
    { id: 's41', text: 'We watch a funny movie.', fa: 'یک فیلم خنده‌دار تماشا می‌کنیم.', emoji: '🎬' },
    { id: 's42', text: 'I go to bed at nine.', fa: 'ساعت نه به رختخواب می‌روم.', emoji: '🛏️' },
    { id: 's43', text: 'My shoes are new.', fa: 'کفش‌هایم نو هستند.', emoji: '👟' },
    { id: 's44', text: 'The sky is blue today.', fa: 'امروز آسمان آبی است.', emoji: '🌤️' },
    { id: 's45', text: 'It is raining outside.', fa: 'بیرون باران می‌بارد.', emoji: '🌧️' },
    { id: 's46', text: 'I like to draw flowers.', fa: 'دوست دارم گل بکشم.', emoji: '🌸' },
    { id: 's47', text: 'My sister plays the piano.', fa: 'خواهرم پیانو می‌زند.', emoji: '🎹' },
    { id: 's48', text: 'We visit my grandma on Friday.', fa: 'جمعه‌ها به دیدن مادربزرگم می‌رویم.', emoji: '👵' },
    { id: 's49', text: 'The bus stops near my house.', fa: 'اتوبوس نزدیک خانه‌ام می‌ایستد.', emoji: '🚌' },
    { id: 's50', text: 'I have a red bike.', fa: 'یک دوچرخه قرمز دارم.', emoji: '🚲' },
    { id: 's51', text: 'Let us go to the park.', fa: 'بیا به پارک برویم.', emoji: '🏞️' },
    { id: 's52', text: 'I feed my little cat.', fa: 'به گربه کوچکم غذا می‌دهم.', emoji: '🐈' },
    { id: 's53', text: 'My dog likes to play ball.', fa: 'سگم دوست دارد با توپ بازی کند.', emoji: '🐕' },
    { id: 's54', text: 'The bird sings in the tree.', fa: 'پرنده در درخت آواز می‌خواند.', emoji: '🐦' },
    { id: 's55', text: 'We swim in the pool.', fa: 'در استخر شنا می‌کنیم.', emoji: '🏊' },
    { id: 's56', text: 'The soup is very hot.', fa: 'سوپ خیلی داغ است.', emoji: '🍲' },
    { id: 's57', text: 'Please open the window.', fa: 'لطفاً پنجره را باز کن.', emoji: '🪟' },
    { id: 's58', text: 'Close the door, please.', fa: 'لطفاً در را ببند.', emoji: '🚪' },
    { id: 's59', text: 'I can count to ten.', fa: 'می‌توانم تا ده بشمارم.', emoji: '🔟' },
    { id: 's60', text: 'The baby is sleeping.', fa: 'نوزاد خوابیده است.', emoji: '👶' },
    { id: 's61', text: 'My hands are clean.', fa: 'دست‌هایم تمیز است.', emoji: '✋' },
    { id: 's62', text: 'I put my toys in the box.', fa: 'اسباب‌بازی‌هایم را در جعبه می‌گذارم.', emoji: '🧸' },
    { id: 's63', text: 'We share our cookies.', fa: 'کلوچه‌هایمان را تقسیم می‌کنیم.', emoji: '🍪' },
    { id: 's64', text: 'The sun is very bright.', fa: 'خورشید خیلی درخشان است.', emoji: '☀️' },
    { id: 's65', text: 'I love my family.', fa: 'خانواده‌ام را دوست دارم.', emoji: '👨‍👩‍👧‍👦' },
    { id: 's66', text: 'Tomorrow is my birthday.', fa: 'فردا تولد من است.', emoji: '🎂' },
    { id: 's67', text: 'I have a blue pencil.', fa: 'یک مداد آبی دارم.', emoji: '✏️' },
    { id: 's68', text: 'My room is small and clean.', fa: 'اتاقم کوچک و تمیز است.', emoji: '🛏️' },
    { id: 's69', text: 'The apple is sweet and red.', fa: 'سیب شیرین و قرمز است.', emoji: '🍎' },
    { id: 's70', text: 'We plant a tree in spring.', fa: 'در بهار یک درخت می‌کاریم.', emoji: '🌳' },
    { id: 's71', text: 'I ride my bike to the shop.', fa: 'با دوچرخه‌ام به مغازه می‌روم.', emoji: '🚲' },
    { id: 's72', text: 'The cat sleeps on my bed.', fa: 'گربه روی تختم می‌خوابد.', emoji: '🐈' },
    { id: 's73', text: 'My friend has a new book.', fa: 'دوستم یک کتاب جدید دارد.', emoji: '📘' },
    { id: 's74', text: 'We say thank you to the driver.', fa: 'به راننده ممنون می‌گوییم.', emoji: '🚌' },
    { id: 's75', text: 'I drink water after I run.', fa: 'بعد از دویدن آب می‌خورم.', emoji: '💧' },
    { id: 's76', text: 'The train goes very fast.', fa: 'قطار خیلی سریع می‌رود.', emoji: '🚆' },
    { id: 's77', text: 'She wears a yellow dress.', fa: 'او یک پیراهن زرد پوشیده است.', emoji: '👗' },
    { id: 's78', text: 'He helps his mother cook.', fa: 'او به مادرش در آشپزی کمک می‌کند.', emoji: '👨‍🍳' },
    { id: 's79', text: 'I see a rainbow in the sky.', fa: 'در آسمان رنگین‌کمانی می‌بینم.', emoji: '🌈' },
    { id: 's80', text: 'Good morning, class!', fa: 'صبح بخیر، کلاس!', emoji: '🏫' }
  ];

  /* پاراگراف‌های کوتاه برای مرحله روان‌خوانی */
  EA_DATA.passages = [
    {
      id: 'pg1', title: 'My Morning', faTitle: 'صبح من', emoji: '🌅',
      sentences: ['I wake up at seven.', 'I wash my face and brush my teeth.', 'Then I eat bread and cheese for breakfast.', 'I put on my shoes and walk to school.', 'I like to say good morning to my teacher.'],
      fa: ['ساعت هفت بیدار می‌شوم.', 'صورتم را می‌شویم و دندان‌هایم را مسواک می‌زنم.', 'بعد نان و پنیر برای صبحانه می‌خورم.', 'کفش‌هایم را می‌پوشم و پیاده به مدرسه می‌روم.', 'دوست دارم به معلمم صبح بخیر بگویم.'],
      questions: [
        { type: 'mcq', q: 'What does the writer eat for breakfast?', options: ['Bread and cheese', 'Rice and fish', 'Cake and milk'], answer: 0 },
        { type: 'order', q: 'کارها را به ترتیب داستان بچین.', items: ['wake up', 'eat breakfast', 'walk to school'] },
        { type: 'open', q: 'What do you eat for breakfast?', sample: 'I eat bread and milk for breakfast.' }
      ]
    },
    {
      id: 'pg2', title: 'The Lost Sock', faTitle: 'جوراب گم‌شده', emoji: '🧦',
      sentences: ['Mina wants to put on her blue socks.', 'She finds one sock under the bed.', 'Where is the other sock?', 'She looks in the toy box and behind the door.', 'At last, she finds it inside her shoe!', 'Now both feet are warm and Mina is ready to play.'],
      fa: ['مینا می‌خواهد جوراب‌های آبی‌اش را بپوشد.', 'یک جوراب را زیر تخت پیدا می‌کند.', 'جوراب دیگر کجاست؟', 'در جعبه اسباب‌بازی و پشت در را نگاه می‌کند.', 'بالاخره آن را داخل کفشش پیدا می‌کند!', 'حالا هر دو پایش گرم است و مینا آماده بازی است.'],
      questions: [
        { type: 'mcq', q: 'What color are Mina’s socks?', options: ['Blue', 'Red', 'Green'], answer: 0 },
        { type: 'mcq', q: 'Where is the lost sock?', options: ['In her shoe', 'Under the bed', 'In the toy box'], answer: 0 },
        { type: 'open', q: 'Where do you look when you lose something?', sample: 'I look under my bed and in my bag.' }
      ]
    },
    {
      id: 'pg3', title: 'A Rainy Day', faTitle: 'یک روز بارانی', emoji: '🌧️',
      sentences: ['Dark clouds cover the sky.', 'Drip, drop! The rain begins to fall.', 'Lina takes her yellow umbrella and her red boots.', 'She jumps in a small puddle and laughs.', 'A little frog jumps out of the grass.', 'Lina says, “Hello, frog! Do you like the rain?”', 'The frog splashes away and Lina walks home with a big smile.'],
      fa: ['ابرهای تیره آسمان را می‌پوشانند.', 'شرشر! باران شروع به باریدن می‌کند.', 'لینا چتر زرد و چکمه‌های قرمز خود را برمی‌دارد.', 'در یک گودال کوچک می‌پرد و می‌خندد.', 'قورباغه کوچکی از میان علف‌ها بیرون می‌جهد.', 'لینا می‌گوید: «سلام قورباغه! باران را دوست داری؟»', 'قورباغه با پاشیدن آب می‌رود و لینا با لبخندی بزرگ به خانه می‌رود.'],
      questions: [
        { type: 'mcq', q: 'What color is Lina’s umbrella?', options: ['Yellow', 'Blue', 'Red'], answer: 0 },
        { type: 'order', q: 'اتفاق‌ها را به ترتیب بچین.', items: ['Clouds cover the sky', 'Lina jumps in a puddle', 'A frog jumps out'] },
        { type: 'open', q: 'What do you like to do on a rainy day?', sample: 'I like to read a book and drink hot milk.' }
      ]
    },
    {
      id: 'pg4', title: 'The Busy Bee', faTitle: 'زنبور پرمشغله', emoji: '🐝',
      sentences: ['Bella the bee wakes up early.', 'She flies from flower to flower in the garden.', 'She collects sweet nectar and carries it home.', 'Her friends are already working in the hive.', 'Together they make golden honey for the winter.', 'Bella is tired, but she is very proud.'],
      fa: ['بلا، زنبور کوچک، صبح زود بیدار می‌شود.', 'در باغ از گلی به گل دیگر پرواز می‌کند.', 'شهد شیرین جمع می‌کند و به خانه می‌برد.', 'دوستانش از قبل در کندو مشغول کارند.', 'با هم برای زمستان عسل طلایی درست می‌کنند.', 'بلا خسته است، اما خیلی به خودش افتخار می‌کند.'],
      questions: [
        { type: 'mcq', q: 'What does Bella collect?', options: ['Sweet nectar', 'Green leaves', 'Small stones'], answer: 0 },
        { type: 'mcq', q: 'Why do the bees make honey?', options: ['For the winter', 'For a party', 'For the rain'], answer: 0 },
        { type: 'open', q: 'Why is Bella proud?', sample: 'She works hard with her friends and makes honey.' }
      ]
    },
    {
      id: 'pg5', title: 'The Red Kite', faTitle: 'بادبادک قرمز', emoji: '🪁',
      sentences: ['Omid and his father go to the hill on Friday.', 'They have a big red kite.', 'Omid runs and the kite goes up, up, up!', 'The wind is strong and the kite dances in the sky.', 'A small bird flies next to it.', 'Omid smiles and says, “Look, Dad! The kite has a friend!”'],
      fa: ['امید و پدرش جمعه به تپه می‌روند.', 'آن‌ها یک بادبادک بزرگ قرمز دارند.', 'امید می‌دود و بادبادک بالا، بالا، بالا می‌رود!', 'باد قوی است و بادبادک در آسمان می‌رقصد.', 'پرنده کوچکی کنارش پرواز می‌کند.', 'امید لبخند می‌زند و می‌گوید: «بابا نگاه کن! بادبادک یک دوست دارد!»'],
      questions: [
        { type: 'mcq', q: 'Where do Omid and his father go?', options: ['To the hill', 'To the beach', 'To the shop'], answer: 0 },
        { type: 'order', q: 'اتفاق‌ها را به ترتیب بچین.', items: ['They go to the hill', 'Omid runs with the kite', 'A bird flies next to the kite'] },
        { type: 'open', q: 'What do you like to do with your family?', sample: 'I like to play football with my family.' }
      ]
    },
    {
      id: 'pg6', title: 'A New Friend', faTitle: 'یک دوست جدید', emoji: '🤝',
      sentences: ['A new boy comes to class today.', 'His name is Adam and he sits alone.', 'Sara sees that he is shy.', 'She shares her crayons and asks, “Do you like to draw?”', 'Adam smiles and draws a little green dragon.', '“Wow! That is great!” says Sara.', 'At lunch, they sit together and talk about dragons and spaceships.'],
      fa: ['امروز پسری جدید به کلاس می‌آید.', 'اسمش آدام است و تنها می‌نشیند.', 'سارا می‌بیند که او خجالتی است.', 'مدادشمعی‌هایش را تقسیم می‌کند و می‌پرسد: «نقاشی کردن را دوست داری؟»', 'آدام لبخند می‌زند و یک اژدهای سبز کوچک می‌کشد.', 'سارا می‌گوید: «وای! چه عالی!»', 'هنگام ناهار با هم می‌نشینند و درباره اژدها و سفینه‌ها حرف می‌زنند.'],
      questions: [
        { type: 'multi', q: 'سارا چه کارهایی کرد؟ (همه موارد درست را انتخاب کن)', options: ['Shared her crayons', 'Asked Adam a question', 'Ate Adam’s lunch', 'Sat with Adam at lunch'], answers: [0, 1, 3] },
        { type: 'mcq', q: 'What does Adam draw?', options: ['A green dragon', 'A red car', 'A blue bird'], answer: 0 },
        { type: 'open', q: 'What can you do to make a new friend happy?', sample: 'I can share my pencils and ask them to play.' }
      ]
    },
    {
      id: 'pg7', title: 'My Lunch', faTitle: 'ناهار من', emoji: '🍱',
      sentences: ['At noon, I wash my hands and sit at the table.', 'My lunch is rice, chicken, and a red tomato.', 'I drink cold water from my blue cup.', 'My friend shares an apple with me.', 'After lunch, we play in the yard.'],
      fa: ['ظهر دست‌هایم را می‌شورم و سر میز می‌نشینم.', 'ناهارم برنج، مرغ و یک گوجه‌فرنگی قرمز است.', 'از لیوان آبی‌ام آب خنک می‌نوشم.', 'دوستم یک سیب را با من تقسیم می‌کند.', 'بعد از ناهار در حیاط بازی می‌کنیم.'],
      questions: [
        { type: 'mcq', q: 'What does the writer eat for lunch?', options: ['Rice and chicken', 'Bread and honey', 'Cake and milk'], answer: 0 },
        { type: 'order', q: 'کارها را به ترتیب داستان بچین.', items: ['Wash hands', 'Eat lunch', 'Play in the yard'] },
        { type: 'open', q: 'What do you eat for lunch?', sample: 'I eat rice and chicken for lunch.' }
      ]
    },
    {
      id: 'pg8', title: 'The New Bike', faTitle: 'دوچرخه جدید', emoji: '🚲',
      sentences: ['Ali has a new red bike.', 'He rides it to the park every morning.', 'His little sister wants to ride too.', 'Ali puts her on the seat and walks slowly beside her.', 'She laughs and says, “This is fun!”', 'They ride home side by side.'],
      fa: ['علی یک دوچرخه قرمز جدید دارد.', 'هر صبح با آن به پارک می‌رود.', 'خواهر کوچکش هم می‌خواهد سوار شود.', 'علی او را روی زین می‌نشاند و آهسته کنارش راه می‌رود.', 'او می‌خندد و می‌گوید: «چه بامزه است!»', 'کنار هم به خانه برمی‌گردند.'],
      questions: [
        { type: 'mcq', q: 'What color is Ali’s bike?', options: ['Red', 'Blue', 'Green'], answer: 0 },
        { type: 'mcq', q: 'Who rides with Ali?', options: ['His little sister', 'His father', 'His teacher'], answer: 0 },
        { type: 'open', q: 'Where do you like to ride your bike?', sample: 'I like to ride my bike in the park.' }
      ]
    },
    {
      id: 'pg9', title: 'At the Zoo', faTitle: 'در باغ‌وحش', emoji: '🦁',
      sentences: ['On Friday, Sara and her dad visit the zoo.', 'First, they see two big elephants.', 'The elephants have long noses and small eyes.', 'Next, a tall giraffe eats green leaves.', 'Sara laughs at the funny monkeys.', 'At the gate, she buys a small toy lion.'],
      fa: ['جمعه، سارا و پدرش به باغ‌وحش می‌روند.', 'اول دو فیل بزرگ می‌بینند.', 'فیل‌ها خرطوم‌های بلند و چشم‌های کوچک دارند.', 'بعد، زرافه بلندی برگ‌های سبز می‌خورد.', 'سارا به میمون‌های بامزه می‌خندد.', 'جلوی در، یک شیر اسباب‌بازی کوچک می‌خرد.'],
      questions: [
        { type: 'mcq', q: 'Who goes to the zoo?', options: ['Sara and her dad', 'Sara and her mom', 'Ali and his sister'], answer: 0 },
        { type: 'order', q: 'کارها را به ترتیب داستان بچین.', items: ['See two elephants', 'A giraffe eats leaves', 'Buy a toy lion'] },
        { type: 'open', q: 'Which animal do you like at the zoo?', sample: 'I like the monkeys at the zoo.' }
      ]
    }
  ];

  /* ترتیب مراحل یادگیری خواندن. هر مرحله با یک مهارت مشخص شروع می‌شود. */
  EA_DATA.chants = [
    { id: 'c1', emoji: '👏', text: 'Clap, clap, clap your hands!', fa: 'دست بزن، دست بزن، دست‌هایت را دست بزن!', sub: 'حرکت با ریتم' },
    { id: 'c2', emoji: '👣', text: 'Stomp, stomp, stomp your feet!', fa: 'پا بکوب، پا بکوب، پاهایت را بکوب!', sub: 'حرکت با ریتم' },
    { id: 'c3', emoji: '💃', text: 'Twist and turn and spin around!', fa: 'بپیچ و برگرد و بچرخ!', sub: 'حرکت با ریتم' },
    { id: 'c4', emoji: '🎵', text: 'La la la, sing a song!', fa: 'لا لا لا، یک آواز بخوان!', sub: 'آواز با ریتم' },
    { id: 'c5', emoji: '👋', text: 'Wave hello, wave goodbye!', fa: 'سلام بده، خداحافظی کن!', sub: 'احوال‌پرسی با ریتم' },
    { id: 'c6', emoji: '🤫', text: 'Shh, shh, be very quiet!', fa: 'هیس، هیس، خیلی آرام باش!', sub: 'آرام با ریتم' },
    { id: 'c7', emoji: '👏', text: 'Pat, pat, pat your knees!', fa: 'زانوهایت را آرام بزن!', sub: 'حرکت با ریتم' },
    { id: 'c8', emoji: '💃', text: 'Jump, jump, jump so high!', fa: 'پرش، پرش، خیلی بالا بپر!', sub: 'حرکت با ریتم' },
    { id: 'c9', emoji: '🪥', text: 'Brush, brush, brush your teeth!', fa: 'دندان‌هایت را مسواک بزن!', sub: 'کار روزمره با ریتم' },
    { id: 'c10', emoji: '🧼', text: 'Wash, wash, wash your face!', fa: 'صورتت را بشور!', sub: 'کار روزمره با ریتم' },
    { id: 'c11', emoji: '🔟', text: 'Clap your hands and count to ten!', fa: 'دست بزن و تا ده بشمار!', sub: 'شمارش با ریتم' },
    { id: 'c12', emoji: '⬆️', text: 'Jump up high and touch the sky!', fa: 'بالا بپر و آسمان را لمس کن!', sub: 'حرکت با ریتم' },
    { id: 'c13', emoji: '🔄', text: 'Turn around and touch the ground!', fa: 'بچرخ و زمین را لمس کن!', sub: 'حرکت با ریتم' },
    { id: 'c14', emoji: '👋', text: 'Shake your hands and say hello!', fa: 'دست‌هایت را تکان بده و سلام کن!', sub: 'احوال‌پرسی با ریتم' },
    { id: 'c15', emoji: '👣', text: 'Stamp your feet and march along!', fa: 'پا بکوب و راه برو!', sub: 'حرکت با ریتم' },
    { id: 'c16', emoji: '👏', text: 'Open, close, and clap, clap, clap!', fa: 'باز کن، ببند و دست بزن!', sub: 'حرکت با ریتم' }
  ];

  EA_DATA.readingStages = [
    { id: 'letters', title: 'صداهای حروف', sub: '۲۶ حرف و صدای آن‌ها', icon: '🔤', color: '#3E8EDE', soft: '#E8F2FD', desc: 'نام حرف، شکل بزرگ و کوچک و یک کلمه نمونه را یاد بگیر.' },
    { id: 'blend', title: 'ترکیب صداها', sub: 'صداها را کنار هم بگذار', icon: '🧩', color: '#F08A3C', soft: '#FFF0E4', desc: 'هر صدا را جدا بخوان و بعد آن‌ها را به هم بچسبان تا کلمه ساخته شود.' },
    { id: 'cvc', title: 'کلمات کوتاه', sub: 'کلمات سه‌صدایی مثل cat', icon: '📗', color: '#2A9D8F', soft: '#E4F5F1', desc: 'با خانواده‌های کلمه، خواندن کلمات کوتاه را سریع‌تر کن.' },
    { id: 'digraphs', title: 'الگوهای صوتی', sub: 'sh, ch, th, ee, oo, ai و بیشتر', icon: '🔗', color: '#7C6BE8', soft: '#EFECFE', desc: 'دو حرف با هم یک صدا می‌سازند. الگوها را بشناس تا کلمه‌های تازه را راحت‌تر بخوانی.' },
    { id: 'tricky', title: 'کلمات پرکاربرد', sub: 'کلمه‌هایی که در هر متن می‌بینی', icon: '⭐', color: '#D99A1E', soft: '#FFF5DA', desc: 'این کلمه‌ها را با دیدن و شنیدن بشناس تا خواندنت روان شود.' },
    { id: 'phrases', title: 'عبارت‌های کوتاه', sub: 'دو یا چند کلمه با هم', icon: '💬', color: '#E86A8A', soft: '#FDECF1', desc: 'کلمه‌ها را گروهی بخوان؛ نه یکی‌یکی.' },
    { id: 'chants', title: 'آواز و ریتم', sub: 'ضربه بزن و بخوان', icon: '🎵', color: '#C26A3D', soft: '#FDEEE4', desc: 'با ضربه زدن، کف زدن و حرکت، ریتم را حس کن و بخوان.' },
    { id: 'sentences', title: 'جمله‌های کوتاه', sub: 'از کلمه‌ها جمله بساز', icon: '📝', color: '#3D8F6D', soft: '#E8F6EE', desc: 'جمله را با آهنگ طبیعی بخوان و روی کلمه‌ها بزن تا صدایشان را بشنوی.' },
    { id: 'paragraphs', title: 'پاراگراف',       sub: 'چند جمله پشت سر هم', icon: '📄', color: '#3D7B9F', soft: '#E7F2F8', desc: 'چند جمله را پیوسته و روان بخوان؛ سؤال ندارد، فقط لذت خواندن مهم است.' },
    { id: 'stories', title: 'داستان کامل', sub: 'ماجراجویی واقعی بخوان', icon: '📚', color: '#B5653C', soft: '#FBEEE6', desc: 'حالا وقت آن است که یک داستان کامل را روان و با لذت بخوانی.' }
  ];
})();


/* ==== assets/js/data/reading-more.js ==== */
/* کلمه‌ها، عبارت‌ها، جمله‌ها، آوازها و پاراگراف‌های بیشتر برای بخش خواندن */
(function () {
  'use strict';
  var D = window.EA_DATA;
  D.phrases = D.phrases || [];
  D.sentences = D.sentences || [];
  D.chants = D.chants || [];
  D.passages = D.passages || [];

  D.phrases.push(
    { id: 'p54', text: 'What time is it?', fa: 'ساعت چند است؟', emoji: '🕐' },
    { id: 'p55', text: 'It is eight o’clock.', fa: 'ساعت هشت است.', emoji: '8️⃣' },
    { id: 'p56', text: 'How is the weather?', fa: 'هوا چطور است؟', emoji: '🌦️' },
    { id: 'p57', text: 'It is sunny today.', fa: 'امروز آفتابی است.', emoji: '☀️' },
    { id: 'p58', text: 'Where do you live?', fa: 'کجا زندگی می‌کنی؟', emoji: '🏠' },
    { id: 'p59', text: 'I live in a small town.', fa: 'در یک شهرک کوچک زندگی می‌کنم.', emoji: '🏘️' },
    { id: 'p60', text: 'What do you like?', fa: 'چه چیزی دوست داری؟', emoji: '💭' },
    { id: 'p61', text: 'I like apples and milk.', fa: 'سیب و شیر دوست دارم.', emoji: '🍎' },
    { id: 'p62', text: 'Can I have some water?', fa: 'می‌شود کمی آب بدهم؟', emoji: '💧' },
    { id: 'p63', text: 'Here you are.', fa: 'بفرمایید.', emoji: '🤲' },
    { id: 'p64', text: 'Whose bag is this?', fa: 'این کیف مال کیست؟', emoji: '🎒' },
    { id: 'p65', text: 'It is my bag.', fa: 'این کیف من است.', emoji: '👝' },
    { id: 'p66', text: 'How many apples?', fa: 'چند تا سیب؟', emoji: '🍎' },
    { id: 'p67', text: 'There are five apples.', fa: 'پنج سیب هست.', emoji: '5️⃣' },
    { id: 'p68', text: 'What color is your car?', fa: 'ماشین تو چه رنگی است؟', emoji: '🚗' },
    { id: 'p69', text: 'My car is blue.', fa: 'ماشین من آبی است.', emoji: '🔵' },
    { id: 'p70', text: 'Where is the cat?', fa: 'گربه کجاست؟', emoji: '🐈' },
    { id: 'p71', text: 'The cat is on the bed.', fa: 'گربه روی تخت است.', emoji: '🛏️' },
    { id: 'p72', text: 'What are you doing?', fa: 'چه کار می‌کنی؟', emoji: '❓' },
    { id: 'p73', text: 'I am reading a book.', fa: 'دارم کتاب می‌خوانم.', emoji: '📖' },
    { id: 'p74', text: 'Who is your friend?', fa: 'دوستت کیست؟', emoji: '🤝' },
    { id: 'p75', text: 'This is my best friend.', fa: 'این بهترین دوست من است.', emoji: '👫' },
    { id: 'p76', text: 'Do you like pizza?', fa: 'پیتزا دوست داری؟', emoji: '🍕' },
    { id: 'p77', text: 'Yes, I do.', fa: 'بله، دوست دارم.', emoji: '👍' },
    { id: 'p78', text: 'No, thank you.', fa: 'نه، ممنون.', emoji: '🙅' },
    { id: 'p79', text: 'Can you help me?', fa: 'می‌توانی به من کمک کنی؟', emoji: '🙋' },
    { id: 'p80', text: 'Yes, of course.', fa: 'بله، البته.', emoji: '🤝' },
    { id: 'p81', text: 'Wait here, please.', fa: 'لطفاً اینجا منتظر بمان.', emoji: '⏳' },
    { id: 'p82', text: 'Come with me.', fa: 'با من بیا.', emoji: '🚶' },
    { id: 'p83', text: 'Sit down, please.', fa: 'لطفاً بنشین.', emoji: '🪑' },
    { id: 'p84', text: 'Stand up, please.', fa: 'لطفاً بایست.', emoji: '🧍' },
    { id: 'p85', text: 'Open your book.', fa: 'کتابت را باز کن.', emoji: '📖' },
    { id: 'p86', text: 'Close your eyes.', fa: 'چشم‌هایت را ببند.', emoji: '🙈' },
    { id: 'p87', text: 'Listen to me.', fa: 'به من گوش کن.', emoji: '👂' },
    { id: 'p88', text: 'Look at the board.', fa: 'به تخته نگاه کن.', emoji: '🖍️' },
    { id: 'p89', text: 'Raise your hand.', fa: 'دستت را بالا ببر.', emoji: '🙋' },
    { id: 'p90', text: 'Read this word.', fa: 'این کلمه را بخوان.', emoji: '🔤' },
    { id: 'p91', text: 'Write your name.', fa: 'نامت را بنویس.', emoji: '✍️' },
    { id: 'p92', text: 'Good job!', fa: 'کارت خوب بود!', emoji: '👏' },
    { id: 'p93', text: 'Try again, please.', fa: 'لطفاً دوباره امتحان کن.', emoji: '🔄' },
    { id: 'p94', text: 'I am ready.', fa: 'آماده‌ام.', emoji: '✅' },
    { id: 'p95', text: 'Me too!', fa: 'من هم!', emoji: '🙋' },
    { id: 'p96', text: 'Me neither.', fa: 'من هم نه.', emoji: '🙅' },
    { id: 'p97', text: 'What is your favorite color?', fa: 'رنگ مورد علاقه‌ات چیست؟', emoji: '🎨' },
    { id: 'p98', text: 'My favorite color is green.', fa: 'رنگ مورد علاقه‌ام سبز است.', emoji: '🟢' },
    { id: 'p99', text: 'When is your birthday?', fa: 'تولدت کِی است؟', emoji: '🎂' },
    { id: 'p100', text: 'It is in May.', fa: 'در ماه مه است.', emoji: '📅' },
    { id: 'p101', text: 'What day is it today?', fa: 'امروز چه روزی است؟', emoji: '🗓️' },
    { id: 'p102', text: 'Today is Monday.', fa: 'امروز دوشنبه است.', emoji: '1️⃣' },
    { id: 'p103', text: 'I am seven years old.', fa: 'هفت سال دارم.', emoji: '7️⃣' },
    { id: 'p104', text: 'How old is your brother?', fa: 'برادرت چند سال دارد؟', emoji: '👦' },
    { id: 'p105', text: 'He is ten.', fa: 'او ده سال دارد.', emoji: '🔟' },
    { id: 'p106', text: 'Where are my shoes?', fa: 'کفش‌هایم کجاست؟', emoji: '👟' },
    { id: 'p107', text: 'They are under the chair.', fa: 'زیر صندلی هستند.', emoji: '🪑' },
    { id: 'p108', text: 'Put on your coat.', fa: 'پالتویت را بپوش.', emoji: '🧥' },
    { id: 'p109', text: 'Take off your hat.', fa: 'کلاهت را بردار.', emoji: '🎩' },
    { id: 'p110', text: 'Wash your hands, please.', fa: 'لطفاً دست‌هایت را بشور.', emoji: '🧼' },
    { id: 'p111', text: 'Brush your teeth, please.', fa: 'لطفاً دندان‌هایت را مسواک بزن.', emoji: '🪥' },
    { id: 'p112', text: 'Tidy your room.', fa: 'اتاقت را مرتب کن.', emoji: '🧹' },
    { id: 'p113', text: 'Time for school!', fa: 'وقت مدرسه است!', emoji: '🏫' },
    { id: 'p114', text: 'Time for bed!', fa: 'وقت خواب است!', emoji: '🛏️' },
    { id: 'p115', text: 'Have a good night!', fa: 'شب خوبی داشته باشی!', emoji: '🌙' },
    { id: 'p116', text: 'Sleep well.', fa: 'خوب بخواب.', emoji: '😴' },
    { id: 'p117', text: 'Welcome home!', fa: 'خوش آمدی به خانه!', emoji: '🏠' },
    { id: 'p118', text: 'How was your day?', fa: 'روزت چطور بود؟', emoji: '🙂' },
    { id: 'p119', text: 'It was fun!', fa: 'خیلی خوش گذشت!', emoji: '🎉' },
    { id: 'p120', text: 'I am hungry. Let us eat.', fa: 'گرسنه‌ام. بیا غذا بخوریم.', emoji: '🍽️' },
    { id: 'p121', text: 'I am thirsty.', fa: 'تشنه‌ام.', emoji: '🥤' },
    { id: 'p122', text: 'Would you like some tea?', fa: 'کمی چای می‌خواهی؟', emoji: '🍵' },
    { id: 'p123', text: 'Yes, please.', fa: 'بله، لطفاً.', emoji: '🙏' },
    { id: 'p124', text: 'The food is ready.', fa: 'غذا آماده است.', emoji: '🍲' },
    { id: 'p125', text: 'Help set the table.', fa: 'کمک کن میز را بچینیم.', emoji: '🍽️' },
    { id: 'p126', text: 'Wash the dishes, please.', fa: 'لطفاً ظرف‌ها را بشور.', emoji: '🧽' },
    { id: 'p127', text: 'Feed the cat.', fa: 'به گربه غذا بده.', emoji: '🐈' },
    { id: 'p128', text: 'Walk the dog.', fa: 'سگ را به گردش ببر.', emoji: '🐕' },
    { id: 'p129', text: 'Don’t be late.', fa: 'دیر نکن.', emoji: '⏰' },
    { id: 'p130', text: 'Be quiet, please.', fa: 'لطفاً ساکت باش.', emoji: '🤫' },
    { id: 'p131', text: 'Watch out!', fa: 'حواست باشد!', emoji: '⚠️' },
    { id: 'p132', text: 'Slow down, please.', fa: 'لطفاً آهسته‌تر.', emoji: '🐢' },
    { id: 'p133', text: 'Hold my hand.', fa: 'دستم را بگیر.', emoji: '🤝' },
    { id: 'p134', text: 'Wait for the green light.', fa: 'منتظر چراغ سبز بمان.', emoji: '🚦' },
    { id: 'p135', text: 'Look left and right.', fa: 'چپ و راست را نگاه کن.', emoji: '👀' },
    { id: 'p136', text: 'Where is the bus stop?', fa: 'ایستگاه اتوبوس کجاست؟', emoji: '🚌' },
    { id: 'p137', text: 'It is over there.', fa: 'آنجاست.', emoji: '👉' },
    { id: 'p138', text: 'How much is this?', fa: 'این چند است؟', emoji: '💰' },
    { id: 'p139', text: 'It is five coins.', fa: 'پنج سکه است.', emoji: '🪙' },
    { id: 'p140', text: 'Here is your change.', fa: 'این هم باقی پولت.', emoji: '💵' },
    { id: 'p141', text: 'I need a new pencil.', fa: 'یک مداد جدید لازم دارم.', emoji: '✏️' },
    { id: 'p142', text: 'Let us buy some bread.', fa: 'بیا کمی نان بخریم.', emoji: '🍞' },
    { id: 'p143', text: 'The shop is closed.', fa: 'مغازه بسته است.', emoji: '🏪' },
    { id: 'p144', text: 'It opens at nine.', fa: 'ساعت نه باز می‌شود.', emoji: '🕘' },
    { id: 'p145', text: 'See you on Friday.', fa: 'جمعه می‌بینمت.', emoji: '👋' },
    { id: 'p146', text: 'Have a safe trip.', fa: 'سفر خوبی داشته باشی.', emoji: '🧳' },
    { id: 'p147', text: 'Enjoy your meal!', fa: 'نوش جان!', emoji: '🍽️' },
    { id: 'p148', text: 'Get well soon.', fa: 'زود خوب شو.', emoji: '💚' }
  );

  D.sentences.push(
    { id: 's81', text: 'I open the window in the morning.', fa: 'صبح پنجره را باز می‌کنم.', emoji: '🪟' },
    { id: 's82', text: 'My brother washes his hands.', fa: 'برادرم دست‌هایش را می‌شوید.', emoji: '🧼' },
    { id: 's83', text: 'We eat bread and cheese.', fa: 'نان و پنیر می‌خوریم.', emoji: '🧀' },
    { id: 's84', text: 'The cat is under the table.', fa: 'گربه زیر میز است.', emoji: '🐈' },
    { id: 's85', text: 'My father drives a blue car.', fa: 'پدرم یک ماشین آبی می‌راند.', emoji: '🚗' },
    { id: 's86', text: 'The children play with a ball.', fa: 'بچه‌ها با توپ بازی می‌کنند.', emoji: '⚽' },
    { id: 's87', text: 'She puts her books in her bag.', fa: 'او کتاب‌هایش را در کیفش می‌گذارد.', emoji: '🎒' },
    { id: 's88', text: 'The bus is late today.', fa: 'اتوبوس امروز دیر است.', emoji: '🚌' },
    { id: 's89', text: 'I like to help my mother.', fa: 'دوست دارم به مادرم کمک کنم.', emoji: '👩' },
    { id: 's90', text: 'We watch the birds in the garden.', fa: 'پرنده‌ها را در باغ تماشا می‌کنیم.', emoji: '🐦' },
    { id: 's91', text: 'My sister has a new dress.', fa: 'خواهرم یک پیراهن نو دارد.', emoji: '👗' },
    { id: 's92', text: 'The sun is behind the cloud.', fa: 'خورشید پشت ابر است.', emoji: '☁️' },
    { id: 's93', text: 'I wash my face with cold water.', fa: 'صورتم را با آب سرد می‌شورم.', emoji: '💧' },
    { id: 's94', text: 'The baby is playing with a toy.', fa: 'نوزاد با اسباب‌بازی بازی می‌کند.', emoji: '👶' },
    { id: 's95', text: 'We go to the library on Monday.', fa: 'دوشنبه‌ها به کتابخانه می‌رویم.', emoji: '📚' },
    { id: 's96', text: 'My dad reads the newspaper.', fa: 'بابا روزنامه می‌خواند.', emoji: '📰' },
    { id: 's97', text: 'I eat an apple after lunch.', fa: 'بعد از ناهار یک سیب می‌خورم.', emoji: '🍎' },
    { id: 's98', text: 'The dog runs in the park.', fa: 'سگ در پارک می‌دود.', emoji: '🐕' },
    { id: 's99', text: 'She draws a big house.', fa: 'او یک خانه بزرگ می‌کشد.', emoji: '🏠' },
    { id: 's100', text: 'The train is at the station.', fa: 'قطار در ایستگاه است.', emoji: '🚉' },
    { id: 's101', text: 'We plant flowers in the garden.', fa: 'در باغ گل می‌کاریم.', emoji: '🌷' },
    { id: 's102', text: 'My shoes are dirty.', fa: 'کفش‌هایم کثیف است.', emoji: '👟' },
    { id: 's103', text: 'I wash my shoes with water.', fa: 'کفش‌هایم را با آب می‌شورم.', emoji: '💦' },
    { id: 's104', text: 'The boy is flying a kite.', fa: 'پسر دارد بادبادک می‌پراند.', emoji: '🪁' },
    { id: 's105', text: 'My mother cooks soup for dinner.', fa: 'مادرم برای شام سوپ می‌پزد.', emoji: '🍲' },
    { id: 's106', text: 'The frogs jump into the water.', fa: 'قورباغه‌ها به داخل آب می‌پرند.', emoji: '🐸' },
    { id: 's107', text: 'I can ride my bike very fast.', fa: 'می‌توانم خیلی تند دوچرخه سواری کنم.', emoji: '🚲' },
    { id: 's108', text: 'We visit our grandparents on Friday.', fa: 'جمعه‌ها به دیدن پدربزرگ و مادربزرگ می‌رویم.', emoji: '👵' },
    { id: 's109', text: 'The baby is crying for milk.', fa: 'نوزاد برای شیر گریه می‌کند.', emoji: '🍼' },
    { id: 's110', text: 'My father fixes my bicycle.', fa: 'پدرم دوچرخه‌ام را تعمیر می‌کند.', emoji: '🔧' },
    { id: 's111', text: 'The stars shine at night.', fa: 'ستاره‌ها شب می‌درخشند.', emoji: '✨' },
    { id: 's112', text: 'I put my cup on the table.', fa: 'فنجانم را روی میز می‌گذارم.', emoji: '☕' },
    { id: 's113', text: 'We share our lunch at school.', fa: 'ناهارمان را در مدرسه تقسیم می‌کنیم.', emoji: '🍱' },
    { id: 's114', text: 'The cat drinks milk from a bowl.', fa: 'گربه از کاسه شیر می‌خورد.', emoji: '🥣' },
    { id: 's115', text: 'My teacher has a big smile.', fa: 'معلمم لبخند بزرگی دارد.', emoji: '😊' },
    { id: 's116', text: 'We sing a song in the class.', fa: 'در کلاس آواز می‌خوانیم.', emoji: '🎵' },
    { id: 's117', text: 'The wind moves the leaves.', fa: 'باد برگ‌ها را تکان می‌دهد.', emoji: '🍃' },
    { id: 's118', text: 'I jump over the small rock.', fa: 'از روی سنگ کوچک می‌پرم.', emoji: '🪨' },
    { id: 's119', text: 'The bus stops in front of the school.', fa: 'اتوبوس جلوی مدرسه می‌ایستد.', emoji: '🚌' },
    { id: 's120', text: 'My friend gives me a card.', fa: 'دوستم یک کارت به من می‌دهد.', emoji: '💌' },
    { id: 's121', text: 'I wake up when the sun shines.', fa: 'وقتی خورشید می‌درخشد بیدار می‌شوم.', emoji: '🌅' },
    { id: 's122', text: 'The fish swim near the rocks.', fa: 'ماهی‌ها نزدیک سنگ‌ها شنا می‌کنند.', emoji: '🐟' },
    { id: 's123', text: 'We play football after school.', fa: 'بعد از مدرسه فوتبال بازی می‌کنیم.', emoji: '⚽' },
    { id: 's124', text: 'The sheep eats grass on the hill.', fa: 'گوسفند روی تپه علف می‌خورد.', emoji: '🐑' },
    { id: 's125', text: 'I drink hot tea in the evening.', fa: 'عصر چای داغ می‌نوشم.', emoji: '🍵' },
    { id: 's126', text: 'The little bird sits on the branch.', fa: 'پرنده کوچک روی شاخه می‌نشیند.', emoji: '🐦' },
    { id: 's127', text: 'My mother buys fresh fruit.', fa: 'مادرم میوه تازه می‌خرد.', emoji: '🍇' },
    { id: 's128', text: 'The children are laughing at the clown.', fa: 'بچه‌ها به دلقک می‌خندند.', emoji: '🤡' },
    { id: 's129', text: 'I count from one to twenty.', fa: 'از یک تا بیست می‌شمارم.', emoji: '🔢' },
    { id: 's130', text: 'The cat climbs the tall tree.', fa: 'گربه از درخت بلند بالا می‌رود.', emoji: '🌳' },
    { id: 's131', text: 'My father reads a story to me.', fa: 'پدرم برایم داستان می‌خواند.', emoji: '📖' },
    { id: 's132', text: 'We clean our room on Saturday.', fa: 'شنبه‌ها اتاقمان را تمیز می‌کنیم.', emoji: '🧹' },
    { id: 's133', text: 'The snow is soft and white.', fa: 'برف نرم و سفید است.', emoji: '❄️' },
    { id: 's134', text: 'I put on my warm gloves.', fa: 'دستکش‌های گرمم را می‌پوشم.', emoji: '🧤' },
    { id: 's135', text: 'The horse runs across the field.', fa: 'اسب در کشتزار می‌دود.', emoji: '🐴' },
    { id: 's136', text: 'We make a snowman in winter.', fa: 'زمستان آدم‌برفی درست می‌کنیم.', emoji: '⛄' },
    { id: 's137', text: 'My sister feeds the birds.', fa: 'خواهرم به پرنده‌ها غذا می‌دهد.', emoji: '🐦' },
    { id: 's138', text: 'The man has a red hat.', fa: 'مرد یک کلاه قرمز دارد.', emoji: '🎩' },
    { id: 's139', text: 'I hold the cup with both hands.', fa: 'فنجان را با هر دو دست می‌گیرم.', emoji: '🤲' },
    { id: 's140', text: 'The road goes to the city.', fa: 'جاده به شهر می‌رود.', emoji: '🛣️' },
    { id: 's141', text: 'My father washes the car on Sunday.', fa: 'پدرم یکشنبه‌ها ماشین را می‌شوید.', emoji: '🚗' },
    { id: 's142', text: 'We visit the zoo in spring.', fa: 'بهار به باغ‌وحش می‌رویم.', emoji: '🦁' },
    { id: 's143', text: 'The elephant has big ears.', fa: 'فیل گوش‌های بزرگی دارد.', emoji: '🐘' },
    { id: 's144', text: 'I eat soup with a spoon.', fa: 'سوپ را با قاشق می‌خورم.', emoji: '🥄' },
    { id: 's145', text: 'The baby laughs at the balloon.', fa: 'نوزاد به بادکنک می‌خندد.', emoji: '🎈' },
    { id: 's146', text: 'My friend has a cute puppy.', fa: 'دوستم یک توله سگ بامزه دارد.', emoji: '🐶' },
    { id: 's147', text: 'The moon is round tonight.', fa: 'امشب ماه گرد است.', emoji: '🌕' },
    { id: 's148', text: 'I say goodbye to my teacher.', fa: 'به معلمم خداحافظ می‌گویم.', emoji: '👋' },
    { id: 's149', text: 'The farmer feeds the cows.', fa: 'کشاورز به گاوها غذا می‌دهد.', emoji: '🐄' },
    { id: 's150', text: 'We take our umbrellas with us.', fa: 'چترهایمان را با خود می‌بریم.', emoji: '☂️' },
    { id: 's151', text: 'The rain stops in the afternoon.', fa: 'باران بعدازظهر بند می‌آید.', emoji: '🌦️' },
    { id: 's152', text: 'My mother bakes a chocolate cake.', fa: 'مادرم کیک شکلاتی می‌پزد.', emoji: '🎂' },
    { id: 's153', text: 'I put sugar in my tea.', fa: 'در چایم شکر می‌ریزم.', emoji: '🍬' },
    { id: 's154', text: 'The boy kicks the ball to his friend.', fa: 'پسر توپ را به سمت دوستش می‌زند.', emoji: '⚽' },
    { id: 's155', text: 'We sit under the big tree.', fa: 'زیر درخت بزرگ می‌نشینیم.', emoji: '🌳' },
    { id: 's156', text: 'The car stops at the red light.', fa: 'ماشین پشت چراغ قرمز می‌ایستد.', emoji: '🚦' },
    { id: 's157', text: 'I buy a ticket for the train.', fa: 'برای قطار یک بلیت می‌خرم.', emoji: '🎫' },
    { id: 's158', text: 'The plane flies over the clouds.', fa: 'هواپیما از روی ابرها پرواز می‌کند.', emoji: '✈️' },
    { id: 's159', text: 'My grandmother tells funny stories.', fa: 'مادربزرگم داستان‌های خنده‌دار می‌گوید.', emoji: '👵' },
    { id: 's160', text: 'We paint a picture of the sea.', fa: 'تصویری از دریا نقاشی می‌کنیم.', emoji: '🎨' },
    { id: 's161', text: 'The boat sails on the blue sea.', fa: 'قایق روی دریای آبی حرکت می‌کند.', emoji: '⛵' },
    { id: 's162', text: 'I read my book before bed.', fa: 'قبل از خواب کتابم را می‌خوانم.', emoji: '📖' },
    { id: 's163', text: 'The dogs bark at the stranger.', fa: 'سگ‌ها به غریبه پارس می‌کنند.', emoji: '🐕' },
    { id: 's164', text: 'We visit the museum with our class.', fa: 'با کلاسمان به موزه می‌رویم.', emoji: '🏛️' },
    { id: 's165', text: 'The cake is on the table.', fa: 'کیک روی میز است.', emoji: '🍰' },
    { id: 's166', text: 'I tie my shoes every morning.', fa: 'هر صبح بند کفش‌هایم را می‌بندم.', emoji: '👟' },
    { id: 's167', text: 'My brother plays the guitar.', fa: 'برادرم گیتار می‌زند.', emoji: '🎸' },
    { id: 's168', text: 'The butterfly sits on a flower.', fa: 'پروانه روی گلی می‌نشیند.', emoji: '🦋' },
    { id: 's169', text: 'We drink lemonade in summer.', fa: 'تابستان لیموناد می‌نوشیم.', emoji: '🍋' },
    { id: 's170', text: 'I find a coin under the sofa.', fa: 'زیر مبل یک سکه پیدا می‌کنم.', emoji: '🪙' },
    { id: 's171', text: 'The squirrel climbs the tree.', fa: 'سنجاب از درخت بالا می‌رود.', emoji: '🐿️' },
    { id: 's172', text: 'My friend draws a funny robot.', fa: 'دوستم یک ربات خنده‌دار می‌کشد.', emoji: '🤖' },
    { id: 's173', text: 'We help our mother in the kitchen.', fa: 'در آشپزخانه به مادرمان کمک می‌کنیم.', emoji: '🍳' },
    { id: 's174', text: 'The turtle walks very slowly.', fa: 'لاک‌پشت خیلی آهسته راه می‌رود.', emoji: '🐢' },
    { id: 's175', text: 'I wear my glasses to read.', fa: 'برای خواندن عینکم را می‌زنم.', emoji: '👓' },
    { id: 's176', text: 'The stars are bright tonight.', fa: 'امشب ستاره‌ها درخشان‌اند.', emoji: '🌟' },
    { id: 's177', text: 'My father works in a factory.', fa: 'پدرم در کارخانه کار می‌کند.', emoji: '🏭' },
    { id: 's178', text: 'We pick apples in the garden.', fa: 'در باغ سیب می‌چینیم.', emoji: '🍎' },
    { id: 's179', text: 'The cat washes its face.', fa: 'گربه صورتش را می‌شوید.', emoji: '🐈' },
    { id: 's180', text: 'I wait for my friend at the gate.', fa: 'جلوی درب منتظر دوستم می‌مانم.', emoji: '🚪' },
    { id: 's181', text: 'The children build a sand castle.', fa: 'بچه‌ها قلعه شنی می‌سازند.', emoji: '🏖️' },
    { id: 's182', text: 'The duck swims in the pond.', fa: 'اردک در برکه شنا می‌کند.', emoji: '🦆' },
    { id: 's183', text: 'My mother makes a shopping list.', fa: 'مادرم فهرست خرید می‌نویسد.', emoji: '📝' },
    { id: 's184', text: 'I put my toys in the basket.', fa: 'اسباب‌بازی‌هایم را در سبد می‌گذارم.', emoji: '🧺' },
    { id: 's185', text: 'The horse eats hay on the farm.', fa: 'اسب در مزرعه یونجه می‌خورد.', emoji: '🐴' },
    { id: 's186', text: 'We listen to a story at night.', fa: 'شب‌ها به یک داستان گوش می‌دهیم.', emoji: '📖' },
    { id: 's187', text: 'The kite flies high in the wind.', fa: 'بادبادک در باد بالا می‌پرد.', emoji: '🪁' },
    { id: 's188', text: 'My sister paints her room pink.', fa: 'خواهرم اتاقش را صورتی رنگ می‌کند.', emoji: '🎨' },
    { id: 's189', text: 'The bee flies from flower to flower.', fa: 'زنبور از گلی به گل دیگر پرواز می‌کند.', emoji: '🐝' },
    { id: 's190', text: 'I say thank you to my friend.', fa: 'به دوستم تشکر می‌گویم.', emoji: '🙏' },
    { id: 's191', text: 'The fox runs into the forest.', fa: 'روباه به جنگل می‌دود.', emoji: '🦊' },
    { id: 's192', text: 'We watch a movie on Friday night.', fa: 'جمعه شب فیلم تماشا می‌کنیم.', emoji: '🎬' },
    { id: 's193', text: 'My father makes pancakes for breakfast.', fa: 'پدرم برای صبحانه پنکیک می‌پزد.', emoji: '🥞' },
    { id: 's194', text: 'The road is wet after the rain.', fa: 'جاده بعد از باران خیس است.', emoji: '🌧️' },
    { id: 's195', text: 'I love to read funny stories.', fa: 'دوست دارم داستان‌های خنده‌دار بخوانم.', emoji: '📚' }
  );

  D.chants.push(
    { id: 'c17', emoji: '👏', text: 'Clap your hands, one, two, three!', fa: 'دست بزن، یک، دو، سه!', sub: 'شمارش با ریتم' },
    { id: 'c18', emoji: '🦶', text: 'Stamp your feet, just like me!', fa: 'مثل من پا بکوب!', sub: 'حرکت با ریتم' },
    { id: 'c19', emoji: '💪', text: 'Reach up high and touch the sky!', fa: 'دستت را بالا ببر و آسمان را لمس کن!', sub: 'کشش با ریتم' },
    { id: 'c20', emoji: '🙌', text: 'Shake your hands and wiggle your toes!', fa: 'دست‌هایت را تکان بده و انگشت‌های پایت را تکان بده!', sub: 'حرکت با ریتم' },
    { id: 'c21', emoji: '🦘', text: 'Hop, hop, hop, now stop!', fa: 'بپر، بپر، بپر، حالا بایست!', sub: 'حرکت با ریتم' },
    { id: 'c22', emoji: '🚶', text: 'Walk, walk, walk, then run!', fa: 'راه برو، راه برو، بعد بدو!', sub: 'حرکت با ریتم' },
    { id: 'c23', emoji: '🧼', text: 'Wash, wash, wash your hands!', fa: 'دست‌هایت را بشور!', sub: 'کار روزمره با ریتم' },
    { id: 'c24', emoji: '🧥', text: 'Put your coat on, one, two, three!', fa: 'پالتویت را بپوش، یک، دو، سه!', sub: 'کار روزمره با ریتم' },
    { id: 'c25', emoji: '🍎', text: 'Apple, banana, orange, pear!', fa: 'سیب، موز، پرتقال، گلابی!', sub: 'کلمه‌ها با ریتم' },
    { id: 'c26', emoji: '🐈', text: 'Cat says meow, dog says woof!', fa: 'گربه میو می‌گوید، سگ ووف!', sub: 'صدای حیوانات' },
    { id: 'c27', emoji: '🐮', text: 'Cow says moo, duck says quack!', fa: 'گاو موو می‌گوید، اردک کواک!', sub: 'صدای حیوانات' },
    { id: 'c28', emoji: '🐦', text: 'Birds can sing, birds can fly!', fa: 'پرنده‌ها آواز می‌خوانند، پرنده‌ها پرواز می‌کنند!', sub: 'آواز با ریتم' },
    { id: 'c29', emoji: '🌈', text: 'Red and yellow, green and blue!', fa: 'قرمز و زرد، سبز و آبی!', sub: 'رنگ‌ها با ریتم' },
    { id: 'c30', emoji: '🔢', text: 'One, two, three, four, five!', fa: 'یک، دو، سه، چهار، پنج!', sub: 'شمارش با ریتم' },
    { id: 'c31', emoji: '☀️', text: 'Good morning, sun, good morning, day!', fa: 'صبح بخیر خورشید، صبح بخیر روز!', sub: 'صبح با ریتم' },
    { id: 'c32', emoji: '🌙', text: 'Good night, moon, good night, stars!', fa: 'شب بخیر ماه، شب بخیر ستاره‌ها!', sub: 'شب با ریتم' },
    { id: 'c33', emoji: '👋', text: 'Hello, friend, and how are you?', fa: 'سلام دوست، حالت چطور است؟', sub: 'احوال‌پرسی با ریتم' },
    { id: 'c34', emoji: '🫶', text: 'I am happy, I am fine!', fa: 'خوشحالم، حالم خوب است!', sub: 'احساس با ریتم' },
    { id: 'c35', emoji: '🥁', text: 'Tap, tap, tap, stop!', fa: 'ضربه بزن، ضربه بزن، بایست!', sub: 'ضربه با ریتم' },
    { id: 'c36', emoji: '🚗', text: 'Vroom, vroom, goes the car!', fa: 'ووووم، ماشین می‌رود!', sub: 'صدا با ریتم' },
    { id: 'c37', emoji: '🚂', text: 'Choo, choo, goes the train!', fa: 'چوو، چوو، قطار می‌رود!', sub: 'صدا با ریتم' },
    { id: 'c38', emoji: '💧', text: 'Drip, drop, down goes the rain!', fa: 'شرشر، باران پایین می‌آید!', sub: 'صدای باران' },
    { id: 'c39', emoji: '🌬️', text: 'Whoosh, whoosh, the wind blows!', fa: 'هووووش، باد می‌وزد!', sub: 'صدای باد' },
    { id: 'c40', emoji: '🍽️', text: 'Spoon, fork, knife, plate!', fa: 'قاشق، چنگال، چاقو، بشقاب!', sub: 'کلمه‌ها با ریتم' },
    { id: 'c41', emoji: '👂', text: 'Listen, listen, hear the sound!', fa: 'گوش کن، گوش کن، صدا را بشنو!', sub: 'شنیدن با ریتم' },
    { id: 'c42', emoji: '👀', text: 'Look, look, what do you see?', fa: 'نگاه کن، نگاه کن، چه می‌بینی؟', sub: 'دیدن با ریتم' },
    { id: 'c43', emoji: '🙋', text: 'Teacher, teacher, call my name!', fa: 'معلم، معلم، اسمم را صدا کن!', sub: 'مدرسه با ریتم' },
    { id: 'c44', emoji: '✏️', text: 'Draw a line and draw a star!', fa: 'یک خط بکش و یک ستاره بکش!', sub: 'نقاشی با ریتم' },
    { id: 'c45', emoji: '👨‍👩‍👧‍👦', text: 'Mother, father, sister, brother!', fa: 'مادر، پدر، خواهر، برادر!', sub: 'خانواده با ریتم' },
    { id: 'c46', emoji: '🌻', text: 'Sun, sun, shine so bright!', fa: 'خورشید، خورشید، خیلی درخشان بتاب!', sub: 'طبیعت با ریتم' },
    { id: 'c47', emoji: '🐸', text: 'Jump, jump, frog, jump up high!', fa: 'بپر، بپر، قورباغه، بالا بپر!', sub: 'حرکت با ریتم' },
    { id: 'c48', emoji: '🎉', text: 'Happy, happy, clap and cheer!', fa: 'شاد، شاد، دست بزن و هورا بکش!', sub: 'جشن با ریتم' }
  );
})();


/* ==== assets/js/data/reading-more-passages.js ==== */
/* پاراگراف‌های بیشتر برای بخش خواندن */
(function () {
  'use strict';
  var D = window.EA_DATA;
  D.passages = D.passages || [];
  function P(id, title, faTitle, emoji, s, f, q1, o1, a1, q2, sample) {
    D.passages.push({
      id: id, title: title, faTitle: faTitle, emoji: emoji,
      sentences: s, fa: f,
      questions: [
        { type: 'mcq', q: q1, options: o1, answer: a1 },
        { type: 'open', q: q2, sample: sample }
      ]
    });
  }
  P('pg10', 'My Family', 'خانواده من', '👨‍👩‍👧‍👦',
    ['I live with my mother, father and sister.', 'My father is a teacher.', 'My mother cooks good food.', 'My sister is six years old.', 'We play games in the evening.'],
    ['من با مادرم، پدرم و خواهرم زندگی می‌کنم.', 'پدرم معلم است.', 'مادرم غذای خوبی می‌پزد.', 'خواهرم شش سال دارد.', 'عصرها بازی می‌کنیم.'],
    'What is the father’s job?', ['A teacher', 'A doctor', 'A driver'], 0,
    'What games do you play with your family?', 'We play ball games in the evening.');
  P('pg11', 'My Cat', 'گربه من', '🐈',
    ['I have a small white cat.', 'Her name is Snow.', 'She likes to sleep on my bed.', 'She drinks milk every morning.', 'I love my cat very much.'],
    ['یک گربه کوچک سفید دارم.', 'اسمش برف است.', 'دوست دارد روی تخت من بخوابد.', 'هر صبح شیر می‌خورد.', 'گربه‌ام را خیلی دوست دارم.'],
    'Where does Snow like to sleep?', ['On the bed', 'In the garden', 'On the chair'], 0,
    'What is your pet’s name?', 'My cat’s name is Snow.');
  P('pg12', 'At the Park', 'در پارک', '🏞️',
    ['On Friday we go to the park.', 'My brother rides his bike.', 'I play with a red ball.', 'My mother sits under a tree.', 'We eat ice cream and go home.'],
    ['جمعه‌ها به پارک می‌رویم.', 'برادرم دوچرخه‌سواری می‌کند.', 'من با یک توپ قرمز بازی می‌کنم.', 'مادرم زیر درختی می‌نشیند.', 'بستنی می‌خوریم و به خانه می‌رویم.'],
    'What does the writer play with?', ['A red ball', 'A kite', 'A toy car'], 0,
    'What do you do in the park?', 'I play with my friends in the park.');
  P('pg13', 'Rainy Day', 'روز بارانی', '🌧️',
    ['Today it is raining.', 'I look out of the window.', 'The street is wet and clean.', 'I put on my boots and coat.', 'Then I jump in the puddles.'],
    ['امروز باران می‌بارد.', 'از پنجره بیرون را نگاه می‌کنم.', 'خیابان خیس و تمیز است.', 'چکمه و پالتویم را می‌پوشم.', 'بعد در آب‌های جمع‌شده می‌پرم.'],
    'What does the writer put on?', ['Boots and a coat', 'A hat and gloves', 'A shirt and shoes'], 0,
    'What do you do on a rainy day?', 'I read a book at home.');
  P('pg14', 'My School Bag', 'کیف مدرسه من', '🎒',
    ['My school bag is blue.', 'Inside it I have two books.', 'I also have a pencil and a ruler.', 'My lunch box is in the front pocket.', 'I carry my bag every day.'],
    ['کیف مدرسه‌ام آبی است.', 'داخلش دو کتاب دارم.', 'یک مداد و خط‌کش هم دارم.', 'جعبه ناهارم در جیب جلویی است.', 'هر روز کیسم را حمل می‌کنم.'],
    'What color is the school bag?', ['Blue', 'Green', 'Black'], 0,
    'What is in your school bag?', 'I have a book and a pencil in my bag.');
  P('pg15', 'The Little Bird', 'پرنده کوچک', '🐦',
    ['A little bird sits on my window.', 'It has brown wings and a yellow beak.', 'It sings a sweet song.', 'I give it some bread.', 'Then it flies away.'],
    ['پرنده کوچکی روی پنجره‌ام می‌نشیند.', 'بال‌های قهوه‌ای و نوک زرد دارد.', 'آواز شیرینی می‌خواند.', 'کمی نان به آن می‌دهم.', 'بعد پرواز می‌کند و می‌رود.'],
    'What color is the bird’s beak?', ['Yellow', 'Red', 'Blue'], 0,
    'What do you give to birds?', 'I give them some bread.');
  P('pg16', 'Going to the Market', 'رفتن به بازار', '🛒',
    ['My mother and I go to the market.', 'We buy fresh fruit and bread.', 'The apples are red and sweet.', 'I carry the small bag.', 'We say thank you and go home.'],
    ['من و مادرم به بازار می‌رویم.', 'میوه تازه و نان می‌خریم.', 'سیب‌ها قرمز و شیرین هستند.', 'کیف کوچک را حمل می‌کنم.', 'تشکر می‌کنیم و به خانه می‌رویم.'],
    'What do they buy at the market?', ['Fruit and bread', 'Milk and eggs', 'Books and pens'], 0,
    'What do you buy at the market?', 'We buy fruit and bread at the market.');
  P('pg17', 'My Best Friend', 'بهترین دوستم', '🤝',
    ['My best friend is Ali.', 'He sits next to me in class.', 'We share our books and pencils.', 'After school we play football.', 'He makes me laugh a lot.'],
    ['بهترین دوستم علی است.', 'در کلاس کنار من می‌نشیند.', 'کتاب‌ها و مدادهایمان را تقسیم می‌کنیم.', 'بعد از مدرسه فوتبال بازی می‌کنیم.', 'او مرا خیلی می‌خنداند.'],
    'What do they play after school?', ['Football', 'Basketball', 'Tennis'], 0,
    'What do you do with your best friend?', 'I play and study with my best friend.');
  P('pg18', 'Winter Fun', 'تفریح زمستانی', '⛄',
    ['Winter is cold and white.', 'I wear a warm coat and gloves.', 'My friends and I make a snowman.', 'We put a hat on his head.', 'Then we drink hot milk.'],
    ['زمستان سرد و سفید است.', 'پالتوی گرم و دستکش می‌پوشم.', 'من و دوستانم آدم‌برفی می‌سازیم.', 'کلاهی روی سرش می‌گذاریم.', 'بعد شیر داغ می‌نوشیم.'],
    'What do they put on the snowman?', ['A hat', 'A scarf', 'A shoe'], 0,
    'What do you do in winter?', 'I make a snowman with my friends.');
  P('pg19', 'The Big Garden', 'باغ بزرگ', '🌻',
    ['My grandfather has a big garden.', 'There are many flowers and trees.', 'The flowers are yellow and pink.', 'Bees fly from flower to flower.', 'I like to sit there and read.'],
    ['پدربزرگم یک باغ بزرگ دارد.', 'گل‌ها و درخت‌های زیادی در آن هستند.', 'گل‌ها زرد و صورتی هستند.', 'زنبورها از گلی به گل دیگر پرواز می‌کنند.', 'دوست دارم آنجا بنشینم و کتاب بخوانم.'],
    'What colors are the flowers?', ['Yellow and pink', 'Blue and white', 'Red and black'], 0,
    'What is in your garden?', 'There are flowers and trees in my garden.');
  P('pg20', 'My Birthday', 'تولد من', '🎂',
    ['Today is my birthday.', 'I am eight years old.', 'My mother makes a chocolate cake.', 'My friends bring me gifts.', 'We sing and eat cake together.'],
    ['امروز تولد من است.', 'هشت ساله شده‌ام.', 'مادرم کیک شکلاتی می‌پزد.', 'دوستانم برایم هدیه می‌آورند.', 'با هم آواز می‌خوانیم و کیک می‌خوریم.'],
    'How old is the writer?', ['Eight', 'Seven', 'Nine'], 0,
    'What do you do on your birthday?', 'I eat cake with my family.');
  P('pg21', 'The Bus Ride', 'سواری با اتوبوس', '🚌',
    ['I take the bus to school.', 'The bus is yellow and big.', 'I sit near the window.', 'I see shops and trees on the way.', 'I get off in front of my school.'],
    ['با اتوبوس به مدرسه می‌روم.', 'اتوبوس زرد و بزرگ است.', 'نزدیک پنجره می‌نشینم.', 'در راه مغازه‌ها و درخت‌ها را می‌بینم.', 'جلوی مدرسه‌ام پیاده می‌شوم.'],
    'Where does the writer sit?', ['Near the window', 'At the back', 'Next to the driver'], 0,
    'How do you go to school?', 'I go to school by bus.');
  P('pg22', 'Helping at Home', 'کمک در خانه', '🧹',
    ['I help my family at home.', 'I make my bed every morning.', 'I put my toys in the box.', 'My sister washes the dishes.', 'We are happy when the house is clean.'],
    ['در خانه به خانواده‌ام کمک می‌کنم.', 'هر صبح تختم را مرتب می‌کنم.', 'اسباب‌بازی‌هایم را در جعبه می‌گذارم.', 'خواهرم ظرف‌ها را می‌شوید.', 'وقتی خانه تمیز است خوشحالیم.'],
    'What does the sister do?', ['Washes the dishes', 'Makes the bed', 'Cooks dinner'], 0,
    'How do you help at home?', 'I tidy my room and help my mother.');
  P('pg23', 'The Blue Sea', 'دریای آبی', '🌊',
    ['In summer we go to the sea.', 'The water is blue and cool.', 'I swim with my father.', 'My sister builds a sand castle.', 'We watch the boats and eat ice cream.'],
    ['تابستان‌ها به دریا می‌رویم.', 'آب آبی و خنک است.', 'با پدرم شنا می‌کنم.', 'خواهرم قلعه شنی می‌سازد.', 'قایق‌ها را تماشا می‌کنیم و بستنی می‌خوریم.'],
    'What does the sister build?', ['A sand castle', 'A boat', 'A house'], 0,
    'What do you do at the sea?', 'I swim and play in the sand.');
  P('pg24', 'My Teacher', 'معلم من', '🧑‍🏫',
    ['My teacher is kind and smart.', 'She reads us funny stories.', 'She helps us write new words.', 'We sing songs in her class.', 'I say thank you to her every day.'],
    ['معلم من مهربان و باهوش است.', 'برایمان داستان‌های خنده‌دار می‌خواند.', 'به ما کمک می‌کند کلمه‌های جدید بنویسیم.', 'در کلاسش آواز می‌خوانیم.', 'هر روز از او تشکر می‌کنم.'],
    'What does the teacher read?', ['Funny stories', 'The news', 'A map'], 0,
    'What do you like about your teacher?', 'My teacher is kind and helps me learn.');
  P('pg25', 'The Farm', 'مزرعه', '🚜',
    ['My uncle lives on a farm.', 'He has cows, sheep and hens.', 'The cows eat grass in the field.', 'I collect eggs in a basket.', 'We drink fresh milk in the morning.'],
    ['عمویم در یک مزرعه زندگی می‌کند.', 'گاو، گوسفند و مرغ دارد.', 'گاوها در کشتزار علف می‌خورند.', 'تخم‌مرغ‌ها را در سبد جمع می‌کنم.', 'صبح شیر تازه می‌نوشیم.'],
    'What does the writer collect?', ['Eggs', 'Apples', 'Flowers'], 0,
    'What animals are on the farm?', 'There are cows, sheep and hens on the farm.');
  P('pg26', 'A Trip to the Zoo', 'سفر به باغ‌وحش', '🦁',
    ['On Friday we visit the zoo.', 'I see a big lion and a tall giraffe.', 'The monkeys jump and play.', 'The elephant has long ears.', 'I take many pictures with my camera.'],
    ['جمعه‌ها به باغ‌وحش می‌رویم.', 'شیر بزرگی و زرافه بلندی می‌بینم.', 'میمون‌ها می‌پرند و بازی می‌کنند.', 'فیل گوش‌های بلندی دارد.', 'با دوربینم عکس‌های زیادی می‌گیرم.'],
    'Which animal has long ears?', ['The elephant', 'The lion', 'The monkey'], 0,
    'What animal do you like at the zoo?', 'I like the monkeys at the zoo.');
  P('pg27', 'Night Time', 'وقت شب', '🌙',
    ['The night is dark and quiet.', 'The moon and stars shine in the sky.', 'I brush my teeth and put on my pajamas.', 'My mother reads me a story.', 'Then I sleep in my warm bed.'],
    ['شب تاریک و آرام است.', 'ماه و ستاره‌ها در آسمان می‌درخشند.', 'دندان‌هایم را مسواک می‌زنم و لباس خوابم را می‌پوشم.', 'مادرم برایم داستان می‌خواند.', 'بعد در تخت گرمم می‌خوابم.'],
    'Who reads a story to the writer?', ['Mother', 'Father', 'Sister'], 0,
    'What do you do before bed?', 'I brush my teeth and read a book.');
})();


/* ==== assets/js/data/vocab.js ==== */
/* بانک واژگان موضوعی — ۱۶ موضوع، هر کلمه با معنی، تصویر، مثال و تمرین */
(function () {
  'use strict';
  window.EA_DATA = window.EA_DATA || {};

  EA_DATA.vocab = [
    {
      id: 'animals', title: 'Animals', fa: 'حیوانات', icon: '🐾', color: '#3D8F6D', soft: '#E8F6EE',
      words: [
        { w: 'cat', fa: 'گربه', e: '🐈', ex: 'The cat sleeps on the sofa.' },
        { w: 'dog', fa: 'سگ', e: '🐶', ex: 'My dog likes to run in the park.' },
        { w: 'bird', fa: 'پرنده', e: '🐦', ex: 'A little bird sings in the tree.' },
        { w: 'fish', fa: 'ماهی', e: '🐟', ex: 'The fish swims in the pond.' },
        { w: 'rabbit', fa: 'خرگوش', e: '🐰', ex: 'The rabbit has long ears.' },
        { w: 'horse', fa: 'اسب', e: '🐴', ex: 'The horse runs very fast.' },
        { w: 'cow', fa: 'گاو', e: '🐄', ex: 'The cow eats grass on the farm.' },
        { w: 'sheep', fa: 'گوسفند', e: '🐑', ex: 'The sheep has soft white wool.' },
        { w: 'duck', fa: 'اردک', e: '🦆', ex: 'The duck swims in the lake.' },
        { w: 'lion', fa: 'شیر', e: '🦁', ex: 'The lion has a big mane.' },
        { w: 'elephant', fa: 'فیل', e: '🐘', ex: 'An elephant has a long trunk.' },
        { w: 'monkey', fa: 'میمون', e: '🐒', ex: 'The monkey climbs the tall tree.' }
      ]
    },
    {
      id: 'food', title: 'Food', fa: 'غذاها', icon: '🍽️', color: '#E07A4F', soft: '#FDEEE6',
      words: [
        { w: 'bread', fa: 'نان', e: '🍞', ex: 'I eat bread for breakfast.' },
        { w: 'rice', fa: 'برنج', e: '🍚', ex: 'We eat rice and chicken for dinner.' },
        { w: 'milk', fa: 'شیر', e: '🥛', ex: 'She drinks a glass of milk.' },
        { w: 'egg', fa: 'تخم‌مرغ', e: '🥚', ex: 'My mom cooks an egg for me.' },
        { w: 'cheese', fa: 'پنیر', e: '🧀', ex: 'The mouse likes cheese.' },
        { w: 'pizza', fa: 'پیتزا', e: '🍕', ex: 'We share a big pizza.' },
        { w: 'soup', fa: 'سوپ', e: '🍲', ex: 'Hot soup is good on a cold day.' },
        { w: 'sandwich', fa: 'ساندویچ', e: '🥪', ex: 'I put cheese in my sandwich.' },
        { w: 'chicken', fa: 'مرغ', e: '🍗', ex: 'Dad cooks chicken with rice.' },
        { w: 'salad', fa: 'سالاد', e: '🥗', ex: 'This salad has fresh tomatoes.' },
        { w: 'pasta', fa: 'ماکارونی', e: '🍝', ex: 'I like pasta with red sauce.' },
        { w: 'cake', fa: 'کیک', e: '🎂', ex: 'The birthday cake is sweet.' }
      ]
    },
    {
      id: 'fruits', title: 'Fruits', fa: 'میوه‌ها', icon: '🍎', color: '#D9534F', soft: '#FDECEC',
      words: [
        { w: 'apple', fa: 'سیب', e: '🍎', ex: 'The apple is red and sweet.' },
        { w: 'banana', fa: 'موز', e: '🍌', ex: 'The monkey eats a banana.' },
        { w: 'orange', fa: 'پرتقال', e: '🍊', ex: 'I drink orange juice every morning.' },
        { w: 'grape', fa: 'انگور', e: '🍇', ex: 'The grape is small and purple.' },
        { w: 'pear', fa: 'گلابی', e: '🍐', ex: 'The pear is green and juicy.' },
        { w: 'peach', fa: 'هلو', e: '🍑', ex: 'A peach has soft skin.' },
        { w: 'mango', fa: 'انبه', e: '🥭', ex: 'Mango is my favorite fruit.' },
        { w: 'lemon', fa: 'لیمو', e: '🍋', ex: 'A lemon is very sour.' },
        { w: 'strawberry', fa: 'توت‌فرنگی', e: '🍓', ex: 'The strawberry is small and red.' },
        { w: 'watermelon', fa: 'هندوانه', e: '🍉', ex: 'We eat watermelon in summer.' },
        { w: 'cherry', fa: 'گیلاس', e: '🍒', ex: 'The cherry has a long stem.' },
        { w: 'pineapple', fa: 'آناناس', e: '🍍', ex: 'The pineapple has a green crown.' }
      ]
    },
    {
      id: 'colors', title: 'Colors', fa: 'رنگ‌ها', icon: '🎨', color: '#7C6BE8', soft: '#EFECFE',
      words: [
        { w: 'red', fa: 'قرمز', e: '🔴', ex: 'The red ball is in the box.' },
        { w: 'blue', fa: 'آبی', e: '🔵', ex: 'The sky is blue today.' },
        { w: 'green', fa: 'سبز', e: '🟢', ex: 'The green frog sits on a leaf.' },
        { w: 'yellow', fa: 'زرد', e: '🟡', ex: 'I have a yellow pencil.' },
        { w: 'silver', fa: 'نقره‌ای', e: '🥈', ex: 'The silver coin shines in the sun.' },
        { w: 'purple', fa: 'بنفش', e: '🟣', ex: 'The purple flower smells nice.' },
        { w: 'pink', fa: 'صورتی', e: '🩷', ex: 'The pig is pink and fat.' },
        { w: 'black', fa: 'سیاه', e: '⚫', ex: 'My cat is black and white.' },
        { w: 'white', fa: 'سفید', e: '⚪', ex: 'The snow is white.' },
        { w: 'brown', fa: 'قهوه‌ای', e: '🟤', ex: 'The bear is big and brown.' },
        { w: 'gray', fa: 'خاکستری', e: '🩶', ex: 'The elephant is gray.' },
        { w: 'gold', fa: 'طلایی', e: '🥇', ex: 'She finds a gold key.' }
      ]
    },
    {
      id: 'body', title: 'My Body', fa: 'اعضای بدن', icon: '🖐️', color: '#C77A2E', soft: '#FBF0E3',
      words: [
        { w: 'head', fa: 'سر', e: '🙂', ex: 'Put the hat on your head.' },
        { w: 'eye', fa: 'چشم', e: '👁️', ex: 'I see with my eye.' },
        { w: 'ear', fa: 'گوش', e: '👂', ex: 'I hear with my ear.' },
        { w: 'nose', fa: 'بینی', e: '👃', ex: 'The dog has a black nose.' },
        { w: 'mouth', fa: 'دهان', e: '👄', ex: 'Open your mouth and say ah.' },
        { w: 'tooth', fa: 'دندان', e: '🦷', ex: 'I brush my tooth every night.' },
        { w: 'hand', fa: 'دست', e: '✋', ex: 'Wash your hand before lunch.' },
        { w: 'arm', fa: 'بازو', e: '💪', ex: 'He raises his arm to answer.' },
        { w: 'leg', fa: 'پا (ساق)', e: '🦵', ex: 'My leg is strong.' },
        { w: 'foot', fa: 'پا (کف پا)', e: '🦶', ex: 'My left foot is in the water.' },
        { w: 'hair', fa: 'مو', e: '💇', ex: 'Her hair is long and black.' },
        { w: 'finger', fa: 'انگشت', e: '👆', ex: 'Point to the map with your finger.' }
      ]
    },
    {
      id: 'family', title: 'Family', fa: 'خانواده', icon: '👨‍👩‍👧‍👦', color: '#C25B86', soft: '#FBEBF2',
      words: [
        { w: 'mother', fa: 'مادر', e: '👩', ex: 'My mother reads me a story.' },
        { w: 'father', fa: 'پدر', e: '👨', ex: 'My father plays football with me.' },
        { w: 'sister', fa: 'خواهر', e: '👧', ex: 'My sister is six years old.' },
        { w: 'brother', fa: 'برادر', e: '👦', ex: 'My brother likes to draw.' },
        { w: 'grandmother', fa: 'مادربزرگ', e: '👵', ex: 'My grandmother makes nice bread.' },
        { w: 'grandfather', fa: 'پدربزرگ', e: '👴', ex: 'My grandfather tells funny stories.' },
        { w: 'baby', fa: 'نوزاد', e: '👶', ex: 'The baby is sleeping.' },
        { w: 'aunt', fa: 'عمه / خاله', e: '👩‍🦱', ex: 'My aunt lives near the park.' },
        { w: 'uncle', fa: 'عمو / دایی', e: '👨‍🦱', ex: 'My uncle has a big van.' },
        { w: 'cousin', fa: 'پسرعمو / دخترعمو', e: '🧒', ex: 'My cousin and I play together.' },
        { w: 'family', fa: 'خانواده', e: '🏡', ex: 'My family eats dinner together.' },
        { w: 'friend', fa: 'دوست', e: '🧑‍🤝‍🧑', ex: 'My friend sits next to me.' }
      ]
    },
    {
      id: 'school', title: 'School', fa: 'مدرسه', icon: '🏫', color: '#3E7BD6', soft: '#E8F1FD',
      words: [
        { w: 'teacher', fa: 'معلم', e: '👩‍🏫', ex: 'Our teacher is very kind.' },
        { w: 'student', fa: 'دانش‌آموز', e: '🧑‍🎓', ex: 'Every student has a book.' },
        { w: 'book', fa: 'کتاب', e: '📖', ex: 'I read a book in class.' },
        { w: 'pencil', fa: 'مداد', e: '✏️', ex: 'I write with a pencil.' },
        { w: 'pen', fa: 'خودکار', e: '🖊️', ex: 'This pen is blue.' },
        { w: 'ruler', fa: 'خط‌کش', e: '📏', ex: 'I draw a line with a ruler.' },
        { w: 'eraser', fa: 'پاک‌کن', e: '🧽', ex: 'I use an eraser to fix my word.' },
        { w: 'bag', fa: 'کیف', e: '🎒', ex: 'My bag is behind the chair.' },
        { w: 'desk', fa: 'میز', e: '🪑', ex: 'The book is on the desk.' },
        { w: 'chair', fa: 'صندلی', e: '💺', ex: 'Please sit on the chair.' },
        { w: 'notebook', fa: 'دفتر', e: '📓', ex: 'I write a story in my notebook.' },
        { w: 'classroom', fa: 'کلاس درس', e: '🏫', ex: 'Our classroom has a big window.' }
      ]
    },
    {
      id: 'home', title: 'Home', fa: 'وسایل خانه', icon: '🏠', color: '#B5654A', soft: '#FBECE7',
      words: [
        { w: 'house', fa: 'خانه', e: '🏠', ex: 'My house has a red roof.' },
        { w: 'door', fa: 'در', e: '🚪', ex: 'Please close the door.' },
        { w: 'window', fa: 'پنجره', e: '🪟', ex: 'The cat looks out of the window.' },
        { w: 'table', fa: 'میز', e: '🪵', ex: 'Dinner is on the table.' },
        { w: 'bed', fa: 'تخت‌خواب', e: '🛏️', ex: 'My bed is next to the window.' },
        { w: 'lamp', fa: 'چراغ', e: '💡', ex: 'The lamp is on the desk.' },
        { w: 'mirror', fa: 'آینه', e: '🪞', ex: 'I see my face in the mirror.' },
        { w: 'kitchen', fa: 'آشپزخانه', e: '🍳', ex: 'Mom is cooking in the kitchen.' },
        { w: 'bathroom', fa: 'حمام', e: '🛁', ex: 'The bathroom is next to my room.' },
        { w: 'pillow', fa: 'بالش', e: '🛌', ex: 'My pillow is soft and white.' },
        { w: 'blanket', fa: 'پتو', e: '🧣', ex: 'I use a warm blanket in winter.' },
        { w: 'sofa', fa: 'مبل', e: '🛋️', ex: 'We sit on the sofa and read.' }
      ]
    },
    {
      id: 'nature', title: 'Nature', fa: 'طبیعت', icon: '🌳', color: '#2F8F6B', soft: '#E5F5EE',
      words: [
        { w: 'tree', fa: 'درخت', e: '🌳', ex: 'A tall tree is near the river.' },
        { w: 'flower', fa: 'گل', e: '🌸', ex: 'This flower is pink.' },
        { w: 'grass', fa: 'علف', e: '🌿', ex: 'The grass is green and wet.' },
        { w: 'mountain', fa: 'کوه', e: '⛰️', ex: 'The mountain has a white top.' },
        { w: 'river', fa: 'رودخانه', e: '🏞️', ex: 'The river runs to the sea.' },
        { w: 'sea', fa: 'دریا', e: '🌊', ex: 'We swim in the sea.' },
        { w: 'forest', fa: 'جنگل', e: '🌲', ex: 'Many animals live in the forest.' },
        { w: 'leaf', fa: 'برگ', e: '🍃', ex: 'A green leaf falls from the tree.' },
        { w: 'breeze', fa: 'نسیم', e: '🍃', ex: 'A cool breeze moves the leaves.' },
        { w: 'sunrise', fa: 'طلوع', e: '🌅', ex: 'We watch the sunrise from the hill.' },
        { w: 'cloud', fa: 'ابر', e: '☁️', ex: 'A white cloud is in the sky.' },
        { w: 'rain', fa: 'باران', e: '🌧️', ex: 'The rain makes the grass green.' }
      ]
    },
    {
      id: 'travel', title: 'Travel', fa: 'سفر', icon: '🧳', color: '#2E8FA3', soft: '#E5F4F7',
      words: [
        { w: 'travel', fa: 'سفر کردن', e: '✈️', ex: 'We travel to a new city in summer.' },
        { w: 'suitcase', fa: 'چمدان', e: '🧳', ex: 'My suitcase is full of clothes.' },
        { w: 'ticket', fa: 'بلیت', e: '🎫', ex: 'Dad has a ticket for the train.' },
        { w: 'map', fa: 'نقشه', e: '🗺️', ex: 'We look at the map to find the way.' },
        { w: 'hotel', fa: 'هتل', e: '🏨', ex: 'Our hotel is near the beach.' },
        { w: 'camera', fa: 'دوربین', e: '📷', ex: 'I take a photo with my camera.' },
        { w: 'airport', fa: 'فرودگاه', e: '🛫', ex: 'The plane is at the airport.' },
        { w: 'beach', fa: 'ساحل', e: '🏖️', ex: 'The children play on the beach.' },
        { w: 'island', fa: 'جزیره', e: '🏝️', ex: 'A small island is in the sea.' },
        { w: 'road', fa: 'جاده', e: '🛣️', ex: 'The road goes to the mountains.' },
        { w: 'bridge', fa: 'پل', e: '🌉', ex: 'We walk across the bridge.' },
        { w: 'tent', fa: 'چادر', e: '⛺', ex: 'We sleep in a tent in the forest.' }
      ]
    },
    {
      id: 'sports', title: 'Sports', fa: 'ورزش', icon: '⚽', color: '#D9772E', soft: '#FDF0E2',
      words: [
        { w: 'football', fa: 'فوتبال', e: '⚽', ex: 'The boys play football after school.' },
        { w: 'basketball', fa: 'بسکتبال', e: '🏀', ex: 'She throws the basketball high.' },
        { w: 'tennis', fa: 'تنیس', e: '🎾', ex: 'We play tennis on Saturday.' },
        { w: 'swimming', fa: 'شنا', e: '🏊', ex: 'Swimming is fun in summer.' },
        { w: 'running', fa: 'دویدن', e: '🏃', ex: 'Running every day makes me strong.' },
        { w: 'jumping', fa: 'پریدن', e: '🤸', ex: 'Jumping high is easy for the rabbit.' },
        { w: 'cycling', fa: 'دوچرخه‌سواری', e: '🚴', ex: 'Cycling in the park is great.' },
        { w: 'skiing', fa: 'اسکی', e: '⛷️', ex: 'Skiing is a winter sport.' },
        { w: 'volleyball', fa: 'والیبال', e: '🏐', ex: 'We play volleyball in the gym.' },
        { w: 'baseball', fa: 'بیسبال', e: '⚾', ex: 'I play baseball with my friends.' },
        { w: 'medal', fa: 'مدال', e: '🏅', ex: 'The winner gets a gold medal.' },
        { w: 'team', fa: 'تیم', e: '👥', ex: 'Our team plays together.' }
      ]
    },
    {
      id: 'feelings', title: 'Feelings', fa: 'احساسات', icon: '😊', color: '#D96A86', soft: '#FCEBF0',
      words: [
        { w: 'happy', fa: 'خوشحال', e: '😊', ex: 'I am happy when I see my friends.' },
        { w: 'sad', fa: 'ناراحت', e: '😢', ex: 'The boy is sad because he lost his ball.' },
        { w: 'angry', fa: 'عصبانی', e: '😠', ex: 'Do not be angry. Let us talk.' },
        { w: 'scared', fa: 'ترسیده', e: '😨', ex: 'The little mouse is scared of the cat.' },
        { w: 'tired', fa: 'خسته', e: '😴', ex: 'I am tired after the long walk.' },
        { w: 'brave', fa: 'شجاع', e: '🦁', ex: 'The brave girl helps the lost dog.' },
        { w: 'hungry', fa: 'گرسنه', e: '🍽️', ex: 'The baby is hungry and wants milk.' },
        { w: 'thirsty', fa: 'تشنه', e: '🥤', ex: 'After running, I am very thirsty.' },
        { w: 'excited', fa: 'هیجان‌زده', e: '🤩', ex: 'We are excited about the school trip.' },
        { w: 'proud', fa: 'مفتخر', e: '🥹', ex: 'Mom is proud of my story.' },
        { w: 'calm', fa: 'آرام', e: '😌', ex: 'The sea is calm this morning.' },
        { w: 'surprised', fa: 'متعجب', e: '😮', ex: 'I am surprised by the big gift.' }
      ]
    },
    {
      id: 'jobs', title: 'Jobs', fa: 'شغل‌ها', icon: '👩‍⚕️', color: '#5B6FC9', soft: '#ECEEFB',
      words: [
        { w: 'doctor', fa: 'پزشک', e: '👩‍⚕️', ex: 'The doctor helps sick children.' },
        { w: 'baker', fa: 'نانوا', e: '🧑‍🍳', ex: 'The baker makes fresh bread every morning.' },
        { w: 'nurse', fa: 'پرستار', e: '👨‍⚕️', ex: 'The nurse gives me a glass of water.' },
        { w: 'farmer', fa: 'کشاورز', e: '👨‍🌾', ex: 'The farmer works on the farm.' },
        { w: 'pilot', fa: 'خلبان', e: '👩‍✈️', ex: 'The pilot flies a big plane.' },
        { w: 'cook', fa: 'آشپز', e: '👨‍🍳', ex: 'The cook makes soup for lunch.' },
        { w: 'driver', fa: 'راننده', e: '🚌', ex: 'The bus driver smiles at us.' },
        { w: 'dentist', fa: 'دندان‌پزشک', e: '🦷', ex: 'The dentist checks my teeth.' },
        { w: 'officer', fa: 'افسر پلیس', e: '👮', ex: 'The police officer helps people.' },
        { w: 'artist', fa: 'هنرمند', e: '👩‍🎨', ex: 'The artist paints a colorful picture.' },
        { w: 'scientist', fa: 'دانشمند', e: '👩‍🔬', ex: 'The scientist looks at the stars.' },
        { w: 'writer', fa: 'نویسنده', e: '✍️', ex: 'The writer makes a new story.' }
      ]
    },
    {
      id: 'vehicles', title: 'Vehicles', fa: 'وسایل نقلیه', icon: '🚗', color: '#4A78B8', soft: '#E9F1FB',
      words: [
        { w: 'car', fa: 'ماشین', e: '🚗', ex: 'The red car is very fast.' },
        { w: 'bus', fa: 'اتوبوس', e: '🚌', ex: 'I go to school by bus.' },
        { w: 'train', fa: 'قطار', e: '🚂', ex: 'The train goes through the tunnel.' },
        { w: 'airplane', fa: 'هواپیما', e: '✈️', ex: 'The airplane flies above the clouds.' },
        { w: 'boat', fa: 'قایق', e: '🚤', ex: 'We row a boat on the lake.' },
        { w: 'ship', fa: 'کشتی', e: '🚢', ex: 'The ship sails across the sea.' },
        { w: 'truck', fa: 'کامیون', e: '🚛', ex: 'The truck carries apples to the shop.' },
        { w: 'bicycle', fa: 'دوچرخه', e: '🚲', ex: 'She rides her bicycle to the park.' },
        { w: 'motorcycle', fa: 'موتورسیکلت', e: '🏍️', ex: 'The motorcycle is loud.' },
        { w: 'helicopter', fa: 'هلیکوپتر', e: '🚁', ex: 'A helicopter flies over the town.' },
        { w: 'submarine', fa: 'زیردریایی', e: '🛥️', ex: 'A submarine travels under the sea.' },
        { w: 'ambulance', fa: 'آمبولانس', e: '🚑', ex: 'The ambulance goes to the hospital.' }
      ]
    },
    {
      id: 'space', title: 'Space', fa: 'فضا', icon: '🪐', color: '#5558B8', soft: '#EBEBFB',
      words: [
        { w: 'space', fa: 'فضا', e: '🌌', ex: 'Stars shine in space.' },
        { w: 'galaxy', fa: 'کهکشان', e: '🌌', ex: 'Our galaxy has millions of stars.' },
        { w: 'satellite', fa: 'ماهواره', e: '🛰️', ex: 'A satellite flies around the Earth.' },
        { w: 'star', fa: 'ستاره', e: '⭐', ex: 'I can see a bright star.' },
        { w: 'planet', fa: 'سیاره', e: '🪐', ex: 'Mars is a red planet.' },
        { w: 'earth', fa: 'زمین', e: '🌍', ex: 'The Earth is our home.' },
        { w: 'rocket', fa: 'موشک', e: '🚀', ex: 'The rocket flies to the Moon.' },
        { w: 'astronaut', fa: 'فضانورد', e: '🧑‍🚀', ex: 'The astronaut walks on the Moon.' },
        { w: 'spacesuit', fa: 'لباس فضانوردی', e: '🥽', ex: 'An astronaut wears a spacesuit.' },
        { w: 'comet', fa: 'ستاره دنباله‌دار', e: '☄️', ex: 'A comet has a long bright tail.' },
        { w: 'telescope', fa: 'تلسکوپ', e: '🔭', ex: 'We look at the stars with a telescope.' },
        { w: 'alien', fa: 'موجود فضایی', e: '👽', ex: 'The friendly alien has three eyes.' }
      ]
    },
    {
      id: 'sea', title: 'Sea Life', fa: 'دریا و موجودات دریایی', icon: '🐠', color: '#1E8FA3', soft: '#E3F5F8',
      words: [
        { w: 'seal', fa: 'فک دریایی', e: '🦭', ex: 'The seal swims fast in cold water.' },
        { w: 'dolphin', fa: 'دلفین', e: '🐬', ex: 'The dolphin jumps out of the water.' },
        { w: 'whale', fa: 'نهنگ', e: '🐋', ex: 'The blue whale is very big.' },
        { w: 'shark', fa: 'کوسه', e: '🦈', ex: 'The shark has sharp teeth.' },
        { w: 'octopus', fa: 'هشت‌پا', e: '🐙', ex: 'The octopus has eight arms.' },
        { w: 'crab', fa: 'خرچنگ', e: '🦀', ex: 'The crab walks on the sand.' },
        { w: 'turtle', fa: 'لاک‌پشت دریایی', e: '🐢', ex: 'The turtle swims slowly.' },
        { w: 'seahorse', fa: 'اسب دریایی', e: '🌊', ex: 'A seahorse is small and slow.' },
        { w: 'jellyfish', fa: 'عروس دریایی', e: '🪼', ex: 'The jellyfish floats in the sea.' },
        { w: 'starfish', fa: 'ستاره دریایی', e: '⭐', ex: 'I find a starfish on the beach.' },
        { w: 'coral', fa: 'مرجان', e: '🪸', ex: 'Colorful coral grows in the sea.' },
        { w: 'shell', fa: 'صدف', e: '🐚', ex: 'She puts a pretty shell in her pocket.' }
      ]
    }
    ,
    {
      id: 'actions', title: 'Actions', fa: 'افعال/حرکات', icon: '🏃', color: '#D9772E', soft: '#FDF0E2',
      words: [
        { w: 'run', fa: 'دویدن', e: '🏃', ex: 'I run in the park every morning.' },
        { w: 'jump', fa: 'پریدن', e: '🤸', ex: 'The frog can jump very high.' },
        { w: 'walk', fa: 'راه رفتن', e: '🚶', ex: 'We walk to school together.' },
        { w: 'sit', fa: 'نشستن', e: '🪑', ex: 'Please sit on the chair.' },
        { w: 'stand', fa: 'ایستادن', e: '🧍', ex: 'Stand up when the teacher comes.' },
        { w: 'clap', fa: 'کف زدن', e: '👏', ex: 'Clap your hands and sing along.' },
        { w: 'dance', fa: 'رقصیدن', e: '💃', ex: 'The children dance to the music.' },
        { w: 'sing', fa: 'آواز خواندن', e: '🎤', ex: 'She likes to sing a happy song.' },
        { w: 'read', fa: 'خواندن', e: '📖', ex: 'I read a story before bed.' },
        { w: 'write', fa: 'نوشتن', e: '✍️', ex: 'Write your name on the paper.' },
        { w: 'draw', fa: 'کشیدن', e: '🎨', ex: 'Draw a picture of your house.' },
        { w: 'play', fa: 'بازی کردن', e: '⚽', ex: 'We play football in the yard.' },
        { w: 'eat', fa: 'خوردن', e: '🍽️', ex: 'Eat your breakfast before school.' },
        { w: 'drink', fa: 'نوشیدن', e: '🥤', ex: 'Drink a glass of water.' },
        { w: 'sleep', fa: 'خوابیدن', e: '😴', ex: 'I sleep in my bed.' },
        { w: 'smile', fa: 'لبخند زدن', e: '😊', ex: 'Smile and be happy.' },
        { w: 'wave', fa: 'دست تکان دادن', e: '👋', ex: 'Wave goodbye to your friend.' },
        { w: 'listen', fa: 'گوش دادن', e: '👂', ex: 'Listen to the teacher carefully.' }
      ]
    },
    {
      id: 'numbers', title: 'Numbers', fa: 'اعداد', icon: '🔢', color: '#3E8EDE', soft: '#E8F2FD',
      words: [
        { w: 'one', fa: 'یک', e: '1️⃣', ex: 'I have one apple.' },
        { w: 'two', fa: 'دو', e: '2️⃣', ex: 'Two birds sit on the tree.' },
        { w: 'three', fa: 'سه', e: '3️⃣', ex: 'Three cats play in the yard.' },
        { w: 'four', fa: 'چهار', e: '4️⃣', ex: 'Four wheels on the car.' },
        { w: 'five', fa: 'پنج', e: '5️⃣', ex: 'Five fingers on each hand.' },
        { w: 'six', fa: 'شش', e: '6️⃣', ex: 'Six days in a school week.' },
        { w: 'seven', fa: 'هفت', e: '7️⃣', ex: 'Seven colors in the rainbow.' },
        { w: 'eight', fa: 'هشت', e: '8️⃣', ex: 'Eight legs on a spider.' },
        { w: 'nine', fa: 'نه', e: '9️⃣', ex: 'Nine players on the team.' },
        { w: 'ten', fa: 'ده', e: '🔟', ex: 'I can count to ten.' }
      ]
    }

  ];
})();


/* ==== assets/js/data/vocab-more.js ==== */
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


/* ==== assets/js/data/vocab-more-topics.js ==== */
/* کلمه‌های تازه برای ۱۸ موضوع اصلی واژگان */
(function () {
  'use strict';
  var D = window.EA_DATA;
  D.addVocabBatch([
    { id: 'animals', words: [
      ['tiger', 'ببر', '🐯'], ['bear', 'خرس', '🐻'], ['wolf', 'گرگ', '🐺'], ['fox', 'روباه', '🦊'], ['deer', 'گوزن', '🦌'],
      ['goat', 'بز', '🐐'], ['pig', 'خوک', '🐷'], ['hen', 'مرغ', '🐔'], ['chick', 'جوجه', '🐤'], ['mouse', 'موش', '🐭'],
      ['frog', 'قورباغه', '🐸'], ['turtle', 'لاک‌پشت', '🐢'], ['snake', 'مار', '🐍'], ['spider', 'عنکبوت', '🕷️'], ['ant', 'مورچه', '🐜'],
      ['bee', 'زنبور', '🐝'], ['owl', 'جغد', '🦉'], ['eagle', 'عقاب', '🦅'], ['parrot', 'طوطی', '🦜'], ['panda', 'پاندا', '🐼'],
      ['koala', 'کوالا', '🐨'], ['zebra', 'گورخر', '🦓'], ['giraffe', 'زرافه', '🦒'], ['camel', 'شتر', '🐫'], ['donkey', 'الاغ', '🫏'],
      ['kangaroo', 'کانگورو', '🦘'], ['penguin', 'پنگوئن', '🐧'], ['dolphin', 'دلفین', '🐬'], ['whale', 'نهنگ', '🐋'], ['squirrel', 'سنجاب', '🐿️'],
      ['hedgehog', 'جوجه‌تیغی', '🦔'], ['bat', 'خفاش', '🦇'], ['crocodile', 'تمساح', '🐊'], ['dinosaur', 'دایناسور', '🦕'], ['butterfly', 'پروانه', '🦋']
    ] },
    { id: 'food', words: [
      ['butter', 'کره', '🧈'], ['honey', 'عسل', '🍯'], ['sugar', 'شکر', '🍬'], ['salt', 'نمک', '🧂'], ['oil', 'روغن', '🫗'],
      ['juice', 'آبمیوه', '🧃'], ['water', 'آب', '💧'], ['tea', 'چای', '🍵'], ['meat', 'گوشت', '🥩'], ['burger', 'همبرگر', '🍔'],
      ['fries', 'سیب‌زمینی سرخ‌کرده', '🍟'], ['noodles', 'نودل', '🍜'], ['pancake', 'پنکیک', '🥞'], ['cookie', 'کلوچه', '🍪'], ['candy', 'آب‌نبات', '🍬'],
      ['chocolate', 'شکلات', '🍫'], ['popcorn', 'پاپ‌کورن', '🍿'], ['yogurt', 'ماست', '🍶'], ['cream', 'خامه', '🍨'], ['flour', 'آرد', '🌾'],
      ['dough', 'خمیر', '🥟'], ['pepper', 'فلفل', '🌶️'], ['carrot', 'هویج', '🥕'], ['potato', 'سیب‌زمینی', '🥔'], ['tomato', 'گوجه‌فرنگی', '🍅'],
      ['onion', 'پیاز', '🧅'], ['corn', 'ذرت', '🌽'], ['beans', 'لوبیا', '🫘'], ['nuts', 'آجیل', '🥜'], ['breakfast', 'صبحانه', '🥞'],
      ['lunch', 'ناهار', '🍱'], ['dinner', 'شام', '🍽️'], ['snack', 'میان‌وعده', '🥨'], ['dessert', 'دسر', '🍰']
    ] },
    { id: 'fruits', words: [
      ['kiwi', 'کیوی', '🥝'], ['plum', 'آلو', '🟣'], ['coconut', 'نارگیل', '🥥'], ['apricot', 'زردآلو', '🍑'], ['pomegranate', 'انار', '🔴'],
      ['fig', 'انجیر', '🌿'], ['date', 'خرما', '🌴'], ['avocado', 'آووکادو', '🥑'], ['blueberry', 'بلوبری', '🫐'], ['raspberry', 'تمشک', '🍓'],
      ['lime', 'لیموترش', '🍈'], ['papaya', 'پاپایا', '🥭'], ['grapefruit', 'گریپ‌فروت', '🍊']
    ] },
    { id: 'colors', words: [
      ['violet', 'بنفش روشن', '🟣'], ['turquoise', 'فیروزه‌ای', '🔵'], ['beige', 'کرم', '🟫'], ['maroon', 'زرشکی', '🍷'],
      ['coral', 'مرجانی', '🟠'], ['navy', 'سرمه‌ای', '🔵'], ['indigo', 'نیلی', '🟣'], ['cream', 'شیری', '🥛']
    ] },
    { id: 'body', words: [
      ['neck', 'گردن', '🧣'], ['shoulder', 'شانه', '💪'], ['back', 'پشت', '🔙'], ['chest', 'سینه', '🫀'], ['stomach', 'شکم', '🫃'],
      ['knee', 'زانو', '🦵'], ['elbow', 'آرنج', '💪'], ['wrist', 'مچ دست', '⌚'], ['ankle', 'قوزک پا', '🦶'], ['toe', 'انگشت پا', '🦶'],
      ['tongue', 'زبان', '👅'], ['lip', 'لب', '👄'], ['face', 'صورت', '😊'], ['skin', 'پوست', '🧴'], ['heart', 'قلب', '❤️'],
      ['brain', 'مغز', '🧠'], ['bone', 'استخوان', '🦴'], ['nail', 'ناخن', '💅'], ['cheek', 'گونه', '😊'], ['chin', 'چانه', '🙂']
    ] },
    { id: 'family', words: [
      ['mom', 'مامان', '👩'], ['dad', 'بابا', '👨'], ['son', 'پسر', '👦'], ['daughter', 'دختر', '👧'], ['child', 'کودک', '🧒'],
      ['parents', 'والدین', '👪'], ['grandparents', 'پدربزرگ و مادربزرگ', '👴'], ['nephew', 'برادرزاده یا خواهرزاده', '👦'], ['niece', 'خواهرزاده یا برادرزاده', '👧'], ['twin', 'دوقلو', '👯'],
      ['neighbor', 'همسایه', '🏘️'], ['guest', 'مهمان', '🧑', 'We have a guest today.']
    ] },
    { id: 'school', words: [
      ['class', 'کلاس', '🏫'], ['lesson', 'درس', '📘'], ['homework', 'تکلیف', '📚'], ['test', 'آزمون', '📝'], ['exam', 'امتحان', '📄'],
      ['question', 'پرسش', '❓'], ['answer', 'جواب', '✅'], ['story', 'داستان', '📖'], ['picture', 'تصویر', '🖼️'], ['paper', 'کاغذ', '📄'],
      ['glue', 'چسب', '🧴'], ['scissors', 'قیچی', '✂️'], ['crayon', 'مدادشمعی', '🖍️'], ['paint', 'رنگ', '🎨'], ['board', 'تخته', '🧑‍🏫'],
      ['library', 'کتابخانه', '📚'], ['alphabet', 'الفبا', '🔤'], ['number', 'عدد', '🔢']
    ] },
    { id: 'home', words: [
      ['room', 'اتاق', '🛏️'], ['wall', 'دیوار', '🧱'], ['floor', 'کف زمین', '⬇️'], ['roof', 'سقف', '🏠'], ['clock', 'ساعت دیواری', '🕰️'],
      ['shelf', 'قفسه', '📚'], ['key', 'کلید', '🔑'], ['lock', 'قفل', '🔒'], ['plate', 'بشقاب', '🍽️'], ['spoon', 'قاشق', '🥄'],
      ['fork', 'چنگال', '🍴'], ['knife', 'چاقو', '🔪'], ['bowl', 'کاسه', '🥣'], ['bottle', 'بطری', '🍼'], ['glass', 'لیوان', '🥛'],
      ['towel', 'حوله', '🧺'], ['soap', 'صابون', '🧼'], ['brush', 'برس', '🪥'], ['comb', 'شانه', '💈'], ['basket', 'سبد', '🧺'],
      ['bucket', 'سطل', '🪣'], ['broom', 'جارو', '🧹'], ['carpet', 'فرش', '🧶'], ['curtain', 'پرده', '🪟'], ['fridge', 'یخچال', '🧊'],
      ['oven', 'فر', '🍞'], ['stove', 'اجاق', '🔥'], ['sink', 'سینک ظرفشویی', '🚰'], ['shower', 'دوش', '🚿'], ['toilet', 'توالت', '🚽'],
      ['garden', 'باغ', '🏡'], ['yard', 'حیاط', '🏡'], ['gate', 'درب حیاط', '🚪'], ['stairs', 'پله‌ها', '🪜'], ['garage', 'گاراژ', '🚗']
    ] },
    { id: 'nature', words: [
      ['sun', 'خورشید', '☀️'], ['moon', 'ماه', '🌙'], ['sky', 'آسمان', '🌤️'], ['snow', 'برف', '❄️'], ['wind', 'باد', '🌬️'],
      ['storm', 'طوفان', '⛈️'], ['thunder', 'رعدوبرق', '🌩️'], ['rainbow', 'رنگین‌کمان', '🌈'], ['lake', 'دریاچه', '🏞️'], ['ocean', 'اقیانوس', '🌊'],
      ['stone', 'سنگ', '🪨'], ['rock', 'صخره', '🪨'], ['hill', 'تپه', '⛰️'], ['island', 'جزیره', '🏝️'], ['cave', 'غار', '🕳️'],
      ['sand', 'شن', '🏖️'], ['ground', 'زمین', '🟫'], ['fire', 'آتش', '🔥'], ['smoke', 'دود', '💨'], ['ice', 'یخ', '🧊'],
      ['mud', 'گِل', '🟤'], ['seed', 'دانه', '🌰'], ['plant', 'گیاه', '🪴'], ['root', 'ریشه', '🌱'], ['branch', 'شاخه', '🌿'],
      ['waterfall', 'آبشار', '💦'], ['volcano', 'آتشفشان', '🌋'], ['insect', 'حشره', '🐛'], ['worm', 'کرم', '🪱'], ['sunrise', 'طلوع', '🌅']
    ] },
    { id: 'travel', words: [
      ['passport', 'گذرنامه', '🛂'], ['luggage', 'چمدان‌ها', '🧳'], ['backpack', 'کوله‌پشتی', '🎒'], ['compass', 'قطب‌نما', '🧭'], ['postcard', 'کارت‌پستال', '📮'],
      ['souvenir', 'سوغات', '🎁'], ['visa', 'روادید', '📄'], ['journey', 'سفر', '🛤️', 'We had a long journey.'], ['trip', 'مسافرت', '🧳', 'We had a fun trip.'], ['vacation', 'تعطیلات', '🏖️', 'We go on vacation in summer.']
    ] },
    { id: 'sports', words: [
      ['hockey', 'هاکی', '🏒'], ['golf', 'گلف', '⛳'], ['karate', 'کاراته', '🥋'], ['dancing', 'رقصیدن', '💃'], ['hiking', 'کوه‌پیمایی', '🥾'],
      ['fishing', 'ماهیگیری', '🎣'], ['climbing', 'سنگ‌نوردی', '🧗'], ['skating', 'اسکیت', '⛸️'], ['surfing', 'موج‌سواری', '🏄'], ['racing', 'مسابقه', '🏁'],
      ['camping', 'کمپینگ', '⛺'], ['sailing', 'قایق‌رانی', '⛵']
    ] },
    { id: 'feelings', words: [
      ['worried', 'نگران', '😟'], ['shy', 'خجالتی', '😳'], ['nervous', 'مضطرب', '😬'], ['lonely', 'تنها', '😔'], ['bored', 'بی‌حوصله', '🥱'],
      ['relaxed', 'آرام', '😌'], ['hopeful', 'امیدوار', '🤞'], ['grateful', 'سپاسگزار', '🙏'], ['jealous', 'حسود', '😒'], ['confused', 'گیج', '😕'],
      ['patient', 'صبور', '🧘'], ['friendly', 'خوش‌برخورد', '🙂']
    ] },
    { id: 'jobs', words: [
      ['engineer', 'مهندس', '🧑‍🔧'], ['lawyer', 'وکیل', '⚖️'], ['chef', 'سرآشپز', '👨‍🍳'], ['waiter', 'پیشخدمت', '🤵'], ['firefighter', 'آتش‌نشان', '🧑‍🚒'],
      ['postman', 'نامه‌رسان', '📮'], ['mechanic', 'مکانیک', '🧑‍🔧'], ['carpenter', 'نجار', '🪚'], ['barber', 'آرایشگر مردانه', '💈'], ['gardener', 'باغبان', '👨‍🌾'],
      ['cleaner', 'نظافت‌چی', '🧹'], ['librarian', 'کتابدار', '📚'], ['journalist', 'خبرنگار', '📰'], ['photographer', 'عکاس', '📷'], ['actor', 'بازیگر', '🎭'],
      ['singer', 'خواننده', '🎤'], ['dancer', 'رقصنده', '💃'], ['musician', 'نوازنده', '🎸'], ['builder', 'ساختمان‌ساز', '🏗️'], ['sailor', 'ملوان', '⛵']
    ] },
    { id: 'vehicles', words: [
      ['van', 'ون', '🚐'], ['taxi', 'تاکسی', '🚕'], ['bike', 'دوچرخه', '🚲'], ['scooter', 'اسکوتر', '🛵'], ['skateboard', 'اسکیت‌برد', '🛹'],
      ['subway', 'مترو', '🚇'], ['tram', 'تراموا', '🚊'], ['tractor', 'تراکتور', '🚜'], ['sled', 'سورتمه', '🛷'], ['canoe', 'قایق پارویی', '🛶'],
      ['wagon', 'واگن', '🛻'], ['ferry', 'کشتی مسافربری', '⛴️']
    ] },
    { id: 'space', words: [
      ['meteor', 'شهاب‌سنگ', '☄️'], ['spaceship', 'سفینه فضایی', '🚀'], ['crater', 'دهانه آتشفشان', '🌑', 'The moon has a big crater.'], ['universe', 'جهان', '🌌', 'Stars shine in the universe.'], ['orbit', 'مدار', '🛰️', 'The moon is in orbit around Earth.'],
      ['gravity', 'جاذبه', '🌍', 'Gravity pulls things down.'], ['sun', 'خورشید', '☀️'], ['moon', 'ماه', '🌙']
    ] },
    { id: 'sea', words: [
      ['wave', 'موج', '🌊'], ['tide', 'جزرومد', '🌊', 'The tide goes in and out.'], ['reef', 'صخره مرجانی', '🪸'], ['seaweed', 'علف دریایی', '🌿'], ['lobster', 'خرچنگ دریایی', '🦞'],
      ['squid', 'ماهی مرکب', '🦑'], ['eel', 'مارماهی', '🐍'], ['pelican', 'پلیکان', '🐦'], ['seagull', 'مرغ دریایی', '🕊️'], ['starfish', 'ستاره دریایی', '⭐']
    ] },
    { id: 'actions', words: [
      ['wash', 'شستن', '🧼'], ['brush', 'مسواک زدن', '🪥'], ['cook', 'آشپزی کردن', '🍳'], ['clean', 'تمیز کردن', '🧹'], ['open', 'باز کردن', '🚪'],
      ['close', 'بستن', '🚪'], ['push', 'هل دادن', '🚪'], ['pull', 'کشیدن', '🪢'], ['carry', 'حمل کردن', '🎒'], ['throw', 'پرتاب کردن', '⚾'],
      ['catch', 'گرفتن', '🧤'], ['kick', 'لگد زدن', '⚽'], ['climb', 'بالا رفتن', '🧗'], ['swim', 'شنا کردن', '🏊'], ['ride', 'سوار شدن', '🚲'],
      ['drive', 'رانندگی کردن', '🚗'], ['fly', 'پرواز کردن', '🕊️'], ['help', 'کمک کردن', '🤝'], ['work', 'کار کردن', '💼'], ['wait', 'منتظر ماندن', '⏳'],
      ['share', 'تقسیم کردن', '🤝'], ['count', 'شمردن', '🔢'], ['cut', 'بریدن', '✂️'], ['build', 'ساختن', '🧱'], ['wake', 'بیدار شدن', '⏰', 'I wake up early.']
    ] },
    { id: 'numbers', words: [
      ['zero', 'صفر', '0️⃣'], ['eleven', 'یازده'], ['twelve', 'دوازده'], ['thirteen', 'سیزده'], ['fourteen', 'چهارده'],
      ['fifteen', 'پانزده'], ['sixteen', 'شانزده'], ['seventeen', 'هفده'], ['eighteen', 'هجده'], ['nineteen', 'نوزده'],
      ['twenty', 'بیست'], ['thirty', 'سی'], ['forty', 'چهل'], ['fifty', 'پنجاه'], ['sixty', 'شصت'],
      ['seventy', 'هفتاد'], ['eighty', 'هشتاد'], ['ninety', 'نود'], ['hundred', 'صد', '💯'], ['thousand', 'هزار', '🔢']
    ] }
  ]);
})();


/* ==== assets/js/data/vocab-more-topics-2.js ==== */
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


/* ==== assets/js/data/vocab-more-topics-3.js ==== */
/* موضوع‌های تازه واژگان: صفت‌ها، سلامت، ابزار، هنر، فناوری، مزرعه، قصه‌ها */
(function () {
  'use strict';
  var D = window.EA_DATA;
  D.addVocabBatch([], [
    { id: 'adjectives', title: 'Adjectives', fa: 'صفت‌ها', icon: '✨', color: '#C76FA0', soft: '#FBEDF5', words: [
      ['big', 'بزرگ', '🔵'], ['small', 'کوچک', '🔹'], ['tall', 'بلندقد', '🧍'], ['short', 'کوتاه', '📏'], ['long', 'بلند', '➖'],
      ['fat', 'چاق', '🐖'], ['thin', 'لاغر', '🪶'], ['old', 'پیر', '👴'], ['new', 'جدید', '✨'], ['young', 'جوان', '🧒'],
      ['good', 'خوب', '👍'], ['bad', 'بد', '👎'], ['fast', 'سریع', '⚡'], ['slow', 'آهسته', '🐢'], ['loud', 'بلند (صدا)', '📢'],
      ['quiet', 'ساکت', '🤫'], ['hard', 'سخت', '🧱'], ['soft', 'نرم', '☁️'], ['strong', 'قوی', '💪'], ['weak', 'ضعیف', '🪶'],
      ['kind', 'مهربان', '💗', 'She is kind.'], ['funny', 'خنده‌دار', '😂'], ['pretty', 'زیبا', '🌸'], ['nice', 'قشنگ', '🙂'], ['sweet', 'شیرین', '🍬'],
      ['sour', 'ترش', '🍋'], ['salty', 'شور', '🧂'], ['fresh', 'تازه', '🥬'], ['ready', 'آماده', '✅'], ['busy', 'پرمشغله', '🐝'],
      ['free', 'آزاد', '🕊️'], ['easy', 'آسان', '😌'], ['difficult', 'سخت', '😓'], ['right', 'درست', '✅'], ['wrong', 'غلط', '❌'],
      ['same', 'یکسان', '🟰'], ['different', 'متفاوت', '🔀'], ['empty', 'خالی', '🕳️'], ['full', 'پر', '🈵'], ['high', 'بالا', '🔝'],
      ['low', 'پایین', '🔽'], ['near', 'نزدیک', '📍'], ['far', 'دور', '🏞️'], ['dirty', 'کثیف', '🧽'], ['bright', 'درخشان', '🌟'],
      ['dark', 'تاریک', '🌑'], ['heavy', 'سنگین', '🏋️'], ['light', 'سبک', '🪶'], ['deep', 'عمیق', '🕳️'], ['wide', 'پهن', '↔️'],
      ['narrow', 'باریک', '↔️'], ['round', 'گرد', '⚪'], ['square', 'مربع', '🟥'], ['sharp', 'تیز', '🔪'], ['smooth', 'صاف', '🧴'],
      ['rough', 'زبر', '🪨'], ['beautiful', 'زیبا', '🌺'], ['careful', 'مراقب', '⚠️', 'Be careful on the road.'], ['polite', 'مؤدب', '🙇', 'The boy is polite.'], ['healthy', 'سالم', '💪'],
      ['sick', 'بیمار', '🤒'], ['sleepy', 'خواب‌آلود', '😪', 'The baby is sleepy.'], ['colorful', 'رنگارنگ', '🌈'], ['noisy', 'پرسروصدا', '📢'], ['silent', 'ساکت', '🤫'],
      ['modern', 'مدرن', '🏙️'], ['ancient', 'باستانی', '🏛️'], ['rich', 'ثروتمند', '💰', 'The man is rich.'], ['poor', 'فقیر', '🕳️', 'The family is poor.'], ['safe', 'امن', '🛡️'],
      ['dangerous', 'خطرناک', '⚠️'], ['delicious', 'خوشمزه', '😋']
    ] },
    { id: 'health', title: 'Health', fa: 'سلامت', icon: '🩺', color: '#3D9A8B', soft: '#E6F5F2', words: [
      ['medicine', 'دارو', '💊'], ['pill', 'قرص', '💊'], ['bandage', 'چسب زخم', '🩹'], ['fever', 'تب', '🌡️', 'I have a fever.'], ['cough', 'سرفه', '🤧', 'I have a cough.'],
      ['headache', 'سردرد', '🤕', 'I have a headache.'], ['stomachache', 'دل‌درد', '🤢', 'I have a stomachache.'], ['toothache', 'دندان‌درد', '🦷', 'I have a toothache.'], ['pain', 'درد', '😣', 'I have a pain in my leg.'], ['wound', 'زخم', '🩹', 'The wound is small.'],
      ['checkup', 'معاینه', '🩺', 'I have a checkup today.'], ['vaccine', 'واکسن', '💉', 'The nurse gives a vaccine.'], ['rest', 'استراحت', '🛋️', 'I need rest after school.'], ['exercise', 'ورزش', '🏃', 'I do exercise every day.'], ['diet', 'رژیم غذایی', '🥗', 'A good diet keeps you strong.'],
      ['toothbrush', 'مسواک', '🪥'], ['toothpaste', 'خمیردندان', '🧴'], ['tissue', 'دستمال کاغذی', '🧻'], ['mask', 'ماسک', '😷'], ['ill', 'بیمار', '🤒', 'He is ill today.'],
      ['sneeze', 'عطسه کردن', '🤧', 'I sneeze in the dust.'], ['breathe', 'نفس کشیدن', '😮‍💨', 'I breathe slowly and calm down.'], ['breath', 'نفس', '😮‍💨', 'Take a deep breath.'], ['heartbeat', 'ضربان قلب', '💓', 'I can hear my heartbeat.'], ['injury', 'آسیب', '🩹', 'The injury on my knee is small.'],
      ['cure', 'درمان', '💊', 'The doctor found a cure.'], ['allergy', 'حساسیت', '🤧', 'I have an allergy to milk.'], ['thermometer', 'دماسنج', '🌡️']
    ] },
    { id: 'tools', title: 'Tools', fa: 'ابزار و باغبانی', icon: '🛠️', color: '#7A7F8A', soft: '#EFF1F4', words: [
      ['hammer', 'چکش', '🔨'], ['nail', 'میخ', '🔩'], ['screw', 'پیچ', '🔩'], ['screwdriver', 'پیچ‌گوشتی', '🪛'], ['saw', 'اره', '🪚'],
      ['axe', 'تبر', '🪓'], ['ladder', 'نردبان', '🪜'], ['rope', 'طناب', '🪢'], ['hose', 'شیلنگ', '🚿'], ['shovel', 'بیل', '🪏'],
      ['wheelbarrow', 'فرقون', '🛒'], ['magnet', 'آهنربا', '🧲'], ['flashlight', 'چراغ‌قوه', '🔦'], ['battery', 'باتری', '🔋'], ['string', 'نخ', '🧵'],
      ['chain', 'زنجیر', '⛓️'], ['hook', 'قلاب', '🪝'], ['needle', 'سوزن', '🪡'], ['thread', 'نخ خیاطی', '🧵'], ['tape', 'نوار چسب', '📼'],
      ['tool', 'ابزار', '🛠️'], ['pliers', 'انبردست', '🔧'], ['drill', 'دریل', '🛠️'], ['rake', 'چنگک باغبانی', '🍂'], ['spade', 'بیلچه', '🪏'],
      ['sprinkler', 'آب‌پاش', '💦'], ['toolbox', 'جعبه ابزار', '🧰']
    ] },
    { id: 'art', title: 'Art & Music', fa: 'هنر و موسیقی', icon: '🎨', color: '#B25AB5', soft: '#F7EAF8', words: [
      ['music', 'موسیقی', '🎵'], ['song', 'آهنگ', '🎶'], ['guitar', 'گیتار', '🎸'], ['piano', 'پیانو', '🎹'], ['violin', 'ویولن', '🎻'],
      ['flute', 'فلوت', '🪈'], ['trumpet', 'ترومپت', '🎺'], ['drum', 'طبل', '🥁'], ['bell', 'زنگ', '🔔'], ['radio', 'رادیو', '📻'],
      ['palette', 'پالت رنگ', '🎨'], ['canvas', 'بوم نقاشی', '🖼️'], ['drawing', 'نقاشی', '🖍️'], ['coloring', 'رنگ‌آمیزی', '🖍️'], ['craft', 'کاردستی', '✂️'],
      ['clay', 'خمیر بازی', '🧱'], ['sticker', 'برچسب', '🏷️'], ['glitter', 'اکلیل', '✨'], ['chalk', 'گچ', '🖍️'], ['marker', 'ماژیک', '🖍️'],
      ['sketch', 'طرح', '✏️'], ['statue', 'مجسمه', '🗿'], ['theater', 'تئاتر', '🎭'], ['concert', 'کنسرت', '🎤'], ['band', 'گروه موسیقی', '🎸'],
      ['stage', 'صحنه', '🎭']
    ] },
    { id: 'tech', title: 'Technology', fa: 'فناوری', icon: '💻', color: '#4A6FB5', soft: '#E9EFFB', words: [
      ['computer', 'کامپیوتر', '💻'], ['laptop', 'لپ‌تاپ', '💻'], ['tablet', 'تبلت', '📱'], ['phone', 'تلفن', '📱'], ['screen', 'صفحه‌نمایش', '🖥️'],
      ['keyboard', 'صفحه‌کلید', '⌨️'], ['printer', 'چاپگر', '🖨️'], ['television', 'تلویزیون', '📺'], ['remote', 'کنترل', '📱'], ['charger', 'شارژر', '🔌'],
      ['internet', 'اینترنت', '🌐'], ['website', 'وب‌سایت', '🌐'], ['email', 'ایمیل', '📧'], ['password', 'رمز عبور', '🔑'], ['message', 'پیام', '💬'],
      ['video', 'ویدئو', '🎥'], ['photo', 'عکس', '📸'], ['file', 'پرونده', '📁'], ['folder', 'پوشه', '📁'], ['alarm', 'زنگ ساعت', '⏰'],
      ['app', 'برنامه', '📱'], ['cable', 'کابل', '🔌'], ['plug', 'دوشاخه', '🔌'], ['switch', 'کلید برق', '🔘'], ['headphones', 'هدفون', '🎧'],
      ['speaker', 'بلندگو', '🔊'], ['microphone', 'میکروفون', '🎤']
    ] },
    { id: 'farm', title: 'Farm', fa: 'مزرعه', icon: '🚜', color: '#7A9A3D', soft: '#F1F7E4', words: [
      ['barn', 'انبار', '🏚️'], ['field', 'کشتزار', '🌾'], ['fence', 'حصار', '🪵'], ['hay', 'یونجه', '🌾'], ['straw', 'کاه', '🌾'],
      ['wheat', 'گندم', '🌾'], ['well', 'چاه', '🕳️'], ['stable', 'طویله', '🐎'], ['rooster', 'خروس', '🐓'], ['lamb', 'بره', '🐑'],
      ['calf', 'گوساله', '🐄'], ['foal', 'کره اسب', '🐴'], ['piglet', 'بچه‌خوک', '🐖'], ['wool', 'پشم', '🐑'], ['tail', 'دم', '🐒'],
      ['wing', 'بال', '🕊️'], ['feather', 'پر', '🪶'], ['beak', 'منقار', '🐦'], ['nest', 'لانه', '🪹'], ['hive', 'کندو', '🐝'],
      ['harvest', 'برداشت', '🌾'], ['plow', 'گاوآهن', '🚜'], ['saddle', 'زین', '🐎'], ['bridle', 'افسار', '🐴'], ['pasture', 'چراگاه', '🌿'],
      ['crop', 'محصول', '🌽'], ['soil', 'خاک', '🟤'], ['dirt', 'خاک', '🌱'], ['orchard', 'باغ میوه', '🍎'], ['pond', 'برکه', '💧'],
      ['stream', 'نهر', '🏞️']
    ] },
    { id: 'story', title: 'Story Land', fa: 'قصه‌ها و شخصیت‌ها', icon: '🧚', color: '#A05AC7', soft: '#F4EAFB', words: [
      ['king', 'پادشاه', '🤴'], ['queen', 'ملکه', '👸'], ['prince', 'شاهزاده', '🤴'], ['princess', 'شاهدخت', '👸'], ['dragon', 'اژدها', '🐉'],
      ['giant', 'غول', '🧌'], ['wizard', 'جادوگر', '🧙'], ['fairy', 'پری', '🧚'], ['witch', 'جادوگر زن', '🧙‍♀️'], ['knight', 'شوالیه', '🛡️'],
      ['pirate', 'دزد دریایی', '🏴‍☠️'], ['treasure', 'گنج', '💎'], ['magic', 'جادو', '✨', 'The story is full of magic.'], ['crown', 'تاج', '👑'], ['sword', 'شمشیر', '⚔️'],
      ['shield', 'سپر', '🛡️'], ['unicorn', 'تک‌شاخ', '🦄'], ['mermaid', 'پری دریایی', '🧜‍♀️'], ['monster', 'هیولا', '👾'], ['hero', 'قهرمان', '🦸'],
      ['spell', 'طلسم', '🪄'], ['potion', 'معجون', '🧪'], ['wand', 'عصای جادویی', '🪄'], ['elf', 'جن کوچک', '🧝'], ['dwarf', 'کوتوله', '⛏️'],
      ['quest', 'جستجو', '🗺️'], ['kingdom', 'پادشاهی', '🏰']
    ] }
  ]);
})();


/* ==== assets/js/data/vocab-more-topics-4.js ==== */
/* کلمه‌های تکمیلی موضوع‌های واژگان: آشپزخانه، کارها، مدرسه، خانواده، احساسات، پوشاک، شهر، خودرو */
(function () {
  'use strict';
  var D = window.EA_DATA;
  D.addVocabBatch([
    { id: 'home', words: [
      ['pot', 'قابلمه', '🍲'], ['pan', 'ماهیتابه', '🍳'], ['kettle', 'کتری', '🫖'], ['teapot', 'قوری', '🫖'], ['cup', 'فنجان', '☕'],
      ['mug', 'لیوان دسته‌دار', '🍵'], ['jar', 'شیشه', '🫙'], ['tray', 'سینی', '🍽️'], ['napkin', 'دستمال سفره', '🧻'], ['grater', 'رنده', '🧀'],
      ['peeler', 'پوست‌کن', '🥕'], ['whisk', 'همزن', '🥚'], ['blender', 'مخلوط‌کن', '🥤'], ['toaster', 'توستر', '🍞'], ['freezer', 'فریزر', '🧊'],
      ['cabinet', 'کابینت', '🗄️'], ['drawer', 'کشو', '🗄️'], ['closet', 'کمد', '🚪'], ['hanger', 'چوب‌لباسی', '🧥'], ['iron', 'اتو', '♨️'],
      ['vacuum', 'جاروبرقی', '🧹'], ['sponge', 'اسفنج', '🧽'], ['cloth', 'پارچه', '🧻'], ['mop', 'تی', '🧹'], ['detergent', 'شوینده', '🧴'],
      ['dish', 'ظرف', '🍽️'], ['carton', 'کارتن', '📦'], ['lid', 'درب', '🫙'], ['cork', 'درپوش', '🍾']
    ] },
    { id: 'actions', words: [
      ['boil', 'جوشاندن', '♨️'], ['bake', 'پختن', '🍞'], ['fry', 'سرخ کردن', '🍳'], ['pour', 'ریختن', '🫗'], ['stir', 'هم زدن', '🥄'],
      ['chop', 'خرد کردن', '🔪'], ['peel', 'پوست کندن', '🍌'], ['serve', 'سرو کردن', '🍽️'], ['taste', 'چشیدن', '👅'], ['smell', 'بو کردن', '👃'],
      ['measure', 'اندازه گرفتن', '📏'], ['mix', 'ترکیب کردن', '🔀'], ['add', 'اضافه کردن', '➕'], ['fill', 'پر کردن', '🫗'], ['spill', 'ریختن', '💧'],
      ['drop', 'انداختن', '⬇️'], ['lift', 'بلند کردن', '🏋️'], ['bend', 'خم شدن', '🤸'], ['stretch', 'کشش دادن', '🧘'], ['shout', 'فریاد زدن', '📣'],
      ['whisper', 'پچ‌پچ کردن', '🤫'], ['knock', 'در زدن', '🚪'], ['sweep', 'جارو کردن', '🧹'], ['wipe', 'پاک کردن', '🧽'], ['fold', 'تا کردن', '👕'],
      ['hang', 'آویزان کردن', '🧥'], ['plant', 'کاشتن', '🌱'], ['feed', 'غذا دادن', '🐕'], ['chase', 'تعقیب کردن', '🏃'], ['hide', 'پنهان شدن', '🙈'],
      ['find', 'پیدا کردن', '🔍'], ['lose', 'گم کردن', '🧦'], ['keep', 'نگه داشتن', '🤲'], ['give', 'دادن', '🎁'], ['take', 'برداشتن', '🤲'],
      ['bring', 'آوردن', '📦'], ['send', 'فرستادن', '📨'], ['show', 'نشان دادن', '👀'], ['tell', 'گفتن', '🗣️'], ['ask', 'پرسیدن', '❓'],
      ['answer', 'جواب دادن', '✅'], ['laugh', 'خندیدن', '😂'], ['cry', 'گریه کردن', '😢'], ['dream', 'خواب دیدن', '💭'], ['wish', 'آرزو کردن', '🌠']
    ] },
    { id: 'school', words: [
      ['globe', 'کره زمین', '🌍'], ['classmate', 'همکلاسی', '🧑‍🎓'], ['principal', 'مدیر مدرسه', '🧑‍💼'], ['recess', 'زنگ تفریح', '🔔'], ['grade', 'نمره', '💯'],
      ['certificate', 'گواهی', '📜'], ['diploma', 'دیپلم', '🎓'], ['project', 'پروژه', '📋'], ['science', 'علوم', '🔬'], ['history', 'تاریخ', '📜'],
      ['geography', 'جغرافیا', '🗺️'], ['art', 'هنر', '🎨'], ['english', 'انگلیسی', '🔤'], ['language', 'زبان', '🗣️'], ['sentence', 'جمله', '📝'],
      ['letter', 'حرف', '🔤'], ['word', 'کلمه', '🔤'], ['page', 'صفحه', '📄'], ['dictionary', 'فرهنگ لغت', '📖']
    ] },
    { id: 'family', words: [
      ['kid', 'بچه', '🧒'], ['toddler', 'کودک نوپا', '🧸'], ['relative', 'فامیل', '👨‍👩‍👧'], ['playmate', 'هم‌بازی', '🧸'], ['roommate', 'هم‌اتاقی', '🛏️'],
      ['grandson', 'نوه پسر', '👦'], ['granddaughter', 'نوه دختر', '👧']
    ] },
    { id: 'feelings', words: [
      ['joyful', 'شادمان', '😄'], ['cheerful', 'خوشحال', '😊'], ['upset', 'دلگیر', '😞'], ['embarrassed', 'خجالت‌زده', '😳'], ['curious', 'کنجکاو', '🤔'],
      ['confident', 'بااعتمادبه‌نفس', '😎'], ['thankful', 'سپاسگزار', '🙏'], ['peaceful', 'آرام', '🕊️'], ['playful', 'بازیگوش', '🐶'], ['serious', 'جدی', '😐'],
      ['silly', 'بامزه', '🤪'], ['stubborn', 'لجباز', '😤'], ['gentle', 'ملایم', '🌸'], ['generous', 'بخشنده', '🎁']
    ] },
    { id: 'clothes', words: [
      ['raincoat', 'بارانی', '🧥'], ['swimsuit', 'لباس شنا', '🩱'], ['costume', 'لباس نمایش', '🎭'], ['diaper', 'پوشک', '👶'], ['bib', 'پیش‌بند بچگانه', '👶'],
      ['shoelace', 'بند کفش', '👟'], ['cuff', 'سرآستین', '👕'], ['sneakers', 'کفش ورزشی', '👟'], ['beanie', 'کلاه بافتنی', '🧢'], ['vest', 'جلیقه', '🦺'],
      ['cardigan', 'ژاکت بافتنی', '🧶'], ['blouse', 'بلوز زنانه', '👚'], ['robe', 'ردای حمام', '🛁'], ['earmuffs', 'گوش‌بند', '🎧']
    ] },
    { id: 'places', words: [
      ['hairdresser', 'آرایشگاه', '💈'], ['clinic', 'درمانگاه', '🏥'], ['kindergarten', 'مهدکودک', '🧸'], ['university', 'دانشگاه', '🎓'], ['gym', 'باشگاه ورزشی', '🏋️'],
      ['pool', 'استخر', '🏊'], ['aquarium', 'آکواریوم', '🐠'], ['planetarium', 'آسمان‌نما', '🪐'], ['gallery', 'گالری', '🖼️'], ['bookstore', 'کتاب‌فروشی', '📚'],
      ['butcher', 'قصابی', '🥩'], ['florist', 'گل‌فروشی', '💐'], ['newsstand', 'روزنامه‌فروشی', '📰'], ['mall', 'مرکز خرید', '🛍️'], ['neighborhood', 'محله', '🏘️'],
      ['downtown', 'مرکز شهر', '🏙️'], ['capital', 'پایتخت', '🏛️'], ['monument', 'یادبود', '🗿'], ['lighthouse', 'فانوس دریایی', '🗼'], ['windmill', 'آسیاب بادی', '🌬️'],
      ['camp', 'اردوگاه', '⛺'], ['cabin', 'کلبه', '🏕️'], ['ranch', 'مزرعه دام', '🐎'], ['church', 'کلیسا', '⛪'], ['temple', 'معبد', '🛕']
    ] },
    { id: 'travel', words: [
      ['wallet', 'کیف پول', '👛'], ['purse', 'کیف دستی', '👛']
    ] },
    { id: 'vehicles', words: [
      ['wheel', 'چرخ', '🛞'], ['engine', 'موتور', '🛠️'], ['seat', 'صندلی', '💺'], ['trailer', 'تریلر', '🚛'], ['jeep', 'جیپ', '🚙'],
      ['racecar', 'ماشین مسابقه', '🏎️'], ['firetruck', 'ماشین آتش‌نشانی', '🚒']
    ] }
  ]);
})();


/* ==== assets/js/data/bank-more.js ==== */
/* کلمه‌های تکمیلی بانک نوشتن و املا */
(function () {
  'use strict';
  window.EA_DATA = window.EA_DATA || {};
  EA_DATA.bankMore = [];
  EA_DATA.addBankMore = function (rows) {
    rows.forEach(function (r) {
      var w = String(r[0]).toLowerCase().trim();
      if (!/^[a-z]+$/.test(w)) return;
      EA_DATA.bankMore.push([w, r[1], r[2] || '📘', 3]);
    });
  };
})();


/* ==== assets/js/data/bank-more-1.js ==== */
/* دسته اول کلمه‌های تکمیلی: حیوانات، غذا، خانه، لباس، بدن، خانواده، طبیعت */
(function () {
  'use strict';
  EA_DATA.addBankMore([
    ['antelope', 'بز کوهی', '🦌'], ['baboon', 'بابون', '🐒'], ['badger', 'گورکن', '🦡'], ['beaver', 'بیدستر', '🦫'], ['buffalo', 'بوفالو', '🐃'],
    ['bull', 'گاو نر', '🐂'], ['cheetah', 'یوزپلنگ', '🐆'], ['cobra', 'کبرا', '🐍'], ['cockroach', 'سوسک', '🪳'], ['cricket', 'جیرجیرک', '🦗'],
    ['crow', 'کلاغ', '🐦‍⬛'], ['dove', 'کبوتر', '🕊️'], ['dragonfly', 'سنجاقک', '🦟'], ['ferret', 'راسو', '🦦'], ['flamingo', 'فلامینگو', '🦩'],
    ['gazelle', 'آهو', '🦌'], ['goldfish', 'ماهی قرمز', '🐠'], ['goose', 'غاز', '🦢'], ['hamster', 'همستر', '🐹'], ['hawk', 'شاهین', '🦅'],
    ['hippo', 'اسب آبی', '🦛'], ['hyena', 'کفتار', '🐺'], ['iguana', 'ایگوانا', '🦎'], ['ladybug', 'کفشدوزک', '🐞'], ['leopard', 'پلنگ', '🐆'],
    ['lizard', 'مارمولک', '🦎'], ['llama', 'لاما', '🦙'], ['mole', 'موش کور', '🦫'], ['mosquito', 'پشه', '🦟'], ['ostrich', 'شترمرغ', '🦤'],
    ['otter', 'سمور آبی', '🦦'], ['peacock', 'طاووس', '🦚'], ['pigeon', 'کبوتر', '🕊️'], ['pony', 'اسب کوچک', '🐴'], ['porcupine', 'خارپشت', '🦔'],
    ['python', 'پیتون', '🐍'], ['raccoon', 'راسو آمریکایی', '🦝'], ['rhino', 'کرگدن', '🦏'], ['robin', 'سینهسرخ', '🐦'], ['salamander', 'سمندر', '🦎'],
    ['scorpion', 'عقرب', '🦂'], ['skunk', 'راسوی بدبو', '🦨'], ['sloth', 'تنبل', '🦥'], ['sparrow', 'گنجشک', '🐦'], ['swan', 'قو', '🦢'],
    ['toad', 'وزغ', '🐸'], ['turkey', 'بوقلمون', '🦃'], ['vulture', 'لاشخور', '🦅'], ['walrus', 'شیر دریایی', '🦭'], ['wasp', 'زنبور زرد', '🐝'],
    ['weasel', 'راسو', '🦡'], ['woodpecker', 'دارکوب', '🐦'], ['yak', 'یاک', '🐂'],
    ['artichoke', 'کنگر فرنگی', '🥬'], ['asparagus', 'مارچوبه', '🥬'], ['bacon', 'بیکن', '🥓'], ['bagel', 'نان بیگل', '🥯'], ['basil', 'ریحان', '🌿'],
    ['beet', 'چغندر', '🍠'], ['biscuit', 'بیسکویت', '🍪'], ['broccoli', 'کلم بروکلی', '🥦'], ['cabbage', 'کلم', '🥬'], ['caramel', 'کارامل', '🍮'],
    ['cashew', 'بادام هندی', '🥜'], ['cauliflower', 'گل کلم', '🥦'], ['celery', 'کرفس', '🥬'], ['cereal', 'غله صبحانه', '🥣'], ['cheddar', 'پنیر چدار', '🧀'],
    ['chickpea', 'نخود', '🫘'], ['cinnamon', 'دارچین', '🪵'], ['clam', 'صدف', '🦪'], ['cocoa', 'کاکائو', '🍫'], ['cranberry', 'زغال اخته', '🔴'],
    ['cucumber', 'خیار', '🥒'], ['cupcake', 'کاپ کیک', '🧁'], ['curry', 'کاری', '🍛'], ['custard', 'کاستارد', '🍮'], ['dumpling', 'دامپلینگ', '🥟'],
    ['eggplant', 'بادمجان', '🍆'], ['garlic', 'سیر', '🧄'], ['ginger', 'زنجبیل', '🫚'], ['gravy', 'آب گوشت', '🍲'], ['herb', 'سبزی خوردن', '🌿'],
    ['ketchup', 'سس کچاپ', '🍅'], ['leek', 'تره فرنگی', '🥬'], ['lemonade', 'لیموناد', '🍋'], ['lentil', 'عدس', '🫘'], ['lettuce', 'کاهو', '🥬'],
    ['marshmallow', 'مارشمالو', '🍡'], ['mayonnaise', 'سس مایونز', '🥚'], ['mint', 'نعنا', '🌿'], ['muffin', 'مافین', '🧁'], ['mustard', 'خردل', '🌭'],
    ['nutmeg', 'جوز هندی', '🌰'], ['oatmeal', 'جو دوسر', '🥣'], ['olive', 'زیتون', '🫒'], ['omelette', 'املت', '🍳'], ['oregano', 'آویشن', '🌿'],
    ['oyster', 'صخره صدفی', '🦪'], ['parsley', 'جعفری', '🌿'], ['peanut', 'بادام زمینی', '🥜'], ['pecan', 'گردو آمریکایی', '🌰'], ['pickle', 'خیارشور', '🥒'],
    ['pistachio', 'پسته', '🥜'], ['porridge', 'فرنی', '🥣'], ['pretzel', 'شیرینی نمکی', '🥨'], ['prune', 'آلو خشک', '🫐'], ['pudding', 'پودینگ', '🍮'],
    ['radish', 'تربچه', '🌶️'], ['raisin', 'کشمش', '🍇'], ['rosemary', 'رزماری', '🌿'], ['rye', 'چاودار', '🌾'], ['saffron', 'زعفران', '🌺'],
    ['salmon', 'ماهی سالمون', '🐟'], ['sardine', 'ساردین', '🐟'], ['scallop', 'گوشماهی', '🦪'], ['sesame', 'کنجد', '🌰'], ['shrimp', 'میگو', '🍤'],
    ['spinach', 'اسفناج', '🥬'], ['squash', 'کدو', '🎃'], ['steak', 'استیک', '🥩'], ['stew', 'خورش', '🍲'], ['sushi', 'سوشی', '🍣'],
    ['syrup', 'شربت', '🍯'], ['taco', 'تاکو', '🌮'], ['tofu', 'توفو', '⬜'], ['tuna', 'تن ماهی', '🐟'], ['turnip', 'شلغم', '🥬'],
    ['vanilla', 'وانیل', '🍦'], ['vinegar', 'سرکه', '🧴'], ['waffle', 'وافل', '🧇'], ['walnut', 'گردو', '🌰'], ['zucchini', 'کدو سبز', '🥒'],
    ['balcony', 'بالکن', '🏠'], ['basement', 'زیرزمین', '🏚️'], ['blinds', 'پرده کرکره', '🪟'], ['boiler', 'دیگ بخار', '♨️'], ['bookshelf', 'قفسه کتاب', '📚'],
    ['cushion', 'کوسن', '🛋️'], ['doormat', 'پادری', '🚪'], ['drain', 'فاضلاب', '🚰'], ['dryer', 'خشککن', '🧺'], ['faucet', 'شیر آب', '🚰'],
    ['fireplace', 'شومینه', '🔥'], ['frame', 'قاب', '🖼️'], ['furniture', 'مبلمان', '🛋️'], ['hallway', 'راهرو', '🚪'], ['heater', 'بخاری', '🔥'],
    ['hinge', 'لولا', '🚪'], ['laundry', 'لباسهای شستنی', '🧺'], ['mattress', 'تشک', '🛏️'], ['microwave', 'مایکروویو', '🍲'], ['outlet', 'پریز برق', '🔌'],
    ['pantry', 'انبار خوراک', '🥫'], ['patio', 'حیاط پشتی', '🏡'], ['porch', 'ایوان', '🏠'], ['quilt', 'لحاف', '🛌'], ['radiator', 'رادیاتور', '♨️'],
    ['rug', 'قالیچه', '🧶'], ['sheet', 'ملافه', '🛌'], ['shutter', 'کرکره', '🪟'], ['socket', 'پریز', '🔌'], ['trash', 'زباله', '🗑️'],
    ['vase', 'گلدان', '🏺'], ['cupboard', 'کمد ظرف', '🗄️'], ['cutlery', 'قاشق و چنگال', '🍴'], ['apartment', 'آپارتمان', '🏢'], ['cottage', 'کلبه', '🏡'],
    ['bandana', 'دستمال سر', '🧣'], ['bathrobe', 'ردای حمام', '🛁'], ['blazer', 'کت تک', '🧥'], ['bonnet', 'کلاه نوزاد', '👶'], ['brooch', 'سنجاق سینه', '📌'],
    ['buckle', 'سگک', '🎽'], ['cloak', 'شنل', '🧥'], ['flipflops', 'دمپایی لاانگشتی', '🩴'], ['goggles', 'عینک شنا', '🥽'], ['hood', 'کلاه پشت لباس', '🧥'],
    ['jersey', 'پیراهن ورزشی', '👕'], ['kimono', 'کیمونو', '👘'], ['overalls', 'سرهمی', '👖'], ['poncho', 'شنل بارانی', '🧥'], ['shawl', 'شال', '🧣'],
    ['stocking', 'جوراب ساقبلند', '🧦'], ['tuxedo', 'کت و شلوار مجلسی', '🤵'], ['trousers', 'شلوار', '👖'], ['tunic', 'تونیک', '👚'],
    ['eyebrow', 'ابرو', '👁️'], ['eyelash', 'مژه', '👁️'], ['eyelid', 'پلک', '👁️'], ['forehead', 'پیشانی', '😊'], ['heel', 'پاشنه', '🦶'],
    ['hip', 'لگن', '🧍'], ['jaw', 'فک', '😬'], ['lung', 'شش', '🫁'], ['muscle', 'عضله', '💪'], ['palm', 'کف دست', '✋'],
    ['rib', 'دنده', '🦴'], ['skull', 'جمجمه', '💀'], ['spine', 'ستون فقرات', '🦴'], ['thigh', 'ران', '🦵'], ['throat', 'گلو', '👄'],
    ['thumb', 'شست دست', '👍'], ['waist', 'کمر', '🧍'], ['belly', 'شکم', '🫃'], ['moustache', 'سبیل', '👨'], ['nerve', 'عصب', '⚡'],
    ['adult', 'بزرگسال', '🧑'], ['teenager', 'نوجوان', '🧑'], ['senior', 'سالمند', '👴'], ['infant', 'نوزاد', '👶'], ['bride', 'عروس', '👰'],
    ['groom', 'داماد', '🤵'], ['orphan', 'یتیم', '🧒'], ['ancestor', 'نیاکان', '🏺'], ['citizen', 'شهروند', '🧑'], ['stranger', 'غریبه', '🧑'],
    ['visitor', 'بازدیدکننده', '🧑'], ['volunteer', 'داوطلب', '🙋'], ['sibling', 'خواهر یا برادر', '👧'], ['buddy', 'رفیق', '🤝'], ['partner', 'همکار', '🤝'],
    ['teammate', 'همتیمی', '👥'], ['crowd', 'جمعیت', '👥'], ['audience', 'تماشاگران', '👏'],
    ['avalanche', 'بهمن', '🏔️'], ['blizzard', 'کولاک', '🌨️'], ['blossom', 'شکوفه', '🌸'], ['boulder', 'صخره بزرگ', '🪨'], ['brook', 'جویبار', '🏞️'],
    ['bush', 'بوته', '🌿'], ['canyon', 'دره', '🏞️'], ['cliff', 'صخره ساحلی', '⛰️'], ['coast', 'ساحل', '🏖️'], ['desert', 'بیابان', '🏜️'],
    ['dew', 'شبنم', '💧'], ['drought', 'خشکسالی', '🏜️'], ['dune', 'تلماسه', '🏜️'], ['dusk', 'غروب', '🌆'], ['eclipse', 'خورشیدگرفتگی', '🌑'],
    ['earthquake', 'زلزله', '🏚️'], ['flood', 'سیل', '🌊'], ['gale', 'باد شدید', '🌬️'], ['glacier', 'یخچال طبیعی', '🧊'], ['grove', 'بیشه', '🌳'],
    ['horizon', 'افق', '🌅'], ['hurricane', 'توفان', '🌀'], ['iceberg', 'کوه یخ', '🧊'], ['jungle', 'جنگل انبوه', '🌴'], ['lagoon', 'تالاب', '🏝️'],
    ['lava', 'گدازه', '🌋'], ['meadow', 'علفزار', '🌼'], ['monsoon', 'باران فصلی', '🌧️'], ['oasis', 'واحه', '🌴'], ['pebble', 'ریگ', '🪨'],
    ['plateau', 'فلات', '🏔️'], ['prairie', 'دشت', '🌾'], ['ripple', 'موج کوچک', '💧'], ['savanna', 'دشت گرمسیری', '🦒'], ['sleet', 'باران یخزده', '🌨️'],
    ['slope', 'شیب', '⛰️'], ['snowflake', 'دانه برف', '❄️'], ['swamp', 'باتلاق', '🐊'], ['tornado', 'گردباد', '🌪️'], ['twilight', 'گرگومیش', '🌆'],
    ['valley', 'دره', '🏞️'], ['wetland', 'زمین باتلاقی', '🌿'], ['wilderness', 'طبیعت وحش', '🌲'], ['clover', 'شبدر', '🍀'], ['fern', 'سرخس', '🌿'],
    ['moss', 'خزه', '🟩'], ['ivy', 'پیچک', '🌿'], ['orchid', 'ثعلب', '🌺'], ['tulip', 'لاله', '🌷'], ['daisy', 'گل مینا', '🌼'],
    ['lily', 'سوسن', '🪷'], ['rose', 'رز', '🌹'], ['sunflower', 'آفتابگردان', '🌻'], ['violetflower', 'بنفشه', '🌼']
  ]);
})();


/* ==== assets/js/data/bank-more-2.js ==== */
/* دسته دوم کلمه‌های تکمیلی: کارها و صفت‌ها */
(function () {
  'use strict';
  EA_DATA.addBankMore([
    ['accept', 'پذیرفتن', '✅'], ['agree', 'موافقت کردن', '🤝'], ['allow', 'اجازه دادن', '🙌'], ['appear', 'ظاهر شدن', '👀'], ['arrive', 'رسیدن', '🚶'],
    ['belong', 'تعلق داشتن', '🔗'], ['believe', 'باور کردن', '💭'], ['borrow', 'قرض گرفتن', '📚'], ['bounce', 'بالا و پایین پریدن', '⚽'], ['celebrate', 'جشن گرفتن', '🎉'],
    ['choose', 'انتخاب کردن', '✅'], ['collect', 'جمع کردن', '🧺'], ['compare', 'مقایسه کردن', '⚖️'], ['complain', 'شکایت کردن', '😤'], ['continue', 'ادامه دادن', '➡️'],
    ['decide', 'تصمیم گرفتن', '💡'], ['deliver', 'تحویل دادن', '📦'], ['describe', 'توصیف کردن', '🗣️'], ['discover', 'کشف کردن', '🔍'], ['enjoy', 'لذت بردن', '😊'],
    ['enter', 'وارد شدن', '🚪'], ['escape', 'فرار کردن', '🏃'], ['explain', 'توضیح دادن', '🗣️'], ['explore', 'کاوش کردن', '🧭'], ['finish', 'تمام کردن', '🏁'],
    ['follow', 'دنبال کردن', '👣'], ['forget', 'فراموش کردن', '💭'], ['forgive', 'بخشیدن', '🤗'], ['gather', 'گرد آوردن', '👥'], ['greet', 'سلام کردن', '👋'],
    ['grow', 'رشد کردن', '🌱'], ['guess', 'حدس زدن', '🤔'], ['happen', 'اتفاق افتادن', '⚡'], ['invite', 'دعوت کردن', '💌'], ['join', 'پیوستن', '🤝'],
    ['juggle', 'شعبده‌بازی کردن', '🤹'], ['kneel', 'زانو زدن', '🧎'], ['lead', 'رهبری کردن', '🧭'], ['leave', 'ترک کردن', '🚶'], ['lend', 'قرض دادن', '💸'],
    ['lie', 'دراز کشیدن', '🛌'], ['march', 'راهپیمایی کردن', '🥁'], ['marry', 'ازدواج کردن', '💍'], ['mention', 'اشاره کردن', '💬'], ['mind', 'اهمیت دادن', '🧠'],
    ['miss', 'از دست دادن', '😢'], ['notice', 'متوجه شدن', '👀'], ['obey', 'اطاعت کردن', '🙇'], ['offer', 'پیشنهاد دادن', '🎁'], ['order', 'سفارش دادن', '🧾'],
    ['pack', 'بسته‌بندی کردن', '🎒'], ['pardon', 'بخشیدن', '🙏'], ['pass', 'رد شدن', '➡️'], ['pause', 'مکث کردن', '⏸️'], ['perform', 'اجرا کردن', '🎭'],
    ['plan', 'برنامه‌ریزی کردن', '🗓️'], ['practice', 'تمرین کردن', '🔁'], ['prefer', 'ترجیح دادن', '💖'], ['prepare', 'آماده کردن', '🧰'], ['pretend', 'وانمود کردن', '🎭'],
    ['promise', 'قول دادن', '🤞'], ['protect', 'محافظت کردن', '🛡️'], ['provide', 'فراهم کردن', '📦'], ['relax', 'استراحت کردن', '😌'], ['remember', 'به یاد آوردن', '🧠'],
    ['repeat', 'تکرار کردن', '🔁'], ['reply', 'پاسخ دادن', '↩️'], ['return', 'برگشتن', '🔄'], ['save', 'نجات دادن', '🦸'], ['scare', 'ترساندن', '👻'],
    ['search', 'جستجو کردن', '🔍'], ['seem', 'به نظر رسیدن', '💭'], ['select', 'انتخاب کردن', '👆'], ['shake', 'تکان دادن', '🤝'], ['shine', 'درخشیدن', '✨'],
    ['sigh', 'آه کشیدن', '😮‍💨'], ['skip', 'جست‌وخیز کردن', '🦘'], ['slide', 'سُر خوردن', '🛝'], ['solve', 'حل کردن', '🧩'], ['sort', 'مرتب کردن', '📚'],
    ['sparkle', 'درخشیدن', '✨'], ['spend', 'خرج کردن', '💰'], ['spread', 'پهن کردن', '🧈'], ['squeak', 'جیرجیر کردن', '🐭'], ['stare', 'خیره نگاه کردن', '👁️'],
    ['stay', 'ماندن', '🏠'], ['study', 'درس خواندن', '📚'], ['succeed', 'موفق شدن', '🏆'], ['suggest', 'پیشنهاد دادن', '💡'], ['surprise', 'غافلگیر کردن', '🎁'],
    ['survive', 'زنده ماندن', '🌱'], ['swallow', 'قورت دادن', '😮'], ['thank', 'تشکر کردن', '🙏'], ['treat', 'رفتار کردن', '🍬'], ['trust', 'اعتماد کردن', '🤝'],
    ['try', 'تلاش کردن', '💪'], ['tumble', 'ولو شدن', '🤸'], ['visit', 'دیدار کردن', '🏠'], ['warn', 'هشدار دادن', '⚠️'], ['wiggle', 'تکان خوردن', '🐛'],
    ['wonder', 'شگفت‌زده شدن', '🤩'], ['worry', 'نگران شدن', '😟'], ['yawn', 'خمیازه کشیدن', '🥱'], ['yell', 'داد زدن', '📣'], ['act', 'بازی کردن', '🎭'],
    ['admire', 'تحسین کردن', '👏'], ['advise', 'مشورت دادن', '💡'], ['aim', 'هدف گرفتن', '🎯'], ['announce', 'اعلام کردن', '📢'], ['apologize', 'عذرخواهی کردن', '🙇'],
    ['appreciate', 'قدردانی کردن', '🙏'], ['argue', 'بحث کردن', '💬'], ['arrange', 'چیدن', '📋'], ['attach', 'چسباندن', '📎'], ['avoid', 'دوری کردن', '🚫'],
    ['behave', 'رفتار کردن', '🙂'], ['blend', 'ترکیب کردن', '🥤'], ['bloom', 'شکفتن', '🌸'], ['blush', 'سرخ شدن', '😊'], ['boast', 'فخر فروختن', '😤'],
    ['bother', 'مزاحم شدن', '😣'], ['brake', 'ترمز کردن', '🛑'], ['breed', 'پرورش دادن', '🐕'], ['bury', 'دفن کردن', '🕳️'], ['calm', 'آرام کردن', '🧘'],
    ['care', 'اهمیت دادن', '❤️'], ['cause', 'ایجاد کردن', '⚡'], ['challenge', 'به چالش کشیدن', '🏔️'], ['change', 'عوض کردن', '🔄'], ['chat', 'گپ زدن', '💬'],
    ['cheer', 'تشویق کردن', '📣'], ['chew', 'جویدن', '😋'], ['clap', 'دست زدن', '👏'], ['clear', 'پاک کردن', '🧹'], ['coach', 'مربیگری کردن', '🏋️'],
    ['collapse', 'فرو ریختن', '🏚️'], ['combine', 'ترکیب کردن', '🔗'], ['compete', 'رقابت کردن', '🏁'], ['complete', 'کامل کردن', '✅'], ['concentrate', 'تمرکز کردن', '🎯'],
    ['confess', 'اعتراف کردن', '🤫'], ['confuse', 'گیج کردن', '😕'], ['connect', 'وصل کردن', '🔌'], ['consider', 'فکر کردن', '🤔'], ['contain', 'شامل بودن', '📦'],
    ['copy', 'رونوشت کردن', '📄'], ['correct', 'تصحیح کردن', '✏️'], ['crack', 'ترک برداشتن', '🪨'], ['crawl', 'خزیدن', '🐛'], ['create', 'خلق کردن', '🎨'],
    ['cross', 'عبور کردن', '🚸'], ['crush', 'له کردن', '🍇'], ['cycle', 'دوچرخه‌سواری کردن', '🚲'], ['dare', 'جرئت کردن', '💪'], ['delay', 'تأخیر کردن', '⏳'],
    ['depend', 'وابسته بودن', '🔗'], ['deserve', 'لایق بودن', '🎖️'], ['desire', 'خواستن', '💫'], ['destroy', 'نابود کردن', '💥'], ['develop', 'توسعه دادن', '🌱'],
    ['disagree', 'مخالفت کردن', '❌'], ['disappear', 'ناپدید شدن', '💨'], ['dive', 'شیرجه رفتن', '🤿'], ['divide', 'تقسیم کردن', '➗'], ['donate', 'اهداء کردن', '🎁'],
    ['doubt', 'شک داشتن', '❓'], ['drag', 'کشیدن', '🪢'], ['drip', 'چکیدن', '💧'], ['drown', 'غرق شدن', '🌊'], ['earn', 'درآمد داشتن', '💰'],
    ['educate', 'آموزش دادن', '📚'], ['elect', 'انتخاب کردن', '🗳️'], ['employ', 'استخدام کردن', '💼'], ['empty', 'خالی کردن', '🗑️'], ['encourage', 'تشویق کردن', '📣'],
    ['end', 'تمام کردن', '🏁'], ['entertain', 'سرگرم کردن', '🎮'], ['erase', 'پاک کردن', '🧽'], ['exchange', 'تبادل کردن', '🔄'], ['exist', 'وجود داشتن', '🌟'],
    ['expect', 'انتظار داشتن', '⏳'], ['experience', 'تجربه کردن', '🧭'], ['express', 'بیان کردن', '💬'], ['fade', 'محو شدن', '🌫️'], ['fail', 'شکست خوردن', '❌'],
    ['fear', 'ترسیدن', '😨'], ['fetch', 'آوردن', '🐕'], ['fight', 'جنگیدن', '🥊'], ['float', 'شناور بودن', '🛟'], ['flow', 'جریان داشتن', '🌊'],
    ['focus', 'تمرکز کردن', '🎯'], ['forbid', 'ممنوع کردن', '🚫'], ['force', 'مجبور کردن', '💪'], ['form', 'شکل دادن', '🧱'], ['freeze', 'یخ زدن', '🧊'],
    ['frighten', 'ترساندن', '👻'], ['grin', 'پوزخند زدن', '😁'], ['guarantee', 'تضمین کردن', '✅'], ['guard', 'محافظت کردن', '💂'], ['hand', 'دادن', '🤲'],
    ['handle', 'دست زدن', '🧤'], ['harm', 'آسیب زدن', '💔'], ['hate', 'متنفر بودن', '😠'], ['heal', 'درمان کردن', '🩹'], ['heat', 'گرم کردن', '🔥'],
    ['hire', 'استخدام کردن', '💼'], ['honor', 'احترام گذاشتن', '🎖️'], ['hop', 'جست‌وخیز کردن', '🐇'], ['hunt', 'شکار کردن', '🏹'], ['hurry', 'عجله کردن', '🏃'],
    ['identify', 'شناسایی کردن', '🔍'], ['ignore', 'نادیده گرفتن', '🙈'], ['imagine', 'تصور کردن', '💭'], ['improve', 'بهتر کردن', '📈'], ['include', 'شامل بودن', '📦'],
    ['increase', 'افزایش دادن', '📈'], ['inform', 'اطلاع دادن', '📢'], ['injure', 'زخمی کردن', '🩹'], ['inspect', 'بازرسی کردن', '🔍'], ['inspire', 'الهام بخشیدن', '✨'],
    ['install', 'نصب کردن', '🔧'], ['intend', 'قصد داشتن', '🎯'], ['invent', 'اختراع کردن', '💡'], ['invest', 'سرمایه‌گذاری کردن', '💰'], ['involve', 'درگیر کردن', '🔗'],
    ['iron', 'اتو کردن', '♨️'], ['jog', 'دویدن آرام', '🏃'], ['joke', 'شوخی کردن', '😂'], ['knit', 'بافتن', '🧶'], ['label', 'برچسب زدن', '🏷️'],
    ['land', 'فرود آمدن', '✈️'], ['last', 'دوام آوردن', '⏳'], ['launch', 'پرتاب کردن', '🚀'], ['learn', 'یاد گرفتن', '📚'], ['lick', 'لیسیدن', '👅'],
    ['light', 'روشن کردن', '💡'], ['list', 'فهرست کردن', '📝'], ['load', 'بار کردن', '🚚'], ['lock', 'قفل کردن', '🔒'], ['mail', 'پست کردن', '📮'],
    ['manage', 'مدیریت کردن', '📋'], ['mark', 'علامت زدن', '✏️'], ['match', 'تطبیق دادن', '🧩'], ['melt', 'آب شدن', '🧊'], ['mend', 'وصله کردن', '🪡'],
    ['moan', 'ناله کردن', '😩'], ['nod', 'سر تکان دادن', '🙂'], ['absent', 'غایب', '🪑'], ['active', 'فعال', '🏃'], ['adorable', 'دوست‌داشتنی', '🥰'],
    ['afraid', 'ترسیده', '😨'], ['alike', 'شبیه', '👥'], ['alive', 'زنده', '🌱'], ['alone', 'تنها', '🧍'], ['amazing', 'شگفت‌انگیز', '🤩'],
    ['anxious', 'مضطرب', '😬'], ['asleep', 'خوابیده', '😴'], ['awake', 'بیدار', '👀'], ['awesome', 'عالی', '🌟'], ['awful', 'افتضاح', '😖'],
    ['bare', 'برهنه', '🧍'], ['bitter', 'تلخ', '☕'], ['blank', 'خالی', '⬜'], ['blond', 'بلوند', '👱'], ['bold', 'دلیر', '🦁'],
    ['boring', 'خسته‌کننده', '🥱'], ['brief', 'کوتاه', '⏱️'], ['brilliant', 'درخشان', '💡'], ['cautious', 'محتاط', '👀'], ['certain', 'مطمئن', '✅'],
    ['charming', 'جذاب', '😍'], ['cheap', 'ارزان', '🏷️'], ['chubby', 'تپل', '🧸'], ['clumsy', 'دست‌وپاچلفتی', '🤕'], ['comfortable', 'راحت', '🛋️'],
    ['common', 'معمولی', '👥'], ['complete', 'کامل', '✅'], ['considerate', 'باتوجه', '❤️'], ['content', 'خشنود', '😊'], ['correct', 'درست', '✅'],
    ['courageous', 'شجاع', '🦁'], ['crazy', 'دیوانه', '🤪'], ['creative', 'خلاق', '🎨'], ['crowded', 'شلوغ', '👥'], ['cruel', 'بی‌رحم', '😠'],
    ['damp', 'نمناک', '💧'], ['dear', 'عزیز', '💖'], ['decent', 'مناسب', '👍'], ['delicate', 'ظریف', '🌸'], ['eager', 'مشتاق', '😃'],
    ['elderly', 'مسن', '👴'], ['elegant', 'شیک', '👗'], ['enormous', 'عظیم', '🐘'], ['entire', 'تمام', '🟰'], ['excellent', 'عالی', '🏆'],
    ['expensive', 'گران', '💰'], ['faithful', 'وفادار', '🐕'], ['famous', 'مشهور', '⭐'], ['fancy', 'فانتزی', '✨'], ['fantastic', 'فوق‌العاده', '🎉'],
    ['fearless', 'بی‌باک', '🦁'], ['fierce', 'درنده', '🐯'], ['fine', 'خوب', '👍'], ['firm', 'محکم', '🧱'], ['flat', 'صاف', '⬜'],
    ['foolish', 'نادان', '🤡'], ['fortunate', 'خوش‌شانس', '🍀'], ['fragile', 'شکننده', '🥚'], ['frequent', 'مکرر', '🔁'], ['frozen', 'یخ‌زده', '🧊'],
    ['gigantic', 'غول‌آسا', '🐋'], ['glad', 'خوشحال', '😊'], ['glorious', 'باشکوه', '🌟'], ['graceful', 'ظریف', '🩰'], ['greedy', 'حریص', '💰'],
    ['grumpy', 'بداخلاق', '😤'], ['guilty', 'گناهکار', '😔'], ['handy', 'در دسترس', '🛠️'], ['harmful', 'زیان‌بار', '⚠️'], ['harmless', 'بی‌ضرر', '🕊️'],
    ['harsh', 'خشن', '🥶'], ['helpful', 'کمک‌کننده', '🤝'], ['hidden', 'پنهان', '🙈'], ['honest', 'صادق', '😇'], ['hopeless', 'ناامید', '😞'],
    ['humble', 'فروتن', '🙇'], ['idle', 'بیکار', '🛋️'], ['immense', 'بسیار بزرگ', '🌌'], ['impolite', 'بی‌ادب', '😤'], ['incredible', 'باورنکردنی', '🤯'],
    ['independent', 'مستقل', '🧍'], ['innocent', 'بی‌گناه', '😇'], ['intelligent', 'باهوش', '🧠'], ['interesting', 'جالب', '🤔'], ['jolly', 'شاد', '🎅'],
    ['juicy', 'آبدار', '🍉'], ['keen', 'مشتاق', '🔎'], ['lazy', 'تنبل', '🦥'], ['lively', 'سرزنده', '🎉'], ['lovely', 'دلپذیر', '💗'],
    ['loyal', 'وفادار', '🤝'], ['lucky', 'خوش‌شانس', '🍀'], ['mature', 'بالغ', '🧑'], ['mean', 'بدجنس', '😠'], ['messy', 'نامرتب', '🌀'],
    ['mighty', 'توانا', '💪'], ['modest', 'فروتن', '🙏'], ['naughty', 'شیطون', '😜'], ['neat', 'مرتب', '✨'], ['noble', 'نجیب', '👑'],
    ['obedient', 'فرمان‌بردار', '🙇'], ['odd', 'عجیب', '🤨'], ['painful', 'دردناک', '🤕'], ['pale', 'رنگ‌پریده', '😶'], ['perfect', 'کامل', '💯'],
    ['pleasant', 'خوشایند', '😊'], ['plump', 'تپل', '🐷'], ['popular', 'محبوب', '🌟'], ['powerful', 'قدرتمند', '⚡'], ['precious', 'ارزشمند', '💎'],
    ['precise', 'دقیق', '🎯'], ['private', 'خصوصی', '🔒'], ['proper', 'درست', '✅'], ['quick', 'سریع', '⚡'], ['rare', 'کمیاب', '💎'],
    ['recent', 'اخیر', '📅'], ['regular', 'منظم', '🔁'], ['reliable', 'قابل‌اعتماد', '🛡️'], ['remarkable', 'چشمگیر', '✨'], ['responsible', 'مسئول', '🧑'],
    ['royal', 'سلطنتی', '👑'], ['rude', 'بی‌ادب', '😠'], ['rusty', 'زنگ‌زده', '🔩'], ['scary', 'ترسناک', '👻'], ['selfish', 'خودخواه', '😒'],
    ['sensible', 'عاقل', '🧠'], ['sensitive', 'حساس', '💗'], ['shiny', 'براق', '✨'], ['sincere', 'صمیمی', '🤝'], ['skillful', 'ماهر', '🛠️'],
    ['slender', 'باریک', '🌾'], ['smart', 'باهوش', '🤓'], ['sorry', 'متأسف', '😔'], ['special', 'ویژه', '⭐'], ['speedy', 'سریع', '⚡'],
    ['spicy', 'تند', '🌶️'], ['splendid', 'باشکوه', '🎇'], ['spotless', 'بی‌لکه', '✨'], ['stale', 'بیات', '🍞'], ['steady', 'ثابت', '🪨'],
    ['sticky', 'چسبناک', '🍯'], ['strange', 'عجیب', '❓'], ['strict', 'سختگیر', '😠'], ['successful', 'موفق', '🏆'], ['super', 'عالی', '🦸'],
    ['talented', 'بااستعداد', '🌟'], ['tame', 'رام', '🐑'], ['tasty', 'خوشمزه', '😋'], ['tender', 'نرم', '🥩'], ['terrible', 'وحشتناک', '😱'],
    ['thick', 'ضخیم', '📚'], ['thoughtful', 'بافکر', '💭'], ['tidy', 'مرتب', '🧹'], ['tiny', 'ریز', '🐜'], ['tough', 'سخت', '💪'],
    ['tricky', 'فریبکار', '🎩'], ['truthful', 'راستگو', '😇'], ['typical', 'معمول', '📊'], ['ugly', 'زشت', '👹'], ['unique', 'یکتا', '💎'],
    ['unusual', 'غیرعادی', '❓'], ['useful', 'مفید', '🛠️'], ['useless', 'بی‌فایده', '🗑️'], ['usual', 'معمول', '🔁'], ['valuable', 'ارزشمند', '💎'],
    ['vast', 'پهناور', '🌍'], ['watery', 'آبکی', '💧'], ['wealthy', 'ثروتمند', '💰'], ['weird', 'عجیب', '👽'], ['wicked', 'پلید', '😈'],
    ['wild', 'وحشی', '🐺'], ['wise', 'دانا', '🦉'], ['wonderful', 'شگفت‌انگیز', '🌟'], ['wooden', 'چوبی', '🪵'], ['worse', 'بدتر', '👎']
  ]);
})();


/* ==== assets/js/data/bank-more-3.js ==== */
/* دسته سوم کلمه‌های تکمیلی: شهر، مدرسه، شغل‌ها، ورزش، فناوری، سفر، جشن‌ها */
(function () {
  'use strict';
  EA_DATA.addBankMore([
    ['alley', 'کوچه', '🏘️'], ['arcade', 'گذرگاه بازی', '🕹️'], ['avenue', 'خیابان پهن', '🛣️'], ['boulevard', 'بلوار', '🛣️'], ['cafeteria', 'سلف‌سرویس', '🍽️'],
    ['cemetery', 'قبرستان', '🪦'], ['circus', 'سیرک', '🎪'], ['courtyard', 'حیاط مرکزی', '🏡'], ['crossroads', 'چهارراه', '🚦'], ['embassy', 'سفارت', '🏛️'],
    ['harbor', 'بندر', '⚓'], ['hostel', 'خوابگاه', '🛏️'], ['inn', 'مهمان‌خانه', '🏨'], ['intersection', 'تقاطع', '🚦'], ['lane', 'کوچه باریک', '🛣️'],
    ['motel', 'متل', '🏨'], ['observatory', 'رصدخانه', '🔭'], ['palace', 'کاخ', '🏰'], ['pavement', 'پیاده‌رو', '🚶'], ['pier', 'اسکله', '⚓'],
    ['plaza', 'میدان', '🏟️'], ['port', 'بندر', '🚢'], ['prison', 'زندان', '⛓️'], ['resort', 'تفریحگاه', '🏖️'], ['roundabout', 'میدان گرد', '🔄'],
    ['sidewalk', 'پیاده‌رو', '🚶'], ['terrace', 'تراس', '🏠'], ['warehouse', 'انبار', '🏭'], ['laundromat', 'خشک‌شویی', '🧺'], ['skyscraper', 'آسمان‌خراش', '🏙️'],
    ['assignment', 'تکلیف', '📝'], ['atlas', 'اطلس', '🗺️'], ['biology', 'زیست‌شناسی', '🧬'], ['calculator', 'ماشین‌حساب', '🧮'], ['campus', 'محوطه دانشگاه', '🏫'],
    ['chalkboard', 'تخته گچی', '🖍️'], ['chemistry', 'شیمی', '🧪'], ['course', 'دوره', '📘'], ['degree', 'مدرک', '🎓'], ['easel', 'سه‌پایه نقاشی', '🖼️'],
    ['encyclopedia', 'دانشنامه', '📚'], ['essay', 'مقاله', '📝'], ['geometry', 'هندسه', '📐'], ['grammar', 'دستور زبان', '✏️'], ['highlighter', 'ماژیک هایلایت', '🖍️'],
    ['laboratory', 'آزمایشگاه', '🔬'], ['lecture', 'سخنرانی', '🎙️'], ['literature', 'ادبیات', '📖'], ['mathematics', 'ریاضیات', '🔢'], ['paragraph', 'بند', '📄'],
    ['physics', 'فیزیک', '⚛️'], ['poetry', 'شعر', '📜'], ['projector', 'پروژکتور', '📽️'], ['pupil', 'دانش‌آموز', '🧑‍🎓'], ['quiz', 'آزمون کوتاه', '❓'],
    ['scholarship', 'بورسیه', '🎓'], ['semester', 'نیم‌سال', '📅'], ['spelling', 'هجی کردن', '🔤'], ['subject', 'درس', '📚'], ['textbook', 'کتاب درسی', '📘'],
    ['timetable', 'برنامه درسی', '🗓️'], ['vocabulary', 'واژگان', '💬'],
    ['accountant', 'حسابدار', '🧾'], ['architect', 'معمار', '📐'], ['athlete', 'ورزشکار', '🏃'], ['author', 'نویسنده', '✍️'], ['babysitter', 'پرستار بچه', '👶'],
    ['biologist', 'زیست‌شناس', '🧬'], ['cashier', 'صندوق‌دار', '💵'], ['chemist', 'شیمیدان', '🧪'], ['clerk', 'کارمند', '🗂️'], ['coach', 'مربی', '📋'],
    ['comedian', 'کمدین', '😂'], ['designer', 'طراح', '✏️'], ['detective', 'کارآگاه', '🕵️'], ['diver', 'غواص', '🤿'], ['editor', 'ویراستار', '📝'],
    ['electrician', 'برقکار', '💡'], ['fisherman', 'ماهیگیر', '🎣'], ['guard', 'نگهبان', '💂'], ['historian', 'تاریخ‌نگار', '📜'], ['inventor', 'مخترع', '💡'],
    ['janitor', 'سرایدار', '🧹'], ['jeweler', 'جواهرساز', '💎'], ['judge', 'قاضی', '⚖️'], ['lifeguard', 'نجات‌گر شنا', '🛟'], ['magician', 'شعبده‌باز', '🎩'],
    ['mayor', 'شهردار', '🏛️'], ['miner', 'معدنکار', '⛏️'], ['painter', 'نقاش', '🎨'], ['pharmacist', 'داروساز', '💊'], ['plumber', 'لوله‌کش', '🔧'],
    ['poet', 'شاعر', '📜'], ['porter', 'باربر', '🧳'], ['professor', 'استاد', '🧑‍🏫'], ['programmer', 'برنامه‌نویس', '💻'], ['receptionist', 'مسئول پذیرش', '🛎️'],
    ['reporter', 'خبرنگار', '📰'], ['sculptor', 'مجسمه‌ساز', '🗿'], ['soldier', 'سرباز', '🪖'], ['surgeon', 'جراح', '🩺'], ['tailor', 'خیاط', '🧵'],
    ['technician', 'تکنسین', '🔧'], ['veterinarian', 'دامپزشک', '🐕'], ['welder', 'جوشکار', '🔥'], ['zookeeper', 'نگهبان باغ‌وحش', '🦁'],
    ['archery', 'تیراندازی', '🏹'], ['badminton', 'بدمینتون', '🏸'], ['bowling', 'بولینگ', '🎳'], ['boxing', 'بوکس', '🥊'], ['cricket', 'کریکت', '🏏'],
    ['fencing', 'شمشیربازی', '🤺'], ['gymnastics', 'ژیمناستیک', '🤸'], ['judo', 'جودو', '🥋'], ['marathon', 'ماراتن', '🏃'], ['polo', 'چوگان', '🐎'],
    ['rowing', 'قایق‌سواری', '🚣'], ['rugby', 'راگبی', '🏉'], ['skateboarding', 'اسکیت‌سواری', '🛹'], ['snorkeling', 'غواصی سطحی', '🤿'], ['snowboarding', 'اسنوبرد', '🏂'],
    ['taekwondo', 'تکواندو', '🥋'], ['trampoline', 'ترامپولین', '🤸'], ['weightlifting', 'وزنه‌برداری', '🏋️'], ['wrestling', 'کشتی', '🤼'], ['yoga', 'یوگا', '🧘'],
    ['juggling', 'شعبده‌بازی', '🤹'],
    ['browser', 'مرورگر', '🌐'], ['cursor', 'نشانگر', '🖱️'], ['desktop', 'رومیزی', '🖥️'], ['digital', 'دیجیتال', '💻'], ['display', 'نمایشگر', '🖥️'],
    ['download', 'بارگیری', '⬇️'], ['gadget', 'ابزارک', '📱'], ['hardware', 'سخت‌افزار', '🖥️'], ['inbox', 'صندوق ورودی', '📥'], ['joystick', 'دسته بازی', '🕹️'],
    ['login', 'ورود', '🔑'], ['memory', 'حافظه', '🧠'], ['monitor', 'نمایشگر', '🖥️'], ['network', 'شبکه', '🌐'], ['pixel', 'پیکسل', '🟦'],
    ['podcast', 'پادکست', '🎙️'], ['router', 'مسیریاب', '📡'], ['software', 'نرم‌افزار', '💿'], ['storage', 'حافظه ذخیره', '💾'], ['touchscreen', 'صفحه لمسی', '📱'],
    ['username', 'نام کاربری', '👤'], ['webcam', 'وب‌کم', '📷'], ['wireless', 'بی‌سیم', '📶'], ['database', 'پایگاه داده', '🗄️'],
    ['aircraft', 'هواگرد', '✈️'], ['barge', 'کرجی', '🚢'], ['carriage', 'درشکه', '🐎'], ['cruise', 'سفر دریایی', '🛳️'], ['departure', 'خروج', '🛫'],
    ['destination', 'مقصد', '📍'], ['elevator', 'آسانسور', '🛗'], ['escalator', 'پله برقی', '🛗'], ['expedition', 'سفر اکتشافی', '🧭'], ['flight', 'پرواز', '✈️'],
    ['gondola', 'قایق ونیزی', '🛶'], ['itinerary', 'برنامه سفر', '🗺️'], ['landing', 'فرود', '🛬'], ['platform', 'سکو', '🚉'], ['runway', 'باند فرودگاه', '🛫'],
    ['shuttle', 'سرویس رفت‌وبرگشت', '🚌'], ['sightseeing', 'گشت‌وگذار', '📸'], ['voyage', 'سفر دریایی', '⛵'], ['passenger', 'مسافر', '🧑'], ['fuel', 'سوخت', '⛽'],
    ['route', 'مسیر', '🗺️'],
    ['birthday', 'تولد', '🎂'], ['wedding', 'عروسی', '💒'], ['party', 'مهمانی', '🎉'], ['holiday', 'تعطیلات', '🏖️'], ['festival', 'جشنواره', '🎪'],
    ['carnival', 'کارناوال', '🎠'], ['parade', 'رژه', '🎺'], ['gift', 'هدیه', '🎁'], ['present', 'کادو', '🎁'], ['candle', 'شمع', '🕯️'],
    ['invitation', 'دعوت', '💌'], ['card', 'کارت', '💌'], ['ribbon', 'روبان', '🎀'], ['confetti', 'کاغذ رنگی', '🎊'], ['fireworks', 'آتش‌بازی', '🎆'],
    ['lantern', 'فانوس', '🏮'], ['picnic', 'پیک‌نیک', '🧺'], ['anniversary', 'سالگرد', '💍'], ['ceremony', 'مراسم', '🎎'], ['tradition', 'سنت', '🏮'],
    ['custom', 'رسم', '📜'], ['culture', 'فرهنگ', '🌍'], ['greeting', 'احوال‌پرسی', '👋'], ['hug', 'بغل', '🤗'], ['kiss', 'بوسه', '😘']
  ]);
})();


/* ==== assets/js/data/stories-easy.js ==== */
/* داستان‌های سطح ۱ — آسان: جمله‌های کوتاه، واژگان ساده، داستان کامل */
(function () {
  'use strict';
  window.EA_DATA = window.EA_DATA || {};
  EA_DATA.stories = EA_DATA.stories || [];

  EA_DATA.stories.push(
    {
      id: 'e1', level: 1, title: 'Pip and the Red Ball', titleFa: 'پیپ و توپ قرمز', emoji: '🐶', theme: 'دوستی', series: null, minutes: 2,
      sentences: [
        'Pip is a small dog. He lives in a yellow house.',
        'Pip has a red ball. He loves his ball.',
        'One day, the ball rolls out of the gate.',
        'Pip runs after it. The ball goes into the park.',
        'A little girl sees the ball. Her name is Lina.',
        '“Is this your ball?” asks Lina. Pip wags his tail.',
        'Lina throws the ball. Pip catches it and jumps.',
        'Now Pip has a ball and a new friend.'
      ],
      fa: [
        'پیپ یک سگ کوچک است. او در یک خانه زرد زندگی می‌کند.',
        'پیپ یک توپ قرمز دارد. او توپش را خیلی دوست دارد.',
        'یک روز، توپ از در حیاط بیرون می‌غلتد.',
        'پیپ دنبال آن می‌دود. توپ به پارک می‌رود.',
        'دختر کوچکی توپ را می‌بیند. اسمش لیناست.',
        'لینا می‌پرسد: «این توپ توست؟» پیپ دمش را تکان می‌دهد.',
        'لینا توپ را پرت می‌کند. پیپ آن را می‌گیرد و می‌پرد.',
        'حالا پیپ یک توپ دارد و یک دوست جدید.'
      ],
      vocab: [
        { w: 'ball', fa: 'توپ', emoji: '⚽' },
        { w: 'roll', fa: 'غلتیدن', emoji: '🌀' },
        { w: 'gate', fa: 'درِ حیاط', emoji: '🚪' },
        { w: 'little', fa: 'کوچک', emoji: '🤏' },
        { w: 'friend', fa: 'دوست', emoji: '🤝' }
      ],
      questions: [
        { type: 'mcq', q: 'What color is Pip’s ball?', options: ['Red', 'Yellow', 'Blue'], answer: 0 },
        { type: 'mcq', q: 'Where does the ball go?', options: ['Into the park', 'Into the school', 'Into the sea'], answer: 0 },
        { type: 'order', q: 'اتفاق‌های داستان را به ترتیب بچین.', items: ['The ball rolls out of the gate', 'Pip runs to the park', 'Lina sees the ball', 'Lina throws the ball'] },
        { type: 'multi', q: 'Who are in the story?', options: ['Pip', 'Lina', 'A cat', 'A teacher'], answers: [0, 1] },
        { type: 'open', q: 'What do you think Pip and Lina will play next?', sample: 'I think they will play with the ball in the park.', hintFa: 'به نظرت بعد از این چه بازی می‌کنند؟' },
        { type: 'open', q: 'Why is Pip happy at the end?', sample: 'He has his ball and a new friend.', hintFa: 'چرا پیپ در پایان خوشحال است؟' }
      ]
    },
    {
      id: 'e2', level: 1, title: 'The Little Rain Cloud', titleFa: 'ابر بارانی کوچک', emoji: '🌧️', theme: 'طبیعت', series: null, minutes: 2,
      sentences: [
        'Coco is a little cloud. She lives in the big blue sky.',
        'One hot day, Coco looks down at a garden.',
        'The flowers are sad. They are very thirsty.',
        '“I want to help,” says Coco.',
        'Coco takes a deep breath and shakes. Drop, drop, drop!',
        'Cool rain falls on the garden.',
        'The flowers lift their heads and smile.',
        'A big rainbow appears in the sky. Coco is small, but she can help!'
      ],
      fa: [
        'کوکو یک ابر کوچک است. او در آسمان بزرگ آبی زندگی می‌کند.',
        'یک روز گرم، کوکو به باغی پایین را نگاه می‌کند.',
        'گل‌ها ناراحت‌اند. آن‌ها خیلی تشنه‌اند.',
        'کوکو می‌گوید: «می‌خواهم کمک کنم.»',
        'کوکو نفس عمیقی می‌کشد و خودش را تکان می‌دهد. چیک، چیک، چیک!',
        'باران خنک روی باغ می‌بارد.',
        'گل‌ها سرشان را بلند می‌کنند و لبخند می‌زنند.',
        'رنگین‌کمان بزرگی در آسمان ظاهر می‌شود. کوکو کوچک است، اما می‌تواند کمک کند!'
      ],
      vocab: [
        { w: 'cloud', fa: 'ابر', emoji: '☁️' },
        { w: 'garden', fa: 'باغ', emoji: '🏡' },
        { w: 'thirsty', fa: 'تشنه', emoji: '🥤' },
        { w: 'rain', fa: 'باران', emoji: '🌧️' },
        { w: 'rainbow', fa: 'رنگین‌کمان', emoji: '🌈' }
      ],
      questions: [
        { type: 'mcq', q: 'Where does Coco live?', options: ['In the sky', 'In the sea', 'In a tree'], answer: 0 },
        { type: 'mcq', q: 'How do the flowers feel at first?', options: ['Thirsty', 'Cold', 'Happy'], answer: 0 },
        { type: 'order', q: 'اتفاق‌های داستان را به ترتیب بچین.', items: ['Coco sees the sad flowers', 'Coco shakes and makes rain', 'The flowers lift their heads', 'A rainbow appears'] },
        { type: 'mcq', q: 'What does Coco learn about herself?', options: ['Even a small cloud can help', 'Rain is cold', 'Gardens are big'], answer: 0 },
        { type: 'open', q: 'What do you think the flowers say to Coco?', sample: 'Thank you, Coco! You helped us.', hintFa: 'به نظرت گل‌ها به کوکو چه می‌گویند؟' },
        { type: 'open', q: 'What is the lesson of this story?', sample: 'You do not need to be big to help others.', hintFa: 'پیام اصلی داستان چیست؟' }
      ]
    },
    {
      id: 'e3', level: 1, title: 'Nia and the Lost Kitten', titleFa: 'نیا و بچه‌گربه گم‌شده', emoji: '🐱', theme: 'نجات حیوانات', series: null, minutes: 2,
      sentences: [
        'Nia hears a small sound. “Mew, mew!”',
        'She looks under a bench. A gray kitten is there.',
        'The kitten is lost and scared. Nia gives it warm milk.',
        'She puts a note on the wall. “Lost kitten. Call Nia.”',
        'A boy named Sam runs to the wall. “Mimi! My kitten!”',
        'Mimi jumps into Sam’s arms and purrs.',
        '“Thank you, Nia!” says Sam. “You are a kind friend.”',
        'Nia smiles. Helping a little kitten makes her very happy.'
      ],
      fa: [
        'نیا صدای کوچکی می‌شنود. «میو، میو!»',
        'او زیر نیمکت را نگاه می‌کند. یک بچه‌گربه خاکستری آنجاست.',
        'بچه‌گربه گم شده و ترسیده است. نیا به او شیر گرم می‌دهد.',
        'او یادداشتی روی دیوار می‌چسباند: «بچه‌گربه گم‌شده. با نیا تماس بگیرید.»',
        'پسری به نام سم به طرف دیوار می‌دود. «میمی! بچه‌گربه من!»',
        'میمی در آغوش سم می‌پرد و خرخر می‌کند.',
        'سم می‌گوید: «ممنون نیا! تو دوست مهربانی هستی.»',
        'نیا لبخند می‌زند. کمک به یک بچه‌گربه کوچک او را خیلی خوشحال می‌کند.'
      ],
      vocab: [
        { w: 'kitten', fa: 'بچه‌گربه', emoji: '🐱' },
        { w: 'lost', fa: 'گم‌شده', emoji: '🔍' },
        { w: 'scared', fa: 'ترسیده', emoji: '😨' },
        { w: 'note', fa: 'یادداشت', emoji: '📝' },
        { w: 'kind', fa: 'مهربان', emoji: '💗' }
      ],
      questions: [
        { type: 'mcq', q: 'Where does Nia find the kitten?', options: ['Under a bench', 'In a tree', 'In her bag'], answer: 0 },
        { type: 'mcq', q: 'What does Nia give the kitten?', options: ['Warm milk', 'A red ball', 'Some bread'], answer: 0 },
        { type: 'order', q: 'اتفاق‌های داستان را به ترتیب بچین.', items: ['Nia hears a small sound', 'Nia finds the kitten', 'Nia puts a note on the wall', 'Sam comes and takes Mimi home'] },
        { type: 'multi', q: 'Who are kind in this story?', options: ['Nia', 'Sam', 'The bench', 'The wall'], answers: [0, 1] },
        { type: 'open', q: 'What would you do if you found a lost kitten?', sample: 'I would give it water and help it find its home.', hintFa: 'اگر یک بچه‌گربه گم‌شده پیدا کنی چه می‌کنی؟' },
        { type: 'open', q: 'Why does Nia smile at the end?', sample: 'Because she helped Mimi and made Sam happy.', hintFa: 'چرا نیا در پایان لبخند می‌زند؟' }
      ]
    },
    {
      id: 'e4', level: 1, title: 'The Garden Surprise', titleFa: 'سورپرایز باغچه', emoji: '🌻', theme: 'کشف رازهای طبیعت', series: null, minutes: 2,
      sentences: [
        'Grandma gives Omar three small seeds.',
        '“Put them in the soil and give them water,” she says.',
        'Omar plants the seeds. He waters them every day.',
        'Two days pass. Nothing happens. Omar is sad.',
        '“Be patient,” says Grandma. “Plants grow slowly.”',
        'One morning, Omar sees three green sprouts!',
        'Weeks later, a tall sunflower opens its yellow face to the sun.',
        '“Wow!” says Omar. “A tiny seed can make something so big!”'
      ],
      fa: [
        'مادربزرگ سه دانه کوچک به عمر می‌دهد.',
        'او می‌گوید: «آن‌ها را در خاک بگذار و به آن‌ها آب بده.»',
        'عمر دانه‌ها را می‌کارد. هر روز به آن‌ها آب می‌دهد.',
        'دو روز می‌گذرد. هیچ اتفاقی نمی‌افتد. عمر ناراحت است.',
        'مادربزرگ می‌گوید: «صبر کن. گیاه‌ها آهسته رشد می‌کنند.»',
        'یک صبح، عمر سه جوانه سبز می‌بیند!',
        'هفته‌ها بعد، یک آفتابگردان بلند روی زردش را به طرف خورشید باز می‌کند.',
        'عمر می‌گوید: «وای! یک دانه کوچک می‌تواند چیز بزرگی بسازد!»'
      ],
      vocab: [
        { w: 'seed', fa: 'دانه', emoji: '🌱' },
        { w: 'soil', fa: 'خاک', emoji: '🪴' },
        { w: 'sprout', fa: 'جوانه', emoji: '🌿' },
        { w: 'patient', fa: 'صبور', emoji: '⏳' },
        { w: 'sunflower', fa: 'آفتابگردان', emoji: '🌻' }
      ],
      questions: [
        { type: 'mcq', q: 'How many seeds does Grandma give Omar?', options: ['Three', 'Two', 'Five'], answer: 0 },
        { type: 'mcq', q: 'What does Omar see after some days?', options: ['Green sprouts', 'A big tree', 'A red flower'], answer: 0 },
        { type: 'order', q: 'اتفاق‌های داستان را به ترتیب بچین.', items: ['Omar plants the seeds', 'Omar waters them every day', 'Omar sees green sprouts', 'A sunflower opens its yellow face'] },
        { type: 'mcq', q: 'What does Omar learn?', options: ['Good things take time', 'Seeds are yellow', 'Water is cold'], answer: 0 },
        { type: 'open', q: 'What do plants need to grow?', sample: 'They need soil, water and sunlight.', hintFa: 'گیاه‌ها برای رشد چه چیزهایی لازم دارند؟' },
        { type: 'open', q: 'What will Omar do with the new seeds from his sunflower?', sample: 'He will plant them and grow more sunflowers.', hintFa: 'عمر با دانه‌های جدید آفتابگردانش چه می‌کند؟' }
      ]
    },
    {
      id: 'e5', level: 1, title: 'The Brave Little Turtle', titleFa: 'لاک‌پشت کوچک شجاع', emoji: '🐢', theme: 'دوستی و همکاری', series: null, minutes: 2,
      sentences: [
        'Tino is a little turtle. He lives in a warm blue sea.',
        'Tino is afraid of deep water. He stays near the beach.',
        'One day, he hears a small voice. “Help me, please!”',
        'A little starfish is in a net. The net is in the deep water.',
        'Tino takes a deep breath. He swims down, down, down.',
        'He pulls the net with his strong front legs. The starfish is free!',
        'The fish and the crabs cheer. “Tino, you are brave!”',
        'Tino smiles. He is not afraid of deep water now.'
      ],
      fa: [
        'تینو یک لاک‌پشت کوچک است. او در دریای آبی و گرم زندگی می‌کند.',
        'تینو از آب عمیق می‌ترسد. او نزدیک ساحل می‌ماند.',
        'یک روز صدای کوچکی می‌شنود: «لطفاً کمکم کن!»',
        'یک ستاره دریایی کوچک در تور گیر کرده است. تور در آب عمیق است.',
        'تینو نفس عمیقی می‌کشد. پایین، پایین، پایین شنا می‌کند.',
        'او تور را با پاهای جلویی قوی‌اش می‌کشد. ستاره دریایی آزاد می‌شود!',
        'ماهی‌ها و خرچنگ‌ها تشویق می‌کنند: «تینو، تو شجاعی!»',
        'تینو لبخند می‌زند. حالا دیگر از آب عمیق نمی‌ترسد.'
      ],
      vocab: [
        { w: 'turtle', fa: 'لاک‌پشت', emoji: '🐢' },
        { w: 'deep', fa: 'عمیق', emoji: '🌊' },
        { w: 'brave', fa: 'شجاع', emoji: '🦁' },
        { w: 'net', fa: 'تور', emoji: '🥅' },
        { w: 'cheer', fa: 'تشویق کردن', emoji: '📣' }
      ],
      questions: [
        { type: 'mcq', q: 'Why does Tino stay near the beach?', options: ['He is afraid of deep water', 'He cannot swim', 'He has no friends'], answer: 0 },
        { type: 'mcq', q: 'Who needs help?', options: ['A starfish', 'A crab', 'A fish'], answer: 0 },
        { type: 'order', q: 'اتفاق‌های داستان را به ترتیب بچین.', items: ['Tino hears a small voice', 'Tino swims down to the net', 'Tino pulls the net', 'The starfish is free'] },
        { type: 'multi', q: 'Who cheer for Tino?', options: ['The fish', 'The crabs', 'The starfish', 'The birds'], answers: [0, 1, 2] },
        { type: 'open', q: 'What do you think Tino will do next?', sample: 'He will swim in the deep water with his new friends.', hintFa: 'به نظرت تینو بعد از این چه می‌کند؟' },
        { type: 'open', q: 'What makes someone brave?', sample: 'Helping others even when you are afraid.', hintFa: 'چه چیزی یک نفر را شجاع می‌کند؟' }
      ]
    },
    {
      id: 'e6', level: 1, title: 'Ben’s First Day', titleFa: 'اولین روز بن', emoji: '🎒', theme: 'ماجراهای مدرسه', series: null, minutes: 2,
      sentences: [
        'Ben is six years old. Today is his first day at a new school.',
        'His tummy feels funny. He is nervous.',
        'Ms. Rose smiles at the door. “Welcome, Ben!”',
        'Ben sits next to a boy named Ali.',
        'Ali has a box of new crayons. He gives Ben a green one.',
        '“Let’s draw a rocket!” says Ali.',
        'They draw a big rocket and a red moon. Then they laugh.',
        'At the end of the day, Ben says, “School is fun!”'
      ],
      fa: [
        'بن شش ساله است. امروز اولین روز او در مدرسه جدید است.',
        'دلش شور می‌زند. او نگران است.',
        'خانم رز دم در لبخند می‌زند: «خوش آمدی بن!»',
        'بن کنار پسری به نام علی می‌نشیند.',
        'علی یک جعبه مدادشمعی جدید دارد. یکی سبز به بن می‌دهد.',
        'علی می‌گوید: «بیا یک موشک بکشیم!»',
        'آن‌ها یک موشک بزرگ و یک ماه قرمز می‌کشند. بعد می‌خندند.',
        'آخر روز، بن می‌گوید: «مدرسه باحال است!»'
      ],
      vocab: [
        { w: 'first', fa: 'اولین', emoji: '1️⃣' },
        { w: 'nervous', fa: 'نگران', emoji: '😬' },
        { w: 'teacher', fa: 'معلم', emoji: '👩‍🏫' },
        { w: 'crayons', fa: 'مدادشمعی‌ها', emoji: '🖍️' },
        { w: 'share', fa: 'قسمت کردن', emoji: '🤝' }
      ],
      questions: [
        { type: 'mcq', q: 'How does Ben feel before school?', options: ['Nervous', 'Angry', 'Sleepy'], answer: 0 },
        { type: 'mcq', q: 'What do Ben and Ali draw?', options: ['A rocket and a moon', 'A cat and a dog', 'A house and a tree'], answer: 0 },
        { type: 'order', q: 'اتفاق‌های داستان را به ترتیب بچین.', items: ['Ben arrives at his new school', 'Ben sits next to Ali', 'Ali shares a green crayon', 'They draw a rocket and laugh'] },
        { type: 'mcq', q: 'What does Ben think about school at the end?', options: ['It is fun', 'It is scary', 'It is too long'], answer: 0 },
        { type: 'open', q: 'What can you say to a new student?', sample: 'Hello! My name is Sara. Do you want to play with me?', hintFa: 'به یک دانش‌آموز جدید چه می‌گویی؟' },
        { type: 'open', q: 'What helps Ben feel better?', sample: 'A kind teacher and a new friend who shares crayons.', hintFa: 'چه چیزی به بن کمک می‌کند حالش بهتر شود؟' }
      ]
    },
    {
      id: 'e7', level: 1, title: 'The Moon Picnic', titleFa: 'پیک‌نیک روی ماه', emoji: '🌙', theme: 'فضا', series: null, minutes: 2,
      sentences: [
        'Maya and her dad sit in the garden at night.',
        'They look at the moon with a big telescope.',
        '“The moon is round and bright,” says Maya.',
        '“Can we have a picnic on the moon?” she asks.',
        'Dad laughs. They put a blanket on the grass and eat cheese sandwiches.',
        '“This is our moon picnic!” says Maya.',
        'She looks up and waves. “Good night, Moon!”',
        'That night, Maya dreams of flying to the moon in a silver rocket.'
      ],
      fa: [
        'مایا و پدرش شب در باغ می‌نشینند.',
        'آن‌ها با یک تلسکوپ بزرگ به ماه نگاه می‌کنند.',
        'مایا می‌گوید: «ماه گرد و درخشان است.»',
        'او می‌پرسد: «می‌توانیم روی ماه پیک‌نیک برویم؟»',
        'پدر می‌خندد. آن‌ها پتویی روی علف‌ها پهن می‌کنند و ساندویچ پنیر می‌خورند.',
        'مایا می‌گوید: «این پیک‌نیک ماه ماست!»',
        'او به بالا نگاه می‌کند و دست تکان می‌دهد: «شب بخیر ماه!»',
        'آن شب، مایا خواب می‌بیند که با یک موشک نقره‌ای به ماه پرواز می‌کند.'
      ],
      vocab: [
        { w: 'moon', fa: 'ماه', emoji: '🌙' },
        { w: 'telescope', fa: 'تلسکوپ', emoji: '🔭' },
        { w: 'picnic', fa: 'پیک‌نیک', emoji: '🧺' },
        { w: 'blanket', fa: 'پتو', emoji: '🛌' },
        { w: 'dream', fa: 'خواب دیدن', emoji: '💭' }
      ],
      questions: [
        { type: 'mcq', q: 'What do Maya and her dad use to look at the moon?', options: ['A telescope', 'A camera', 'A mirror'], answer: 0 },
        { type: 'mcq', q: 'What do they eat in the garden?', options: ['Cheese sandwiches', 'Pizza', 'Cake'], answer: 0 },
        { type: 'order', q: 'اتفاق‌های داستان را به ترتیب بچین.', items: ['Maya and Dad sit in the garden', 'They look at the moon', 'They eat a moon picnic', 'Maya dreams of a rocket'] },
        { type: 'mcq', q: 'What does Maya dream about?', options: ['Flying to the moon', 'A big dog', 'A blue fish'], answer: 0 },
        { type: 'open', q: 'What would you take to a picnic on the moon?', sample: 'I would take cheese sandwiches and a warm blanket.', hintFa: 'برای پیک‌نیک روی ماه چه چیزی می‌بری؟' },
        { type: 'open', q: 'Why is the picnic called a “moon picnic”?', sample: 'Because they eat outside under the moon.', hintFa: 'چرا به آن «پیک‌نیک ماه» می‌گویند؟' }
      ]
    },
    {
      id: 'e8', level: 1, title: 'The Very Hungry Goat', titleFa: 'بز خیلی گرسنه', emoji: '🐐', theme: 'مزرعه و خنده', series: null, minutes: 2,
      sentences: [
        'Greta is a hungry goat. She lives on Farmer Tom’s farm.',
        'In the morning, she eats some green cabbage. Then she is still hungry.',
        'She eats three carrots. She eats two red apples. She is still hungry!',
        'Farmer Tom leaves his straw hat on a chair.',
        'Greta sees the hat. Crunch, crunch, crunch!',
        'Farmer Tom comes back. “Oh no! My hat!” he says.',
        'Greta looks at him and says, “Baa!” Then she eats a flower.',
        'Farmer Tom laughs. “You are a very hungry goat, Greta!”'
      ],
      fa: [
        'گرتا یک بز گرسنه است. او در مزرعه کشاورز تام زندگی می‌کند.',
        'صبح، کمی کلم سبز می‌خورد. بعد هنوز گرسنه است.',
        'سه هویج می‌خورد. دو سیب قرمز می‌خورد. هنوز گرسنه است!',
        'کشاورز تام کلاه حصیری‌اش را روی صندلی جا می‌گذارد.',
        'گرتا کلاه را می‌بیند. قرچ، قرچ، قرچ!',
        'کشاورز تام برمی‌گردد. می‌گوید: «وای نه! کلاهم!»',
        'گرتا به او نگاه می‌کند و می‌گوید: «بععع!» بعد یک گل می‌خورد.',
        'کشاورز تام می‌خندد: «تو یک بز خیلی گرسنه‌ای، گرتا!»'
      ],
      vocab: [
        { w: 'goat', fa: 'بز', emoji: '🐐' },
        { w: 'farm', fa: 'مزرعه', emoji: '🚜' },
        { w: 'hungry', fa: 'گرسنه', emoji: '🍽️' },
        { w: 'straw', fa: 'حصیری', emoji: '👒' },
        { w: 'laugh', fa: 'خندیدن', emoji: '😂' }
      ],
      questions: [
        { type: 'mcq', q: 'What does Greta eat first?', options: ['Green cabbage', 'A straw hat', 'A flower'], answer: 0 },
        { type: 'mcq', q: 'Whose hat is on the chair?', options: ['Farmer Tom’s', 'Greta’s', 'The teacher’s'], answer: 0 },
        { type: 'order', q: 'اتفاق‌های داستان را به ترتیب بچین.', items: ['Greta eats cabbage and carrots', 'Tom leaves his hat on a chair', 'Greta eats the hat', 'Tom laughs at Greta'] },
        { type: 'multi', q: 'What does Greta eat in the story?', options: ['Cabbage', 'Carrots', 'Apples', 'A straw hat'], answers: [0, 1, 2, 3] },
        { type: 'open', q: 'What do you think Greta will eat next?', sample: 'I think she will eat Farmer Tom’s lunch!', hintFa: 'به نظرت گرتا بعد از این چه می‌خورد؟' },
        { type: 'open', q: 'Why is this story funny?', sample: 'Because a goat eats a farmer’s hat like a snack.', hintFa: 'چرا این داستان خنده‌دار است؟' }
      ]
    }
  );

EA_DATA.stories.push(
    {
      id: 'e20', level: 1, title: 'The Little Seed', titleFa: 'دانه کوچولو', emoji: '🌱', mins: 2,
      vocab: ['seed', 'water', 'sun', 'grow', 'plant'],
      sentences: [
        { en: 'A little seed is in the ground.', fa: 'یک دانه کوچولو در زمین است.' },
        { en: 'It gets some water.', fa: 'کمی آب می‌گیرد.' },
        { en: 'It gets warm sun.', fa: 'آفتاب گرم می‌گیرد.' },
        { en: 'The seed starts to grow.', fa: 'دانه شروع به رشد می‌کند.' },
        { en: 'A small green plant comes up.', fa: 'یک گیاه سبز کوچک بالا می‌آید.' },
        { en: 'The plant is happy.', fa: 'گیاه خوشحال است.' }
      ],
      questions: [
        { type: 'mcq', q: 'Where is the seed?', options: ['In the ground', 'In the sky', 'In the box'], answer: 0 },
        { type: 'mcq', q: 'What does the seed get?', options: ['Water and sun', 'A hat', 'A book'], answer: 0 },
        { type: 'mcq', q: 'What comes up?', options: ['A green plant', 'A fish', 'A car'], answer: 0 }
      ]
    },
    {
      id: 'e21', level: 1, title: 'My New Shoes', titleFa: 'کفش جدید من', emoji: '👟', mins: 2,
      vocab: ['shoes', 'new', 'run', 'fast', 'happy'],
      sentences: [
        { en: 'I have new shoes.', fa: 'من کفش جدید دارم.' },
        { en: 'My shoes are blue.', fa: 'کفش‌هایم آبی هستند.' },
        { en: 'I can run fast.', fa: 'می‌توانم تند بدوم.' },
        { en: 'I run in the park.', fa: 'در پارک می‌دوم.' },
        { en: 'I jump and laugh.', fa: 'می‌پرم و می‌خندم.' },
        { en: 'My new shoes make me happy.', fa: 'کفش جدیدم مرا خوشحال می‌کند.' }
      ],
      questions: [
        { type: 'mcq', q: 'What does the child have?', options: ['New shoes', 'A new hat', 'A new bag'], answer: 0 },
        { type: 'mcq', q: 'What color are the shoes?', options: ['Blue', 'Red', 'Green'], answer: 0 },
        { type: 'mcq', q: 'Where does the child run?', options: ['In the park', 'In bed', 'In class'], answer: 0 }
      ]
    },
    {
      id: 'e22', level: 1, title: 'The Lost Kitten', titleFa: 'بچه‌گربه گمشده', emoji: '🐱', mins: 2,
      vocab: ['kitten', 'lost', 'look', 'find', 'home'],
      sentences: [
        { en: 'A little kitten is lost.', fa: 'یک بچه‌گربه کوچولو گم شده است.' },
        { en: 'The kitten says, meow!', fa: 'بچه‌گربه می‌گوید: میو!' },
        { en: 'A girl looks for the kitten.', fa: 'یک دختر دنبال بچه‌گربه می‌گردد.' },
        { en: 'She looks under the bed.', fa: 'زیر تخت را نگاه می‌کند.' },
        { en: 'She finds the kitten!', fa: 'بچه‌گربه را پیدا می‌کند!' },
        { en: 'The kitten is safe at home.', fa: 'بچه‌گربه در خانه امن است.' }
      ],
      questions: [
        { type: 'mcq', q: 'Who is lost?', options: ['A kitten', 'A dog', 'A bird'], answer: 0 },
        { type: 'mcq', q: 'What does the kitten say?', options: ['Meow', 'Woof', 'Moo'], answer: 0 },
        { type: 'mcq', q: 'Where does the girl look?', options: ['Under the bed', 'In the tree', 'In the car'], answer: 0 }
      ]
    }
);


EA_DATA.stories.push(
    {
      id: 'e23', level: 1, title: 'Brown Bear, Brown Bear', titleFa: 'خرس قهوه‌ای، خرس قهوه‌ای', emoji: '🐻', mins: 2,
      vocab: ['bear', 'red', 'blue', 'green', 'see'],
      sentences: [
        { en: 'Brown bear, brown bear, what do you see?', fa: 'خرس قهوه‌ای، خرس قهوه‌ای، چه می‌بینی؟' },
        { en: 'I see a red bird looking at me.', fa: 'یک پرنده قرمز می‌بینم که به من نگاه می‌کند.' },
        { en: 'Red bird, red bird, what do you see?', fa: 'پرنده قرمز، پرنده قرمز، چه می‌بینی؟' },
        { en: 'I see a blue horse looking at me.', fa: 'یک اسب آبی می‌بینم که به من نگاه می‌کند.' },
        { en: 'Blue horse, blue horse, what do you see?', fa: 'اسب آبی، اسب آبی، چه می‌بینی؟' },
        { en: 'I see a green frog looking at me.', fa: 'یک قورباغه سبز می‌بینم که به من نگاه می‌کند.' },
        { en: 'Green frog, green frog, what do you see?', fa: 'قورباغه سبز، قورباغه سبز، چه می‌بینی؟' },
        { en: 'I see children looking at me.', fa: 'کودکانی را می‌بینم که به من نگاه می‌کنند.' }
      ],
      questions: [
        { type: 'mcq', q: 'What does the brown bear see first?', options: ['A red bird', 'A blue horse', 'A green frog'], answer: 0 },
        { type: 'mcq', q: 'What color is the horse?', options: ['Blue', 'Red', 'Green'], answer: 0 },
        { type: 'mcq', q: 'Who looks at the end?', options: ['Children', 'The bear', 'The frog'], answer: 0 }
      ]
    }
);

})();


/* ==== assets/js/data/stories-medium.js ==== */
/* داستان‌های سطح ۲ — متوسط: گفت‌وگو، ماجراجویی و واژگان تازه */
(function () {
  'use strict';
  window.EA_DATA = window.EA_DATA || {};
  EA_DATA.stories = EA_DATA.stories || [];

  EA_DATA.stories.push(
    {
      id: 'm1', level: 2, title: 'The Whispering Woods', titleFa: 'جنگل زمزمه‌ها', emoji: '🌲', theme: 'ماجراجویی در جنگل', series: null, minutes: 3,
      sentences: [
        'Mia and Leo were walking in the Whispering Woods when they heard a soft sound.',
        '“Whoo… whoo… help me,” said the sound.',
        '“Did you hear that?” Mia asked.',
        '“Maybe it is just the wind,” said Leo. But then they saw a blue feather on the path.',
        'They followed the trail of feathers deeper into the forest.',
        'Behind a tall tree, they found a small owl. Its wing was caught in a thorn bush.',
        '“Do not worry,” said Mia softly. “We will help you.”',
        'Leo took off his scarf and carefully opened the thorns.',
        'The owl spread its wings and flew in a happy circle.',
        '“Follow me,” it hooted. “I want to show you something.”',
        'The owl led them to a hidden clearing full of flowers that shone like little lamps.',
        '“This is the heart of the forest,” said the owl. “Thank you for helping me.”',
        'Before they went home, the owl gave Mia a blue feather. “When you need a friend, call me.”',
        'Mia and Leo smiled. The forest was not whispering a warning. It was asking for help.'
      ],
      fa: [
        'میا و لئو در جنگل زمزمه‌ها قدم می‌زدند که صدای نرمی شنیدند.',
        'صدا گفت: «هو… هو… کمکم کن.»',
        'میا پرسید: «شنیدی؟»',
        'لئو گفت: «شاید فقط باد است.» اما بعد پر آبی روی مسیر دیدند.',
        'آن‌ها دنبال رد پرها به عمق جنگل رفتند.',
        'پشت درختی بلند، جغد کوچکی پیدا کردند. بالش در بوته خار گیر کرده بود.',
        'میا آرام گفت: «نگران نباش. ما کمکت می‌کنیم.»',
        'لئو شال گردنش را باز کرد و با دقت خارها را کنار زد.',
        'جغد بال‌هایش را باز کرد و در دایره‌ای شاد پرواز کرد.',
        'جغد گفت: «دنبالم بیایید. می‌خواهم چیزی نشانتان بدهم.»',
        'جغد آن‌ها را به محوطه‌ای پنهان پر از گل‌هایی برد که مثل چراغ‌های کوچک می‌درخشیدند.',
        'جغد گفت: «این قلب جنگل است. ممنون که به من کمک کردید.»',
        'قبل از رفتن به خانه، جغد پر آبی به میا داد: «هر وقت دوستی خواستی، صدایم کن.»',
        'میا و لئو لبخند زدند. جنگل زمزمه هشدار نبود. داشت درخواست کمک می‌کرد.'
      ],
      vocab: [
        { w: 'whisper', fa: 'زمزمه کردن', emoji: '🤫' },
        { w: 'trail', fa: 'ردّ / مسیر', emoji: '👣' },
        { w: 'feather', fa: 'پر', emoji: '🪶' },
        { w: 'thorn', fa: 'خار', emoji: '🌵' },
        { w: 'clearing', fa: 'محوطه باز جنگل', emoji: '🌤️' }
      ],
      questions: [
        { type: 'mcq', q: 'Why do Mia and Leo go deeper into the forest?', options: ['They follow a trail of blue feathers', 'They are looking for flowers', 'They want to go home'], answer: 0 },
        { type: 'mcq', q: 'How does Leo free the owl?', options: ['He uses his scarf to open the thorns', 'He cuts the tree', 'He calls the teacher'], answer: 0 },
        { type: 'order', q: 'اتفاق‌های داستان را به ترتیب بچین.', items: ['They hear a soft sound', 'They find the owl in a thorn bush', 'Leo frees the owl', 'The owl leads them to a hidden clearing'] },
        { type: 'multi', q: 'Which things are in the story?', options: ['A blue feather', 'A scarf', 'A shining clearing', 'A boat'], answers: [0, 1, 2] },
        { type: 'open', q: 'What do you think Mia will do with the blue feather?', sample: 'She will keep it and call the owl when she needs help.', hintFa: 'به نظرت میا با پر آبی چه می‌کند؟' },
        { type: 'open', q: 'What does the sentence “It was asking for help” tell us about the forest?', sample: 'The forest is alive and the animals need people to listen and help.', hintFa: 'این جمله درباره جنگل چه چیزی می‌گوید؟' }
      ]
    },
    {
      id: 'm2', level: 2, title: 'The Secret Map Club: The Old Library', titleFa: 'باشگاه نقشه مخفی: کتابخانه قدیمی', emoji: '🗺️', theme: 'گنج مخفی و نقشه اسرارآمیز', series: 'secret-map', seriesPart: 1, seriesTotal: 3, minutes: 4,
      sentences: [
        'Mina and Ravi were best friends, and they loved mysteries.',
        'One rainy Saturday, they went to the Old Library with Mina’s aunt, who worked there.',
        '“Stay out of the back room,” said Aunt Laleh. “It is full of old boxes.”',
        'Of course, Mina and Ravi went straight to the back room.',
        'Inside a dusty box, Ravi found a book with no title. A yellow paper fell out of it.',
        'It was a map! The map showed an island with a palm tree and a strange tower.',
        '“Look at this,” said Mina. “Half of the map is missing.”',
        'At the bottom of the map, someone had written a clue: “Where stories sleep, the first key hides.”',
        '“Where do stories sleep?” asked Ravi. “In books!”',
        'Mina looked around the room. “Or on a shelf!” she said.',
        'On the highest shelf, behind a big globe, they found a small brass key.',
        'A note was tied to the key. It said: “Find the island where the parrots talk.”',
        '“This is the beginning of a real adventure,” whispered Mina.',
        'Ravi looked at the rain outside. “Then we need a boat,” he said with a grin.'
      ],
      fa: [
        'مینا و راوی بهترین دوستان بودند و عاشق معماها.',
        'یک شنبه بارانی، با خاله لاله که در کتابخانه قدیمی کار می‌کرد به آنجا رفتند.',
        'خاله لاله گفت: «از اتاق پشتی بیرون نمانید. پر از جعبه‌های قدیمی است.»',
        'البته مینا و راوی مستقیم به اتاق پشتی رفتند.',
        'داخل یک جعبه خاک‌گرفته، راوی کتابی بدون عنوان پیدا کرد. کاغذ زردی از آن افتاد.',
        'این یک نقشه بود! نقشه جزیره‌ای با یک درخت نخل و برجی عجیب را نشان می‌داد.',
        'مینا گفت: «نگاه کن. نصف نقشه گم شده است.»',
        'پایین نقشه، کسی نوشته بود: «آنجا که داستان‌ها می‌خوابند، کلید اول پنهان است.»',
        'راوی پرسید: «داستان‌ها کجا می‌خوابند؟ توی کتاب‌ها!»',
        'مینا اطراف اتاق را نگاه کرد. گفت: «یا روی یک قفسه!»',
        'روی بلندترین قفسه، پشت یک کره جغرافیای بزرگ، کلید برنجی کوچکی پیدا کردند.',
        'یادداشتی به کلید بسته بود: «جزیره‌ای را پیدا کنید که طوطی‌ها در آن حرف می‌زنند.»',
        'مینا زمزمه کرد: «این شروع یک ماجراجویی واقعی است.»',
        'راوی به باران بیرون نگاه کرد و با خنده گفت: «پس به یک قایق نیاز داریم.»'
      ],
      vocab: [
        { w: 'library', fa: 'کتابخانه', emoji: '📚' },
        { w: 'map', fa: 'نقشه', emoji: '🗺️' },
        { w: 'clue', fa: 'سرنخ', emoji: '🔎' },
        { w: 'brass', fa: 'برنجی', emoji: '🔑' },
        { w: 'adventure', fa: 'ماجراجویی', emoji: '🧭' }
      ],
      questions: [
        { type: 'mcq', q: 'Where do Mina and Ravi find the map?', options: ['In a dusty box in the back room', 'Under the globe', 'On a boat'], answer: 0 },
        { type: 'mcq', q: 'What does the clue on the map say?', options: ['Where stories sleep, the first key hides', 'Find the island where the parrots talk', 'Stay out of the back room'], answer: 0 },
        { type: 'order', q: 'اتفاق‌های داستان را به ترتیب بچین.', items: ['They go to the Old Library', 'Ravi finds a book and a map', 'They read the clue', 'They find a brass key behind the globe'] },
        { type: 'multi', q: 'What can you see on the map?', options: ['An island', 'A palm tree', 'A strange tower', 'A library'], answers: [0, 1, 2] },
        { type: 'open', q: 'What do you think they will find on the island?', sample: 'I think they will find talking parrots and another clue.', hintFa: 'به نظرت در جزیره چه پیدا می‌کنند؟' },
        { type: 'open', q: 'Why do you think the map is torn in half?', sample: 'Someone wanted to keep the treasure a secret, or the other half has the next clue.', hintFa: 'چرا نصف نقشه پاره شده است؟' }
      ]
    },
    {
      id: 'm3', level: 2, title: 'The Secret Map Club: The Talking Parrot Island', titleFa: 'باشگاه نقشه مخفی: جزیره طوطی‌های سخنگو', emoji: '🦜', theme: 'سفر به جزیره ناشناخته', series: 'secret-map', seriesPart: 2, seriesTotal: 3, minutes: 4,
      sentences: [
        'Captain Nour had a small blue boat and a very big smile.',
        '“To Parrot Island?” she laughed. “I have not been there for years!”',
        'Mina, Ravi and Captain Nour sailed across the bright sea for two hours.',
        'At last, they saw the island. It was green, and the beach was covered with pink shells.',
        'A colorful parrot flew down and landed on Ravi’s shoulder.',
        '“Welcome, map keepers!” said the parrot. “My name is Cleo.”',
        'Ravi’s mouth fell open. “You can talk!”',
        '“Of course I can,” said Cleo. “I have been waiting for you. Did you bring the key?”',
        'Mina showed the brass key. Cleo nodded. “Then follow me to the Stone Door.”',
        'The parrot led them to a hill with three tall stones. In the middle was a locked door.',
        '“The door opens only at low tide,” said Cleo. “Read the words on the stones.”',
        'The first stone said: “Three stones, one moon.” The second said: “Step only when the sea goes down.”',
        'The third stone had no words. It had a picture of a clock and a smiling moon.',
        '“The sea is going down now,” said Captain Nour. “But the sun is going down too. We must be quick!”'
      ],
      fa: [
        'ناخدا نور یک قایق آبی کوچک و لبخندی خیلی بزرگ داشت.',
        'او خندید: «به جزیره طوطی‌ها؟ سال‌هاست آنجا نرفته‌ام!»',
        'مینا، راوی و ناخدا نور دو ساعت روی دریای روشن قایق راندند.',
        'بالاخره جزیره را دیدند. سبز بود و ساحلش پر از صدف‌های صورتی.',
        'طوطی رنگارنگی پایین پرواز کرد و روی شانه راوی نشست.',
        'طوطی گفت: «خوش آمدید نگهبانان نقشه! اسم من کلیوست.»',
        'دهان راوی از تعجب باز ماند: «تو می‌توانی حرف بزنی!»',
        'کلیو گفت: «البته که می‌توانم. مدت‌ها منتظرتان بودم. کلید را آورده‌اید؟»',
        'مینا کلید برنجی را نشان داد. کلیو سرش را تکان داد: «پس تا در سنگی دنبالم بیایید.»',
        'طوطی آن‌ها را به تپه‌ای با سه سنگ بلند برد. در وسط، دری قفل‌شده بود.',
        'کلیو گفت: «در فقط هنگام جزر باز می‌شود. نوشته‌های روی سنگ‌ها را بخوانید.»',
        'سنگ اول می‌گفت: «سه سنگ، یک ماه.» سنگ دوم می‌گفت: «فقط وقتی دریا عقب می‌رود قدم بگذار.»',
        'سنگ سوم هیچ نوشته‌ای نداشت. تصویری از یک ساعت و ماهی خندان داشت.',
        'ناخدا نور گفت: «حالا دریا عقب می‌رود، اما خورشید هم دارد غروب می‌کند. باید سریع باشیم!»'
      ],
      vocab: [
        { w: 'parrot', fa: 'طوطی', emoji: '🦜' },
        { w: 'island', fa: 'جزیره', emoji: '🏝️' },
        { w: 'tide', fa: 'جزر و مد', emoji: '🌊' },
        { w: 'stone', fa: 'سنگ', emoji: '🪨' },
        { w: 'lock', fa: 'قفل کردن', emoji: '🔒' }
      ],
      questions: [
        { type: 'mcq', q: 'Who takes the children to the island?', options: ['Captain Nour', 'Cleo the parrot', 'Aunt Laleh'], answer: 0 },
        { type: 'mcq', q: 'When does the Stone Door open?', options: ['At low tide', 'At midnight', 'In the rain'], answer: 0 },
        { type: 'order', q: 'اتفاق‌های داستان را به ترتیب بچین.', items: ['They sail across the sea', 'Cleo lands on Ravi’s shoulder', 'Cleo leads them to three stones', 'They read the words on the stones'] },
        { type: 'multi', q: 'What is on the three stones?', options: ['Words about one moon', 'A message about the sea going down', 'A picture of a clock and a moon', 'A picture of a boat'], answers: [0, 1, 2] },
        { type: 'open', q: 'What do you think is behind the Stone Door?', sample: 'I think the other half of the map is behind the door.', hintFa: 'به نظرت پشت در سنگی چه چیزی است؟' },
        { type: 'open', q: 'Why must they be quick?', sample: 'Because the door opens at low tide, but the sun is going down and the water will come back.', hintFa: 'چرا باید سریع باشند؟' }
      ]
    },
    {
      id: 'm4', level: 2, title: 'The Underwater City', titleFa: 'شهر زیر آب', emoji: '🐠', theme: 'دنیای زیر آب', series: null, minutes: 4,
      sentences: [
        'Yara’s aunt was a marine scientist. She had a small yellow submarine.',
        'One morning, Aunt Sara said, “Put on your jacket, Yara. Today we go under the sea.”',
        'Down, down, down went the submarine. Outside the window, fish swam past like silver arrows.',
        '“Look!” shouted Yara. “There are lights under the water!”',
        'The lights came from a city made of coral. It had towers, bridges and gardens of seaweed.',
        'A young octopus swam up to the window. He held a small sign: “Welcome, Yara! I am Ocho.”',
        '“How do you know my name?” Yara asked through the speaker.',
        '“The sea told us,” said Ocho. “And we need your help. Our Heart Pearl is lost.”',
        'The Heart Pearl was a big white pearl that gave light to the whole city.',
        'A strong current had carried it away during the night.',
        'Yara and Ocho searched the seaweed gardens. They looked under rocks and inside old shells.',
        'At last, Yara saw a soft white glow inside a giant clam.',
        'With Ocho’s help, she opened the clam and found the Heart Pearl.',
        'When they put it back in the city square, every tower shone like a star. “Thank you, Yara,” said Ocho. “Come back soon!”'
      ],
      fa: [
        'خاله یارا دانشمند دریایی بود. او یک زیردریایی زرد کوچک داشت.',
        'یک صبح، خاله سارا گفت: «کاپشنَت را بپوش یارا. امروز زیر دریا می‌رویم.»',
        'زیردریایی پایین، پایین، پایین رفت. بیرون پنجره، ماهی‌ها مثل تیرهای نقره‌ای شنا می‌کردند.',
        'یارا فریاد زد: «نگاه کن! زیر آب چراغ‌هایی هست!»',
        'چراغ‌ها از شهری از جنس مرجان می‌آمدند. شهر برج، پل و باغ‌های جلبک داشت.',
        'هشت‌پای جوانی به طرف پنجره شنا کرد. تابلوی کوچکی در دست داشت: «خوش آمدی یارا! من اوچو هستم.»',
        'یارا از بلندگو پرسید: «اسم من را از کجا می‌دانی؟»',
        'اوچو گفت: «دریا به ما گفته. و ما به کمکت نیاز داریم. مروارید قلب ما گم شده است.»',
        'مروارید قلب، مروارید سفید بزرگی بود که به تمام شهر نور می‌داد.',
        'جریان شدیدی شب قبل آن را با خود برده بود.',
        'یارا و اوچو باغ‌های جلبک را گشتند. زیر سنگ‌ها و داخل صدف‌های قدیمی را نگاه کردند.',
        'بالاخره یارا درخشش سفید ملایمی داخل یک صدف غول‌پیکر دید.',
        'با کمک اوچو، صدف را باز کرد و مروارید قلب را پیدا کرد.',
        'وقتی آن را در میدان شهر گذاشتند، هر برج مثل یک ستاره درخشید. اوچو گفت: «ممنون یارا. زود برگرد!»'
      ],
      vocab: [
        { w: 'underwater', fa: 'زیر آب', emoji: '🌊' },
        { w: 'coral', fa: 'مرجان', emoji: '🪸' },
        { w: 'current', fa: 'جریان آب', emoji: '🌀' },
        { w: 'pearl', fa: 'مروارید', emoji: '⚪' },
        { w: 'glow', fa: 'درخشیدن', emoji: '✨' }
      ],
      questions: [
        { type: 'mcq', q: 'What is the city made of?', options: ['Coral', 'Wood', 'Glass'], answer: 0 },
        { type: 'mcq', q: 'What did the strong current do?', options: ['It carried the Heart Pearl away', 'It broke the submarine', 'It took Ocho to the beach'], answer: 0 },
        { type: 'order', q: 'اتفاق‌های داستان را به ترتیب بچین.', items: ['The submarine goes under the sea', 'Yara sees the coral city', 'Ocho asks Yara for help', 'Yara finds the Heart Pearl in a giant clam'] },
        { type: 'multi', q: 'Where do Yara and Ocho look for the pearl?', options: ['In the seaweed gardens', 'Under rocks', 'Inside old shells', 'On a mountain'], answers: [0, 1, 2] },
        { type: 'open', q: 'What do you think Yara will see on her next visit?', sample: 'I think she will meet more sea creatures and see the city shining.', hintFa: 'به نظرت یارا در دیدار بعدی چه می‌بیند؟' },
        { type: 'open', q: 'Why is the pearl important to the city?', sample: 'It gives light to the whole city.', hintFa: 'چرا مروارید برای شهر مهم است؟' }
      ]
    },
    {
      id: 'm5', level: 2, title: 'Milo and the Moon Robot', titleFa: 'مایلو و ربات ماه', emoji: '🤖', theme: 'سفر به فضا و ربات‌ها', series: 'milo-bolt', seriesPart: 1, seriesTotal: 3, minutes: 4,
      sentences: [
        'Milo was eight years old, and he loved everything about space.',
        'His mother was an engineer on Moon Base Alpha, so Milo got to visit her for a week.',
        'On his first morning, he met Bolt, a small round robot with one bright blue eye.',
        '“Hello, Milo,” said Bolt. “I am the base helper. I clean, I cook and I tell jokes.”',
        '“Tell me a joke,” said Milo. Bolt blinked. “Why did the moon go to school? To get brighter!”',
        'Milo laughed so hard that he dropped his orange juice.',
        'Bolt cleaned it up in one second. “No problem,” he said. “But I have a bigger problem.”',
        'Bolt showed Milo a big antenna on the roof of the base. “I cannot hear the stars,” he said sadly.',
        '“Every night, a soft signal comes from deep space. It sounds like singing. Now the antenna is broken.”',
        'Milo looked closely. A small wire had come loose. “We can fix this!” he said.',
        'He used a paperclip and a piece of tape from his notebook. Bolt turned the antenna slowly to the left.',
        'Suddenly, a clear note filled the room: ping… ping… ping!',
        '“It is a message!” said Bolt. His blue eye flashed. “It says: ‘The Star Garden is waking up. Bring the small human.’”',
        'Milo looked out of the window at the silent stars. “Bolt,” he said, “I think our adventure is just beginning.”'
      ],
      fa: [
        'مایلو هشت ساله بود و عاشق همه چیز درباره فضا.',
        'مادرش مهندس پایگاه ماه آلفا بود، پس مایلو می‌توانست یک هفته به دیدنش برود.',
        'اولین صبح، با بولت آشنا شد؛ رباتی کوچک و گرد با یک چشم آبی درخشان.',
        'بولت گفت: «سلام مایلو. من کمک‌کننده پایگاهم. تمیز می‌کنم، آشپزی می‌کنم و جوک می‌گویم.»',
        'مایلو گفت: «یک جوک بگو.» بولت پلک زد: «چرا ماه به مدرسه رفت؟ چون می‌خواست درخشان‌تر شود!»',
        'مایلو آن‌قدر خندید که آب‌پرتقالش را ریخت.',
        'بولت در یک ثانیه تمیزش کرد. گفت: «مشکلی نیست. اما من مشکل بزرگ‌تری دارم.»',
        'بولت آنتن بزرگی روی پشت‌بام پایگاه را نشان داد. با ناراحتی گفت: «نمی‌توانم ستاره‌ها را بشنوم.»',
        '«هر شب سیگنال ملایمی از اعماق فضا می‌آید. شبیه آواز است. حالا آنتن خراب شده.»',
        'مایلو با دقت نگاه کرد. سیم کوچکی شل شده بود. گفت: «می‌توانیم درستش کنیم!»',
        'با یک گیره کاغذ و کمی چسب از دفترش آن را درست کرد. بولت آنتن را آهسته به چپ چرخاند.',
        'ناگهان صدای واضحی اتاق را پر کرد: پینگ… پینگ… پینگ!',
        'بولت گفت: «یک پیام است!» چشم آبی‌اش برق زد: «می‌گوید: باغ ستاره‌ها بیدار می‌شود. انسان کوچک را بیاور.»',
        'مایلو به ستاره‌های ساکت بیرون نگاه کرد و گفت: «بولت، فکر می‌کنم ماجراجویی ما تازه شروع شده.»'
      ],
      vocab: [
        { w: 'robot', fa: 'ربات', emoji: '🤖' },
        { w: 'antenna', fa: 'آنتن', emoji: '📡' },
        { w: 'signal', fa: 'سیگنال', emoji: '📶' },
        { w: 'space', fa: 'فضا', emoji: '🌌' },
        { w: 'adventure', fa: 'ماجراجویی', emoji: '🚀' }
      ],
      questions: [
        { type: 'mcq', q: 'Why is Milo on Moon Base Alpha?', options: ['He is visiting his mother', 'He lives there alone', 'He is lost'], answer: 0 },
        { type: 'mcq', q: 'What is Bolt’s problem?', options: ['He cannot hear the stars because the antenna is broken', 'He has no blue eye', 'He cannot cook'], answer: 0 },
        { type: 'order', q: 'اتفاق‌های داستان را به ترتیب بچین.', items: ['Milo meets Bolt', 'Bolt tells a joke', 'Bolt shows Milo the broken antenna', 'Milo fixes the antenna and hears a signal'] },
        { type: 'multi', q: 'What does Bolt say he can do?', options: ['Clean', 'Cook', 'Tell jokes', 'Fly a rocket'], answers: [0, 1, 2] },
        { type: 'open', q: 'What do you think the Star Garden is?', sample: 'I think it is a secret garden in space where stars grow.', hintFa: 'به نظرت باغ ستاره‌ها چیست؟' },
        { type: 'open', q: 'Why does the message ask for “the small human”?', sample: 'Because Milo is a child, and maybe only a child can help the Star Garden.', hintFa: 'چرا پیام «انسان کوچک» را صدا می‌زند؟' }
      ]
    },
    {
      id: 'm6', level: 2, title: 'The Dinosaur Egg', titleFa: 'تخم دایناسور', emoji: '🦕', theme: 'دایناسورها', series: null, minutes: 4,
      sentences: [
        'Lily loved dinosaurs. Her bedroom was full of dinosaur books, toys and posters.',
        'On Sunday, her grandfather took her to the hills behind their town.',
        '“There is a small cave behind the waterfall,” said Grandpa. “People say it is very old.”',
        'Lily walked behind the falling water. Inside the cave, the air was warm.',
        'On the ground, near a pile of rocks, something was shining.',
        'Lily touched it. It was a huge egg with green spots, and it felt warm like a cup of tea.',
        '“Grandpa!” she called. “I found something amazing!”',
        'Grandpa looked at the egg and opened his mouth wide. “Lily, I think this is a dinosaur egg!”',
        'They carried it carefully to Dr. Chen, the ranger at the nature center.',
        'Dr. Chen put the egg in a warm box. “We must keep it safe,” she said. “If it hatches, we need to take it back to its mother.”',
        'That night, Lily could not sleep. Early in the morning, she ran back to the nature center.',
        'Crack! Crack! A tiny green head pushed out of the egg. A baby triceratops looked at Lily.',
        '“Hello, little one,” whispered Lily. “I will call you Trio.”',
        'Before the sun went down, Lily, Grandpa and Dr. Chen followed the old dinosaur footprints in the hills.',
        'In a hidden valley, a big triceratops was waiting. Trio ran to her mother and rubbed his head on her leg.',
        'Lily smiled with tears in her eyes. “Goodbye, Trio. I will never forget you.”'
      ],
      fa: [
        'لیلی عاشق دایناسورها بود. اتاقش پر از کتاب، اسباب‌بازی و پوستر دایناسور بود.',
        'یکشنبه، پدربزرگش او را به تپه‌های پشت شهرشان برد.',
        'پدربزرگ گفت: «پشت آبشار غار کوچکی است. می‌گویند خیلی قدیمی است.»',
        'لیلی از پشت آبشار گذشت. داخل غار، هوا گرم بود.',
        'روی زمین، نزدیک توده‌ای از سنگ‌ها، چیزی می‌درخشید.',
        'لیلی آن را لمس کرد. تخمی بزرگ با لکه‌های سبز بود و مثل یک فنجان چای گرم بود.',
        'صدا زد: «پدربزرگ! چیز شگفت‌انگیزی پیدا کردم!»',
        'پدربزرگ به تخم نگاه کرد و دهانش باز ماند: «لیلی، فکر می‌کنم این تخم دایناسور است!»',
        'آن را با احتیاط به دکتر چن، محیط‌بان مرکز طبیعت، بردند.',
        'دکتر چن تخم را در جعبه‌ای گرم گذاشت و گفت: «باید امن نگهش داریم. اگر از تخم بیرون بیاید، باید به مادرش برگردانیمش.»',
        'آن شب لیلی نتوانست بخوابد. صبح زود به مرکز طبیعت دوید.',
        'ترق! ترق! سر کوچک سبزی از تخم بیرون آمد. یک بچه‌تری‌سراتوپس کوچک به لیلی نگاه کرد.',
        'لیلی زمزمه کرد: «سلام کوچولو. اسمت را می‌گذارم تریو.»',
        'قبل از غروب خورشید، لیلی، پدربزرگ و دکتر چن رد پای قدیمی دایناسورها را در تپه‌ها دنبال کردند.',
        'در دره‌ای پنهان، تری‌سراتوپس بزرگی منتظر بود. تریو به طرف مادرش دوید و سرش را به پای او مالید.',
        'لیلی با چشمانی پر از اشک لبخند زد: «خداحافظ تریو. هرگز فراموشت نمی‌کنم.»'
      ],
      vocab: [
        { w: 'dinosaur', fa: 'دایناسور', emoji: '🦕' },
        { w: 'hatch', fa: 'از تخم بیرون آمدن', emoji: '🐣' },
        { w: 'ranger', fa: 'محیط‌بان', emoji: '🧑‍🌾' },
        { w: 'valley', fa: 'دره', emoji: '🏞️' },
        { w: 'enormous', fa: 'غول‌پیکر', emoji: '🐘' }
      ],
      questions: [
        { type: 'mcq', q: 'Where does Lily find the egg?', options: ['In a cave behind a waterfall', 'In her bedroom', 'At the nature center'], answer: 0 },
        { type: 'mcq', q: 'Who is Dr. Chen?', options: ['A ranger at the nature center', 'Lily’s teacher', 'Lily’s mother'], answer: 0 },
        { type: 'order', q: 'اتفاق‌های داستان را به ترتیب بچین.', items: ['Lily finds a warm egg in the cave', 'They take the egg to Dr. Chen', 'The egg hatches and Lily names the baby Trio', 'Trio goes back to his mother in a hidden valley'] },
        { type: 'multi', q: 'What does Lily feel in the story?', options: ['Excited when she finds the egg', 'Surprised when it hatches', 'Sad but happy to say goodbye', 'Angry at her grandfather'], answers: [0, 1, 2] },
        { type: 'open', q: 'What do you think Trio will do when he grows up?', sample: 'He will grow big and strong and live with his mother in the valley.', hintFa: 'به نظرت تریو وقتی بزرگ شود چه می‌کند؟' },
        { type: 'open', q: 'Why is it important to take Trio back to his mother?', sample: 'Because baby animals need their mothers to stay safe and learn how to live.', hintFa: 'چرا مهم است که تریو را به مادرش برگردانند؟' }
      ]
    },
    {
      id: 'm7', level: 2, title: 'The Little Detective and the Missing Lunchbox', titleFa: 'کارآگاه کوچک و جعبه ناهار گم‌شده', emoji: '🕵️', theme: 'کارآگاه کوچک', series: null, minutes: 4,
      sentences: [
        'Nika wanted to be a detective. She had a notebook, a magnifying glass and a very serious face.',
        'On Tuesday, her red lunchbox was missing from her desk.',
        '“This is a case!” said Nika. “Omid, you will be my assistant.”',
        'Omid grabbed his pencil. “Where do we start, Detective Nika?”',
        'First, they looked around the classroom. Near the reading corner, Nika found a trail of tiny seeds.',
        '“Aha!” said Nika. “Someone was eating a sesame bread roll. The suspect went this way.”',
        'The trail went out of the door and down the hall. It stopped in front of the library.',
        'In the library, they found an empty lunchbox on the floor. The lid was open and the banana was gone.',
        '“The thief did not take the sandwich,” said Omid. “So the thief was not very hungry.”',
        '“Or the thief only likes fruit,” said Nika. She looked under a table.',
        'There sat Coco, the class rabbit, with a piece of banana on her nose and a sesame seed on her ear.',
        '“Coco!” laughed Nika. “You escaped from your cage and followed the smell of my lunch!”',
        'Mrs. Ahmadi, the librarian, came in. “I am sorry, Nika. I let Coco out for a walk and she ran away.”',
        'Nika picked up her lunchbox and smiled. “Case closed. But next time, Coco, ask before you eat my banana!”',
        'Everyone laughed, and Coco wiggled her nose as if she understood.'
      ],
      fa: [
        'نیکا می‌خواست کارآگاه شود. یک دفترچه، ذره‌بین و صورت خیلی جدی داشت.',
        'سه‌شنبه، جعبه ناهار قرمزش از روی میزش گم شد.',
        'نیکا گفت: «این یک پرونده است! امید، تو دستیار من می‌شوی.»',
        'امید مدادش را برداشت: «از کجا شروع کنیم کارآگاه نیکا؟»',
        'اول اطراف کلاس را گشتند. نزدیک گوشه کتاب‌خوانی، نیکا رد دانه‌های ریز را پیدا کرد.',
        'نیکا گفت: «آها! کسی نان کنجدی می‌خورده. مظنون از این طرف رفته.»',
        'رد دانه‌ها از در بیرون می‌رفت و به راهرو می‌رسید. جلوی کتابخانه تمام می‌شد.',
        'در کتابخانه، جعبه ناهار خالی روی زمین پیدا کردند. درش باز بود و موز رفته بود.',
        'امید گفت: «دزد ساندویچ را برنداشته. پس خیلی گرسنه نبوده.»',
        'نیکا گفت: «یا دزد فقط میوه دوست دارد.» زیر میز را نگاه کرد.',
        'کوکو، خرگوش کلاس، آنجا نشسته بود؛ تکه‌ای موز روی بینی و یک دانه کنجد روی گوشش بود.',
        'نیکا خندید: «کوکو! از قفس فرار کردی و بوی ناهار من را دنبال کردی!»',
        'خانم احمدی، کتابدار، وارد شد: «متأسفم نیکا. برای قدم زدن بیرونش آوردم و فرار کرد.»',
        'نیکا جعبه ناهارش را برداشت و لبخند زد: «پرونده بسته شد. اما دفعه بعد کوکو، قبل از خوردن موزم اجازه بگیر!»',
        'همه خندیدند و کوکو بینی‌اش را تکان داد، انگار که فهمیده بود.'
      ],
      vocab: [
        { w: 'detective', fa: 'کارآگاه', emoji: '🕵️' },
        { w: 'missing', fa: 'گم‌شده', emoji: '❓' },
        { w: 'clue', fa: 'سرنخ', emoji: '🔎' },
        { w: 'trail', fa: 'ردّ', emoji: '👣' },
        { w: 'suspect', fa: 'مظنون', emoji: '🤨' }
      ],
      questions: [
        { type: 'mcq', q: 'What is Nika’s missing item?', options: ['Her red lunchbox', 'Her magnifying glass', 'Her notebook'], answer: 0 },
        { type: 'mcq', q: 'What was the first clue?', options: ['A trail of tiny seeds', 'A footprint', 'A blue pencil'], answer: 0 },
        { type: 'order', q: 'اتفاق‌های داستان را به ترتیب بچین.', items: ['Nika’s lunchbox is missing', 'They find a trail of seeds', 'They find the empty lunchbox in the library', 'They find Coco the rabbit under a table'] },
        { type: 'multi', q: 'What was still in the lunchbox?', options: ['The sandwich', 'The banana', 'The apple'], answers: [0] },
        { type: 'open', q: 'What do you think Coco will do next time she sees Nika’s lunchbox?', sample: 'I think she will follow Nika and ask for a banana.', hintFa: 'به نظرت کوکو دفعه بعد با جعبه ناهار نیکا چه می‌کند؟' },
        { type: 'open', q: 'Was Coco a bad thief? Why or why not?', sample: 'No, she was just a hungry rabbit who followed a nice smell.', hintFa: 'آیا کوکو دزد بدی بود؟ چرا؟' }
      ]
    },
    {
      id: 'm8', level: 2, title: 'The Time-Travelling Bicycle', titleFa: 'دوچرخه سفر در زمان', emoji: '🚲', theme: 'سفر در زمان', series: null, minutes: 4,
      sentences: [
        'Arman was helping his grandfather clean the old shed when he found a dusty bicycle.',
        'It had a silver bell and a small yellow star on the seat.',
        '“Grandpa, whose bike is this?” asked Arman.',
        'Grandpa smiled slowly. “It was mine when I was a boy. Ring the bell twice and see what happens.”',
        'Arman rang the bell once. Ding! Nothing happened. He rang it twice. Ding, ding!',
        'Whoosh! The shed disappeared, and Arman was standing on a quiet street with no cars.',
        'A boy with a blue cap and a missing front tooth waved at him. “Nice bike! I am Reza.”',
        '“I am Arman,” he said. “Where am I?”',
        '“This is our town, forty years ago,” said Reza. “Do you want to race?”',
        'They raced past a small bakery, a fruit shop and a school with a red gate.',
        'At the corner, Arman saw a sign: “Ice cream — one coin.” Reza bought two and gave one to Arman.',
        '“You are a good friend, Reza,” said Arman. “You remind me of my grandfather.”',
        'Reza laughed. “My name is Reza. My grandson will be called Arman!”',
        'Arman’s eyes went wide. He rang the bell twice again. Ding, ding! He was back in the shed.',
        'Grandpa was waiting with two ice creams. “Well,” he said, “did you meet me?”',
        'Arman hugged him. “You still owe me an ice cream, Grandpa!”'
      ],
      fa: [
        'آرمان داشت به پدربزرگش برای تمیز کردن انبار قدیمی کمک می‌کرد که دوچرخه‌ای خاک‌گرفته پیدا کرد.',
        'زنگی نقره‌ای و ستاره‌ای زرد کوچک روی زینش داشت.',
        'آرمان پرسید: «پدربزرگ، این دوچرخه مال کیست؟»',
        'پدربزرگ آهسته لبخند زد: «مال من بود وقتی بچه بودم. زنگ را دو بار بزن و ببین چه می‌شود.»',
        'آرمان یک بار زنگ را زد. دینگ! هیچ اتفاقی نیفتاد. دو بار زد. دینگ، دینگ!',
        'ووش! انبار ناپدید شد و آرمان در خیابانی آرام بدون ماشین ایستاده بود.',
        'پسری با کلاه آبی و دندان جلویی افتاده دست تکان داد: «چه دوچرخه‌ای! من رضام.»',
        'آرمان گفت: «من آرمانم. کجایم؟»',
        'رضا گفت: «این شهر ما، چهل سال پیش است. مسابقه می‌دهی؟»',
        'از کنار نانوایی کوچک، میوه‌فروشی و مدرسه‌ای با در قرمز مسابقه دادند.',
        'سر نبش، آرمان تابلویی دید: «بستنی — یک سکه.» رضا دو تا خرید و یکی به آرمان داد.',
        'آرمان گفت: «تو دوست خوبی هستی رضا. من را یاد پدربزرگم می‌اندازی.»',
        'رضا خندید: «اسم من رضاست. نوه‌ام قرار است آرمان نام بگیرد!»',
        'چشمان آرمان گرد شد. دوباره دو بار زنگ زد. دینگ، دینگ! دوباره در انبار بود.',
        'پدربزرگ با دو بستنی منتظر بود: «خب، من را دیدی؟»',
        'آرمان او را در آغوش گرفت: «پدربزرگ، هنوز یک بستنی به من بدهکاری!»'
      ],
      vocab: [
        { w: 'shed', fa: 'انبار', emoji: '🏚️' },
        { w: 'bell', fa: 'زنگ', emoji: '🔔' },
        { w: 'past', fa: 'گذشته', emoji: '⏪' },
        { w: 'journey', fa: 'سفر', emoji: '🧭' },
        { w: 'memory', fa: 'خاطره', emoji: '💭' }
      ],
      questions: [
        { type: 'mcq', q: 'What happens when Arman rings the bell twice?', options: ['He travels to the past', 'The bicycle gets bigger', 'It starts to rain'], answer: 0 },
        { type: 'mcq', q: 'Who does Arman meet in the past?', options: ['His grandfather when he was a boy', 'His teacher', 'A famous detective'], answer: 0 },
        { type: 'order', q: 'اتفاق‌های داستان را به ترتیب بچین.', items: ['Arman finds a dusty bicycle', 'Arman rings the bell twice', 'Arman meets Reza and they race', 'Arman comes back to the shed'] },
        { type: 'multi', q: 'What does Arman see in the past?', options: ['A small bakery', 'A fruit shop', 'A school with a red gate', 'A big airport'], answers: [0, 1, 2] },
        { type: 'open', q: 'If you had a time-travelling bicycle, where would you go?', sample: 'I would go to the time of the dinosaurs.', hintFa: 'اگر دوچرخه سفر در زمان داشتی کجا می‌رفتی؟' },
        { type: 'open', q: 'Why does Grandpa say “You still owe me an ice cream”?', sample: 'Because young Reza bought Arman an ice cream in the past, so Grandpa jokes that Arman now owes him one.', hintFa: 'چرا پدربزرگ می‌گوید آرمان هنوز یک بستنی به او بدهکار است؟' }
      ]
    }
  );
})();


/* ==== assets/js/data/stories-advanced-1.js ==== */
/* داستان‌های سطح ۳ — پیشرفته (بخش اول) */
(function () {
  'use strict';
  window.EA_DATA = window.EA_DATA || {};
  EA_DATA.stories = EA_DATA.stories || [];

  EA_DATA.stories.push(
    {
      id: 'a1', level: 3, title: 'The Robot Who Wanted to Draw', titleFa: 'رباتی که می‌خواست نقاشی بکشد', emoji: '🎨', theme: 'ربات‌های هوشمند و هنر', series: 'milo-bolt', seriesPart: 2, seriesTotal: 3, minutes: 6,
      breaks: [0, 4, 9, 14],
      sentences: [
        'The signal led Milo and Bolt across the silver dust of the Moon in a small moon rover.',
        '“Where are we going?” Milo asked. Bolt’s blue eye blinked. “To the Star Garden. It is inside a quiet crater.”',
        'When they climbed over the edge, Milo caught his breath. Small glass flowers covered the ground, and each one held a tiny light.',
        'In the middle stood a dome shaped like a giant teapot. A sign on the door said: “Star Garden — Open for Dreamers.”',
        'Inside the dome, an old robot sat in front of an empty canvas. His paint brushes were dry, and his metal hands did not move.',
        '“Welcome,” said the old robot slowly. “My name is Canvas Nine. I am an artist, or I was one a long time ago.”',
        '“Why did you stop?” asked Milo.',
        '“I wanted to paint the sunrise on Earth,” said Canvas Nine. “It has a hundred colors. But my paint froze, and my gears are too old to mix new colors.”',
        'Bolt looked at the empty canvas. “I cannot draw,” he said. “I only clean, cook and tell jokes.”',
        '“Everyone can draw,” said Milo. “You just have to imagine something first.”',
        'Milo opened his backpack. He took out a small jar of red soil from his garden, a bag of yellow moon dust and a bottle of water.',
        'He mixed the moon dust with water until it shone like gold. Then he gave Bolt a brush.',
        '“Draw the sun,” said Milo. Bolt moved his arm slowly. A wobbly yellow circle appeared on the canvas.',
        'Canvas Nine leaned forward. His old eye flickered. “A sun that is not perfect,” he whispered. “How beautiful.”',
        'Bolt painted a crooked rocket, and Milo painted a blue Earth with a smiling face.',
        'Canvas Nine began to mix the red soil with the golden paint. “I feel something inside my gears,” he said. “It is warm.”',
        '“That is imagination,” said Milo. “It means you are an artist again.”',
        'For the first time in years, the Star Garden filled with color. The glass flowers glowed brighter, and far away a little seed under the soil began to wake up.',
        'But none of them knew yet that this seed was the most important treasure in the garden.'
      ],
      fa: [
        'سیگنال، مایلو و بولت را در یک کاوشگر کوچک ماه روی گرد و غبار نقره‌ای ماه به حرکت درآورد.',
        'مایلو پرسید: «کجا می‌رویم؟» چشم آبی بولت پلک زد: «به باغ ستاره‌ها. داخل یک دهانه آرام است.»',
        'وقتی از لبه بالا رفتند، نفس مایلو حبس شد. گل‌های شیشه‌ای کوچک روی زمین را پوشانده بودند و هر کدام نور کوچکی داشتند.',
        'در وسط، گنبدی مثل قوری غول‌پیکر ایستاده بود. تابلوی در نوشته بود: «باغ ستاره‌ها — باز برای رؤیاپردازان.»',
        'داخل گنبد، ربات پیری جلوی بوم خالی نشسته بود. قلم‌موهایش خشک بودند و دست‌های فلزی‌اش تکان نمی‌خوردند.',
        'ربات پیر آهسته گفت: «خوش آمدید. اسم من کانواس ناین است. من یک هنرمندم، یا خیلی وقت پیش بودم.»',
        'مایلو پرسید: «چرا دست کشیدی؟»',
        'کانواس ناین گفت: «می‌خواستم طلوع خورشید روی زمین را بکشم. صد رنگ دارد. اما رنگ‌هایم یخ زدند و چرخ‌دنده‌هایم برای ترکیب رنگ تازه خیلی قدیمی‌اند.»',
        'بولت به بوم خالی نگاه کرد: «من نمی‌توانم نقاشی بکشم. من فقط تمیز می‌کنم، آشپزی می‌کنم و جوک می‌گویم.»',
        'مایلو گفت: «هر کسی می‌تواند نقاشی بکشد. فقط باید اول چیزی را تصور کنی.»',
        'مایلو کوله‌اش را باز کرد. شیشه کوچکی خاک قرمز از باغش، کیسه‌ای گرد زرد ماه و بطری آبی بیرون آورد.',
        'گرد ماه را با آب مخلوط کرد تا مثل طلا بدرخشید. بعد قلم‌مویی به بولت داد.',
        'مایلو گفت: «خورشید را بکش.» بولت آرام دستش را حرکت داد. دایره زرد لرزانی روی بوم ظاهر شد.',
        'کانواس ناین جلو خم شد. چشم پیرش سوسو زد. زمزمه کرد: «خورشیدی که کامل نیست. چقدر زیبا.»',
        'بولت موشکی کج کشید و مایلو زمین آبی با صورت خندان کشید.',
        'کانواس ناین شروع کرد خاک قرمز را با رنگ طلایی ترکیب کند. گفت: «چیزی داخل چرخ‌دنده‌هایم حس می‌کنم. گرم است.»',
        'مایلو گفت: «این تخیل است. یعنی تو دوباره هنرمندی.»',
        'برای اولین بار در سال‌ها، باغ ستاره‌ها پر از رنگ شد. گل‌های شیشه‌ای روشن‌تر درخشیدند و دورتر، دانه کوچکی زیر خاک شروع به بیدار شدن کرد.',
        'اما هیچ‌کدام هنوز نمی‌دانستند که این دانه مهم‌ترین گنج باغ است.'
      ],
      vocab: [
        { w: 'artist', fa: 'هنرمند', emoji: '👩‍🎨' },
        { w: 'canvas', fa: 'بوم نقاشی', emoji: '🖼️' },
        { w: 'frozen', fa: 'یخ‌زده', emoji: '🧊' },
        { w: 'imagine', fa: 'تصور کردن', emoji: '💭' },
        { w: 'crater', fa: 'دهانه آتشفشانی', emoji: '🌑' }
      ],
      questions: [
        { type: 'mcq', q: 'Why did Canvas Nine stop painting?', options: ['His paint froze and his gears were too old', 'He did not like colors', 'He lost his brushes in space'], answer: 0 },
        { type: 'mcq', q: 'What does Milo use to make golden paint?', options: ['Yellow moon dust and water', 'Orange juice and soil', 'Blue glass flowers'], answer: 0 },
        { type: 'order', q: 'اتفاق‌های داستان را به ترتیب بچین.', items: ['Milo and Bolt follow the signal to the Star Garden', 'They meet Canvas Nine in the dome', 'Milo mixes moon dust and water', 'Bolt paints a wobbly sun'] },
        { type: 'multi', q: 'What does Bolt paint on the canvas?', options: ['A wobbly yellow sun', 'A crooked rocket', 'A smiling Earth', 'A blue whale'], answers: [0, 1] },
        { type: 'open', q: 'What do you think will happen to the seed under the soil?', sample: 'I think it will grow into a special star tree, and Milo and Bolt will need to help it.', hintFa: 'به نظرت دانه زیر خاک چه می‌شود؟' },
        { type: 'open', q: 'What does the story teach us about being “perfect”?', sample: 'Things do not have to be perfect to be beautiful; imagination matters more.', hintFa: 'داستان درباره «بی‌عیب بودن» چه چیزی یاد می‌دهد؟' }
      ]
    },
    {
      id: 'a2', level: 3, title: 'The Secret of the Singing Cave', titleFa: 'راز غار آوازخوان', emoji: '🪨', theme: 'کشف رازهای طبیعت', series: null, minutes: 6,
      breaks: [0, 5, 10, 15],
      sentences: [
        'Leila lived at the edge of the mountains with her family and her dog, Pashmak, whose name means “cotton candy.”',
        'Pashmak had fluffy white fur and a nose that could find anything, especially snacks.',
        'Every summer, Leila heard a strange song coming from the hills. It sounded like a hundred tiny bells.',
        'One morning, she packed a bottle of water, a flashlight and two sandwiches. “Today we find that song,” she told Pashmak.',
        'The song grew louder as they climbed. It led them to a dark opening in the rocks, half hidden by wild roses.',
        'Inside the cave, the air was cool. Leila turned on her flashlight, and thousands of tiny crystals sparkled on the walls.',
        '“Hello?” Leila called. Her voice bounced back from the walls: “Hello… hello… hello…”',
        'Pashmak barked, and the cave barked back. Leila laughed, and the cave laughed too.',
        'Beside a small waterfall, an old shepherd was resting with his sheep. “You found the Singing Cave,” he said with a smile.',
        '“Why does it sing?” asked Leila.',
        '“When the wind comes through the crystals and the water falls, the cave hums,” said the shepherd. “My grandfather called it the voice of the mountain.”',
        'Leila closed her eyes and listened. Now she could hear it clearly: a soft hum, low and high at the same time, like a lullaby.',
        'Suddenly, Pashmak ran toward a narrow tunnel, barking loudly.',
        '“Pashmak, come back!” Leila shouted. She followed him with the shepherd close behind.',
        'At the end of the tunnel, they found a small lamb. It had fallen into a gap between two rocks and could not climb out.',
        'The shepherd lifted the lamb gently. “Thank you, little dog. You have a very good nose and a very brave heart.”',
        'As they walked out of the cave, the wind changed and the crystals sang a new, brighter tune.',
        'Leila decided that from that day on, she would visit the cave every summer and listen to the mountain’s song.'
      ],
      fa: [
        'لیلا با خانواده‌اش و سگش پشمک، که اسمش یعنی «آب‌نبات پنبه‌ای»، در لبه کوه‌ها زندگی می‌کرد.',
        'پشمک موهای سفید پشمالو و بینی‌ای داشت که هر چیزی را پیدا می‌کرد، مخصوصاً خوراکی‌ها.',
        'هر تابستان، لیلا آهنگ عجیبی از تپه‌ها می‌شنید. صدایش مثل صدای صدها زنگ کوچک بود.',
        'یک صبح، بطری آب، چراغ‌قوه و دو ساندویچ برداشت. به پشمک گفت: «امروز آن آهنگ را پیدا می‌کنیم.»',
        'هر چه بالاتر می‌رفتند آهنگ بلندتر می‌شد. آن‌ها را به دهانه تاریکی در سنگ‌ها رساند که پشت گل‌های وحشی نیمه‌پنهان بود.',
        'داخل غار، هوا خنک بود. لیلا چراغ‌قوه را روشن کرد و هزاران کریستال ریز روی دیوارها برق زدند.',
        'لیلا صدا زد: «سلام؟» صدایش از دیوارها برگشت: «سلام… سلام… سلام…»',
        'پشمک پارس کرد و غار هم پارس کرد. لیلا خندید و غار هم خندید.',
        'کنار آبشار کوچکی، چوپان پیری با گوسفندانش استراحت می‌کرد. با لبخند گفت: «غار آوازخوان را پیدا کردید.»',
        'لیلا پرسید: «چرا آواز می‌خواند؟»',
        'چوپان گفت: «وقتی باد از میان کریستال‌ها می‌گذرد و آب می‌ریزد، غار زمزمه می‌کند. پدربزرگم آن را صدای کوه می‌نامید.»',
        'لیلا چشمانش را بست و گوش داد. حالا واضح می‌شنید: زمزمه‌ای نرم، هم پایین و هم بالا، مثل لالایی.',
        'ناگهان پشمک به طرف تونل باریکی دوید و بلند پارس کرد.',
        'لیلا فریاد زد: «پشمک برگرد!» با چوپان دنبالش رفت.',
        'انتهای تونل، بره کوچکی پیدا کردند. بین دو سنگ افتاده بود و نمی‌توانست بیرون بیاید.',
        'چوپان بره را آرام بلند کرد: «ممنون سگ کوچولو. بینی خیلی خوب و قلب خیلی شجاعی داری.»',
        'وقتی از غار بیرون می‌آمدند، باد عوض شد و کریستال‌ها آهنگ تازه و روشن‌تری خواندند.',
        'لیلا تصمیم گرفت از آن روز به بعد، هر تابستان به غار برود و به آواز کوه گوش دهد.'
      ],
      vocab: [
        { w: 'echo', fa: 'پژواک', emoji: '🔊' },
        { w: 'crystal', fa: 'کریستال / بلور', emoji: '💎' },
        { w: 'hum', fa: 'زمزمه کردن', emoji: '🎵' },
        { w: 'tunnel', fa: 'تونل', emoji: '🕳️' },
        { w: 'shepherd', fa: 'چوپان', emoji: '🧑‍🌾' }
      ],
      questions: [
        { type: 'mcq', q: 'What does the cave sound like from far away?', options: ['A hundred tiny bells', 'A loud drum', 'A big truck'], answer: 0 },
        { type: 'mcq', q: 'Why does the cave hum?', options: ['Wind passes through crystals and water falls', 'Someone sings inside', 'The sheep make music'], answer: 0 },
        { type: 'order', q: 'اتفاق‌های داستان را به ترتیب بچین.', items: ['Leila and Pashmak climb the hill', 'They enter the Singing Cave and hear echoes', 'Pashmak runs into a narrow tunnel', 'They find and rescue a small lamb'] },
        { type: 'multi', q: 'What does Leila take with her?', options: ['A bottle of water', 'A flashlight', 'Two sandwiches', 'A guitar'], answers: [0, 1, 2] },
        { type: 'open', q: 'What new sound do you think the cave will make next summer?', sample: 'I think it will make a soft song with the rain and the wind.', hintFa: 'به نظرت غار تابستان بعد چه صدای تازه‌ای می‌سازد؟' },
        { type: 'open', q: 'Why does the shepherd call the cave “the voice of the mountain”?', sample: 'Because the mountain seems to speak through the wind and the crystals in the cave.', hintFa: 'چرا چوپان غار را «صدای کوه» می‌نامد؟' }
      ]
    },
    {
      id: 'a3', level: 3, title: 'The Dragon’s Library', titleFa: 'کتابخانه اژدها', emoji: '🐉', theme: 'جادو و سرزمین‌های خیالی', series: null, minutes: 6,
      breaks: [0, 5, 10, 15],
      sentences: [
        'Tessa could read a map before she could ride a bicycle. She loved books more than anything in the world.',
        'One afternoon, she followed a rabbit down a hole in the hill behind her house. She expected to find a rabbit’s home.',
        'Instead, she found a golden door with a sign: “The Dragon’s Library. Quiet, please. Books are sleeping.”',
        'Tessa opened the door and stepped into a huge room. Shelves rose higher than trees, and books floated slowly through the air.',
        'At the center of the library lay a red dragon with glasses on his nose. He was reading a very small book.',
        '“Excuse me,” said Tessa. “Are you the librarian?”',
        'The dragon looked up. “I am Barnaby. I am the guardian of these books. And I am very sad.”',
        '“Why are you sad?” asked Tessa.',
        '“Long ago, children came here to read,” said Barnaby. “Now they are too busy. No one has borrowed a book for a hundred years.”',
        'Tessa touched a floating blue book. It opened and showed her a picture of a ship sailing on a cloud.',
        '“This book is lonely,” she said.',
        'Barnaby nodded. “Books need readers. When a book is read, its magic wakes up.”',
        'Tessa sat on a soft cushion and began to read aloud. As she read, the letters lifted off the page and turned into tiny golden birds.',
        'The shelves glowed. Books flew to her side, eager to be chosen. Even Barnaby’s glasses began to sparkle.',
        '“The library is waking up!” he cried with joy. “Please, take one book home. But promise to bring it back.”',
        '“I promise,” said Tessa. She chose the blue book about the ship on the cloud.',
        'Barnaby drew a small mark on her hand with his claw. “This mark will help you find the golden door again.”',
        'When Tessa climbed out of the hole, the sun was setting. She looked at the book in her arms and smiled.',
        'That night, she read the first page aloud. On the hill, the golden door glowed, and Barnaby listened with his eyes closed.'
      ],
      fa: [
        'تسا قبل از اینکه دوچرخه‌سواری یاد بگیرد می‌توانست نقشه بخواند. کتاب را بیشتر از هر چیزی در دنیا دوست داشت.',
        'یک بعدازظهر، دنبال خرگوشی از سوراخی در تپه پشت خانه‌شان رفت. انتظار داشت خانه خرگوش را پیدا کند.',
        'به جای آن، دری طلایی با تابلویی دید: «کتابخانه اژدها. لطفاً ساکت. کتاب‌ها خواب‌اند.»',
        'تسا در را باز کرد و وارد اتاق عظیمی شد. قفسه‌ها از درخت‌ها بلندتر بودند و کتاب‌ها آهسته در هوا شنا می‌کردند.',
        'وسط کتابخانه، اژدهای قرمزی با عینک روی بینی‌اش خوابیده بود و کتاب خیلی کوچکی می‌خواند.',
        'تسا پرسید: «ببخشید. شما کتابدار هستید؟»',
        'اژدها سر بلند کرد: «من بارنابی‌ام. نگهبان این کتاب‌ها هستم. و خیلی ناراحتم.»',
        'تسا پرسید: «چرا ناراحتی؟»',
        'بارنابی گفت: «خیلی وقت پیش، بچه‌ها به اینجا می‌آمدند تا کتاب بخوانند. حالا خیلی سرشان شلوغ است. صد سال است کسی کتابی امانت نگرفته.»',
        'تسا کتاب آبی شناوری را لمس کرد. باز شد و تصویر کشتی‌ای را نشان داد که روی ابر حرکت می‌کرد.',
        'گفت: «این کتاب تنهاست.»',
        'بارنابی سرش را تکان داد: «کتاب‌ها به خواننده نیاز دارند. وقتی کتابی خوانده می‌شود، جادویش بیدار می‌شود.»',
        'تسا روی بالشی نرم نشست و با صدای بلند شروع به خواندن کرد. همان‌طور که می‌خواند، حروف از صفحه بلند می‌شدند و پرنده‌های طلایی کوچکی می‌شدند.',
        'قفسه‌ها درخشیدند. کتاب‌ها به طرفش پرواز کردند تا انتخابشان کند. حتی عینک بارنابی هم برق زد.',
        'بارنابی از شادی فریاد زد: «کتابخانه بیدار می‌شود! لطفاً یک کتاب با خودت به خانه ببر. اما قول بده برگردانی‌اش.»',
        'تسا گفت: «قول می‌دهم.» کتاب آبی درباره کشتی روی ابر را انتخاب کرد.',
        'بارنابی با چنگالش علامت کوچکی روی دستش کشید: «این علامت کمک می‌کند دوباره در طلایی را پیدا کنی.»',
        'وقتی تسا از سوراخ بیرون آمد، خورشید در حال غروب بود. به کتابی که در آغوش داشت نگاه کرد و لبخند زد.',
        'آن شب، صفحه اول را با صدای بلند خواند. روی تپه، در طلایی می‌درخشید و بارنابی با چشمان بسته گوش می‌داد.'
      ],
      vocab: [
        { w: 'guardian', fa: 'نگهبان', emoji: '🛡️' },
        { w: 'shelf', fa: 'قفسه', emoji: '🗄️' },
        { w: 'borrow', fa: 'امانت گرفتن', emoji: '📖' },
        { w: 'sparkle', fa: 'برق زدن', emoji: '✨' },
        { w: 'promise', fa: 'قول دادن', emoji: '🤞' }
      ],
      questions: [
        { type: 'mcq', q: 'Who is Barnaby?', options: ['The guardian of the Dragon’s Library', 'A rabbit who lives in the hill', 'A boy from Tessa’s school'], answer: 0 },
        { type: 'mcq', q: 'Why is Barnaby sad?', options: ['No one has borrowed a book for a hundred years', 'His glasses are broken', 'The library is too small'], answer: 0 },
        { type: 'order', q: 'اتفاق‌های داستان را به ترتیب بچین.', items: ['Tessa follows a rabbit down a hole', 'She finds the golden door', 'She reads aloud and the books wake up', 'She borrows the blue book and promises to return it'] },
        { type: 'multi', q: 'What happens when Tessa reads aloud?', options: ['Letters turn into golden birds', 'The shelves glow', 'Books fly to her side', 'The rabbit starts to read'], answers: [0, 1, 2] },
        { type: 'open', q: 'What do you think Tessa will find inside the blue book?', sample: 'I think she will find a magical ship that sails on clouds to a faraway land.', hintFa: 'به نظرت تسا داخل کتاب آبی چه پیدا می‌کند؟' },
        { type: 'open', q: 'Why do books “need readers” in this story?', sample: 'Because readers bring the stories to life and wake up their magic.', hintFa: 'چرا در این داستان کتاب‌ها به خواننده نیاز دارند؟' }
      ]
    },
    {
      id: 'a4', level: 3, title: 'The Great Animal Rescue', titleFa: 'نجات بزرگ حیوانات', emoji: '🐘', theme: 'نجات حیوانات و همکاری', series: null, minutes: 6,
      breaks: [0, 5, 10, 15],
      sentences: [
        'It rained for three days and three nights in the green valley where Sami and Sana lived.',
        'On the fourth morning, the river had grown wide and brown. Water was running into the farm near their house.',
        '“The animals!” shouted Sana. “The goats and rabbits are in the barn, and the water is rising!”',
        'Their parents were away in town, so the twins had to act fast. They called their neighbor, Mr. Kaveh, and then they ran to the barn.',
        'The water was already around their boots. The goats were bleating loudly, and the rabbits were shaking in their cages.',
        '“We cannot carry them all,” said Sami. “We need a boat.”',
        'Sana remembered the old wooden boat behind the tool shed. It was small, but it could float.',
        'Together, they pulled the boat through the muddy water to the barn door.',
        'First, they lifted the three rabbits into a basket and put the basket in the boat.',
        'Then Sana held the boat still while Sami led the two goats down a wooden plank.',
        'The smallest goat, Pepper, was too scared to move. “Come on, Pepper,” said Sana softly. “I have your favorite apple.”',
        'Pepper took one step, then another, and finally jumped into the boat.',
        'Mr. Kaveh arrived with a rope and a big flashlight. “Good thinking, children! We will move them to the hill behind my house.”',
        'The boat was heavy and the river was strong, but Mr. Kaveh pulled the rope while the twins rowed with all their strength.',
        'At last, they reached the dry hill. The goats ran to the grass, and the rabbits hopped out of the basket.',
        '“Where is Pepper?” Sana asked suddenly. Everyone looked around. The little goat was gone.',
        'Sami heard a soft “Baa” from behind a bush. Pepper had followed a butterfly and was now stuck between two rocks.',
        'Sami climbed up and carried Pepper down. “You are a very curious goat,” he laughed.',
        'When their parents came home, they found the twins wet, tired and very proud. The whole town heard about the great animal rescue.',
        'That night, Sana wrote in her notebook: “Teamwork can save a whole farm.”'
      ],
      fa: [
        'در دره سبزی که سامی و سنا در آن زندگی می‌کردند سه روز و سه شب باران بارید.',
        'صبح روز چهارم، رودخانه پهن و قهوه‌ای شده بود. آب به مزرعه نزدیک خانه‌شان می‌آمد.',
        'سنا فریاد زد: «حیوان‌ها! بزها و خرگوش‌ها در انبارند و آب دارد بالا می‌آید!»',
        'پدر و مادرشان در شهر بودند، پس دوقلوها باید سریع عمل می‌کردند. به همسایه‌شان آقای کاوه زنگ زدند و بعد به طرف انبار دویدند.',
        'آب تا بالای چکمه‌هایشان رسیده بود. بزها بلند بع‌بع می‌کردند و خرگوش‌ها در قفس می‌لرزیدند.',
        'سامی گفت: «نمی‌توانیم همه را حمل کنیم. به قایق نیاز داریم.»',
        'سنا قایق چوبی قدیمی پشت انبار ابزار را به یاد آورد. کوچک بود، اما می‌توانست روی آب بماند.',
        'با هم قایق را در آب گل‌آلود تا در انبار کشیدند.',
        'اول سه خرگوش را در سبدی گذاشتند و سبد را در قایق قرار دادند.',
        'بعد سنا قایق را نگه داشت و سامی دو بز را از تخته چوبی به داخل قایق هدایت کرد.',
        'بز کوچک، پپر، خیلی ترسیده بود و تکان نمی‌خورد. سنا آرام گفت: «بیا پپر. سیب مورد علاقه‌ات را دارم.»',
        'پپر یک قدم برداشت، بعد قدمی دیگر و بالاخره به قایق پرید.',
        'آقای کاوه با طناب و چراغ‌قوه بزرگی رسید: «فکر خوبی بود بچه‌ها! آن‌ها را به تپه پشت خانه من می‌بریم.»',
        'قایق سنگین بود و رودخانه قوی، اما آقای کاوه طناب را می‌کشید و دوقلوها با تمام قدرت پارو می‌زدند.',
        'بالاخره به تپه خشک رسیدند. بزها به طرف علف‌ها دویدند و خرگوش‌ها از سبد بیرون پریدند.',
        'سنا ناگهان پرسید: «پپر کجاست؟» همه اطراف را نگاه کردند. بز کوچک رفته بود.',
        'سامی صدای آرام «بععع» از پشت بوته‌ای شنید. پپر دنبال پروانه‌ای رفته بود و حالا بین دو سنگ گیر کرده بود.',
        'سامی بالا رفت و پپر را پایین آورد. با خنده گفت: «تو بز خیلی کنجکاوی هستی.»',
        'وقتی پدر و مادرشان برگشتند، دوقلوها را خیس، خسته و خیلی سربلند دیدند. تمام شهر خبر نجات بزرگ حیوانات را شنید.',
        'آن شب سنا در دفترش نوشت: «کار گروهی می‌تواند یک مزرعه کامل را نجات دهد.»'
      ],
      vocab: [
        { w: 'rescue', fa: 'نجات دادن', emoji: '🛟' },
        { w: 'flood', fa: 'سیل', emoji: '🌊' },
        { w: 'barn', fa: 'انبار حیوانات', emoji: '🏚️' },
        { w: 'plank', fa: 'تخته چوبی', emoji: '🪵' },
        { w: 'teamwork', fa: 'کار گروهی', emoji: '🤝' }
      ],
      questions: [
        { type: 'mcq', q: 'Why do Sami and Sana run to the barn?', options: ['The farm is flooding and the animals need help', 'They want to play with the rabbits', 'Their parents ask them to clean it'], answer: 0 },
        { type: 'mcq', q: 'How do they move the animals across the water?', options: ['In an old wooden boat', 'On a horse', 'In a truck'], answer: 0 },
        { type: 'order', q: 'اتفاق‌های داستان را به ترتیب بچین.', items: ['Heavy rain makes the river grow', 'The twins call Mr. Kaveh and run to the barn', 'They put the animals in the old boat', 'They reach the dry hill and find Pepper behind a bush'] },
        { type: 'multi', q: 'Who helps in the rescue?', options: ['Sami', 'Sana', 'Mr. Kaveh', 'A police officer'], answers: [0, 1, 2] },
        { type: 'open', q: 'What do you think the town will do to help next time it floods?', sample: 'They will make a plan and keep boats and food ready for the animals.', hintFa: 'به نظرت شهر دفعه بعد برای سیل چه کاری می‌کند؟' },
        { type: 'open', q: 'Why is it important to work as a team in a dangerous situation?', sample: 'Because one person cannot do everything alone, and teamwork is faster and safer.', hintFa: 'چرا در موقعیت خطرناک کار گروهی مهم است؟' }
      ]
    }
  );
})();


/* ==== assets/js/data/stories-advanced-2.js ==== */
/* داستان‌های سطح ۳ — پیشرفته (بخش دوم) */
(function () {
  'use strict';
  window.EA_DATA = window.EA_DATA || {};
  EA_DATA.stories = EA_DATA.stories || [];

  EA_DATA.stories.push(
    {
      id: 'a5', level: 3, title: 'The Chocolate Planet', titleFa: 'سیاره شکلاتی', emoji: '🍫', theme: 'سفر به فضا و سیاره‌های ناشناخته', series: null, minutes: 6,
      breaks: [0, 5, 10, 15],
      sentences: [
        'The starship Marzipan was flying past Jupiter when its computer began to beep.',
        '“Captain Rosa,” said Kian, “there is a small brown planet in front of us. It smells like… chocolate!”',
        'Captain Rosa checked the screen. “Planet Cocoa. It is not on any map. Let us take a look.”',
        'The ship landed softly on ground that was smooth and dark, like a bar of chocolate.',
        'Kian and Lina, the two youngest crew members, stepped out and could not believe their eyes.',
        'Rivers of melted chocolate flowed slowly between hills of caramel ice cream. Trees made of candy canes grew beside the road.',
        '“Do not eat the planet,” said Captain Rosa with a smile. “We are here to explore, not to snack.”',
        'Soon, a group of small round creatures rolled out from behind a candy-cane tree. They looked like chocolate balls with big friendly eyes.',
        '“Welcome,” said their leader. “We are the Cocoa-pods. But we have a big problem.”',
        'The leader pointed to the Chocolate River. It had stopped flowing. A giant sugar crystal was stuck in the middle, blocking the water.',
        '“Our candy-cane trees are thirsty,” said the leader. “Without the river, they will stop growing.”',
        'Lina looked at the crystal. “Sugar dissolves in warm water,” she said. “I learned that in science class!”',
        'Kian ran back to the ship and brought the solar kettle. In a few minutes, it was full of warm water.',
        'Captain Rosa and Kian carried the kettle to the river and poured the warm water over the giant crystal.',
        'At first, nothing happened. Then the crystal began to shrink. Drop by drop, it melted away, and the Chocolate River flowed again!',
        'The Cocoa-pods jumped and cheered. The candy-cane trees lifted their branches, and new red-and-white leaves opened.',
        '“You saved our home,” said the leader. “Please take this gift.” The little creature gave Lina a shiny cocoa seed.',
        '“Plant it in warm soil,” he said, “and one day you will have a little piece of Planet Cocoa at home.”',
        'On the way back to the ship, Kian looked at the chocolate hills one last time. “This was the most delicious adventure ever,” he said.',
        '“And the sweetest,” said Lina, holding the seed carefully in her hands.'
      ],
      fa: [
        'سفینه ماریزیپان از کنار مشتری می‌گذشت که کامپیوترش شروع به بیپ کرد.',
        'کیان گفت: «کاپیتان روزا، یک سیاره قهوه‌ای کوچک جلوی ماست. بویش مثل… شکلات است!»',
        'کاپیتان روزا صفحه را بررسی کرد: «سیاره کاکائو. روی هیچ نقشه‌ای نیست. بیایید نگاهی بیندازیم.»',
        'سفینه آرام روی زمینی صاف و تیره، مثل یک تخته شکلات، فرود آمد.',
        'کیان و لینا، دو خدمه جوان‌تر، بیرون آمدند و چشمانشان را باور نمی‌کرد.',
        'رودخانه‌هایی از شکلات آب‌شده آهسته بین تپه‌های بستنی کاراملی جاری بود. درختانی از نی‌شکر کنار جاده رشد کرده بودند.',
        'کاپیتان روزا با لبخند گفت: «سیاره را نخورید. ما برای کاوش اینجاییم، نه برای خوراکی خوردن.»',
        'خیلی زود، گروهی از موجودات کوچک گرد از پشت یک درخت نی‌شکر بیرون غلتیدند. مثل توپ‌های شکلاتی با چشمان بزرگ مهربان بودند.',
        'رهبرشان گفت: «خوش آمدید. ما کاکائو-پادها هستیم. اما یک مشکل بزرگ داریم.»',
        'رهبر به رودخانه شکلات اشاره کرد. جریان نداشت. کریستال شکر غول‌پیکری وسط آن گیر کرده بود و جلوی آب را گرفته بود.',
        'رهبر گفت: «درختان نی‌شکری ما تشنه‌اند. بدون رودخانه، رشدشان متوقف می‌شود.»',
        'لینا به کریستال نگاه کرد: «شکر در آب گرم حل می‌شود. این را در کلاس علوم یاد گرفتم!»',
        'کیان به سفینه دوید و کتری خورشیدی را آورد. چند دقیقه بعد پر از آب گرم بود.',
        'کاپیتان روزا و کیان کتری را تا رودخانه بردند و آب گرم را روی کریستال غول‌پیکر ریختند.',
        'اول هیچ اتفاقی نیفتاد. بعد کریستال شروع به کوچک شدن کرد. قطره‌قطره آب شد و رودخانه شکلات دوباره جاری شد!',
        'کاکائو-پادها پریدند و تشویق کردند. درختان نی‌شکری شاخه‌هایشان را بلند کردند و برگ‌های جدید قرمز و سفید باز شد.',
        'رهبر گفت: «خانه ما را نجات دادید. لطفاً این هدیه را بگیرید.» موجود کوچک دانه کاکائوی براقی به لینا داد.',
        'گفت: «آن را در خاک گرم بکارید. یک روز تکه کوچکی از سیاره کاکائو در خانه خواهید داشت.»',
        'در راه بازگشت به سفینه، کیان برای آخرین بار به تپه‌های شکلاتی نگاه کرد: «این خوشمزه‌ترین ماجراجویی تمام عمرم بود.»',
        'لینا در حالی که دانه را با احتیاط در دست داشت گفت: «و شیرین‌ترین.»'
      ],
      vocab: [
        { w: 'planet', fa: 'سیاره', emoji: '🪐' },
        { w: 'chocolate', fa: 'شکلات', emoji: '🍫' },
        { w: 'crystal', fa: 'کریستال / بلور', emoji: '💎' },
        { w: 'dissolve', fa: 'حل شدن', emoji: '💧' },
        { w: 'delicious', fa: 'خوشمزه', emoji: '😋' }
      ],
      questions: [
        { type: 'mcq', q: 'What is blocking the Chocolate River?', options: ['A giant sugar crystal', 'A candy-cane tree', 'The starship Marzipan'], answer: 0 },
        { type: 'mcq', q: 'How do they solve the problem?', options: ['They pour warm water on the crystal', 'They break it with a hammer', 'They eat the crystal'], answer: 0 },
        { type: 'order', q: 'اتفاق‌های داستان را به ترتیب بچین.', items: ['The starship lands on Planet Cocoa', 'The Cocoa-pods explain their problem', 'Kian brings the solar kettle with warm water', 'The crystal melts and the river flows again'] },
        { type: 'multi', q: 'What can you see on Planet Cocoa?', options: ['Rivers of melted chocolate', 'Hills of caramel ice cream', 'Trees made of candy canes', 'Snowmen made of ice'], answers: [0, 1, 2] },
        { type: 'open', q: 'What do you think will happen when Lina plants the cocoa seed on Earth?', sample: 'I think a candy-cane tree or a small chocolate plant will grow, and they will have to keep it warm.', hintFa: 'به نظرت وقتی لینا دانه کاکائو را روی زمین می‌کارد چه می‌شود؟' },
        { type: 'open', q: 'Why does Captain Rosa say “We are here to explore, not to snack”?', sample: 'Because the planet is a new world to learn about, and they should respect it instead of eating it.', hintFa: 'چرا کاپیتان روزا می‌گوید «برای کاوش اینجاییم، نه برای خوراکی خوردن»؟' }
      ]
    },
    {
      id: 'a6', level: 3, title: 'The Secret Map Club: The Midnight Tower', titleFa: 'باشگاه نقشه مخفی: برج نیمه‌شب', emoji: '🗼', theme: 'گنج مخفی و نقشه اسرارآمیز', series: 'secret-map', seriesPart: 3, seriesTotal: 3, minutes: 6,
      breaks: [0, 5, 10, 15],
      sentences: [
        'The sea pulled back from the three stones. Where there had been water, a narrow path of wet sand now shone in the evening light.',
        '“Now!” said Captain Nour. “The door is open. Go, and be quick!”',
        'Mina put the brass key into the lock. It turned with a soft click, and the Stone Door swung open.',
        'Behind the door, stone steps led down into the hill. Ravi held the flashlight high, and Cleo the parrot sat on his shoulder.',
        'At the bottom of the stairs was a round room. In its center stood a big clock with twelve golden stars around its face.',
        'On a small table lay the other half of the map. Beside it was a note in neat handwriting.',
        'Ravi read it aloud: “When twelve stars shine and both hands meet, climb the Midnight Tower and place the map beneath the moon.”',
        '“The Midnight Tower is in our town!” said Mina. “It is the old clock tower next to the library.”',
        'The clock in the round room began to strike. One, two, three… four… The tide was coming back!',
        'They ran up the stone steps and jumped onto the wet path just as the sea covered it again.',
        'Captain Nour sailed them home across a sea that looked like dark blue glass. Above them, the first stars were appearing.',
        'At half past eleven, Mina and Ravi stood in front of the Midnight Tower with Cleo, Aunt Laleh and Captain Nour.',
        'The old tower was dark and quiet. Its great clock face glowed faintly in the moonlight.',
        '“We have to wait until midnight,” whispered Ravi. “When both hands meet at twelve.”',
        'At exactly twelve o’clock, the tower bell rang. Ding… dong… ding… dong!',
        'Mina placed the two halves of the map on a round glass table beneath the clock. For a moment, nothing happened.',
        'Then the moon shone through the glass, and the map began to glow. Lines of light rose into the air and drew a picture of the library.',
        '“Look!” said Aunt Laleh. “It is showing us a room under the library. I never knew it existed!”',
        'They hurried to the library and found a small door behind the globe shelf. Inside was a dusty chest with a golden star on its lid.',
        'Mina opened it slowly. There was no gold inside. The chest was full of books, seed packets and a letter from the town’s first librarian.',
        'The letter said: “Our true treasure is stories and knowledge, shared by everyone who is curious enough to look.”',
        'Cleo read the letter over their shoulders. “So the treasure was not gold,” she said. “It was a library.”',
        '“And a club,” said Ravi, holding up the brass key. “The Secret Map Club is just getting started.”'
      ],
      fa: [
        'دریا از سه سنگ عقب رفت. جایی که قبلاً آب بود، حالا مسیر باریکی از شن خیس در نور غروب می‌درخشید.',
        'ناخدا نور گفت: «حالا! در باز است. بروید و سریع باشید!»',
        'مینا کلید برنجی را در قفل گذاشت. با صدای کلیک آرامی چرخید و در سنگی باز شد.',
        'پشت در، پله‌های سنگی به داخل تپه پایین می‌رفت. راوی چراغ‌قوه را بالا گرفت و کلیو، طوطی، روی شانه‌اش نشست.',
        'پایین پله‌ها اتاقی گرد بود. وسط آن ساعت بزرگ با دوازده ستاره طلایی دور صفحه‌اش ایستاده بود.',
        'روی میز کوچکی نصف دیگر نقشه بود. کنارش یادداشتی با دست‌خط مرتب قرار داشت.',
        'راوی با صدای بلند خواند: «وقتی دوازده ستاره بدرخشند و دو عقربه به هم برسند، از برج نیمه‌شب بالا برو و نقشه را زیر ماه بگذار.»',
        'مینا گفت: «برج نیمه‌شب در شهر خودمان است! همان برج ساعت قدیمی کنار کتابخانه.»',
        'ساعت اتاق گرد شروع به زدن کرد. یک، دو، سه… چهار… جزر داشت برمی‌گشت!',
        'از پله‌های سنگی بالا دویدند و درست وقتی دریا دوباره مسیر را پوشاند، روی شن خیس پریدند.',
        'ناخدا نور آن‌ها را از دریایی مثل شیشه آبی تیره به خانه برد. بالای سرشان اولین ستاره‌ها ظاهر می‌شدند.',
        'ساعت یازده و نیم، مینا و راوی با کلیو، خاله لاله و ناخدا نور جلوی برج نیمه‌شب ایستادند.',
        'برج قدیمی تاریک و ساکت بود. صفحه ساعت بزرگش در نور ماه به‌طور محوی می‌درخشید.',
        'راوی زمزمه کرد: «باید تا نصف‌شب صبر کنیم. وقتی هر دو عقربه در دوازده به هم می‌رسند.»',
        'دقیقاً ساعت دوازده، زنگ برج به صدا درآمد. دینگ… دانگ… دینگ… دانگ!',
        'مینا دو نیمه نقشه را روی میز شیشه‌ای گرد زیر ساعت گذاشت. برای لحظه‌ای هیچ اتفاقی نیفتاد.',
        'بعد ماه از میان شیشه تابید و نقشه شروع به درخشیدن کرد. خط‌های نور در هوا بالا رفتند و تصویر کتابخانه را کشیدند.',
        'خاله لاله گفت: «نگاه کنید! اتاقی زیر کتابخانه را نشان می‌دهد. نمی‌دانستم وجود دارد!»',
        'با عجله به کتابخانه رفتند و دری کوچک پشت قفسه کره جغرافیا پیدا کردند. داخلش صندوقی خاک‌گرفته با ستاره طلایی روی درش بود.',
        'مینا آهسته بازش کرد. طلا داخل نبود. صندوق پر از کتاب، بسته‌های دانه و نامه‌ای از اولین کتابدار شهر بود.',
        'نامه می‌گفت: «گنج واقعی ما داستان‌ها و دانشی است که با هر کسی که کنجکاو باشد به اشتراک گذاشته می‌شود.»',
        'کلیو از روی شانه‌شان نامه را خواند: «پس گنج طلا نبود. یک کتابخانه بود.»',
        'راوی کلید برنجی را بالا گرفت: «و یک باشگاه. باشگاه نقشه مخفی تازه شروع شده است.»'
      ],
      vocab: [
        { w: 'tower', fa: 'برج', emoji: '🗼' },
        { w: 'midnight', fa: 'نصف‌شب', emoji: '🕛' },
        { w: 'riddle', fa: 'معما', emoji: '🧩' },
        { w: 'treasure', fa: 'گنج', emoji: '💎' },
        { w: 'companion', fa: 'همراه', emoji: '🤝' }
      ],
      questions: [
        { type: 'mcq', q: 'What is inside the round room under the hill?', options: ['A big clock with twelve golden stars', 'A boat full of gold', 'A garden of glass flowers'], answer: 0 },
        { type: 'mcq', q: 'What is the real treasure in the chest?', options: ['Books, seeds and a letter', 'Gold coins and crowns', 'A silver bicycle'], answer: 0 },
        { type: 'order', q: 'اتفاق‌های داستان را به ترتیب بچین.', items: ['The Stone Door opens and they go down the stairs', 'They find the other half of the map and a riddle', 'At midnight they put the map under the tower clock', 'They find a hidden room and a chest under the library'] },
        { type: 'multi', q: 'Who helps Mina and Ravi in this part of the story?', options: ['Cleo the parrot', 'Aunt Laleh', 'Captain Nour', 'Farmer Tom'], answers: [0, 1, 2] },
        { type: 'open', q: 'What do you think the Secret Map Club will do next?', sample: 'They will read the old books, plant the seeds and look for more mysteries in the town.', hintFa: 'به نظرت باشگاه نقشه مخفی بعد از این چه می‌کند؟' },
        { type: 'open', q: 'What does “our true treasure is stories and knowledge” mean to you?', sample: 'It means that learning and sharing stories are more valuable than gold.', hintFa: 'این جمله که «گنج واقعی ما داستان‌ها و دانش است» برای تو چه معنایی دارد؟' }
      ]
    },
    {
      id: 'a7', level: 3, title: 'The Case of the Missing Crown', titleFa: 'پرونده تاج گم‌شده', emoji: '👑', theme: 'کارآگاه کوچک و حل معما', series: null, minutes: 6,
      breaks: [0, 5, 10, 15],
      sentences: [
        'The students of Class Five were getting ready for the school play, “The Kind Queen.”',
        'Nika, the class detective, was in charge of the program. Her assistant Omid was in charge of the flashlight.',
        'An hour before the show, Tara the queen ran out of the backstage room. “The crown is gone!” she cried.',
        'The crown was made of cardboard and gold paint, but it was the most important prop in the play.',
        '“Nobody move!” said Nika. “This is a serious case. Omid, write down everything.”',
        'The crown had been on a small table near the stage curtain. Now the table was empty except for a few gold sparkles.',
        '“Gold glitter!” said Nika. “The thief walked through the glitter and left a trail.”',
        'The sparkling trail went across the stage and stopped near the music room. There, Nika saw a small green feather.',
        '“A green feather!” she said. “Tara wears a green feather in her hair. And Behzad, the stage helper, was near the table. One of them took it!”',
        'Behzad heard her and turned red. “I did not take it! I was fixing the lights!”',
        'Tara began to cry. “Why would I steal my own crown?”',
        '“Wait,” said Omid quietly. He looked up. “Detective Nika, why is the big curtain moving? The window is closed.”',
        'Nika followed his eyes. On the stage, the red curtain was lifting slowly in the breeze from a small fan.',
        'And there, caught high on the curtain rod, was something gold and shiny.',
        '“The crown!” shouted everyone at once.',
        '“The fan blew it off the table,” said Omid. “It flew up and got stuck on the curtain rod.”',
        '“Then the glitter trail came from the crown,” said Nika slowly, “and the green feather fell from the prop box next to the music room.”',
        'Mr. Rahim, the school janitor, brought a tall ladder. He climbed up and carefully took down the crown. It was not even bent.',
        'Nika took off her detective hat and looked at Tara and Behzad. “I am sorry I blamed you. I followed guesses instead of evidence.”',
        '“A good detective follows evidence, not guesses,” said Omid, writing it in his notebook.',
        'Tara put on the crown, the lights went on, and the play began. The Kind Queen got a huge round of applause.',
        'And from that day on, Nika always checked high places before she blamed a person.'
      ],
      fa: [
        'دانش‌آموزان کلاس پنجم داشتند برای نمایش مدرسه «ملکه مهربان» آماده می‌شدند.',
        'نیکا، کارآگاه کلاس، مسئول برنامه بود. دستیارش امید مسئول چراغ‌قوه.',
        'یک ساعت قبل از نمایش، تارا، ملکه نمایش، از اتاق پشت صحنه بیرون دوید: «تاج گم شد!»',
        'تاج از مقوا و رنگ طلایی ساخته شده بود، اما مهم‌ترین وسیله نمایش بود.',
        'نیکا گفت: «هیچ‌کس تکان نخورد! این یک پرونده جدی است. امید، همه چیز را بنویس.»',
        'تاج روی میز کوچکی نزدیک پرده صحنه بود. حالا میز خالی بود، جز چند برق طلایی.',
        'نیکا گفت: «اکلیل طلایی! دزد از روی اکلیل رد شده و رد پا گذاشته.»',
        'رد براق از صحنه می‌گذشت و نزدیک اتاق موسیقی تمام می‌شد. آنجا نیکا پر سبز کوچکی دید.',
        'گفت: «پر سبز! تارا پر سبز در موهایش می‌زند. و بهزاد، کمک صحنه، نزدیک میز بوده. یکی از آن‌ها تاج را برداشته!»',
        'بهزاد این را شنید و سرخ شد: «من نبردم! داشتم چراغ‌ها را درست می‌کردم!»',
        'تارا شروع به گریه کرد: «چرا باید تاج خودم را بدزدم؟»',
        'امید آرام گفت: «صبر کن.» بالا را نگاه کرد: «کارآگاه نیکا، چرا پرده بزرگ تکان می‌خورد؟ پنجره بسته است.»',
        'نیکا نگاهش را دنبال کرد. روی صحنه، پرده قرمز آهسته در نسیم پنکه کوچکی بالا می‌رفت.',
        'و آن بالا، روی میله پرده، چیزی طلایی و براق گیر کرده بود.',
        'همه با هم فریاد زدند: «تاج!»',
        'امید گفت: «پنکه آن را از روی میز انداخت. بالا پرید و روی میله پرده گیر کرد.»',
        'نیکا آهسته گفت: «پس رد اکلیل از خود تاج آمده، و پر سبز از جعبه وسایل کنار اتاق موسیقی افتاده.»',
        'آقای رحیم، سرایدار مدرسه، نردبان بلندی آورد. بالا رفت و تاج را با احتیاط پایین آورد. حتی خم هم نشده بود.',
        'نیکا کلاه کارآگاهی‌اش را برداشت و به تارا و بهزاد نگاه کرد: «ببخشید که شما را متهم کردم. دنبال حدس رفتم، نه مدرک.»',
        'امید در دفترش نوشت: «یک کارآگاه خوب دنبال مدرک می‌رود، نه حدس.»',
        'تارا تاج را گذاشت، چراغ‌ها روشن شدند و نمایش شروع شد. ملکه مهربان تشویق بلندی گرفت.',
        'و از آن روز به بعد، نیکا همیشه قبل از متهم کردن کسی، جاهای بلند را هم بررسی می‌کرد.'
      ],
      vocab: [
        { w: 'crown', fa: 'تاج', emoji: '👑' },
        { w: 'evidence', fa: 'مدرک', emoji: '🔍' },
        { w: 'innocent', fa: 'بی‌گناه', emoji: '🕊️' },
        { w: 'curtain', fa: 'پرده', emoji: '🎭' },
        { w: 'ladder', fa: 'نردبان', emoji: '🪜' }
      ],
      questions: [
        { type: 'mcq', q: 'Where was the crown found?', options: ['High on the curtain rod', 'In the music room', 'In Tara’s bag'], answer: 0 },
        { type: 'mcq', q: 'What really moved the crown off the table?', options: ['The fan blew it', 'Behzad took it', 'Tara hid it'], answer: 0 },
        { type: 'order', q: 'اتفاق‌های داستان را به ترتیب بچین.', items: ['Tara says the crown is gone', 'Nika finds a trail of glitter and a green feather', 'Omid notices the curtain moving in the fan’s breeze', 'Mr. Rahim brings a ladder and takes down the crown'] },
        { type: 'multi', q: 'Which clues were in the story?', options: ['Gold glitter', 'A green feather', 'A moving curtain', 'A wet footprint'], answers: [0, 1, 2] },
        { type: 'open', q: 'What do you think Nika learned from this case?', sample: 'She learned to look at all the evidence before blaming someone.', hintFa: 'به نظرت نیکا از این پرونده چه یاد گرفت؟' },
        { type: 'open', q: 'Why is it wrong to blame someone without evidence?', sample: 'Because you can hurt an innocent person, and you may miss the real reason for the problem.', hintFa: 'چرا متهم کردن بدون مدرک اشتباه است؟' }
      ]
    },
    {
      id: 'a8', level: 3, title: 'Milo and the Star Seed', titleFa: 'مایلو و دانه ستاره', emoji: '🌱', theme: 'فضا، دوستی و رشد', series: 'milo-bolt', seriesPart: 3, seriesTotal: 3, minutes: 6,
      breaks: [0, 5, 10, 15],
      sentences: [
        'The seed under the Star Garden was no bigger than a marble, but it shone with a soft blue light.',
        'When Milo, Bolt and Canvas Nine gathered around it, a tiny voice seemed to come from the ground: “Water… soil… light…”',
        '“It is the Star Seed,” said Canvas Nine. “The heart of the garden. It has been sleeping for a hundred years.”',
        '“Why is it waking up now?” asked Milo.',
        '“Because you brought imagination back to the garden,” said Canvas Nine. “A Star Seed wakes when someone creates something new.”',
        'Bolt looked worried. “But we do not have Earth soil here. The ground on the Moon is only dust.”',
        'Milo smiled and opened his backpack. Inside was a small jar of red soil from his mother’s garden on Earth.',
        '“I brought this for planting a tomato,” he said. “I think the Star Seed needs it more than a tomato.”',
        'They dug a small hole in the center of the dome and placed the shining seed inside. Milo covered it with the red soil.',
        'Bolt brought a cup of water from the fountain, and Canvas Nine painted a circle of gold around the hole.',
        '“Now we need light,” said Milo. “Real sunlight.”',
        'Bolt turned the mirror on the roof of the dome. A thin beam of sunlight fell through the glass and touched the soil.',
        'For a long moment, nothing happened. Then a tiny green shoot pushed out of the ground.',
        'It grew and grew, taller than Bolt, taller than Canvas Nine, until it touched the top of the dome.',
        'Star-shaped leaves opened on its branches, and each leaf held a small light. The whole garden glowed like a little sun.',
        '“Look at the roots!” cried Bolt. The roots of the Star Tree were spreading through the Moon dust, shining silver and blue.',
        'The tree sent a bright beam into the sky. All over Earth, children looked up and saw a new star twinkling beside the Moon.',
        'Milo’s phone buzzed. His mother had sent a photo from Moon Base Alpha. “Milo, do you see that?” she wrote. “The whole base is cheering!”',
        'Canvas Nine laughed and picked up his brush. “I have my next painting,” he said. “A small human, a small robot and a very big tree.”',
        'Bolt turned to Milo. “I thought I was only a helper,” he said. “But now I know I can make something grow.”',
        '“That is what friends do,” said Milo. “They help each other grow.”',
        'When it was time to go home, Bolt put a fallen Star Seed safely in his chest pocket. “For the next garden,” he said with a wink.',
        'And far above them, the new star shone over the Moon, reminding everyone that even small hands can grow big things.'
      ],
      fa: [
        'دانه زیر باغ ستاره‌ها از یک تیله بزرگ‌تر نبود، اما با نور آبی ملایمی می‌درخشید.',
        'وقتی مایلو، بولت و کانواس ناین دورش جمع شدند، صدای کوچکی انگار از زمین آمد: «آب… خاک… نور…»',
        'کانواس ناین گفت: «این دانه ستاره است. قلب باغ. صد سال خوابیده است.»',
        'مایلو پرسید: «چرا حالا بیدار می‌شود؟»',
        'کانواس ناین گفت: «چون تو تخیل را به باغ برگرداندی. دانه ستاره وقتی بیدار می‌شود که کسی چیز تازه‌ای بسازد.»',
        'بولت نگران به نظر می‌رسید: «اما ما اینجا خاک زمین نداریم. زمینِ ماه فقط گرد و غبار است.»',
        'مایلو لبخند زد و کوله‌اش را باز کرد. داخلش شیشه کوچکی خاک قرمز از باغ مادرش روی زمین بود.',
        'گفت: «این را برای کاشتن گوجه‌فرنگی آورده بودم. فکر می‌کنم دانه ستاره بیشتر از گوجه به آن نیاز دارد.»',
        'وسط گنبد سوراخ کوچکی کندند و دانه درخشان را داخلش گذاشتند. مایلو رویش را با خاک قرمز پوشاند.',
        'بولت یک لیوان آب از فواره آورد و کانواس ناین دور سوراخ دایره‌ای طلایی کشید.',
        'مایلو گفت: «حالا به نور نیاز داریم. نور واقعی خورشید.»',
        'بولت آینه پشت‌بام گنبد را چرخاند. شعاع باریکی از نور خورشید از شیشه گذشت و به خاک خورد.',
        'برای مدت طولانی هیچ اتفاقی نیفتاد. بعد جوانه سبز کوچکی از زمین بیرون زد.',
        'رشد کرد و رشد کرد؛ بلندتر از بولت، بلندتر از کانواس ناین، تا بالای گنبد را لمس کرد.',
        'برگ‌های ستاره‌ای روی شاخه‌هایش باز شدند و هر برگ نوری کوچک داشت. تمام باغ مثل خورشید کوچکی درخشید.',
        'بولت فریاد زد: «ریشه‌ها را ببین!» ریشه‌های درخت ستاره در گرد ماه پخش می‌شدند و نقره‌ای و آبی می‌درخشیدند.',
        'درخت پرتوی روشنی به آسمان فرستاد. در سراسر زمین، بچه‌ها سر بلند کردند و ستاره تازه‌ای را دیدند که کنار ماه می‌درخشید.',
        'تلفن مایلو لرزید. مادرش از پایگاه ماه آلفا عکس فرستاده بود: «مایلو، این را می‌بینی؟ تمام پایگاه در حال تشویق است!»',
        'کانواس ناین خندید و قلم‌مویش را برداشت: «نقاشی بعدی‌ام را دارم. یک انسان کوچک، یک ربات کوچک و یک درخت خیلی بزرگ.»',
        'بولت رو به مایلو کرد: «فکر می‌کردم فقط یک کمک‌کننده‌ام. اما حالا می‌دانم می‌توانم چیزی را رشد دهم.»',
        'مایلو گفت: «دوستان همین کار را می‌کنند. به هم کمک می‌کنند رشد کنند.»',
        'وقتش که به خانه برگردند، بولت دانه ستاره‌ای را که افتاده بود با احتیاط در جیب سینه‌اش گذاشت. با چشمک گفت: «برای باغ بعدی.»',
        'و بالای سرشان، ستاره تازه بر فراز ماه می‌درخشید و به همه یادآوری می‌کرد که حتی دست‌های کوچک هم می‌توانند چیزهای بزرگی را رشد دهند.'
      ],
      vocab: [
        { w: 'seed', fa: 'دانه', emoji: '🌱' },
        { w: 'soil', fa: 'خاک', emoji: '🪴' },
        { w: 'root', fa: 'ریشه', emoji: '🌿' },
        { w: 'beam', fa: 'پرتوی نور', emoji: '🔆' },
        { w: 'grow', fa: 'رشد کردن', emoji: '📈' }
      ],
      questions: [
        { type: 'mcq', q: 'What does the Star Seed need to wake up and grow?', options: ['Water, soil and light', 'Chocolate and candy', 'Only Moon dust'], answer: 0 },
        { type: 'mcq', q: 'Why does the Star Seed wake up now?', options: ['Milo brought imagination back to the garden', 'The Moon is moving closer to Earth', 'Bolt tells it a joke'], answer: 0 },
        { type: 'order', q: 'اتفاق‌های داستان را به ترتیب بچین.', items: ['Canvas Nine says the seed is the heart of the garden', 'Milo puts Earth soil over the seed', 'Bolt turns the mirror and sunlight touches the soil', 'The Star Tree grows and shines over the Moon'] },
        { type: 'multi', q: 'What does the Star Tree do?', options: ['It grows taller than Bolt and Canvas Nine', 'Its leaves shine like small lights', 'Its roots spread through the Moon dust', 'It turns the Moon into chocolate'], answers: [0, 1, 2] },
        { type: 'open', q: 'What do you think Bolt will do with the seed in his pocket?', sample: 'He will plant it in a new place and help it grow with his friends.', hintFa: 'به نظرت بولت با دانه داخل جیبش چه می‌کند؟' },
        { type: 'open', q: 'What does “friends help each other grow” mean in your life?', sample: 'It means friends teach us new things, cheer for us and help us when we make mistakes.', hintFa: 'این جمله که «دوستان به هم کمک می‌کنند رشد کنند» در زندگی تو چه معنایی دارد؟' }
      ]
    }
  );
})();


/* ==== assets/js/data/stories-more.js ==== */
/* داستان‌های آموزشی بیشتر — سطح ۱ تا ۳، با پیام اخلاقی و بدون سؤال */
(function () {
  'use strict';
  window.EA_DATA = window.EA_DATA || {};
  EA_DATA.stories = EA_DATA.stories || [];

  EA_DATA.stories.push(
    /* ---------- سطح ۱: آسان ---------- */
    {
      id: 'e9', level: 1, title: 'The Honest Boy', titleFa: 'پسر راستگو', emoji: '🧒', theme: 'راست‌گویی', series: null, minutes: 2,
      lesson: 'راست گفتن، حتی وقتی سخت است، دل را آرام می‌کند و اعتماد می‌آورد.',
      sentences: [
        'Sam is a boy. He likes to draw.',
        'One day, he plays ball in the house.',
        'The ball hits a blue cup. The cup falls down.',
        'Sam looks at the cup. It is broken.',
        'His mom comes into the room. “What happened?” she asks.',
        'Sam feels scared. He wants to say a lie.',
        'But he takes a deep breath. “I broke the cup,” he says.',
        'His mom smiles. “Thank you for telling the truth. We can clean it together.”'
      ],
      fa: [
        'سام یک پسر است. او دوست دارد نقاشی بکشد.',
        'یک روز، او در خانه با توپ بازی می‌کند.',
        'توپ به یک فنجان آبی می‌خورد. فنجان می‌افتد.',
        'سام به فنجان نگاه می‌کند. فنجان شکسته است.',
        'مامانش وارد اتاق می‌شود. می‌پرسد: «چه شد؟»',
        'سام می‌ترسد. دلش می‌خواهد دروغ بگوید.',
        'اما نفس عمیقی می‌کشد. می‌گوید: «من فنجان را شکستم.»',
        'مامانش لبخند می‌زند: «ممنون که راست گفتی. با هم تمیزش می‌کنیم.»'
      ],
      vocab: [
        { w: 'cup', fa: 'فنجان', emoji: '☕' },
        { w: 'break', fa: 'شکستن', emoji: '💔' },
        { w: 'scared', fa: 'ترسیده', emoji: '😨' },
        { w: 'truth', fa: 'حقیقت / راستی', emoji: '💬' },
        { w: 'together', fa: 'با هم', emoji: '🤝' }
      ]
    },
    {
      id: 'e10', level: 1, title: 'The Water Saver', titleFa: 'ناجی آب', emoji: '💧', theme: 'صرفه‌جویی در آب', series: null, minutes: 2,
      lesson: 'هر قطره آب ارزش دارد؛ با کارهای کوچک می‌توانیم آب را هدر ندهیم.',
      sentences: [
        'Mina likes water. She drinks it every day.',
        'One morning, she sees the tap is open.',
        'Water runs and runs into the sink.',
        '“Oh no!” says Mina. “The water is going away.”',
        'She closes the tap. The water stops.',
        'She tells her brother, “Please close the tap when you brush your teeth.”',
        'Her brother nods. Now they close the tap every time.',
        'Their mom says, “You are little water savers!”'
      ],
      fa: [
        'مینا آب را دوست دارد. او هر روز آب می‌نوشد.',
        'یک صبح، می‌بیند شیر آب باز است.',
        'آب می‌رود و می‌رود و در سینک جمع می‌شود.',
        'مینا می‌گوید: «وای نه! آب دارد هدر می‌رود.»',
        'او شیر آب را می‌بندد. آب قطع می‌شود.',
        'به برادرش می‌گوید: «لطفاً وقتی مسواک می‌زنی شیر آب را ببند.»',
        'برادرش سرش را تکان می‌دهد. حالا هر بار شیر آب را می‌بندند.',
        'مامانشان می‌گوید: «شما ناجی‌های کوچک آب هستید!»'
      ],
      vocab: [
        { w: 'water', fa: 'آب', emoji: '💧' },
        { w: 'tap', fa: 'شیر آب', emoji: '🚰' },
        { w: 'close', fa: 'بستن', emoji: '🔒' },
        { w: 'drop', fa: 'قطره', emoji: '💦' },
        { w: 'save', fa: 'نجات دادن / ذخیره کردن', emoji: '🛟' }
      ]
    },
    {
      id: 'e11', level: 1, title: 'The New Student', titleFa: 'دانش‌آموز تازه', emoji: '🤝', theme: 'مهربانی با تازه‌واردها', series: null, minutes: 2,
      lesson: 'یک کلمه مهربان می‌تواند تنهایی را به دوستی تبدیل کند.',
      sentences: [
        'A new boy comes to Ali’s class.',
        'His name is Tom. He sits alone.',
        'Some children do not talk to him. Tom looks sad.',
        'Ali walks to Tom. “Hello! Do you want to play with us?”',
        'Tom smiles. “Yes, please! I like to play football.”',
        'They play together at break time.',
        'Now Tom is not alone. He has a friend.',
        'Ali learns that one kind word can make a big difference.'
      ],
      fa: [
        'پسر تازه‌ای به کلاس علی می‌آید.',
        'اسمش تام است. تنها می‌نشیند.',
        'بعضی بچه‌ها با او حرف نمی‌زنند. تام غمگین به نظر می‌رسد.',
        'علی به طرف تام می‌رود: «سلام! می‌خواهی با ما بازی کنی؟»',
        'تام لبخند می‌زند: «بله، ممنون! من فوتبال بازی کردن را دوست دارم.»',
        'آن‌ها در زنگ تفریح با هم بازی می‌کنند.',
        'حالا تام تنها نیست. او یک دوست دارد.',
        'علی یاد می‌گیرد که یک کلمه مهربان می‌تواند تغییر بزرگی بسازد.'
      ],
      vocab: [
        { w: 'new', fa: 'جدید / تازه', emoji: '✨' },
        { w: 'alone', fa: 'تنها', emoji: '🧍' },
        { w: 'kind', fa: 'مهربان', emoji: '💛' },
        { w: 'smile', fa: 'لبخند زدن', emoji: '😊' },
        { w: 'together', fa: 'با هم', emoji: '🤝' }
      ]
    },
    {
      id: 'e12', level: 1, title: 'The Little Seed', titleFa: 'دانه کوچک', emoji: '🌱', theme: 'صبر و تلاش', series: null, minutes: 2,
      lesson: 'چیزهای خوب زمان می‌برند؛ صبر و مراقبت باعث رشد می‌شود.',
      sentences: [
        'Nora has a small seed. She puts it in the soil.',
        'She waters it every morning. “Please grow,” she says.',
        'Two days pass. Nothing happens. Nora feels sad.',
        '“Be patient,” says her father. “Good things need time.”',
        'Nora keeps watering the seed. She waits and waits.',
        'One morning, she sees a small green leaf.',
        'Days later, the leaf becomes a tall plant with a red flower.',
        'Nora smiles. “My little seed grew! Waiting was worth it.”'
      ],
      fa: [
        'نورا یک دانه کوچک دارد. آن را در خاک می‌گذارد.',
        'هر صبح به آن آب می‌دهد. می‌گوید: «لطفاً رشد کن.»',
        'دو روز می‌گذرد. هیچ اتفاقی نمی‌افتد. نورا احساس غم می‌کند.',
        'پدرش می‌گوید: «صبور باش. چیزهای خوب زمان می‌خواهند.»',
        'نورا به آب دادن دانه ادامه می‌دهد. صبر می‌کند و صبر می‌کند.',
        'یک صبح، یک برگ سبز کوچک می‌بیند.',
        'روزها بعد، آن برگ به گیاهی بلند با یک گل قرمز تبدیل می‌شود.',
        'نورا لبخند می‌زند: «دانه کوچکم رشد کرد! صبر کردن ارزشش را داشت.»'
      ],
      vocab: [
        { w: 'seed', fa: 'دانه', emoji: '🌱' },
        { w: 'soil', fa: 'خاک', emoji: '🟫' },
        { w: 'grow', fa: 'رشد کردن', emoji: '🌿' },
        { w: 'patient', fa: 'صبور', emoji: '🧘' },
        { w: 'leaf', fa: 'برگ', emoji: '🍃' }
      ]
    },

    /* ---------- سطح ۲: متوسط ---------- */
    {
      id: 'm9', level: 2, title: 'The Lost Wallet', titleFa: 'کیف پول گم‌شده', emoji: '👛', theme: 'امانت‌داری', series: null, minutes: 3,
      lesson: 'چیز گم‌شده را برگردان؛ امانت‌داری اعتماد می‌آورد.',
      sentences: [
        'Omar was walking home from school when he saw a brown wallet on the sidewalk.',
        'He opened it and found some money and a small photo of a smiling family.',
        '“Someone lost this,” Omar thought. “They must be very worried.”',
        'His friend asked him to buy a toy with the money, but Omar shook his head.',
        'He walked to the police station and gave the wallet to an officer.',
        'The officer called the owner. Her name was Mrs. Patel.',
        'Ten minutes later, Mrs. Patel arrived. Her eyes were red from crying.',
        '“Thank you,” she said. “That wallet has a photo of my daughters.”',
        'She wanted to give Omar a reward, but he did not take it.',
        '“I only did the right thing,” he said.',
        'The next day, Mrs. Patel came to Omar’s school and told his teacher.',
        'Omar felt proud. He learned that being honest is its own reward.'
      ],
      fa: [
        'عمر از مدرسه به خانه برمی‌گشت که یک کیف پول قهوه‌ای روی پیاده‌رو دید.',
        'آن را باز کرد و مقداری پول و یک عکس کوچک از یک خانواده خندان پیدا کرد.',
        'عمر با خودش فکر کرد: «یک نفر این را گم کرده. حتماً خیلی نگران است.»',
        'دوستش از او خواست با آن پول اسباب‌بازی بخرد، اما عمر سرش را تکان داد.',
        'او به کلانتری رفت و کیف پول را به یک افسر داد.',
        'افسر به صاحبش زنگ زد. اسمش خانم پاتل بود.',
        'ده دقیقه بعد، خانم پاتل رسید. چشم‌هایش از گریه سرخ شده بود.',
        'او گفت: «ممنون. توی آن کیف عکس دخترهایم است.»',
        'می‌خواست به عمر پاداش بدهد، اما عمر آن را نگرفت.',
        'او گفت: «من فقط کار درست را کردم.»',
        'روز بعد، خانم پاتل به مدرسه عمر آمد و به معلمش ماجرا را گفت.',
        'عمر به خودش افتخار کرد. یاد گرفت که راست‌گو بودن خودش بهترین پاداش است.'
      ],
      vocab: [
        { w: 'wallet', fa: 'کیف پول', emoji: '👛' },
        { w: 'owner', fa: 'صاحب', emoji: '🙋' },
        { w: 'honest', fa: 'راست‌گو / درستکار', emoji: '💛' },
        { w: 'proud', fa: 'سرافراز / مفتخر', emoji: '🦁' },
        { w: 'reward', fa: 'پاداش', emoji: '🎁' }
      ]
    },
    {
      id: 'm10', level: 2, title: 'The Team That Shared', titleFa: 'تیمی که تقسیم کرد', emoji: '⚽', theme: 'همکاری و بخشندگی', series: null, minutes: 3,
      lesson: 'وقتی همه با هم همکاری کنند، کارهای بزرگ آسان‌تر می‌شوند.',
      sentences: [
        'The children of Green Street wanted to make a garden.',
        'They had only one bag of seeds and two small shovels.',
        'Some children said, “We cannot do it. We do not have enough tools.”',
        'A girl named Sara had a better idea. “Let us share everything and work together.”',
        'First, they made a plan. Each child chose one job.',
        'The strongest boys dug the soil. The younger children put the seeds in.',
        'Two girls brought water from the tap. Others painted a sign.',
        'Everyone worked hard. Nobody sat alone.',
        'After two weeks, the first green plants came out of the ground.',
        'Neighbors stopped to look at the garden and smiled.',
        'Sara said, “We did not have many tools, but we had a team.”',
        'They shared the vegetables with everyone who helped.'
      ],
      fa: [
        'بچه‌های خیابان سبز می‌خواستند یک باغچه درست کنند.',
        'آن‌ها فقط یک کیسه دانه و دو بیلچه کوچک داشتند.',
        'بعضی بچه‌ها گفتند: «نمی‌توانیم. ابزار کافی نداریم.»',
        'دختری به اسم سارا فکر بهتری داشت: «بیایید همه چیز را تقسیم کنیم و با هم کار کنیم.»',
        'اول نقشه کشیدند. هر بچه یک کار انتخاب کرد.',
        'پسرهای قوی‌تر خاک را کندند. بچه‌های کوچک‌تر دانه‌ها را کاشتند.',
        'دو دختر از شیر آب آب آوردند. بقیه یک تابلو رنگ کردند.',
        'همه سخت کار کردند. هیچ‌کس تنها نماند.',
        'بعد از دو هفته، اولین گیاه‌های سبز از زمین بیرون آمدند.',
        'همسایه‌ها ایستادند، باغچه را تماشا کردند و لبخند زدند.',
        'سارا گفت: «ابزار زیادی نداشتیم، اما یک تیم داشتیم.»',
        'آن‌ها سبزی‌ها را با همه کسانی که کمک کرده بودند تقسیم کردند.'
      ],
      vocab: [
        { w: 'share', fa: 'تقسیم کردن / شریک شدن', emoji: '🤲' },
        { w: 'shovel', fa: 'بیلچه', emoji: '⛏️' },
        { w: 'soil', fa: 'خاک', emoji: '🟫' },
        { w: 'team', fa: 'تیم / گروه', emoji: '👥' },
        { w: 'neighbor', fa: 'همسایه', emoji: '🏘️' }
      ]
    },
    {
      id: 'm11', level: 2, title: 'The Boy Who Kept Trying', titleFa: 'پسری که رها نکرد', emoji: '🚲', theme: 'تلاش و پشتکار', series: null, minutes: 3,
      lesson: 'اشتباه بخشی از یادگیری است؛ هر بار که دوباره تلاش کنی قوی‌تر می‌شوی.',
      sentences: [
        'Ben wanted to ride a two-wheel bicycle like his friends.',
        'On the first day, he fell down and hurt his knee.',
        '“I cannot do it,” he said. “It is too hard.”',
        'His father helped him up. “You are learning. Falling does not mean stopping.”',
        'Ben tried again. He fell again. He felt angry with himself.',
        'The next day, he practiced for ten minutes.',
        'Then he practiced for twenty minutes. Little by little, he felt steady.',
        'On Friday, his father held the back of the bike and let go.',
        'Ben rode ten meters, then twenty! His friends shouted and clapped.',
        'He was tired and his knee still had a small bandage.',
        'But he was proud of himself. He did not give up.',
        '“Now I know,” he said, “that mistakes are steps to success.”'
      ],
      fa: [
        'بن می‌خواست مثل دوستانش دوچرخه دو چرخ سوار شود.',
        'روز اول، زمین خورد و زانویش درد گرفت.',
        'گفت: «نمی‌توانم. خیلی سخت است.»',
        'پدرش کمکش کرد بلند شود: «تو در حال یادگیری هستی. زمین خوردن یعنی متوقف شدن نیست.»',
        'بن دوباره تلاش کرد. دوباره زمین خورد. از خودش عصبانی شد.',
        'روز بعد، ده دقیقه تمرین کرد.',
        'بعد بیست دقیقه تمرین کرد. کم‌کم حس تعادل پیدا کرد.',
        'روز جمعه، پدرش پشت دوچرخه را نگه داشت و رهایش کرد.',
        'بن ده متر رفت، بعد بیست متر! دوستانش فریاد زدند و دست زدند.',
        'خسته بود و زانویش هنوز یک چسب زخم کوچک داشت.',
        'اما به خودش افتخار می‌کرد. تسلیم نشد.',
        'گفت: «حالا می‌دانم که اشتباه‌ها پله‌های رسیدن به موفقیت هستند.»'
      ],
      vocab: [
        { w: 'bicycle', fa: 'دوچرخه', emoji: '🚲' },
        { w: 'practice', fa: 'تمرین کردن', emoji: '🔁' },
        { w: 'steady', fa: 'ثابت / با تعادل', emoji: '⚖️' },
        { w: 'success', fa: 'موفقیت', emoji: '🏆' },
        { w: 'proud', fa: 'سرافراز / مفتخر', emoji: '🦁' }
      ]
    },
    {
      id: 'm12', level: 2, title: 'The Promise', titleFa: 'قول', emoji: '🤞', theme: 'مسئولیت و نگه‌داشتن قول', series: null, minutes: 3,
      lesson: 'قول دادن آسان است؛ عمل به قول نشانه بزرگ بودن است.',
      sentences: [
        'Rara promised her mother she would look after her little sister on Saturday.',
        'On Saturday morning, her best friend called. “Come to the park! We have a new ball.”',
        'Rara really wanted to go. She looked at her little sister, who was drawing in her book.',
        '“I made a promise,” Rara said to herself. “I cannot break it.”',
        'She told her friend, “I cannot come now. I must stay with my sister. Can you come here at four?”',
        'Rara and her sister made a small house from boxes. They laughed a lot.',
        'At four, her friend came with the new ball. They all played in the yard.',
        'At night, her mother came home. “Did you have a good day?” she asked.',
        'Rara smiled, “Yes! I stayed with my sister, and my friend came here.”',
        'Her mother kissed her head and said she was proud.',
        'Her friend said, “You are the best. You kept your promise.”',
        'Rara learned that a promise is a small gift you give to someone you love.'
      ],
      fa: [
        'رارا به مامانش قول داد که شنبه از خواهر کوچکش مراقبت کند.',
        'صبح شنبه، بهترین دوستش زنگ زد: «بیا پارک! یک توپ جدید داریم.»',
        'رارا خیلی می‌خواست برود. به خواهر کوچکش نگاه کرد که در کتابش نقاشی می‌کشید.',
        'رارا با خودش گفت: «من قول دادم. نمی‌توانم قولم را بشکنم.»',
        'به دوستش گفت: «الان نمی‌توانم بیایم. باید پیش خواهرم بمانم. می‌شود ساعت چهار اینجا بیایی؟»',
        'رارا و خواهرش از جعبه‌ها یک خانه کوچک ساختند. خیلی خندیدند.',
        'ساعت چهار، دوستش با توپ جدید آمد. همه در حیاط بازی کردند.',
        'شب، مامانش به خانه آمد. پرسید: «روز خوبی داشتی؟»',
        'رارا لبخند زد: «بله! پیش خواهرم ماندم و دوستم هم اینجا آمد.»',
        'مامانش پیشانی‌اش را بوسید و گفت به او افتخار می‌کند.',
        'دوستش گفت: «تو بهترینی. قولت را نگه داشتی.»',
        'رارا یاد گرفت که قول، هدیه کوچکی است که به کسی که دوستش داری می‌دهی.'
      ],
      vocab: [
        { w: 'promise', fa: 'قول', emoji: '🤞' },
        { w: 'keep', fa: 'نگه داشتن / عمل کردن', emoji: '🔒' },
        { w: 'sister', fa: 'خواهر', emoji: '👧' },
        { w: 'yard', fa: 'حیاط', emoji: '🏡' },
        { w: 'proud', fa: 'سرافراز / مفتخر', emoji: '🦁' }
      ]
    },

    /* ---------- سطح ۳: پیشرفته ---------- */
    {
      id: 'a9', level: 3, title: 'The Perfect Mistake', titleFa: 'اشتباه عالی', emoji: '🎨', theme: 'هنر، تلاش و پذیرش اشتباه', series: null, minutes: 5,
      lesson: 'اشتباه‌ها می‌توانند آغاز چیزهای تازه باشند؛ نترس و دوباره امتحان کن.',
      sentences: [
        'Lila loved to paint, but she was afraid of making mistakes.',
        'When she painted a flower, it looked a little crooked.',
        'When she painted a bird, its wing was too long.',
        'Each time, she threw the paper away and started again.',
        'One afternoon, she drew a big red sun. Then a drop of blue paint fell on it.',
        'Lila felt upset. “I ruined it,” she said.',
        'Her art teacher looked at the picture slowly. “Wait,” she said. “Do not throw this away.”',
        'She took a thin brush and turned the blue drop into a tiny flying bird.',
        'Suddenly, the sun was not alone. It had a small friend in the sky.',
        'Lila was surprised. “The mistake made it better,” she said.',
        'From that day, she did not throw her paintings away. She looked for new ways to use them.',
        'She learned that a mistake can be the beginning of a new idea.'
      ],
      fa: [
        'لیلا عاشق نقاشی بود، اما از اشتباه کردن می‌ترسید.',
        'وقتی گلی می‌کشید، کمی کج به نظر می‌رسید.',
        'وقتی پرنده‌ای می‌کشید، بالش زیادی بلند می‌شد.',
        'هر بار، کاغذ را دور می‌انداخت و از نو شروع می‌کرد.',
        'یک بعدازظهر، یک خورشید بزرگ قرمز کشید. بعد یک قطره رنگ آبی رویش افتاد.',
        'لیلا ناراحت شد. گفت: «خرابش کردم.»',
        'معلم هنر با دقت به تصویر نگاه کرد. گفت: «صبر کن. این را دور نینداز.»',
        'قلم‌موی نازکی برداشت و قطره آبی را به یک پرنده کوچک در حال پرواز تبدیل کرد.',
        'یک‌دفعه، خورشید دیگر تنها نبود. یک دوست کوچک در آسمان داشت.',
        'لیلا شگفت‌زده شد. گفت: «اشتباه، نقاشی را بهتر کرد.»',
        'از آن روز، نقاشی‌هایش را دور نمی‌انداخت. دنبال راه‌های تازه برای استفاده از آن‌ها می‌گشت.',
        'یاد گرفت که یک اشتباه می‌تواند آغاز یک ایده تازه باشد.'
      ],
      vocab: [
        { w: 'paint', fa: 'نقاشی کردن / رنگ', emoji: '🎨' },
        { w: 'mistake', fa: 'اشتباه', emoji: '❌' },
        { w: 'crooked', fa: 'کج', emoji: '📐' },
        { w: 'ruin', fa: 'خراب کردن', emoji: '💥' },
        { w: 'surprised', fa: 'شگفت‌زده', emoji: '😲' }
      ]
    },
    {
      id: 'a10', level: 3, title: 'The Forest Helpers', titleFa: 'یاران جنگل', emoji: '🌳', theme: 'محیط زیست و مسئولیت', series: null, minutes: 5,
      lesson: 'اگر از طبیعت مراقبت کنیم، طبیعت هم به ما کمک می‌کند.',
      sentences: [
        'Every summer, the people of Pine Village had a picnic near the forest.',
        'After the picnic, they left paper plates and plastic bottles on the grass.',
        'A girl named Maya noticed something sad. The animals stayed away from the area.',
        'A bird tried to eat a piece of plastic. Maya ran and stopped it.',
        'That evening, she spoke to her family. “We are guests in the forest,” she said. “We should leave it clean.”',
        'The next morning, Maya and her friends made a plan. They brought big bags and gloves.',
        'They collected all the rubbish. It filled six bags!',
        'They put a sign at the forest gate: “Take your rubbish home. The animals live here.”',
        'In the afternoon, a small fox came out of the trees and looked at them.',
        'A squirrel jumped onto a clean bench and ate a nut.',
        'Maya smiled. “The forest is happy again,” she said.',
        'The villagers now clean the forest every month, because they know a clean forest is a healthy home.'
      ],
      fa: [
        'هر تابستان، مردم دهکده کاج نزدیک جنگل پیک‌نیک می‌گرفتند.',
        'بعد از پیک‌نیک، بشقاب‌های کاغذی و بطری‌های پلاستیکی را روی چمن می‌گذاشتند.',
        'دختری به اسم مایا چیز غم‌انگیزی دید. حیوان‌ها از آن منطقه دور می‌ماندند.',
        'پرنده‌ای خواست تکه‌ای پلاستیک بخورد. مایا دوید و جلویش را گرفت.',
        'آن شب با خانواده‌اش حرف زد. گفت: «ما مهمان جنگل هستیم. باید آن را تمیز ترك کنیم.»',
        'صبح روز بعد، مایا و دوستانش نقشه کشیدند. کیسه‌های بزرگ و دستکش آوردند.',
        'همه زباله‌ها را جمع کردند. شش کیسه پر شد!',
        'تابلویی دم در جنگل گذاشتند: «زباله‌تان را با خود ببرید. حیوان‌ها اینجا زندگی می‌کنند.»',
        'بعدازظهر، روباه کوچکی از میان درختان بیرون آمد و به آن‌ها نگاه کرد.',
        'سنجابی روی نیمکت تمیزی پرید و یک فندق خورد.',
        'مایا لبخند زد: «جنگل دوباره خوشحال است.»',
        'اهالی دهکده حالا هر ماه جنگل را تمیز می‌کنند، چون می‌دانند جنگل تمیز یک خانه سالم است.'
      ],
      vocab: [
        { w: 'forest', fa: 'جنگل', emoji: '🌳' },
        { w: 'guest', fa: 'مهمان', emoji: '🙋' },
        { w: 'rubbish', fa: 'زباله', emoji: '🗑️' },
        { w: 'collect', fa: 'جمع کردن', emoji: '🧺' },
        { w: 'healthy', fa: 'سالم', emoji: '💚' }
      ]
    },
    {
      id: 'a11', level: 3, title: 'The Lighthouse Keeper’s Lesson', titleFa: 'درس فانوس‌بان', emoji: '🗼', theme: 'دقت و مسئولیت', series: null, minutes: 5,
      lesson: 'کار مهم را عجله‌ای انجام نده؛ دقت در کارهای کوچک، جان دیگران را حفظ می‌کند.',
      sentences: [
        'Every evening, a boy named Eli helped his grandfather in an old lighthouse by the sea.',
        'Their job was to light the big lamp before the sun went down.',
        'One evening, Eli was in a hurry. His friends were playing on the beach.',
        'He cleaned the glass window quickly and left a piece of cloth on the lamp.',
        'The lamp shone, but the light was weak and strange.',
        'Late that night, a fishing boat came close to the rocks.',
        'The captain could not see the guide light clearly. He slowed down and blew the horn.',
        'Eli woke up and ran to the tower. He saw the cloth and understood his mistake.',
        'He took the cloth away at once. The bright beam swept across the dark sea.',
        'The captain saw the light, turned the boat, and reached the harbor safely.',
        'The next morning, Eli told his grandfather everything. “A small careless act can be dangerous,” he said.',
        'From then on, Eli did his job slowly and carefully. He learned that responsibility means doing even small tasks well.'
      ],
      fa: [
        'هر شب، پسری به اسم الی در یک فانوس دریایی قدیمی کنار دریا به پدربزرگش کمک می‌کرد.',
        'کارشان این بود که قبل از غروب آفتاب، چراغ بزرگ را روشن کنند.',
        'یک شب، الی عجله داشت. دوستانش در ساحل بازی می‌کردند.',
        'شیشه پنجره را سریع تمیز کرد و تکه‌ای پارچه روی چراغ جا گذاشت.',
        'چراغ روشن شد، اما نور آن ضعیف و عجیب بود.',
        'آخر شب، یک قایق ماهیگیری به صخره‌ها نزدیک شد.',
        'ناخدا نور راهنما را واضح ندید. سرعتش را کم کرد و بوق زد.',
        'الی بیدار شد و به طرف برج دوید. پارچه را دید و اشتباهش را فهمید.',
        'پارچه را فوراً برداشت. پرتوی روشن روی دریای تاریک چرخید.',
        'ناخدا نور را دید، قایق را چرخاند و سالم به بندر رسید.',
        'صبح روز بعد، الی همه چیز را به پدربزرگش گفت: «یک کار کوچک و بی‌دقت می‌تواند خطرناک باشد.»',
        'از آن به بعد، الی کارش را آرام و با دقت انجام داد. یاد گرفت که مسئولیت یعنی حتی کارهای کوچک را هم خوب انجام بدهی.'
      ],
      vocab: [
        { w: 'lighthouse', fa: 'فانوس دریایی', emoji: '🗼' },
        { w: 'lamp', fa: 'چراغ', emoji: '💡' },
        { w: 'hurry', fa: 'عجله', emoji: '🏃' },
        { w: 'careless', fa: 'بی‌دقت', emoji: '😬' },
        { w: 'responsibility', fa: 'مسئولیت', emoji: '🎯' }
      ]
    },
    {
      id: 'a12', level: 3, title: 'The Kindness Talent', titleFa: 'استعداد مهربانی', emoji: '🌟', theme: 'مهربانی و ارزش خود', series: null, minutes: 5,
      lesson: 'خودت را با دیگران مقایسه نکن؛ هر کس استعداد خودش را دارد و مهربانی هم یک استعداد بزرگ است.',
      sentences: [
        'Ten-year-old Kamran felt that he was not good at anything.',
        'His sister was a fast runner. His friend drew wonderful pictures. His cousin sang beautifully.',
        'One day, a new boy named Hugo joined his class. Hugo could not speak the language well.',
        'Some children laughed at his accent. Kamran saw that Hugo was sad.',
        'He sat next to him and said, “It is okay. I will help you.”',
        'Every day, Kamran taught him new words and showed him the school.',
        'Hugo felt safe. He began to smile and make friends.',
        'In art class, Hugo painted a picture for Kamran. It showed two boys walking under a bright sun.',
        '“You are kind,” Hugo wrote under the picture. “Kindness is your talent.”',
        'Kamran looked at the words for a long time. He had never thought of kindness as a talent.',
        'He realized that we do not all have the same gift, and that is fine.',
        'He learned to stop comparing himself with others and to use his own gift every day: being kind to people.'
      ],
      fa: [
        'کامران ده‌ساله حس می‌کرد در هیچ کاری خوب نیست.',
        'خواهرش دونده سریعی بود. دوستش نقاشی‌های فوق‌العاده می‌کشید. پسرخاله‌اش زیبا آواز می‌خواند.',
        'یک روز، پسری تازه به اسم هوگو به کلاسشان آمد. هوگو زبان را خوب صحبت نمی‌کرد.',
        'بعضی بچه‌ها به لهجه‌اش خندیدند. کامران دید که هوگو ناراحت است.',
        'کنارش نشست و گفت: «اشکالی ندارد. من کمکت می‌کنم.»',
        'هر روز، کلمه‌های تازه به او یاد می‌داد و مدرسه را نشانش می‌داد.',
        'هوگو احساس امنیت کرد. لبخند زدن و دوست پیدا کردن را شروع کرد.',
        'در کلاس هنر، هوگو برای کامران نقاشی کشید. دو پسر را زیر خورشیدی درخشان نشان می‌داد.',
        'هوگو زیر نقاشی نوشت: «تو مهربانی. مهربانی استعداد توست.»',
        'کامران مدت زیادی به آن جمله نگاه کرد. هرگز فکر نکرده بود که مهربانی هم یک استعداد است.',
        'فهمید که همه ما استعداد یکسانی نداریم و این اشکالی ندارد.',
        'یاد گرفت خودش را با دیگران مقایسه نکند و هر روز استعداد خودش را به کار ببرد: مهربان بودن با مردم.'
      ],
      vocab: [
        { w: 'compare', fa: 'مقایسه کردن', emoji: '⚖️' },
        { w: 'kindness', fa: 'مهربانی', emoji: '💛' },
        { w: 'talent', fa: 'استعداد', emoji: '🌟' },
        { w: 'accent', fa: 'لهجه', emoji: '🗣️' },
        { w: 'realize', fa: 'فهمیدن / پی بردن', emoji: '💡' }
      ]
    }
  );
})();


/* ==== assets/js/data/stories-new-1.js ==== */
/* داستان‌های آموزنده تازه — بخش ۱: سطح آسان (e24 تا e43) */
(function () {
  'use strict';
  window.EA_DATA = window.EA_DATA || {};
  EA_DATA.stories = EA_DATA.stories || [];

  function S(id, level, title, titleFa, emoji, theme, minutes, lesson, sentences, fa, vocab) {
    EA_DATA.stories.push({
      id: id, level: level, title: title, titleFa: titleFa, emoji: emoji,
      theme: theme, series: null, minutes: minutes, lesson: lesson,
      sentences: sentences, fa: fa,
      vocab: vocab.map(function (v) { return { w: v[0], fa: v[1], emoji: v[2] }; })
    });
  }

  S('e24', 1, 'The Lost Button', 'دکمه گم‌شده', '🧥', 'مسئولیت وسایل', 2,
    'از وسایلت خوب مراقبت کن و اگر مشکلی پیش آمد، خودت آن را درست کن.',
    ['Lina wears her red coat to school.', 'One button is loose on the coat.', 'At lunch, the button falls on the floor.', 'Lina sees it and picks it up.', 'She asks her teacher for a needle and thread.', 'She sews the button on by herself.', 'Now her coat is safe, and Lina is proud.'],
    ['لینا پالتوی قرمزش را به مدرسه می‌پوشد.', 'یک دکمه پالتو شل است.', 'در وقت ناهار، دکمه روی زمین می‌افتد.', 'لینا آن را می‌بیند و برمی‌دارد.', 'از معلمش سوزن و نخ می‌خواهد.', 'دکمه را خودش می‌دوزد.', 'حالا پالتویش سالم است و لینا به خودش افتخار می‌کند.'],
    [['button', 'دکمه', '🔘'], ['coat', 'پالتو', '🧥'], ['loose', 'شل', '🪢'], ['sew', 'دوختن', '🧵']]);

  S('e25', 1, 'Sharing the Swing', 'تقسیم تاب', '🛝', 'نوبت و بخشندگی', 2,
    'نوبت دادن و شریک شدن، لذت بازی را بیشتر می‌کند.',
    ['Mina runs to the swing in the park.', 'She swings high and laughs.', 'Then she sees a small boy watching.', 'He waits and looks sad.', 'Mina jumps off the swing.', '“It is your turn now,” she says.', 'The boy smiles and swings. Mina feels happy too.'],
    ['مینا در پارک به سمت تاب می‌دود.', 'بلند تاب می‌خورد و می‌خندد.', 'بعد پسر کوچکی را می‌بیند که نگاه می‌کند.', 'او منتظر است و غمگین به نظر می‌رسد.', 'مینا از تاب پایین می‌پرد.', 'می‌گوید: «حالا نوبت توست.»', 'پسر لبخند می‌زند و تاب می‌خورد. مینا هم خوشحال می‌شود.'],
    [['swing', 'تاب', '🛝'], ['turn', 'نوبت', '🔁'], ['wait', 'منتظر ماندن', '⏳'], ['share', 'شریک شدن', '🤝']]);

  S('e26', 1, 'The Thank-You Note', 'کارت تشکر', '💌', 'قدردانی', 2,
    'یک تشکر کوچک می‌تواند دل دیگران را شاد کند.',
    ['Mrs. Green helps Ali find his lost hat.', 'Ali says thank you, but he wants to do more.', 'He draws a card with a bright sun.', 'He writes “Thank you” on it.', 'He gives the card to Mrs. Green.', 'She puts it on her desk and smiles every day.'],
    ['خانم گرین به علی کمک می‌کند کلاهش را پیدا کند.', 'علی تشکر می‌کند، ولی می‌خواهد کار بیشتری بکند.', 'کارتی با یک خورشید روشن می‌کشد.', 'روی آن می‌نویسد «متشکرم».', 'کارت را به خانم گرین می‌دهد.', 'او کارت را روی میزش می‌گذارد و هر روز لبخند می‌زند.'],
    [['thank', 'تشکر کردن', '🙏'], ['card', 'کارت', '💌'], ['draw', 'نقاشی کشیدن', '🎨'], ['smile', 'لبخند زدن', '😊']]);

  S('e27', 1, 'The Sleepy Sunflower', 'آفتابگردان خواب‌آلود', '🌻', 'صبر و مراقبت', 2,
    'صبر و مراقبت نتیجه می‌دهد؛ رشد کردن زمان می‌خواهد.',
    ['Tom plants a seed in a pot.', 'Every morning he waters it.', 'Days pass. He sees only soil.', '“It will never grow,” says Tom.', 'His mom says, “Be patient. Keep caring for it.”', 'One morning a green shoot appears.', 'At last, a big yellow flower opens.'],
    ['تام دانه‌ای در گلدان می‌کارد.', 'هر صبح به آن آب می‌دهد.', 'روزها می‌گذرد. فقط خاک می‌بیند.', 'تام می‌گوید: «هرگز رشد نمی‌کند.»', 'مامانش می‌گوید: «صبر کن. به مراقبتش ادامه بده.»', 'یک صبح جوانه سبزی پیدا می‌شود.', 'بالاخره گل زرد بزرگی باز می‌شود.'],
    [['seed', 'دانه', '🌱'], ['soil', 'خاک', '🟤'], ['patient', 'صبر', '⏳'], ['flower', 'گل', '🌻']]);

  S('e28', 1, 'The Broken Pencil', 'مداد شکسته', '✏️', 'کمک خواستن', 2,
    'کمک خواستن کار درست و شجاعانه‌ای است.',
    ['Sara is drawing a cat.', 'Her pencil breaks in the middle.', 'She feels worried and wants to cry.', 'Then she takes a deep breath.', 'She asks her friend Omar for help.', 'Omar gives her a sharp pencil.', 'Sara finishes her cat and says thank you.'],
    ['سارا در حال کشیدن گربه است.', 'مدادش از وسط می‌شکند.', 'نگران می‌شود و دلش می‌خواهد گریه کند.', 'بعد نفس عمیقی می‌کشد.', 'از دوستش عمر کمک می‌خواهد.', 'عمر مداد تیزی به او می‌دهد.', 'سارا گربه‌اش را تمام می‌کند و تشکر می‌کند.'],
    [['pencil', 'مداد', '✏️'], ['break', 'شکستن', '💔'], ['help', 'کمک', '🤝'], ['sharp', 'تیز', '📌']]);

  S('e29', 1, 'The Brave Little Ant', 'مورچه کوچک شجاع', '🐜', 'تلاش و همکاری', 2,
    'تلاش کردن و کمک خواستن، کارهای سخت را آسان می‌کند.',
    ['A little ant finds a big crumb.', 'She tries to lift it, but it is too heavy.', 'She tries again and again.', 'She calls her friends for help.', 'Five ants push the crumb together.', 'Slowly, the crumb moves to their home.', 'The little ant learns that trying and asking for help works.'],
    ['مورچه کوچکی یک خرده نان بزرگ پیدا می‌کند.', 'سعی می‌کند بلندش کند، ولی خیلی سنگین است.', 'دوباره و دوباره تلاش می‌کند.', 'دوستانش را برای کمک صدا می‌زند.', 'پنج مورچه با هم خرده نان را هل می‌دهند.', 'آهسته، خرده نان به خانه‌شان می‌رسد.', 'مورچه کوچک یاد می‌گیرد که تلاش و کمک خواستن جواب می‌دهد.'],
    [['ant', 'مورچه', '🐜'], ['lift', 'بلند کردن', '🏋️'], ['heavy', 'سنگین', '🪨'], ['together', 'با هم', '🤝']]);

  S('e30', 1, 'The Empty Seat', 'صندلی خالی', '🪑', 'مهربانی با تازه‌واردها', 2,
    'یک دعوت کوچک می‌تواند تنهایی را به دوستی تبدیل کند.',
    ['A new girl named Hana comes to the class.', 'She stands near the door and looks down.', 'The children are busy with their games.', 'A boy named Reza sees her.', 'He points to the empty seat next to him.', '“Come and sit here,” he says with a smile.', 'Hana sits down and soon they are friends.'],
    ['دختر تازه‌ای به اسم هانا به کلاس می‌آید.', 'نزدیک در می‌ایستد و به پایین نگاه می‌کند.', 'بچه‌ها سرگرم بازی‌هایشان هستند.', 'پسری به اسم رضا او را می‌بیند.', 'به صندلی خالی کنار خودش اشاره می‌کند.', 'با لبخند می‌گوید: «بیا اینجا بنشین.»', 'هانا می‌نشیند و به‌زودی دوست می‌شوند.'],
    [['seat', 'صندلی', '🪑'], ['empty', 'خالی', '⬜'], ['new', 'تازه', '🆕'], ['invite', 'دعوت کردن', '💌']]);

  S('e31', 1, 'The Secret Candy', 'آب‌نبات مخفی', '🍬', 'راست‌گویی', 2,
    'راست گفتن از پنهان کردن کار اشتباه بهتر است.',
    ['Nima sees a box of candy on the shelf.', 'Nobody is in the room.', 'He takes one candy and hides it.', 'His mother asks, “Did you take a candy?”', 'Nima feels bad in his heart.', '“Yes, I did,” he says quietly.', 'His mother says, “You can have one candy, but always tell the truth.”'],
    ['نیما جعبه آب‌نبات را روی قفسه می‌بیند.', 'هیچ‌کس در اتاق نیست.', 'یک آب‌نبات برمی‌دارد و پنهان می‌کند.', 'مادرش می‌پرسد: «آب‌نبات برداشتی؟»', 'نیما در دلش احساس بدی دارد.', 'آهسته می‌گوید: «بله، برداشتم.»', 'مادرش می‌گوید: «می‌توانی یک آب‌نبات بخوری، ولی همیشه راست بگو.»'],
    [['candy', 'آب‌نبات', '🍬'], ['shelf', 'قفسه', '🗄️'], ['hide', 'پنهان کردن', '🙈'], ['truth', 'حقیقت', '💬']]);

  S('e32', 1, 'The Muddy Shoes', 'کفش‌های گلی', '👟', 'مسئولیت و نظافت', 2,
    'هر کاری که می‌کنیم نتیجه دارد؛ مسئولیت نتیجه‌اش را بپذیریم.',
    ['Omid plays football in the rain.', 'His shoes become very muddy.', 'He walks into the house and makes marks on the floor.', 'His father sees the marks.', 'Omid says sorry and brings a cloth.', 'He cleans the floor with his father.', 'Now he always cleans his shoes at the door.'],
    ['امید زیر باران فوتبال بازی می‌کند.', 'کفش‌هایش خیلی گلی می‌شوند.', 'وارد خانه می‌شود و روی زمین لکه می‌گذارد.', 'پدرش لکه‌ها را می‌بیند.', 'امید عذرخواهی می‌کند و دستمالی می‌آورد.', 'با پدرش زمین را تمیز می‌کند.', 'حالا همیشه کفش‌هایش را دم در تمیز می‌کند.'],
    [['shoes', 'کفش‌ها', '👟'], ['muddy', 'گلی', '🟫'], ['floor', 'زمین', '🧹'], ['clean', 'تمیز کردن', '🧼']]);

  S('e33', 1, 'The Singing Frogs', 'قورباغه‌های آوازخوان', '🐸', 'گوش دادن', 2,
    'گوش دادن به دیگران و با هم بودن قشنگ‌تر است.',
    ['At night, many frogs sing by the pond.', 'One frog sings louder than all the others.', 'The other frogs stop singing and listen to him.', '“You have a lovely voice,” they say.', 'The loud frog feels proud and sings softer.', 'Now all the frogs sing together.', 'The pond sounds like a happy song.'],
    ['شب‌ها قورباغه‌های زیادی کنار برکه آواز می‌خوانند.', 'یک قورباغه بلندتر از بقیه می‌خواند.', 'بقیه ساکت می‌شوند و به او گوش می‌دهند.', 'می‌گویند: «صدای قشنگی داری.»', 'قورباغه بلند احساس غرور می‌کند و آهسته‌تر می‌خواند.', 'حالا همه قورباغه‌ها با هم آواز می‌خوانند.', 'صدای برکه مثل یک آهنگ شاد است.'],
    [['frog', 'قورباغه', '🐸'], ['sing', 'آواز خواندن', '🎵'], ['listen', 'گوش دادن', '👂'], ['pond', 'برکه', '🪷']]);

  S('e34', 1, 'The Scared Shadow', 'سایه ترسناک', '🌑', 'شجاعت', 2,
    'با نگاه کردن به ترس، خیلی از ترس‌ها کوچک می‌شوند.',
    ['At night, Kian sees a big shadow on his wall.', 'He feels scared and hides under the blanket.', 'He wants his mother to come.', 'Then he takes a small light and looks again.', 'The shadow is just his teddy bear.', 'Kian laughs and goes back to sleep.'],
    ['شب، کیان سایه بزرگی روی دیوارش می‌بیند.', 'می‌ترسد و زیر پتو قایم می‌شود.', 'می‌خواهد مادرش بیاید.', 'بعد چراغ کوچکی برمی‌دارد و دوباره نگاه می‌کند.', 'سایه فقط خرس عروسکی خودش است.', 'کیان می‌خندد و دوباره می‌خوابد.'],
    [['shadow', 'سایه', '🌑'], ['scared', 'ترسیده', '😨'], ['blanket', 'پتو', '🛌'], ['brave', 'شجاع', '🦁']]);

  S('e35', 1, 'The Last Cookie', 'آخرین کلوچه', '🍪', 'تقسیم کردن', 2,
    'شریک شدن با دیگران شادی را دو برابر می‌کند.',
    ['Maryam finds one cookie in the jar.', 'She is hungry and wants it all.', 'Then she sees her little brother looking at the jar.', 'She breaks the cookie into two pieces.', 'She gives the bigger piece to her brother.', 'He smiles and shares his milk with her.', 'Both feel happy.'],
    ['مریم یک کلوچه در ظرف پیدا می‌کند.', 'گرسنه است و همه‌اش را می‌خواهد.', 'بعد برادر کوچکش را می‌بیند که به ظرف نگاه می‌کند.', 'کلوچه را به دو تکه می‌شکند.', 'تکه بزرگ‌تر را به برادرش می‌دهد.', 'او لبخند می‌زند و شیرش را با او تقسیم می‌کند.', 'هر دو خوشحال می‌شوند.'],
    [['cookie', 'کلوچه', '🍪'], ['hungry', 'گرسنه', '😋'], ['piece', 'تکه', '🧩'], ['share', 'تقسیم کردن', '🤝']]);

  S('e36', 1, 'The New Glasses', 'عینک جدید', '👓', 'پذیرش خود', 2,
    'هر چیزی که به ما کمک می‌کند ارزشمند است؛ از خودمان خجالت نکشیم.',
    ['Dara gets new glasses.', 'The children look at him at school.', 'He feels shy and hides them in his bag.', 'In class, he cannot see the board.', 'His teacher says, “Your glasses help you learn. They look nice on you.”', 'Dara puts them on and reads every word.', 'His friends say he looks smart.'],
    ['دارا عینک جدیدی می‌گیرد.', 'بچه‌ها در مدرسه به او نگاه می‌کنند.', 'خجالت می‌کشد و عینک را در کیفش پنهان می‌کند.', 'در کلاس نمی‌تواند تخته را ببیند.', 'معلمش می‌گوید: «عینکت به یادگیری کمک می‌کند. به تو می‌آید.»', 'دارا عینک را می‌زند و هر کلمه را می‌خواند.', 'دوستانش می‌گویند باهوش به نظر می‌رسد.'],
    [['glasses', 'عینک', '👓'], ['shy', 'خجالتی', '🙈'], ['board', 'تخته', '🖍️'], ['smart', 'باهوش', '🧠']]);

  S('e37', 1, 'The Slow Snail', 'حلزون آهسته', '🐌', 'صبر و پایداری', 2,
    'آهسته ولی پیوسته رفتن هم به هدف می‌رساند.',
    ['A small snail wants to reach a green leaf.', 'It moves very slowly on the ground.', 'A rabbit runs by and laughs.', '“You are too slow!” says the rabbit.', 'The snail keeps moving without stopping.', 'At last, the snail reaches the leaf and eats it.', 'Slow and steady also gets there.'],
    ['حلزون کوچکی می‌خواهد به برگ سبزی برسد.', 'خیلی آهسته روی زمین حرکت می‌کند.', 'خرگوشی از کنارش می‌دود و می‌خندد.', 'خرگوش می‌گوید: «تو خیلی کندی!»', 'حلزون بدون توقف به حرکت ادامه می‌دهد.', 'بالاخره به برگ می‌رسد و آن را می‌خورد.', 'آهسته و پیوسته هم آدم را به مقصد می‌رساند.'],
    [['snail', 'حلزون', '🐌'], ['slow', 'آهسته', '🐢'], ['leaf', 'برگ', '🍃'], ['steady', 'پیوسته', '📈']]);

  S('e38', 1, 'The Paper Boat', 'قایق کاغذی', '⛵', 'خلاقیت و یاد دادن', 2,
    'ساختن با دست و یاد دادن به دیگران لذت‌بخش است.',
    ['Amir folds a sheet of paper into a boat.', 'He takes it to the stream near his house.', 'The boat floats on the water.', 'The wind pushes it to the other side.', 'His friend says, “Can you make one for me?”', 'Amir shows him how to fold it.', 'Soon two boats sail together.'],
    ['امیر یک برگ کاغذ را به شکل قایق تا می‌کند.', 'آن را به جوی کوچک نزدیک خانه‌اش می‌برد.', 'قایق روی آب شناور می‌شود.', 'باد آن را به طرف دیگر می‌راند.', 'دوستش می‌گوید: «می‌توانی یکی برای من بسازی؟»', 'امیر به او یاد می‌دهد چطور تا کند.', 'به‌زودی دو قایق با هم حرکت می‌کنند.'],
    [['paper', 'کاغذ', '📄'], ['boat', 'قایق', '⛵'], ['float', 'شناور ماندن', '🌊'], ['fold', 'تا کردن', '📐']]);

  S('e39', 1, 'The Angry Bee', 'زنبور عصبانی', '🐝', 'آرام گرفتن', 2,
    'وقتی عصبانی هستیم، یک نفس عمیق کمک می‌کند راه بهتری پیدا کنیم.',
    ['Bella the bee is angry.', 'A big bird took her flower.', 'She buzzes loud and wants to sting.', 'Then she stops and takes a deep breath.', 'She finds a new flower with sweet juice.', 'Her anger goes away.', 'She feels calm and happy again.'],
    ['بلا زنبور عصبانی است.', 'پرنده بزرگی گلش را برده است.', 'بلند وزوز می‌کند و می‌خواهد نیش بزند.', 'بعد می‌ایستد و نفس عمیقی می‌کشد.', 'گل تازه‌ای با شیره شیرین پیدا می‌کند.', 'عصبانیتش از بین می‌رود.', 'دوباره آرام و خوشحال می‌شود.'],
    [['bee', 'زنبور', '🐝'], ['angry', 'عصبانی', '😠'], ['breath', 'نفس', '🌬️'], ['calm', 'آرام', '😌']]);

  S('e40', 1, 'The Little Lantern', 'فانوس کوچک', '🏮', 'امید و کمک', 2,
    'کمک کوچک ما هم برای دیگران بزرگ و ارزشمند است.',
    ['A small lantern stands by the road.', 'It shines only a little light.', 'A lost child walks by in the dark.', 'The lantern says, “Follow my light. I can help you.”', 'The child walks slowly and reaches home.', 'The lantern is small, but its light was enough.', 'Even a little help matters.'],
    ['فانوس کوچکی کنار جاده ایستاده است.', 'فقط نور کمی می‌دهد.', 'کودک گم‌شده‌ای در تاریکی از آنجا رد می‌شود.', 'فانوس می‌گوید: «دنبال نور من بیا. می‌توانم کمکت کنم.»', 'کودک آهسته راه می‌رود و به خانه می‌رسد.', 'فانوس کوچک است، ولی نورش کافی بود.', 'حتی کمک کوچک هم مهم است.'],
    [['lantern', 'فانوس', '🏮'], ['light', 'نور', '💡'], ['dark', 'تاریکی', '🌑'], ['road', 'جاده', '🛣️']]);

  S('e41', 1, 'The Missing Sock', 'جوراب گم‌شده', '🧦', 'نظم و ترتیب', 2,
    'هر وسیله جای خودش را دارد؛ مرتب بودن وقت را ذخیره می‌کند.',
    ['Reza cannot find his favorite sock.', 'He looks under the bed and in the drawer.', 'His sister finds it behind the chair.', '“Please put your clothes in the right place,” she says.', 'Reza folds his socks and puts them in the drawer.', 'Next morning, he finds both socks fast.'],
    ['رضا جوراب مورد علاقه‌اش را پیدا نمی‌کند.', 'زیر تخت و داخل کشو را نگاه می‌کند.', 'خواهرش آن را پشت صندلی پیدا می‌کند.', 'می‌گوید: «لطفاً لباس‌هایت را جای درست بگذار.»', 'رضا جوراب‌هایش را تا می‌کند و در کشو می‌گذارد.', 'صبح بعد، هر دو جوراب را سریع پیدا می‌کند.'],
    [['sock', 'جوراب', '🧦'], ['drawer', 'کشو', '🗄️'], ['tidy', 'مرتب', '🧹'], ['place', 'جا', '📍']]);

  S('e42', 1, 'The Blue Bicycle', 'دوچرخه آبی', '🚲', 'قرض دادن با مسئولیت', 2,
    'وسیله‌های خود را با مسئولیت قرض بدهیم و مراقبشان باشیم.',
    ['Navid has a blue bicycle.', 'His friend Saeed wants to ride it.', 'Navid says, “Yes, but please be careful.”', 'Saeed rides slowly and brings it back clean.', 'He says, “Thank you. It is a great bike.”', 'Navid is happy he shared.', 'They ride together in the park.'],
    ['نوید یک دوچرخه آبی دارد.', 'دوستش سعید می‌خواهد با آن رکاب بزند.', 'نوید می‌گوید: «بله، ولی لطفاً مراقب باش.»', 'سعید آهسته می‌راند و آن را تمیز برمی‌گرداند.', 'می‌گوید: «ممنون. دوچرخه عالی‌ای است.»', 'نوید از اینکه دوچرخه‌اش را شریک شد خوشحال است.', 'با هم در پارک رکاب می‌زنند.'],
    [['bicycle', 'دوچرخه', '🚲'], ['careful', 'مراقب', '⚠️'], ['ride', 'رکاب زدن / سوار شدن', '🚴'], ['return', 'برگرداندن', '↩️']]);

  S('e43', 1, 'The Snowy Morning', 'صبح برفی', '❄️', 'کمک به همسایه', 2,
    'کمک به همسایه، روز سرد را گرم می‌کند.',
    ['It snows all night.', 'In the morning, the path is white and deep.', 'Old Mrs. Brown cannot walk to her gate.', 'Sara and her father take two shovels.', 'They clean the snow in front of her house.', 'Mrs. Brown brings them warm milk.', 'The cold morning becomes warm with kindness.'],
    ['تمام شب برف می‌بارد.', 'صبح، راه سفید و عمیق است.', 'خانم براون پیر نمی‌تواند تا در حیاط راه برود.', 'سارا و پدرش دو بیل برمی‌دارند.', 'برف جلوی خانه او را پارو می‌کنند.', 'خانم براون برایشان شیر گرم می‌آورد.', 'صبح سرد با مهربانی گرم می‌شود.'],
    [['snow', 'برف', '❄️'], ['shovel', 'بیل', '⛏️'], ['neighbor', 'همسایه', '🏘️'], ['kindness', 'مهربانی', '💚']]);
})();


/* ==== assets/js/data/stories-new-2.js ==== */
/* داستان‌های آموزنده تازه — بخش ۲: سطح آسان (e44 تا e53) و سطح متوسط (m13 تا m22) */
(function () {
  'use strict';
  window.EA_DATA = window.EA_DATA || {};
  EA_DATA.stories = EA_DATA.stories || [];

  function S(id, level, title, titleFa, emoji, theme, minutes, lesson, sentences, fa, vocab) {
    EA_DATA.stories.push({
      id: id, level: level, title: title, titleFa: titleFa, emoji: emoji,
      theme: theme, series: null, minutes: minutes, lesson: lesson,
      sentences: sentences, fa: fa,
      vocab: vocab.map(function (v) { return { w: v[0], fa: v[1], emoji: v[2] }; })
    });
  }

  S('e44', 1, 'A Bowl for the Cat', 'کاسه‌ای برای گربه', '🥛', 'مهربانی با حیوانات', 2,
    'مهربانی با حیوانات کوچک، دل ما را هم شاد می‌کند.',
    ['A thin gray cat sits by the school gate.', 'The children walk by and do not see it.', 'Sara stops and looks at the cat.', 'It looks hungry and tired.', 'Sara brings a bowl of milk from home.', 'The cat drinks and purrs softly.', 'Now the cat waits for Sara every morning.'],
    ['گربه خاکی‌رنگ لاغری کنار در مدرسه می‌نشیند.', 'بچه‌ها رد می‌شوند و او را نمی‌بینند.', 'سارا می‌ایستد و به گربه نگاه می‌کند.', 'گرسنه و خسته به نظر می‌رسد.', 'سارا از خانه کاسه‌ای شیر می‌آورد.', 'گربه شیر می‌خورد و نرم خرخر می‌کند.', 'حالا گربه هر صبح منتظر سارا می‌ماند.'],
    [['cat', 'گربه', '🐈'], ['hungry', 'گرسنه', '😋'], ['bowl', 'کاسه', '🥣'], ['kind', 'مهربان', '💚']]);

  S('e45', 1, 'The Wrong Bus', 'اتوبوس اشتباه', '🚌', 'راهنمایی خواستن', 2,
    'وقتی راه را نمی‌دانیم، پرسیدن نشانه هوشمندی است.',
    ['Sam gets on a bus after school.', 'He wants to go to the library.', 'But the bus turns left, not right.', 'Sam feels scared for a moment.', 'Then he walks to the driver and asks, “Does this bus go to the library?”', 'The driver smiles and says, “No, but I can show you where to get off.”', 'Sam gets off at the right stop and walks to the library.'],
    ['سام بعد از مدرسه سوار اتوبوس می‌شود.', 'می‌خواهد به کتابخانه برود.', 'ولی اتوبوس به چپ می‌پیچد، نه به راست.', 'سام لحظه‌ای می‌ترسد.', 'بعد به راننده می‌رود و می‌پرسد: «این اتوبوس به کتابخانه می‌رود؟»', 'راننده لبخند می‌زند و می‌گوید: «نه، ولی نشانت می‌دهم کجا پیاده شوی.»', 'سام در ایستگاه درست پیاده می‌شود و به کتابخانه می‌رود.'],
    [['bus', 'اتوبوس', '🚌'], ['driver', 'راننده', '🧑‍✈️'], ['wrong', 'اشتباه', '❌'], ['ask', 'پرسیدن', '❓']]);

  S('e46', 1, 'The Painted Wall', 'دیوار نقاشی‌شده', '🎨', 'خلاقیت و اجازه گرفتن', 2,
    'خلاقیت خوب است، ولی باید جایی نقاشی کنیم که اجازه داریم.',
    ['Nora loves to draw.', 'One day she draws a big sun on the white wall.', 'Her mother sees it and looks surprised.', 'Nora thinks she is in trouble.', 'Her mother says, “Your sun is pretty, but we do not draw on walls. Draw on this paper.”', 'Nora draws the sun again on paper.', 'Her mother hangs it on the wall with tape.'],
    ['نورا عاشق نقاشی کشیدن است.', 'یک روز خورشید بزرگی روی دیوار سفید می‌کشد.', 'مادرش آن را می‌بیند و تعجب می‌کند.', 'نورا فکر می‌کند دردسر شده است.', 'مادرش می‌گوید: «خورشیدت قشنگ است، ولی روی دیوار نقاشی نمی‌کشیم. روی این کاغذ بکش.»', 'نورا دوباره خورشید را روی کاغذ می‌کشد.', 'مادرش آن را با چسب نواری به دیوار می‌زند.'],
    [['wall', 'دیوار', '🧱'], ['sun', 'خورشید', '☀️'], ['paper', 'کاغذ', '📄'], ['pretty', 'قشنگ', '💐']]);

  S('e47', 1, 'The Quiet Library', 'کتابخانه ساکت', '📚', 'رعایت قانون', 2,
    'رعایت قانون‌های مکان‌های عمومی به همه کمک می‌کند.',
    ['Adam goes to the library with his friend.', 'They want to find books about space.', 'Adam is excited and talks very loud.', 'A woman says, “Please be quiet. People are reading.”', 'Adam feels shy and says sorry.', 'He whispers to his friend and finds a space book.', 'Now he always speaks softly in the library.'],
    ['آدم با دوستش به کتابخانه می‌رود.', 'می‌خواهند کتاب‌هایی درباره فضا پیدا کنند.', 'آدم هیجان‌زده است و خیلی بلند حرف می‌زند.', 'زنی می‌گوید: «لطفاً ساکت باش. مردم دارند کتاب می‌خوانند.»', 'آدم خجالت می‌کشد و عذرخواهی می‌کند.', 'آهسته با دوستش حرف می‌زند و کتاب فضا را پیدا می‌کند.', 'حالا همیشه در کتابخانه آهسته حرف می‌زند.'],
    [['library', 'کتابخانه', '📚'], ['quiet', 'ساکت', '🤫'], ['loud', 'بلند', '📢'], ['whisper', 'آهسته حرف زدن', '🗣️']]);

  S('e48', 1, 'The Little Helper', 'کمک‌کننده کوچک', '🧺', 'همکاری در خانه', 2,
    'هر عضو خانواده می‌تواند با کارهای کوچک کمک کند.',
    ['Mom is cleaning the house.', 'She looks tired.', 'Ali wants to help her.', 'He puts his toys in the box and folds his shirt.', 'His little sister puts the books on the shelf.', 'Mom smiles and says, “Thank you, my little helpers!”', 'Then they all sit and drink juice together.'],
    ['مامان در حال تمیز کردن خانه است.', 'خسته به نظر می‌رسد.', 'علی می‌خواهد به او کمک کند.', 'اسباب‌بازی‌هایش را در جعبه می‌گذارد و پیراهنش را تا می‌کند.', 'خواهر کوچکش کتاب‌ها را روی قفسه می‌چیند.', 'مامان لبخند می‌زند و می‌گوید: «ممنون، کمک‌کننده‌های کوچک من!»', 'بعد همه با هم می‌نشینند و آبمیوه می‌نوشند.'],
    [['help', 'کمک کردن', '🤝'], ['clean', 'تمیز کردن', '🧹'], ['tired', 'خسته', '😴'], ['family', 'خانواده', '👨‍👩‍👧‍👦']]);

  S('e49', 1, 'The Shiny Coin', 'سکه براق', '🪙', 'امانت‌داری', 2,
    'چیزی که مال ما نیست را باید به صاحبش برگردانیم.',
    ['Karla finds a shiny coin on the school stairs.', 'She wants to buy a candy with it.', 'Then she sees a boy looking in his pockets.', 'He looks sad and says, “I lost my lunch money.”', 'Karla holds out the coin and asks, “Is this yours?”', 'The boy smiles and says, “Yes! Thank you!”', 'Karla has no candy, but her heart feels full.'],
    ['کارلا سکه براقی روی پله‌های مدرسه پیدا می‌کند.', 'می‌خواهد با آن آب‌نبات بخرد.', 'بعد پسری را می‌بیند که در جیب‌هایش را نگاه می‌کند.', 'او غمگین است و می‌گوید: «پول ناهارم را گم کردم.»', 'کارلا سکه را جلو می‌گیرد و می‌پرسد: «این مال توست؟»', 'پسر لبخند می‌زند و می‌گوید: «بله! ممنون!»', 'کارلا آب‌نبات نگرفت، ولی دلش پر از شادی شد.'],
    [['coin', 'سکه', '🪙'], ['find', 'پیدا کردن', '🔍'], ['pocket', 'جیب', '👖'], ['return', 'برگرداندن', '↩️']]);

  S('e50', 1, 'The Tall Tower', 'برج بلند', '🧱', 'همکاری', 2,
    'کار گروهی چند برابر بهتر از تنها کار کردن است.',
    ['Four children build a tower with blocks.', 'The tower falls down twice.', 'One child wants to give up.', '“Wait! Let us do it together,” says another.', 'Two children hold the bottom, and two put blocks on top.', 'Slowly, the tower grows tall.', 'They cheer and clap for each other.'],
    ['چهار بچه با بلوک‌ها برج می‌سازند.', 'برج دو بار می‌افتد.', 'یکی از بچه‌ها می‌خواهد رها کند.', 'دیگری می‌گوید: «صبر کن! بیا با هم انجامش دهیم.»', 'دو نفر پایین را نگه می‌دارند و دو نفر بالن‌ها را روی آن می‌گذارند.', 'آهسته، برج بلند می‌شود.', 'هورا می‌کشند و برای هم دست می‌زنند.'],
    [['tower', 'برج', '🗼'], ['block', 'بلوک', '🧱'], ['build', 'ساختن', '🏗️'], ['team', 'گروه', '👥']]);

  S('e51', 1, 'The Scared Kitten', 'بچه‌گربه ترسیده', '🐱', 'مهربانی و آرامش', 2,
    'با آرامش و مهربانی می‌توانیم ترس را از دل دیگران برداریم.',
    ['A tiny kitten hides under a car.', 'A boy finds it and speaks softly.', '“Do not be scared. I want to help you.”', 'He puts a little milk in a dish.', 'The kitten comes out little by little.', 'It drinks the milk and follows the boy home.', 'The boy gives it a warm bed and a name.'],
    ['بچه‌گربه کوچکی زیر ماشین قایم شده است.', 'پسری او را پیدا می‌کند و آهسته حرف می‌زند.', '«نترس. می‌خواهم کمکت کنم.»', 'کمی شیر در ظرف می‌ریزد.', 'بچه‌گربه ذره‌ذره بیرون می‌آید.', 'شیر را می‌خورد و دنبال پسر به خانه می‌رود.', 'پسر برایش تخت گرم و یک اسم انتخاب می‌کند.'],
    [['kitten', 'بچه‌گربه', '🐱'], ['hide', 'قایم شدن', '🫣'], ['softly', 'آهسته و نرم', '🪶'], ['care', 'مراقبت', '💚']]);

  S('e52', 1, 'The Green Lunchbox', 'جعبه ناهار سبز', '🥗', 'غذای سالم و اسراف نکردن', 2,
    'غذای سالم به بدن انرژی می‌دهد و نباید آن را دور بریزیم.',
    ['Mina opens her lunchbox at school.', 'Inside are an apple, bread and cheese.', 'Her friend Leo has chips and candy.', 'Leo says, “I do not like my lunch. I want to throw it away.”', 'Mina says, “Wait! Food is not waste. My mom says healthy food helps us run and think.”', 'Leo tries his sandwich and likes it.', 'They share the apple and play happily.'],
    ['مینا جعبه ناهارش را در مدرسه باز می‌کند.', 'داخلش سیب، نان و پنیر است.', 'دوستش لئو چیپس و شکلات دارد.', 'لئو می‌گوید: «ناهارم را دوست ندارم. می‌خواهم دورش بریزم.»', 'مینا می‌گوید: «صبر کن! غذا نباید هدر شود. مامانم می‌گوید غذای سالم به دویدن و فکر کردن کمک می‌کند.»', 'لئو ساندویچش را امتحان می‌کند و خوشش می‌آید.', 'سیب را تقسیم می‌کنند و شاد بازی می‌کنند.'],
    [['lunchbox', 'جعبه ناهار', '🍱'], ['healthy', 'سالم', '🥗'], ['waste', 'هدر دادن', '🚮'], ['share', 'تقسیم کردن', '🍎']]);

  S('e53', 1, 'The Sad Friend', 'دوست غمگین', '👂', 'همدلی', 2,
    'گاهی بهترین کمک به دوست این است که با دقت به حرف‌هایش گوش بدهیم.',
    ['Sina sits alone on the bench.', 'His ball is lost and he looks sad.', 'Lily sits next to him.', 'She does not say, “It is only a ball.”', 'She asks, “Do you want to talk about it?”', 'Sina tells her about his favorite ball.', 'After talking, Sina feels better. Lily holds his hand.'],
    ['سینا تنها روی نیمکت نشسته است.', 'توپش گم شده و غمگین به نظر می‌رسد.', 'لیلی کنارش می‌نشیند.', 'نمی‌گوید: «مهم نیست، فقط یک توپ است.»', 'می‌پرسد: «می‌خواهی درباره‌اش حرف بزنی؟»', 'سینا درباره توپ مورد علاقه‌اش به او می‌گوید.', 'بعد از حرف زدن، حال سینا بهتر می‌شود. لیلی دستش را می‌گیرد.'],
    [['sad', 'غمگین', '😢'], ['listen', 'گوش دادن', '👂'], ['friend', 'دوست', '🤝'], ['feel', 'احساس کردن', '💗']]);

  S('m13', 2, 'The Two Pencils', 'دو مداد', '🖍️', 'مقایسه نکردن', 3,
    'هر کس توانایی خودش را دارد؛ خودمان را با دیگران مقایسه نکنیم.',
    ['Two pencils sit in the same box.', 'The red pencil is long and bright.', 'The blue pencil is short and old.', 'Every day the blue pencil says, “I am not good enough.”', 'One day, the boy needs to draw a thin line.', 'The long red pencil makes a thick mark, but the short blue pencil draws a neat, fine line.', 'The boy smiles and says, “You are just right for this job.”', 'The blue pencil learns that being different is not being less.'],
    ['دو مداد در یک جعبه هستند.', 'مداد قرمز بلند و روشن است.', 'مداد آبی کوتاه و کهنه است.', 'هر روز مداد آبی می‌گوید: «به اندازه کافی خوب نیستم.»', 'یک روز پسر باید خط نازکی بکشد.', 'مداد قرمز بلند خط ضخیمی می‌کشد، ولی مداد آبی کوتاه خط نازک و مرتبی می‌کشد.', 'پسر لبخند می‌زند و می‌گوید: «تو دقیقاً برای این کار مناسبتی.»', 'مداد آبی یاد می‌گیرد که متفاوت بودن یعنی کم‌ارزش نبودن.'],
    [['pencil', 'مداد', '✏️'], ['long', 'بلند', '📏'], ['short', 'کوتاه', '📐'], ['different', 'متفاوت', '🌈']]);

  S('m14', 2, 'The Team Captain’s Choice', 'انتخاب کاپیتان تیم', '⚽', 'کار تیمی', 3,
    'یک رهبر خوب به همه اعضای تیم فرصت بازی می‌دهد.',
    ['Ali is the captain of the school football team.', 'His best friend Sam is a fast player.', 'A new boy named Omid is slower, but he tries hard every day.', 'In the last match, Ali must choose who plays.', 'He thinks, “Sam always plays. Omid has waited for weeks.”', 'Ali chooses Omid for the game.', 'Omid plays with all his heart and helps the team score.', 'After the game, Ali says, “Everyone on the team matters.”'],
    ['علی کاپیتان تیم فوتبال مدرسه است.', 'بهترین دوستش سام بازیکن سریعی است.', 'پسر تازه‌ای به اسم امید کندتر است، ولی هر روز سخت تلاش می‌کند.', 'در آخرین مسابقه، علی باید انتخاب کند چه کسی بازی کند.', 'با خودش فکر می‌کند: «سام همیشه بازی کرده. امید هفته‌ها منتظر مانده.»', 'علی امید را برای بازی انتخاب می‌کند.', 'امید با تمام وجود بازی می‌کند و به گل تیم کمک می‌کند.', 'بعد از بازی، علی می‌گوید: «همه اعضای تیم مهم‌اند.»'],
    [['captain', 'کاپیتان', '©️'], ['team', 'تیم', '⚽'], ['choose', 'انتخاب کردن', '✅'], ['matter', 'مهم بودن', '⭐']]);

  S('m15', 2, 'The Library Card', 'کارت کتابخانه', '📖', 'امانت و مسئولیت‌پذیری', 3,
    'امانت‌داری یعنی وسیله‌ای که می‌گیریم را سالم و به‌موقع برگردانیم.',
    ['Negin borrows a library book about whales.', 'She promises to return it on Friday.', 'On Wednesday, her little brother spills juice on the cover.', 'Negin feels worried and wants to hide the book.', 'Her father says, “A mistake is not the end. Let us fix it together.”', 'They wipe the cover and dry the pages.', 'On Friday, Negin tells the librarian what happened.', 'The librarian smiles and says, “Thank you for being honest and bringing it back.”'],
    ['نگین کتابی از کتابخانه درباره نهنگ‌ها امانت می‌گیرد.', 'قول می‌دهد جمعه برش گرداند.', 'چهارشنبه، برادر کوچکش آبمیوه روی جلد می‌ریزد.', 'نگین نگران می‌شود و می‌خواهد کتاب را پنهان کند.', 'پدرش می‌گوید: «اشتباه پایان کار نیست. بیا با هم درستش کنیم.»', 'جلد را پاک می‌کنند و صفحه‌ها را خشک می‌کنند.', 'جمعه، نگین ماجرا را به کتابدار می‌گوید.', 'کتابدار لبخند می‌زند و می‌گوید: «ممنون که راست گفتی و کتاب را برگرداندی.»'],
    [['borrow', 'امانت گرفتن', '📥'], ['return', 'برگرداندن', '↩️'], ['cover', 'جلد', '📕'], ['honest', 'راستگو', '💬']]);

  S('m16', 2, 'The Garden Visitor', 'مهمان باغچه', '🐿️', 'حل اختلاف با گفت‌وگو', 3,
    'به جای دعوا و قهر، با حرف زدن می‌توانیم راه‌حل پیدا کنیم.',
    ['Lena grows tomatoes in her small garden.', 'Every morning, a squirrel comes and eats one tomato.', 'Lena gets angry and wants to chase it away.', 'Her mother says, “First, watch it. Maybe it is hungry.”', 'Lena sees the squirrel hide food for its babies under the tree.', 'She leaves a few old carrots near the fence every day.', 'The squirrel eats the carrots and leaves the tomatoes alone.', 'Lena learns that understanding is better than anger.'],
    ['لنا در باغچه کوچکش گوجه می‌کارد.', 'هر صبح سنجابی می‌آید و یک گوجه می‌خورد.', 'لنا عصبانی می‌شود و می‌خواهد دورش کند.', 'مادرش می‌گوید: «اول تماشایش کن. شاید گرسنه است.»', 'لنا می‌بیند سنجاب زیر درخت برای بچه‌هایش غذا پنهان می‌کند.', 'هر روز چند هویج کهنه کنار حصار می‌گذارد.', 'سنجاب هویج‌ها را می‌خورد و گوجه‌ها را رها می‌کند.', 'لنا یاد می‌گیرد که درک کردن از عصبانیت بهتر است.'],
    [['garden', 'باغچه', '🌱'], ['squirrel', 'سنجاب', '🐿️'], ['hungry', 'گرسنه', '😋'], ['understand', 'درک کردن', '💡']]);

  S('m17', 2, 'The Homework Club', 'باشگاه تکلیف', '📚', 'همکاری در یادگیری', 3,
    'یاد دادن به دیگران، یادگیری خودمان را هم قوی‌تر می‌کند.',
    ['Four friends study together after school.', 'Lila is good at math, but she is weak in English.', 'Kian loves English spelling, but numbers confuse him.', 'One day, Lila says, “Let us help each other.”', 'Lila explains math problems with small drawings.', 'Kian teaches Lila how to break long words into sounds.', 'Weeks later, both of them get better scores.', 'They learn that sharing knowledge helps everyone grow.'],
    ['چهار دوست بعد از مدرسه با هم درس می‌خوانند.', 'لیلا در ریاضی خوب است، ولی در انگلیسی ضعیف.', 'کیان املا را دوست دارد، ولی اعداد او را گیج می‌کنند.', 'یک روز لیلا می‌گوید: «بیایید به هم کمک کنیم.»', 'لیلا مسئله‌های ریاضی را با شکل‌های کوچک توضیح می‌دهد.', 'کیان به لیلا یاد می‌دهد کلمه‌های بلند را به صداها تقسیم کند.', 'هفته‌ها بعد، هر دو نمره بهتری می‌گیرند.', 'یاد می‌گیرند که تقسیم دانش به همه کمک می‌کند رشد کنند.'],
    [['study', 'درس خواندن', '📖'], ['math', 'ریاضی', '🔢'], ['explain', 'توضیح دادن', '🗣️'], ['knowledge', 'دانش', '🧠']]);

  S('m18', 2, 'The New Neighbor', 'همسایه تازه', '🏡', 'کمک و مهربانی', 3,
    'کمک به تازه‌واردها باعث می‌شود جا افتادن برایشان راحت‌تر شود.',
    ['A new family moves into the house next door.', 'Their boy, Kamal, stands alone in the yard.', 'He does not know the children in the street.', 'He tries to say hello, but he feels shy.', 'Sara and her brother walk to the fence with a ball.', '“Do you want to play with us?” asks Sara.', 'Kamal smiles and runs to join them.', 'Soon he knows everyone in the street and calls it home.'],
    ['خانواده تازه‌ای به خانه کناری می‌آیند.', 'پسرشان کمال تنها در حیاط می‌ایستد.', 'بچه‌های کوچه را نمی‌شناسد.', 'می‌خواهد سلام کند، ولی خجالت می‌کشد.', 'سارا و برادرش با یک توپ به سمت حصار می‌آیند.', 'سارا می‌پرسد: «می‌خواهی با ما بازی کنی؟»', 'کمال لبخند می‌زند و می‌دود تا به آن‌ها بپیوندد.', 'به‌زودی همه کوچه را می‌شناسد و آن را خانه خودش می‌داند.'],
    [['neighbor', 'همسایه', '🏘️'], ['move', 'اسباب‌کشی کردن', '📦'], ['join', 'پیوستن', '🤝'], ['welcome', 'خوش‌آمد گویی', '👋']]);

  S('m19', 2, 'The Paper Airplane Contest', 'مسابقه هواپیمای کاغذی', '✈️', 'تلاش و پذیرش باخت', 3,
    'باختن عیب نیست؛ مهم این است که تلاش کنیم و از آن یاد بگیریم.',
    ['The class has a paper airplane contest.', 'Each child folds one plane and throws it.', 'Ramin makes a big plane with bright colors.', 'He throws it hard, but it turns and falls.', 'His friend Leila made a simple, thin plane.', 'Her plane flies to the end of the hall and wins the game.', 'Ramin feels sad for a moment.', 'Then he asks Leila, “Can you teach me how to fold it?”', 'They practice together, and Ramin smiles again.'],
    ['کلاس مسابقه هواپیمای کاغذی دارد.', 'هر بچه یک هواپیما تا می‌کند و پرتاب می‌کند.', 'رامین هواپیمای بزرگی با رنگ‌های روشن می‌سازد.', 'با قدرت پرتش می‌کند، ولی می‌پیچد و می‌افتد.', 'دوستش لیلا هواپیمای ساده و باریکی ساخته.', 'هواپیمایش تا آخر راهرو پرواز می‌کند و برنده می‌شود.', 'رامین لحظه‌ای ناراحت می‌شود.', 'بعد از لیلا می‌پرسد: «می‌توانی یادم بدهی چطور تا کنم؟»', 'با هم تمرین می‌کنند و رامین دوباره لبخند می‌زند.'],
    [['contest', 'مسابقه', '🏁'], ['airplane', 'هواپیما', '✈️'], ['throw', 'پرتاب کردن', '🤾'], ['practice', 'تمرین کردن', '🔁']]);

  S('m20', 2, 'The Missing Homework', 'تکلیف گم‌شده', '📝', 'صداقت و مسئولیت', 3,
    'بهانه آوردن آسان است، ولی راست گفتن و جبران کردن باعث اعتماد می‌شود.',
    ['Tara forgot to do her homework last night.', 'At school, her teacher asks for the notebook.', 'Tara says, “My dog ate it.” But that is not true.', 'Her teacher looks at her quietly.', 'Tara feels bad inside and says, “I am sorry. I forgot to do it.”', 'The teacher says, “Thank you for telling the truth. Bring it tomorrow.”', 'Tara does her homework carefully that night.', 'The next day, she gives it to her teacher with a smile.'],
    ['تارا شب قبل تکلیفش را انجام نداده است.', 'در مدرسه معلم دفتر را می‌خواهد.', 'تارا می‌گوید: «سگم آن را خورد.» ولی این راست نیست.', 'معلم آرام به او نگاه می‌کند.', 'تارا در دلش احساس بدی دارد و می‌گوید: «متأسفم. یادم رفت انجامش دهم.»', 'معلم می‌گوید: «ممنون که راست گفتی. فردا بیاور.»', 'تارا آن شب تکلیفش را با دقت انجام می‌دهد.', 'روز بعد با لبخند آن را به معلمش می‌دهد.'],
    [['homework', 'تکلیف', '📝'], ['forget', 'فراموش کردن', '🌀'], ['truth', 'راستی', '💬'], ['sorry', 'متأسف', '🙇']]);

  S('m21', 2, 'The Rainy Match', 'مسابقه بارانی', '🌧️', 'تلاش و ادامه دادن', 3,
    'شرایط سخت نباید باعث شود زود تسلیم شویم.',
    ['The school football match starts under a gray sky.', 'Halfway through, heavy rain begins.', 'The ground becomes muddy and the ball is hard to kick.', 'The other team scores first.', 'Some players say, “Let us stop. It is too hard.”', 'But the goalkeeper says, “We came to play. Let us try until the end.”', 'The children keep running in the rain.', 'In the last minute, they score a goal and laugh with joy.'],
    ['مسابقه فوتبال مدرسه زیر آسمان خاکستری شروع می‌شود.', 'در میانه بازی باران شدید شروع می‌شود.', 'زمین گلی می‌شود و شوت زدن توپ سخت است.', 'تیم مقابل اول گل می‌زند.', 'بعضی بازیکنان می‌گویند: «بیایید رها کنیم. خیلی سخت است.»', 'ولی دروازه‌بان می‌گوید: «ما آمده‌ایم بازی کنیم. بیایید تا آخر تلاش کنیم.»', 'بچه‌ها زیر باران به دویدن ادامه می‌دهند.', 'در دقیقه آخر گل می‌زنند و از خوشحالی می‌خندند.'],
    [['rain', 'باران', '🌧️'], ['muddy', 'گلی', '🟫'], ['team', 'تیم', '👥'], ['try', 'تلاش کردن', '💪']]);

  S('m22', 2, 'The Old Man’s Chair', 'صندلی مرد پیر', '🪑', 'احترام به سالمندان', 3,
    'احترام به سالمندان و کمک به آن‌ها نشانه مهربانی و بزرگواری است.',
    ['An old man sits on a bench in the park every morning.', 'He likes to watch the birds and feed them bread.', 'One day, a strong wind blows his hat into a tree.', 'The old man tries to stand, but his legs hurt.', 'A boy named Behzad climbs the tree and brings the hat down.', 'The old man smiles and says, “You are very kind. Sit and feed the birds with me.”', 'Behzad sits next to him and listens to his stories.', 'They become good friends.'],
    ['مرد پیری هر صبح روی نیمکت پارک می‌نشیند.', 'دوست دارد پرنده‌ها را تماشا کند و به آن‌ها نان بدهد.', 'یک روز باد شدیدی کلاهش را به درخت می‌برد.', 'پیرمرد تلاش می‌کند بلند شود، ولی پاهایش درد می‌کند.', 'پسری به اسم بهزاد از درخت بالا می‌رود و کلاه را پایین می‌آورد.', 'پیرمرد لبخند می‌زند و می‌گوید: «خیلی مهربانی. بنشین و با من به پرنده‌ها نان بده.»', 'بهزاد کنارش می‌نشیند و به داستان‌هایش گوش می‌دهد.', 'دوستان خوبی می‌شوند.'],
    [['old', 'پیر', '👴'], ['hat', 'کلاه', '🎩'], ['kind', 'مهربان', '💚'], ['story', 'داستان', '📖']]);
})();


/* ==== assets/js/data/stories-new-3.js ==== */
/* داستان‌های آموزنده تازه — بخش ۳: سطح متوسط (m23 تا m32) */
(function () {
  'use strict';
  window.EA_DATA = window.EA_DATA || {};
  EA_DATA.stories = EA_DATA.stories || [];

  function S(id, level, title, titleFa, emoji, theme, minutes, lesson, sentences, fa, vocab) {
    EA_DATA.stories.push({
      id: id, level: level, title: title, titleFa: titleFa, emoji: emoji,
      theme: theme, series: null, minutes: minutes, lesson: lesson,
      sentences: sentences, fa: fa,
      vocab: vocab.map(function (v) { return { w: v[0], fa: v[1], emoji: v[2] }; })
    });
  }

  S('m23', 2, 'The Shared Umbrella', 'چتر مشترک', '☔', 'بخشندگی', 3,
    'وقتی چیزی داریم که دیگران به آن نیاز دارند، بخشیدنش شادی می‌آورد.',
    ['Rain starts just as the school bell rings.', 'Nora has a big yellow umbrella.', 'At the gate, she sees a small boy with no coat.', 'He holds his bag over his head and shivers.', 'Nora opens her umbrella and says, “Come under here.”', 'They walk together to his street.', 'Nora’s shoes get wet, but her heart feels warm.', 'The next day, the boy brings her a handmade card.'],
    ['باران همان لحظه‌ای شروع می‌شود که زنگ مدرسه می‌خورد.', 'نورا یک چتر بزرگ زرد دارد.', 'دم در، پسر کوچکی را بدون پالتو می‌بیند.', 'کیفش را روی سرش گرفته و می‌لرزد.', 'نورا چترش را باز می‌کند و می‌گوید: «بیا زیر اینجا.»', 'با هم تا کوچه او راه می‌روند.', 'کفش‌های نورا خیس می‌شود، ولی دلش گرم است.', 'روز بعد، پسر یک کارت دست‌ساز برایش می‌آورد.'],
    [['umbrella', 'چتر', '☔'], ['rain', 'باران', '🌧️'], ['share', 'شریک شدن', '🤝'], ['wet', 'خیس', '💦']]);

  S('m24', 2, 'The Broken Vase', 'گلدان شکسته', '🏺', 'مسئولیت‌پذیری', 3,
    'اشتباه کردن طبیعی است؛ مهم این است که مسئولیتش را بپذیریم و جبران کنیم.',
    ['Liam plays football in the living room.', 'His mother told him not to play inside.', 'The ball hits a blue vase and it falls.', 'The vase breaks into many pieces.', 'Liam feels afraid and wants to hide the pieces.', 'Then he remembers that hiding a mistake makes it bigger.', 'He tells his mother everything and helps sweep the floor.', 'His mother says, “I am sad about the vase, but I am proud of your honesty.”'],
    ['لیام در اتاق پذیرایی فوتبال بازی می‌کند.', 'مادرش به او گفته بود داخل خانه بازی نکند.', 'توپ به گلدان آبی می‌خورد و می‌افتد.', 'گلدان به تکه‌های زیادی می‌شکند.', 'لیام می‌ترسد و می‌خواهد تکه‌ها را پنهان کند.', 'بعد یادش می‌آید که پنهان کردن اشتباه آن را بزرگ‌تر می‌کند.', 'همه چیز را به مادرش می‌گوید و به جارو کردن کمک می‌کند.', 'مادرش می‌گوید: «برای گلدان ناراحتم، ولی به راستگویی‌ات افتخار می‌کنم.»'],
    [['vase', 'گلدان', '🏺'], ['break', 'شکستن', '💔'], ['mistake', 'اشتباه', '❌'], ['honesty', 'راست‌گویی', '💬']]);

  S('m25', 2, 'The Forest Cleanup', 'پاک‌سازی جنگل', '🌲', 'محیط زیست', 3,
    'تمیز نگه داشتن طبیعت وظیفه همه ماست.',
    ['On Saturday, a group of children walks into the forest.', 'They see plastic bags and cans on the path.', 'A squirrel runs past a pile of rubbish.', '“This is not a nice home for animals,” says Mina.', 'The children put gloves on and fill five big bags with rubbish.', 'An old man from the village sees them and brings cold water.', 'By noon, the path looks clean and green again.', 'Mina says, “Small hands can make a big change.”'],
    ['شنبه، گروهی از بچه‌ها به جنگل می‌روند.', 'کیسه‌های پلاستیکی و قوطی‌ها را روی مسیر می‌بینند.', 'سنجابی از کنار توده زباله می‌دود.', 'مینا می‌گوید: «این خانه خوبی برای حیوانات نیست.»', 'بچه‌ها دستکش می‌پوشند و پنج کیسه بزرگ را پر از زباله می‌کنند.', 'پیرمردی از روستا آن‌ها را می‌بیند و آب خنک می‌آورد.', 'تا ظهر، مسیر دوباره تمیز و سرسبز به نظر می‌رسد.', 'مینا می‌گوید: «دست‌های کوچک می‌توانند تغییر بزرگی بسازند.»'],
    [['forest', 'جنگل', '🌲'], ['clean', 'تمیز', '🧹'], ['rubbish', 'زباله', '🗑️'], ['nature', 'طبیعت', '🍃']]);

  S('m26', 2, 'The Fishing Lesson', 'درس ماهیگیری', '🎣', 'صبر', 3,
    'برای رسیدن به نتیجه خوب باید صبور بود و عجله نکرد.',
    ['Grandpa takes Hadi to the river to fish.', 'Hadi throws his line into the water and waits.', 'One minute passes. Then two. Nothing happens.', 'Hadi pulls the line out and says, “The fish are not here.”', 'Grandpa smiles. “Fishing is a quiet game. Sit still and watch the water.”', 'Hadi sits quietly and breathes slowly.', 'After a long time, the line moves. Hadi catches a small silver fish.', 'He looks at it happily and then lets it go back to the river.'],
    ['پدربزرگ هادی را برای ماهیگیری به رودخانه می‌برد.', 'هادی نخش را در آب می‌اندازد و منتظر می‌ماند.', 'یک دقیقه می‌گذرد. بعد دو دقیقه. هیچ اتفاقی نمی‌افتد.', 'هادی نخ را بیرون می‌کشد و می‌گوید: «ماهی‌ها اینجا نیستند.»', 'پدربزرگ لبخند می‌زند: «ماهیگیری بازی آرامی است. آرام بنشین و آب را تماشا کن.»', 'هادی آرام می‌نشیند و آهسته نفس می‌کشد.', 'بعد از مدتی، نخ تکان می‌خورد. هادی ماهی نقره‌ای کوچکی می‌گیرد.', 'با خوشحالی به آن نگاه می‌کند و بعد آن را به رودخانه برمی‌گرداند.'],
    [['fish', 'ماهیگیری کردن', '🎣'], ['river', 'رودخانه', '🏞️'], ['quiet', 'آرام', '🤫'], ['patient', 'صبور', '⏳']]);

  S('m27', 2, 'The Lost Map', 'نقشه گم‌شده', '🗺️', 'تصمیم درست', 3,
    'وقتی گم می‌شویم یا مشکلی داریم، راه‌حل درست را با فکر کردن پیدا کنیم.',
    ['Three friends go hiking in a green valley.', 'They carry a map to find a waterfall.', 'A strong wind blows the map out of Sara’s hand.', 'The map flies over a hill and disappears.', 'One friend wants to run after it in different directions.', 'Sara says, “Stop! If we get separated, we will be lost. Let us stay together and follow the river.”', 'They walk along the river and hear water falling.', 'Around the hill, they find the beautiful waterfall.'],
    ['سه دوست برای کوهپیمایی به دره سبزی می‌روند.', 'نقشه‌ای دارند تا آبشار را پیدا کنند.', 'باد شدیدی نقشه را از دست سارا بیرون می‌برد.', 'نقشه از روی تپه می‌گذرد و ناپدید می‌شود.', 'یکی از دوستان می‌خواهد در جهت‌های مختلف دنبالش بدود.', 'سارا می‌گوید: «بایستید! اگر از هم جدا شویم گم می‌شویم. بیایید با هم بمانیم و رودخانه را دنبال کنیم.»', 'در کنار رودخانه راه می‌روند و صدای ریختن آب را می‌شنوند.', 'پشت تپه، آبشار زیبا را پیدا می‌کنند.'],
    [['map', 'نقشه', '🗺️'], ['river', 'رودخانه', '🏞️'], ['together', 'با هم', '🤝'], ['follow', 'دنبال کردن', '👣']]);

  S('m28', 2, 'The Puppet Show', 'نمایش عروسکی', '🎭', 'همکاری و اعتماد', 3,
    'در کار گروهی، هر کس باید به نقش خود اعتماد کند و وظیفه‌اش را خوب انجام دهد.',
    ['The class prepares a puppet show for the school.', 'Rina makes the puppets, Omid writes the story, and Parsa moves the stage lights.', 'On the show day, Parsa feels nervous and forgets when to turn on the lights.', 'The dragon puppet stands in the dark.', 'Rina whispers from behind the curtain, “You can do it. We practiced this.”', 'Parsa takes a breath and turns the light on at the right time.', 'The children clap and laugh.', 'Parsa learns that friends can help us find our courage.'],
    ['کلاس برای مدرسه نمایش عروسکی آماده می‌کند.', 'رینا عروسک‌ها را می‌سازد، امید داستان را می‌نویسد و پارسا چراغ‌های صحنه را جابه‌جا می‌کند.', 'روز نمایش، پارسا استرس می‌گیرد و یادش می‌رود کِی چراغ را روشن کند.', 'عروسک اژدها در تاریکی می‌ماند.', 'رینا از پشت پرده آهسته می‌گوید: «می‌توانی. ما این را تمرین کرده‌ایم.»', 'پارسا نفس می‌کشد و در زمان درست چراغ را روشن می‌کند.', 'بچه‌ها دست می‌زنند و می‌خندند.', 'پارسا یاد می‌گیرد که دوستان به ما کمک می‌کنند جسارت‌مان را پیدا کنیم.'],
    [['puppet', 'عروسک نمایشی', '🎎'], ['stage', 'صحنه', '🎭'], ['nervous', 'مضطرب', '😬'], ['courage', 'جسارت', '🦁']]);

  S('m29', 2, 'The Little Reporter', 'خبرنگار کوچک', '📰', 'راستی در خبر', 3,
    'خبر درست را باید بررسی کرد؛ حرف‌های شنیده‌شده همیشه درست نیستند.',
    ['Sina writes a newspaper for his class.', 'One morning he hears that the school pool is closing.', 'He wants a big story, so he writes, “The pool is closing forever!”', 'The next day, the children are upset and his teacher looks worried.', 'Sina’s teacher says, “Did you ask the principal? A good reporter checks the facts first.”', 'Sina goes to the office and asks.', 'The principal says, “The pool is only closed for cleaning for two days.”', 'Sina writes the true story and learns to check facts before speaking.'],
    ['سینا برای کلاسش روزنامه می‌نویسد.', 'یک صبح می‌شنود که استخر مدرسه بسته می‌شود.', 'خبر بزرگی می‌خواهد، پس می‌نویسد: «استخر برای همیشه بسته شد!»', 'روز بعد، بچه‌ها ناراحت‌اند و معلمش نگران به نظر می‌رسد.', 'معلمش می‌گوید: «از مدیر پرسیدی؟ خبرنگار خوب اول درستی خبر را بررسی می‌کند.»', 'سینا به دفتر می‌رود و می‌پرسد.', 'مدیر می‌گوید: «استخر فقط دو روز برای تمیز شدن بسته است.»', 'سینا خبر درست را می‌نویسد و یاد می‌گیرد قبل از گفتن، درستی مطلب را بررسی کند.'],
    [['reporter', 'خبرنگار', '📰'], ['news', 'خبر', '📢'], ['check', 'بررسی کردن', '🔍'], ['true', 'درست', '✅']]);

  S('m30', 2, 'The Coin Jar', 'ظرف سکه‌ها', '🫙', 'پس‌انداز و برنامه‌ریزی', 3,
    'پول را می‌توان با صبر و برنامه‌ریزی برای هدف‌های بزرگ‌تر جمع کرد.',
    ['Reza wants a new drawing set from the shop.', 'It costs a lot, and he has only three coins.', 'His sister Maya has a big glass jar on her desk.', '“Every week, I put one coin in this jar,” she says.', 'Reza thinks, “If I save my lunch money a little each week, I can buy it later.”', 'He makes a paper chart and marks every coin he saves.', 'Some weeks he wants to spend it on candy, but he remembers his goal.', 'After two months, he counts his coins and smiles: “I have enough!”'],
    ['رضا یک جعبه نقاشی جدید از مغازه می‌خواهد.', 'قیمتش زیاد است و او فقط سه سکه دارد.', 'خواهرش مایا یک ظرف شیشه‌ای بزرگ روی میزش دارد.', 'می‌گوید: «هر هفته یک سکه در این ظرف می‌گذارم.»', 'رضا فکر می‌کند: «اگر هر هفته کمی از پول ناهارم را کنار بگذارم، بعداً می‌توانم بخرم.»', 'یک نمودار کاغذی درست می‌کند و هر سکه‌ای را که کنار می‌گذارد علامت می‌زند.', 'بعضی هفته‌ها دلش می‌خواهد پول را برای آب‌نبات خرج کند، ولی هدفش را به یاد می‌آورد.', 'بعد از دو ماه، سکه‌هایش را می‌شمارد و لبخند می‌زند: «به اندازه کافی دارم!»'],
    [['coin', 'سکه', '🪙'], ['save', 'پس‌انداز کردن', '🏦'], ['goal', 'هدف', '🎯'], ['enough', 'کافی', '✅']]);

  S('m31', 2, 'The Butterfly Garden', 'باغچه پروانه‌ها', '🦋', 'محافظت از طبیعت', 3,
    'با کاشتن گل و مراقبت از طبیعت، به زندگی پروانه‌ها و زنبورها کمک می‌کنیم.',
    ['Mina notices that very few butterflies come to her street.', 'There are no flowers, only gray walls and old boxes.', 'She asks her neighbors for a small piece of land near the school.', 'With her father, she plants lavender and daisies.', 'Every day after school, she waters the young plants and pulls weeds.', 'Weeks later, the first orange butterfly lands on a flower.', 'Then more butterflies and bees arrive.', 'The whole street looks brighter, and neighbors come outside to see the little garden.'],
    ['مینا متوجه می‌شود پروانه‌های کمی به کوچه‌شان می‌آیند.', 'گلی نیست، فقط دیوارهای خاکستری و جعبه‌های کهنه است.', 'از همسایه‌ها زمین کوچکی نزدیک مدرسه می‌خواهد.', 'با پدرش اسطوخودوس و گل مینا می‌کارد.', 'هر روز بعد از مدرسه به گیاهان جوان آب می‌دهد و علف‌های هرز را می‌کند.', 'هفته‌ها بعد، اولین پروانه نارنجی روی گلی می‌نشیند.', 'بعد پروانه‌ها و زنبورهای بیشتری می‌آیند.', 'تمام کوچه روشن‌تر می‌شود و همسایه‌ها برای دیدن باغچه کوچک بیرون می‌آیند.'],
    [['butterfly', 'پروانه', '🦋'], ['flower', 'گل', '🌸'], ['plant', 'کاشتن', '🌱'], ['neighbor', 'همسایه', '🏘️']]);

  S('m32', 2, 'The Fastest Rabbit', 'سریع‌ترین خرگوش', '🐇', 'فروتنی و غرور', 3,
    'غرور و مسخره کردن دیگران باعث می‌شود دوستانمان را از دست بدهیم.',
    ['A rabbit named Bolt loves to run.', 'He is faster than every animal in the meadow.', 'One day, he laughs at Tavi the turtle. “You walk like a rock!” he says.', 'Tavi feels hurt and walks away quietly.', 'Bolt runs alone every day, but nobody wants to race or play with him.', 'He sees other animals playing together and feels lonely.', 'He goes to Tavi and says, “I am sorry I laughed at you. You are a good friend.”', 'Tavi smiles, and Bolt learns that being kind is more important than being fast.'],
    ['خرگوشی به اسم بولت عاشق دویدن است.', 'از هر حیوانی در چمنزار سریع‌تر است.', 'یک روز به تاوی لاک‌پشت می‌خندد و می‌گوید: «مثل سنگ راه می‌روی!»', 'تاوی دلش می‌شکند و آرام می‌رود.', 'بولت هر روز تنها می‌دود، ولی هیچ‌کس نمی‌خواهد با او مسابقه بدهد یا بازی کند.', 'حیوانات دیگر را می‌بیند که با هم بازی می‌کنند و احساس تنهایی می‌کند.', 'پیش تاوی می‌رود و می‌گوید: «متأسفم که به تو خندیدم. تو دوست خوبی هستی.»', 'تاوی لبخند می‌زند و بولت یاد می‌گیرد که مهربان بودن از سریع بودن مهم‌تر است.'],
    [['rabbit', 'خرگوش', '🐇'], ['fast', 'سریع', '⚡'], ['lonely', 'تنها', '😔'], ['kind', 'مهربان', '💚']]);
})();


/* ==== assets/js/data/stories-new-4.js ==== */
/* داستان‌های آموزنده تازه — بخش ۴: سطح متوسط (m33 تا m40) و پیشرفته (a13 تا a14) */
(function () {
  'use strict';
  window.EA_DATA = window.EA_DATA || {};
  EA_DATA.stories = EA_DATA.stories || [];

  function S(id, level, title, titleFa, emoji, theme, minutes, lesson, sentences, fa, vocab) {
    EA_DATA.stories.push({
      id: id, level: level, title: title, titleFa: titleFa, emoji: emoji,
      theme: theme, series: null, minutes: minutes, lesson: lesson,
      sentences: sentences, fa: fa,
      vocab: vocab.map(function (v) { return { w: v[0], fa: v[1], emoji: v[2] }; })
    });
  }

  S('m33', 2, 'The Secret Keeper', 'رازدار', '🤫', 'رازداری و مرز آن', 3,
    'راز دوست را نگه دار، ولی اگر کسی در خطر باشد حتماً به یک بزرگ‌تر اعتماد کن.',
    ['Roya tells her friend Nina a secret about a birthday party.', 'Nina promises not to tell anyone.', 'Some friends ask Nina to tell them the secret.', 'Nina says, “It is not my secret to tell,” and keeps her promise.', 'A week later, Roya hurts her leg at school and tells Nina something important.', 'Nina sees that Roya needs help, so she calls the teacher.', 'Roya thanks Nina for being both a good secret keeper and a caring friend.'],
    ['رویا راز مهمانی تولد را به دوستش نینا می‌گوید.', 'نینا قول می‌دهد به کسی نگوید.', 'چند دوست از نینا می‌خواهند راز را بگوید.', 'نینا می‌گوید: «این راز من نیست که بگویم» و قولش را نگه می‌دارد.', 'یک هفته بعد، رویا در مدرسه پایش آسیب می‌بیند و چیز مهمی به نینا می‌گوید.', 'نینا می‌بیند رویا به کمک نیاز دارد، پس معلم را خبر می‌کند.', 'رویا از نینا تشکر می‌کند که هم رازدار خوبی بود و هم دوست دلسوزی.'],
    [['secret', 'راز', '🤫'], ['promise', 'قول', '🤞'], ['care', 'دلسوزی', '💚'], ['help', 'کمک', '🤝']]);

  S('m34', 2, 'The Science Fair', 'نمایشگاه علوم', '🔬', 'یادگیری از اشتباه', 3,
    'اشتباه در آزمایش پایان کار نیست؛ از آن یاد می‌گیریم و دوباره تلاش می‌کنیم.',
    ['Sara grows two bean plants for the science fair.', 'She gives one plant too much water and the other too little.', 'Both plants look weak on the day before the fair.', 'She wants to hide them and give up.', 'Her teacher says, “A scientist writes down what went wrong and tries again.”', 'Sara checks her notes, waters both plants with the right amount, and adds a clear chart to her board.', 'At the fair, she explains her mistake proudly.', 'The judges say, “Learning from a mistake is real science.”'],
    ['سارا برای نمایشگاه علوم دو گیاه لوبیا می‌کارد.', 'به یکی خیلی آب می‌دهد و به دیگری خیلی کم.', 'هر دو گیاه روز قبل از نمایشگاه ضعیف به نظر می‌رسند.', 'می‌خواهد پنهانشان کند و رها کند.', 'معلمش می‌گوید: «دانشمند می‌نویسد چه چیزی اشتباه شد و دوباره امتحان می‌کند.»', 'سارا یادداشت‌هایش را بررسی می‌کند، به هر دو گیاه آبِ اندازه می‌دهد و نمودار واضحی به تابلو اضافه می‌کند.', 'در نمایشگاه، با افتخار اشتباهش را توضیح می‌دهد.', 'داوران می‌گویند: «یاد گرفتن از اشتباه، علم واقعی است.»'],
    [['plant', 'گیاه', '🌱'], ['water', 'آب دادن', '💧'], ['mistake', 'اشتباه', '❌'], ['science', 'علم', '🔬']]);

  S('m35', 2, 'The Fire Drill', 'تمرین آتش‌نشانی', '🚨', 'آمادگی و آرامش', 3,
    'تمرین کردن کارهای درست در شرایط سخت، به ما آرامش می‌دهد.',
    ['A loud bell rings during class.', 'The teacher says, “This is a fire drill. Walk calmly to the yard.”', 'Some children run and push, and one girl drops her bag.', 'The teacher says, “Do not run. Help others stay calm.”', 'The children line up quietly and walk outside.', 'In the yard, the teacher counts every child and smiles.', 'A month later, a small fire starts in the kitchen and everyone leaves the building safely.', 'The principal says, “Today you were brave because you practiced.”'],
    ['زنگ بلندی در کلاس به صدا درمی‌آید.', 'معلم می‌گوید: «این تمرین آتش‌نشانی است. آرام به حیاط بروید.»', 'چند بچه می‌دوند و هل می‌دهند و دختری کیفش را می‌اندازد.', 'معلم می‌گوید: «ندوید. به دیگران کمک کنید آرام بمانند.»', 'بچه‌ها آرام صف می‌کشند و بیرون می‌روند.', 'در حیاط، معلم همه بچه‌ها را می‌شمارد و لبخند می‌زند.', 'یک ماه بعد، آتش کوچکی در آشپزخانه شروع می‌شود و همه سالم از ساختمان بیرون می‌روند.', 'مدیر می‌گوید: «امروز شجاع بودید، چون تمرین کرده بودید.»'],
    [['bell', 'زنگ', '🔔'], ['calm', 'آرام', '😌'], ['line', 'صف', '🚶'], ['safe', 'سالم / امن', '🛟']]);

  S('m36', 2, 'The Stray Dog', 'سگ سرگردان', '🐕', 'مسئولیت حیوان', 3,
    'نگهداری از حیوان فقط بازی نیست؛ مسئولیت و مراقبت روزانه می‌خواهد.',
    ['A thin dog waits behind the bakery every day.', 'Omid gives it bread and names it Biscuit.', 'He wants to take Biscuit home, but his mother says, “A dog needs food, walks and a warm place every day. Are you ready for that?”', 'Omid writes a list of jobs and promises to do them.', 'Every morning he fills the water bowl and walks Biscuit before school.', 'At first he feels tired, but Biscuit’s happy tail wakes him up.', 'His family makes a small warm bed near the door.', 'Omid learns that love is not just a feeling; it is work you do every day.'],
    ['سگ لاغری هر روز پشت نانوایی منتظر می‌ماند.', 'امید به او نان می‌دهد و اسمش را بیسکویت می‌گذارد.', 'می‌خواهد بیسکویت را به خانه ببرد، ولی مادرش می‌گوید: «سگ هر روز غذا، گردش و جای گرم لازم دارد. برای این کار آماده‌ای؟»', 'امید فهرستی از کارها می‌نویسد و قول می‌دهد انجامشان دهد.', 'هر صبح کاسه آب را پر می‌کند و قبل از مدرسه بیسکویت را گردش می‌برد.', 'اول خسته می‌شود، ولی دم شاد بیسکویت بیدارش می‌کند.', 'خانواده‌اش تخت کوچک گرمی نزدیک در می‌گذارند.', 'امید یاد می‌گیرد که عشق فقط حس نیست؛ کاری است که هر روز انجام می‌دهی.'],
    [['dog', 'سگ', '🐕'], ['care', 'مراقبت', '💚'], ['responsibility', 'مسئولیت', '📋'], ['every', 'هر', '📅']]);

  S('m37', 2, 'The Birthday Gift', 'هدیه تولد', '🎁', 'سخاوت', 3,
    'شریک شدن داشته‌ها با کسی که نیاز دارد، ارزش هدیه را بیشتر می‌کند.',
    ['Maryam gets a beautiful pencil case for her birthday.', 'At school, a new boy named Elias has no pencil case.', 'He keeps his pencils in a paper bag.', 'Maryam loves her new case and wants to keep it for herself.', 'Then she remembers how happy a gift made her feel.', 'She puts half of her pencils in a small cloth bag and gives it to Elias with a smile.', 'Elias’s eyes shine. “Now I have a real case!” he says.', 'Maryam feels that sharing her gift made her birthday even better.'],
    ['مریم برای تولدش جامدادی زیبایی می‌گیرد.', 'در مدرسه، پسر تازه‌ای به اسم الیاس جامدادی ندارد.', 'مدادهایش را در کیسه کاغذی نگه می‌دارد.', 'مریم جامدادی نو را دوست دارد و می‌خواهد برای خودش بماند.', 'بعد یادش می‌آید که هدیه چقدر خوشحالش کرده بود.', 'نیمی از مدادهایش را در کیسه پارچه‌ای کوچکی می‌گذارد و با لبخند به الیاس می‌دهد.', 'چشمان الیاس برق می‌زند. می‌گوید: «حالا یک جامدادی واقعی دارم!»', 'مریم حس می‌کند که شریک شدن هدیه‌اش تولدش را حتی بهتر کرد.'],
    [['gift', 'هدیه', '🎁'], ['pencil case', 'جامدادی', '🖊️'], ['share', 'شریک شدن', '🤝'], ['happy', 'خوشحال', '😊']]);

  S('m38', 2, 'The Watering Plan', 'برنامه آب دادن', '🪴', 'برنامه‌ریزی و نوبت', 3,
    'کارهای خانه با برنامه و تقسیم مسئولیت بهتر انجام می‌شوند.',
    ['Nima and Parisa have five flower pots on the balcony.', 'Both children love the flowers, but both forget to water them.', 'One hot day, the leaves hang down sadly.', 'Their father says, “A plant cannot remind you. You need a plan.”', 'They make a colorful chart together.', 'Nima waters on even days, and Parisa waters on odd days.', 'Each one puts a small stone in a cup after watering.', 'Soon every pot has shiny green leaves and bright flowers.'],
    ['نیما و پریسا پنج گلدان گل روی بالکن دارند.', 'هر دو بچه گل‌ها را دوست دارند، ولی هر دو آب دادن را فراموش می‌کنند.', 'یک روز داغ، برگ‌ها با ناراحتی آویزان می‌شوند.', 'پدرشان می‌گوید: «گیاه نمی‌تواند به شما یادآوری کند. به برنامه نیاز دارید.»', 'با هم نمودار رنگی درست می‌کنند.', 'نیما روزهای زوج آب می‌دهد و پریسا روزهای فرد.', 'هر کدام بعد از آب دادن سنگ کوچکی در فنجانی می‌اندازد.', 'به‌زودی هر گلدان برگ‌های سبز براق و گل‌های روشن دارد.'],
    [['plant', 'گیاه', '🪴'], ['water', 'آب دادن', '💧'], ['plan', 'برنامه', '🗓️'], ['together', 'با هم', '🤝']]);

  S('m39', 2, 'The Spelling Bee', 'مسابقه هجی', '🏆', 'تلاش و میدان دادن به خود', 3,
    'با تمرین و آرامش می‌توانیم بر ترس خود غلبه کنیم.',
    ['The class chooses Neda for the spelling bee.', 'Neda is afraid of speaking in front of everyone.', 'She tells her teacher, “I cannot do it. I will forget the letters.”', 'Her teacher says, “Practice a little every day, and take a slow breath before you spell.”', 'Neda practices with her mother after dinner.', 'On the contest day, she spells the first word and makes a small mistake.', 'She takes a breath and spells the next word correctly.', 'She does not win first place, but she wins courage.'],
    ['کلاس ندا را برای مسابقه هجی انتخاب می‌کند.', 'ندا از حرف زدن جلوی همه می‌ترسد.', 'به معلمش می‌گوید: «نمی‌توانم. حروف را فراموش می‌کنم.»', 'معلمش می‌گوید: «هر روز کمی تمرین کن و قبل از هجی کردن آرام نفس بکش.»', 'ندا بعد از شام با مادرش تمرین می‌کند.', 'روز مسابقه، کلمه اول را هجی می‌کند و اشتباه کوچکی دارد.', 'نفس می‌کشد و کلمه بعدی را درست هجی می‌کند.', 'جای اول نمی‌شود، ولی شجاعت را می‌برد.'],
    [['spell', 'هجی کردن', '🔤'], ['brave', 'شجاع', '🦁'], ['practice', 'تمرین کردن', '🔁'], ['breath', 'نفس', '🌬️']]);

  S('m40', 2, 'The Boy with a Cane', 'پسر با عصا', '🦯', 'همدلی در عمل', 3,
    'کمک واقعی یعنی بپرسیم دیگران چه لازم دارند، نه اینکه همه کارها را به جای آن‌ها انجام دهیم.',
    ['Arman breaks his leg and comes to school with a cane.', 'His friends want to carry everything for him.', 'They take his bag, his coat and even his pencil.', 'Arman smiles, but he looks a little sad.', 'He says, “I can hold my pencil myself. Can you just open the heavy door for me?”', 'His friends understand and help only where he needs it.', 'At lunch, Arman sits with them and tells a funny joke.', 'They all learn that respect means asking before helping.'],
    ['آرمان پایش می‌شکند و با عصا به مدرسه می‌آید.', 'دوستانش می‌خواهند همه چیز را برایش حمل کنند.', 'کیف، پالتو و حتی مدادش را می‌گیرند.', 'آرمان لبخند می‌زند، ولی کمی ناراحت به نظر می‌رسد.', 'می‌گوید: «مدادم را خودم می‌توانم بگیرم. فقط می‌توانید در سنگین را برایم باز کنید؟»', 'دوستانش می‌فهمند و فقط جایی که لازم دارد کمک می‌کنند.', 'وقت ناهار، آرمان کنارشان می‌نشیند و جوک خنده‌داری تعریف می‌کند.', 'همه یاد می‌گیرند که احترام یعنی قبل از کمک کردن بپرسیم.'],
    [['cane', 'عصا', '🦯'], ['help', 'کمک کردن', '🤝'], ['respect', 'احترام', '🙏'], ['ask', 'پرسیدن', '❓']]);

  S('a13', 3, 'The Time Capsule', 'کپسول زمان', '⏳', 'برنامه‌ریزی برای آینده', 4,
    'کارهای کوچک امروز ما آینده را می‌سازند؛ برای آینده فکر و برنامه‌ریزی کنیم.',
    ['The students of Class Six decide to bury a time capsule.', 'Each child writes a letter to their future self and draws a small picture.', 'Nadia wants to write only about a big party, but her teacher asks, “What will you do this year that your future self will thank you for?”', 'Nadia thinks for a long time and writes about reading ten books and helping her little brother learn to read.', 'The children also put a seed, a coin and a calendar in the box.', 'They bury it under the old oak tree and mark the spot with a blue stone.', 'Ten years later, Nadia returns to the school and finds the box.', 'She reads her letter and smiles, because she kept her promise and became the person her younger self dreamed of.'],
    ['دانش‌آموزان کلاس ششم تصمیم می‌گیرند کپسول زمان را دفن کنند.', 'هر بچه برای خودِ آینده‌اش نامه‌ای می‌نویسد و نقاشی کوچکی می‌کشد.', 'نادیا فقط می‌خواهد درباره یک مهمانی بزرگ بنویسد، ولی معلمش می‌پرسد: «امسال چه کاری می‌کنی که آینده‌ات از تو تشکر کند؟»', 'نادیا مدت زیادی فکر می‌کند و درباره خواندن ده کتاب و کمک به برادر کوچکش برای خواندن می‌نویسد.', 'بچه‌ها دانه‌ای، سکه‌ای و تقویمی هم در جعبه می‌گذارند.', 'جعبه را زیر درخت بلوط قدیمی دفن می‌کنند و جا را با سنگی آبی علامت می‌زنند.', 'ده سال بعد، نادیا به مدرسه برمی‌گردد و جعبه را پیدا می‌کند.', 'نامه‌اش را می‌خواند و لبخند می‌زند، چون قولش را نگه داشته و همان کسی شده که خودِ کوچک‌ترش آرزو داشت.'],
    [['future', 'آینده', '🔮'], ['letter', 'نامه', '✉️'], ['promise', 'قول', '🤞'], ['seed', 'دانه', '🌱']]);

  S('a14', 3, 'The Impossible Puzzle', 'پازل غیرممکن', '🧩', 'پشتکار و تفکر', 4,
    'کارهای بزرگ با صبر، نظم و تغییر روش درست انجام می‌شوند، نه با رها کردن.',
    ['Sami gets a huge puzzle with five hundred pieces for his birthday.', 'He spreads the pieces on the floor and tries to build it in one afternoon.', 'By evening, he has only the edge finished.', '“This is impossible,” he says, and pushes the box under his bed.', 'The next day, his grandfather sits beside him and says, “Do not look at the whole picture. Choose one small part and look for its colors.”', 'They sort the pieces into groups of blue sky, green trees and red roofs.', 'Every evening, Sami adds a few pieces, and the picture slowly grows.', 'On the last night, he puts the final piece in place and laughs with joy.'],
    ['سامی برای تولدش یک پازل بزرگ با پانصد تکه می‌گیرد.', 'تکه‌ها را روی زمین می‌ریزد و می‌خواهد در یک بعدازظهر جمعش کند.', 'تا شب فقط لبه‌ها را درست کرده است.', 'می‌گوید: «این غیرممکن است» و جعبه را زیر تختش می‌راند.', 'روز بعد، پدربزرگش کنارش می‌نشیند و می‌گوید: «به کل تصویر نگاه نکن. یک بخش کوچک انتخاب کن و رنگ‌هایش را پیدا کن.»', 'تکه‌ها را به گروه‌هایی از آسمان آبی، درختان سبز و سقف‌های قرمز تقسیم می‌کنند.', 'هر شب سامی چند تکه اضافه می‌کند و تصویر آهسته رشد می‌کند.', 'شب آخر، آخرین تکه را سر جایش می‌گذارد و از خوشحالی می‌خندد.'],
    [['puzzle', 'پازل', '🧩'], ['piece', 'تکه', '🧩'], ['patience', 'صبر', '⏳'], ['picture', 'تصویر', '🖼️']]);
})();


/* ==== assets/js/data/stories-new-5.js ==== */
/* داستان‌های آموزنده تازه — بخش ۵: سطح پیشرفته (a15 تا a24) */
(function () {
  'use strict';
  window.EA_DATA = window.EA_DATA || {};
  EA_DATA.stories = EA_DATA.stories || [];

  function S(id, level, title, titleFa, emoji, theme, minutes, lesson, sentences, fa, vocab) {
    EA_DATA.stories.push({
      id: id, level: level, title: title, titleFa: titleFa, emoji: emoji,
      theme: theme, series: null, minutes: minutes, lesson: lesson,
      sentences: sentences, fa: fa,
      vocab: vocab.map(function (v) { return { w: v[0], fa: v[1], emoji: v[2] }; })
    });
  }

  S('a15', 3, 'The Mountain Signpost', 'تابلوی مسیر کوه', '🪧', 'اندیشه و تصمیم‌گیری', 4,
    'وقتی نشانه‌ها گمراه‌کننده‌اند، با فکر کردن و پرسیدن می‌توانیم راه درست را پیدا کنیم.',
    ['Three hikers reach a crossroads on the mountain.', 'The old signpost has fallen, and its arrows point in wrong directions.', 'One hiker wants to follow the widest path because it looks easy.', 'Another points to a narrow path with fresh footprints and a cool breeze.', 'The third hiker opens his map and checks the sun and the shape of the rocks.', '“The wide path goes away from the lake,” he says. “The narrow one matches the map.”', 'They choose the narrow path and reach the lake before sunset.', 'They learn that easy is not always right; careful thinking saves the day.'],
    ['سه کوهنورد به چهارراهی در کوه می‌رسند.', 'تابلوی قدیمی افتاده و فلش‌هایش جهت‌های اشتباه را نشان می‌دهند.', 'یکی می‌خواهد راه پهن را برود چون آسان به نظر می‌رسد.', 'دیگری به راه باریک با ردپای تازه و نسیم خنک اشاره می‌کند.', 'سومی نقشه‌اش را باز می‌کند و خورشید و شکل سنگ‌ها را بررسی می‌کند.', 'می‌گوید: «راه پهن از دریاچه دور می‌شود. راه باریک با نقشه جور است.»', 'راه باریک را انتخاب می‌کنند و قبل از غروب به دریاچه می‌رسند.', 'یاد می‌گیرند که آسان همیشه درست نیست؛ فکر کردن روز را نجات می‌دهد.'],
    [['signpost', 'تابلوی راهنما', '🪧'], ['path', 'مسیر', '🛤️'], ['map', 'نقشه', '🗺️'], ['choose', 'انتخاب کردن', '✅']]);

  S('a16', 3, 'The Judge’s Apprentice', 'شاگرد قاضی', '⚖️', 'عدالت و شنیدن هر دو طرف', 4,
    'برای قضاوت درست باید حرف هر دو طرف را با دقت بشنویم.',
    ['Two children bring an argument to the wise judge.', 'Ali says the bicycle belongs to him; Reza says it was a gift.', 'The judge asks his young apprentice, “What will you do first?”', 'The apprentice says, “I will ask who shouted louder.”', 'The judge shakes his head. “Loudness is not proof. Listen to both stories and look for facts.”', 'The apprentice listens carefully and finds an old photo of Ali with the bicycle and a letter from Reza’s uncle.', 'In the end, the truth becomes clear: the bike was lent, not given.', 'The apprentice learns that fairness begins with listening, not guessing.'],
    ['دو بچه دعوایشان را نزد قاضی دانا می‌آورند.', 'علی می‌گوید دوچرخه مال اوست؛ رضا می‌گوید هدیه بوده.', 'قاضی از شاگرد جوانش می‌پرسد: «اول چه کار می‌کنی؟»', 'شاگرد می‌گوید: «می‌پرسم چه کسی بلندتر داد زد.»', 'قاضی سرش را تکان می‌دهد: «بلند حرف زدن دلیل نیست. به هر دو قصه گوش کن و دنبال واقعیت بگرد.»', 'شاگرد با دقت گوش می‌دهد و عکس قدیمی علی با دوچرخه و نامه عموی رضا را پیدا می‌کند.', 'در پایان حقیقت روشن می‌شود: دوچرخه قرض داده شده بود، نه هدیه.', 'شاگرد یاد می‌گیرد که انصاف با گوش دادن شروع می‌شود، نه با حدس زدن.'],
    [['judge', 'قاضی', '👨‍⚖️'], ['fair', 'منصفانه', '⚖️'], ['listen', 'گوش دادن', '👂'], ['fact', 'واقعیت', '📌']]);

  S('a17', 3, 'The Sound of Silence', 'صدای سکوت', '🔇', 'تمرکز و آرامش ذهن', 4,
    'وقتی ذهن‌مان شلوغ است، کمی سکوت و تمرکز کمک می‌کند دوباره کارمان را خوب انجام دهیم.',
    ['Kian cannot focus on his math homework.', 'A clock ticks, a car passes, and his little sister sings in the next room.', 'He closes his book and says, “I cannot think with all this noise!”', 'His grandmother takes him to the garden and says, “Sit here for five minutes and just listen.”', 'At first, Kian hears only cars and birds.', 'Then he notices the wind in the leaves and his own slow breath.', 'His mind becomes quiet, like a clear pond.', 'He goes back inside and finishes his homework in half the time.'],
    ['کیان نمی‌تواند روی تکلیف ریاضی‌اش تمرکز کند.', 'ساعتی تیک‌تاک می‌کند، ماشینی رد می‌شود و خواهر کوچکش در اتاق کناری آواز می‌خواند.', 'کتابش را می‌بندد و می‌گوید: «با این همه سر و صدا نمی‌توانم فکر کنم!»', 'مادربزرگش او را به باغ می‌برد و می‌گوید: «پنج دقیقه اینجا بنشین و فقط گوش کن.»', 'اول کیان فقط ماشین‌ها و پرنده‌ها را می‌شنود.', 'بعد صدای باد در برگ‌ها و نفس آهسته خودش را متوجه می‌شود.', 'ذهنش آرام می‌شود، مثل برکه‌ای زلال.', 'برمی‌گردد داخل و تکلیفش را در نصف زمان تمام می‌کند.'],
    [['focus', 'تمرکز کردن', '🎯'], ['noise', 'سر و صدا', '🔊'], ['quiet', 'آرام / ساکت', '🤫'], ['breathe', 'نفس کشیدن', '🌬️']]);

  S('a18', 3, 'The Bridge Builders', 'پل‌سازها', '🌉', 'همکاری و وصل کردن دل‌ها', 4,
    'وقتی با هم کار کنیم، حتی دو گروه جدا هم می‌توانند به هم برسند.',
    ['Two villages sit on opposite sides of a wide river.', 'The people of the north grow apples; the people of the south make bread.', 'The river is deep, so crossing takes a whole day by boat.', 'One spring, the river rises and the boat breaks.', 'The children of both villages write a plan: “Let us build a bridge together.”', 'The north brings wood and the south brings stone.', 'Everyone helps, even the smallest children carry water for the workers.', 'When the bridge opens, the two villages share apples and bread and become one big family.'],
    ['دو روستا در دو طرف رودخانه پهنی قرار دارند.', 'مردم شمال سیب می‌کارند؛ مردم جنوب نان می‌پزند.', 'رودخانه عمیق است، پس عبور با قایق یک روز کامل طول می‌کشد.', 'یک بهار، آب بالا می‌آید و قایق می‌شکند.', 'بچه‌های هر دو روستا برنامه‌ای می‌نویسند: «بیایید با هم پل بسازیم.»', 'شمال چوب می‌آورد و جنوب سنگ.', 'همه کمک می‌کنند، حتی کوچک‌ترین بچه‌ها برای کارگران آب می‌برند.', 'وقتی پل باز می‌شود، دو روستا سیب و نان را تقسیم می‌کنند و یک خانواده بزرگ می‌شوند.'],
    [['bridge', 'پل', '🌉'], ['village', 'روستا', '🏘️'], ['together', 'با هم', '🤝'], ['share', 'تقسیم کردن', '🍎']]);

  S('a19', 3, 'The Forgotten Melody', 'آهنگ فراموش‌شده', '🎼', 'احترام به هنر و شنیدن', 4,
    'به هنر و تجربه بزرگ‌ترها ارزش بدهیم؛ گاهی گنجی در خاطره‌ای قدیمی پنهان است.',
    ['An old musician lives at the end of the street.', 'He used to play a beautiful melody on his violin, but nobody asks to hear it anymore.', 'One day, a girl named Darya hears him humming a sad tune through the window.', 'She asks him to play it, and he says, “Nobody remembers this song now.”', 'Darya listens carefully and records it with her phone, then asks if she can sing it at the school concert.', 'The old man’s eyes fill with tears of joy.', 'At the concert, Darya sings the forgotten melody, and the whole hall claps.', 'From that day, the old musician plays every week, and children come to listen and learn.'],
    ['نوازنده پیری در انتهای کوچه زندگی می‌کند.', 'قبلاً با ویولنش آهنگ زیبایی می‌نواخت، ولی دیگر کسی نمی‌خواهد بشنود.', 'یک روز دختری به اسم دریا از پنجره صدای زمزمه غمگینی می‌شنود.', 'از او می‌خواهد آن را بنوازد و پیرمرد می‌گوید: «دیگر کسی این آهنگ را به یاد ندارد.»', 'دریا با دقت گوش می‌دهد و با گوشی ضبطش می‌کند، بعد می‌پرسد آیا می‌تواند در جشن مدرسه آن را بخواند.', 'چشمان پیرمرد از شادی پر از اشک می‌شود.', 'در جشن، دریا آهنگ فراموش‌شده را می‌خواند و تمام سالن دست می‌زنند.', 'از آن روز، نوازنده پیر هر هفته می‌نوازد و بچه‌ها برای شنیدن و یاد گرفتن می‌آیند.'],
    [['violin', 'ویولن', '🎻'], ['melody', 'آهنگ / نوا', '🎼'], ['listen', 'گوش دادن', '👂'], ['respect', 'احترام', '🙏']]);

  S('a20', 3, 'The Kite Maker', 'بادبادک‌ساز', '🪁', 'فروتنی و یادگیری', 4,
    'استاد شدن با فروتنی شروع می‌شود؛ هیچ‌کس همه چیز را از اول نمی‌داند.',
    ['An old man makes the best kites in the city.', 'Children line up outside his shop every spring.', 'A boy named Farid says, “I want to make a kite as good as yours in one day.”', 'The old man smiles and gives him paper, sticks and string.', 'Farid works fast, but his kite is heavy and falls on the first try.', 'Instead of getting angry, the old man opens the kite and shows him the thin sticks inside.', 'Farid watches closely, asks questions, and tries again.', 'By summer, his kite flies high, and he thanks the old man for teaching him that good work takes patience.'],
    ['پیرمردی بهترین بادبادک‌های شهر را می‌سازد.', 'هر بهار بچه‌ها جلوی مغازه‌اش صف می‌کشند.', 'پسری به اسم فرید می‌گوید: «می‌خواهم در یک روز بادبادکی به خوبی مال تو بسازم.»', 'پیرمرد لبخند می‌زند و کاغذ، ترکه و نخ به او می‌دهد.', 'فرید سریع کار می‌کند، ولی بادبادکش سنگین است و در اولین تلاش می‌افتد.', 'پیرمرد به جای عصبانی شدن، بادبادک را باز می‌کند و ترکه‌های باریک داخلش را نشانش می‌دهد.', 'فرید با دقت تماشا می‌کند، سؤال می‌پرسد و دوباره تلاش می‌کند.', 'تا تابستان، بادبادکش بالا پرواز می‌کند و از پیرمرد تشکر می‌کند که یادش داد کار خوب صبر می‌خواهد.'],
    [['kite', 'بادبادک', '🪁'], ['build', 'ساختن', '🏗️'], ['humble', 'فروتن', '🙇'], ['patient', 'صبور', '⏳']]);

  S('a21', 3, 'The Stolen Idea', 'ایده دزدیده‌شده', '💡', 'امانت فکری و انصاف', 4,
    'هر ایده نتیجه تلاش گروه است؛ نام دیگران را حذف نکنیم و اعتبار را درست تقسیم کنیم.',
    ['Four students design a robot that waters plants.', 'Mina has the first idea, Omid draws the arms, and Sahar fixes the motor.', 'On presentation day, one boy named Behrad tells the judge, “I made the whole robot myself.”', 'The judge is impressed, but Mina and her friends look at the floor.', 'During the test, the robot stops working, and Behrad cannot explain what is wrong.', 'Mina raises her hand and shows the judge the design notes with all four names.', 'The team fixes the robot together, and it waters the plant perfectly.', 'The judge says, “A good idea grows stronger when everyone gets credit.” Behrad apologizes and learns to share the honor.'],
    ['چهار دانش‌آموز رباتی طراحی می‌کنند که به گیاهان آب می‌دهد.', 'مینا ایده اول را دارد، امید بازوها را می‌کشد و سحر موتور را درست می‌کند.', 'روز ارائه، پسری به اسم بهراد به داور می‌گوید: «من تمام ربات را خودم ساختم.»', 'داور تحت تأثیر قرار می‌گیرد، ولی مینا و دوستانش به زمین نگاه می‌کنند.', 'هنگام آزمایش، ربات از کار می‌افتد و بهراد نمی‌تواند توضیح دهد مشکل کجاست.', 'مینا دستش را بلند می‌کند و دفتر طراحی با نام هر چهار نفر را به داور نشان می‌دهد.', 'تیم با هم ربات را درست می‌کند و ربات گیاه را بی‌نقص آب می‌دهد.', 'داور می‌گوید: «ایده خوب وقتی همه اعتبار بگیرند قوی‌تر می‌شود.» بهراد عذرخواهی می‌کند و یاد می‌گیرد افتخار را تقسیم کند.'],
    [['idea', 'ایده', '💡'], ['team', 'تیم', '👥'], ['credit', 'اعتبار', '🏅'], ['honest', 'راستگو', '💬']]);

  S('a22', 3, 'The Last Tree in the Yard', 'آخرین درخت حیاط', '🌳', 'محافظت از محیط زیست', 4,
    'برای حفظ طبیعت باید با گفت‌وگو و پیشنهاد درست از آن دفاع کنیم.',
    ['The old tree in the school yard is the only home for many birds.', 'One day, a notice says the tree will be cut down for a new parking lot.', 'Some children are sad, but they think they cannot change the plan.', 'Nadia writes a letter from the tree’s point of view: “I give you shade, cool air and a home for birds.”', 'Her friends collect signatures and draw birds, nests and flowers on posters.', 'They show the letter to the principal and suggest building the parking lot beside the garden instead.', 'The principal listens and asks the city workers to check the ground.', 'The workers find the new place is better, and the old tree stays. The birds sing again in its branches.'],
    ['درخت قدیمی حیاط مدرسه تنها خانه بسیاری از پرندگان است.', 'یک روز اطلاعیه‌ای می‌گوید درخت برای پارکینگ جدید قطع می‌شود.', 'بعضی بچه‌ها ناراحت می‌شوند، ولی فکر می‌کنند نمی‌توانند برنامه را عوض کنند.', 'نادیا از زبان درخت نامه‌ای می‌نویسد: «من به شما سایه، هوای خنک و خانه پرنده‌ها می‌دهم.»', 'دوستانش امضا جمع می‌کنند و روی پوسترها پرنده، لانه و گل می‌کشند.', 'نامه را به مدیر نشان می‌دهند و پیشنهاد می‌دهند پارکینگ کنار باغچه ساخته شود.', 'مدیر گوش می‌دهد و از کارگران شهر می‌خواهد زمین را بررسی کنند.', 'کارگران می‌بینند جای جدید بهتر است و درخت قدیمی می‌ماند. پرنده‌ها دوباره در شاخه‌هایش آواز می‌خوانند.'],
    [['tree', 'درخت', '🌳'], ['protect', 'محافظت کردن', '🛡️'], ['letter', 'نامه', '✉️'], ['suggest', 'پیشنهاد دادن', '💭']]);

  S('a23', 3, 'The Boy Who Counted Stars', 'پسری که ستاره شمرد', '⭐', 'کنجکاوی و علم', 4,
    'سؤال پرسیدن و جست‌وجو کردن، راه یادگیری علم است.',
    ['Yusuf looks at the night sky every evening and asks, “How many stars are there?”', 'His friends laugh and say, “Nobody can count them!”', 'Yusuf makes a simple telescope from two lenses and a long tube.', 'Every clear night, he draws the stars on paper and notes which ones move.', 'After a month, he shows his class that some stars are bright, some are dim, and some move together.', 'His teacher says, “You are doing what real scientists do: watching closely and writing down what you see.”', 'Years later, Yusuf becomes an astronomer and teaches children that curiosity is the first step of science.'],
    ['یوسف هر شب به آسمان نگاه می‌کند و می‌پرسد: «چند ستاره وجود دارد؟»', 'دوستانش می‌خندند و می‌گویند: «هیچ‌کس نمی‌تواند بشماردشان!»', 'یوسف با دو عدسی و لوله‌ای بلند تلسکوپ ساده‌ای می‌سازد.', 'هر شب صاف، ستاره‌ها را روی کاغذ می‌کشد و یادداشت می‌کند کدام‌ها حرکت می‌کنند.', 'بعد از یک ماه، به کلاسش نشان می‌دهد که بعضی ستاره‌ها پرنورند، بعضی کم‌نور و بعضی با هم حرکت می‌کنند.', 'معلمش می‌گوید: «کار دانشمندان واقعی را می‌کنی: دقیق نگاه می‌کنی و آنچه می‌بینی می‌نویسی.»', 'سال‌ها بعد، یوسف ستاره‌شناس می‌شود و به بچه‌ها یاد می‌دهد که کنجکاوی اولین قدم علم است.'],
    [['star', 'ستاره', '⭐'], ['curious', 'کنجکاو', '🔎'], ['science', 'علم', '🔬'], ['observe', 'مشاهده کردن', '👀']]);

  S('a24', 3, 'The Chess Promise', 'قول شطرنج', '♟️', 'صداقت در بازی', 4,
    'بردن در بازی ارزش ندارد اگر با راست‌گویی همراه نباشد.',
    ['Two friends, Kaveh and Soroush, play in the school chess final.', 'The room is quiet, and every move matters.', 'Soroush moves his knight and says, “Check!”', 'Kaveh looks closely and sees that the knight is actually not allowed to move that way.', 'Nobody else notices the mistake, and if Kaveh stays silent, he can win easily.', 'But Kaveh says politely, “I think the knight moved two steps and one; that is not its rule.”', 'Soroush’s face turns red. “You are right. I am sorry,” he says and moves it correctly.', 'Soroush wins the game, but both friends smile. They know that fair play is bigger than any trophy.'],
    ['دو دوست، کاوه و سروش، در فینال شطرنج مدرسه بازی می‌کنند.', 'اتاق ساکت است و هر حرکت مهم است.', 'سروش اسبش را حرکت می‌دهد و می‌گوید: «کیش!»', 'کاوه با دقت نگاه می‌کند و می‌بیند اسب در واقع اجازه ندارد این‌طور حرکت کند.', 'هیچ‌کس اشتباه را متوجه نمی‌شود و اگر کاوه سکوت کند، راحت می‌تواند ببرد.', 'ولی کاوه مؤدبانه می‌گوید: «فکر کنم اسب دو خانه و یک خانه حرکت کرد؛ قاعده‌اش این نیست.»', 'صورت سروش سرخ می‌شود. می‌گوید: «راست می‌گویی. متأسفم» و حرکت را درست انجام می‌دهد.', 'سروش برنده می‌شود، ولی هر دو دوست لبخند می‌زنند. می‌دانند بازی جوانمردانه از هر جامی بزرگ‌تر است.'],
    [['chess', 'شطرنج', '♟️'], ['rule', 'قاعده', '📜'], ['fair', 'جوانمردانه', '🤝'], ['mistake', 'اشتباه', '❌']]);
})();


/* ==== assets/js/data/stories-new-6.js ==== */
/* داستان‌های آموزنده تازه — بخش ۶: سطح پیشرفته (a25 تا a34) */
(function () {
  'use strict';
  window.EA_DATA = window.EA_DATA || {};
  EA_DATA.stories = EA_DATA.stories || [];

  function S(id, level, title, titleFa, emoji, theme, minutes, lesson, sentences, fa, vocab) {
    EA_DATA.stories.push({
      id: id, level: level, title: title, titleFa: titleFa, emoji: emoji,
      theme: theme, series: null, minutes: minutes, lesson: lesson,
      sentences: sentences, fa: fa,
      vocab: vocab.map(function (v) { return { w: v[0], fa: v[1], emoji: v[2] }; })
    });
  }

  S('a25', 3, 'The Lantern Contest', 'مسابقه فانوس', '🏮', 'راستی و تظاهر نکردن', 4,
    'بهتر است با کار خودمان صادق باشیم تا با تظاهر، جایزه‌ای بگیریم که مال ما نیست.',
    ['The village holds a lantern contest every autumn.', 'Children make lanterns from paper and bamboo, and the most beautiful one wins a prize.', 'A boy named Pouya buys a shiny ready-made lantern from the market and pretends he made it.', 'On the contest night, the judge asks Pouya how he bent the bamboo so neatly.', 'Pouya cannot answer, and his face turns red.', 'He admits the truth and shows the simple paper lantern he made himself at home.', 'The judge smiles and says, “This one is not perfect, but it is honest and made with love.”', 'Pouya hangs his own lantern by the window and feels prouder than ever.'],
    ['روستا هر پاییز مسابقه فانوس برگزار می‌کند.', 'بچه‌ها از کاغذ و بامبو فانوس می‌سازند و زیباترین فانوس جایزه می‌گیرد.', 'پسری به اسم پویا فانوس براق آماده‌ای از بازار می‌خرد و تظاهر می‌کند خودش ساخته.', 'شب مسابقه، داور از پویا می‌پرسد چطور بامبو را این‌قدر مرتب خم کرده.', 'پویا نمی‌تواند جواب دهد و صورتش سرخ می‌شود.', 'حقیقت را می‌گوید و فانوس کاغذی ساده‌ای را نشان می‌دهد که خودش در خانه ساخته.', 'داور لبخند می‌زند و می‌گوید: «این بی‌عیب نیست، ولی صادقانه و با عشق ساخته شده.»', 'پویا فانوس خودش را کنار پنجره آویزان می‌کند و بیشتر از همیشه به خودش افتخار می‌کند.'],
    [['lantern', 'فانوس', '🏮'], ['honest', 'صادق', '💬'], ['proud', 'سرافراز', '🌟'], ['contest', 'مسابقه', '🏁']]);

  S('a26', 3, 'The Unfinished Painting', 'نقاشی ناتمام', '🖌️', 'ادامه دادن و پذیرش نقص', 4,
    'هیچ کاری از اول کامل نیست؛ مهم این است که ادامه بدهیم و کارمان را تمام کنیم.',
    ['Laleh paints a picture of a mountain lake for the school art show.', 'She wants every line to be perfect, so she paints the same tree five times.', 'Two days before the show, the painting is still unfinished.', 'She feels tired and thinks, “It will never be good enough.”', 'Her art teacher says, “A finished painting with a small mistake teaches more than an empty canvas.”', 'Laleh takes a deep breath and paints the rest without stopping to fix every line.', 'On the show day, a friend looks at the painting and says, “I can almost hear the water!”', 'Laleh learns that done is better than perfect, and she signs her name with a smile.'],
    ['لاله برای نمایشگاه هنر مدرسه تصویری از دریاچه کوهستان می‌کشد.', 'می‌خواهد هر خط بی‌نقص باشد، پس یک درخت را پنج بار می‌کشد.', 'دو روز قبل از نمایشگاه، نقاشی هنوز تمام نشده است.', 'خسته می‌شود و فکر می‌کند: «هرگز به اندازه کافی خوب نمی‌شود.»', 'معلم هنرش می‌گوید: «نقاشی تمام‌شده با یک اشتباه کوچک بیشتر از بوم خالی یاد می‌دهد.»', 'لاله نفس عمیقی می‌کشد و بقیه را بدون توقف برای درست کردن هر خط می‌کشد.', 'روز نمایش، دوستی به نقاشی نگاه می‌کند و می‌گوید: «تقریباً صدای آب را می‌شنوم!»', 'لاله یاد می‌گیرد که تمام کردن از کامل بودن مهم‌تر است و با لبخند اسمش را امضا می‌کند.'],
    [['painting', 'نقاشی', '🖼️'], ['finish', 'تمام کردن', '🏁'], ['perfect', 'بی‌نقص', '💯'], ['continue', 'ادامه دادن', '➡️']]);

  S('a27', 3, 'The Two Seeds', 'دو دانه', '🌰', 'سخاوت و انتخاب درست', 4,
    'دانه‌ای که می‌کاریم و به دیگران می‌بخشیم، ثمره بیشتری می‌دهد تا دانه‌ای که پنهان می‌کنیم.',
    ['Two farmers receive two special seeds each.', 'The first farmer plants one seed in the ground and keeps the other in a box.', 'The second farmer plants both seeds and gives a young tree from each to his neighbors.', 'A year later, the first farmer has one small tree and one hidden seed.', 'The second farmer’s whole village is full of sweet fruit.', 'Birds bring seeds to every garden, and the air smells of apples and pears.', 'The first farmer visits him and asks, “Why do I have so little?”', 'The second answers kindly, “When we share, one seed becomes a hundred.”'],
    ['دو کشاورز هر کدام دو دانه مخصوص می‌گیرند.', 'کشاورز اول یک دانه در زمین می‌کارد و دیگری را در جعبه نگه می‌دارد.', 'کشاورز دوم هر دو دانه را می‌کارد و از هر کدام نهالی به همسایه‌ها می‌دهد.', 'یک سال بعد، کشاورز اول یک درخت کوچک و یک دانه پنهان دارد.', 'تمام روستای کشاورز دوم پر از میوه شیرین است.', 'پرنده‌ها دانه‌ها را به هر باغی می‌برند و هوا بوی سیب و گلابی می‌دهد.', 'کشاورز اول به دیدنش می‌رود و می‌پرسد: «چرا من این‌قدر کم دارم؟»', 'دومی مهربانانه جواب می‌دهد: «وقتی تقسیم کنیم، یک دانه صد تا می‌شود.»'],
    [['seed', 'دانه', '🌰'], ['share', 'تقسیم کردن', '🤝'], ['farmer', 'کشاورز', '👨‍🌾'], ['fruit', 'میوه', '🍎']]);

  S('a28', 3, 'The Lost Letter', 'نامه گم‌شده', '✉️', 'مسئولیت و رساندن پیام', 4,
    'مسئولیت کوچک ما می‌تواند برای دیگران خیلی مهم باشد؛ کارمان را تا آخر درست انجام دهیم.',
    ['Parvaneh works in a small post office in the mountains.', 'One stormy evening, an old letter falls behind a shelf.', 'The address is far away, across the valley, and the sender is an old man who can no longer walk.', 'She could wait until morning, but the letter looks important.', 'Parvaneh puts on her raincoat, wraps the letter in a plastic bag, and walks carefully along the muddy path.', 'She knocks on the door of a young woman, who opens the letter and starts to cry.', 'It is a letter of apology from her father after many years of silence.', 'Parvaneh walks home wet and tired, but her heart is full of light.'],
    ['پروانه در یک اداره پست کوچک در کوهستان کار می‌کند.', 'یک عصر طوفانی، نامه قدیمی پشت قفسه می‌افتد.', 'نشانی دور است، آن طرف دره، و فرستنده پیرمردی است که دیگر نمی‌تواند راه برود.', 'می‌تواند تا صبح صبر کند، ولی نامه مهم به نظر می‌رسد.', 'پروانه بارانی می‌پوشد، نامه را در کیسه پلاستیکی می‌پیچد و با احتیاط در مسیر گلی راه می‌رود.', 'در خانه زن جوانی را می‌زند که نامه را باز می‌کند و شروع به گریه می‌کند.', 'نامه عذرخواهی پدرش است بعد از سال‌ها سکوت.', 'پروانه خیس و خسته به خانه برمی‌گردد، ولی دلش پر از نور است.'],
    [['letter', 'نامه', '✉️'], ['deliver', 'رساندن', '📮'], ['responsibility', 'مسئولیت', '📋'], ['path', 'مسیر', '🛤️']]);

  S('a29', 3, 'The Mountain Climb', 'صعود به کوه', '⛰️', 'اتحاد در سختی', 4,
    'در کارهای سخت، سرعت فردی مهم نیست؛ رسیدن همه با هم اصل است.',
    ['A climbing team wants to reach the top of a snowy mountain.', 'One climber, Kamran, is the fastest and runs far ahead of the others.', 'The weather changes, and wind begins to blow hard.', 'His teammate Mina feels weak and cannot climb fast.', 'Kamran looks at the top, only a few steps away, and then looks back at Mina.', 'He returns, gives her his gloves, and says, “We started together, and we finish together.”', 'They climb slowly, step by step, holding the same rope.', 'They reach the top, not first, but together, and that is the best view of all.'],
    ['یک گروه کوهنوردی می‌خواهد به قله کوهی برفی برسد.', 'یکی از کوهنوردان، کامران، سریع‌ترین است و خیلی جلوتر از بقیه می‌رود.', 'هوا تغییر می‌کند و باد شدیدی می‌وزد.', 'همتیمی‌اش مینا ضعیف می‌شود و نمی‌تواند سریع بالا برود.', 'کامران به قله نگاه می‌کند، فقط چند قدم دورتر، بعد به مینا نگاه می‌کند.', 'برمی‌گردد، دستکش‌هایش را به او می‌دهد و می‌گوید: «با هم شروع کردیم و با هم تمام می‌کنیم.»', 'آهسته، قدم‌به‌قدم، با یک طناب بالا می‌روند.', 'به قله می‌رسند، نه اول، بلکه با هم، و این بهترین منظره است.'],
    [['mountain', 'کوه', '⛰️'], ['team', 'گروه', '👥'], ['together', 'با هم', '🤝'], ['help', 'کمک کردن', '💚']]);

  S('a30', 3, 'The Robot’s Thank You', 'تشکر ربات', '🤖', 'قدردانی و مهربانی', 4,
    'مهربانی و تشکر، حتی در دنیای ماشین‌ها هم به ما یاد می‌دهد که رابطه خوب چطور ساخته می‌شود.',
    ['A class builds a small robot that helps clean the school garden.', 'The robot picks up leaves and waters the flowers every afternoon.', 'At first, the children push its buttons and forget to say thank you to anyone.', 'One day, the robot stops in front of a dry flower and flashes a red light.', 'A girl named Mahsa reads the robot’s screen: “This flower needs water, please.”', 'Mahsa waters it and says, “Thank you for telling me.”', 'The robot flashes a green light, and the children realize that every helper deserves thanks.', 'From then on, they clean the garden together and thank each other and their robot every day.'],
    ['یک کلاس ربات کوچکی می‌سازد که به تمیز کردن باغ مدرسه کمک می‌کند.', 'ربات هر بعدازظهر برگ‌ها را جمع می‌کند و به گل‌ها آب می‌دهد.', 'اول بچه‌ها دکمه‌هایش را فشار می‌دهند و یادشان می‌رود به کسی تشکر کنند.', 'یک روز ربات جلوی گل خشکی می‌ایستد و چراغ قرمزی می‌زند.', 'دختری به اسم مهسا روی صفحه ربات می‌خواند: «این گل آب می‌خواهد، لطفاً.»', 'مهسا به آن آب می‌دهد و می‌گوید: «ممنون که به من گفتی.»', 'ربات چراغ سبزی می‌زند و بچه‌ها می‌فهمند هر کمکی‌کننده‌ای شایسته تشکر است.', 'از آن روز، با هم باغ را تمیز می‌کنند و هر روز از یکدیگر و رباتشان تشکر می‌کنند.'],
    [['robot', 'ربات', '🤖'], ['thank', 'تشکر کردن', '🙏'], ['helper', 'کمک‌کننده', '🤝'], ['garden', 'باغ', '🌷']]);

  S('a31', 3, 'The Clock Tower Mystery', 'راز برج ساعت', '🕰️', 'دقت و وقت‌شناسی', 4,
    'دقت و به‌موقع بودن، نشانه احترام به خود و دیگران است.',
    ['The old clock tower in the town has shown the time for a hundred years.', 'One morning, the clock stops at ten past eight, and the whole town is late.', 'A girl named Setareh visits the tower with her uncle, the clock keeper.', 'Inside, they find a tiny gear covered in dust and a bird’s nest blocking the wheel.', 'The uncle carefully cleans the gear and moves the nest to a safe place outside.', 'Setareh suggests making a small window screen so birds cannot enter again.', 'The clock starts ticking, and its bell rings across the town.', 'The mayor thanks them and says, “A small careful act keeps a whole town on time.”'],
    ['برج ساعت قدیمی شهر صد سال است زمان را نشان می‌دهد.', 'یک صبح، ساعت روی ده و ده دقیقه می‌ایستد و تمام شهر دیر می‌رسند.', 'دختری به اسم ستاره با عمویش، نگهبان ساعت، به برج می‌رود.', 'داخل، چرخ‌دنده کوچکی پر از گرد و غبار و لانه پرنده‌ای می‌یابند که چرخ را گرفته.', 'عمو با دقت چرخ‌دنده را تمیز می‌کند و لانه را به جای امن بیرون می‌برد.', 'ستاره پیشنهاد می‌دهد توری کوچکی روی پنجره بگذارند تا پرنده‌ها دوباره وارد نشوند.', 'ساعت شروع به تیک‌تاک می‌کند و صدای زنگش در شهر می‌پیچد.', 'شهردار از آن‌ها تشکر می‌کند و می‌گوید: «یک کار کوچک و دقیق، تمام شهر را سر وقت نگه می‌دارد.»'],
    [['clock', 'ساعت', '🕰️'], ['careful', 'دقیق', '🔍'], ['time', 'زمان', '⏰'], ['fix', 'درست کردن', '🔧']]);

  S('a32', 3, 'The Artist and the Critic', 'هنرمند و منتقد', '🎨', 'نقدپذیری', 4,
    'نقد دیگران را با آرامش بشنو؛ می‌تواند به بهتر شدن کارت کمک کند.',
    ['A young painter named Behnam puts his favorite painting in the town gallery.', 'A visitor stops and says loudly, “The sky is too dark, and the trees look strange.”', 'Behnam feels hurt and wants to argue.', 'His teacher says, “Do not ask if the critic is right or wrong. Ask if the comment helps you.”', 'Behnam looks at his painting again and sees that the sky is indeed too heavy.', 'He paints the sky a little lighter and adds soft light behind the trees.', 'The next week, the same visitor stops in front of the painting and says, “This is much better. The sky feels alive.”', 'Behnam learns that listening to criticism can make his art stronger.'],
    ['نقاش جوانی به اسم بهنام نقاشی مورد علاقه‌اش را در گالری شهر می‌گذارد.', 'بازدیدکننده‌ای می‌ایستد و بلند می‌گوید: «آسمان خیلی تیره است و درخت‌ها عجیب به نظر می‌رسند.»', 'بهنام دلش می‌سوزد و می‌خواهد بحث کند.', 'معلمش می‌گوید: «نپرس منتقد درست است یا غلط. بپرس آیا حرفش به تو کمک می‌کند.»', 'بهنام دوباره به نقاشی‌اش نگاه می‌کند و می‌بیند آسمان واقعاً سنگین است.', 'آسمان را کمی روشن‌تر می‌کند و نور ملایمی پشت درخت‌ها می‌کشد.', 'هفته بعد، همان بازدیدکننده جلوی نقاشی می‌ایستد و می‌گوید: «این خیلی بهتر است. آسمان زنده به نظر می‌رسد.»', 'بهنام یاد می‌گیرد که گوش دادن به نقد، هنرش را قوی‌تر می‌کند.'],
    [['paint', 'نقاشی کردن', '🎨'], ['critic', 'منتقد', '🗣️'], ['listen', 'گوش دادن', '👂'], ['better', 'بهتر', '⬆️']]);

  S('a33', 3, 'The Star Map', 'نقشه ستارگان', '🌌', 'همکاری و دانش', 4,
    'علم و دوستی وقتی با هم باشند، کارهای بزرگی می‌سازند.',
    ['Two schools, one in the mountains and one by the sea, join a star-watching project.', 'At first, each school works alone and records different stars.', 'The mountain children see clear stars but cannot identify many of them.', 'The sea children have a big star map but clouds often hide the sky.', 'A teacher suggests sharing their notes online every night.', 'The mountain children send clear photos, and the sea children send names and patterns.', 'Together, they make the best star map in the country.', 'At the end of the year, they meet by the sea and watch the stars together, knowing that sharing makes knowledge brighter.'],
    ['دو مدرسه، یکی در کوهستان و یکی کنار دریا، به پروژه ستاره‌بینی می‌پیوندند.', 'اول هر مدرسه جدا کار می‌کند و ستاره‌های متفاوتی ثبت می‌کند.', 'بچه‌های کوهستان ستاره‌ها را واضح می‌بینند ولی نمی‌توانند بسیاری را شناسایی کنند.', 'بچه‌های دریا نقشه بزرگ ستارگان دارند ولی ابرها زیاد آسمان را می‌پوشانند.', 'معلمی پیشنهاد می‌دهد هر شب یادداشت‌هایشان را آنلاین تقسیم کنند.', 'بچه‌های کوهستان عکس‌های واضح می‌فرستند و بچه‌های دریا نام‌ها و الگوها را.', 'با هم بهترین نقشه ستارگان کشور را می‌سازند.', 'آخر سال، کنار دریا همدیگر را می‌بینند و با هم ستاره‌ها را تماشا می‌کنند و می‌دانند که تقسیم کردن، دانش را روشن‌تر می‌کند.'],
    [['star', 'ستاره', '⭐'], ['map', 'نقشه', '🗺️'], ['share', 'تقسیم کردن', '🤝'], ['knowledge', 'دانش', '🧠']]);

  S('a34', 3, 'The Garden of Whispers', 'باغ زمزمه‌ها', '🌿', 'شایعه و راست‌گویی', 4,
    'حرف‌های شنیده‌شده را بی‌بررسی باور نکنیم و به دیگران هم منتقل نکنیم.',
    ['In a small village, a rumor spreads from house to house: “The baker puts salt in his bread instead of sugar!”', 'Soon nobody buys bread from the baker, and his shop becomes empty.', 'A girl named Negin feels sorry for him and decides to ask him directly.', 'The baker laughs and shows her his recipe: “I only use a tiny pinch of salt, like every baker in the world. Sugar would make the bread sweet.”', 'Negin tastes a fresh loaf and finds it delicious.', 'She writes a note to every neighbor explaining the truth and invites them to taste the bread.', 'The next morning, the shop is full of people again.', 'The village learns that a rumor is like a seed: if you pass it on, it grows; if you check it, it disappears.'],
    ['در روستای کوچکی شایعه‌ای از خانه‌ای به خانه‌ای می‌رسد: «نانوا به جای شکر در نانش نمک می‌ریزد!»', 'به‌زودی هیچ‌کس از نانوا نان نمی‌خرد و مغازه‌اش خالی می‌شود.', 'دختری به اسم نگین دلش برای او می‌سوزد و تصمیم می‌گیرد مستقیم از خودش بپرسد.', 'نانوا می‌خندد و دستور پختش را نشان می‌دهد: «من فقط مثل هر نانوا یک نوک‌قاشق نمک می‌ریزم. شکر نان را شیرین می‌کرد.»', 'نگین یک نان تازه می‌چشد و خوشمزه می‌یابد.', 'یادداشتی برای هر همسایه می‌نویسد، حقیقت را توضیح می‌دهد و دعوتشان می‌کند نان را بچشند.', 'صبح بعد، مغازه دوباره پر از مردم می‌شود.', 'روستا یاد می‌گیرد که شایعه مثل یک دانه است: اگر منتقلش کنی رشد می‌کند؛ اگر بررسی‌اش کنی از بین می‌رود.'],
    [['rumor', 'شایعه', '🗣️'], ['truth', 'حقیقت', '💬'], ['check', 'بررسی کردن', '🔍'], ['bread', 'نان', '🍞']]);
})();


/* ==== assets/js/data/writing.js ==== */
/* داده‌های آموزش نوشتن، املا و جمله‌سازی */
(function () {
  'use strict';
  window.EA_DATA = window.EA_DATA || {};

  /* راهنمای نوشتن ۲۶ حرف: شکل بزرگ، کوچک، مراحل و نکته */
  EA_DATA.letterGuides = [
    { id: 'a', upper: 'A', lower: 'a', steps: ['از بالا شروع کن و دو خط کج بکش', 'وسط را با یک خط وصل کن', 'برای a کوچک: دایره بکش و یک خط کوتاه کنارش بگذار'], tip: 'a مثل سیب، اول دایره بعد خط.' },
    { id: 'b', upper: 'B', lower: 'b', steps: ['یک خط بلند عمودی بکش', 'دو شکم گرد به سمت راست اضافه کن', 'برای b کوچک: اول خط بلند، بعد یک شکم'], tip: 'b کوچک یک خط بلند دارد که بالا می‌رود.' },
    { id: 'c', upper: 'C', lower: 'c', steps: ['از بالا شروع کن و یک قوس باز به چپ بکش', 'انتهای قوس را کمی به راست برگردان'], tip: 'c مثل یک هلال باز است.' },
    { id: 'd', upper: 'D', lower: 'd', steps: ['یک خط بلند عمودی بکش', 'یک شکم بزرگ به سمت راست ببند', 'برای d کوچک: اول دایره، بعد خط بلند در سمت راست'], tip: 'd کوچک برعکس b است؛ خط بلندش سمت راست است.' },
    { id: 'e', upper: 'E', lower: 'e', steps: ['یک خط عمودی بکش', 'سه خط افقی از بالا به پایین اضافه کن', 'برای e کوچک: یک دایره باز بکش و خط وسط را ادامه بده'], tip: 'e کوچک شبیه یک حلقه باز است.' },
    { id: 'f', upper: 'F', lower: 'f', steps: ['یک خط بلند عمودی بکش', 'خط افقی در بالا و خط کوتاه‌تر در وسط اضافه کن', 'برای f کوچک: خط بلند با یک قوس کوچک در بالا و خط وسط'], tip: 'f کوچک از بالا قلاب دارد.' },
    { id: 'g', upper: 'G', lower: 'g', steps: ['یک دایره بزرگ بکش و دهانش را باز بگذار', 'در سمت راست یک خط کوتاه به داخل ببر', 'برای g کوچک: دایره بکش و دنباله‌اش را پایین ببر'], tip: 'g کوچک دنباله دارد که زیر خط می‌رود.' },
    { id: 'h', upper: 'H', lower: 'h', steps: ['دو خط عمودی بلند بکش', 'وسط آن‌ها را با یک خط افقی وصل کن', 'برای h کوچک: خط بلند، بعد یک قوس کوچک'], tip: 'h کوچک یک کوه کوچک دارد.' },
    { id: 'i', upper: 'I', lower: 'i', steps: ['یک خط عمودی بکش', 'در بالا و پایین خط تزئینی کوتاه بگذار (I بزرگ)', 'برای i کوچک: یک خط کوتاه و یک نقطه بالای آن'], tip: 'i کوچک نقطه دارد!' },
    { id: 'j', upper: 'J', lower: 'j', steps: ['یک خط عمودی بکش و در پایین به چپ قلاب بده', 'برای J بزرگ خط بالایی هم اضافه کن', 'برای j کوچک: قلاب کوتاه و یک نقطه در بالا'], tip: 'j کوچک مثل i است ولی دنباله‌اش پایین می‌رود.' },
    { id: 'k', upper: 'K', lower: 'k', steps: ['یک خط بلند عمودی بکش', 'دو خط کج از وسط به بالا و پایین بکش', 'برای k کوچک: خط بلند و یک زاویه کوچک در وسط'], tip: 'k یک خط و دو دست دارد.' },
    { id: 'l', upper: 'L', lower: 'l', steps: ['یک خط بلند عمودی بکش', 'در پایین یک خط افقی به راست بکش (L بزرگ)', 'برای l کوچک فقط یک خط بلند عمودی بکش'], tip: 'l کوچک ساده‌ترین حرف است: یک خط بلند.' },
    { id: 'm', upper: 'M', lower: 'm', steps: ['دو خط عمودی بلند بکش', 'از بالا دو خط کج به وسط بکش (M بزرگ)', 'برای m کوچک: یک خط کوتاه و دو قوس کوچک'], tip: 'm کوچک دو کوه کوچک دارد.' },
    { id: 'n', upper: 'N', lower: 'n', steps: ['دو خط عمودی بکش', 'یک خط کج از بالای چپ به پایین راست بکش', 'برای n کوچک: یک خط کوتاه و یک قوس'], tip: 'n کوچک یک کوه دارد و m دو کوه.' },
    { id: 'o', upper: 'O', lower: 'o', steps: ['از بالا شروع کن', 'یک دایره کامل بکش و به نقطه شروع برگرد'], tip: 'o مثل یک حلقه گرد است.' },
    { id: 'p', upper: 'P', lower: 'p', steps: ['یک خط بلند عمودی بکش', 'یک شکم گرد در بالا به سمت راست اضافه کن', 'برای p کوچک: خط بلند به پایین می‌رود و شکم بالا است'], tip: 'p کوچک دنباله‌اش پایین خط است.' },
    { id: 'q', upper: 'Q', lower: 'q', steps: ['یک دایره بزرگ بکش', 'یک خط کوتاه کج از پایین دایره به بیرون بکش', 'برای q کوچک: دایره و یک خط عمودی در سمت راست که پایین می‌رود'], tip: 'q کوچک برعکس p است؛ خطش سمت راست است.' },
    { id: 'r', upper: 'R', lower: 'r', steps: ['یک خط بلند عمودی بکش', 'یک شکم کوچک در بالا بکش', 'یک خط کج از وسط به پایین راست بکش (R بزرگ)', 'برای r کوچک: خط کوتاه و یک قوس کوچک'], tip: 'r کوچک یک دست کوچک دارد.' },
    { id: 's', upper: 'S', lower: 's', steps: ['از بالا به راست قوس بکش', 'بعد به چپ برگرد', 'در پایین دوباره به راست قوس بکش'], tip: 's مثل یک مار موج‌دار است.' },
    { id: 't', upper: 'T', lower: 't', steps: ['یک خط افقی در بالا بکش', 'یک خط عمودی از وسط آن پایین بیاور', 'برای t کوچک: خط عمودی با یک خط کوتاه در بالا'], tip: 't کوچک یک صلیب کوچک است.' },
    { id: 'u', upper: 'U', lower: 'u', steps: ['از بالا یک خط به پایین بکش', 'در پایین قوس بزن و بالا بیا', 'برای u کوچک همین شکل را کوتاه‌تر بکش'], tip: 'u مثل یک لیوان است.' },
    { id: 'v', upper: 'V', lower: 'v', steps: ['از بالا به راست یک خط کج به پایین بکش', 'از همان نقطه پایین به بالا چپ برگرد'], tip: 'v مثل یک علامت تیک بزرگ است.' },
    { id: 'w', upper: 'W', lower: 'w', steps: ['دو خط کج به پایین بکش', 'بین آن‌ها یک خط کج به بالا بکش', 'دوباره به پایین و بالا برو (W بزرگ)', 'برای w کوچک همان شکل را کوچک‌تر بکش'], tip: 'w مثل دو v کنار هم است.' },
    { id: 'x', upper: 'X', lower: 'x', steps: ['از بالا چپ به پایین راست یک خط کج بکش', 'از بالا راست به پایین چپ خط دیگری بکش'], tip: 'x مثل یک ضربدر است.' },
    { id: 'y', upper: 'Y', lower: 'y', steps: ['دو خط کج از بالا به وسط بکش (مثل V)', 'از وسط یک خط عمودی به پایین بکش', 'برای y کوچک: یک خط کوتاه کج و یک خط بلند که پایین می‌رود'], tip: 'y کوچک دنباله‌اش زیر خط می‌رود.' },
    { id: 'z', upper: 'Z', lower: 'z', steps: ['یک خط افقی از چپ به راست بکش', 'یک خط کج به پایین چپ بکش', 'یک خط افقی به راست بکش'], tip: 'z مثل یک زیگزاگ تند است.' }
  ];

  /* حروف‌هایی که شکلشان شبیه هم است؛ برای تمرین تشخیص حرف درست */
  EA_DATA.letterTwins = {
    b: ['b', 'd', 'p', 'q'], d: ['d', 'b', 'q', 'p'], p: ['p', 'q', 'b', 'd'], q: ['q', 'p', 'd', 'b'],
    m: ['m', 'n', 'w', 'r'], n: ['n', 'm', 'h', 'r'], u: ['u', 'n', 'v', 'a'], i: ['i', 'l', 'j', 't'],
    l: ['l', 'i', 'j', 't'], e: ['e', 'c', 'a', 'o'], a: ['a', 'e', 'o', 'c'], g: ['g', 'q', 'a', 'j'],
    h: ['h', 'n', 'b', 'k'], f: ['f', 't', 'l', 'e'], t: ['t', 'f', 'l', 'i'], v: ['v', 'u', 'w', 'y'],
    w: ['w', 'v', 'm', 'u'], y: ['y', 'v', 'j', 'g'], s: ['s', 'z', 'c', 'e'], z: ['z', 's', 'x', 'c'],
    c: ['c', 'e', 'o', 'g'], o: ['o', 'a', 'c', 'q'], r: ['r', 'n', 'p', 'm'], k: ['k', 'h', 'x', 'r'],
    j: ['j', 'i', 'g', 'y'], x: ['x', 'k', 's', 'z']
  };

  /* کلمه‌های تکمیلی برای نوشتن و املا (بعضی در بانک واژگان هم هستند) */
  var extra = [
    ['hat', 'کلاه', '🎩', 1], ['cup', 'فنجان', '☕', 1], ['fox', 'روباه', '🦊', 1], ['jam', 'مربا', '🍯', 1],
    ['big', 'بزرگ', '🔵', 1], ['pig', 'خوک', '🐷', 1], ['top', 'بالا', '🔝', 1], ['box', 'جعبه', '📦', 1],
    ['van', 'ون', '🚐', 1], ['ant', 'مورچه', '🐜', 1], ['owl', 'جغد', '🦉', 1], ['bee', 'زنبور', '🐝', 1],
    ['hen', 'مرغ', '🐔', 1], ['pot', 'قابلمه', '🍲', 1], ['mop', 'تی', '🧹', 1], ['net', 'تور', '🥅', 1],
    ['sit', 'نشستن', '🪑', 1], ['tap', 'ضربه زدن', '👆', 1], ['dig', 'کندن', '⛏️', 1], ['hot', 'داغ', '🔥', 1],
    ['bug', 'حشره', '🐛', 1], ['fun', 'تفریح', '🎉', 1], ['hug', 'بغل', '🤗', 1], ['rub', 'مالیدن', '🧴', 1],
    ['cut', 'بریدن', '✂️', 1], ['put', 'گذاشتن', '📦', 1], ['log', 'تنه درخت', '🪵', 1], ['ten', 'ده', '🔟', 1],
    ['fin', 'باله', '🐟', 1], ['jug', 'پارچ', '🫗', 1], ['win', 'بردن', '🏆', 1], ['zip', 'زیپ', '🤐', 1],
    ['run', 'دویدن', '🏃', 1], ['fly', 'پرواز کردن', '🕊️', 1], ['sky', 'آسمان', '🌤️', 1], ['toy', 'اسباب‌بازی', '🧸', 1],
    ['sea', 'دریا', '🌊', 1], ['tea', 'چای', '🍵', 1], ['pie', 'پای', '🥧', 1], ['key', 'کلید', '🔑', 1],
    ['kite', 'بادبادک', '🪁', 2], ['nose', 'بینی', '👃', 2], ['hand', 'دست', '✋', 2], ['home', 'خانه', '🏠', 2],
    ['book', 'کتاب', '📖', 2], ['cake', 'کیک', '🎂', 2], ['milk', 'شیر', '🥛', 2], ['tree', 'درخت', '🌳', 2],
    ['star', 'ستاره', '⭐', 2], ['bird', 'پرنده', '🐦', 2], ['rain', 'باران', '🌧️', 2], ['frog', 'قورباغه', '🐸', 2],
    ['duck', 'اردک', '🦆', 2], ['bear', 'خرس', '🐻', 2], ['lion', 'شیر', '🦁', 2], ['ship', 'کشتی', '🚢', 2],
    ['door', 'در', '🚪', 2], ['baby', 'نوزاد', '👶', 2], ['bell', 'زنگ', '🔔', 2], ['pink', 'صورتی', '🩷', 2],
    ['jump', 'پریدن', '🦘', 2], ['kick', 'لگد زدن', '🦵', 2], ['play', 'بازی کردن', '🎮', 2], ['sing', 'آواز خواندن', '🎤', 2],
    ['ring', 'انگشتر', '💍', 2], ['king', 'پادشاه', '👑', 2], ['song', 'آهنگ', '🎵', 2], ['long', 'بلند', '📏', 2],
    ['look', 'نگاه کردن', '👀', 2], ['cook', 'آشپزی کردن', '👨‍🍳', 2], ['good', 'خوب', '👍', 2], ['food', 'غذا', '🍔', 2],
    ['moon', 'ماه', '🌙', 2], ['boat', 'قایق', '🚤', 2], ['fish', 'ماهی', '🐟', 2], ['coat', 'پالتو', '🧥', 2],
    ['chair', 'صندلی', '🪑', 2], ['sheep', 'گوسفند', '🐑', 2], ['green', 'سبز', '🟢', 2], ['three', 'سه', '3️⃣', 2],
    ['house', 'خانه', '🏠', 2], ['horse', 'اسب', '🐴', 2], ['shirt', 'پیراهن', '👕', 2], ['train', 'قطار', '🚂', 2],
    ['snail', 'حلزون', '🐌', 2], ['cloud', 'ابر', '☁️', 2], ['sweet', 'شیرین', '🍬', 2], ['light', 'نور', '💡', 2],
    ['night', 'شب', '🌙', 2], ['apple', 'سیب', '🍎', 2], ['house', 'خانه', '🏠', 2], ['water', 'آب', '💧', 2],
    ['happy', 'خوشحال', '😊', 2], ['table', 'میز', '🪵', 2], ['tiger', 'ببر', '🐯', 2], ['pizza', 'پیتزا', '🍕', 2],
    ['flower', 'گل', '🌸', 2], ['pencil', 'مداد', '✏️', 2], ['banana', 'موز', '🍌', 2], ['orange', 'پرتقال', '🍊', 2],
    ['rabbit', 'خرگوش', '🐰', 2], ['turtle', 'لاک‌پشت', '🐢', 2], ['pencil', 'مداد', '✏️', 2], ['school', 'مدرسه', '🏫', 2],
    ['friend', 'دوست', '🤝', 2], ['family', 'خانواده', '👨‍👩‍👧‍👦', 2], ['summer', 'تابستان', '☀️', 2], ['winter', 'زمستان', '❄️', 2],
    ['garden', 'باغ', '🏡', 2], ['yellow', 'زرد', '🟡', 2], ['purple', 'بنفش', '🟣', 2], ['letter', 'نامه', '✉️', 2],
    ['kitten', 'بچه‌گربه', '🐱', 2], ['puppy', 'بچه‌سگ', '🐶', 2], ['monkey', 'میمون', '🐒', 2], ['window', 'پنجره', '🪟', 2],
    ['rabbit', 'خرگوش', '🐰', 2], ['pretty', 'زیبا', '🌸', 2], ['little', 'کوچک', '🤏', 2], ['mother', 'مادر', '👩', 2],
    ['father', 'پدر', '👨', 2], ['sister', 'خواهر', '👧', 2], ['brother', 'برادر', '👦', 2], ['people', 'مردم', '👥', 2],
    ['beautiful', 'زیبا', '🌺', 3], ['elephant', 'فیل', '🐘', 3], ['butterfly', 'پروانه', '🦋', 3], ['rainbow', 'رنگین‌کمان', '🌈', 3],
    ['birthday', 'تولد', '🎂', 3], ['breakfast', 'صبحانه', '🥞', 3], ['homework', 'تکلیف', '📚', 3], ['chocolate', 'شکلات', '🍫', 3],
    ['mountain', 'کوه', '⛰️', 3], ['dinosaur', 'دایناسور', '🦕', 3], ['sandwich', 'ساندویچ', '🥪', 3], ['adventure', 'ماجراجویی', '🧭', 3],
    ['dangerous', 'خطرناک', '⚠️', 3], ['wonderful', 'شگفت‌انگیز', '🌟', 3], ['important', 'مهم', '❗', 3], ['vegetable', 'سبزیجات', '🥦', 3],
    ['crocodile', 'تمساح', '🐊', 3], ['favorite', 'مورد علاقه', '💖', 3], ['different', 'متفاوت', '🔀', 3], ['computer', 'کامپیوتر', '💻', 3],
    ['astronaut', 'فضانورد', '🧑‍🚀', 3], ['champion', 'قهرمان', '🏆', 3], ['umbrella', 'چتر', '☂️', 3], ['dolphin', 'دلفین', '🐬', 3],
    ['parachute', 'چتر نجات', '🪂', 3], ['squirrel', 'سنجاب', '🐿️', 3], ['chameleon', 'آفتاب‌پرست', '🦎', 3], ['strawberry', 'توت‌فرنگی', '🍓', 3],
    ['watermelon', 'هندوانه', '🍉', 3], ['grandmother', 'مادربزرگ', '👵', 3], ['grandfather', 'پدربزرگ', '👴', 3], ['library', 'کتابخانه', '📚', 3],
    ['treasure', 'گنج', '💎', 3], ['mystery', 'معما', '🕵️', 3], ['invention', 'اختراع', '💡', 3], ['celebrate', 'جشن گرفتن', '🎉', 3]
  ];

  /* کلمه‌های پرکاربرد زندگی روزمره (خانه، لباس، غذا، بدن، کارها، صفت‌ها، شهر، زمان) */
  var extraMore = [
    ['room', 'اتاق', '🛏️', 2], ['wall', 'دیوار', '🧱', 2], ['floor', 'کف زمین', '⬇️', 2], ['roof', 'سقف', '🏠', 2],
    ['lamp', 'چراغ', '💡', 2], ['clock', 'ساعت دیواری', '🕰️', 2], ['sofa', 'مبل', '🛋️', 2], ['desk', 'میز تحریر', '🗄️', 2],
    ['shelf', 'قفسه', '📚', 2], ['bag', 'کیف', '👝', 2], ['key', 'کلید', '🔑', 1], ['lock', 'قفل', '🔒', 2],
    ['plate', 'بشقاب', '🍽️', 2], ['spoon', 'قاشق', '🥄', 2], ['fork', 'چنگال', '🍴', 2], ['knife', 'چاقو', '🔪', 3],
    ['bowl', 'کاسه', '🥣', 2], ['bottle', 'بطری', '🍼', 2], ['glass', 'لیوان', '🥛', 2], ['towel', 'حوله', '🧺', 2],
    ['soap', 'صابون', '🧼', 2], ['brush', 'برس', '🪥', 2], ['comb', 'شانه', '💈', 2], ['mirror', 'آینه', '🪞', 2],
    ['pillow', 'بالش', '🛌', 2], ['blanket', 'پتو', '🛌', 2], ['carpet', 'فرش', '🧶', 2], ['basket', 'سبد', '🧺', 2],
    ['bucket', 'سطل', '🪣', 2], ['broom', 'جارو', '🧹', 2], ['phone', 'تلفن', '📱', 2], ['camera', 'دوربین', '📷', 2],
    ['radio', 'رادیو', '📻', 2], ['laptop', 'لپ‌تاپ', '💻', 3], ['charger', 'شارژر', '🔌', 3], ['button', 'دکمه', '🔘', 2],
    ['stove', 'اجاق', '🔥', 2], ['fridge', 'یخچال', '🧊', 3], ['oven', 'فر', '🍞', 2], ['sink', 'سینک ظرفشویی', '🚰', 2],
    ['yard', 'حیاط', '🏡', 2], ['gate', 'درب حیاط', '🚪', 2], ['stairs', 'پله‌ها', '🪜', 2], ['kitchen', 'آشپزخانه', '🍳', 3],
    ['bathroom', 'حمام', '🛁', 3], ['bedroom', 'اتاق خواب', '🛏️', 3], ['pants', 'شلوار', '👖', 2], ['dress', 'پیراهن زنانه', '👗', 2],
    ['skirt', 'دامن', '👗', 2], ['jacket', 'کاپشن', '🧥', 2], ['shoe', 'کفش', '👟', 2], ['sock', 'جوراب', '🧦', 1],
    ['boot', 'چکمه', '🥾', 2], ['belt', 'کمربند', '🎽', 2], ['glove', 'دستکش', '🧤', 2], ['scarf', 'شال گردن', '🧣', 2],
    ['shorts', 'شورت', '🩳', 2], ['jeans', 'شلوار جین', '👖', 2], ['sweater', 'پلیور', '🧶', 3], ['pocket', 'جیب', '👖', 2],
    ['glasses', 'عینک', '👓', 2], ['sandals', 'صندل', '🩴', 3], ['butter', 'کره', '🧈', 2], ['honey', 'عسل', '🍯', 2],
    ['sugar', 'شکر', '🍬', 2], ['salt', 'نمک', '🧂', 2], ['oil', 'روغن', '🫗', 2], ['burger', 'همبرگر', '🍔', 2],
    ['fries', 'سیب‌زمینی سرخ‌کرده', '🍟', 2], ['juice', 'آبمیوه', '🧃', 2], ['meat', 'گوشت', '🥩', 2], ['fruit', 'میوه', '🍎', 2],
    ['melon', 'طالبی', '🍈', 2], ['carrot', 'هویج', '🥕', 2], ['potato', 'سیب‌زمینی', '🥔', 2], ['tomato', 'گوجه‌فرنگی', '🍅', 2],
    ['onion', 'پیاز', '🧅', 2], ['beans', 'لوبیا', '🫘', 2], ['corn', 'ذرت', '🌽', 2], ['peas', 'نخود فرنگی', '🟢', 2],
    ['nuts', 'آجیل', '🥜', 2], ['cookie', 'کلوچه', '🍪', 2], ['candy', 'آب‌نبات', '🍬', 2], ['snack', 'میان‌وعده', '🥨', 2],
    ['lunch', 'ناهار', '🍱', 2], ['dinner', 'شام', '🍽️', 2], ['yogurt', 'ماست', '🍶', 3], ['pancake', 'پنکیک', '🥞', 2],
    ['popcorn', 'پاپ‌کورن', '🍿', 2], ['pepper', 'فلفل', '🌶️', 2], ['pumpkin', 'کدو حلوایی', '🎃', 2], ['cream', 'خامه', '🍦', 2],
    ['picnic', 'پیک‌نیک', '🧺', 2], ['restaurant', 'رستوران', '🍽️', 3], ['goat', 'بز', '🐐', 2], ['chick', 'جوجه', '🐤', 2],
    ['mouse', 'موش', '🐭', 2], ['rat', 'موش', '🐀', 2], ['wolf', 'گرگ', '🐺', 2], ['zebra', 'گورخر', '🦓', 2],
    ['panda', 'پاندا', '🐼', 2], ['koala', 'کوالا', '🐨', 2], ['kangaroo', 'کانگورو', '🦘', 3], ['snake', 'مار', '🐍', 2],
    ['spider', 'عنکبوت', '🕷️', 2], ['insect', 'حشره', '🐛', 2], ['whale', 'نهنگ', '🐋', 2], ['shark', 'کوسه', '🦈', 2],
    ['crab', 'خرچنگ', '🦀', 2], ['eagle', 'عقاب', '🦅', 2], ['parrot', 'طوطی', '🦜', 2], ['farm', 'مزرعه', '🚜', 2],
    ['zoo', 'باغ‌وحش', '🦁', 1], ['deer', 'گوزن', '🦌', 2], ['camel', 'شتر', '🐫', 2], ['donkey', 'الاغ', '🐴', 2],
    ['pet', 'حیوان خانگی', '🐕', 1], ['snow', 'برف', '❄️', 2], ['wind', 'باد', '🌬️', 2], ['storm', 'طوفان', '⛈️', 2],
    ['thunder', 'رعدوبرق', '🌩️', 2], ['leaf', 'برگ', '🍃', 2], ['grass', 'چمن', '🌱', 2], ['plant', 'گیاه', '🪴', 2],
    ['seed', 'دانه', '🌰', 2], ['forest', 'جنگل', '🌲', 2], ['river', 'رودخانه', '🏞️', 2], ['lake', 'دریاچه', '🏞️', 2],
    ['ocean', 'اقیانوس', '🌊', 2], ['beach', 'ساحل', '🏖️', 2], ['sand', 'شن', '🏖️', 2], ['stone', 'سنگ', '🪨', 2],
    ['rock', 'صخره', '🪨', 2], ['hill', 'تپه', '⛰️', 2], ['island', 'جزیره', '🏝️', 2], ['cave', 'غار', '🕳️', 2],
    ['fire', 'آتش', '🔥', 2], ['smoke', 'دود', '💨', 2], ['ice', 'یخ', '🧊', 2], ['mud', 'گِل', '🟤', 2],
    ['earth', 'زمین', '🌍', 2], ['world', 'جهان', '🌍', 2], ['spring', 'بهار', '🌸', 2], ['autumn', 'پاییز', '🍂', 2],
    ['sunny', 'آفتابی', '☀️', 2], ['rainy', 'بارانی', '🌧️', 2], ['windy', 'بادی', '🌬️', 2], ['cloudy', 'ابری', '☁️', 2],
    ['cold', 'سرد', '🥶', 1], ['warm', 'گرم', '🌤️', 2], ['cool', 'خنک', '😎', 2], ['wet', 'خیس', '💦', 2],
    ['dry', 'خشک', '🏜️', 2], ['head', 'سر', '🙂', 1], ['face', 'صورت', '😊', 1], ['hair', 'مو', '💇', 2],
    ['eye', 'چشم', '👁️', 2], ['ear', 'گوش', '👂', 2], ['mouth', 'دهان', '👄', 2], ['tooth', 'دندان', '🦷', 2],
    ['neck', 'گردن', '🧣', 2], ['arm', 'بازو', '💪', 2], ['leg', 'پا', '🦵', 2], ['knee', 'زانو', '🦵', 2],
    ['foot', 'پا', '🦶', 2], ['toe', 'انگشت پا', '🦶', 2], ['finger', 'انگشت', '👆', 2], ['heart', 'قلب', '❤️', 2],
    ['skin', 'پوست', '🧴', 2], ['doctor', 'پزشک', '👨‍⚕️', 2], ['nurse', 'پرستار', '👩‍⚕️', 2], ['dentist', 'دندان‌پزشک', '🦷', 3],
    ['hospital', 'بیمارستان', '🏥', 3], ['medicine', 'دارو', '💊', 3], ['sick', 'بیمار', '🤒', 2], ['healthy', 'سالم', '💪', 3],
    ['tired', 'خسته', '😴', 2], ['sleepy', 'خواب‌آلود', '😪', 2], ['hungry', 'گرسنه', '🍽️', 2], ['thirsty', 'تشنه', '🥤', 2],
    ['rest', 'استراحت', '🛋️', 2], ['mom', 'مامان', '👩', 1], ['boy', 'پسر', '👦', 1], ['girl', 'دختر', '👧', 2],
    ['man', 'مرد', '👨', 1], ['woman', 'زن', '👩', 2], ['child', 'کودک', '🧒', 2], ['aunt', 'خاله یا عمه', '👩', 2],
    ['uncle', 'عمو یا دایی', '👨', 2], ['cousin', 'پسرخاله یا دخترعمو', '🧑', 2], ['grandma', 'مادربزرگ', '👵', 2], ['grandpa', 'پدربزرگ', '👴', 2],
    ['neighbor', 'همسایه', '🏘️', 3], ['teacher', 'معلم', '👩‍🏫', 2], ['farmer', 'کشاورز', '👨‍🌾', 2], ['driver', 'راننده', '🚗', 2],
    ['pilot', 'خلبان', '👨‍✈️', 2], ['police', 'پلیس', '👮', 2], ['worker', 'کارگر', '👷', 2], ['singer', 'خواننده', '🎤', 2],
    ['artist', 'هنرمند', '🎨', 2], ['player', 'بازیکن', '⚽', 2], ['student', 'دانش‌آموز', '🧑‍🎓', 2], ['class', 'کلاس', '🏫', 2],
    ['page', 'صفحه', '📄', 2], ['pen', 'خودکار', '🖊️', 2], ['eraser', 'پاک‌کن', '🧽', 2], ['ruler', 'خط‌کش', '📏', 2],
    ['paper', 'کاغذ', '📄', 2], ['glue', 'چسب', '🧴', 2], ['scissors', 'قیچی', '✂️', 2], ['crayon', 'مدادشمعی', '🖍️', 2],
    ['paint', 'رنگ', '🎨', 2], ['lesson', 'درس', '📘', 2], ['answer', 'جواب', '✅', 2], ['word', 'کلمه', '🔤', 2],
    ['picture', 'تصویر', '🖼️', 2], ['music', 'موسیقی', '🎵', 2], ['math', 'ریاضی', '🔢', 2], ['test', 'آزمون', '📝', 2],
    ['notebook', 'دفتر', '📓', 2], ['marker', 'ماژیک', '🖍️', 2], ['map', 'نقشه', '🗺️', 1], ['number', 'عدد', '🔢', 2],
    ['walk', 'راه رفتن', '🚶', 2], ['stand', 'ایستادن', '🧍', 2], ['eat', 'خوردن', '🍽️', 1], ['drink', 'نوشیدن', '🥤', 2],
    ['sleep', 'خوابیدن', '😴', 2], ['wake', 'بیدار شدن', '⏰', 2], ['wash', 'شستن', '🧼', 2], ['dance', 'رقصیدن', '💃', 2],
    ['swim', 'شنا کردن', '🏊', 2], ['ride', 'سوار شدن', '🚲', 2], ['drive', 'رانندگی کردن', '🚗', 2], ['climb', 'بالا رفتن', '🧗', 2],
    ['catch', 'گرفتن', '🧤', 2], ['throw', 'پرتاب کردن', '⚾', 2], ['push', 'هل دادن', '🚪', 2], ['pull', 'کشیدن', '🪢', 2],
    ['open', 'باز کردن', '🚪', 2], ['close', 'بستن', '🚪', 2], ['give', 'دادن', '🎁', 2], ['take', 'برداشتن', '🤲', 2],
    ['make', 'ساختن', '🛠️', 2], ['see', 'دیدن', '👀', 1], ['watch', 'تماشا کردن', '📺', 2], ['listen', 'گوش دادن', '👂', 2],
    ['speak', 'صحبت کردن', '🗣️', 2], ['talk', 'حرف زدن', '💬', 2], ['tell', 'گفتن', '🗨️', 2], ['ask', 'پرسیدن', '❓', 2],
    ['help', 'کمک کردن', '🤝', 2], ['work', 'کار کردن', '💼', 2], ['clean', 'تمیز کردن', '🧹', 2], ['draw', 'نقاشی کشیدن', '✏️', 2],
    ['read', 'خواندن', '📖', 2], ['write', 'نوشتن', '✍️', 2], ['count', 'شمردن', '🔢', 2], ['find', 'پیدا کردن', '🔍', 2],
    ['lose', 'گم کردن', '🧦', 2], ['buy', 'خریدن', '🛒', 2], ['sell', 'فروختن', '🏪', 2], ['pay', 'پرداخت کردن', '💳', 2],
    ['wait', 'صبر کردن', '⏳', 2], ['stop', 'ایستادن', '🛑', 2], ['start', 'شروع کردن', '🚦', 2], ['live', 'زندگی کردن', '🏡', 2],
    ['love', 'دوست داشتن', '❤️', 2], ['need', 'نیاز داشتن', '🙏', 2], ['think', 'فکر کردن', '🤔', 2], ['smile', 'لبخند زدن', '😊', 2],
    ['laugh', 'خندیدن', '😂', 2], ['cry', 'گریه کردن', '😢', 2], ['share', 'قسمت کردن', '🤝', 2], ['carry', 'حمل کردن', '🎒', 2],
    ['hold', 'نگه داشتن', '🤲', 2], ['touch', 'لمس کردن', '👆', 2], ['smell', 'بو کردن', '👃', 2], ['taste', 'چشیدن', '👅', 2],
    ['build', 'ساختن', '🧱', 2], ['fix', 'تعمیر کردن', '🔧', 1], ['break', 'شکستن', '💔', 2], ['turn', 'چرخیدن', '🔄', 2],
    ['move', 'حرکت کردن', '🏃', 2], ['bring', 'آوردن', '📦', 2], ['meet', 'ملاقات کردن', '🤝', 2], ['visit', 'بازدید کردن', '🏛️', 2],
    ['travel', 'سفر کردن', '✈️', 2], ['hurry', 'عجله کردن', '🏃', 2], ['small', 'کوچک', '🔹', 1], ['tall', 'بلندقد', '🧍', 2],
    ['short', 'کوتاه', '📏', 2], ['old', 'پیر یا قدیمی', '👴', 1], ['new', 'جدید', '✨', 2], ['young', 'جوان', '🧒', 2],
    ['bad', 'بد', '👎', 2], ['sad', 'غمگین', '😢', 2], ['angry', 'عصبانی', '😠', 2], ['dirty', 'کثیف', '🧽', 2],
    ['fast', 'سریع', '⚡', 2], ['slow', 'آهسته', '🐢', 2], ['loud', 'بلند (صدا)', '📢', 2], ['quiet', 'ساکت', '🤫', 2],
    ['hard', 'سخت', '🧱', 2], ['soft', 'نرم', '☁️', 2], ['strong', 'قوی', '💪', 2], ['weak', 'ضعیف', '🪶', 2],
    ['kind', 'مهربان', '💗', 2], ['funny', 'خنده‌دار', '😂', 2], ['nice', 'خوب و مهربان', '😊', 2], ['sour', 'ترش', '🍋', 2],
    ['salty', 'شور', '🧂', 2], ['fresh', 'تازه', '🥬', 2], ['ready', 'آماده', '✅', 2], ['busy', 'پرمشغله', '🐝', 2],
    ['free', 'آزاد', '🕊️', 2], ['easy', 'آسان', '😌', 2], ['early', 'زود', '🌅', 2], ['late', 'دیر', '🌙', 2],
    ['right', 'درست', '✅', 2], ['wrong', 'غلط', '❌', 2], ['same', 'یکسان', '🟰', 2], ['empty', 'خالی', '🕳️', 2],
    ['full', 'پر', '🈵', 2], ['high', 'بالا', '🔝', 2], ['low', 'پایین', '🔽', 2], ['near', 'نزدیک', '📍', 2],
    ['far', 'دور', '🏞️', 2], ['first', 'اول', '1️⃣', 2], ['last', 'آخر', '🔚', 2], ['next', 'بعدی', '➡️', 2],
    ['second', 'دوم', '2️⃣', 2], ['third', 'سوم', '3️⃣', 2], ['shop', 'مغازه', '🏪', 2], ['store', 'فروشگاه', '🏬', 2],
    ['market', 'بازار', '🛒', 2], ['bank', 'بانک', '🏦', 2], ['street', 'خیابان', '🛣️', 2], ['road', 'جاده', '🛣️', 2],
    ['city', 'شهر', '🏙️', 2], ['town', 'شهرک', '🏘️', 2], ['village', 'روستا', '🏡', 3], ['car', 'ماشین', '🚗', 1],
    ['taxi', 'تاکسی', '🚕', 2], ['plane', 'هواپیما', '✈️', 2], ['bike', 'دوچرخه', '🚲', 2], ['truck', 'کامیون', '🚚', 2],
    ['wheel', 'چرخ', '🛞', 2], ['ticket', 'بلیت', '🎫', 2], ['station', 'ایستگاه', '🚉', 2], ['airport', 'فرودگاه', '🛫', 3],
    ['hotel', 'هتل', '🏨', 2], ['museum', 'موزه', '🏛️', 2], ['cinema', 'سینما', '🎬', 2], ['playground', 'زمین بازی', '🛝', 3],
    ['pool', 'استخر', '🏊', 2], ['bridge', 'پل', '🌉', 2], ['day', 'روز', '☀️', 1], ['morning', 'صبح', '🌅', 2],
    ['noon', 'ظهر', '☀️', 2], ['evening', 'عصر', '🌆', 2], ['today', 'امروز', '📅', 2], ['tomorrow', 'فردا', '📅', 3],
    ['yesterday', 'دیروز', '📅', 3], ['week', 'هفته', '🗓️', 2], ['month', 'ماه', '🗓️', 2], ['year', 'سال', '🗓️', 2],
    ['hour', 'ساعت', '⏰', 2], ['minute', 'دقیقه', '⏱️', 2], ['before', 'قبل از', '⬅️', 2], ['always', 'همیشه', '♾️', 2],
    ['never', 'هرگز', '🚫', 2], ['often', 'اغلب', '🔁', 2], ['sometimes', 'گاهی', '🔁', 3], ['now', 'حالا', '📍', 2],
    ['soon', 'به‌زودی', '⏳', 2], ['again', 'دوباره', '🔁', 2], ['very', 'خیلی', '❗', 2], ['with', 'با', '🤝', 1],
    ['from', 'از', '⬅️', 1], ['into', 'به داخل', '📥', 2], ['about', 'درباره', '💭', 2], ['under', 'زیر', '⬇️', 2],
    ['over', 'روی', '⬆️', 2], ['between', 'بین', '↔️', 2], ['because', 'چون', '💡', 2], ['people', 'مردم', '👥', 2],
    ['back', 'پشت', '🔙', 1], ['sail', 'بادبان', '⛵', 2], ['tail', 'دم', '🐒', 2], ['brown', 'قهوه‌ای', '🟤', 2],
    ['knock', 'در زدن', '🚪', 2], ['wrist', 'مچ دست', '💪', 2], ['wrap', 'کادو کردن', '🎁', 2], ['doll', 'عروسک', '🪆', 2],
    ['kiss', 'بوسیدن', '😘', 2], ['off', 'خاموش', '⏹️', 1], ['puff', 'پف کردن', '💨', 2], ['buzz', 'وزوز کردن', '🐝', 2],
    ['fizz', 'شرشر کردن', '🫧', 2], ['action', 'عمل', '🎬', 2], ['vacation', 'تعطیلات', '🏖️', 3], ['nation', 'سرزمین', '🌍', 2],
    ['invitation', 'دعوت‌نامه', '💌', 3], ['direction', 'جهت', '🧭', 3], ['collection', 'مجموعه', '🗃️', 3], ['know', 'دانستن', '🧠', 2],
    ['won', 'برد', '🏆', 2], ['son', 'پسر', '👦', 2], ['pair', 'جفت', '👟', 2], ['weather', 'هوا', '🌦️', 3],
    ['four', 'چهار', '4️⃣', 2], ['hear', 'شنیدن', '👂', 2], ['here', 'اینجا', '📍', 2], ['blue', 'آبی', '🔵', 2],
    ['eight', 'هشت', '8️⃣', 2], ['which', 'کدام', '❓', 2], ['witch', 'جادوگر', '🧙‍♀️', 2], ['their', 'مال آن‌ها', '👥', 2],
    ['there', 'آنجا', '📍', 2], ['your', 'مال تو', '🫵', 2], ['cape', 'شنل', '🦸', 2], ['hope', 'امید', '🌟', 2],
    ['cute', 'بامزه', '🥰', 2], ['rope', 'طناب', '🪢', 2], ['kite', 'بادبادک', '🪁', 2], ['late', 'دیر', '🌙', 2],
    ['wait', 'صبر کردن', '⏳', 2], ['train', 'قطار', '🚂', 2], ['rain', 'باران', '🌧️', 2], ['play', 'بازی کردن', '🎮', 2],
    ['book', 'کتاب', '📖', 2], ['look', 'نگاه کردن', '👀', 2], ['good', 'خوب', '👍', 2], ['moon', 'ماه', '🌙', 2],
    ['food', 'غذا', '🍔', 2], ['school', 'مدرسه', '🏫', 2], ['cool', 'خنک', '😎', 2], ['spoon', 'قاشق', '🥄', 2],
    ['bird', 'پرنده', '🐦', 2], ['girl', 'دختر', '👧', 2], ['shirt', 'پیراهن', '👕', 2], ['turn', 'چرخیدن', '🔄', 2],
    ['hurt', 'درد گرفتن', '🤕', 2], ['water', 'آب', '💧', 2], ['flower', 'گل', '🌸', 2], ['house', 'خانه', '🏠', 2],
    ['pick', 'برداشتن', '🤏', 1], ['pack', 'بسته‌بندی کردن', '🎒', 2], ['name', 'نام', '🏷️', 2], ['game', 'بازی', '🎮', 2],
    ['this', 'این', '👉', 1], ['bath', 'حمام', '🛁', 2], ['queen', 'ملکه', '👸', 2], ['feet', 'پاها', '🦶', 2],
    ['seat', 'صندلی', '💺', 2], ['say', 'گفتن', '🗣️', 2], ['mail', 'نامه', '📮', 2], ['too', 'همچنین', '➕', 2],
    ['round', 'گرد', '⚪', 2], ['sound', 'صدا', '🔊', 2], ['found', 'پیدا کرد', '🔍', 2], ['down', 'پایین', '⬇️', 2],
    ['shout', 'فریاد زدن', '📣', 2], ['clown', 'دلقک', '🤡', 2], ['knight', 'شوالیه', '🛡️', 2], ['ball', 'توپ', '⚽', 1],
    ['call', 'زنگ زدن', '📞', 2], ['fall', 'افتادن', '🍂', 2], ['question', 'پرسش', '❓', 2], ['attention', 'توجه', '👀', 3],
    ['section', 'بخش', '📑', 3], ['fraction', 'کسر', '➗', 3]
  ];

  /* بانک یکپارچه کلمات: از بانک واژگان + کلمات تکمیلی ساخته می‌شود */
  (function buildWordBank() {
    var map = new Map();
    (EA_DATA.vocab || []).forEach(function (cat) {
      cat.words.forEach(function (item) {
        if (!/^[a-z]+$/.test(item.w)) return;
        var lv = item.w.length <= 4 ? 2 : item.w.length <= 6 ? 3 : 4;
        if (!map.has(item.w)) map.set(item.w, { w: item.w, fa: item.fa, e: item.e, level: lv, cat: cat.id, ex: item.ex });
      });
    });
    extra.concat(extraMore).concat(EA_DATA.bankMore || []).forEach(function (row) {
      var w = row[0];
      if (!/^[a-z]+$/.test(w)) return;
      if (map.has(w)) {
        var cur = map.get(w);
        if (!cur.ex) cur.ex = 'I can see a ' + w + '.';
      } else {
        map.set(w, { w: w, fa: row[1], e: row[2], level: row[3], cat: 'extra' });
      }
    });
    /* برای کلمه‌های تکمیلی یک جمله نمونه ساده بساز */
    map.forEach(function (item) {
      if (!item.ex) item.ex = 'This is a ' + item.w + '.';
    });
    EA_DATA.wordBank = Array.from(map.values());
    EA_DATA.wordIndex = {};
    EA_DATA.wordBank.forEach(function (x) { EA_DATA.wordIndex[x.w] = x; });
  })();

  /* مرحله‌های نوشتن کلمه: اول ۳ حرفی، بعد ۴، ۵ و ۶ حرفی — با کلمه‌های فراوان */
  EA_DATA.wordSteps = [3, 4, 5, 6].map(function (len) {
    var names = { 3: 'کلمه‌های ۳ حرفی', 4: 'کلمه‌های ۴ حرفی', 5: 'کلمه‌های ۵ حرفی', 6: 'کلمه‌های ۶ حرفی' };
    var words = EA_DATA.wordBank.filter(function (x) {
      return x.w.length === len && /^[a-z]+$/.test(x.w) && x.fa && x.e;
    }).map(function (x) { return x.w; });
    return { id: 'step' + len, len: len, title: names[len], words: words, target: 12 };
  });

  /* الگوهای املایی مهم */
  EA_DATA.spellingPatterns = [
    { id: 'ck', title: 'ck در پایان کلمه', rule: 'بعد از صدای کوتاه، صدای «ک» در پایان کلمه اغلب با ck نوشته می‌شود: duck، sock، kick. اما در آغاز کلمه با c یا k: cat، kite.', examples: ['duck', 'back', 'sock', 'neck', 'truck', 'kick', 'clock', 'ticket', 'black', 'pick', 'pack', 'rocket', 'pocket', 'bucket', 'jacket'], look: 'دقت کن: picnic و music در پایان c دارند، نه ck.' },
    { id: 'silent-e', title: 'e بی‌صدا (Magic e)', rule: 'وقتی e در پایان کلمه‌ای مثل cake باشد، صدای مصوت قبلش را بلند می‌کند: cap → cape، kit → kite، hop → hope. خود e خوانده نمی‌شود ولی نوشته می‌شود.', examples: ['cake', 'kite', 'nose', 'home', 'bike', 'rope', 'cute', 'late', 'cape', 'hope', 'name', 'game', 'five', 'nine'], look: 'کلمه‌های cake، bike و home از خانواده Magic e هستند.' },
    { id: 'sh-ch-th', title: 'sh، ch، th', rule: 'این دو حرف با هم یک صدا می‌سازند: sh = «ش»، ch = «چ»، th = زبان بین دندان‌ها. هر دو حرف را کنار هم بنویس.', examples: ['ship', 'shop', 'fish', 'chair', 'cheese', 'lunch', 'three', 'this', 'bath', 'mother', 'father', 'wash', 'brush', 'catch', 'beach', 'shoe'], look: 'صدای «ش» را با sh بنویس، نه sh/ch را با هم قاطی کن.' },
    { id: 'ee-ea', title: 'ee و ea', rule: 'هر دو صدای بلند «ای» می‌دهند. بعضی کلمه‌ها با ee و بعضی با ea نوشته می‌شوند: tree، green، bee / sea، read، eat. باید هر کلمه را جداگانه به خاطر بسپاری.', examples: ['tree', 'green', 'bee', 'sleep', 'sea', 'read', 'eat', 'beach', 'clean', 'teacher', 'sweet', 'queen', 'feet', 'seat', 'meat', 'team'], look: 'tree با ee است، اما sea با ea.' },
    { id: 'ai-ay', title: 'ai و ay', rule: 'صدای بلند «ای»: ai بیشتر در وسط کلمه می‌آید (rain، train، wait) و ay در پایان کلمه (play، day، say، today).', examples: ['rain', 'train', 'wait', 'paint', 'play', 'day', 'say', 'today', 'mail', 'tail', 'chair', 'sail'], look: 'در play و day صدای «ای» با ay نوشته می‌شود.' },
    { id: 'oo', title: 'oo بلند و کوتاه', rule: 'oo دو صدا دارد: بلند مثل moon، food، school و کوتاه مثل book، look، good. هر دو با oo نوشته می‌شوند.', examples: ['moon', 'food', 'school', 'spoon', 'book', 'look', 'good', 'foot', 'cook', 'pool', 'room', 'door', 'cool', 'too', 'zoo'], look: 'book و moon هر دو oo دارند، اما صدایشان فرق دارد.' },
    { id: 'ow-ou', title: 'ow و ou', rule: 'صدای «اَو»: ou در وسط کلمه (house، mouse، cloud) و ow در پایان یا قبل از n (cow، now، town، brown).', examples: ['house', 'mouse', 'cloud', 'cow', 'now', 'town', 'brown', 'flower', 'round', 'sound', 'found', 'down', 'shout', 'clown'], look: 'house با ou است؛ cow با ow.' },
    { id: 'er-ir-ur', title: 'er، ir، ur', rule: 'این سه الگو اغلب صدای «اِر» می‌دهند: teacher، bird، nurse، turn. برای نوشتن باید کلمه را حفظ کنی.', examples: ['teacher', 'water', 'dinner', 'bird', 'girl', 'shirt', 'nurse', 'turn', 'hurt', 'purple', 'mother', 'father', 'sister', 'brother', 'winter', 'summer', 'garden'], look: 'bird با ir است، nurse با ur و teacher با er.' },
    { id: 'kn-wr', title: 'kn و wr (حرف بی‌صدا)', rule: 'در kn حرف k خوانده نمی‌شود: know، knee، knife. در wr حرف w خوانده نمی‌شود: write، wrong، wrist.', examples: ['know', 'knee', 'knife', 'knock', 'write', 'wrong', 'wrist', 'wrap', 'knight', 'writer'], look: 'write با wr شروع می‌شود، نه r تنها.' },
    { id: 'double', title: 'حروف دوتایی ll، ss، ff، zz', rule: 'در پایان بعضی کلمه‌های کوتاه حرف آخر دوتا نوشته می‌شود: ball، bell، hill، class، kiss، off، puff، buzz. صدای دوتایی شنیده نمی‌شود ولی باید نوشته شود.', examples: ['ball', 'bell', 'hill', 'doll', 'class', 'kiss', 'off', 'puff', 'buzz', 'fizz', 'call', 'fall', 'tall', 'wall', 'small', 'full'], look: 'bell با ll است، نه l تنها.' },
    { id: 'tion', title: 'tion در پایان کلمه', rule: 'در کلمه‌های بلند، tion در پایان صدای «شِن» می‌دهد: station، question، action، vacation. با t شروع می‌شود نه sh.', examples: ['station', 'question', 'action', 'vacation', 'nation', 'invitation', 'direction', 'collection', 'attention', 'section', 'fraction'], look: 'station با tion نوشته می‌شود، نه shen.' }
  ];

  /* کلمات شبیه هم: انتخاب املای درست در جمله */
  EA_DATA.confusedWords = [
    { a: 'their', faA: 'مال آن‌ها', b: 'there', faB: 'آنجا', sentence: 'The children put ___ bags on the table.', answer: 'their', explain: 'برای مالکیت از their استفاده می‌کنیم: bags مال بچه‌هاست.' },
    { a: 'there', faA: 'آنجا', b: 'their', faB: 'مال آن‌ها', sentence: 'Look! The cat is over ___.', answer: 'there', explain: 'برای مکان از there استفاده می‌کنیم: آنجا.' },
    { a: 'to', faA: 'به', b: 'too', faB: 'همچنین / خیلی', sentence: 'I go ___ school by bus.', answer: 'to', explain: 'to برای جهت و مقصد است: به مدرسه.' },
    { a: 'too', faA: 'همچنین / خیلی', b: 'to', faB: 'به', sentence: 'I like apples, and my sister likes apples ___.', answer: 'too', explain: 'too یعنی «همچنین» و معمولاً در پایان جمله می‌آید.' },
    { a: 'two', faA: 'دو', b: 'too', faB: 'همچنین / خیلی', sentence: 'I have ___ cats at home.', answer: 'two', explain: 'two عدد ۲ است.' },
    { a: 'here', faA: 'اینجا', b: 'hear', faB: 'شنیدن', sentence: 'Come ___, please. Sit next to me.', answer: 'here', explain: 'here یعنی اینجا؛ hear یعنی شنیدن.' },
    { a: 'hear', faA: 'شنیدن', b: 'here', faB: 'اینجا', sentence: 'I can ___ the birds singing.', answer: 'hear', explain: 'hear فعل شنیدن است.' },
    { a: 'sea', faA: 'دریا', b: 'see', faB: 'دیدن', sentence: 'We swim in the blue ___.', answer: 'sea', explain: 'sea یعنی دریا؛ see یعنی دیدن.' },
    { a: 'see', faA: 'دیدن', b: 'sea', faB: 'دریا', sentence: 'I can ___ a big ship.', answer: 'see', explain: 'see فعل دیدن است.' },
    { a: 'son', faA: 'پسر', b: 'sun', faB: 'خورشید', sentence: 'The ___ is bright in the sky.', answer: 'sun', explain: 'sun یعنی خورشید؛ son یعنی پسر.' },
    { a: 'no', faA: 'نه', b: 'know', faB: 'دانستن', sentence: 'I ___ the answer!', answer: 'know', explain: 'know فعل دانستن است و k آن خوانده نمی‌شود.' },
    { a: 'right', faA: 'درست / راست', b: 'write', faB: 'نوشتن', sentence: 'Please ___ your name on the paper.', answer: 'write', explain: 'write فعل نوشتن است؛ w آن خوانده نمی‌شود.' },
    { a: 'new', faA: 'جدید', b: 'knew', faB: 'می‌دانست', sentence: 'I have a ___ red bag.', answer: 'new', explain: 'new یعنی جدید؛ knew گذشته فعل know است.' },
    { a: 'one', faA: 'یک', b: 'won', faB: 'برد', sentence: 'Our team ___ the football game!', answer: 'won', explain: 'won گذشته فعل win (بردن) است.' },
    { a: 'your', faA: 'مال تو', b: 'you\'re', faB: 'تو هستی', sentence: 'Is this ___ red bag?', answer: 'your', explain: 'your یعنی «مال تو». you\'re کوتاه‌شده you are است.' },
    { a: 'then', faA: 'بعد', b: 'than', faB: 'از (مقایسه)', sentence: 'I ate lunch and ___ I went to the park.', answer: 'then', explain: 'then یعنی «بعد، سپس». than برای مقایسه است.' },
    { a: 'of', faA: 'از', b: 'off', faB: 'خاموش', sentence: 'Please turn ___ the light.', answer: 'off', explain: 'off یعنی خاموش یا دور. of یعنی «از».' },
    { a: 'lose', faA: 'گم کردن', b: 'loose', faB: 'شل', sentence: 'My tooth is ___.', answer: 'loose', explain: 'loose یعنی شل و لق؛ lose فعل گم کردن است.' },
    { a: 'quiet', faA: 'ساکت', b: 'quite', faB: 'خیلی', sentence: 'Please be ___ in the library.', answer: 'quiet', explain: 'quiet یعنی ساکت؛ quite یعنی خیلی یا نسبتاً.' },
    { a: 'bear', faA: 'خرس', b: 'bare', faB: 'برهنه', sentence: 'I saw a big brown ___ in the zoo.', answer: 'bear', explain: 'bear یعنی خرس؛ bare یعنی بی‌پوشش.' },
    { a: 'week', faA: 'هفته', b: 'weak', faB: 'ضعیف', sentence: 'We go to school five days a ___.', answer: 'week', explain: 'week یعنی هفته؛ weak یعنی ضعیف.' },
    { a: 'write', faA: 'نوشتن', b: 'right', faB: 'درست', sentence: 'Your answer is ___!', answer: 'right', explain: 'right یعنی درست؛ write فعل نوشتن است.' },
    { a: 'wait', faA: 'صبر کردن', b: 'weight', faB: 'وزن', sentence: 'Please ___ for me at the gate.', answer: 'wait', explain: 'wait یعنی منتظر ماندن؛ weight یعنی وزن.' },
    { a: 'flower', faA: 'گل', b: 'flour', faB: 'آرد', sentence: 'My mom buys ___ to make bread.', answer: 'flour', explain: 'flour یعنی آرد؛ flower یعنی گل.' },
    { a: 'hole', faA: 'سوراخ', b: 'whole', faB: 'کامل', sentence: 'I ate the ___ apple.', answer: 'whole', explain: 'whole یعنی کامل و تمام؛ hole یعنی سوراخ.' },
    { a: 'tail', faA: 'دم', b: 'tale', faB: 'قصه', sentence: 'The dog has a long ___.', answer: 'tail', explain: 'tail دم حیوان است؛ tale یعنی قصه.' },
    { a: 'dear', faA: 'عزیز', b: 'deer', faB: 'گوزن', sentence: 'We saw a ___ in the forest.', answer: 'deer', explain: 'deer یعنی گوزن؛ dear یعنی عزیز.' },
    { a: 'meat', faA: 'گوشت', b: 'meet', faB: 'ملاقات کردن', sentence: 'Nice to ___ you!', answer: 'meet', explain: 'meet فعل ملاقات کردن است؛ meat یعنی گوشت.' },
    { a: 'pear', faA: 'گلابی', b: 'pair', faB: 'جفت', sentence: 'I put on a new ___ of shoes.', answer: 'pair', explain: 'pair یعنی جفت؛ pear یک میوه است.' },
    { a: 'road', faA: 'جاده', b: 'rode', faB: 'سوار شد', sentence: 'He ___ his bike to school.', answer: 'rode', explain: 'rode گذشته فعل ride است؛ road یعنی جاده.' },
    { a: 'some', faA: 'بعضی', b: 'sum', faB: 'جمع', sentence: 'What is the ___ of two and three?', answer: 'sum', explain: 'sum یعنی حاصل جمع؛ some یعنی مقداری.' },
    { a: 'weather', faA: 'هوا', b: 'whether', faB: 'آیا', sentence: 'The ___ is sunny today.', answer: 'weather', explain: 'weather یعنی وضعیت هوا؛ whether یعنی آیا.' },
    { a: 'break', faA: 'شکستن', b: 'brake', faB: 'ترمز', sentence: 'Stop the car with the ___.', answer: 'brake', explain: 'brake یعنی ترمز؛ break یعنی شکستن.' },
    { a: 'four', faA: 'چهار', b: 'for', faB: 'برای', sentence: 'This gift is ___ you.', answer: 'for', explain: 'for یعنی برای؛ four عدد چهار است.' },
    { a: 'know', faA: 'دانستن', b: 'no', faB: 'نه', sentence: 'I ___ the right answer.', answer: 'know', explain: 'know فعل دانستن است؛ no یعنی نه.' },
    { a: 'one', faA: 'یک', b: 'won', faB: 'برد', sentence: 'We ___ the game yesterday!', answer: 'won', explain: 'won گذشته فعل win است.' },
    { a: 'sun', faA: 'خورشید', b: 'son', faB: 'پسر', sentence: 'Their ___ plays football.', answer: 'son', explain: 'son یعنی پسر؛ sun یعنی خورشید.' },
    { a: 'buy', faA: 'خریدن', b: 'by', faB: 'با', sentence: 'We go to school ___ bus.', answer: 'by', explain: 'by یعنی با وسیله نقلیه؛ buy یعنی خریدن.' },
    { a: 'which', faA: 'کدام', b: 'witch', faB: 'جادوگر', sentence: 'The ___ has a black hat.', answer: 'witch', explain: 'witch یعنی جادوگر؛ which کلمه پرسشی کدام است.' }
  ];

  /* تمرین‌های جمله‌سازی: شش نوع تمرین */
  EA_DATA.sentenceLab = {
    reorder: [
      { id: 'r1', en: 'I went to the park yesterday.', fa: 'دیروز به پارک رفتم.', emoji: '🏞️' },
      { id: 'r2', en: 'My mom made a delicious cake.', fa: 'مامانم یک کیک خوشمزه پخت.', emoji: '🎂' },
      { id: 'r3', en: 'The cat is sleeping on the sofa.', fa: 'گربه روی مبل خوابیده است.', emoji: '🐈' },
      { id: 'r4', en: 'We play football after school.', fa: 'ما بعد از مدرسه فوتبال بازی می‌کنیم.', emoji: '⚽' },
      { id: 'r5', en: 'She reads a story every night.', fa: 'او هر شب یک داستان می‌خواند.', emoji: '📖' },
      { id: 'r6', en: 'The little bird can fly high.', fa: 'پرنده کوچک می‌تواند بالا پرواز کند.', emoji: '🐦' },
      { id: 'r7', en: 'I want to be a scientist.', fa: 'من می‌خواهم دانشمند شوم.', emoji: '👩‍🔬' },
      { id: 'r8', en: 'My friend gave me a pencil.', fa: 'دوستم به من یک مداد داد.', emoji: '✏️' },
      { id: 'r9', en: 'We must protect the forest.', fa: 'ما باید از جنگل محافظت کنیم.', emoji: '🌲' },
      { id: 'r10', en: 'The children sang a song together.', fa: 'بچه‌ها با هم آواز خواندند.', emoji: '🎵' },
      { id: 'r11', en: 'My brother likes to draw robots.', fa: 'برادرم دوست دارد ربات بکشد.', emoji: '🤖' },
      { id: 'r12', en: 'Tomorrow we will visit the museum.', fa: 'فردا از موزه بازدید می‌کنیم.', emoji: '🏛️' },
      { id: 'r13', en: 'My dad washes the car on Friday.', fa: 'پدرم جمعه‌ها ماشین را می‌شوید.', emoji: '🚗' },
      { id: 'r14', en: 'The baby is sleeping in the bed.', fa: 'نوزاد در تخت خوابیده است.', emoji: '👶' },
      { id: 'r15', en: 'I brush my teeth every morning.', fa: 'هر صبح دندان‌هایم را مسواک می‌زنم.', emoji: '🪥' },
      { id: 'r16', en: 'We buy fresh bread from the shop.', fa: 'از مغازه نان تازه می‌خریم.', emoji: '🍞' },
      { id: 'r17', en: 'The teacher gave us new books.', fa: 'معلم به ما کتاب‌های جدید داد.', emoji: '📚' },
      { id: 'r18', en: 'My sister likes to sing songs.', fa: 'خواهرم دوست دارد آهنگ بخواند.', emoji: '🎤' },
      { id: 'r19', en: 'We saw a big elephant at the zoo.', fa: 'در باغ‌وحش فیل بزرگی دیدیم.', emoji: '🐘' },
      { id: 'r20', en: 'I help my mom in the kitchen.', fa: 'در آشپزخانه به مامانم کمک می‌کنم.', emoji: '🍳' },
      { id: 'r21', en: 'The train arrives at nine o\'clock.', fa: 'قطار ساعت نه می‌رسد.', emoji: '🚆' },
      { id: 'r22', en: 'My shoes are under the chair.', fa: 'کفش‌هایم زیر صندلی است.', emoji: '👟' },
      { id: 'r23', en: 'She draws a colorful butterfly.', fa: 'او پروانه‌ای رنگارنگ می‌کشد.', emoji: '🦋' },
      { id: 'r24', en: 'We eat rice and fish for dinner.', fa: 'شام برنج و ماهی می‌خوریم.', emoji: '🍚' }
    ],
    fill: [
      { id: 'f1', before: 'The cat sat', after: 'the mat.', answer: 'on', fa: 'گربه روی زیرانداز نشست.', hint: 'حرف اضافه مکان: روی' },
      { id: 'f2', before: 'I can see', after: 'dog in the garden.', answer: 'a', fa: 'من یک سگ در باغ می‌بینم.', hint: 'حرف تعریف نامعین برای یک چیز' },
      { id: 'f3', before: 'She', after: 'a red hat.', answer: 'has', fa: 'او یک کلاه قرمز دارد.', hint: 'فعل داشتن برای she' },
      { id: 'f4', before: 'The sun', after: 'hot today.', answer: 'is', fa: 'امروز خورشید داغ است.', hint: 'فعل to be برای مفرد' },
      { id: 'f5', before: 'We', after: 'to the zoo yesterday.', answer: 'went', fa: 'دیروز به باغ‌وحش رفتیم.', hint: 'گذشته فعل go' },
      { id: 'f6', before: 'My sister', after: 'milk every morning.', answer: 'drinks', fa: 'خواهرم هر صبح شیر می‌نوشد.', hint: 'فعل نوشیدن برای she (با s)' },
      { id: 'f7', before: 'The fish is', after: 'the pond.', answer: 'in', fa: 'ماهی داخل برکه است.', hint: 'حرف اضافه: داخل' },
      { id: 'f8', before: 'I am hungry. I want', after: 'apple.', answer: 'an', fa: 'گرسنه‌ام. یک سیب می‌خواهم.', hint: 'قبل از صدای مصوت an می‌آید' },
      { id: 'f9', before: 'They', after: 'football every Friday.', answer: 'play', fa: 'آن‌ها هر جمعه فوتبال بازی می‌کنند.', hint: 'فعل بازی کردن' },
      { id: 'f10', before: 'The baby is', after: 'in the bed.', answer: 'sleeping', fa: 'نوزاد در تخت خوابیده است.', hint: 'حال استمراری فعل sleep' },
      { id: 'f11', before: 'There', after: 'two birds in the tree.', answer: 'are', fa: 'دو پرنده در درخت هستند.', hint: 'فعل to be برای جمع' },
      { id: 'f12', before: 'I', after: 'a new book yesterday.', answer: 'bought', fa: 'دیروز یک کتاب جدید خریدم.', hint: 'گذشته فعل buy' },
      { id: 'f13', before: 'The children are', after: 'in the park.', answer: 'playing', fa: 'بچه‌ها در پارک بازی می‌کنند.', hint: 'حال استمراری فعل play' },
      { id: 'f14', before: 'My shoes are', after: 'the bed.', answer: 'under', fa: 'کفش‌هایم زیر تخت است.', hint: 'حرف اضافه: زیر' },
      { id: 'f15', before: 'My father', after: 'tea every morning.', answer: 'drinks', fa: 'پدرم هر صبح چای می‌نوشد.', hint: 'فعل نوشیدن برای he (با s)' },
      { id: 'f16', before: 'The children', after: 'in the playground.', answer: 'play', fa: 'بچه‌ها در زمین بازی بازی می‌کنند.', hint: 'فعل بازی کردن برای جمع' },
      { id: 'f17', before: 'I', after: 'my homework after school.', answer: 'do', fa: 'بعد از مدرسه تکالیفم را انجام می‌دهم.', hint: 'فعل انجام دادن برای I' },
      { id: 'f18', before: 'There', after: 'many flowers in the garden.', answer: 'are', fa: 'گل‌های زیادی در باغ هستند.', hint: 'فعل to be برای جمع' },
      { id: 'f19', before: 'The bird', after: 'in the tree.', answer: 'sings', fa: 'پرنده در درخت آواز می‌خواند.', hint: 'فعل آواز خواندن برای پرنده (با s)' },
      { id: 'f20', before: 'We', after: 'a movie last night.', answer: 'watched', fa: 'دیشب فیلم تماشا کردیم.', hint: 'گذشته فعل watch' },
      { id: 'f21', before: 'My mother', after: 'a cake for my birthday.', answer: 'made', fa: 'مامانم برای تولدم کیک پخت.', hint: 'گذشته فعل make' },
      { id: 'f22', before: 'The cat is', after: 'the sofa.', answer: 'on', fa: 'گربه روی مبل است.', hint: 'حرف اضافه: روی' },
      { id: 'f23', before: 'I want', after: 'orange juice, please.', answer: 'some', fa: 'لطفاً کمی آب پرتقال می‌خواهم.', hint: 'کلمه مقدار برای چیزهای غیرقابل شمارش' },
      { id: 'f24', before: 'She', after: 'her hair every day.', answer: 'brushes', fa: 'او هر روز موهایش را برس می‌زند.', hint: 'فعل brush برای she (با es)' },
      { id: 'f25', before: 'The bus', after: 'at the station.', answer: 'stops', fa: 'اتوبوس در ایستگاه می‌ایستد.', hint: 'فعل stop برای اتوبوس (با s)' },
      { id: 'f26', before: 'They', after: 'their toys in the box.', answer: 'put', fa: 'آن‌ها اسباب‌بازی‌هایشان را در جعبه می‌گذارند.', hint: 'فعل گذاشتن' }
    ],
    choose: [
      { id: 'c1', sentence: 'She ___ a kind teacher.', options: ['is', 'are', 'am'], answer: 0, fa: 'او معلم مهربانی است.' },
      { id: 'c2', sentence: 'The boys ___ football in the park.', options: ['plays', 'play', 'playing'], answer: 1, fa: 'پسرها در پارک فوتبال بازی می‌کنند.' },
      { id: 'c3', sentence: 'I ___ an orange every day.', options: ['eat', 'eats', 'eating'], answer: 0, fa: 'من هر روز یک پرتقال می‌خورم.' },
      { id: 'c4', sentence: 'My father ___ a doctor.', options: ['are', 'am', 'is'], answer: 2, fa: 'پدرم پزشک است.' },
      { id: 'c5', sentence: 'The cat ___ on the sofa now.', options: ['sleep', 'sleeps', 'sleeping'], answer: 1, fa: 'گربه حالا روی مبل خوابیده است.' },
      { id: 'c6', sentence: 'We ___ to the zoo last Sunday.', options: ['go', 'went', 'goes'], answer: 1, fa: 'یکشنبه گذشته به باغ‌وحش رفتیم.' },
      { id: 'c7', sentence: 'This is my sister. ___ name is Lina.', options: ['His', 'Her', 'Their'], answer: 1, fa: 'این خواهر من است. اسمش لیناست.' },
      { id: 'c8', sentence: 'I have two ___.', options: ['book', 'bookes', 'books'], answer: 2, fa: 'من دو کتاب دارم.' },
      { id: 'c9', sentence: 'It is very cold. Put on your ___.', options: ['coat', 'shorts', 'sandals'], answer: 0, fa: 'هوا خیلی سرد است. پالتویت را بپوش.' },
      { id: 'c10', sentence: 'The rabbit can ___ very fast.', options: ['run', 'runs', 'running'], answer: 0, fa: 'خرگوش می‌تواند خیلی سریع بدود.' },
      { id: 'c11', sentence: 'There ___ a big tree in our garden.', options: ['is', 'are', 'have'], answer: 0, fa: 'یک درخت بزرگ در باغ ما هست.' },
      { id: 'c12', sentence: 'My mother ___ dinner every evening.', options: ['cook', 'cooks', 'cooking'], answer: 1, fa: 'مادرم هر شب شام می‌پزد.' },
      { id: 'c13', sentence: 'My mom ___ breakfast every morning.', options: ['cook', 'cooks', 'cooking'], answer: 1, fa: 'مامانم هر صبح صبحانه می‌پزد.' },
      { id: 'c14', sentence: 'I ___ to school by bus every day.', options: ['go', 'goes', 'going'], answer: 0, fa: 'من هر روز با اتوبوس به مدرسه می‌روم.' },
      { id: 'c15', sentence: 'The baby ___ now.', options: ['sleep', 'sleeps', 'is sleeping'], answer: 2, fa: 'نوزاد حالا خوابیده است.' },
      { id: 'c16', sentence: 'There ___ two cats on the sofa.', options: ['is', 'are', 'am'], answer: 1, fa: 'دو گربه روی مبل هستند.' },
      { id: 'c17', sentence: 'We ___ to the beach last summer.', options: ['go', 'went', 'goes'], answer: 1, fa: 'تابستان گذشته به ساحل رفتیم.' },
      { id: 'c18', sentence: 'This is my brother. ___ name is Ali.', options: ['His', 'Her', 'Their'], answer: 0, fa: 'این برادرم است. اسمش علی است.' },
      { id: 'c19', sentence: 'She ___ milk every morning.', options: ['drink', 'drinks', 'drinking'], answer: 1, fa: 'او هر صبح شیر می‌نوشد.' },
      { id: 'c20', sentence: 'I have three ___.', options: ['pen', 'penes', 'pens'], answer: 2, fa: 'من سه خودکار دارم.' },
      { id: 'c21', sentence: 'The soup is very ___. Be careful!', options: ['hot', 'cold', 'sweet'], answer: 0, fa: 'سوپ خیلی داغ است. مراقب باش!' },
      { id: 'c22', sentence: 'My father is a ___. He drives a bus.', options: ['driver', 'teacher', 'doctor'], answer: 0, fa: 'پدرم راننده است. او اتوبوس می‌راند.' },
      { id: 'c23', sentence: 'The children ___ playing in the yard.', options: ['is', 'am', 'are'], answer: 2, fa: 'بچه‌ها در حیاط بازی می‌کنند.' },
      { id: 'c24', sentence: 'I ___ a new book yesterday.', options: ['buy', 'buys', 'bought'], answer: 2, fa: 'دیروز یک کتاب جدید خریدم.' }
    ],
    picture: [
      { id: 'p1', emoji: '🐈', promptEn: 'Write about the cat.', promptFa: 'درباره گربه بنویس.', answer: 'I have a cat.', accepts: ['I have a cat.', 'This is a cat.', 'I see a cat.'], bank: ['I', 'have', 'a', 'cat', 'This', 'is', 'see'] },
      { id: 'p2', emoji: '🐶', promptEn: 'Write about the dog.', promptFa: 'درباره سگ بنویس.', answer: 'The dog is big.', accepts: ['The dog is big.', 'I have a dog.', 'This is a dog.', 'The dog can run.'], bank: ['The', 'dog', 'is', 'big', 'I', 'have', 'a', 'can', 'run'] },
      { id: 'p3', emoji: '☀️', promptEn: 'Write about the sun.', promptFa: 'درباره خورشید بنویس.', answer: 'The sun is hot.', accepts: ['The sun is hot.', 'The sun is bright.', 'The sun is yellow.', 'I see the sun.'], bank: ['The', 'sun', 'is', 'hot', 'bright', 'yellow', 'I', 'see'] },
      { id: 'p4', emoji: '🐟', promptEn: 'Write about the fish.', promptFa: 'درباره ماهی بنویس.', answer: 'The fish can swim.', accepts: ['The fish can swim.', 'The fish is in the water.', 'I see a fish.', 'The fish is red.'], bank: ['The', 'fish', 'can', 'swim', 'is', 'in', 'the', 'water', 'I', 'see', 'a', 'red'] },
      { id: 'p5', emoji: '🌳', promptEn: 'Write about the tree.', promptFa: 'درباره درخت بنویس.', answer: 'The tree is tall.', accepts: ['The tree is tall.', 'The tree is green.', 'I see a big tree.', 'The tree is big and green.'], bank: ['The', 'tree', 'is', 'tall', 'green', 'big', 'and', 'I', 'see', 'a'] },
      { id: 'p6', emoji: '🚌', promptEn: 'Write about the bus.', promptFa: 'درباره اتوبوس بنویس.', answer: 'The bus is yellow.', accepts: ['The bus is yellow.', 'The bus is big.', 'I go to school by bus.', 'I see a red bus.'], bank: ['The', 'bus', 'is', 'yellow', 'big', 'red', 'I', 'go', 'to', 'school', 'by', 'see', 'a'] },
      { id: 'p7', emoji: '👧', promptEn: 'Write about the girl.', promptFa: 'درباره دختر بنویس.', answer: 'The girl is happy.', accepts: ['The girl is happy.', 'She is happy.', 'The girl has a red hat.', 'She has a doll.'], bank: ['The', 'girl', 'is', 'happy', 'She', 'has', 'a', 'red', 'hat', 'doll'] },
      { id: 'p8', emoji: '🎂', promptEn: 'Write about the cake.', promptFa: 'درباره کیک بنویس.', answer: 'The cake is sweet.', accepts: ['The cake is sweet.', 'I like cake.', 'The cake is big.', 'I have a birthday cake.'], bank: ['The', 'cake', 'is', 'sweet', 'big', 'I', 'like', 'have', 'a', 'birthday'] },
      { id: 'p9', emoji: '🐰', promptEn: 'Write about the rabbit.', promptFa: 'درباره خرگوش بنویس.', answer: 'The rabbit is white.', accepts: ['The rabbit is white.', 'I see a rabbit.', 'The rabbit can hop.', 'This is a rabbit.'], bank: ['The', 'rabbit', 'is', 'white', 'I', 'see', 'a', 'can', 'hop', 'This'] },
      { id: 'p10', emoji: '🚗', promptEn: 'Write about the car.', promptFa: 'درباره ماشین بنویس.', answer: 'The car is red.', accepts: ['The car is red.', 'The car is fast.', 'I go in a car.', 'This is a car.'], bank: ['The', 'car', 'is', 'red', 'fast', 'I', 'go', 'in', 'a', 'This'] },
      { id: 'p11', emoji: '🐦', promptEn: 'Write about the bird.', promptFa: 'درباره پرنده بنویس.', answer: 'The bird can fly.', accepts: ['The bird can fly.', 'The bird is blue.', 'I see a bird.', 'The bird sings.'], bank: ['The', 'bird', 'can', 'fly', 'is', 'blue', 'I', 'see', 'sings', 'a'] },
      { id: 'p12', emoji: '🌸', promptEn: 'Write about the flower.', promptFa: 'درباره گل بنویس.', answer: 'The flower is pink.', accepts: ['The flower is pink.', 'I like flowers.', 'The flower is pretty.', 'This is a flower.'], bank: ['The', 'flower', 'is', 'pink', 'I', 'like', 'flowers', 'pretty', 'This', 'a'] },
      { id: 'p13', emoji: '🥛', promptEn: 'Write about the milk.', promptFa: 'درباره شیر بنویس.', answer: 'I drink milk.', accepts: ['I drink milk.', 'I like milk.', 'The milk is cold.', 'I drink milk every day.'], bank: ['I', 'drink', 'milk', 'like', 'The', 'is', 'cold', 'every', 'day'] },
      { id: 'p14', emoji: '⚽', promptEn: 'Write about the ball.', promptFa: 'درباره توپ بنویس.', answer: 'I play with the ball.', accepts: ['I play with the ball.', 'The ball is round.', 'I kick the ball.', 'The ball is red.'], bank: ['I', 'play', 'with', 'the', 'ball', 'is', 'round', 'kick', 'red', 'The'] },
      { id: 'p15', emoji: '🐘', promptEn: 'Write about the elephant.', promptFa: 'درباره فیل بنویس.', answer: 'The elephant is big.', accepts: ['The elephant is big.', 'I see an elephant.', 'The elephant has a long nose.', 'The elephant is gray.'], bank: ['The', 'elephant', 'is', 'big', 'I', 'see', 'an', 'has', 'long', 'nose', 'gray'] },
      { id: 'p16', emoji: '🚲', promptEn: 'Write about the bike.', promptFa: 'درباره دوچرخه بنویس.', answer: 'I ride my bike.', accepts: ['I ride my bike.', 'My bike is blue.', 'I have a new bike.', 'The bike is fast.'], bank: ['I', 'ride', 'my', 'bike', 'is', 'blue', 'have', 'a', 'new', 'fast', 'The'] }
    ],
    copy: [
      { id: 'co1', text: 'The sun is bright today.', fa: 'امروز خورشید درخشان است.' },
      { id: 'co2', text: 'My cat likes to sleep on my bed.', fa: 'گربه من دوست دارد روی تخت من بخوابد.' },
      { id: 'co3', text: 'We go to school by bus every morning.', fa: 'ما هر صبح با اتوبوس به مدرسه می‌رویم.' },
      { id: 'co4', text: 'The little green frog jumps into the pond.', fa: 'قورباغه سبز کوچک به داخل برکه می‌پرد.' },
      { id: 'co5', text: 'My best friend has a big smile.', fa: 'بهترین دوست من لبخند بزرگی دارد.' },
      { id: 'co6', text: 'I like to read stories at night.', fa: 'دوست دارم شب‌ها داستان بخوانم.' },
      { id: 'co7', text: 'The red bus stops in front of our house.', fa: 'اتوبوس قرمز جلوی خانه ما می‌ایستد.' },
      { id: 'co8', text: 'Birds can fly high in the blue sky.', fa: 'پرنده‌ها می‌توانند در آسمان آبی بالا پرواز کنند.' },
      { id: 'co9', text: 'My brother rides his bike to school.', fa: 'برادرم با دوچرخه‌اش به مدرسه می‌رود.' },
      { id: 'co10', text: 'We eat fresh fruit in the morning.', fa: 'ما صبح‌ها میوه تازه می‌خوریم.' },
      { id: 'co11', text: 'The baby is sleeping in the warm bed.', fa: 'نوزاد در تخت گرم خوابیده است.' },
      { id: 'co12', text: 'My father washes the car every Friday.', fa: 'پدرم هر جمعه ماشین را می‌شوید.' },
      { id: 'co13', text: 'The children are playing in the park.', fa: 'بچه‌ها در پارک بازی می‌کنند.' },
      { id: 'co14', text: 'I brush my teeth before I go to bed.', fa: 'قبل از خواب دندان‌هایم را مسواک می‌زنم.' },
      { id: 'co15', text: 'Our teacher reads a funny story to us.', fa: 'معلممان برایمان داستان خنده‌داری می‌خواند.' },
      { id: 'co16', text: 'The yellow bus stops in front of the shop.', fa: 'اتوبوس زرد جلوی مغازه می‌ایستد.' }
    ],
    listen: [
      { id: 'l1', en: 'I like to play with my dog.', fa: 'دوست دارم با سگم بازی کنم.' },
      { id: 'l2', en: 'The cat is under the table.', fa: 'گربه زیر میز است.' },
      { id: 'l3', en: 'My mom reads me a story.', fa: 'مامانم برایم داستان می‌خواند.' },
      { id: 'l4', en: 'We eat bread and cheese for breakfast.', fa: 'ما برای صبحانه نان و پنیر می‌خوریم.' },
      { id: 'l5', en: 'The boy is riding a red bicycle.', fa: 'پسر دارد دوچرخه قرمزی سوار می‌شود.' },
      { id: 'l6', en: 'I can see three birds in the tree.', fa: 'من سه پرنده در درخت می‌بینم.' },
      { id: 'l7', en: 'My father works in a big school.', fa: 'پدرم در یک مدرسه بزرگ کار می‌کند.' },
      { id: 'l8', en: 'The fish swim in the blue water.', fa: 'ماهی‌ها در آب آبی شنا می‌کنند.' },
      { id: 'l9', en: 'She has a yellow pencil and a blue bag.', fa: 'او یک مداد زرد و یک کیف آبی دارد.' },
      { id: 'l10', en: 'We play football in the park on Friday.', fa: 'ما جمعه‌ها در پارک فوتبال بازی می‌کنیم.' },
      { id: 'l11', en: 'I wash my hands before lunch.', fa: 'قبل از ناهار دست‌هایم را می‌شورم.' },
      { id: 'l12', en: 'My sister has a pretty red dress.', fa: 'خواهرم یک پیراهن قرمز زیبا دارد.' },
      { id: 'l13', en: 'The dog runs after the ball.', fa: 'سگ به دنبال توپ می‌دود.' },
      { id: 'l14', en: 'We buy bread and milk at the shop.', fa: 'از مغازه نان و شیر می‌خریم.' },
      { id: 'l15', en: 'The sun is bright in the sky.', fa: 'خورشید در آسمان درخشان است.' },
      { id: 'l16', en: 'My grandma tells me a story.', fa: 'مادربزرگم برایم داستان می‌گوید.' },
      { id: 'l17', en: 'I ride my bike in the park.', fa: 'در پارک دوچرخه‌ام را سوار می‌شوم.' },
      { id: 'l18', en: 'The train stops at the station.', fa: 'قطار در ایستگاه می‌ایستد.' },
      { id: 'l19', en: 'We share our lunch with our friends.', fa: 'ناهارمان را با دوستانمان تقسیم می‌کنیم.' },
      { id: 'l20', en: 'The baby has a soft blue blanket.', fa: 'نوزاد یک پتوی آبی نرم دارد.' },
      { id: 'l21', en: 'My father cooks rice and chicken for dinner.', fa: 'پدرم برای شام برنج و مرغ می‌پزد.' },
      { id: 'l22', en: 'I like to draw flowers and birds.', fa: 'دوست دارم گل و پرنده بکشم.' }
    ]
  };

  /* موضوع‌های نوشتن خلاق: در شروع، الگوهای ساده کمک می‌کنند */
  EA_DATA.creativePrompts = [
    { id: 'cr1', titleFa: 'درباره گربه بنویس', titleEn: 'Write about the cat.', emoji: '🐱', keywords: ['cat', 'cat’s', 'cats', 'kitten'], starters: ['I have a cat.', 'My cat is small.', 'My cat likes milk.'], sample: 'I have a cat. Her name is Mimi. She is small and white. She likes milk and fish. She sleeps on my bed. I love my cat.' },
    { id: 'cr2', titleFa: 'درباره سگت بنویس', titleEn: 'Write about the dog.', emoji: '🐶', keywords: ['dog', 'dogs', 'puppy'], starters: ['I have a dog.', 'My dog is brown.', 'My dog likes to run.'], sample: 'I have a dog. His name is Max. He is brown and friendly. He likes to run in the park. He can catch a ball. Max is my best friend.' },
    { id: 'cr3', titleFa: 'خانواده‌ات را معرفی کن', titleEn: 'Write about your family.', emoji: '👨‍👩‍👧‍👦', keywords: ['family', 'mother', 'father', 'mom', 'dad', 'sister', 'brother', 'grandmother', 'grandfather'], starters: ['I have a family.', 'My mother is kind.', 'My father likes to play with me.'], sample: 'I have a family of four. My mother is kind and she cooks nice food. My father likes to play football with me. My little brother is funny. I love my family.' },
    { id: 'cr4', titleFa: 'مدرسه‌ات را توصیف کن', titleEn: 'Write about your school.', emoji: '🏫', keywords: ['school', 'teacher', 'class', 'friend', 'book', 'learn'], starters: ['I go to school every day.', 'My teacher is nice.', 'I like to learn new things.'], sample: 'I go to school every day. My school is big and clean. My teacher is kind. I play with my friends at recess. My favorite class is English. I like my school.' },
    { id: 'cr5', titleFa: 'غذای مورد علاقه‌ات', titleEn: 'Write about your favorite food.', emoji: '🍕', keywords: ['food', 'pizza', 'rice', 'cake', 'like', 'love', 'eat'], starters: ['My favorite food is pizza.', 'It is hot and delicious.', 'I eat it with my family.'], sample: 'My favorite food is pizza. It has cheese and tomatoes. My mom makes it on Fridays. It is hot and delicious. I like to eat pizza with my family.' },
    { id: 'cr6', titleFa: 'یک ربات گم‌شده پیدا کردی!', titleEn: 'You found a lost robot. Write about it.', emoji: '🤖', keywords: ['robot', 'found', 'friend', 'help', 'name', 'can'], starters: ['One day, I found a little robot.', 'Its name is Bolt.', 'It can talk and play with me.'], sample: 'One day, I found a little robot in the park. Its name is Bolt. It has one blue eye and a small red button. It can talk and tell funny jokes. Bolt is my new friend.' },
    { id: 'cr7', titleFa: 'یک روز روی ماه', titleEn: 'Write about a day on the Moon.', emoji: '🌙', keywords: ['moon', 'space', 'rocket', 'star', 'astronaut', 'fly'], starters: ['One day, I flew to the Moon in a rocket.', 'The Moon was white and quiet.', 'I saw the Earth in the sky.'], sample: 'One day, I flew to the Moon in a silver rocket. I wore a big spacesuit. The Moon was quiet and white. I jumped very high and saw the Earth in the sky. It was a wonderful day.' },
    { id: 'cr8', titleFa: 'بهترین دوستت را توصیف کن', titleEn: 'Write about your best friend.', emoji: '🤝', keywords: ['friend', 'best', 'kind', 'play', 'happy', 'likes'], starters: ['My best friend is Sara.', 'She is kind and funny.', 'We like to play together.'], sample: 'My best friend is Sara. She has long black hair and a big smile. She is kind and funny. We play football and draw pictures together. I am happy when I am with her.' },
    { id: 'cr9', titleFa: 'یک باغ جادویی', titleEn: 'Write about a magic garden.', emoji: '🌻', keywords: ['garden', 'magic', 'flower', 'tree', 'grow', 'bird'], starters: ['There is a magic garden near my house.', 'The flowers can sing.', 'The trees have golden leaves.'], sample: 'There is a magic garden near my house. The flowers can sing in the morning. The trees have golden leaves and give sweet apples. A little bird cleans the garden every day. I like to sit there and listen to the flowers.' },
    { id: 'cr10', titleFa: 'داستان کوتاه خودت را بنویس', titleEn: 'Write your own short story.', emoji: '📖', keywords: [], starters: ['Once upon a time, there was a little…', 'One day, …', 'At the end, …'], sample: 'Once upon a time, there was a little fox. He wanted to find the biggest apple in the forest. He walked past the river and climbed a hill. At last, he found a tree with one golden apple. He shared it with his friends, and they were all happy. At the end, the fox learned that sharing makes everything sweeter.' }
  ];

  /* جفت‌های دشوار برای بازی «کلمه درست را انتخاب کن» */
  EA_DATA.oddWords = [
    { words: ['cat', 'dog', 'fish', 'table'], answer: 3, why: 'cat، dog و fish حیوان‌اند؛ table وسیله خانه است.' },
    { words: ['red', 'blue', 'green', 'banana'], answer: 3, why: 'سه کلمه اول رنگ‌اند؛ banana یک میوه است.' },
    { words: ['apple', 'banana', 'carrot', 'orange'], answer: 2, why: 'سه کلمه اول میوه‌اند؛ carrot سبزی است.' },
    { words: ['run', 'jump', 'walk', 'book'], answer: 3, why: 'سه کلمه اول کارند؛ book یک چیز است.' },
    { words: ['elephant', 'piano', 'giraffe', 'lion'], answer: 1, why: 'سه کلمه اول حیوان‌اند؛ piano یک ساز است.' },
    { words: ['shirt', 'pants', 'apple', 'shoes'], answer: 2, why: 'سه کلمه اول لباس‌اند؛ apple یک میوه است.' },
    { words: ['summer', 'winter', 'chair', 'autumn'], answer: 2, why: 'سه کلمه اول فصل‌اند؛ chair یک وسیله است.' },
    { words: ['doctor', 'teacher', 'pizza', 'nurse'], answer: 2, why: 'سه کلمه اول شغل‌اند؛ pizza یک غذاست.' },
    { words: ['spring', 'summer', 'bread', 'autumn'], answer: 2, why: 'سه کلمه اول فصل‌اند؛ bread یک غذاست.' },
    { words: ['car', 'bus', 'train', 'kite'], answer: 3, why: 'سه کلمه اول وسیله نقلیه‌اند؛ kite یک اسباب‌بازی است.' }
  ];

  EA_DATA.misspelledWords = [
    { wrong: 'aple', right: 'apple', fa: 'سیب', hint: 'حرف p دوبار نوشته می‌شود.' },
    { wrong: 'frend', right: 'friend', fa: 'دوست', hint: 'در friend بعد از r حرف i می‌آید: fri-end.' },
    { wrong: 'scool', right: 'school', fa: 'مدرسه', hint: 'در school بعد از s هم ch و هم oo داریم.' },
    { wrong: 'watur', right: 'water', fa: 'آب', hint: 'water با a و er نوشته می‌شود.' },
    { wrong: 'happi', right: 'happy', fa: 'خوشحال', hint: 'در پایان happy حرف y می‌آید.' },
    { wrong: 'tigar', right: 'tiger', fa: 'ببر', hint: 'tiger با e نوشته می‌شود، نه a.' },
    { wrong: 'banna', right: 'banana', fa: 'موز', hint: 'banana سه بار حرف a دارد: b-a-n-a-n-a.' },
    { wrong: 'flawer', right: 'flower', fa: 'گل', hint: 'flower با ow نوشته می‌شود.' },
    { wrong: 'elefant', right: 'elephant', fa: 'فیل', hint: 'صدای «ف» با ph نوشته می‌شود.' },
    { wrong: 'rabit', right: 'rabbit', fa: 'خرگوش', hint: 'rabbit دو b دارد.' },
    { wrong: 'tabel', right: 'table', fa: 'میز', hint: 'table با ble تمام می‌شود، نه bel.' },
    { wrong: 'becaus', right: 'because', fa: 'چون', hint: 'در پایان because حرف e هست.' },
    { wrong: 'peple', right: 'people', fa: 'مردم', hint: 'people با eo نوشته می‌شود: pe-o-ple.' },
    { wrong: 'togather', right: 'together', fa: 'با هم', hint: 'together با e و th نوشته می‌شود: to-ge-ther.' },
    { wrong: 'tomorow', right: 'tomorrow', fa: 'فردا', hint: 'tomorrow دو r و یک m دارد: to-mor-row.' },
    { wrong: 'beutiful', right: 'beautiful', fa: 'زیبا', hint: 'beautiful با ea و ti نوشته می‌شود: beau-ti-ful.' },
    { wrong: 'birthay', right: 'birthday', fa: 'تولد', hint: 'در birthday بعد از th حرف d هست.' },
    { wrong: 'favrite', right: 'favorite', fa: 'مورد علاقه', hint: 'favorite با vo نوشته می‌شود: fa-vo-rite.' },
    { wrong: 'diffrent', right: 'different', fa: 'متفاوت', hint: 'different دو f و بعد er دارد: dif-fer-ent.' },
    { wrong: 'choclate', right: 'chocolate', fa: 'شکلات', hint: 'chocolate با co و late نوشته می‌شود: cho-co-late.' },
    { wrong: 'resturant', right: 'restaurant', fa: 'رستوران', hint: 'restaurant بعد از u حرف a دارد: rest-au-rant.' },
    { wrong: 'computor', right: 'computer', fa: 'کامپیوتر', hint: 'computer با u و er نوشته می‌شود، نه or.' },
    { wrong: 'mondey', right: 'Monday', fa: 'دوشنبه', hint: 'Monday با o نوشته می‌شود: Mon-day.' },
    { wrong: 'yello', right: 'yellow', fa: 'زرد', hint: 'yellow دو l دارد: yel-low.' },
    { wrong: 'purpel', right: 'purple', fa: 'بنفش', hint: 'purple با ple تمام می‌شود: pur-ple.' },
    { wrong: 'moring', right: 'morning', fa: 'صبح', hint: 'morning با rn نوشته می‌شود: mor-ning.' },
    { wrong: 'familly', right: 'family', fa: 'خانواده', hint: 'family فقط یک l دارد: fa-mi-ly.' },
    { wrong: 'animel', right: 'animal', fa: 'حیوان', hint: 'animal با a نوشته می‌شود، نه e.' },
    { wrong: 'teecher', right: 'teacher', fa: 'معلم', hint: 'teacher با ea نوشته می‌شود: tea-cher.' },
    { wrong: 'summir', right: 'summer', fa: 'تابستان', hint: 'summer دو m و er دارد: sum-mer.' },
    { wrong: 'clening', right: 'cleaning', fa: 'تمیز کردن', hint: 'cleaning با ea نوشته می‌شود: clean-ing.' },
    { wrong: 'dinosor', right: 'dinosaur', fa: 'دایناسور', hint: 'dinosaur با au نوشته می‌شود: di-no-saur.' },
    { wrong: 'sandwitch', right: 'sandwich', fa: 'ساندویچ', hint: 'sandwich با ch تمام می‌شود، نه tch.' },
    { wrong: 'happines', right: 'happiness', fa: 'شادی', hint: 'happiness دو p و دو s دارد: hap-pi-ness.' }
  ];
})();


/* ==== assets/js/data/spelling-more.js ==== */
/* کلمه‌های شبیه هم، غلط‌های رایج و «کدام فرق دارد؟» بیشتر برای بخش املا */
(function () {
  'use strict';
  var D = window.EA_DATA;

  function C(a, faA, b, faB, sentence, answer, explain) {
    D.confusedWords.push({ a: a, faA: faA, b: b, faB: faB, sentence: sentence, answer: answer, explain: explain });
  }
  C('ate', 'خورد', 'eight', 'هشت', 'I ___ two eggs for breakfast.', 'ate', 'اینجا فعل خوردن (گذشته) لازم است، نه عدد هشت.');
  C('blew', 'فوت کرد / وزید', 'blue', 'آبی', 'The wind ___ my hat off.', 'blew', 'فعل گذشته باد وزید blew است؛ blue رنگ آبی است.');
  C('buy', 'خریدن', 'bye', 'خداحافظ', 'We say ___ when we leave.', 'bye', 'وقت خداحافظی bye می‌گوییم؛ buy یعنی خریدن.');
  C('cent', 'سنت (سکه)', 'scent', 'بو', 'This flower has a sweet ___.', 'scent', 'بوی خوش گل scent است؛ cent یک سکه کوچک است.');
  C('cereal', 'غله صبحانه', 'serial', 'سریال / دنباله‌دار', 'I eat ___ with milk.', 'cereal', 'غذای صبحانه cereal است؛ serial یعنی سریال.');
  C('coarse', 'زبر', 'course', 'دوره / مسیر', 'The sand is rough and ___.', 'coarse', 'شن زبر coarse است؛ course یعنی دوره یا مسیر.');
  C('days', 'روزها', 'daze', 'گیجی', 'The hot sun put him in a ___.', 'daze', 'حالت گیجی daze است؛ days جمع روز است.');
  C('fair', 'منصفانه / نمایشگاه', 'fare', 'کرایه', 'The bus ___ is five coins.', 'fare', 'پول بلیت و کرایه fare است؛ fair یعنی منصفانه.');
  C('flea', 'کک', 'flee', 'فرار کردن', 'The cat has a tiny ___.', 'flea', 'حشره کوچک روی حیوان flea است؛ flee یعنی فرار کن.');
  C('flew', 'پرواز کرد', 'flu', 'آنفولانزا', 'The bird ___ over the tree.', 'flew', 'گذشته فعل پرواز کردن flew است؛ flu بیماری است.');
  C('fur', 'خز', 'fir', 'درخت کاج', 'The bear has soft ___.', 'fur', 'موهای نرم حیوان fur است؛ fir یک درخت است.');
  C('grate', 'رنده / ساییدن', 'great', 'عالی', 'We had a ___ time at the party.', 'great', 'وقت خوش great است؛ grate یعنی رنده کردن.');
  C('groan', 'ناله کردن', 'grown', 'رشد کرده', 'The plants have ___ tall.', 'grown', 'شکل گذشته رشد کردن grown است؛ groan یعنی ناله.');
  C('guest', 'مهمان', 'guessed', 'حدس زد', 'She ___ the answer and it was right.', 'guessed', 'فعل حدس زدن guessed است؛ guest یعنی مهمان.');
  C('hair', 'مو', 'hare', 'خرگوش وحشی', 'A rabbit is also called a ___.', 'hare', 'خرگوش وحشی hare است؛ hair یعنی مو.');
  C('hall', 'سالن', 'haul', 'حمل کردن', 'The truck can ___ heavy rocks.', 'haul', 'فعل حمل کردن haul است؛ hall یعنی سالن.');
  C('heal', 'خوب شدن', 'heel', 'پاشنه', 'The cut on my hand will ___ soon.', 'heal', 'زخم خوب می‌شود heal؛ heel یعنی پاشنه پا.');
  C('heard', 'شنید', 'herd', 'گله', 'I ___ a bird singing.', 'heard', 'فعل شنیدن heard است؛ herd یعنی گله حیوانات.');
  C('hi', 'سلام', 'high', 'بلند', 'The kite flies ___ in the sky.', 'high', 'پرواز در بلندی high است؛ hi برای سلام کردن است.');
  C('him', 'او (مفعولی)', 'hymn', 'سرود مذهبی', 'We sang a ___ in the class.', 'hymn', 'سرود hymn است؛ him ضمیر مفعولی اوست.');
  C('hoarse', 'گرفته (صدا)', 'horse', 'اسب', 'I ran a lot and my voice is ___.', 'hoarse', 'صدای گرفته hoarse است؛ horse یعنی اسب.');
  C('idle', 'بی‌کار / خاموش', 'idol', 'بت / قهرمان', 'The car stayed ___ in the garage.', 'idle', 'ماشین خاموش idle است؛ idol یعنی قهرمان یا بت.');
  C('inn', 'مهمان‌خانه', 'in', 'در / داخل', 'We slept at a small ___.', 'inn', 'مهمان‌خانه inn است؛ in حرف اضافه داخل است.');
  C('knead', 'ورز دادن', 'need', 'نیاز داشتن', 'I ___ a new pencil.', 'need', 'نیاز داشتن need است؛ knead یعنی خمیر را ورز دادن.');
  C('knight', 'شوالیه', 'night', 'شب', 'The stars shine at ___.', 'night', 'شب night است؛ knight یک جنگجوی زره‌پوش است.');
  C('knot', 'گره', 'not', 'نه', 'Tie a ___ in the rope.', 'knot', 'گره knot است؛ not برای منفی کردن است.');
  C('knows', 'می‌داند', 'nose', 'بینی', 'My dog has a black ___.', 'nose', 'بینی nose است؛ knows فعل دانستن است.');
  C('lead', 'راهنمایی کردن', 'led', 'راهنمایی کرد', 'She ___ us to the park.', 'led', 'گذشته فعل lead می‌شود led؛ lead حال است.');
  C('leaks', 'چکه می‌کند', 'leeks', 'تره‌ها', 'The old roof ___ when it rains.', 'leaks', 'سقف چکه می‌کند leaks؛ leeks جمع تره است.');
  C('lesson', 'درس', 'lessen', 'کم کردن', 'Today we have a math ___.', 'lesson', 'درس lesson است؛ lessen یعنی کم کردن.');
  C('loan', 'وام', 'lone', 'تنها', 'He was the ___ boy at the party.', 'lone', 'تنها lone است؛ loan یعنی وام.');
  C('made', 'ساخت', 'maid', 'خدمتکار', 'My mother ___ a cake.', 'made', 'گذشته ساختن made است؛ maid یعنی خدمتکار.');
  C('mail', 'نامه / پست', 'male', 'مذکر', 'I send a letter by ___.', 'mail', 'ارسال نامه با mail است؛ male یعنی مذکر.');
  C('main', 'اصلی', 'mane', 'یال', 'The lion has a big ___.', 'mane', 'یال شیر mane است؛ main یعنی اصلی.');
  C('maize', 'ذرت', 'maze', 'هزارتو', 'Corn is also called ___.', 'maize', 'ذرت maize است؛ maze یعنی هزارتو.');
  C('medal', 'مدال', 'meddle', 'فضولی کردن', 'She won a gold ___ in the race.', 'medal', 'مدال medal است؛ meddle یعنی فضولی کردن.');
  C('might', 'ممکن است / زور', 'mite', 'مایت (حشره ریز)', 'A tiny ___ lives in the dust.', 'mite', 'حشره ریز mite است؛ might فعل کمکی امکان است.');
  C('miner', 'معدنکار', 'minor', 'کوچک‌تر / کم‌اهمیت', 'A ___ works underground.', 'miner', 'کارگر معدن miner است؛ minor یعنی کوچک‌تر.');
  C('missed', 'از دست داد', 'mist', 'مه', 'The morning ___ covered the hills.', 'mist', 'مه mist است؛ missed گذشته از دست دادن است.');
  C('moan', 'ناله کردن', 'mown', 'چیده‌شده', 'The farmer has ___ the grass.', 'mown', 'چیدن علف mown می‌شود؛ moan یعنی ناله.');
  C('oar', 'پارو', 'ore', 'سنگ معدن', 'He rowed the boat with one ___.', 'oar', 'پارو oar است؛ ore یعنی سنگ معدن.');
  C('ode', 'شعر ستایش', 'owed', 'بدهکار بود', 'I ___ my friend a book.', 'owed', 'بدهکار بودن owed است؛ ode یک نوع شعر است.');
  C('pail', 'سطل', 'pale', 'رنگ‌پریده', 'She looks ___ when she is sick.', 'pale', 'رنگ‌پریده pale است؛ pail یعنی سطل.');
  C('pain', 'درد', 'pane', 'شیشه پنجره', 'The window ___ broke.', 'pane', 'شیشه pane است؛ pain یعنی درد.');
  C('passed', 'قبول شد / گذشت', 'past', 'گذشته', 'He ___ the test.', 'passed', 'در آزمون قبول شد passed؛ past یعنی گذشته.');
  C('paws', 'پنجه‌ها', 'pause', 'توقف کردن', 'The cat has soft ___.', 'paws', 'پنجه حیوان paws است؛ pause یعنی مکث کردن.');
  C('peace', 'صلح', 'piece', 'تکه', 'I ate a ___ of cake.', 'piece', 'تکه piece است؛ peace یعنی صلح.');
  C('peak', 'قله', 'peek', 'دزدکی نگاه کردن', 'Do not ___ at the gift.', 'peek', 'دزدکی نگاه کردن peek است؛ peak یعنی قله.');
  C('pedal', 'پدال', 'peddle', 'دست‌فروشی کردن', 'Turn the ___ to stop the bike.', 'pedal', 'پدال دوچرخه pedal است؛ peddle یعنی دوره‌گردی.');
  C('peer', 'همسال', 'pier', 'اسکله', 'The boat stopped at the ___.', 'pier', 'اسکله pier است؛ peer یعنی همسن و همسال.');
  C('plain', 'ساده / دشت', 'plane', 'هواپیما', 'We flew in a big ___.', 'plane', 'هواپیما plane است؛ plain یعنی ساده.');
  C('poll', 'نظرسنجی', 'pole', 'تیرک', 'The flag is on a tall ___.', 'pole', 'تیرک pole است؛ poll یعنی نظرسنجی.');
  C('poor', 'فقیر', 'pour', 'ریختن', 'Please ___ water into my cup.', 'pour', 'ریختن مایع pour است؛ poor یعنی فقیر.');
  C('pray', 'دعا کردن', 'prey', 'شکار', 'Lions ___ on smaller animals.', 'prey', 'شکار prey است؛ pray یعنی دعا کردن.');
  C('prince', 'شاهزاده', 'prints', 'چاپ‌ها / رد پاها', 'The ___ lives in a castle.', 'prince', 'شاهزاده prince است؛ prints جمع چاپ است.');
  C('queue', 'صف', 'cue', 'نشانه', 'We stood in a long ___ at the shop.', 'queue', 'صف queue است؛ cue یعنی اشاره یا نشانه.');
  C('rain', 'باران', 'rein', 'افسار', 'The rider pulled the ___.', 'rein', 'افسار اسب rein است؛ rain یعنی باران.');
  C('raise', 'بالا بردن', 'rays', 'پرتوها', 'The sun ___ warm the earth.', 'rays', 'پرتوهای خورشید rays است؛ raise یعنی بالا بردن.');
  C('rap', 'ضربه زدن سریع', 'wrap', 'بسته‌بندی کردن', 'Please ___ the gift with paper.', 'wrap', 'کادو را بسته‌بندی کردن wrap است؛ rap یعنی ضربه سریع.');
  C('read', 'خواندن', 'reed', 'نی', 'A ___ grows near the water.', 'reed', 'گیاه نی reed است؛ read یعنی خواندن.');
  C('real', 'واقعی', 'reel', 'چرخ قرقره', 'The fish was caught on a ___.', 'reel', 'قرقره ماهیگیری reel است؛ real یعنی واقعی.');
  C('ring', 'حلقه / زنگ', 'wring', 'فشار دادن و چلاندن', 'Please ___ the wet towel.', 'wring', 'چلاندن حوله wring است؛ ring یعنی حلقه.');
  C('role', 'نقش', 'roll', 'نان گرد', 'I ate a sweet ___ for breakfast.', 'roll', 'نان گرد roll است؛ role یعنی نقش.');
  C('root', 'ریشه', 'route', 'مسیر', 'The tree ___ grows under the ground.', 'root', 'ریشه درخت root است؛ route یعنی مسیر.');
  C('rose', 'گل رز', 'rows', 'ردیف‌ها', 'The ___ smells sweet.', 'rose', 'گل رز rose است؛ rows جمع ردیف است.');
  C('rough', 'زبر', 'ruff', 'یقه پف‌دار', 'The puppy has a white ___ around its neck.', 'ruff', 'یقه پف‌دار ruff است؛ rough یعنی زبر.');
  C('sail', 'بادبان', 'sale', 'فروش', 'The boat has a white ___.', 'sail', 'بادبان sail است؛ sale یعنی فروش.');
  C('scene', 'صحنه', 'seen', 'دیده‌شده', 'I have ___ that movie.', 'seen', 'شکل گذشته دیدن seen است؛ scene یعنی صحنه.');
  C('seam', 'درز', 'seem', 'به نظر رسیدن', 'The shirt has a torn ___.', 'seam', 'درز لباس seam است؛ seem یعنی به نظر رسیدن.');
  C('sew', 'دوختن', 'so', 'بنابراین / خیلی', 'My mother can ___ a button.', 'sew', 'دوختن sew است؛ so یعنی بنابراین.');
  C('sight', 'منظره / دیدنی', 'site', 'مکان', 'The castle is a famous ___.', 'site', 'مکان site است؛ sight یعنی منظره.');
  C('sole', 'کف پا / کفش', 'soul', 'روح', 'The ___ of my shoe has a hole.', 'sole', 'کف کفش sole است؛ soul یعنی روح.');
  C('stair', 'پله', 'stare', 'خیره نگاه کردن', 'Do not ___ at people.', 'stare', 'خیره نگاه کردن stare است؛ stair یعنی پله.');
  C('stake', 'تیرک / سهم', 'steak', 'استیک', 'We cooked a ___ for dinner.', 'steak', 'گوشت استیک steak است؛ stake یعنی تیرک.');
  C('steal', 'دزدیدن', 'steel', 'فولاد', 'The bridge is made of ___.', 'steel', 'فولاد steel است؛ steal یعنی دزدیدن.');
  C('suite', 'مجموعه اتاق', 'sweet', 'شیرین', 'This cake is very ___.', 'sweet', 'شیرین sweet است؛ suite یعنی سوئیت.');
  C('threw', 'پرتاب کرد', 'through', 'از میان', 'He ___ the ball to me.', 'threw', 'پرتاب کرد threw؛ through یعنی از میان.');
  C('throne', 'تخت پادشاهی', 'thrown', 'پرتاب‌شده', 'The king sat on his ___.', 'throne', 'تخت پادشاه throne است؛ thrown شکل پرتاب‌شده است.');
  C('tide', 'جزر و مد', 'tied', 'بسته‌شده', 'The ___ comes in at night.', 'tide', 'جزر و مد tide است؛ tied یعنی بسته‌شده.');
  C('toe', 'انگشت پا', 'tow', 'یدک کشیدن', 'I hurt my big ___.', 'toe', 'انگشت پا toe است؛ tow یعنی یدک کشیدن.');
  C('war', 'جنگ', 'wore', 'پوشید', 'She ___ a red dress.', 'wore', 'گذشته پوشیدن wore است؛ war یعنی جنگ.');
  C('way', 'راه / روش', 'weigh', 'وزن کردن', 'Please ___ the apples.', 'weigh', 'وزن کردن weigh است؛ way یعنی راه.');
  C('wear', 'پوشیدن', 'where', 'کجا', '___ is my bag?', 'where', 'پرسش مکان where است؛ wear یعنی پوشیدن.');
  C('wood', 'چوب', 'would', 'می‌خواستم (شرطی)', 'I ___ like some tea.', 'would', 'درخواست مؤدبانه would است؛ wood یعنی چوب.');
  C('aloud', 'با صدای بلند', 'allowed', 'اجازه داشت', 'Please read the story ___.', 'aloud', 'بلند خواندن aloud است؛ allowed یعنی اجازه داشت.');
  C('berry', 'توت', 'bury', 'دفن کردن', 'The dog likes to ___ bones.', 'bury', 'دفن کردن bury است؛ berry یعنی توت.');
  C('bread', 'نان', 'bred', 'پرورش داده شد', 'We eat ___ every day.', 'bread', 'نان bread است؛ bred گذشته پرورش دادن است.');
  C('cell', 'سلول / باتری', 'sell', 'فروختن', 'He wants to ___ his old bike.', 'sell', 'فروختن sell است؛ cell یعنی سلول.');
  C('die', 'مردن', 'dye', 'رنگ کردن', 'She wants to ___ her hair red.', 'dye', 'رنگ کردن dye است؛ die یعنی مردن.');
  C('doe', 'آهوی ماده', 'dough', 'خمیر', 'We roll the ___ to make bread.', 'dough', 'خمیر dough است؛ doe یعنی آهوی ماده.');
  C('eye', 'چشم', 'I', 'من', 'My ___ is blue.', 'eye', 'چشم eye است؛ I یعنی من.');

  function M(wrong, right, fa, hint) {
    D.misspelledWords.push({ wrong: wrong, right: right, fa: fa, hint: hint });
  }
  M('agian', 'again', 'دوباره', 'بعد از a حرف i می‌آید: a-g-a-i-n.');
  M('alwys', 'always', 'همیشه', 'همه حروف always: a-l-w-a-y-s.');
  M('anouther', 'another', 'یکی دیگر', 'یک an و یک other: a-n-o-t-h-e-r.');
  M('arownd', 'around', 'دور و اطراف', 'around با a شروع می‌شود: a-r-o-u-n-d.');
  M('belive', 'believe', 'باور کردن', 'بعد از l حرف i و e می‌آید: b-e-l-i-e-v-e.');
  M('baloon', 'balloon', 'بادکنک', 'دو l و دو o دارد: b-a-l-l-o-o-n.');
  M('befor', 'before', 'قبل از', 'حرف e در پایان: b-e-f-o-r-e.');
  M('brohter', 'brother', 'برادر', 'حرف t بعد از o می‌آید: b-r-o-t-h-e-r.');
  M('buton', 'button', 'دکمه', 'دو t دارد: b-u-t-t-o-n.');
  M('camra', 'camera', 'دوربین', 'سه حرف صدادار دارد: c-a-m-e-r-a.');
  M('carot', 'carrot', 'هویج', 'دو r دارد: c-a-r-r-o-t.');
  M('caut', 'caught', 'گرفت (گذشته)', 'با gh نوشته می‌شود: c-a-u-g-h-t.');
  M('childern', 'children', 'بچه‌ها', 'جمع child می‌شود children: c-h-i-l-d-r-e-n.');
  M('clasroom', 'classroom', 'کلاس درس', 'دو s دارد: c-l-a-s-s-r-o-o-m.');
  M('colr', 'color', 'رنگ', 'در پایان or است: c-o-l-o-r.');
  M('comeing', 'coming', 'در حال آمدن', 'e حذف می‌شود: c-o-m-i-n-g.');
  M('coud', 'could', 'می‌توانست', 'حرف l بی‌صداست ولی نوشته می‌شود: c-o-u-l-d.');
  M('cusin', 'cousin', 'پسرخاله/دخترخاله', 'ou دارد: c-o-u-s-i-n.');
  M('diner', 'dinner', 'شام', 'دو n دارد: d-i-n-n-e-r.');
  M('doktor', 'doctor', 'پزشک', 'با c نوشته می‌شود: d-o-c-t-o-r.');
  M('dolfin', 'dolphin', 'دلفین', 'با ph نوشته می‌شود: d-o-l-p-h-i-n.');
  M('dor', 'door', 'در', 'دو o دارد: d-o-o-r.');
  M('dragin', 'dragon', 'اژدها', 'حرف a بعد از g: d-r-a-g-o-n.');
  M('drawin', 'drawing', 'نقاشی کردن', 'در پایان ing: d-r-a-w-i-n-g.');
  M('eigth', 'eight', 'هشت', 'ترتیب: e-i-g-h-t.');
  M('enouf', 'enough', 'کافی', 'با gh نوشته می‌شود: e-n-o-u-g-h.');
  M('evry', 'every', 'هر', 'حرف e دوم: e-v-e-r-y.');
  M('exiting', 'exciting', 'هیجان‌انگیز', 'حرف c دارد: e-x-c-i-t-i-n-g.');
  M('febuary', 'February', 'فوریه', 'اول February با r: F-e-b-r-u-a-r-y.');
  M('finaly', 'finally', 'در نهایت', 'دو l دارد: f-i-n-a-l-l-y.');
  M('frist', 'first', 'اول', 'حرف r بعد از i: f-i-r-s-t.');
  M('fotball', 'football', 'فوتبال', 'دو o دارد: f-o-o-t-b-a-l-l.');
  M('gardan', 'garden', 'باغ', 'با e نوشته می‌شود: g-a-r-d-e-n.');
  M('girafe', 'giraffe', 'زرافه', 'دو f دارد: g-i-r-a-f-f-e.');
  M('granma', 'grandma', 'مادربزرگ', 'حرف d دارد: g-r-a-n-d-m-a.');
  M('granpa', 'grandpa', 'پدربزرگ', 'حرف d دارد: g-r-a-n-d-p-a.');
  M('gril', 'girl', 'دختر', 'ترتیب: g-i-r-l.');
  M('gras', 'grass', 'چمن', 'دو s دارد: g-r-a-s-s.');
  M('grean', 'green', 'سبز', 'با ee نوشته می‌شود: g-r-e-e-n.');
  M('ges', 'guess', 'حدس زدن', 'دو s دارد: g-u-e-s-s.');
  M('gitar', 'guitar', 'گیتار', 'حرف u دارد: g-u-i-t-a-r.');
  M('hallowen', 'Halloween', 'هالووین', 'دو l و دو e دارد: H-a-l-l-o-w-e-e-n.');
  M('hungrey', 'hungry', 'گرسنه', 'فقط یک r: h-u-n-g-r-y.');
  M('hollyday', 'holiday', 'تعطیلات', 'یک l دارد: h-o-l-i-d-a-y.');
  M('homewrok', 'homework', 'تکلیف خانه', 'ترتیب work: h-o-m-e-w-o-r-k.');
  M('invit', 'invite', 'دعوت کردن', 'حرف e در پایان: i-n-v-i-t-e.');
  M('jaket', 'jacket', 'کاپشن', 'حرف c دارد: j-a-c-k-e-t.');
  M('janury', 'January', 'ژانویه', 'حرف u بعد از r: J-a-n-u-a-r-y.');
  M('juce', 'juice', 'آبمیوه', 'حرف i دارد: j-u-i-c-e.');
  M('kitin', 'kitten', 'گربه کوچک', 'دو t و یک e: k-i-t-t-e-n.');
  M('nock', 'knock', 'در زدن', 'با k بی‌صدا شروع می‌شود: k-n-o-c-k.');
  M('laf', 'laugh', 'خندیدن', 'با gh نوشته می‌شود: l-a-u-g-h.');
  M('libary', 'library', 'کتابخانه', 'حرف r دارد: l-i-b-r-a-r-y.');
  M('lisin', 'listen', 'گوش دادن', 'حرف t بی‌صدا است: l-i-s-t-e-n.');
  M('littel', 'little', 'کوچک', 'دو l و دو t: l-i-t-t-l-e.');
  M('lonch', 'lunch', 'ناهار', 'با u نوشته می‌شود: l-u-n-c-h.');
  M('monky', 'monkey', 'میمون', 'حرف e قبل از y: m-o-n-k-e-y.');
  M('moutain', 'mountain', 'کوه', 'حرف n قبل از t: m-o-u-n-t-a-i-n.');
  M('mowse', 'mouse', 'موش', 'با ou نوشته می‌شود: m-o-u-s-e.');
  M('movei', 'movie', 'فیلم', 'ترتیب: m-o-v-i-e.');
  M('musick', 'music', 'موسیقی', 'در پایان c است، نه ck: m-u-s-i-c.');
  M('nunber', 'number', 'عدد', 'با m نوشته می‌شود: n-u-m-b-e-r.');
  M('outsid', 'outside', 'بیرون', 'حرف e در پایان: o-u-t-s-i-d-e.');
  M('pankake', 'pancake', 'پنکیک', 'با c نوشته می‌شود: p-a-n-c-a-k-e.');
  M('peper', 'paper', 'کاغذ', 'با a نوشته می‌شود: p-a-p-e-r.');
  M('pencel', 'pencil', 'مداد', 'با i در پایان: p-e-n-c-i-l.');
  M('picter', 'picture', 'تصویر', 'با tu نوشته می‌شود: p-i-c-t-u-r-e.');
  M('piret', 'pirate', 'دزد دریایی', 'حرف a دارد: p-i-r-a-t-e.');
  M('pleese', 'please', 'لطفاً', 'با ea نوشته می‌شود: p-l-e-a-s-e.');
  M('prety', 'pretty', 'زیبا / خیلی', 'دو t دارد: p-r-e-t-t-y.');
  M('pumkin', 'pumpkin', 'کدو تنبل', 'حرف p بی‌صدا وسط است: p-u-m-p-k-i-n.');
  M('questin', 'question', 'پرسش', 'با tion نوشته می‌شود: q-u-e-s-t-i-o-n.');
  M('rayny', 'rainy', 'بارانی', 'با i نوشته می‌شود: r-a-i-n-y.');
  M('realy', 'really', 'واقعاً', 'دو l دارد: r-e-a-l-l-y.');
  M('rember', 'remember', 'به یاد آوردن', 'دو e وسط دارد: r-e-m-e-m-b-e-r.');
  M('robat', 'robot', 'ربات', 'با o نوشته می‌شود: r-o-b-o-t.');
  M('roket', 'rocket', 'موشک', 'با ck نوشته می‌شود: r-o-c-k-e-t.');
  M('saterday', 'Saturday', 'شنبه', 'با ur نوشته می‌شود: S-a-t-u-r-d-a-y.');
  M('scery', 'scary', 'ترسناک', 'با a نوشته می‌شود: s-c-a-r-y.');
  M('secend', 'second', 'دوم', 'با o نوشته می‌شود: s-e-c-o-n-d.');
  M('sentense', 'sentence', 'جمله', 'در پایان ce: s-e-n-t-e-n-c-e.');
  M('sevin', 'seven', 'هفت', 'با e نوشته می‌شود: s-e-v-e-n.');
  M('sistr', 'sister', 'خواهر', 'حرف e قبل از r: s-i-s-t-e-r.');
  M('snoman', 'snowman', 'آدم‌برفی', 'حرف w دارد: s-n-o-w-m-a-n.');
  M('speling', 'spelling', 'هجی کردن', 'دو l دارد: s-p-e-l-l-i-n-g.');
  M('squirle', 'squirrel', 'سنجاب', 'دو r دارد: s-q-u-i-r-r-e-l.');
  M('strawbery', 'strawberry', 'توت‌فرنگی', 'دو r دارد: s-t-r-a-w-b-e-r-r-y.');
  M('swiming', 'swimming', 'شنا کردن', 'دو m دارد: s-w-i-m-m-i-n-g.');
  M('thenk', 'thank', 'تشکر کردن', 'با a نوشته می‌شود: t-h-a-n-k.');
  M('thig', 'thing', 'چیز', 'حرف n دارد: t-h-i-n-g.');
  M('thrid', 'third', 'سوم', 'ترتیب: t-h-i-r-d.');
  M('tran', 'train', 'قطار', 'با ai نوشته می‌شود: t-r-a-i-n.');
  M('tre', 'tree', 'درخت', 'دو e دارد: t-r-e-e.');
  M('tusday', 'Tuesday', 'سه‌شنبه', 'با es نوشته می‌شود: T-u-e-s-d-a-y.');
  M('umbrela', 'umbrella', 'چتر', 'دو l دارد: u-m-b-r-e-l-l-a.');
  M('unkle', 'uncle', 'عمو/دایی', 'با c نوشته می‌شود: u-n-c-l-e.');
  M('wensday', 'Wednesday', 'چهارشنبه', 'حرف d وسط است: W-e-d-n-e-s-d-a-y.');
  M('welcom', 'welcome', 'خوش آمدید', 'حرف e در پایان: w-e-l-c-o-m-e.');
  M('wonderdul', 'wonderful', 'شگفت‌انگیز', 'با ful در پایان: w-o-n-d-e-r-f-u-l.');
  M('wordl', 'world', 'جهان', 'ترتیب: w-o-r-l-d.');
  M('yestarday', 'yesterday', 'دیروز', 'با er نوشته می‌شود: y-e-s-t-e-r-d-a-y.');

  function O(words, answer, why) { D.oddWords.push({ words: words, answer: answer, why: why }); }
  O(['hand', 'foot', 'nose', 'chair'], 3, 'دست، پا و بینی اعضای بدن‌اند؛ صندلی وسیله است.');
  O(['one', 'two', 'three', 'apple'], 3, 'یک، دو و سه عدد هستند؛ سیب میوه است.');
  O(['cow', 'sheep', 'hen', 'tractor'], 3, 'گاو، گوسفند و مرغ حیوان‌اند؛ تراکتور وسیله است.');
  O(['mother', 'father', 'sister', 'window'], 3, 'مادر، پدر و خواهر اعضای خانواده‌اند؛ پنجره وسیله است.');
  O(['see', 'hear', 'smell', 'table'], 3, 'دیدن، شنیدن و بوییدن حس‌اند؛ میز وسیله است.');
  O(['bicycle', 'bus', 'train', 'sock'], 3, 'دوچرخه، اتوبوس و قطار وسیله نقلیه‌اند؛ جوراب پوشیدنی است.');
  O(['red', 'blue', 'yellow', 'chair'], 3, 'قرمز، آبی و زرد رنگ‌اند؛ صندلی وسیله است.');
  O(['rain', 'snow', 'wind', 'book'], 3, 'باران، برف و باد آب‌وهوا هستند؛ کتاب وسیله است.');
  O(['teacher', 'doctor', 'farmer', 'carrot'], 3, 'معلم، پزشک و کشاورز شغل‌اند؛ هویج خوراکی است.');
  O(['Monday', 'Sunday', 'Friday', 'June'], 3, 'دوشنبه، یکشنبه و جمعه روز هفته‌اند؛ ژوئن ماه است.');
  O(['cabbage', 'lettuce', 'spinach', 'peach'], 3, 'کلم، کاهو و اسفناج سبزی‌اند؛ هلو میوه است.');
  O(['pencil', 'ruler', 'eraser', 'pillow'], 3, 'مداد، خط‌کش و پاک‌کن لوازم مدرسه‌اند؛ بالش لوازم خواب است.');
  O(['spoon', 'fork', 'knife', 'cup'], 3, 'قاشق، چنگال و چاقو ابزار غذا خوردن‌اند؛ فنجان ظرف نوشیدنی است.');
  O(['shirt', 'coat', 'jacket', 'boot'], 3, 'پیراهن، پالتو و کاپشن پوشش بالاتنه‌اند؛ چکمه برای پاست.');
  O(['square', 'circle', 'triangle', 'yellow'], 3, 'مربع، دایره و مثلث شکل‌اند؛ زرد رنگ است.');
  O(['happy', 'sad', 'angry', 'table'], 3, 'خوشحال، ناراحت و عصبانی احساس‌اند؛ میز وسیله است.');
  O(['bee', 'ant', 'fly', 'rose'], 3, 'زنبور، مورچه و مگس حشره‌اند؛ گل رز گیاه است.');
  O(['sea', 'lake', 'river', 'cloud'], 3, 'دریا، دریاچه و رودخانه آب‌اند؛ ابر در آسمان است.');
  O(['uncle', 'aunt', 'cousin', 'bread'], 3, 'عمو، خاله و پسرخاله فامیل‌اند؛ نان خوراکی است.');
  O(['jump', 'run', 'swim', 'pencil'], 3, 'پریدن، دویدن و شنا کردن حرکت‌اند؛ مداد وسیله است.');
  O(['January', 'May', 'July', 'Friday'], 3, 'ژانویه، مه و ژوئیه ماه‌اند؛ جمعه روز هفته است.');
  O(['egg', 'milk', 'cheese', 'carrot'], 3, 'تخم‌مرغ، شیر و پنیر لبنیات و پروتئین‌اند؛ هویج سبزی است.');
})();


/* ==== assets/js/data/sentence-more.js ==== */
/* جمله‌های بیشتر برای «انتخاب کلمه» و «کلمه جاافتاده» در بخش املا */
(function () {
  'use strict';
  var D = window.EA_DATA;
  var L = D.sentenceLab;
  function CH(id, sentence, options, answer, fa) { L.choose.push({ id: id, sentence: sentence, options: options, answer: answer, fa: fa }); }
  function FI(id, before, after, answer, fa, hint) { L.fill.push({ id: id, before: before, after: after, answer: answer, fa: fa, hint: hint }); }

  CH('c25', 'I ___ a student.', ['am', 'is', 'are'], 0, 'من دانش‌آموزم.');
  CH('c26', 'They ___ my friends.', ['is', 'are', 'am'], 1, 'آن‌ها دوستان من هستند.');
  CH('c27', 'He ___ a red car.', ['have', 'has', 'having'], 1, 'او یک ماشین قرمز دارد.');
  CH('c28', 'We ___ to school every day.', ['go', 'goes', 'going'], 0, 'ما هر روز به مدرسه می‌رویم.');
  CH('c29', 'She ___ milk in the morning.', ['drink', 'drinks', 'drinking'], 1, 'او صبح شیر می‌نوشد.');
  CH('c30', 'There ___ two cats on the wall.', ['is', 'are', 'am'], 1, 'دو گربه روی دیوار هستند.');
  CH('c31', 'This is ___ apple.', ['a', 'an', 'two'], 1, 'این یک سیب است.');
  CH('c32', 'I have ___ orange.', ['a', 'an', 'two'], 1, 'من یک پرتقال دارم.');
  CH('c33', 'The cat is ___ the box.', ['in', 'on', 'at'], 0, 'گربه داخل جعبه است.');
  CH('c34', 'The book is ___ the table.', ['in', 'on', 'under'], 1, 'کتاب روی میز است.');
  CH('c35', 'My father is ___ doctor.', ['a', 'an', 'the'], 0, 'پدرم پزشک است.');
  CH('c36', '___ is your name?', ['What', 'Who', 'Where'], 0, 'اسم تو چیست؟');
  CH('c37', '___ are you? I am fine.', ['What', 'How', 'Where'], 1, 'حالت چطور است؟ خوبم.');
  CH('c38', '___ is my bag? It is on the chair.', ['What', 'Where', 'Who'], 1, 'کیفم کجاست؟ روی صندلی است.');
  CH('c39', 'I ___ a brother.', ['has', 'have', 'am'], 1, 'من یک برادر دارم.');
  CH('c40', 'She ___ my sister.', ['is', 'are', 'am'], 0, 'او خواهر من است.');
  CH('c41', 'The children ___ playing.', ['is', 'are', 'am'], 1, 'بچه‌ها در حال بازی هستند.');
  CH('c42', 'My mother ___ dinner.', ['cook', 'cooks', 'cooking'], 1, 'مادرم شام می‌پزد.');
  CH('c43', 'We ___ TV in the evening.', ['watch', 'watches', 'watching'], 0, 'ما عصر تلویزیون تماشا می‌کنیم.');
  CH('c44', 'He ___ his homework.', ['do', 'does', 'doing'], 1, 'او تکلیفش را انجام می‌دهد.');
  CH('c45', 'I ___ like fish.', ['do not', 'does not', 'is not'], 0, 'من ماهی دوست ندارم.');
  CH('c46', 'She ___ like milk.', ['do not', 'does not', 'are not'], 1, 'او شیر دوست ندارد.');
  CH('c47', 'There ___ a book on the desk.', ['is', 'are', 'am'], 0, 'یک کتاب روی میز است.');
  CH('c48', 'I am ___ than my brother.', ['tall', 'taller', 'tallest'], 1, 'من از برادرم بلندترم.');
  CH('c49', 'This is the ___ cake in the shop.', ['big', 'bigger', 'biggest'], 2, 'این بزرگ‌ترین کیک مغازه است.');
  CH('c50', 'I ___ my teeth every morning.', ['brush', 'brushes', 'brushing'], 0, 'هر صبح دندان‌هایم را مسواک می‌زنم.');
  CH('c51', 'My sister ___ a new dress.', ['have', 'has', 'is'], 1, 'خواهرم یک پیراهن نو دارد.');
  CH('c52', 'The bird ___ in the sky.', ['fly', 'flies', 'flying'], 1, 'پرنده در آسمان پرواز می‌کند.');
  CH('c53', 'We ___ in the park yesterday.', ['play', 'played', 'playing'], 1, 'دیروز در پارک بازی کردیم.');
  CH('c54', 'She ___ a cake last night.', ['bake', 'baked', 'bakes'], 1, 'او دیشب کیک پخت.');
  CH('c55', 'I ___ to the zoo last week.', ['go', 'went', 'goes'], 1, 'هفته پیش به باغ‌وحش رفتم.');
  CH('c56', 'They ___ happy at the party.', ['was', 'were', 'is'], 1, 'آن‌ها در مهمانی خوشحال بودند.');
  CH('c57', 'He ___ tired yesterday.', ['was', 'were', 'are'], 0, 'او دیروز خسته بود.');
  CH('c58', 'I ___ a new pencil.', ['need', 'needs', 'needing'], 0, 'من یک مداد نو لازم دارم.');
  CH('c59', 'The dog ___ under the tree.', ['sleep', 'sleeps', 'sleeping'], 1, 'سگ زیر درخت می‌خوابد.');
  CH('c60', 'My shoes ___ under the bed.', ['is', 'are', 'am'], 1, 'کفش‌هایم زیر تخت هستند.');
  CH('c61', 'This is ___ book. It is mine.', ['my', 'me', 'I'], 0, 'این کتاب من است.');
  CH('c62', 'That is ___ hat. It is hers.', ['she', 'her', 'hers'], 1, 'آن کلاه اوست.');
  CH('c63', 'These are ___ toys. They are ours.', ['we', 'our', 'us'], 1, 'این‌ها اسباب‌بازی‌های ما هستند.');
  CH('c64', 'I can ___ very fast.', ['run', 'runs', 'running'], 0, 'من می‌توانم خیلی تند بدوم.');
  CH('c65', 'She can ___ a bike.', ['ride', 'rides', 'riding'], 0, 'او می‌تواند دوچرخه سواری کند.');
  CH('c66', '___ you like ice cream?', ['Do', 'Does', 'Is'], 0, 'بستنی دوست داری؟');
  CH('c67', '___ he play football?', ['Do', 'Does', 'Are'], 1, 'آیا او فوتبال بازی می‌کند؟');
  CH('c68', 'I have ___ books.', ['a', 'an', 'three'], 2, 'من سه کتاب دارم.');
  CH('c69', 'The sun is ___ than the moon.', ['bright', 'brighter', 'brightest'], 1, 'خورشید از ماه درخشان‌تر است.');
  CH('c70', 'My father ___ a blue car.', ['drive', 'drives', 'driving'], 1, 'پدرم یک ماشین آبی می‌راند.');
  CH('c71', 'The baby ___ in the crib.', ['sleep', 'sleeps', 'sleeping'], 1, 'نوزاد در تخت می‌خوابد.');
  CH('c72', 'We ___ our hands before lunch.', ['wash', 'washes', 'washing'], 0, 'قبل از ناهار دست‌هایمان را می‌شوییم.');

  FI('f27', 'I go', 'school every day.', 'to', 'من هر روز به مدرسه می‌روم.', 'حرف اضافه مکان: به سمت');
  FI('f28', 'The cat is', 'the table.', 'under', 'گربه زیر میز است.', 'زیر = under');
  FI('f29', 'My mother is', 'the kitchen.', 'in', 'مادرم در آشپزخانه است.', 'داخل = in');
  FI('f30', 'The book is', 'the bag.', 'in', 'کتاب داخل کیف است.', 'داخل = in');
  FI('f31', 'I wake up', 'seven o’clock.', 'at', 'ساعت هفت بیدار می‌شوم.', 'برای ساعت از at استفاده می‌کنیم');
  FI('f32', 'We play football', 'Friday.', 'on', 'ما جمعه‌ها فوتبال بازی می‌کنیم.', 'برای روز هفته از on استفاده می‌کنیم');
  FI('f33', 'I have a gift', 'you.', 'for', 'یک هدیه برای تو دارم.', 'برای = for');
  FI('f34', 'The cup is', 'the table.', 'on', 'فنجان روی میز است.', 'روی = on');
  FI('f35', 'The bird flies', 'the tree.', 'over', 'پرنده از روی درخت پرواز می‌کند.', 'از روی = over');
  FI('f36', 'I go to bed', 'night.', 'at', 'شب‌ها به رختخواب می‌روم.', 'at night یعنی شب‌ها');
  FI('f37', 'She is good', 'math.', 'at', 'او در ریاضی خوب است.', 'good at یعنی خوب در');
  FI('f38', 'I am afraid', 'dogs.', 'of', 'من از سگ‌ها می‌ترسم.', 'afraid of یعنی ترسیدن از');
  FI('f39', 'Look', 'the board.', 'at', 'به تخته نگاه کن.', 'look at یعنی نگاه کردن به');
  FI('f40', 'Listen', 'me.', 'to', 'به من گوش کن.', 'listen to یعنی گوش دادن به');
  FI('f41', 'I live', 'a small house.', 'in', 'در یک خانه کوچک زندگی می‌کنم.', 'داخل = in');
  FI('f42', 'The dog runs', 'the garden.', 'around', 'سگ دور باغ می‌دود.', 'دور و اطراف = around');
  FI('f43', 'I sit', 'my friend.', 'beside', 'من کنار دوستم می‌نشینم.', 'کنار = beside');
  FI('f44', 'The picture is', 'the wall.', 'on', 'تصویر روی دیوار است.', 'روی = on');
  FI('f45', 'The ball is', 'the box.', 'inside', 'توپ داخل جعبه است.', 'داخل = inside');
  FI('f46', 'I brush my teeth', 'breakfast.', 'before', 'قبل از صبحانه دندان‌هایم را مسواک می‌زنم.', 'قبل از = before');
  FI('f47', 'I wash my hands', 'lunch.', 'after', 'بعد از ناهار دست‌هایم را می‌شورم.', 'بعد از = after');
  FI('f48', 'We eat dinner', 'the evening.', 'in', 'ما عصر شام می‌خوریم.', 'in the evening یعنی عصر');
  FI('f49', 'The train goes', 'the tunnel.', 'through', 'قطار از داخل تونل می‌گذرد.', 'از میان = through');
  FI('f50', 'The cat jumps', 'the fence.', 'onto', 'گربه روی حصار می‌پرد.', 'روی چیزی پریدن = onto');
  FI('f51', 'I am', 'a red shirt.', 'wearing', 'من یک پیراهن قرمز پوشیده‌ام.', 'پوشیدن در حال انجام = wearing');
  FI('f52', 'She is', 'a book.', 'reading', 'او در حال خواندن کتاب است.', 'خواندن در حال انجام = reading');
  FI('f53', 'They are', 'football.', 'playing', 'آن‌ها در حال فوتبال بازی کردن هستند.', 'بازی کردن در حال انجام = playing');
  FI('f54', 'He is', 'a song.', 'singing', 'او در حال خواندن آواز است.', 'آواز خواندن در حال انجام = singing');
  FI('f55', 'I am', 'milk.', 'drinking', 'من در حال نوشیدن شیر هستم.', 'نوشیدن در حال انجام = drinking');
  FI('f56', 'The baby is', 'in the bed.', 'sleeping', 'نوزاد در تخت خوابیده است.', 'خوابیدن در حال انجام = sleeping');
  FI('f57', 'We are', 'to the park.', 'going', 'ما به پارک می‌رویم.', 'رفتن در حال انجام = going');
  FI('f58', 'My father is', 'the car.', 'washing', 'پدرم در حال شستن ماشین است.', 'شستن در حال انجام = washing');
  FI('f59', 'I like to', 'books.', 'read', 'دوست دارم کتاب بخوانم.', 'خواندن = read');
  FI('f60', 'I want to', 'some water.', 'drink', 'می‌خواهم کمی آب بنوشم.', 'نوشیدن = drink');
  FI('f61', 'She wants to', 'a picture.', 'draw', 'او می‌خواهد یک نقاشی بکشد.', 'کشیدن نقاشی = draw');
  FI('f62', 'We want to', 'a sand castle.', 'build', 'می‌خواهیم یک قلعه شنی بسازیم.', 'ساختن = build');
  FI('f63', 'I can', 'very high.', 'jump', 'من می‌توانم خیلی بالا بپرم.', 'پریدن = jump');
  FI('f64', 'The fish can', 'in the water.', 'swim', 'ماهی می‌تواند در آب شنا کند.', 'شنا کردن = swim');
  FI('f65', 'My sister can', 'a song.', 'sing', 'خواهرم می‌تواند آواز بخواند.', 'آواز خواندن = sing');
  FI('f66', 'I have a', 'of shoes.', 'pair', 'من یک جفت کفش دارم.', 'جفت = pair');
  FI('f67', 'I drink a', 'of milk.', 'glass', 'من یک لیوان شیر می‌نوشم.', 'لیوان = glass');
  FI('f68', 'I eat a', 'of bread.', 'piece', 'من یک تکه نان می‌خورم.', 'تکه = piece');
  FI('f69', 'I need a', 'of paper.', 'sheet', 'من یک برگ کاغذ لازم دارم.', 'برگ کاغذ = sheet');
  FI('f70', 'The cat has a long', '.', 'tail', 'گربه یک دم بلند دارد.', 'دم = tail');
  FI('f71', 'The elephant has a long', '.', 'trunk', 'فیل یک خرطوم بلند دارد.', 'خرطوم فیل = trunk');
  FI('f72', 'The rabbit has long', '.', 'ears', 'خرگوش گوش‌های بلندی دارد.', 'گوش‌ها = ears');
  FI('f73', 'The bird has two', '.', 'wings', 'پرنده دو بال دارد.', 'بال‌ها = wings');
  FI('f74', 'I have ten', 'on my hands.', 'fingers', 'من ده انگشت روی دست‌هایم دارم.', 'انگشت‌های دست = fingers');
  FI('f75', 'I see with my', '.', 'eyes', 'من با چشم‌هایم می‌بینم.', 'چشم‌ها = eyes');
  FI('f76', 'I hear with my', '.', 'ears', 'من با گوش‌هایم می‌شنوم.', 'گوش‌ها = ears');
  FI('f77', 'I smell with my', '.', 'nose', 'من با بینی‌ام بو می‌کشم.', 'بینی = nose');
  FI('f78', 'I walk with my', '.', 'feet', 'من با پاهایم راه می‌روم.', 'پاها = feet');
})();


/* ==== assets/js/data/expand-words.js ==== */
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


/* ==== assets/js/data/games.js ==== */
/* داده‌های بازی‌های آموزشی */
(function () {
  'use strict';
  window.EA_DATA = window.EA_DATA || {};

  EA_DATA.pictureStories = [
    { id: 'ps1', titleFa: 'کاشتن گل', items: [{ emoji: '🌰', label: 'seed' }, { emoji: '🌱', label: 'sprout' }, { emoji: '🌿', label: 'green plant' }, { emoji: '🌻', label: 'flower' }] },
    { id: 'ps2', titleFa: 'صبح مدرسه', items: [{ emoji: '⏰', label: 'wake up' }, { emoji: '🪥', label: 'brush teeth' }, { emoji: '🍞', label: 'eat breakfast' }, { emoji: '🎒', label: 'go to school' }] },
    { id: 'ps3', titleFa: 'پروانه شدن', items: [{ emoji: '🥚', label: 'egg' }, { emoji: '🐛', label: 'caterpillar' }, { emoji: '🪺', label: 'chrysalis' }, { emoji: '🦋', label: 'butterfly' }] },
    { id: 'ps4', titleFa: 'ساخت کارت هدیه', items: [{ emoji: '📄', label: 'paper' }, { emoji: '🖍️', label: 'draw' }, { emoji: '✂️', label: 'cut and fold' }, { emoji: '🎁', label: 'give the card' }] },
    { id: 'ps5', titleFa: 'باران و رنگین‌کمان', items: [{ emoji: '☀️', label: 'sunny day' }, { emoji: '☁️', label: 'clouds come' }, { emoji: '🌧️', label: 'rain falls' }, { emoji: '🌈', label: 'rainbow appears' }] },
    { id: 'ps6', titleFa: 'سفر با قایق', items: [{ emoji: '🧳', label: 'pack a bag' }, { emoji: '🚤', label: 'get on the boat' }, { emoji: '🏝️', label: 'arrive at the island' }, { emoji: '🏕️', label: 'make a camp' }] }
  ];

  EA_DATA.mysteries = [
    { id: 'my1', titleFa: 'معمای ۱', clues: ['I live in the sea.', 'I have eight arms.', 'I can change my color.'], options: ['octopus', 'dolphin', 'crab', 'starfish'], answer: 0, explain: 'هشت‌پا در دریا زندگی می‌کند، هشت بازو دارد و رنگش را عوض می‌کند.' },
    { id: 'my2', titleFa: 'معمای ۲', clues: ['I am in the sky at night.', 'I am round and bright.', 'I go around the Earth.'], options: ['sun', 'moon', 'rocket', 'cloud'], answer: 1, explain: 'ماه شب‌ها در آسمان است، گرد و روشن است و دور زمین می‌گردد.' },
    { id: 'my3', titleFa: 'معمای ۳', clues: ['I am very big and gray.', 'I have a long trunk.', 'I have two big ears.'], options: ['lion', 'horse', 'elephant', 'monkey'], answer: 2, explain: 'فیل بزرگ و خاکستری است، خرطوم بلند و دو گوش بزرگ دارد.' },
    { id: 'my4', titleFa: 'معمای ۴', clues: ['I am a machine.', 'I have one bright eye.', 'I can clean, cook and tell jokes.'], options: ['robot', 'bicycle', 'camera', 'lamp'], answer: 0, explain: 'ربات یک ماشین است؛ در داستان مایلو، بولت یک چشم آبی و کارهای زیادی دارد.' },
    { id: 'my5', titleFa: 'معمای ۵', clues: ['I have four wheels.', 'I carry many people.', 'I stop at a bus stop.'], options: ['train', 'bus', 'boat', 'bicycle'], answer: 1, explain: 'اتوبوس چهار چرخ دارد، مسافر زیاد حمل می‌کند و در ایستگاه اتوبوس می‌ایستد.' },
    { id: 'my6', titleFa: 'معمای ۶', clues: ['I am small and green.', 'I can jump very high.', 'I live near water.'], options: ['frog', 'rabbit', 'bird', 'fish'], answer: 0, explain: 'قورباغه کوچک و سبز است، خوب می‌پرد و نزدیک آب زندگی می‌کند.' },
    { id: 'my7', titleFa: 'معمای ۷', clues: ['I have many pages.', 'I have words and pictures.', 'You read me at school and at home.'], options: ['notebook', 'book', 'bag', 'ruler'], answer: 1, explain: 'کتاب صفحه‌های زیادی با نوشته و تصویر دارد و آن را می‌خوانیم.' },
    { id: 'my8', titleFa: 'معمای ۸', clues: ['I lived millions of years ago.', 'I was enormous.', 'I had very big teeth.'], options: ['elephant', 'dinosaur', 'shark', 'tiger'], answer: 1, explain: 'دایناسورها میلیون‌ها سال پیش زندگی می‌کردند و بعضی‌شان دندان‌های خیلی بزرگ داشتند.' }
  ];

  EA_DATA.readPicGame = [
    { sentence: 'The cat is sleeping on the sofa.', options: ['🐈', '🐶', '🐦', '🐟'], answer: 0 },
    { sentence: 'The fish is swimming in the water.', options: ['🦁', '🐟', '🐝', '🐢'], answer: 1 },
    { sentence: 'A big yellow bus is on the road.', options: ['🚲', '🚀', '🚌', '⛵'], answer: 2 },
    { sentence: 'The boy is riding a bicycle.', options: ['🏍️', '🛹', '🚗', '🚲'], answer: 3 },
    { sentence: 'It is raining and the girl has an umbrella.', options: ['☂️', '🌂', '🧢', '👒'], answer: 0 },
    { sentence: 'The monkey is eating a banana.', options: ['🍎', '🍌', '🍕', '🍇'], answer: 1 },
    { sentence: 'The rabbit can jump very high.', options: ['🐢', '🐌', '🐇', '🐘'], answer: 2 },
    { sentence: 'The rocket is flying into space.', options: ['✈️', '🚁', '🛸', '🚀'], answer: 3 },
    { sentence: 'The dog is running in the park.', options: ['🐕', '🐈', '🐄', '🐑'], answer: 0 },
    { sentence: 'The boy is reading a book under the tree.', options: ['🎮', '📖', '📱', '🎨'], answer: 1 },
    { sentence: 'The little bird is singing on the branch.', options: ['🦆', '🦉', '🐦', '🐔'], answer: 2 },
    { sentence: 'The girl is painting a picture.', options: ['🖍️', '✂️', '📷', '🎨'], answer: 3 }
  ];

  EA_DATA.completeGame = [
    { sentence: 'The sun is very ___.', options: ['hot', 'run', 'book'], answer: 0, fa: 'خورشید خیلی داغ است.' },
    { sentence: 'I ___ milk every morning.', options: ['drink', 'read', 'jump'], answer: 0, fa: 'من هر صبح شیر می‌نوشم.' },
    { sentence: 'The bird can ___ in the sky.', options: ['swim', 'fly', 'sleep'], answer: 1, fa: 'پرنده می‌تواند در آسمان پرواز کند.' },
    { sentence: 'My mother is very ___.', options: ['kind', 'chair', 'rain'], answer: 0, fa: 'مادرم خیلی مهربان است.' },
    { sentence: 'We go to school by ___.', options: ['bus', 'egg', 'cat'], answer: 0, fa: 'ما با اتوبوس به مدرسه می‌رویم.' },
    { sentence: 'The fish lives in the ___.', options: ['tree', 'water', 'sky'], answer: 1, fa: 'ماهی در آب زندگی می‌کند.' },
    { sentence: 'I brush my ___ every night.', options: ['teeth', 'book', 'shoe'], answer: 0, fa: 'من هر شب دندان‌هایم را مسواک می‌زنم.' },
    { sentence: 'The elephant is very ___.', options: ['big', 'small', 'short'], answer: 0, fa: 'فیل خیلی بزرگ است.' },
    { sentence: 'At night, I can see the ___.', options: ['moon', 'school', 'bus'], answer: 0, fa: 'شب‌ها ماه را می‌بینم.' },
    { sentence: 'The rabbit likes to eat ___.', options: ['carrots', 'pencils', 'chairs'], answer: 0, fa: 'خرگوش دوست دارد هویج بخورد.' },
    { sentence: 'I read a ___ before I sleep.', options: ['story', 'sandwich', 'window'], answer: 0, fa: 'قبل از خواب یک داستان می‌خوانم.' },
    { sentence: 'She is happy because she has a new ___.', options: ['toy', 'sad', 'run'], answer: 0, fa: 'او خوشحال است چون یک اسباب‌بازی جدید دارد.' }
  ];

  EA_DATA.simonSays = [
    { sentence: 'Simon says touch your nose.', options: ['👃', '👂', '✋', '👄'], answer: 0 },
    { sentence: 'Simon says clap your hands.', options: ['👏', '💃', '🧍', '🚶'], answer: 0 },
    { sentence: 'Simon says jump up high.', options: ['🧎', '🤸', '🚶', '🧍'], answer: 1 },
    { sentence: 'Simon says wave hello.', options: ['💃', '👋', '👂', '👏'], answer: 1 },
    { sentence: 'Touch your toes. (No Simon says!)', options: ['👣', '🤸', '🧍', '🚫'], answer: 3 },
    { sentence: 'Simon says stand up.', options: ['🧍', '💃', '😴', '👏'], answer: 0 },
    { sentence: 'Simon says point to the sky.', options: ['👉', '👏', '💃', '😴'], answer: 0 },
    { sentence: 'Simon says sit down.', options: ['🧍', '💃', '🪑', '👏'], answer: 2 },
    { sentence: 'Simon says dance.', options: ['💃', '😴', '🧍', '👏'], answer: 0 },
    { sentence: 'Close your eyes. (No Simon says!)', options: ['😴', '👏', '💃', '🚫'], answer: 3 }
  ];

})();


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


/* ==== assets/js/views/home.js ==== */
/* خانه: یک صفحه آرام و ساده — اول نوشتن کلمه با راهنمای آسان، بعد روان‌خوانی داستان */
(function () {
  'use strict';
  window.EA = window.EA || {};
  EA.views = EA.views || {};
  EA.actions = EA.actions || {};
  EA.state = EA.state || {};

  function wordInfo(w) {
    var x = EA.DATA.wordIndex[String(w).toLowerCase()];
    return x || { w: String(w).toLowerCase(), fa: '', e: '📝' };
  }
  function tipFor(w) {
    w = String(w || '').toLowerCase();
    var out = [];
    var rep = w.match(/(.)\1/);
    if (rep) out.push('حرف «' + rep[1] + '» دو بار آمده است.');
    if (w.endsWith('e') && w.length > 3) out.push('e آخر بی‌صداست اما نوشته می‌شود.');
    if (w.indexOf('sh') >= 0) out.push('sh با هم صدای «ش» می‌دهند.');
    if (w.indexOf('ch') >= 0) out.push('ch با هم صدای «چ» می‌دهند.');
    if (w.indexOf('th') >= 0) out.push('th با هم یک صدا می‌دهند.');
    if (w.indexOf('ee') >= 0 || w.indexOf('ea') >= 0) out.push('ee و ea صدای بلند «ای» می‌دهند.');
    if (w.indexOf('oo') >= 0) out.push('oo با دو حرف o نوشته می‌شود.');
    if (w.indexOf('ck') >= 0) out.push('صدای «ک» در پایان با ck نوشته می‌شود.');
    if (!out.length) out.push('کلمه را بخش‌بخش کن و آهسته بنویس.');
    return out.slice(0, 2).join(' ');
  }

  /* ---------- تمرین سریع نوشتن کلمه در خانه ---------- */
  function ensureHomeWord() {
    var hw = EA.state.homeWord;
    if (hw && hw.v === 3 && Array.isArray(hw.pool) && hw.pool.length) return hw;
    var step = EA.store.currentWordStep();
    if (!step) step = { len: 3, title: 'کلمه‌های ۳ حرفی', words: [], target: 8 };
    var st = EA.store.getState();
    function isDone(w) { return !!(st.writing.words[w] && st.writing.words[w].done); }
    var notDone = step.words.filter(function (w) { return !isDone(w); });
    var doneW = step.words.filter(isDone);
    var words = EA.store.pickFresh(notDone.concat(doneW), 8);
    if (!words.length) words = EA.store.pickFresh(EA.DATA.wordBank.filter(function (x) { return x.w.length === 3; }).map(function (x) { return x.w; }), 8);
    hw = {
      v: 3, stepLen: step.len, stepTitle: step.title,
      pool: words.map(function (w) { var x = wordInfo(w); return { w: x.w, fa: x.fa || '', e: x.e || '📝' }; }),
      i: 0, phase: 'input', draft: '', attempts: 0, firstTry: true, hintUsed: false, hintCount: 1, showHint: false,
      lastAttempt: '', diff: '', hint: '', revealed: false, results: [], newly: null, done: false, score: 0
    };
    EA.state.homeWord = hw;
    return hw;
  }
  function resetHomeItem(hw) {
    hw.phase = 'input'; hw.draft = ''; hw.attempts = 0; hw.firstTry = true; hw.hintUsed = false; hw.showHint = false; hw.hintCount = 1;
    hw.lastAttempt = ''; hw.diff = ''; hw.hint = ''; hw.revealed = false;
  }
  function currentItem(hw) { return hw.pool[hw.i] || hw.pool[0]; }
  function advanceHome(hw) {
    hw.i++;
    if (hw.i >= hw.pool.length) { hw.done = true; hw.phase = 'done'; EA.render(); EA.ui.celebrate([], { always: true, small: true }); return; }
    resetHomeItem(hw); EA.render();
  }
  EA.actions['home-word-submit'] = function () {
    var hw = ensureHomeWord();
    var input = document.querySelector('[data-home-word-input]');
    var raw = input ? input.value : hw.draft;
    var val = EA.ui.stripPunct(raw);
    if (!val) { EA.ui.toast('اول کلمه را بنویس. ✍️', 'warn', 1800); if (input) input.focus(); return; }
    var it = currentItem(hw);
    if (val === it.w) {
      var cleanFirst = hw.firstTry && !hw.hintUsed;
      EA.store.recordWordWrite(it.w, true, true);
      EA.store.recordSpelling(it.w, true);
      hw.results.push(cleanFirst); hw.score++;
      hw.newly = EA.store.complete({ task: 'writing', type: 'writing', label: 'کلمه نوشته شد: ' + it.w, stars: cleanFirst ? 2 : 1, icon: '✍️' });
      hw.phase = 'ok'; hw.revealed = false;
      EA.audio.ok(); EA.render(); EA.ui.celebrate(hw.newly, { always: true, small: true });
      return;
    }
    hw.firstTry = false; hw.attempts++;
    if (hw.attempts === 1) { EA.store.recordWordWrite(it.w, false); EA.store.recordSpelling(it.w, false); }
    hw.lastAttempt = String(raw).trim(); hw.diff = EA.ui.diffRow(it.w, hw.lastAttempt);
    hw.hintCount = Math.min(it.w.length, Math.max(hw.hintCount || 1, (hw.hintCount || 1) + 1));
    hw.hint = tipFor(it.w); hw.revealed = hw.attempts >= 2 || hw.hintCount >= it.w.length; hw.phase = 'hint'; hw.draft = '';
    EA.audio.no(); EA.render();
  };
  EA.actions['home-word-hint'] = function () {
    var hw = ensureHomeWord(); var it = currentItem(hw);
    if ((hw.hintCount || 1) >= it.w.length) { EA.ui.toast('همه حروف را نشان دادم. حالا با دقت نگاه کن و کلمه را بنویس. ✍️', 'info', 2300); return; }
    hw.hintUsed = true; hw.firstTry = false; hw.showHint = true;
    hw.hintCount = (hw.hintCount || 1) + 1;
    hw.revealed = hw.attempts >= 2 || hw.hintCount >= it.w.length;
    if (hw.phase === 'input') { hw.hint = tipFor(it.w); }
    EA.audio.click(); EA.render();
  };
  EA.actions['home-word-spell'] = function () {
    var hw = ensureHomeWord(); var it = currentItem(hw);
    if (!EA.audio.enabled()) { EA.ui.toast('🔇 صدا خاموش است. با دکمه 🔊 بالای صفحه روشنش کن.', 'warn'); return; }
    EA.audio.speak(it.w.split('').join(', ') + '. ' + it.w, { rate: Math.min(0.7, EA.audio.currentRate()) });
  };
  EA.actions['home-word-retry'] = function () {
    var hw = ensureHomeWord(); hw.phase = 'input'; hw.revealed = false; hw.lastAttempt = ''; hw.diff = ''; hw.draft = '';
    EA.render();
    var el = document.querySelector('[data-home-word-input]');
    if (el) { try { el.focus({ preventScroll: true }); } catch (e) { el.focus(); } }
  };
  EA.actions['home-word-next'] = function () { advanceHome(ensureHomeWord()); };
  EA.actions['home-word-skip'] = function () {
    var hw = ensureHomeWord(); hw.results.push(false); hw.firstTry = false; advanceHome(hw);
  };
  EA.actions['home-word-restart'] = function () { EA.state.homeWord = null; EA.render(); };
  EA.actions['home-word-focus'] = function () {
    var el = document.querySelector('[data-home-word-input]');
    if (el) { el.focus(); try { el.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) { /* ignore */ } }
    else { var spot = document.getElementById('wordMix'); if (spot) spot.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  };

  function renderWordMix() {
    var hw = ensureHomeWord();
    var it = currentItem(hw);
    var h = '<article class="h-card h-write" id="wordMix">';
    h += '<div class="h-card-head"><div><span class="h-kicker">✍️ اول بنویس</span><h3>کلمه‌های ' + EA.ui.faNum(hw.stepLen) + ' حرفی</h3></div>';
    h += '<div class="h-step-pills" aria-label="مرحله‌های نوشتن">' + [3, 4, 5, 6].map(function (n) { return '<button type="button" class="h-step-pill' + (n === hw.stepLen ? ' on' : '') + '" data-act="nav" data-route="/writing/words/play?mode=picture&src=step&len=' + n + '">' + EA.ui.faNum(n) + '</button>'; }).join('<span>‹</span>') + '</div></div>';
    if (hw.done) {
      var ok = hw.results.filter(Boolean).length;
      var stars = ok >= hw.pool.length - 1 ? 3 : ok >= hw.pool.length / 2 ? 2 : 1;
      h += '<div class="h-word-result"><div class="h-result-emoji">' + (stars === 3 ? '🏆' : stars === 2 ? '🎖️' : '💪') + '</div><b>' + (stars === 3 ? 'عالی! کلمه‌ها را خوب نوشتی!' : 'خوب بود! یک بار دیگر تمرین کن.') + '</b><span>' + ok + ' از ' + hw.pool.length + ' کلمه از تلاش اول درست · ' + EA.ui.starsText(stars) + '</span><div class="h-actions"><button type="button" class="btn btn-primary" data-act="home-word-restart">🔄 یک دور دیگر</button><button type="button" class="btn btn-soft" data-act="nav" data-route="/writing/words/play?mode=picture&src=step&len=' + hw.stepLen + '">تمرین کامل این مرحله ←</button></div></div>';
      h += '</article>';
      return h;
    }
    h += '<div class="h-progress"><div class="h-bar"><i style="width:' + Math.round(hw.i / hw.pool.length * 100) + '%"></i></div><span>کلمه ' + (hw.i + 1) + ' از ' + hw.pool.length + '</span><b>⭐ ' + hw.score + '</b></div>';
    if (hw.phase === 'ok') {
      h += '<div class="h-word-body h-success"><div class="h-big-emoji">' + it.e + '</div><div class="h-ok-title">🎉 آفرین! درست نوشتی</div><div class="h-success-word en" dir="ltr">' + EA.ui.esc(it.w) + '</div><div class="h-meaning">' + EA.ui.esc(it.fa) + '</div>' + EA.ui.letterBoxes(it.w, it.w.length) + '<p class="h-tip">💡 ' + EA.ui.esc(tipFor(it.w)) + '</p><button type="button" class="btn btn-primary btn-large" data-act="home-word-next">' + (hw.i + 1 >= hw.pool.length ? 'دیدن نتیجه 🏁' : 'کلمه بعدی ←') + '</button></div>';
    } else if (hw.phase === 'hint') {
      h += '<div class="h-word-body h-wrong"><div class="h-wrong-title">' + (hw.revealed ? '💡 نگاه کن و دوباره بنویس' : '🤔 نزدیک بود! بیا درستش کنیم') + '</div>';
      h += '<div class="h-attempt-label">نوشته تو:</div>' + hw.diff;
      h += '<div class="h-guide">' + EA.ui.letterBoxes(it.w, hw.hintCount) + '<p class="h-guide-text">' + EA.ui.esc(EA.ui.kidHint(it.w, hw.hintCount)) + '</p></div>';
      h += '<div class="h-hint"><b>💡 نکته:</b> ' + EA.ui.esc(hw.hint || tipFor(it.w));
      if (hw.revealed) h += '<br><b>پاسخ درست:</b> <span class="en h-answer" dir="ltr">' + EA.ui.esc(it.w) + '</span>';
      h += '</div>';
      h += '<p class="h-note">' + (hw.revealed ? 'حرف‌های سبز درست بوده‌اند. حالا کلمه را با دقت نگاه کن، گوش بده و خودت دوباره بنویس.' : 'نگران نباش! یک حرف بیشتر نشانت می‌دهم. بعد دوباره امتحان کن.') + '</p>';
      h += '<div class="h-actions">';
      h += '<button type="button" class="btn btn-primary btn-large" data-act="home-word-retry">🔄 دوباره بنویس</button>';
      if (hw.hintCount < it.w.length) h += '<button type="button" class="btn btn-soft" data-act="home-word-hint">💡 یک حرف بیشتر</button>';
      h += '<button type="button" class="btn btn-ghost" data-act="home-word-spell">🔤 حرف‌به‌حرف</button><button type="button" class="btn btn-ghost" data-act="say" data-text="' + EA.ui.attr(it.w) + '">🔊 بشنو</button></div>';
      h += '</div>';
    } else {
      h += '<div class="h-word-body">';
      h += '<div class="h-word-top"><div class="h-big-emoji">' + it.e + '</div><div class="h-word-copy"><div class="h-meaning">' + EA.ui.esc(it.fa || 'این تصویر را به انگلیسی بنویس') + '</div><div class="h-word-len">' + EA.ui.faNum(it.w.length) + ' حرف دارد</div></div><button type="button" class="h-speak" data-act="say" data-text="' + EA.ui.attr(it.w) + '" aria-label="پخش صدا">🔊</button></div>';
      h += '<div class="h-guide"><div class="h-guide-letters" dir="ltr">' + EA.ui.letterBoxes(it.w, hw.hintCount) + '</div><p class="h-guide-text">' + EA.ui.esc(EA.ui.kidHint(it.w, hw.hintCount)) + '</p></div>';
      h += '<div class="h-input-row"><input class="h-input en" dir="ltr" lang="en" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="کلمه را اینجا بنویس…" value="' + EA.ui.attr(hw.draft) + '" data-home-word-input aria-label="نوشتن کلمه انگلیسی"><button type="button" class="btn btn-primary btn-large" data-act="home-word-submit">بررسی</button></div>';
      h += '<div class="h-actions h-actions-quiet"><button type="button" class="btn btn-soft" data-act="home-word-hint"' + (hw.hintCount >= it.w.length ? ' disabled' : '') + '>💡 ' + (hw.hintCount >= it.w.length ? 'همه حروف نمایان شد' : 'یک حرف بیشتر نشانم بده') + '</button><button type="button" class="btn btn-ghost" data-act="home-word-spell">🔤 حرف‌به‌حرف</button><button type="button" class="btn btn-ghost" data-act="home-word-skip">رد کردن ←</button></div>';
      h += '</div>';
    }
    h += '</article>';
    return h;
  }

  /* ---------- داستان امروز: فقط روان‌خوانی، بدون سؤال ---------- */
  function renderStorySpot() {
    var rec = EA.store.recommendedStory();
    var s = rec.story;
    var st = EA.store.getState();
    var done = !!st.reading.storyDone[s.id];
    var lvName = s.level === 1 ? 'آسان' : s.level === 2 ? 'متوسط' : 'پیشرفته';
    var totalDone = EA.store.countKeys(st.reading.storyDone);
    var h = '<article class="h-card h-story" id="storySpot">';
    h += '<div class="h-card-head"><div><span class="h-kicker blue">📖 بعد بخوان</span><h3>داستان امروز</h3></div><span class="h-soft-badge">بدون سؤال</span></div>';
    h += '<div class="h-story-box"><div class="h-story-emoji">' + s.emoji + '</div><div class="h-story-copy"><b>' + EA.ui.esc(s.titleFa) + '</b><small class="en" dir="ltr">' + EA.ui.esc(s.title) + '</small><span>' + lvName + ' · ' + s.minutes + ' دقیقه · ' + s.sentences.length + ' جمله</span></div></div>';
    h += '<div class="h-read-steps"><span>🎧 گوش کن</span><span>🗣️ بلند بخوان</span><span>👀 خودت بخوان</span></div>';
    h += '<p class="h-note">' + (done ? 'این داستان را خوانده‌ای؛ یک بار دیگر بخوان تا روان‌تر شوی.' : 'نگران سؤال نباش! فقط گوش کن و با صدای بلند بخوان. هر جمله را دوست داشتی تکرار کن.') + '</p>';
    if (s.lesson) h += '<div class="h-lesson"><b>🌟 پیام داستان:</b> ' + EA.ui.esc(s.lesson) + '</div>';
    h += '<div class="h-actions"><button type="button" class="btn btn-teal btn-large" data-act="nav" data-route="/stories/' + s.id + '">▶️ ' + (done ? 'خواندن دوباره' : 'شروع خواندن') + '</button><button type="button" class="btn btn-soft" data-act="nav" data-route="/writing/sentences?mode=listen&story=' + s.id + '">✍️ نوشتن جمله‌های داستان</button></div>';
    h += '<div class="h-story-foot"><span>' + EA.ui.faNum(totalDone) + ' از ' + EA.ui.faNum(EA.DATA.stories.length) + ' داستان خوانده‌شده</span><button type="button" class="h-text-link" data-act="nav" data-route="/stories">همه ' + EA.ui.faNum(EA.DATA.stories.length) + ' داستان ←</button></div>';
    h += '</article>';
    return h;
  }

  function renderPlanStrip() {
    var st = EA.store.getState();
    var plan = EA.store.getPlan();
    var short = { writing: 'نوشتن کلمه', spelling: 'املا', reading: 'خواندن', story: 'داستان' };
    var h = '<section class="h-today">';
    h += '<div class="h-row-head"><h3>کارهای امروز</h3><span>' + plan.filter(function (p) { return st.today.done[p.task]; }).length + ' از ' + plan.length + ' انجام شد</span></div>';
    h += '<div class="h-today-row">';
    plan.forEach(function (p) {
      var done = !!st.today.done[p.task];
      h += '<button type="button" class="h-today-item' + (done ? ' done' : '') + '" data-act="nav" data-route="' + EA.ui.attr(p.route) + '"><span class="h-today-icon">' + p.icon + '</span><span class="h-today-text"><b>' + short[p.task] + '</b><small>' + (done ? 'انجام شد ✓' : 'هنوز انجام نشده') + '</small></span><span class="h-today-arrow">' + (done ? '✓' : '←') + '</span></button>';
    });
    h += '</div></section>';
    return h;
  }

  function renderLinks() {
    var st = EA.store.getState();
    var wordsDone = Object.keys(st.writing.words).filter(function (k) { return st.writing.words[k] && st.writing.words[k].done; }).length;
    var storiesDone = EA.store.countKeys(st.reading.storyDone);
    var readDone = EA.DATA.readingStages.reduce(function (sum, s) { return sum + EA.store.stageStats(s.id).done; }, 0);
    var readTotal = EA.DATA.readingStages.reduce(function (sum, s) { return sum + EA.store.stageStats(s.id).total; }, 0);
    var spelling = EA.store.spellingList();
    var mastered = EA.store.masteredWords().length;
    var due = EA.store.dueWords().length;
    var badges = EA.store.countKeys(st.achievements);
    var gamesKinds = EA.store.countKeys(st.games.counts);
    var links = [
      { icon: '✍️', color: '#F08A3C', soft: '#FFF3E8', title: 'نوشتن', meta: wordsDone + ' کلمه نوشته‌شده', route: '/writing' },
      { icon: '📚', color: '#B5653C', soft: '#FBEFE8', title: 'داستان‌ها', meta: storiesDone + ' از ' + EA.DATA.stories.length + ' داستان', route: '/stories' },
      { icon: '📖', color: '#3E8EDE', soft: '#EDF5FD', title: 'خواندن', meta: readDone + ' از ' + readTotal + ' تمرین', route: '/reading' },
      { icon: '🔤', color: '#7C6BE8', soft: '#F1EFFE', title: 'املا', meta: due + ' کلمه برای مرور' + (spelling.length ? ' · ' + mastered + ' مسلط' : ''), route: '/spelling' },
      { icon: '🎮', color: '#2A9D8F', soft: '#EAF7F4', title: 'بازی‌ها', meta: gamesKinds + ' بازی امتحان‌شده', route: '/games' },
      { icon: '📊', color: '#D46A8A', soft: '#FDEEF2', title: 'پیشرفت', meta: badges + ' نشان گرفته‌شده', route: '/progress' }
    ];
    var h = '<section class="h-links"><div class="h-row-head"><h3>همه بخش‌ها</h3><span>هر وقت خواستی، بیشتر تمرین کن</span></div><div class="h-links-grid">';
    links.forEach(function (l) {
      h += '<button type="button" class="h-link" data-act="nav" data-route="' + l.route + '" style="--lc:' + l.color + ';--ls:' + l.soft + '"><span class="h-link-icon">' + l.icon + '</span><span class="h-link-text"><b>' + l.title + '</b><small>' + l.meta + '</small></span><span class="h-link-arrow">←</span></button>';
    });
    h += '</div></section>';
    return h;
  }

  function render() {
    var st = EA.store.getState();
    var badges = EA.store.countKeys(st.achievements);
    var hello = st.profile.name ? 'سلام ' + EA.ui.esc(st.profile.name) + '!' : 'سلام!';
    var h = '';
    h += '<section class="h-hero">';
    h += '<div class="h-hero-main"><span class="h-hi">🦉 من هشی هستم؛ همراه تو در یادگیری</span><h2>' + hello + ' امروز چی می‌نویسیم؟</h2><p>اول <b>کلمه‌های کوتاه</b> را می‌نویسیم، بعد یک <b>داستان قشنگ</b> می‌خوانیم. همه چیز در همین صفحه است و هیچ مرحله‌ای قفل نیست.</p><div class="h-hero-actions"><button type="button" class="btn btn-primary btn-large" data-act="home-word-focus">✍️ شروع نوشتن</button><button type="button" class="btn btn-soft btn-large" data-act="nav" data-route="/stories">📖 خواندن داستان</button></div></div>';
    h += '<div class="h-hero-side"><div class="h-stat"><span>⭐</span><b>' + st.stars + '</b><small>ستاره</small></div><div class="h-stat"><span>🔥</span><b>' + (st.streak.count || 0) + '</b><small>روز پیاپی</small></div><div class="h-stat"><span>🏅</span><b>' + badges + '</b><small>نشان</small></div></div>';
    h += '</section>';
    h += '<div class="h-grid">' + renderWordMix() + renderStorySpot() + '</div>';
    h += renderPlanStrip();
    h += renderLinks();
    h += '<p class="h-footer-tip">💡 <b>نکته هشی:</b> هر روز فقط ۱۵ دقیقه بنویس و بخوان. اشتباه کردن قسمتی از یادگیری است؛ مهم این است که دوباره تلاش کنی.</p>';
    return h;
  }

  function mount() {
    var input = document.querySelector('[data-home-word-input]');
    if (!input) return;
    var hw = ensureHomeWord();
    input.addEventListener('input', function () { hw.draft = input.value; });
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); EA.actions['home-word-submit']({}); } });
  }

  EA.views.home = { render: render, mount: mount };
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


/* ==== assets/js/views/stories.js ==== */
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


/* ==== assets/js/views/writing.js ==== */
/* بخش آموزش نوشتن: حروف، کلمه، دیکته، جمله و نوشتن خلاق */
(function () {
  'use strict';
  window.EA = window.EA || {};
  EA.views = EA.views || {};
  EA.actions = EA.actions || {};
  EA.state = EA.state || {};
  EA.state.writing = EA.state.writing || {};

  var WORD_MODES = {
    picture: { title: 'از روی تصویر بنویس', icon: '🖼️', desc: 'تصویر را ببین و نام انگلیسی آن را بنویس.' },
    listen: { title: 'بشنو و بنویس', icon: '🎧', desc: 'کلمه را بشنو و آن را تایپ کن.' },
    cover: { title: 'ببین، بپوشان، بنویس', icon: '🙈', desc: 'چند ثانیه کلمه را ببین، بعد از حفظ بنویس.' },
    missing: { title: 'حروف ناقص', icon: '🧩', desc: 'حرف‌های جاافتاده را پیدا کن و کلمه کامل را بنویس.' },
    scramble: { title: 'حروف به‌هم‌ریخته', icon: '🔀', desc: 'حرف‌ها را مرتب کن تا کلمه درست ساخته شود.' },
    build: { title: 'کلمه را بساز', icon: '🔤', desc: 'از حرف‌های داده‌شده کلمه را کنار هم بگذار.' }
  };
  var SENT_MODES = {
    reorder: { title: 'مرتب کردن کلمات', icon: '🧱', desc: 'کلمه‌ها را به ترتیب درست بچین تا جمله ساخته شود.' },
    fill: { title: 'تکمیل جمله ناقص', icon: '✏️', desc: 'کلمه جاافتاده را با دکمه‌های حروف بچین.' },
    choose: { title: 'انتخاب کلمه مناسب', icon: '🎯', desc: 'از بین گزینه‌ها کلمه درست را انتخاب کن.' },
    picture: { title: 'جمله‌سازی از روی تصویر', icon: '🖼️', desc: 'تصویر را ببین و با کلمه‌های کمک یک جمله بساز.' },
    copy: { title: 'ببین و به‌خاطر بسپار', icon: '🧠', desc: 'جمله را بخوان، پنهانش کن و کلمه‌هایش را از حفظ بچین.' },
    listen: { title: 'بشنو و جمله را بساز', icon: '🎧', desc: 'جمله را بشنو و کلمه‌هایش را به ترتیب بچین.' }
  };
  var SRC_LABEL = {
    default: 'تمرین کلمه‌ها', mistakes: 'کلمه‌های اشتباه قبلی', vocab: 'از بانک واژگان', daily: 'تمرین روزانه املا', due: 'مرور کلمه‌های امروز',
    wrong: 'کلمه‌های اشتباه', forgotten: 'کلمه‌های فراموش‌شده', exam: 'آزمون دوره‌ای املا',     game: 'بازی بشنو و بنویس', words: 'تمرین انتخاب‌شده', sentences: 'دیکته جمله‌ها', story: 'دیکته از داستان', step: 'مرحله‌های کلمه'
  };

  function wordInfo(w) {
    var x = EA.DATA.wordIndex[String(w).toLowerCase()];
    return x || { w: String(w).toLowerCase(), fa: '', e: '📝', ex: '', level: 2 };
  }
  function wordTip(w) {
    w = String(w || '').toLowerCase();
    var out = [];
    var rep = w.match(/(.)\1/);
    if (rep) out.push('در این کلمه حرف «' + rep[1] + '» دو بار آمده است.');
    if (w.endsWith('e') && w.length > 3) out.push('حرف e در پایان بعضی کلمه‌ها بی‌صداست، اما حتماً نوشته می‌شود.');
    if (w.indexOf('ck') >= 0) out.push('صدای «ک» در پایان با ck نوشته می‌شود.');
    if (w.indexOf('sh') >= 0) out.push('sh با هم صدای «ش» می‌دهند.');
    if (w.indexOf('ch') >= 0) out.push('ch با هم صدای «چ» می‌دهند.');
    if (w.indexOf('th') >= 0) out.push('th با هم یک صدا می‌دهند؛ زبان بین دندان‌هاست.');
    if (w.indexOf('ee') >= 0 || w.indexOf('ea') >= 0) out.push('ee و ea صدای بلند «ای» می‌دهند.');
    if (w.indexOf('oo') >= 0) out.push('oo در این کلمه با دو حرف o نوشته می‌شود.');
    if (w.indexOf('ai') >= 0 || w.indexOf('ay') >= 0) out.push('ai و ay صدای «ای» می‌دهند؛ جای آن‌ها در کلمه مهم است.');
    if (w.indexOf('qu') >= 0) out.push('حرف q تقریباً همیشه با u می‌آید: qu.');
    if (w.indexOf('ph') >= 0) out.push('ph صدای «ف» می‌دهد.');
    if (w.indexOf('kn') === 0) out.push('در kn حرف k خوانده نمی‌شود، اما نوشته می‌شود.');
    if (w.indexOf('wr') === 0) out.push('در wr حرف w خوانده نمی‌شود، اما نوشته می‌شود.');
    if (w.indexOf('tion') >= 0) out.push('tion در پایان کلمه صدای «شِن» می‌دهد.');
    if (!out.length) out.push('کلمه را بخش‌بخش کن و هر بخش را آهسته بنویس.');
    return out.slice(0, 2).join(' ');
  }
  function clean(s) { return EA.ui.stripPunct(s); }
  function expand(s) {
    return String(s || '').toLowerCase().replace(/[’‘]/g, "'")
      .replace(/\bi'm\b/g, 'i am').replace(/\bit's\b/g, 'it is').replace(/\bthat's\b/g, 'that is')
      .replace(/\bdon't\b/g, 'do not').replace(/\bcan't\b/g, 'cannot').replace(/\bcan not\b/g, 'cannot')
      .replace(/\blet's\b/g, 'let us').replace(/\bi'll\b/g, 'i will').replace(/\bi've\b/g, 'i have')
      .replace(/\byou're\b/g, 'you are').replace(/\bwe're\b/g, 'we are').replace(/\bthey're\b/g, 'they are')
      .replace(/\bdoesn't\b/g, 'does not').replace(/\bdidn't\b/g, 'did not').replace(/\bisn't\b/g, 'is not');
  }
  function normSent(s) {
    return expand(String(s || '').replace(/[’‘]/g, "'").replace(/[“”]/g, '"'))
      .replace(/[.,!?;:"“”]+/g, ' ').replace(/\s+/g, ' ').trim();
  }
  function tokensOf(s) { return String(s).trim().split(/\s+/).filter(Boolean); }
  function pushCleanup(fn) { EA.cleanupFns = EA.cleanupFns || []; EA.cleanupFns.push(fn); }
  function backBtn(route, label) { return '<div class="crumb-row"><button type="button" class="btn btn-ghost btn-small" data-act="nav" data-route="' + route + '">← ' + label + '</button></div>'; }
  function pct(n, d) { return d ? Math.min(100, Math.round(n / d * 100)) : 0; }
  function uniquePush(arr, v) { if (arr.indexOf(v) < 0) arr.push(v); }
  var ABC = 'abcdefghijklmnopqrstuvwxyz';

  /* ابزار نوشتن با لمس: به‌جای تایپ با صفحه‌کلید گوشی، حرف‌ها و کلمه‌ها را با انگشت می‌چیند. */
  function sentenceTiles(text) {
    return EA.ui.shuffle(tokensOf(text).map(function (t) { return t.replace(/[.,!?;:"“”]+/g, ''); }).filter(Boolean));
  }
  function hiddenIdxs(w) {
    var out = [];
    for (var k = 0; k < w.length; k++) {
      if ((w.length <= 3 && k === 1) || (w.length > 3 && k % 2 === 1) || (w.length > 6 && k === 3)) out.push(k);
    }
    return out;
  }
  /* برای کلمه‌های تمرین: حرف‌های اول (یا حرف‌های معلومِ «حروف ناقص») قفل می‌شوند و بقیه در بانک حروف می‌آیند. */
  function setupWordTiles(s, it) {
    var w = it.w, i;
    s.bank = []; s.bankUsed = []; s.slots = new Array(w.length).fill(null); s.locked = new Array(w.length).fill(false);
    if (s.mode === 'missing') {
      var hid = hiddenIdxs(w);
      for (i = 0; i < w.length; i++) {
        if (hid.indexOf(i) < 0) { s.slots[i] = w[i]; s.locked[i] = true; }
      }
      hid.forEach(function (k) { s.bank.push(w[k]); });
      if (w.length >= 5) { var d1 = ABC[Math.floor(Math.random() * 26)]; if (s.bank.indexOf(d1) < 0) s.bank.push(d1); }
      s.bank = EA.ui.shuffle(s.bank);
    } else if (s.mode === 'scramble' || s.mode === 'build') {
      s.bank = w.split('');
      if (s.mode === 'build') {
        var added = 0, tries = 0;
        while (added < 2 && tries++ < 60) { var ch = ABC[Math.floor(Math.random() * 26)]; if (w.indexOf(ch) < 0 && s.bank.indexOf(ch) < 0) { s.bank.push(ch); added++; } }
      }
      s.bank = EA.ui.shuffle(s.bank);
    } else {
      var lockN = Math.min(Math.max(1, w.length - 1), Math.max(1, s.hintCount || 1));
      for (i = 0; i < lockN; i++) { s.slots[i] = w[i]; s.locked[i] = true; }
      for (i = lockN; i < w.length; i++) s.bank.push(w[i]);
      s.bank = EA.ui.shuffle(s.bank);
    }
    s.bankUsed = new Array(s.bank.length).fill(false);
  }
  /* ثبت حرف در اولین خانه خالی؛ اگر همه خانه‌ها پر شد، کلمه بررسی می‌شود. */
  function placeLetter(s, bankName, slotsName, usedName, lockedName, tileIdx) {
    if (s[usedName][tileIdx]) return null;
    var slot = s[slotsName].indexOf(null);
    if (slot < 0) return null;
    s[slotsName][slot] = s[bankName][tileIdx]; s[usedName][tileIdx] = true;
    return slot;
  }
  function unplaceLetter(s, bankName, slotsName, usedName, lockedName, slotIdx) {
    if (slotIdx == null || s[lockedName][slotIdx] || s[slotsName][slotIdx] == null) return false;
    var ch = s[slotsName][slotIdx];
    var bi = s[bankName].indexOf(ch);
    while (bi >= 0 && !s[usedName][bi]) bi = s[bankName].indexOf(ch, bi + 1);
    if (bi >= 0) s[usedName][bi] = false;
    s[slotsName][slotIdx] = null;
    return true;
  }
  function tapSlotsHtml(s, bankName, slotsName, usedName, lockedName, placeAct, unplaceAct) {
    var w = s[slotsName], out = '<div class="tile-slots" dir="ltr">';
    for (var i = 0; i < w.length; i++) {
      if (s[lockedName][i]) out += '<span class="tile-slot locked" aria-label="حرف راهنما">' + EA.ui.esc(w[i]) + '</span>';
      else if (w[i] != null) out += '<button type="button" class="tile-slot filled" data-act="' + unplaceAct + '" data-slot="' + i + '" aria-label="برداشتن حرف ' + EA.ui.esc(w[i]) + '">' + EA.ui.esc(w[i]) + '</button>';
      else out += '<span class="tile-slot"></span>';
    }
    out += '</div><div class="tile-bank" dir="ltr">';
    s[bankName].forEach(function (ch, ti) {
      out += '<button type="button" class="letter-tile-btn' + (s[usedName][ti] ? ' used' : '') + '" data-act="' + placeAct + '" data-tile="' + ti + '"' + (s[usedName][ti] ? ' disabled' : '') + '>' + EA.ui.esc(ch) + '</button>';
    });
    out += '</div>';
    return out;
  }

  /* ============================================================
     WRITING HOME
  ============================================================ */
  function writingStats() {
    var st = EA.store.getState();
    var letters = EA.store.countKeys(st.writing.letters);
    var wordsDone = Object.keys(st.writing.words).filter(function (k) { return st.writing.words[k] && st.writing.words[k].done; }).length;
    var dict = st.writing.dictation;
    var sentences = EA.store.countKeys(st.writing.sentences);
    var creative = EA.store.countKeys(st.writing.creative);
    return [
      { id: 'letters', icon: 'abc', emoji: '✍️', title: 'نوشتن حروف', sub: 'شکل بزرگ و کوچک ۲۶ حرف', desc: 'الگوی نوشتن را ببین، با انگشت یا ماوس دنبال کن و حرف درست را تشخیص بده.', route: '/writing/letters', done: letters, target: 26, unit: 'حرف', color: '#F08A3C', soft: '#FFF0E4' },
      { id: 'words', icon: '🔤', emoji: '🖼️', title: 'نوشتن کلمه‌ها', sub: 'مرحله‌به‌مرحله: ۳ تا ۶ حرفی', desc: 'با کلمه‌های ۳ حرفی شروع کن. حرف‌ها را با انگشت بچین؛ راهنما گام‌به‌گام کمک می‌کند.', route: '/writing/words', done: wordsDone, target: 10, unit: 'کلمه', color: '#3E8EDE', soft: '#E8F2FD' },
      { id: 'dictation', icon: '🎧', emoji: '🎧', title: 'دیکته شنیداری', sub: 'بشنو و بنویس؛ با راهنمایی و تلاش دوباره', desc: 'برنامه کلمه یا جمله را می‌خواند و تو با دکمه‌های حروف می‌نویسی. اگر اشتباه شد، اول راهنمایی می‌گیری، نه جواب.', route: '/writing/dictation?src=daily', done: dict.firstTry, target: 5, unit: 'دیکته از تلاش اول', color: '#2A9D8F', soft: '#E4F5F1' },
      { id: 'sentences', icon: '📝', emoji: '📝', title: 'کارگاه جمله‌سازی', sub: 'شش نوع تمرین برای ساختن جمله درست', desc: 'کلمه‌ها را مرتب کن، جمله را کامل کن، کلمه مناسب را انتخاب کن، از تصویر جمله بساز، از حفظ بچین و بشنو و بساز.', route: '/writing/sentences', done: sentences, target: 6, unit: 'تمرین جمله', color: '#7C6BE8', soft: '#EFECFE' },
      { id: 'creative', icon: '🌟', emoji: '🌟', title: 'نوشتن خلاق', sub: 'از یک جمله تا یک داستان کوتاه', desc: 'با الگوهای ساده شروع کن. هرچه بیشتر بنویسی، کمک‌ها کمتر می‌شوند تا خودت چند جمله بنویسی.', route: '/writing/creative', done: creative, target: 1, unit: 'متن خلاق', color: '#E86A8A', soft: '#FDECF1' }
    ];
  }

  function renderHome() {
    var stats = writingStats();
    var order = ['letters', 'words', 'dictation', 'sentences', 'creative'];
    stats.sort(function (a, b) { return order.indexOf(a.id) - order.indexOf(b.id); });
    var rec = EA.store.recommendedWriting();
    var wrong = EA.store.wrongWords().length;
    var h = '';
    h += '<div class="page-hero card" style="--hero-color:#F08A3C;--hero-soft:#FFF0E4"><div><span class="section-kicker">✏️ آموزش نوشتن</span><h2>با انگشت بنویس، بازی کن، یاد بگیر!</h2><p>پنج مرحله ساده و به ترتیب. همه چیز با لمس انجام می‌شود؛ لازم نیست چیزی تایپ کنی.</p><div class="hero-actions"><button type="button" class="btn btn-primary btn-large" data-act="nav" data-route="' + EA.ui.attr(rec.route) + '">▶ ادامه یادگیری: ' + rec.icon + ' ' + EA.ui.esc(rec.title) + '</button><button type="button" class="btn btn-ghost" data-act="nav" data-route="/spelling">📕 کلمه‌های اشتباه (' + wrong + ')</button></div></div><div class="hero-guide small" aria-hidden="true"><div class="owl-bubble">اول نگاه کن، بعد با راهنما بنویس، آخر خودت تنها بنویس!</div><div class="owl-big">🤖</div></div></div>';

    h += '<div class="section-heading"><div><span class="section-kicker">🪜 پنج مرحله نوشتن</span><h3>هر مرحله را می‌توانی انتخاب کنی</h3></div><span class="hint-text">همه مراحل باز هستند</span></div>';
    h += '<div class="writing-stages">';
    stats.forEach(function (s, i) {
      var p = pct(s.done, s.target);
      var isRec = rec.route.indexOf('/writing/' + s.id) === 0;
      h += '<article class="writing-stage card' + (isRec ? ' recommended' : '') + '" style="--wc:' + s.color + ';--wsoft:' + s.soft + ';animation-delay:' + (i * 55) + 'ms">';
      h += '<div class="ws-head"><span class="ws-no">' + (p >= 100 ? '✓' : EA.ui.faNum(i + 1)) + '</span><span class="ws-emoji">' + s.emoji + '</span><div class="ws-title"><h4>' + EA.ui.faNum(i + 1) + '. ' + s.title + '</h4><small>' + s.sub + '</small></div>' + (isRec ? '<span class="rec-badge">پیشنهاد ما</span>' : '') + '</div>';
      h += '<p class="ws-desc">' + s.desc + '</p>';
      h += '<div class="mini-progress"><div class="mini-progress-label"><span>' + s.done + ' از ' + s.target + ' ' + s.unit + '</span><b>' + p + '٪</b></div><div class="bar"><i style="width:' + p + '%;background:' + s.color + '"></i></div></div>';
      h += '<div class="ws-actions"><button type="button" class="btn ' + (isRec ? 'btn-primary' : 'btn-soft') + '" data-act="nav" data-route="' + s.route + '">' + (s.done > 0 ? 'ادامه این مرحله' : 'شروع این مرحله') + ' ←</button></div></article>';
    });
    h += '</div>';
    h += '<div class="guide-strip card"><div class="guide-avatar">🤖</div><div><b>نکته نویسی:</b> وقتی کلمه‌ای را اشتباه نوشتی، ناراحت نشو! همان کلمه به دفترچه کلمات اشتباه می‌رود و بعداً دوباره سر راهت می‌آید تا ملکه ذهنت شود.</div></div>';
    return h;
  }

  /* ============================================================
     STAGE 1 — LETTERS + TRACING
  ============================================================ */
  function renderLetters() {
    var done = EA.store.countKeys(EA.store.getState().writing.letters);
    var h = backBtn('/writing', 'نوشتن');
    h += '<div class="section-heading"><div><span class="section-kicker">✍️ مرحله ۱</span><h3>نوشتن حروف بزرگ و کوچک</h3></div><span class="level-count">' + done + ' از ۲۶ حرف</span></div>';
    h += '<p class="lead-fa">روی هر حرف بزن: اول الگوی نوشتن را می‌بینی، بعد شکل بزرگ و کوچک را با انگشت یا ماوس دنبال می‌کنی و در آخر حرف درست را پیدا می‌کنی.</p>';
    h += '<div class="letter-grid">';
    EA.DATA.letterGuides.forEach(function (l) {
      var d = !!EA.store.getState().writing.letters[l.id];
      h += '<button type="button" class="letter-tile' + (d ? ' done' : '') + '" data-act="nav" data-route="/writing/letters/' + l.id + '" aria-label="حرف ' + l.upper + ' ' + l.lower + '"><span class="lt-case en" dir="ltr">' + l.upper + ' ' + l.lower + '</span><span class="lt-state">' + (d ? '✓' : '✍️') + '</span></button>';
    });
    h += '</div>';
    return h;
  }

  function findGuide(id) { return EA.DATA.letterGuides.find(function (x) { return x.id === id; }); }
  function findWordForLetter(id) { var f = EA.DATA.letters.find(function (x) { return x.id === id; }); return f || { word: '', emoji: '🔤', fa: '' }; }

  function initTraceState(letterId) {
    var w = EA.state.writing;
    if (!w.trace || w.trace.letterId !== letterId) w.trace = { letterId: letterId, upper: false, lower: false, showGuide: true };
    if (!w.find || w.find.letterId !== letterId) w.find = { letterId: letterId, correct: false, wrong: [] };
    return w.trace;
  }

  function renderLetter(id) {
    var l = findGuide(id);
    if (!l) return '<div class="empty-state">حرف پیدا نشد. <button type="button" class="btn btn-primary" data-act="nav" data-route="/writing/letters">بازگشت</button></div>';
    var tr = initTraceState(id);
    var fnd = EA.state.writing.find;
    var ex = findWordForLetter(id);
    var idx = EA.DATA.letterGuides.indexOf(l);
    var next = EA.DATA.letterGuides[(idx + 1) % EA.DATA.letterGuides.length];
    var prev = EA.DATA.letterGuides[(idx - 1 + EA.DATA.letterGuides.length) % EA.DATA.letterGuides.length];
    var twins = EA.ui.shuffle((EA.DATA.letterTwins[id] || [id, 'a', 'e', 'o']).slice());
    var done = !!EA.store.getState().writing.letters[id];
    var h = backBtn('/writing/letters', 'همه حروف');
    h += '<div class="trace-card card">';
    h += '<div class="trace-head"><div class="trace-letter-title"><span class="en" dir="ltr">' + l.upper + ' ' + l.lower + '</span></div><div><span class="section-kicker">حرف ' + id + ' · ' + ex.word + ' ' + ex.emoji + '</span><h3>الگو را دنبال کن و بنویس</h3><p class="fa">با انگشت روی صفحه یا با ماوس، شکل حرف را روی خط‌ها دنبال کن. لازم نیست کامل بی‌نقص باشد؛ مهم این است که مسیر نوشتن را یاد بگیری.</p></div><button type="button" class="icon-btn speak big" data-act="say" data-text="' + EA.ui.attr(ex.word) + '" aria-label="پخش کلمه نمونه">🔊</button></div>';

    h += '<div class="trace-grid">';
    ['upper', 'lower'].forEach(function (kind) {
      var ch = kind === 'upper' ? l.upper : l.lower;
      var isDone = tr[kind];
      h += '<div class="trace-box' + (isDone ? ' traced' : '') + '" data-trace-box="' + kind + '">';
      h += '<div class="trace-box-head"><b>' + (kind === 'upper' ? 'حرف بزرگ' : 'حرف کوچک') + ' <span class="en" dir="ltr">' + ch + '</span></b><span class="trace-check">' + (isDone ? '✓ دنبال شد' : 'با انگشت بنویس') + '</span></div>';
      h += '<div class="trace-pad"><span class="trace-guide en' + (tr.showGuide ? '' : ' hidden') + '" aria-hidden="true">' + ch + '</span><canvas class="trace-canvas" data-trace-kind="' + kind + '" data-letter="' + ch + '"></canvas></div>';
      h += '<div class="trace-tools"><button type="button" class="btn btn-small btn-ghost" data-act="trace-clear" data-kind="' + kind + '">🧹 پاک کن</button><button type="button" class="btn btn-small btn-ghost" data-act="trace-guide">👁️ ' + (tr.showGuide ? 'پنهان کردن راهنما' : 'نمایش راهنما') + '</button></div>';
      h += '</div>';
    });
    h += '</div>';

    h += '<div class="trace-steps"><h4>مراحل نوشتن</h4><ol>' + l.steps.map(function (s) { return '<li>' + EA.ui.esc(s) + '</li>'; }).join('') + '</ol><div class="tip-box">💡 ' + l.tip + '</div></div>';

    /* letter recognition */
    h += '<div class="letter-find" data-letter-find><h4>🔎 کدام یکی حرف کوچک «' + l.lower + '» است؟</h4><p class="fa">حروف شبیه هم را با دقت نگاه کن. روی حرف درست بزن.</p><div class="find-options">';
    twins.forEach(function (ch) {
      var cls = 'find-opt en';
      if (fnd.correct && ch === id) cls += ' ok';
      if (fnd.wrong.indexOf(ch) >= 0) cls += ' bad';
      h += '<button type="button" class="' + cls + '" dir="ltr" data-act="letter-find" data-letter="' + id + '" data-choice="' + ch + '"' + (fnd.correct ? ' disabled' : '') + '>' + ch + '</button>';
    });
    h += '</div><div class="find-feedback" data-find-feedback>' + (fnd.correct ? '✅ آفرین! حرف درست را پیدا کردی.' : '') + '</div></div>';

    h += '</div>';
    h += '<div class="learn-footer"><button type="button" class="btn ' + (done ? 'btn-success-soft' : 'btn-success') + ' btn-large" data-act="trace-finish" data-letter="' + id + '" data-next="' + next.id + '">' + (done ? '✓ این حرف را یاد گرفته‌ام (برو بعدی)' : '✓ این حرف را یاد گرفتم') + '</button><button type="button" class="btn btn-ghost" data-act="nav" data-route="/writing/letters/' + prev.id + '">→ حرف قبلی</button><button type="button" class="btn btn-ghost" data-act="nav" data-route="/writing/letters/' + next.id + '">حرف بعدی ←</button></div>';
    return h;
  }

  function mountTrace(id) {
    var tr = initTraceState(id);
    ['upper', 'lower'].forEach(function (kind) {
      var cvs = document.querySelector('canvas[data-trace-kind="' + kind + '"]');
      if (!cvs) return;
      var box = cvs.closest('.trace-box');
      var pad = cvs.parentElement;
      var w = Math.max(120, pad.clientWidth), h = Math.max(120, pad.clientHeight);
      var dpr = window.devicePixelRatio || 1;
      cvs.width = Math.round(w * dpr); cvs.height = Math.round(h * dpr);
      var ctx = cvs.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.lineWidth = Math.max(8, w * 0.055); ctx.strokeStyle = '#F08A3C';
      var drawing = false, last = null, ink = 0;
      var needed = Math.max(70, Math.min(w, h) * 0.55);
      function pos(e) { var r = cvs.getBoundingClientRect(); return { x: (e.clientX - r.left) * (w / r.width), y: (e.clientY - r.top) * (h / r.height) }; }
      function down(e) {
        if (box.classList.contains('traced')) return;
        e.preventDefault(); drawing = true; last = pos(e);
        try { cvs.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
        ctx.beginPath(); ctx.moveTo(last.x, last.y); ctx.lineTo(last.x + 0.1, last.y + 0.1); ctx.stroke();
      }
      function move(e) {
        if (!drawing || !last) return;
        e.preventDefault(); var p = pos(e);
        var dx = p.x - last.x, dy = p.y - last.y, dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 0.5) return;
        ctx.beginPath(); ctx.moveTo(last.x, last.y); ctx.lineTo(p.x, p.y); ctx.stroke();
        ink += dist; last = p;
        if (ink >= needed) {
          drawing = false; tr[kind] = true; box.classList.add('traced');
          var chk = box.querySelector('.trace-check'); if (chk) chk.textContent = '✓ دنبال شد';
          EA.audio.beep(700, 0.12, 'triangle', 0.07);
          updateTraceFinishState();
        }
      }
      function up() { drawing = false; last = null; }
      cvs.addEventListener('pointerdown', down);
      cvs.addEventListener('pointermove', move);
      cvs.addEventListener('pointerup', up);
      cvs.addEventListener('pointercancel', up);
      cvs.addEventListener('pointerleave', up);
    });
  }
  function updateTraceFinishState() {
    var btn = document.querySelector('[data-act="trace-finish"]');
    if (!btn) return;
    var tr = EA.state.writing.trace, f = EA.state.writing.find;
    if (tr && f && tr.upper && tr.lower && f.correct) btn.classList.add('ready-pulse');
  }

  EA.actions['trace-clear'] = function (d) {
    var cvs = document.querySelector('canvas[data-trace-kind="' + d.kind + '"]');
    if (cvs) { var ctx = cvs.getContext('2d'); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, cvs.width, cvs.height); ctx.restore(); }
    var box = cvs && cvs.closest('.trace-box'); if (box) box.classList.remove('traced');
    var chk = box && box.querySelector('.trace-check'); if (chk) chk.textContent = 'با انگشت بنویس';
    if (EA.state.writing.trace) EA.state.writing.trace[d.kind] = false;
  };
  EA.actions['trace-guide'] = function (d, el) {
    var tr = EA.state.writing.trace; if (!tr) return;
    tr.showGuide = !tr.showGuide;
    document.querySelectorAll('.trace-guide').forEach(function (g) { g.classList.toggle('hidden', !tr.showGuide); });
    document.querySelectorAll('[data-act="trace-guide"]').forEach(function (b) { b.textContent = tr.showGuide ? '👁️ پنهان کردن راهنما' : '👁️ نمایش راهنما'; });
  };
  EA.actions['letter-find'] = function (d, el) {
    var f = EA.state.writing.find; if (!f || f.correct) return;
    if (d.choice === d.letter) {
      f.correct = true; EA.audio.ok();
      document.querySelectorAll('.find-opt').forEach(function (b) { b.disabled = true; if (b.dataset.choice === d.letter) b.classList.add('ok'); });
      var fb = document.querySelector('[data-find-feedback]'); if (fb) fb.textContent = '✅ آفرین! حرف درست را پیدا کردی.';
      updateTraceFinishState();
    } else {
      uniquePush(f.wrong, d.choice); EA.audio.no();
      if (el) { el.classList.add('bad'); el.disabled = true; }
      var fb2 = document.querySelector('[data-find-feedback]'); if (fb2) fb2.textContent = '🔎 این یکی شبیه است ولی هدف ما «' + d.letter + '» است. دوباره نگاه کن.';
    }
  };
  EA.actions['trace-finish'] = function (d) {
    var tr = EA.state.writing.trace || {}, f = EA.state.writing.find || {};
    if (!tr.upper || !tr.lower) { EA.ui.toast('اول هر دو شکل بزرگ و کوچک را با انگشت یا ماوس دنبال کن. ✍️', 'warn', 3200); return; }
    if (!f.correct) { EA.ui.toast('حالا حرف کوچک درست را از بین گزینه‌های شبیه هم پیدا کن. 🔎', 'warn', 3200); return; }
    var newly = EA.store.markLetter(d.letter);
    EA.ui.celebrate(newly, { always: newly.length > 0, small: true });
    EA.state.writing.trace = null; EA.state.writing.find = null;
    EA.go('/writing/letters/' + d.next);
  };

  /* ============================================================
     STAGE 2 — WORD PRACTICE
  ============================================================ */
  function renderWordHome() {
    var wrongCount = EA.store.wrongWords().length;
    var cur = EA.store.currentWordStep();
    var h = backBtn('/writing', 'نوشتن');
    h += '<div class="section-heading"><div><span class="section-kicker">🔤 مرحله ۲ · نوشتن کلمه</span><h3>از کلمه‌های ۳ حرفی شروع کن</h3></div><span class="level-count">همه مرحله‌ها باز</span></div>';
    h += '<p class="lead-fa">در هر مرحله کلمه را می‌بینی، معنی و صدایش را داری و حرف‌ها را با انگشت می‌چینی. اول حرف اول نشان داده می‌شود. اگر گیر کردی، «یک حرف بیشتر نشانم بده» را بزن. اشتباه اشکالی ندارد؛ دوباره می‌چینی.</p>';
    h += '<div class="word-steps">';
    var colors = [['#2A9D8F', '#E4F5F1'], ['#3E8EDE', '#E8F2FD'], ['#7C6BE8', '#EFECFE'], ['#E86A8A', '#FDECF1']];
    var stepEmojis = ['🌱', '🌿', '🌳', '🌟'];
    EA.store.wordSteps().forEach(function (step, i) {
      var done = EA.store.stepDone(step);
      var target = Math.min(step.target, step.words.length);
      var p = pct(Math.min(done, target), target);
      var complete = p >= 100;
      var isCur = cur && cur.len === step.len && !complete;
      var col = colors[i % colors.length];
      h += '<article class="word-step card' + (isCur ? ' current' : '') + (complete ? ' complete' : '') + '" style="--ws-color:' + col[0] + ';--ws-soft:' + col[1] + '">';
      h += '<div class="word-step-top"><span class="word-step-no">' + (complete ? '✓' : (i + 1)) + '</span><span class="word-step-emoji">' + (stepEmojis[i % stepEmojis.length]) + '</span><div><b>' + step.title + '</b><small>' + (isCur ? 'الان اینجا هستیم' : complete ? 'این مرحله را تمام کردی' : 'مرحله ' + (i + 1) + ' از ' + EA.store.wordSteps().length) + '</small></div></div>';
      h += '<div class="word-step-sample en" dir="ltr">' + step.words.slice(0, 3).join(' · ') + ' …</div>';
      h += '<div class="mini-progress"><div class="mini-progress-label"><span>' + done + ' کلمه نوشته‌شده</span><b>' + p + '٪</b></div><div class="bar"><i style="width:' + p + '%;background:' + col[0] + '"></i></div></div>';
      h += '<div class="word-step-actions"><button type="button" class="btn ' + (isCur ? 'btn-primary' : 'btn-soft') + '" data-act="nav" data-route="/writing/words/play?mode=picture&src=step&len=' + step.len + '">' + (complete ? '🔄 دوباره تمرین کن' : (isCur ? '✍️ شروع این مرحله' : 'شروع این مرحله')) + ' ←</button>';
      h += '<button type="button" class="btn btn-small btn-ghost" data-act="nav" data-route="/writing/words/play?mode=scramble&src=step&len=' + step.len + '">🧩 حروف به‌هم‌ریخته</button></div></article>';
    });
    h += '</div>';
    h += '<div class="guide-strip card"><div class="guide-avatar">🤖</div><div><b>راهنمای نوشتن:</b> اول کلمه را ببین و صدا را بشنو، بعد حرف‌ها را به ترتیب بچین. هر وقت گیر کردی، «یک حرف بیشتر نشانم بده» را بزن تا یک حرف دیگر برایت باز شود.</div></div>';
    h += '<details class="more-modes card" open><summary>🧰 حالت‌های بیشتر تمرین کلمه (اختیاری)</summary><div class="mode-grid compact">';
    Object.keys(WORD_MODES).forEach(function (m) {
      var info = WORD_MODES[m];
      h += '<button type="button" class="mode-card" data-act="nav" data-route="/writing/words/play?mode=' + m + '&src=default"><span class="mode-icon">' + info.icon + '</span><span><b>' + info.title + '</b><small>' + info.desc + '</small></span><span class="mode-arrow">←</span></button>';
    });
    h += '<button type="button" class="mode-card mistakes" data-act="nav" data-route="/writing/words/play?mode=picture&src=mistakes"><span class="mode-icon">📕</span><span><b>کلمه‌های اشتباه قبلی</b><small>' + (wrongCount ? wrongCount + ' کلمه در دفترچه اشتباه داری؛ همین‌ها را تمرین کن.' : 'اول یک دور تمرین کن؛ کلمه‌های سختت اینجا جمع می‌شوند.') + '</small></span><span class="mode-arrow">←</span></button>';
    h += '</div></details>';
    return h;
  }

  function makeWordItem(w) { var info = wordInfo(w); return { w: info.w, fa: info.fa, e: info.e }; }
  function ensureWordSession(mode, query) {
    query = query || {};
    var src = query.src || 'default';
    var sig = [mode, src, query.cat || '', query.word || '', query.words || '', query.level || ''].join('|');
    var ws = EA.state.writing.wordSession;
    if (ws && ws.sig === sig && (!ws.done || ws.justFinished)) { if (ws.justFinished) ws.justFinished = false; return ws; }
    var pool, stepLen = 0, stepTitle = '';
    if (src === 'step') {
      var steps = EA.store.wordSteps();
      var step = steps.find(function (x) { return x.len === (+query.len || 3); }) || steps[0];
      stepLen = step.len; stepTitle = step.title;
      var st = EA.store.getState();
      var notDone = step.words.filter(function (w) { var r = st.writing.words[w]; return !(r && r.done); });
      var doneW = step.words.filter(function (w) { var r = st.writing.words[w]; return !!(r && r.done); });
      pool = EA.store.pickFresh(notDone.concat(doneW), 12);
      if (!pool.length) pool = EA.store.pickFresh(step.words, 12);
    } else if (src === 'mistakes') pool = EA.store.practiceWords('mistakes', 12);
    else if (src === 'vocab' && query.word && EA.DATA.wordIndex[query.word]) {
      pool = [query.word].concat(EA.store.practiceWords('vocab', 11, [query.word]).filter(function (w) { return w !== query.word; }));
    } else if (src === 'vocab' && query.cat) {
      var cat = EA.DATA.vocab.find(function (c) { return c.id === query.cat; });
      pool = (cat ? cat.words.map(function (x) { return x.w; }) : []).concat(EA.store.practiceWords('vocab', 16)).filter(function (w, i, a) { return EA.DATA.wordIndex[w] && a.indexOf(w) === i; }).slice(0, 12);
    } else pool = EA.store.practiceWords('default', 12);
    var ws2 = { sig: sig, mode: mode, src: src, stepLen: stepLen, stepTitle: stepTitle, items: pool.map(makeWordItem), i: 0, phase: mode === 'cover' ? 'look' : 'input', attempts: 0, firstTry: true, hintUsed: false, showHint: false, reveal: false, lastAttempt: '', diff: '', hint: '', draft: '', hintCount: 1, bank: [], bankUsed: [], slots: [], locked: [], results: [], newly: null, done: false };
    prepareWordItem(ws2);
    EA.state.writing.wordSession = ws2;
    return ws2;
  }
  function prepareWordItem(s) {
    var it = s.items[s.i]; if (!it) return;
    s.phase = s.mode === 'cover' ? 'look' : 'input';
    s.attempts = 0; s.firstTry = true; s.hintUsed = false; s.showHint = false; s.reveal = false; s.lastAttempt = ''; s.diff = ''; s.hint = ''; s.draft = ''; s.hintCount = 1;
    setupWordTiles(s, it);
  }
  function wordModeTitle(s) {
    if (s.src === 'step') return s.stepTitle || 'کلمه‌های کوتاه';
    if (s.src === 'mistakes') return 'کلمه‌های اشتباه قبلی';
    if (s.src === 'vocab') return 'تمرین کلمه از بانک واژگان';
    return WORD_MODES[s.mode].title;
  }
  function renderWordPlay(query) {
    var s = ensureWordSession(query.mode || 'picture', query);
    var h = backBtn('/writing/words', s.src === 'step' ? 'مرحله‌های کلمه' : 'حالت‌های تمرین');
    if (s.done) return h + wordResult(s);
    var it = s.items[s.i]; if (!it) return h + '<div class="empty-state">کلمه‌ای برای تمرین نیست.</div>';
    var mode = s.mode;
    h += '<div class="session-top"><div><span class="section-kicker">' + EA.ui.esc(SRC_LABEL[s.src] || '') + (s.src === 'step' ? ' · ' + EA.ui.esc(WORD_MODES[s.mode].title) : '') + '</span><h3>' + EA.ui.esc(wordModeTitle(s)) + '</h3></div><span class="session-count">کلمه ' + (s.i + 1) + ' از ' + s.items.length + '</span></div>';
    h += '<div class="bar session-bar"><i style="width:' + Math.round(s.i / s.items.length * 100) + '%;background:#3E8EDE"></i></div>';
    h += '<div class="word-play card">';

    if (s.phase === 'look') {
      h += '<div class="look-stage"><div class="look-label">👀 خوب نگاه کن و گوش بده</div><div class="big-emoji">' + it.e + '</div><div class="look-word en" dir="ltr">' + EA.ui.esc(it.w) + '</div><div class="pattern-sound">' + EA.ui.esc(it.fa) + '</div><div class="look-actions"><button type="button" class="btn btn-accent" data-act="say" data-text="' + EA.ui.attr(it.w) + '">🔊 بشنو</button><button type="button" class="btn btn-primary" data-act="word-cover-now">🙈 پوشاندن و نوشتن</button></div><small class="fa cover-count" data-cover-count>به‌زودی کلمه پنهان می‌شود…</small></div>';
    } else if (s.phase === 'success') {
      h += '<div class="word-success"><div class="big-emoji">' + it.e + '</div><div class="success-burst">🎉 آفرین! درست نوشتی</div><div class="success-word en" dir="ltr">' + EA.ui.esc(it.w) + '</div><div class="pattern-sound">' + EA.ui.esc(it.fa) + '</div><div class="tip-box">💡 ' + EA.ui.esc(wordTip(it.w)) + '</div><button type="button" class="btn btn-primary btn-large" data-act="word-next">' + (s.i + 1 >= s.items.length ? 'دیدن نتیجه 🏁' : 'کلمه بعدی ←') + '</button></div>';
    } else if (s.phase === 'wrong') {
      var wrongReveal = revealFor(mode, s.attempts) || s.hintCount >= Math.max(1, it.w.length - 1);
      h += '<div class="wrong-panel"><div class="wrong-emoji">🤔</div><div class="wrong-title">نزدیک بود! بیا با هم درستش کنیم</div>';
      h += '<div class="attempt-label fa">نوشته تو:</div>' + s.diff;
      if (mode !== 'scramble' && mode !== 'build') h += '<div class="kid-guide simple wrong-guide">' + EA.ui.letterBoxes(it.w, s.hintCount) + '<p class="fa kid-guide-text">' + EA.ui.esc(EA.ui.kidHint(it.w, s.hintCount)) + '</p></div>';
      h += '<div class="hint-box"><b>💡 راهنما:</b> ' + EA.ui.esc(s.hint || wordTip(it.w));
      if (wrongReveal) h += '<br><b>پاسخ درست:</b> <span class="en answer-word" dir="ltr">' + EA.ui.esc(it.w) + '</span>';
      else if (mode === 'cover' && s.attempts < 2) h += '<br><b>دوباره نگاه کن:</b> <span class="en answer-word" dir="ltr">' + EA.ui.esc(it.w) + '</span>';
      h += '</div>';
      if (!wrongReveal) h += '<p class="fa small-note">نگران نباش! حرف‌های سبز درست‌اند. کلمه را با دقت نگاه کن و دوباره بچین. اگر سخت بود، «یک حرف بیشتر» را بزن.</p>';
      else h += '<p class="fa small-note">اشکالی ندارد! جواب را دیدی؛ حالا یک بار نگاهش کن، گوش کن و خودت از اول بچین.</p>';
      h += '<div class="wrong-actions"><button type="button" class="btn btn-primary btn-large" data-act="word-retry">🔄 دوباره بچین</button>' + (mode !== 'scramble' && mode !== 'build' && s.hintCount < Math.max(1, it.w.length - 1) ? '<button type="button" class="btn btn-ghost" data-act="word-hint">💡 یک حرف بیشتر</button>' : '') + '<button type="button" class="btn btn-ghost" data-act="word-spell">🔤 حرف‌به‌حرف</button><button type="button" class="btn btn-ghost" data-act="say" data-text="' + EA.ui.attr(it.w) + '">🔊 بشنو</button></div></div>';
    } else {
      /* input stage: نوشتن با لمس، بدون تایپ کردن */
      h += '<div class="word-stage">';
      if (mode !== 'cover') h += '<div class="stage-emoji">' + (mode === 'listen' ? '🎧' : it.e) + '</div>';
      else h += '<div class="stage-emoji small">' + it.e + '</div>';
      if (mode === 'listen') h += '<button type="button" class="big-speak-btn" data-act="say" data-text="' + EA.ui.attr(it.w) + '">🔊</button><div class="pattern-sound">' + EA.ui.esc(it.fa) + '</div><p class="fa small-note">هر چند بار که خواستی گوش کن، بعد حرف‌ها را بچین.</p>';
      else if (mode === 'picture') h += '<div class="pattern-sound">' + EA.ui.esc(it.fa) + '</div><p class="fa small-note">نام انگلیسی این تصویر را با دکمه‌های حروف بساز.</p>';
      else if (mode === 'cover') h += '<div class="pattern-sound">' + EA.ui.esc(it.fa) + '</div><p class="fa small-note">کلمه‌ای که دیدی را از حافظه بچین.</p>';
      else if (mode === 'missing') {
        var hidden = hiddenIdxs(it.w);
        h += '<div class="pattern-word" dir="ltr">' + it.w.split('').map(function (ch, i) { return hidden.indexOf(i) >= 0 ? '<span class="missing-char">?</span>' : '<span>' + ch + '</span>'; }).join('') + '</div><div class="pattern-sound">' + EA.ui.esc(it.fa) + ' ' + it.e + '</div><p class="fa small-note">حرف‌های جاافتاده را از پایین انتخاب کن.</p>';
      } else if (mode === 'scramble' || mode === 'build') {
        h += '<div class="pattern-sound">' + EA.ui.esc(it.fa) + ' ' + it.e + '</div><p class="fa small-note">' + (mode === 'scramble' ? 'حرف‌ها را طوری بچین که کلمه درست ساخته شود.' : 'از حرف‌های زیر کلمه را بساز؛ دو حرف اضافه هم هست!') + '</p>';
      }
      h += tapSlotsHtml(s, 'bank', 'slots', 'bankUsed', 'locked', 'word-place', 'word-unplace');
      if (mode !== 'scramble' && mode !== 'build' && mode !== 'missing') {
        h += '<p class="fa kid-guide-text tap-tip">' + EA.ui.esc(EA.ui.kidHint(it.w, s.hintCount)) + '</p>';
      }
      h += '<div class="word-hints-row"><button type="button" class="btn btn-small btn-soft" data-act="word-hint"' + (s.hintCount >= Math.max(1, it.w.length - 1) || mode === 'scramble' || mode === 'build' || mode === 'missing' ? ' disabled' : '') + '>' + (s.hintCount >= Math.max(1, it.w.length - 1) ? 'بیشترین راهنما' : '💡 یک حرف بیشتر نشانم بده') + '</button><button type="button" class="btn btn-small btn-ghost" data-act="word-spell">🔤 حرف‌به‌حرف</button><button type="button" class="btn btn-small btn-ghost" data-act="say" data-text="' + EA.ui.attr(it.w) + '">🔊 بشنو</button><button type="button" class="btn btn-small btn-ghost" data-act="word-skip">رد کردن ←</button></div>';
      h += '</div>';
    }
    h += '</div>';
    return h;
  }
  function revealFor(mode, attempts) { return attempts >= 2; }

  function wordSuccess(s, item) {
    s.results.push(s.firstTry);
    s.phase = 'success';
    /* هر کلمه که با کمک هم کامل شد، به عنوان «نوشته‌شده» ثبت می‌شود تا مرحله جلو برود. */
    EA.store.recordWordWrite(item.w, true, true);
    EA.store.recordSpelling(item.w, true);
    s.newly = EA.store.complete({ task: 'writing', type: 'writing', label: 'کلمه نوشته شد: ' + item.w, stars: s.firstTry ? 2 : 1, icon: '✏️' });
    EA.audio.ok(); EA.render();
    EA.ui.celebrate(s.newly, { always: true, small: true });
  }
  function wordWrong(s, item, attempt) {
    s.firstTry = false; s.attempts++;
    if (s.attempts === 1) { EA.store.recordWordWrite(item.w, false); EA.store.recordSpelling(item.w, false); }
    s.lastAttempt = attempt; s.diff = EA.ui.diffRow(item.w, attempt);
    s.hint = wordTip(item.w);
    /* بعد از هر اشتباه، یک حرف بیشتر از راهنما را نشان بده تا آسان‌تر شود. */
    if (['picture', 'listen', 'cover'].indexOf(s.mode) >= 0) s.hintCount = Math.min(Math.max(1, item.w.length - 1), (s.hintCount || 1) + 1);
    s.reveal = revealFor(s.mode, s.attempts);
    s.phase = 'wrong'; s.draft = '';
    setupWordTiles(s, item);
    EA.audio.no(); EA.render();
  }
  EA.actions['word-cover-now'] = function () {
    var s = EA.state.writing.wordSession; if (!s) return;
    s.phase = 'input'; EA.render();
  };
  EA.actions['word-place'] = function (d) {
    var s = EA.state.writing.wordSession; if (!s || s.phase !== 'input') return;
    var slot = placeLetter(s, 'bank', 'slots', 'bankUsed', 'locked', +d.tile);
    if (slot == null) return;
    EA.audio.click();
    var item = s.items[s.i];
    if (s.slots.indexOf(null) < 0) {
      var val = s.slots.join('');
      if (val === item.w) wordSuccess(s, item); else wordWrong(s, item, val);
    } else EA.render();
  };
  EA.actions['word-unplace'] = function (d) {
    var s = EA.state.writing.wordSession; if (!s || s.phase !== 'input') return;
    if (unplaceLetter(s, 'bank', 'slots', 'bankUsed', 'locked', +d.slot)) { EA.audio.click(); EA.render(); }
  };
  EA.actions['word-hint'] = function () {
    var s = EA.state.writing.wordSession; if (!s || (s.phase !== 'input' && s.phase !== 'wrong')) return;
    var it = s.items[s.i]; if (!it) return;
    s.hintUsed = true; s.showHint = true; s.firstTry = false;
    var maxHint = Math.max(1, it.w.length - 1);
    if ((s.hintCount || 1) < maxHint) {
      s.hintCount = (s.hintCount || 1) + 1;
      s.reveal = revealFor(s.mode, s.attempts) || s.hintCount >= maxHint;
      setupWordTiles(s, it);
      EA.audio.click();
    } else EA.ui.toast('بیشترین راهنما را دادی. حالا بقیه حروف را خودت بچین. ✍️', 'info', 2400);
    EA.render();
  };
  EA.actions['word-spell'] = function () {
    var s = EA.state.writing.wordSession; if (!s) return;
    var it = s.items[s.i]; if (!it) return;
    if (!EA.audio.enabled()) { EA.ui.toast('🔇 صدا خاموش است. با دکمه 🔊 بالای صفحه روشنش کن.', 'warn'); return; }
    EA.audio.speak(it.w.split('').join(', ') + '. ' + it.w, { rate: Math.min(0.7, EA.audio.currentRate()) });
  };
  EA.actions['word-retry'] = function () {
    var s = EA.state.writing.wordSession; if (!s) return;
    s.phase = 'input'; s.reveal = false; s.lastAttempt = ''; s.diff = ''; s.draft = '';
    setupWordTiles(s, s.items[s.i]);
    EA.render();
  };
  EA.actions['word-skip'] = function () {
    var s = EA.state.writing.wordSession; if (!s) return;
    var item = s.items[s.i]; s.results.push(false); s.firstTry = false;
    EA.state.writing.wordSession.done = false;
    s.i++;
    if (s.i >= s.items.length) { s.done = true; s.phase = 'done'; s.justFinished = true; EA.render(); return; }
    prepareWordItem(s); EA.render();
  };
  EA.actions['word-next'] = function () {
    var s = EA.state.writing.wordSession; if (!s) return;
    s.i++;
    if (s.i >= s.items.length) { s.done = true; s.phase = 'done'; s.justFinished = true; EA.render(); EA.ui.celebrate([], { always: true, small: true }); return; }
    prepareWordItem(s); EA.render();
  };
  function wordResult(s) {
    var total = s.items.length;
    var ok = s.results.filter(Boolean).length;
    var stars = s.results.filter(Boolean).length >= total - 1 ? 3 : s.results.filter(Boolean).length >= total / 2 ? 2 : 1;
    var h = '<div class="result-card card"><div class="result-emoji">' + (stars === 3 ? '🏆' : stars === 2 ? '🎖️' : '💪') + '</div><h2>' + (stars === 3 ? 'عالی بود! کلمه‌ها را خوب نوشتی!' : stars === 2 ? 'خیلی خوب بود! ادامه بده!' : 'تمرین خوبی بود؛ یک بار دیگر امتحان کن!') + '</h2><div class="result-score">' + ok + ' از ' + total + ' کلمه از تلاش اول درست <span>(' + (s.mode === 'scramble' || s.mode === 'build' ? 'با چیدن حروف' : 'با نوشتن') + ')</span></div><div class="result-stars">' + EA.ui.starsText(stars) + '</div>';
    if (s.src === 'mistakes') h += '<p class="fa small-note">کلمه‌های اشتباهت دوباره در مرور روزانه می‌آیند تا کامل یاد بگیری.</p>';
    h += '<div class="modal-actions"><button type="button" class="btn btn-primary btn-large" data-act="word-again">🔄 یک دور دیگر</button>';
    if (s.src === 'step' && s.stepLen && s.stepLen < 6) h += '<button type="button" class="btn btn-accent" data-act="nav" data-route="/writing/words/play?mode=picture&src=step&len=' + (s.stepLen + 1) + '">مرحله بعدی: کلمه‌های ' + EA.ui.faNum(s.stepLen + 1) + ' حرفی ←</button>';
    h += '<button type="button" class="btn btn-ghost" data-act="nav" data-route="/writing/words">بازگشت به مرحله‌ها</button><button type="button" class="btn btn-accent" data-act="nav" data-route="/spelling">📕 دفترچه املا</button></div></div>';
    return h;
  }
  EA.actions['word-again'] = function () { EA.state.writing.wordSession = null; EA.render(); };

  /* ============================================================
     STAGE 3 — DICTATION
  ============================================================ */
  function dictBackRoute(src) {
    if (src === 'game') return '/games';
    if (['due', 'wrong', 'forgotten', 'exam', 'daily', 'words'].indexOf(src) >= 0) return '/spelling';
    if (src === 'sentences' || src === 'story') return '/writing';
    return '/writing';
  }
  function buildDictItems(src, query) {
    var items = [];
    if (src === 'sentences') {
      EA.store.pickFresh(EA.DATA.sentenceLab.listen, 8, function (x) { return x.id; }, 'seenSentences').forEach(function (x) { items.push({ key: 's:' + x.id, type: 'sentence', text: x.en, fa: x.fa, emoji: '✍️' }); });
      return items;
    }
    if (src === 'story' && query.story) {
      var s = EA.DATA.stories.find(function (x) { return x.id === query.story; });
      if (s) EA.ui.shuffle(s.sentences.map(function (t, i) { return { t: t, fa: s.fa[i] }; })).slice(0, 8).forEach(function (x, i) { items.push({ key: 's:story-' + s.id + '-' + i, type: 'sentence', text: x.t, fa: x.fa, emoji: s.emoji }); });
      return items;
    }
    var words = [];
    if (src === 'words') words = String(query.words || '').split(',').map(function (w) { return w.trim().toLowerCase(); }).filter(function (w) { return !!EA.DATA.wordIndex[w]; });
    else if (src === 'exam') words = EA.store.practiceWords('exam', 12);
    else if (src === 'game') {
      var easy = EA.DATA.wordBank.filter(function (x) { return x.w.length <= 5; }).map(function (x) { return x.w; });
      words = EA.store.practiceWords('default', 12, easy);
    }
    else if (src === 'wrong') words = EA.store.practiceWords('wrong', 12);
    else if (src === 'forgotten') words = EA.store.practiceWords('forgotten', 12);
    else if (src === 'due') words = EA.store.practiceWords('due', 12);
    else if (src === 'daily') {
      var step = EA.store.currentWordStep();
      var stepWords = step ? step.words : [];
      words = stepWords.length ? EA.store.practiceWords('default', 12, stepWords) : EA.store.practiceWords('daily', 12);
    }
    else words = EA.store.practiceWords('daily', 12);
    words.forEach(function (w) { var info = wordInfo(w); items.push({ key: 'w:' + w, type: 'word', text: w, fa: info.fa, emoji: info.e }); });
    return items;
  }
  function ensureDict(query) {
    query = query || {};
    var src = query.src || 'daily';
    var sig = [src, query.words || '', query.story || ''].join('|');
    var d = EA.state.writing.dict;
    if (d && d.sig === sig && (!d.done || d.justFinished)) { if (d.justFinished) d.justFinished = false; return d; }
    var items = buildDictItems(src, query);
    d = { sig: sig, src: src, items: items, i: 0, phase: items.length ? 'input' : 'empty', currentAttempts: 0, revealed: false, lastAttempt: '', diff: '', hint: '', results: [], solvedItems: [], newly: null, done: false, draft: '', guideShown: 0, usedGuide: false, letters: [], slots: [], locked: [], bankUsed: [], sTiles: [], sUsed: [], sPicked: [] };
    EA.state.writing.dict = d;
    if (items.length) resetDictItem(d);
    return d;
  }
  /* برای دیکته: حرف‌های کلمه + چند حرف اضافه در بانک حروف می‌آیند. راهنما حرف‌های اول را قفل می‌کند. */
  function setupDictTiles(d, item) {
    if (!item) return;
    if (item.type === 'word') {
      var w = item.text, n = w.length, i;
      var gc = Math.min(Math.max(0, d.guideShown || 0), Math.max(0, n - 1));
      d.slots = new Array(n).fill(null); d.locked = new Array(n).fill(false);
      for (i = 0; i < gc; i++) { d.slots[i] = w[i]; d.locked[i] = true; }
      var rest = [];
      for (i = gc; i < n; i++) rest.push(w[i]);
      var decoys = n <= 3 ? 1 : 2, added = 0, tries = 0;
      while (added < decoys && tries++ < 80) {
        var ch = ABC[Math.floor(Math.random() * 26)];
        if (w.indexOf(ch) < 0 && rest.indexOf(ch) < 0) { rest.push(ch); added++; }
      }
      d.letters = EA.ui.shuffle(rest);
      d.bankUsed = new Array(d.letters.length).fill(false);
      d.sTiles = []; d.sUsed = []; d.sPicked = [];
    } else {
      d.slots = []; d.locked = []; d.letters = []; d.bankUsed = [];
      d.sTiles = sentenceTiles(item.text);
      d.sUsed = new Array(d.sTiles.length).fill(false);
      d.sPicked = [];
    }
  }
  function resetDictItem(d) {
    d.phase = 'input'; d.currentAttempts = 0; d.revealed = false; d.lastAttempt = ''; d.diff = ''; d.hint = ''; d.draft = ''; d.guideShown = 0; d.usedGuide = false;
    setupDictTiles(d, d.items[d.i]);
  }
  function dictHintText(item, d) {
    var n = d.currentAttempts;
    if (item.type === 'word') {
      var w = item.text;
      if (n <= 1) return 'اول کلمه را دوباره گوش کن. ' + wordTip(w) + ' کلمه ' + w.length + ' حرف دارد.';
      return 'حرف اول «' + w[0] + '» است' + (w.length > 2 ? ' و حرف آخر «' + w[w.length - 1] + '»' : '') + '. ' + wordTip(w);
    }
    var words = tokensOf(item.text);
    if (n <= 1) return 'اول جمله را دوباره گوش کن. جمله ' + words.length + ' کلمه دارد.';
    if (n === 2) return 'جمله با کلمه «' + words[0] + '» شروع می‌شود و ' + words.length + ' کلمه دارد.';
    return 'به بخش‌های جمله دقت کن: «' + words.slice(0, 3).join(' ') + (words.length > 3 ? ' …' : '') + '»';
  }
  function dictWrongWords(item) {
    if (item.type !== 'word') return [];
    return [item.text];
  }
  function renderDictation(query) {
    var d = ensureDict(query);
    var h = backBtn(dictBackRoute(d.src), 'بازگشت');
    if (!d.items.length) return h + '<div class="empty-state card">کلمه‌ای برای این تمرین پیدا نشد. <button type="button" class="btn btn-primary" data-act="nav" data-route="/spelling">بازگشت به املا</button></div>';
    if (d.done) return h + dictResult(d);
    var item = d.items[d.i];
    h += '<div class="session-top"><div><span class="section-kicker">🎧 مرحله ۳ · دیکته شنیداری</span><h3>' + EA.ui.esc(SRC_LABEL[d.src] || 'دیکته') + '</h3></div><span class="session-count">' + (d.i + 1) + ' از ' + d.items.length + '</span></div>';
    h += '<div class="bar session-bar"><i style="width:' + Math.round(d.i / d.items.length * 100) + '%;background:#2A9D8F"></i></div>';
    h += '<div class="dict-card card">';
    if (d.phase === 'correct') {
      h += '<div class="word-success"><div class="success-burst">✅ آفرین! درست نوشتی</div>';
      if (item.type === 'word') h += '<div class="big-emoji">' + item.emoji + '</div><div class="success-word en" dir="ltr">' + EA.ui.esc(item.text) + '</div><div class="pattern-sound">' + EA.ui.esc(item.fa) + '</div><div class="tip-box">💡 ' + EA.ui.esc(wordTip(item.text)) + '</div>';
      else h += '<div class="success-sentence en" dir="ltr">' + EA.ui.esc(item.text) + '</div><div class="pattern-sound">' + EA.ui.esc(item.fa) + '</div>';
      h += '<div class="wrong-actions"><button type="button" class="btn btn-primary btn-large" data-act="dict-next">' + (d.i + 1 >= d.items.length ? 'دیدن نتیجه 🏁' : 'عبارت بعدی ←') + '</button><button type="button" class="btn btn-ghost" data-act="dict-play">🔊 بشنو</button></div></div>';
    } else if (d.phase === 'hint') {
      h += '<div class="wrong-panel"><div class="wrong-emoji">' + (d.revealed ? '💡' : '🤔') + '</div><div class="wrong-title">' + (d.revealed ? 'این بار جواب را ببین و دوباره خودت بچین' : 'نزدیک بود! اول خوب گوش کن') + '</div>';
      h += '<div class="attempt-label fa">نوشته تو:</div>' + d.diff;
      h += '<div class="hint-box"><b>💡 راهنما:</b> ' + EA.ui.esc(d.hint) + '</div>';
      if (d.revealed) h += '<div class="answer-reveal"><span class="fa">پاسخ درست:</span><span class="en" dir="ltr">' + EA.ui.esc(item.text) + '</span>' + (item.fa ? '<small class="fa">' + EA.ui.esc(item.fa) + '</small>' : '') + '</div>';
      h += '<p class="fa small-note">' + (d.revealed ? 'حالا پاسخ درست را یک بار بخوان و گوش کن، بعد خودت از اول بچین.' : 'قبل از دیدن جواب، یک بار دیگر تلاش کن. اگر باز هم اشتباه شد، راهنمای بیشتری می‌گیری.') + '</p>';
      h += '<div class="wrong-actions"><button type="button" class="btn btn-primary btn-large" data-act="dict-retry">🔄 تلاش دوباره</button><button type="button" class="btn btn-ghost" data-act="dict-play">🔊 دوباره بشنو</button></div></div>';
    } else {
      h += '<div class="dict-stage"><div class="dict-emoji">' + (item.type === 'word' ? item.emoji : '✍️') + '</div><div class="pattern-sound">' + EA.ui.esc(item.fa) + '</div>';
      h += '<button type="button" class="big-speak-btn" data-act="dict-play">🔊</button><p class="fa small-note">' + (item.type === 'word' ? 'کلمه را بشنو و با دکمه‌های حروف بنویس. هر چند بار که خواستی دوباره گوش کن.' : 'جمله را بشنو و کلمه‌هایش را به ترتیب بچین. هر چند بار که خواستی دوباره گوش کن.') + '</p>';
      if (item.type === 'word') {
        h += tapSlotsHtml(d, 'letters', 'slots', 'bankUsed', 'locked', 'dict-place', 'dict-unplace');
        h += '<div class="word-hints-row"><button type="button" class="btn btn-small btn-soft" data-act="dict-guide"' + ((d.guideShown || 0) >= item.text.length - 1 ? ' disabled' : '') + '>' + ((d.guideShown || 0) >= item.text.length - 1 ? 'بیشترین راهنما' : '💡 یک حرف بیشتر نشانم بده') + '</button><button type="button" class="btn btn-small btn-ghost" data-act="dict-play-slow">🐢 آهسته</button><button type="button" class="btn btn-small btn-ghost" data-act="dict-skip">رد کردن ←</button></div>';
      } else {
        var sn = d.sTiles.length;
        h += '<div class="order-slots" dir="ltr">';
        for (var sk = 0; sk < sn; sk++) {
          var spi = d.sPicked[sk];
          h += spi != null ? '<button type="button" class="order-slot filled" data-act="dict-unpick" data-pos="' + sk + '">' + EA.ui.esc(d.sTiles[spi]) + '</button>' : '<span class="order-slot">' + EA.ui.faNum(sk + 1) + '</span>';
        }
        h += '</div><div class="order-bank" dir="ltr">' + d.sTiles.map(function (t, ti) { return '<button type="button" class="order-token' + (d.sUsed[ti] ? ' used' : '') + '" data-act="dict-pick" data-tile="' + ti + '"' + (d.sUsed[ti] ? ' disabled' : '') + '>' + EA.ui.esc(t) + '</button>'; }).join('') + '</div>';
        h += '<div class="word-hints-row"><button type="button" class="btn btn-small btn-ghost" data-act="dict-unpick-last"' + (d.sPicked.length ? '' : ' disabled') + '>↩️ برداشتن آخری</button><button type="button" class="btn btn-small btn-ghost" data-act="dict-play-slow">🐢 آهسته</button><button type="button" class="btn btn-small btn-ghost" data-act="dict-skip">رد کردن ←</button></div>';
      }
      h += '<div class="tip-box small">🔤 ' + (item.type === 'word' ? 'تعداد حروف: ' + EA.ui.faNum(item.text.length) : 'تعداد کلمه‌ها: ' + EA.ui.faNum(tokensOf(item.text).length)) + ' — اشتباه‌ها به دفترچه املا می‌روند.</div></div>';
    }
    h += '</div>';
    return h;
  }
  EA.actions['dict-guide'] = function () {
    var d = EA.state.writing.dict; if (!d) return;
    var item = d.items[d.i]; if (!item || item.type !== 'word') return;
    var max = Math.max(0, item.text.length - 1);
    if ((d.guideShown || 0) >= max) { EA.ui.toast('بیشترین راهنما را دادی. حالا بقیه حروف را خودت بچین. ✍️', 'info', 2200); return; }
    d.guideShown = Math.min(max, (d.guideShown || 0) + 1);
    d.usedGuide = true;
    setupDictTiles(d, item);
    EA.audio.click(); EA.render();
  };
  EA.actions['dict-place'] = function (d) {
    var s = EA.state.writing.dict; if (!s || s.phase !== 'input') return;
    var item = s.items[s.i]; if (!item || item.type !== 'word') return;
    var slot = placeLetter(s, 'letters', 'slots', 'bankUsed', 'locked', +d.tile);
    if (slot == null) return;
    EA.audio.click();
    if (s.slots.indexOf(null) < 0) dictCheck(s, s.slots.join('')); else EA.render();
  };
  EA.actions['dict-unplace'] = function (d) {
    var s = EA.state.writing.dict; if (!s || s.phase !== 'input') return;
    if (unplaceLetter(s, 'letters', 'slots', 'bankUsed', 'locked', +d.slot)) { EA.audio.click(); EA.render(); }
  };
  EA.actions['dict-pick'] = function (d) {
    var s = EA.state.writing.dict; if (!s || s.phase !== 'input') return;
    var ti = +d.tile; if (s.sUsed[ti]) return;
    s.sUsed[ti] = true; s.sPicked.push(ti); EA.audio.click();
    if (s.sPicked.length === s.sTiles.length) dictCheck(s, s.sPicked.map(function (i) { return s.sTiles[i]; }).join(' '));
    else EA.render();
  };
  EA.actions['dict-unpick'] = function (d) {
    var s = EA.state.writing.dict; if (!s || s.phase !== 'input') return;
    var pos = +d.pos; if (pos < 0 || pos >= s.sPicked.length) return;
    s.sUsed[s.sPicked[pos]] = false; s.sPicked.splice(pos, 1); EA.render();
  };
  EA.actions['dict-unpick-last'] = function () {
    var s = EA.state.writing.dict; if (!s || s.phase !== 'input' || !s.sPicked.length) return;
    s.sUsed[s.sPicked.pop()] = false; EA.render();
  };
  EA.actions['dict-play'] = function (d, el) {
    var s = EA.state.writing.dict; if (!s) return;
    var item = s.items[s.i]; if (!item) return;
    if (!EA.audio.enabled()) { EA.ui.toast('🔇 صدا خاموش است. با دکمه 🔊 بالای صفحه روشنش کن.', 'warn'); return; }
    EA.audio.speak(item.text, { rate: EA.audio.currentRate() });
  };
  EA.actions['dict-play-slow'] = function () {
    var s = EA.state.writing.dict; if (!s) return;
    var item = s.items[s.i]; if (!item) return;
    if (!EA.audio.enabled()) { EA.ui.toast('🔇 صدا خاموش است. با دکمه 🔊 روشنش کن.', 'warn'); return; }
    EA.audio.speak(item.text, { rate: 0.5 });
  };
  function dictCheck(d, raw) {
    var item = d.items[d.i]; if (!item) return;
    var val = normSent(raw);
    if (!val) { EA.ui.toast('اول آنچه شنیدی را با دکمه‌ها بساز. ✍️', 'warn', 1800); return; }
    d.draft = raw;
    if (val === normSent(item.text)) {
      var attempts = d.currentAttempts + 1;
      var firstTry = attempts === 1 && !d.usedGuide;
      EA.store.recordDictation(item.key, item.text, true, firstTry ? 1 : Math.max(2, attempts));
      if (item.type === 'word') { EA.store.recordWordWrite(item.text, true, firstTry); EA.store.recordSpelling(item.text, true); }
      else {
        var targetWords = tokensOf(normSent(item.text));
        targetWords.forEach(function (w) { if (EA.DATA.wordIndex[w]) EA.store.recordSpelling(w, true); });
      }
      d.results.push(firstTry); d.solvedItems.push({ text: item.text, firstTry: firstTry, fa: item.fa });
      d.newly = EA.store.complete({ task: 'spelling', type: 'spelling', label: 'دیکته درست: ' + item.text, stars: firstTry ? 3 : 2, icon: '🎧' });
      d.phase = 'correct'; d.revealed = false;
      EA.audio.ok(); EA.render(); EA.ui.celebrate(d.newly, { always: true, small: true });
      return;
    }
    /* اشتباه: اول راهنما، بعد از سه تلاش پاسخ درست. */
    d.currentAttempts++;
    if (d.currentAttempts === 1) {
      if (item.type === 'word') { EA.store.recordWordWrite(item.text, false); EA.store.recordSpelling(item.text, false); }
      else {
        var target = tokensOf(normSent(item.text));
        target.forEach(function (w) { if (EA.DATA.wordIndex[w]) EA.store.recordSpelling(w, false); });
      }
    }
    d.lastAttempt = raw; d.diff = item.type === 'word' ? EA.ui.diffRow(item.text, String(raw).trim()) : '';
    d.revealed = d.currentAttempts >= 3;
    if (item.type === 'word') d.guideShown = Math.min(Math.max(0, item.text.length - 1), Math.max(1, (d.guideShown || 0) + 1));
    d.hint = dictHintText(item, d);
    d.phase = 'hint'; d.draft = '';
    setupDictTiles(d, item);
    EA.audio.no(); EA.render();
  }
  EA.actions['dict-retry'] = function () {
    var d = EA.state.writing.dict; if (!d) return;
    d.phase = 'input'; d.revealed = false; d.lastAttempt = ''; d.diff = ''; d.hint = ''; d.draft = '';
    setupDictTiles(d, d.items[d.i]);
    EA.render();
  };
  EA.actions['dict-skip'] = function () {
    var d = EA.state.writing.dict; if (!d) return;
    var item = d.items[d.i];
    d.results.push(false); d.solvedItems.push({ text: item.text, firstTry: false, skipped: true, fa: item.fa });
    if (item.type === 'word') { EA.store.recordSpelling(item.text, false); }
    dictAdvance(d);
  };
  EA.actions['dict-next'] = function () { var d = EA.state.writing.dict; if (d) dictAdvance(d); };
  function dictAdvance(d) {
    d.i++;
    if (d.i >= d.items.length) {
      d.done = true; d.phase = 'done'; d.justFinished = true;
      if (d.src === 'game') {
        EA.store.recordGame('listen', d.results.filter(Boolean).length, d.items.length);
      }
      if (d.src === 'exam') {
        var pctn = Math.round(d.results.filter(Boolean).length / d.items.length * 100);
        var st = EA.store.getState();
        if (pctn > (st.spelling.examBest || 0)) { st.spelling.examBest = pctn; st.spelling.tests = (st.spelling.tests || 0) + 1; EA.store.save(); }
        else { st.spelling.tests = (st.spelling.tests || 0) + 1; EA.store.save(); }
      }
      EA.render(); EA.ui.celebrate([], { always: true });
      return;
    }
    resetDictItem(d);
    EA.render();
  }
  function dictResult(d) {
    var total = d.items.length, first = d.results.filter(Boolean).length;
    var pctn = total ? Math.round(first / total * 100) : 0;
    var stars = pctn >= 80 ? 3 : pctn >= 50 ? 2 : 1;
    var wrong = d.solvedItems.filter(function (x) { return !x.firstTry; });
    var h = '<div class="result-card card"><div class="result-emoji">' + (stars === 3 ? '🏆' : stars === 2 ? '🎖️' : '💪') + '</div><h2>' + (stars === 3 ? 'آفرین قهرمان دیکته! 🎉' : stars === 2 ? 'خیلی خوب بود! 🎉' : 'اشکالی ندارد، تمرین کن! 💪') + '</h2><div class="result-score">' + first + ' از ' + total + ' مورد را از تلاش اول درست نوشتی <span>(' + pctn + '٪)</span></div><div class="result-stars">' + EA.ui.starsText(stars) + '</div>';
    if (d.src === 'exam') h += '<p class="fa small-note">🏅 بهترین نتیجه آزمون املا: ' + (EA.store.getState().spelling.examBest || 0) + '٪</p>';
    if (wrong.length) {
      h += '<div class="review-list"><b class="fa">این موردها را بیشتر تمرین کن:</b><div class="chip-row">' + wrong.map(function (x) { return '<span class="review-chip en" dir="ltr">' + EA.ui.esc(x.text) + '</span>'; }).join('') + '</div><small class="fa">این کلمه‌ها در دفترچه املا ذخیره شدند و در مرورهای بعدی اول می‌آیند.</small></div>';
    } else h += '<div class="comp-feedback good">همه را از تلاش اول درست نوشتی! عالی بود.</div>';
    h += '<div class="modal-actions"><button type="button" class="btn btn-primary btn-large" data-act="dict-again">🔄 یک بار دیگر</button>' + (wrong.length ? '<button type="button" class="btn btn-accent" data-act="nav" data-route="/writing/dictation?src=wrong">📕 تمرین کلمه‌های اشتباه</button>' : '') + '<button type="button" class="btn btn-ghost" data-act="nav" data-route="' + dictBackRoute(d.src) + '">بازگشت</button></div></div>';
    return h;
  }
  EA.actions['dict-again'] = function (query) { EA.state.writing.dict = null; EA.render(); };

  /* ============================================================
     STAGE 4 — SENTENCE LAB
  ============================================================ */
  function renderSentenceHome() {
    var h = backBtn('/writing', 'نوشتن');
    var st = EA.store.getState();
    h += '<div class="section-heading"><div><span class="section-kicker">📝 مرحله ۴</span><h3>کارگاه جمله‌سازی</h3></div><span class="hint-text">' + EA.store.countKeys(st.writing.sentences) + ' تمرین انجام شده</span></div>';
    h += '<p class="lead-fa">جمله‌سازی پل بین کلمه و متن است. شش نوع تمرین را امتحان کن؛ هر کدام ۸ سؤال کوتاه دارد.</p>';
    h += '<div class="mode-grid">';
    Object.keys(SENT_MODES).forEach(function (m) {
      var info = SENT_MODES[m];
      h += '<button type="button" class="mode-card card" data-act="nav" data-route="/writing/sentences/' + m + '"><span class="mode-icon">' + info.icon + '</span><span><b>' + info.title + '</b><small>' + info.desc + '</small></span><span class="mode-arrow">←</span></button>';
    });
    h += '</div>';
    return h;
  }
  function pickSent(list, n) {
    return EA.store.pickFresh(list, n, function (x) { return x.id; }, 'seenSentences');
  }
  function sentencePool(mode, query) {
    var L = EA.DATA.sentenceLab;
    if (mode === 'reorder') return pickSent(L.reorder, 8).map(function (x) { return Object.assign({}, x, { tokens: EA.ui.shuffle(tokensOf(x.en).map(function (t, i) { return { t: t, idx: i }; })) }); });
    if (mode === 'fill') return pickSent(L.fill, 8).map(function (x) { return Object.assign({}, x); });
    if (mode === 'choose') return pickSent(L.choose, 8).map(function (x) { return Object.assign({}, x, { opts: EA.ui.shuffle(x.options.map(function (t, i) { return { t: t, orig: i }; })) }); });
    if (mode === 'picture') return pickSent(L.picture, 8).map(function (x) { return Object.assign({}, x); });
    if (mode === 'copy') return pickSent(L.copy, 8).map(function (x) { return Object.assign({}, x); });
    if (mode === 'listen') {
      if (query && query.story) {
        var st = EA.DATA.stories.find(function (x) { return x.id === query.story; });
        if (st) {
          return EA.ui.shuffle(st.sentences.map(function (t, i) { return { t: t, fa: st.fa[i], i: i }; })).slice(0, 8).map(function (x) {
            return { id: 'story-' + st.id + '-' + x.i, en: x.t, fa: x.fa, emoji: st.emoji, fromStory: st.titleFa };
          });
        }
      }
      return pickSent(L.listen, 8).map(function (x) { return Object.assign({ emoji: '🎧' }, x); });
    }
    return [];
  }
  function ensureSentSession(mode, query) {
    query = query || {};
    if (!SENT_MODES[mode]) return null;
    var sig = [mode, query.story || ''].join('|');
    var s = EA.state.writing.sentSession;
    if (s && s.sig === sig && (!s.done || s.justFinished)) { if (s.justFinished) s.justFinished = false; return s; }
    var s2 = { sig: sig, mode: mode, story: query.story || '', items: sentencePool(mode, query), i: 0, phase: 'input', attempts: 0, firstTry: true, draft: '', picked: [], pickedWords: [], picBank: [], wrongPicks: [], results: [], revealed: false, lastAttempt: '', diff: '', hint: '', hintLevel: 0, hidden: false, letters: [], slots: [], locked: [], bankUsed: [], buildTiles: [], buildUsed: [], buildPicked: [], newly: null, done: false };
    EA.state.writing.sentSession = s2;
    resetSentItem(s2);
    return s2;
  }
  /* برای «تکمیل جمله»: حرف‌های کلمهٔ جواب درهم می‌شوند؛ راهنما حرف‌های اول را قفل می‌کند. */
  function setupFillTiles(s, item) {
    var w = item.answer, i;
    var lock = Math.max(0, Math.min(w.length - 1, s.hintLevel || 0));
    s.slots = new Array(w.length).fill(null); s.locked = new Array(w.length).fill(false);
    for (i = 0; i < lock; i++) { s.slots[i] = w[i]; s.locked[i] = true; }
    var rest = [];
    for (i = lock; i < w.length; i++) rest.push(w[i]);
    s.letters = EA.ui.shuffle(rest);
    s.bankUsed = new Array(s.letters.length).fill(false);
  }
  function resetSentItem(s) {
    s.phase = 'input'; s.attempts = 0; s.firstTry = true; s.draft = ''; s.picked = []; s.pickedWords = []; s.wrongPicks = []; s.revealed = false; s.lastAttempt = ''; s.diff = ''; s.hint = ''; s.hintLevel = 0; s.hidden = false;
    var item = s.items[s.i]; if (!item) return;
    s.letters = []; s.slots = []; s.locked = []; s.bankUsed = []; s.buildTiles = []; s.buildUsed = []; s.buildPicked = []; s.picBank = [];
    if (s.mode === 'fill') setupFillTiles(s, item);
    else if (s.mode === 'picture') s.picBank = EA.ui.shuffle(item.bank.slice());
    else if (s.mode === 'copy') s.buildTiles = sentenceTiles(item.text);
    else if (s.mode === 'listen') s.buildTiles = sentenceTiles(item.en);
  }
  function sentBuilderHtml(s) {
    var n = s.buildTiles.length, k, pi;
    var slots = '<div class="order-slots" dir="ltr">';
    for (k = 0; k < n; k++) {
      pi = s.buildPicked[k];
      slots += pi != null ? '<button type="button" class="order-slot filled" data-act="sent-build-unplace" data-pos="' + k + '">' + EA.ui.esc(s.buildTiles[pi]) + '</button>' : '<span class="order-slot">' + EA.ui.faNum(k + 1) + '</span>';
    }
    slots += '</div>';
    var bank = '<div class="order-bank" dir="ltr">' + s.buildTiles.map(function (t, ti) {
      return '<button type="button" class="order-token' + (s.buildUsed[ti] ? ' used' : '') + '" data-act="sent-build-pick" data-tile="' + ti + '"' + (s.buildUsed[ti] ? ' disabled' : '') + '>' + EA.ui.esc(t) + '</button>';
    }).join('') + '</div>';
    return slots + bank + '<div class="word-hints-row"><button type="button" class="btn btn-small btn-ghost" data-act="sent-build-undo"' + (s.buildPicked.length ? '' : ' disabled') + '>↩️ برداشتن آخری</button></div>';
  }
  function sentPictureHtml(s) {
    var slots = '<div class="order-slots pic-slots" dir="ltr">';
    if (!s.pickedWords.length) slots += '<span class="order-slot placeholder fa">جمله‌ات اینجا ساخته می‌شود</span>';
    s.pickedWords.forEach(function (w, k) {
      slots += '<button type="button" class="order-slot filled" data-act="sent-pic-remove" data-pos="' + k + '">' + EA.ui.esc(w) + '</button>';
    });
    slots += '</div>';
    var bank = '<div class="word-bank" dir="ltr">' + s.picBank.map(function (w) {
      return '<button type="button" class="word-chip en" data-act="sent-bank" data-word="' + EA.ui.attr(w) + '">' + EA.ui.esc(w) + '</button>';
    }).join('') + '</div>';
    return slots + bank;
  }
  function sentTarget(item, mode) {
    if (mode === 'fill') return item.before + ' ' + item.answer + ' ' + item.after;
    if (mode === 'picture') return item.answer;
    if (mode === 'copy') return item.text;
    if (mode === 'listen') return item.en;
    if (mode === 'reorder') return item.en;
    if (mode === 'choose') return String(item.sentence || '').replace('___', item.options[item.answer]);
    return item.sentence || '';
  }
  function renderSentencePlay(mode, query) {
    var s = ensureSentSession(mode, query);
    var h = backBtn('/writing/sentences', 'کارگاه جمله');
    if (!s) return h + '<div class="empty-state">این تمرین پیدا نشد.</div>';
    if (!s.items.length) return h + '<div class="empty-state card">تمرینی برای این بخش نیست.</div>';
    if (s.done) return h + sentenceResult(s);
    var item = s.items[s.i]; var info = SENT_MODES[mode];
    h += '<div class="session-top"><div><span class="section-kicker">📝 کارگاه جمله · ' + EA.ui.esc(info.title) + '</span><h3>' + (s.story && mode === 'listen' ? 'جمله‌های داستان «' + EA.ui.esc((EA.DATA.stories.find(function (x) { return x.id === s.story; }) || {}).titleFa || '') + '»' : EA.ui.esc(info.desc)) + '</h3></div><span class="session-count">' + (s.i + 1) + ' از ' + s.items.length + '</span></div>';
    h += '<div class="bar session-bar"><i style="width:' + Math.round(s.i / s.items.length * 100) + '%;background:#7C6BE8"></i></div>';
    h += '<div class="sent-card card">';

    if (s.phase === 'success' || s.phase === 'hint') {
      if (s.phase === 'success') {
        var shownSent = (mode === 'picture' && s.pickedWords.length) ? (s.pickedWords.join(' ') + '.') : sentTarget(item, mode);
        h += '<div class="word-success"><div class="success-burst">✅ آفرین! جمله درست است</div><div class="success-sentence en" dir="ltr">' + EA.ui.esc(shownSent) + '</div>' + (item.fa ? '<div class="pattern-sound">' + EA.ui.esc(item.fa) + '</div>' : '') + '<div class="wrong-actions"><button type="button" class="btn btn-primary btn-large" data-act="sent-next">' + (s.i + 1 >= s.items.length ? 'دیدن نتیجه 🏁' : 'تمرین بعدی ←') + '</button><button type="button" class="btn btn-ghost" data-act="sent-play">🔊 بشنو</button></div></div>';
      } else {
        h += '<div class="wrong-panel"><div class="wrong-emoji">🤔</div><div class="wrong-title">' + (s.revealed ? 'پاسخ را ببین و دوباره خودت بچین' : 'نزدیک بود! دوباره فکر کن') + '</div>';
        if (s.diff) { h += '<div class="attempt-label fa">نوشته تو:</div>' + s.diff; }
        if (s.hint) h += '<div class="hint-box"><b>💡 راهنما:</b> ' + EA.ui.esc(s.hint) + '</div>';
        if (s.revealed) h += '<div class="answer-reveal"><span class="fa">پاسخ درست:</span><span class="en" dir="ltr">' + EA.ui.esc(sentTarget(item, mode)) + '</span></div>';
        h += '<div class="wrong-actions"><button type="button" class="btn btn-primary btn-large" data-act="sent-retry">🔄 تلاش دوباره</button><button type="button" class="btn btn-ghost" data-act="sent-play">🔊 بشنو</button></div></div>';
      }
      h += '</div>';
      return h;
    }

    if (mode === 'reorder') {
      h += '<div class="sent-prompt"><span class="fa">این جمله را به ترتیب درست بچین:</span><div class="sent-meaning fa">' + EA.ui.esc(item.fa) + ' ' + (item.emoji || '') + '</div></div>';
      h += '<div class="order-slots" dir="ltr">' + item.tokens.map(function (_, k) { return '<span class="order-slot' + (k < s.picked.length ? ' filled' : '') + '">' + (k < s.picked.length ? EA.ui.esc(s.picked[k].t) : (k + 1)) + '</span>'; }).join('') + '</div>';
      h += '<div class="order-bank" dir="ltr">' + item.tokens.map(function (tk, ti) { var used = s.picked.some(function (p) { return p.ti === ti; }); return '<button type="button" class="order-token' + (used ? ' used' : '') + '" data-act="sent-token" data-ti="' + ti + '"' + (used ? ' disabled' : '') + '>' + EA.ui.esc(tk.t) + '</button>'; }).join('') + '</div>';
      h += '<div class="word-hints-row"><button type="button" class="btn btn-small btn-ghost" data-act="sent-undo"' + (s.picked.length ? '' : ' disabled') + '>↩️ برداشتن آخری</button><button type="button" class="btn btn-small btn-ghost" data-act="sent-play">🔊 بشنو</button></div>';
    } else if (mode === 'choose') {
      h += '<div class="sent-prompt"><div class="choose-sentence en" dir="ltr">' + EA.ui.esc(item.sentence).replace(/___/g, '<span class="blank-word">___</span>') + '</div><div class="sent-meaning fa">' + EA.ui.esc(item.fa) + '</div></div>';
      h += '<div class="choose-options">' + item.opts.map(function (op) { var cls = 'quiz-option en'; if (s.wrongPicks.indexOf(op.orig) >= 0) cls += ' bad disabled'; return '<button type="button" class="' + cls + '" dir="ltr" data-act="sent-choose" data-orig="' + op.orig + '"' + (s.wrongPicks.indexOf(op.orig) >= 0 ? ' disabled' : '') + '>' + EA.ui.esc(op.t) + '</button>'; }).join('') + '</div>';
      if (s.attempts > 0) h += '<div class="comp-feedback bad">این گزینه درست نیست. به معنی جمله و فعل آن دقت کن و دوباره انتخاب کن.</div>';
    } else if (mode === 'fill') {
      h += '<div class="sent-prompt"><div class="choose-sentence en" dir="ltr">' + EA.ui.esc(item.before) + ' <span class="blank-word">___</span> ' + EA.ui.esc(item.after) + '</div><div class="sent-meaning fa">' + EA.ui.esc(item.fa) + '</div></div>';
      h += tapSlotsHtml(s, 'letters', 'slots', 'bankUsed', 'locked', 'sent-fill-place', 'sent-fill-unplace');
      h += '<div class="word-hints-row"><button type="button" class="btn btn-small btn-soft" data-act="sent-hint"' + (s.hintLevel >= Math.max(0, item.answer.length - 1) ? ' disabled' : '') + '>' + (s.hintLevel >= Math.max(0, item.answer.length - 1) ? 'بیشترین راهنما' : '💡 یک حرف بیشتر') + '</button><button type="button" class="btn btn-small btn-ghost" data-act="say" data-text="' + EA.ui.attr(item.before + ' ' + item.answer + ' ' + item.after) + '">🔊 بشنو</button></div>';
      if (s.hintLevel) h += '<div class="hint-box small"><b>💡 راهنما:</b> ' + EA.ui.esc(item.hint || 'به معنی جمله فکر کن.') + ' — کلمه ' + EA.ui.faNum(item.answer.length) + ' حرف دارد.</div>';
    } else if (mode === 'picture') {
      h += '<div class="sent-prompt"><div class="big-emoji">' + item.emoji + '</div><div class="picture-prompt en" dir="ltr">' + EA.ui.esc(item.promptEn) + '</div><div class="sent-meaning fa">' + EA.ui.esc(item.promptFa) + '</div></div>';
      h += sentPictureHtml(s);
      h += '<div class="word-hints-row"><button type="button" class="btn btn-primary btn-large" data-act="sent-submit"' + (s.pickedWords.length ? '' : ' disabled') + '>بررسی جمله</button><button type="button" class="btn btn-small btn-ghost" data-act="sent-hint">💡 راهنما</button></div>';
      if (!s.pickedWords.length) h += '<p class="fa small-note">روی کلمه‌های پایین بزن تا جمله‌ات ساخته شود. با زدن روی هر کلمه در جمله، آن کلمه برداشته می‌شود.</p>';
      if (s.hintLevel) h += '<div class="hint-box small"><b>💡 راهنما:</b> جمله را با حرف بزرگ شروع کن و با نقطه تمام کن. مثلاً: «' + EA.ui.esc(item.accepts[0].split(' ').slice(0, 3).join(' ')) + ' …»</div>';
    } else if (mode === 'copy') {
      if (!s.hidden) {
        h += '<div class="sent-prompt"><span class="fa">این جمله را با دقت بخوان و خوب به خاطر بسپار:</span><div class="copy-sentence en" dir="ltr">' + EA.ui.esc(item.text) + '</div><div class="sent-meaning fa">' + EA.ui.esc(item.fa) + '</div></div>';
        h += '<div class="word-hints-row"><button type="button" class="btn btn-primary btn-large" data-act="sent-hide">🙈 پنهانش کن و از حفظ بچین</button><button type="button" class="btn btn-small btn-ghost" data-act="sent-play">🔊 بشنو</button></div>';
      } else {
        h += '<div class="sent-prompt"><span class="fa">حالا کلمه‌ها را از حفظ به ترتیب بچین:</span><div class="sent-meaning fa">' + EA.ui.esc(item.fa) + '</div></div>';
        h += sentBuilderHtml(s);
        h += '<div class="word-hints-row"><button type="button" class="btn btn-small btn-ghost" data-act="sent-show">👁️ نمایش جمله</button><button type="button" class="btn btn-small btn-ghost" data-act="sent-skip">رد کردن ←</button></div>';
        if (s.hintLevel) h += '<div class="hint-box small"><b>💡 راهنما:</b> ' + EA.ui.esc(s.hint || 'به ترتیب کلمه‌ها و حرف بزرگ اول دقت کن.') + '</div>';
      }
    } else if (mode === 'listen') {
      h += '<div class="sent-prompt"><div class="dict-emoji">' + (item.emoji || '🎧') + '</div>' + (item.fromStory ? '<span class="from-story fa">از داستان «' + EA.ui.esc(item.fromStory) + '»</span>' : '') + '<div class="pattern-sound">' + EA.ui.esc(item.fa) + '</div><button type="button" class="big-speak-btn" data-act="sent-play">🔊</button><p class="fa small-note">جمله را بشنو و کلمه‌هایش را به ترتیب بچین. هر چند بار که خواستی دوباره گوش کن.</p></div>';
      h += sentBuilderHtml(s);
      h += '<div class="word-hints-row"><button type="button" class="btn btn-small btn-ghost" data-act="sent-play" data-slow="1">🐢 آهسته</button><button type="button" class="btn btn-small btn-ghost" data-act="sent-hint">💡 راهنما</button><button type="button" class="btn btn-small btn-ghost" data-act="sent-skip">رد کردن ←</button></div>';
      if (s.hintLevel) h += '<div class="hint-box small"><b>💡 راهنما:</b> جمله ' + EA.ui.faNum(tokensOf(item.en).length) + ' کلمه دارد و با «' + EA.ui.esc(tokensOf(item.en)[0]) + '» شروع می‌شود.</div>';
    }
    h += '</div>';
    return h;
  }
  function sentSuccess(s, item) {
    s.results.push(s.firstTry); s.phase = 'success';
    s.newly = EA.store.recordSentenceLab(s.mode, item.id, s.firstTry);
    EA.audio.ok(); EA.render(); EA.ui.celebrate(s.newly, { always: true, small: true });
  }
  function sentWrong(s, item, raw) {
    s.firstTry = false; s.attempts++; s.lastAttempt = raw;
    s.hintLevel = s.attempts;
    s.diff = (s.mode === 'fill' && raw != null) ? EA.ui.diffRow(item.answer, raw) : '';
    if (s.mode === 'picture') {
      s.revealed = s.attempts >= 2;
      s.hint = s.attempts <= 1 ? 'از کلمه‌های پیشنهادی استفاده کن، جمله را با حرف بزرگ شروع کن و آخرش نقطه بگذار.' : 'نمونه را ببین، بعد با کلمه‌های خودت دوباره جمله بساز.';
    } else if (s.mode === 'fill') {
      s.revealed = s.attempts >= 3;
      s.hint = (item.hint || 'به معنی جمله فکر کن.') + (s.attempts >= 2 ? ' حرف اول «' + item.answer[0] + '» است و کلمه ' + item.answer.length + ' حرف دارد.' : '');
    } else if (s.mode === 'copy') {
      s.revealed = s.attempts >= 3;
      s.hint = s.attempts === 1 ? 'کلمه‌ها را با جمله اصلی مقایسه کن: حرف بزرگ اول، ترتیب کلمه‌ها و نقطه آخر را فراموش نکن.' : 'جمله با «' + tokensOf(item.text)[0] + '» شروع می‌شود و ' + tokensOf(item.text).length + ' کلمه دارد.';
    } else if (s.mode === 'listen') {
      s.revealed = s.attempts >= 3;
      s.hint = s.attempts === 1 ? 'اول دوباره گوش کن. جمله ' + tokensOf(item.en).length + ' کلمه دارد.' : 'جمله با «' + tokensOf(item.en)[0] + '» شروع می‌شود.';
    } else if (s.mode === 'reorder') {
      s.revealed = s.attempts >= 2;
      s.hint = s.attempts === 1 ? 'جمله با «' + tokensOf(item.en)[0] + '» شروع می‌شود. اول کلمه‌هایی را بچین که با هم معنی می‌دهند.' : 'به معنی فارسی جمله دقت کن و از اول بچین.';
      s.diff = '';
    } else if (s.mode === 'choose') {
      s.revealed = false; s.diff = '';
      s.hint = 'به معنی جمله و درست بودن فعل دقت کن.';
    }
    s.phase = 'hint'; s.draft = ''; EA.audio.no(); EA.render();
  }

  EA.actions['sent-token'] = function (d) {
    var s = EA.state.writing.sentSession; if (!s || s.phase !== 'input' || s.mode !== 'reorder') return;
    var ti = +d.ti; if (s.picked.some(function (p) { return p.ti === ti; })) return;
    var item = s.items[s.i]; s.picked.push({ ti: ti, t: item.tokens[ti].t, idx: item.tokens[ti].idx });
    if (s.picked.length === item.tokens.length) {
      var ok = s.picked.every(function (p, i) { return p.idx === i; });
      if (ok) sentSuccess(s, item); else sentWrong(s, item, null);
      return;
    }
    EA.audio.click(); EA.render();
  };
  EA.actions['sent-undo'] = function () {
    var s = EA.state.writing.sentSession; if (!s || s.phase !== 'input' || s.mode !== 'reorder') return;
    s.picked.pop(); EA.render();
  };
  EA.actions['sent-choose'] = function (d) {
    var s = EA.state.writing.sentSession; if (!s || s.phase !== 'input' || s.mode !== 'choose') return;
    var item = s.items[s.i]; var orig = +d.orig;
    if (s.wrongPicks.indexOf(orig) >= 0) return;
    if (orig === item.answer) { sentSuccess(s, item); return; }
    uniquePush(s.wrongPicks, orig); sentWrong(s, item, null);
  };
  EA.actions['sent-bank'] = function (d) {
    var s = EA.state.writing.sentSession; if (!s || s.phase !== 'input' || s.mode !== 'picture') return;
    if (s.pickedWords.length >= 14) return;
    s.pickedWords.push(d.word); EA.audio.click(); EA.render();
  };
  EA.actions['sent-pic-remove'] = function (d) {
    var s = EA.state.writing.sentSession; if (!s || s.phase !== 'input' || s.mode !== 'picture') return;
    var pos = +d.pos; if (pos < 0 || pos >= s.pickedWords.length) return;
    s.pickedWords.splice(pos, 1); EA.audio.click(); EA.render();
  };
  EA.actions['sent-fill-place'] = function (d) {
    var s = EA.state.writing.sentSession; if (!s || s.phase !== 'input' || s.mode !== 'fill') return;
    if (placeLetter(s, 'letters', 'slots', 'bankUsed', 'locked', +d.tile) == null) return;
    EA.audio.click();
    var item = s.items[s.i];
    if (s.slots.indexOf(null) < 0) {
      var val = clean(s.slots.join(''));
      if (val === clean(item.answer)) sentSuccess(s, item); else sentWrong(s, item, s.slots.join(''));
    } else EA.render();
  };
  EA.actions['sent-fill-unplace'] = function (d) {
    var s = EA.state.writing.sentSession; if (!s || s.phase !== 'input' || s.mode !== 'fill') return;
    if (unplaceLetter(s, 'letters', 'slots', 'bankUsed', 'locked', +d.slot)) { EA.audio.click(); EA.render(); }
  };
  EA.actions['sent-hide'] = function () {
    var s = EA.state.writing.sentSession; if (!s || s.phase !== 'input' || s.mode !== 'copy') return;
    s.hidden = true; EA.audio.click(); EA.render();
  };
  EA.actions['sent-show'] = function () {
    var s = EA.state.writing.sentSession; if (!s || s.phase !== 'input' || s.mode !== 'copy') return;
    s.hidden = false; s.firstTry = false; EA.render();
  };
  EA.actions['sent-build-pick'] = function (d) {
    var s = EA.state.writing.sentSession; if (!s || s.phase !== 'input' || (s.mode !== 'copy' && s.mode !== 'listen')) return;
    var ti = +d.tile; if (s.buildUsed[ti]) return;
    s.buildUsed[ti] = true; s.buildPicked.push(ti); EA.audio.click();
    if (s.buildPicked.length === s.buildTiles.length) {
      var item = s.items[s.i];
      var raw = s.buildPicked.map(function (i) { return s.buildTiles[i]; }).join(' ');
      var target = s.mode === 'copy' ? item.text : item.en;
      if (normSent(raw) === normSent(target)) sentSuccess(s, item);
      else sentWrong(s, item, raw);
    } else EA.render();
  };
  EA.actions['sent-build-unplace'] = function (d) {
    var s = EA.state.writing.sentSession; if (!s || s.phase !== 'input' || (s.mode !== 'copy' && s.mode !== 'listen')) return;
    var pos = +d.pos; if (pos < 0 || pos >= s.buildPicked.length) return;
    s.buildUsed[s.buildPicked[pos]] = false; s.buildPicked.splice(pos, 1); EA.render();
  };
  EA.actions['sent-build-undo'] = function () {
    var s = EA.state.writing.sentSession; if (!s || s.phase !== 'input' || (s.mode !== 'copy' && s.mode !== 'listen') || !s.buildPicked.length) return;
    s.buildUsed[s.buildPicked.pop()] = false; EA.render();
  };
  EA.actions['sent-hint'] = function () {
    var s = EA.state.writing.sentSession; if (!s || s.phase !== 'input') return;
    s.firstTry = false;
    if (s.mode === 'fill') {
      var max = Math.max(0, s.items[s.i].answer.length - 1);
      if ((s.hintLevel || 0) >= max) { EA.ui.toast('بیشترین راهنما را دادی. حالا بقیه حروف را خودت بچین. ✍️', 'info', 2200); return; }
      s.hintLevel = Math.min(max, (s.hintLevel || 0) + 1);
      setupFillTiles(s, s.items[s.i]);
      EA.audio.click();
    } else {
      if (s.mode === 'copy') s.hidden = true;
      s.hintLevel = Math.max(1, s.hintLevel || 0);
    }
    EA.render();
  };
  EA.actions['sent-submit'] = function () {
    var s = EA.state.writing.sentSession; if (!s || s.phase !== 'input' || s.mode !== 'picture') return;
    var item = s.items[s.i];
    var raw = s.pickedWords.join(' ');
    if (!raw.trim()) { EA.ui.toast('اول با کلمه‌های پایین یک جمله بساز. ✍️', 'warn', 1800); return; }
    var ok = item.accepts.some(function (a) { return normSent(a) === normSent(raw); });
    if (ok) sentSuccess(s, item); else sentWrong(s, item, raw);
  };
  EA.actions['sent-play'] = function (d, el) {
    var s = EA.state.writing.sentSession; if (!s) return;
    var item = s.items[s.i]; if (!item) return;
    var target = sentTarget(item, s.mode === 'reorder' ? 'reorder' : (s.mode === 'copy' ? 'copy' : s.mode));
    if (s.mode === 'fill') target = item.before + ' ' + item.answer + ' ' + item.after;
    if (!EA.audio.enabled()) { EA.ui.toast('🔇 صدا خاموش است. با دکمه 🔊 روشنش کن.', 'warn'); return; }
    var slow = d && d.slow === '1' || (el && el.textContent.indexOf('آهسته') >= 0);
    EA.audio.speak(target, { rate: slow ? 0.55 : EA.audio.currentRate() });
  };
  EA.actions['sent-retry'] = function () {
    var s = EA.state.writing.sentSession; if (!s) return;
    var att = s.attempts, hl = s.hintLevel, wp = s.wrongPicks.slice(), wasHidden = s.hidden;
    resetSentItem(s);
    s.attempts = att; s.wrongPicks = wp;
    if (s.mode === 'fill') {
      s.hintLevel = Math.min(Math.max(0, s.items[s.i].answer.length - 1), hl);
      setupFillTiles(s, s.items[s.i]);
    } else s.hintLevel = hl > 0 ? 1 : 0;
    if (s.mode === 'copy') s.hidden = wasHidden && att < 3;
    if (s.mode === 'choose') s.revealed = false;
    EA.render();
  };
  EA.actions['sent-skip'] = function () {
    var s = EA.state.writing.sentSession; if (!s) return;
    s.results.push(false); sentAdvance(s);
  };
  EA.actions['sent-next'] = function () { var s = EA.state.writing.sentSession; if (s) sentAdvance(s); };
  function sentAdvance(s) {
    s.i++;
    if (s.i >= s.items.length) { s.done = true; s.justFinished = true; EA.render(); EA.ui.celebrate([], { always: true }); return; }
    resetSentItem(s); EA.render();
  }
  function sentenceResult(s) {
    var total = s.items.length, first = s.results.filter(Boolean).length, p = total ? Math.round(first / total * 100) : 0;
    var stars = p >= 80 ? 3 : p >= 50 ? 2 : 1;
    return '<div class="result-card card"><div class="result-emoji">' + (stars === 3 ? '🏆' : stars === 2 ? '🎖️' : '💪') + '</div><h2>' + (stars === 3 ? 'عالی! جمله‌ها را قشنگ ساختی!' : stars === 2 ? 'خیلی خوب بود! 🎉' : 'خوب بود؛ یک بار دیگر تمرین کن!') + '</h2><div class="result-score">' + first + ' از ' + total + ' تمرین از تلاش اول درست <span>(' + p + '٪)</span></div><div class="result-stars">' + EA.ui.starsText(stars) + '</div><div class="modal-actions"><button type="button" class="btn btn-primary btn-large" data-act="sent-again">🔄 یک دور دیگر</button><button type="button" class="btn btn-ghost" data-act="nav" data-route="/writing/sentences">بازگشت به کارگاه جمله</button></div></div>';
  }
  EA.actions['sent-again'] = function () { EA.state.writing.sentSession = null; EA.render(); };

  /* ============================================================
     STAGE 5 — CREATIVE WRITING
  ============================================================ */
  var DICT = null;
  function spellingDict() {
    if (DICT) return DICT;
    var d = {};
    var common = 'a an the i am is are was were be been being have has had do does did my your his her its our their we you they he she it this that these those and but or so because in on at to from with for of by up down out off over under near next there here where what who when why how can could will would should must may not no yes very too also like likes liked love loves loved play plays played playing go goes went gone going see sees saw seen seeing eat eats ate eaten eating drink drinks drank drunk drinking sleep sleeps slept sleeping run runs ran running jump jumps jumped jumping sit sits sat sitting read reads reading write writes wrote written writing draw draws drew drawn drawing sing sings sang sung singing make makes made making take takes took taken taking give gives gave given giving come comes came coming get gets got gotten getting look looks looked looking want wants wanted wanting need needs needed needing know knows knew known knowing think thinks thought thinking say says said saying tell tells told telling find finds found finding help helps helped helping walk walks walked walking talk talks talked talking live lives lived living open opens opened opening close closes closed closing start starts started starting stop stops stopped stopping big small good nice new old happy sad fun funny day days night time one two three four five six seven eight nine ten mother father mom dad sister brother family friend friends home house school class teacher student book books cat cats dog dogs bird birds fish fish tree trees flower flowers sun moon star stars water milk food apple apples banana oranges orange car cars bus ball balls doll robot robots robot\'s dragon dragons monster monsters animal animals people person boy boys girl girls man men woman women child children baby babies pet pets toy toys game games name names year years week weeks morning evening today tomorrow yesterday always never sometimes really just only again back still well much many some any every each other another such own same than then them him me us'.split(/\s+/);
    common.forEach(function (w) { d[w] = 1; });
    (EA.DATA.wordBank || []).forEach(function (x) {
      var w = x.w; d[w] = 1;
      if (!/[^aeiou]y$/.test(w)) { d[w + 's'] = 1; d[w + 'es'] = 1; } else { d[w.slice(0, -1) + 'ies'] = 1; }
      if (w.endsWith('e')) { d[w + 'd'] = 1; d[w.slice(0, -1) + 'ing'] = 1; } else { d[w + 'ed'] = 1; d[w + 'ing'] = 1; }
    });
    'running swimming sitting stopping getting putting coming making having riding writing dancing taking giving loving living moving using hiding smiling cooking looking playing going doing saying eating drinking sleeping reading drawing singing jumping walking talking helping wanting needing finding thinking telling knowing seeing feeling showing growing starting opening closing riding flying crying trying carrying studying'.split(/\s+/).forEach(function (w) { d[w] = 1; });
    "i'm it's that's don't can't let's i'll i've you're we're they're he's she's there's what's isn't aren't wasn't weren't doesn't didn't won't couldn't wouldn't shouldn't".split(/\s+/).forEach(function (w) { d[w] = 1; });
    DICT = d; return d;
  }
  function analyzeCreative(text, prompt) {
    var raw = String(text || '').replace(/\r/g, '');
    var trimmed = raw.trim();
    var wl = EA.ui.words(trimmed);
    var mustFix = [], tips = [], praise = [];
    if (wl.length < 3) mustFix.push('حداقل سه کلمه بنویس تا یک جمله کامل شود. می‌توانی از جمله‌های کمکی شروع کنی.');
    var segs = trimmed.match(/[^.!?]+[.!?]*/g) || [];
    var sentences = segs.map(function (x) { return x.trim(); }).filter(Boolean);
    if (trimmed && !sentences.length) sentences = [trimmed];
    sentences.forEach(function (sent, i) {
      var first = sent.match(/[A-Za-z]/);
      var body = sent.replace(/[”"’']+$/g, '');
      if (first && first[0] === first[0].toLowerCase()) mustFix.push('جمله ' + (i + 1) + ' باید با حرف بزرگ شروع شود. حرف اولش را بزرگ بنویس: «' + first[0].toUpperCase() + '».');
      var last = body[body.length - 1] || '';
      if (!/[.!?]/.test(last)) mustFix.push('آخر جمله ' + (i + 1) + ' علامت بگذار: نقطه (.) یا علامت سؤال (؟/?).');
    });
    if (/\bi\b/.test(raw)) tips.push('ضمیر «من» در انگلیسی همیشه با I بزرگ نوشته می‌شود: I am, I like, I have.');
    if (/ {2,}/.test(raw)) tips.push('بین کلمه‌ها فقط یک فاصله بگذار.');
    if (/[,.!?][A-Za-z]/.test(raw)) tips.push('بعد از علامت جمله (نقطه، ویرگول یا علامت سؤال) یک فاصله بگذار.');
    var dict = spellingDict();
    var toks = raw.match(/[A-Za-z]+(?:['’][A-Za-z]+)?/g) || [];
    var unknown = [];
    toks.forEach(function (tok) {
      var w = tok.toLowerCase().replace(/[’‘]/g, "'");
      if (w.length === 1 && w !== 'a' && w !== 'i') return;
      if (!dict[w]) uniquePush(unknown, tok);
    });
    if (unknown.length) tips.push('املای این کلمه‌ها را با دقت بررسی کن: ' + unknown.slice(0, 5).map(function (w) { return '«' + w + '»'; }).join('، ') + (unknown.length > 5 ? ' و…' : '') + '. شاید یکی از حروف کم یا زیاد باشد.');
    if (prompt.keywords && prompt.keywords.length) {
      var low = ' ' + raw.toLowerCase() + ' ';
      var used = prompt.keywords.filter(function (k) { return low.indexOf(k.toLowerCase()) >= 0; });
      if (used.length) praise.push('کلمه‌های موضوع را به کار بردی: ' + used.slice(0, 4).join(', ') + '.');
      else tips.push('سعی کن یکی از کلمه‌های موضوع را هم در نوشته‌ات بیاوری؛ مثلاً: ' + prompt.keywords[0] + '.');
    }
    if (sentences.length >= 2) praise.push('نوشته‌ات ' + sentences.length + ' جمله دارد؛ عالی است!');
    if (wl.length >= 12) praise.push('چه نوشته‌ای مفصل! ' + wl.length + ' کلمه نوشتی.');
    if (raw && raw[0] && /[A-Z]/.test(raw.trim()[0])) praise.push('جمله اول را با حرف بزرگ شروع کرده‌ای. 👏');
    return { wordCount: wl.length, sentenceCount: sentences.length, mustFix: mustFix, tips: tips, praise: praise, unknown: unknown, ready: mustFix.length === 0 && wl.length >= 3 };
  }

  function renderCreativeHome() {
    var st = EA.store.getState();
    var done = EA.store.countKeys(st.writing.creative);
    var h = backBtn('/writing', 'نوشتن');
    h += '<div class="section-heading"><div><span class="section-kicker">🌟 مرحله ۵</span><h3>نوشتن خلاق</h3></div><span class="level-count">' + done + ' متن ثبت‌شده</span></div>';
    h += '<p class="lead-fa">یک موضوع انتخاب کن و از خودت بنویس. در شروع، جمله‌های کمکی به تو کمک می‌کنند. هرچه بیشتر بنویسی، کمک‌ها کمتر می‌شوند تا در آخر خودت یک داستان کوتاه بسازی. نوشته‌ات را بررسی می‌کنیم و خطاها را خودت اصلاح می‌کنی.</p>';
    h += '<div class="creative-grid">';
    EA.DATA.creativePrompts.forEach(function (p) {
      var d = st.writing.creative[p.id];
      h += '<button type="button" class="creative-card card' + (d ? ' done' : '') + '" data-act="nav" data-route="/writing/creative/' + p.id + '"><span class="creative-emoji">' + p.emoji + '</span><span class="creative-info"><b>' + EA.ui.esc(p.titleFa) + '</b><small>«' + EA.ui.esc(p.titleEn) + '»</small>' + (d ? '<i class="tag-done">✓ ' + d.words + ' کلمه نوشته‌ای</i>' : '') + '</span></button>';
    });
    h += '</div>';
    return h;
  }

  function creativeState(id) {
    var cs = EA.state.writing.creativeState;
    if (!cs || cs.promptId !== id) { cs = { promptId: id, draft: '', feedback: null, submitted: false }; EA.state.writing.creativeState = cs; }
    return cs;
  }
  function renderCreative(id) {
    var p = EA.DATA.creativePrompts.find(function (x) { return x.id === id; });
    if (!p) return '<div class="empty-state">موضوع پیدا نشد. <button type="button" class="btn btn-primary" data-act="nav" data-route="/writing/creative">بازگشت</button></div>';
    var cs = creativeState(id);
    var doneCount = EA.store.countKeys(EA.store.getState().writing.creative);
    var starterCount = doneCount === 0 ? 5 : doneCount <= 1 ? 3 : doneCount <= 3 ? 2 : doneCount <= 5 ? 1 : 0;
    var starters = p.starters.slice(0, starterCount);
    var bank = p.keywords.slice(0, 6);
    var h = backBtn('/writing/creative', 'همه موضوع‌ها');
    h += '<div class="creative-head card"><div class="creative-big">' + p.emoji + '</div><div><span class="section-kicker">🌟 نوشتن خلاق</span><h2 class="en" dir="ltr">' + EA.ui.esc(p.titleEn) + '</h2><p class="fa">' + EA.ui.esc(p.titleFa) + '</p></div></div>';
    h += '<div class="creative-editor card">';
    if (starters.length) {
      h += '<div class="starter-box"><b>🌱 جمله‌های کمکی برای شروع (روی هر کدام بزن تا به نوشته‌ات اضافه شود):</b><div class="starter-list">' + starters.map(function (st) { return '<button type="button" class="starter-btn en" dir="ltr" data-act="creative-insert" data-text="' + EA.ui.attr(st) + '">' + EA.ui.esc(st) + '</button>'; }).join('') + '</div></div>';
    } else h += '<div class="starter-box no-help"><b>🚀 حالا نوبت خودت است!</b><span class="fa">بدون جمله کمکی شروع کن: اول شخصیت و مکان را بگو، بعد یک مشکل بساز و در آخر حلش کن.</span></div>';
    if (bank.length) h += '<div class="word-bank-row"><span class="fa">کلمه‌های کمک:</span>' + bank.map(function (w) { return '<button type="button" class="word-chip en" dir="ltr" data-act="creative-insert" data-text="' + EA.ui.attr(w) + '">' + EA.ui.esc(w) + '</button>'; }).join('') + '</div>';
    h += '<textarea class="input en creative-textarea" dir="ltr" lang="en" rows="6" spellcheck="false" autocomplete="off" placeholder="Start writing here…" data-creative-input>' + EA.ui.esc(cs.draft) + '</textarea>';
    h += '<div class="editor-meta"><span data-word-count>کلمه‌ها: ' + EA.ui.words(cs.draft).length + '</span><span>جمله‌ها: ' + (cs.draft.trim() ? (cs.draft.match(/[^.!?]+[.!?]*/g) || []).filter(function (x) { return x.trim(); }).length : 0) + '</span>' + (cs.submitted ? '<span class="saved-tag">✓ ثبت شده</span>' : '') + '</div>';
    h += '<div class="editor-actions"><button type="button" class="btn btn-primary btn-large" data-act="creative-check">🔎 بررسی نوشته‌ام</button><button type="button" class="btn btn-success btn-large" data-act="creative-submit">✅ ثبت نهایی</button>' + (cs.draft.trim() ? '<button type="button" class="btn btn-soft" data-act="say" data-text="' + EA.ui.attr(cs.draft) + '">🔊 بخوان برایم</button>' : '') + '<button type="button" class="btn btn-ghost" data-act="creative-clear">🧹 پاک کردن</button></div>';
    if (cs.feedback) h += renderCreativeFeedback(cs.feedback, cs.submitted);
    else h += '<p class="fa small-note">وقتی نوشتی، روی «بررسی نوشته‌ام» بزن. برنامه املای کلمه‌ها، حرف بزرگ اول جمله و علامت آخر جمله را بررسی می‌کند و به تو راهنمایی می‌دهد تا خودت اصلاح کنی.</p>';
    h += '</div>';
    return h;
  }
  function renderCreativeFeedback(fb, submitted) {
    var h = '<div class="creative-feedback" data-creative-feedback>';
    if (submitted) h += '<div class="fb-banner good">🎉 آفرین! نوشته‌ات ثبت شد. ' + fb.wordCount + ' کلمه در ' + fb.sentenceCount + ' جمله.</div>';
    else if (fb.ready) h += '<div class="fb-banner good">✅ نوشته‌ات آماده است! حالا روی «ثبت نهایی» بزن.</div>';
    else h += '<div class="fb-banner warn">✏️ چند مورد را خودت اصلاح کن، بعد دوباره بررسی کن.</div>';
    if (fb.mustFix.length) h += '<div class="fb-block bad"><b>این‌ها را خودت اصلاح کن:</b><ul>' + fb.mustFix.map(function (x) { return '<li>' + EA.ui.esc(x) + '</li>'; }).join('') + '</ul></div>';
    if (fb.tips.length) h += '<div class="fb-block warn"><b>راهنمای بهتر شدن:</b><ul>' + fb.tips.map(function (x) { return '<li>' + EA.ui.esc(x) + '</li>'; }).join('') + '</ul></div>';
    if (fb.praise.length) h += '<div class="fb-block good"><b>نکته‌های خوب نوشته‌ات:</b><ul>' + fb.praise.map(function (x) { return '<li>' + EA.ui.esc(x) + '</li>'; }).join('') + '</ul></div>';
    h += '<p class="fa small-note">اصلاح کردن بخشی از نوشتن است. لازم نیست نوشته‌ات مثل بزرگ‌ترها بی‌نقص باشد؛ مهم این است که خودت خطا را ببینی و درست کنی.</p></div>';
    return h;
  }
  EA.actions['creative-insert'] = function (d) {
    var cs = EA.state.writing.creativeState; if (!cs) return;
    var cur = cs.draft || '';
    var txt = d.text;
    if (cur && !/\s$/.test(cur)) cur += ' ';
    cs.draft = cur + txt + (/[.!?]$/.test(txt) ? ' ' : ' ');
    cs.feedback = null; cs.submitted = false;
    EA.render();
  };
  EA.actions['creative-clear'] = function () {
    var cs = EA.state.writing.creativeState; if (!cs) return;
    cs.draft = ''; cs.feedback = null; cs.submitted = false; EA.render();
  };
  EA.actions['creative-check'] = function () {
    var cs = EA.state.writing.creativeState; if (!cs) return;
    var ta = document.querySelector('[data-creative-input]'); if (ta) cs.draft = ta.value;
    var p = EA.DATA.creativePrompts.find(function (x) { return x.id === cs.promptId; });
    cs.feedback = analyzeCreative(cs.draft, p);
    EA.audio.click(); EA.render();
    setTimeout(function () { var el = document.querySelector('[data-creative-feedback]'); if (el) { try { el.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) { /* ignore */ } } }, 60);
  };
  EA.actions['creative-submit'] = function () {
    var cs = EA.state.writing.creativeState; if (!cs) return;
    var ta = document.querySelector('[data-creative-input]'); if (ta) cs.draft = ta.value;
    var p = EA.DATA.creativePrompts.find(function (x) { return x.id === cs.promptId; });
    var fb = analyzeCreative(cs.draft, p); cs.feedback = fb;
    if (!fb.ready) {
      EA.audio.no(); EA.render();
      EA.ui.toast('اول موردهای مشخص‌شده را خودت اصلاح کن، بعد دوباره ثبت کن. ✍️', 'warn', 3600);
      setTimeout(function () { var el = document.querySelector('[data-creative-feedback]'); if (el) { try { el.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) { /* ignore */ } } }, 60);
      return;
    }
    var newly = EA.store.recordCreative(cs.promptId, cs.draft.trim(), fb.wordCount, 1);
    cs.submitted = true;
    EA.audio.ok(); EA.render();
    EA.ui.celebrate(newly, { always: true });
    if (!newly || !newly.length) EA.ui.toast('✅ نوشته‌ات دوباره ثبت شد.(' + fb.wordCount + ' کلمه)', 'ok', 2400);
  };

  /* ============================================================
     VIEW + MOUNT
  ============================================================ */
  function bindEnter(selector, actionName) {
    var el = document.querySelector(selector);
    if (!el) return;
    el.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); EA.actions[actionName]({}); }
    });
  }

  function mount(params, query) {
    var a = params[0] || '', b = params[1] || '';
    if (a === 'letters' && b) {
      mountTrace(b);
      return;
    }
    if (a === 'words' && b === 'play') {
      var ws = EA.state.writing.wordSession; if (!ws) return;
      if (ws.phase === 'look' && ws.mode === 'cover') {
        var left = 5;
        var countEl = document.querySelector('[data-cover-count]');
        var tick = setInterval(function () { left--; if (countEl) countEl.textContent = left > 0 ? 'تا پنهان شدن: ' + left + ' ثانیه' : 'کلمه پنهان شد!'; }, 1000);
        var tm = setTimeout(function () {
          clearInterval(tick);
          var curS = EA.state.writing.wordSession;
          if (curS === ws && curS.phase === 'look' && curS.mode === 'cover') { curS.phase = 'input'; EA.render(); }
        }, 5000);
        pushCleanup(function () { clearTimeout(tm); clearInterval(tick); });
      }
      return;
    }
    if (a === 'creative' && b) {
      var cs = creativeState(b);
      var ta = document.querySelector('[data-creative-input]');
      if (ta) {
        ta.addEventListener('input', function () {
          cs.draft = ta.value;
          var wc = document.querySelector('[data-word-count]');
          if (wc) wc.textContent = 'کلمه‌ها: ' + EA.ui.words(ta.value).length;
          if (cs.submitted) cs.submitted = false;
        });
      }
      return;
    }
  }

  EA.views.writing = {
    render: function (params, query) {
      var a = params[0] || '', b = params[1] || '';
      if (!a) return renderHome();
      if (a === 'letters') return b ? renderLetter(b) : renderLetters();
      if (a === 'words') return b === 'play' ? renderWordPlay(query || {}) : renderWordHome();
      if (a === 'dictation') return renderDictation(query || {});
      if (a === 'sentences') return b ? renderSentencePlay(b, query || {}) : renderSentenceHome();
      if (a === 'creative') return b ? renderCreative(b) : renderCreativeHome();
      return renderHome();
    },
    mount: mount
  };
})();


/* ==== assets/js/views/spelling.js ==== */
/* بخش املا و واژگان: دفترچه کلمات اشتباه، مرور فاصله‌دار، آزمون و الگوها */
(function () {
  'use strict';
  window.EA = window.EA || {};
  EA.views = EA.views || {};
  EA.actions = EA.actions || {};
  EA.state = EA.state || {};

  function info(w) {
    return EA.DATA.wordIndex[w] || { w: w, fa: '', e: '📝' };
  }
  function back(route, label) { return '<div class="crumb-row"><button type="button" class="btn btn-ghost btn-small" data-act="nav" data-route="' + route + '">← ' + label + '</button></div>'; }
  function dueLabel(e) {
    var t = EA.store.today();
    if (e.due <= t) return 'امروز';
    return e.due;
  }
  function wordRow(e, opts) {
    opts = opts || {};
    var wi = info(e.w);
    var h = '<div class="spell-row">';
    h += '<span class="spell-emoji">' + (wi.e || '📝') + '</span>';
    h += '<span class="spell-word"><b class="en" dir="ltr">' + EA.ui.esc(e.w) + '</b><small class="fa">' + EA.ui.esc(wi.fa || '') + '</small></span>';
    h += '<span class="spell-stats">';
    if (opts.showWrong !== false) h += '<i class="spell-badge bad">✗ ' + e.wrong + ' اشتباه</i>';
    if (opts.showMastered) h += '<i class="spell-badge good">✓ یاد گرفته‌شده</i>';
    else if (e.streak) h += '<i class="spell-badge ok">' + e.streak + ' بار درست پشت سر هم</i>';
    if (!opts.showMastered) h += '<i class="spell-badge">📅 مرور: ' + dueLabel(e) + '</i>';
    h += '</span>';
    h += '<span class="spell-actions"><button type="button" class="icon-btn speak" data-act="say" data-text="' + EA.ui.attr(e.w) + '" aria-label="پخش ' + EA.ui.attr(e.w) + '">🔊</button><button type="button" class="btn btn-small btn-soft" data-act="nav" data-route="/writing/dictation?src=words&words=' + encodeURIComponent(e.w) + '">✍️ تمرین</button></span>';
    h += '</div>';
    return h;
  }

  function renderHub() {
    var st = EA.store.getState();
    var due = EA.store.dueWords(), wrong = EA.store.wrongWords(), mastered = EA.store.masteredWords(), forgotten = EA.store.forgottenWords();
    var vocabCount = EA.DATA.vocab.reduce(function (a, t) { return a + t.words.length; }, 0);
    var h = '';
    h += '<div class="page-hero card" style="--hero-color:#2A9D8F;--hero-soft:#E4F5F1"><div><span class="section-kicker">📕 املا</span><h2>کلمه‌ها را درست بنویس</h2><p>هر روز یک تمرین کوتاه. هر کلمه‌ای را که اشتباه بنویسی، خودکار در دفترچه اشتباه‌ها می‌ماند تا دوباره تمرینش کنی.</p><div class="hero-actions"><button type="button" class="btn btn-primary btn-large" data-act="nav" data-route="/writing/dictation?src=' + (due.length ? 'due' : 'daily') + '">' + (due.length ? '🔁 مرور امروز (' + due.length + ' کلمه)' : '✍️ شروع دیکته تازه') + '</button></div></div><div class="hero-guide small" aria-hidden="true"><div class="owl-bubble">اول دیکته بزن، بعد اشتباه‌ها را مرور کن!</div><div class="owl-big">🦉</div></div></div>';

    h += '<div class="spell-stats">';
    h += '<div class="spell-stat"><b>' + due.length + '</b><small>آماده مرور</small></div>';
    h += '<div class="spell-stat"><b>' + wrong.length + '</b><small>در دفترچه اشتباه</small></div>';
    h += '<div class="spell-stat"><b>' + mastered.length + '</b><small>یاد گرفته‌شده</small></div>';
    h += '</div>';

    h += '<section class="section-block spell-steps"><div class="section-heading"><div><span class="section-kicker">راهنمای امروز</span><h3>از کجا شروع کنم؟</h3></div></div><div class="spell-steps-list">';
    if (due.length) {
      h += '<div class="spell-step card"><span class="step-num">۱</span><div class="step-body"><b>مرور امروز</b><small>' + due.length + ' کلمه آماده است. با هم مرورشان کن.</small></div><button type="button" class="btn btn-primary btn-small" data-act="nav" data-route="/writing/dictation?src=due">شروع</button></div>';
    } else {
      h += '<div class="spell-step card"><span class="step-num">۱</span><div class="step-body"><b>مرور امروز</b><small>الان کلمه‌ای برای مرور نداری. اول یک دیکته تازه بزن.</small></div><button type="button" class="btn btn-primary btn-small" data-act="nav" data-route="/writing/dictation?src=daily">دیکته تازه</button></div>';
    }
    h += '<div class="spell-step card"><span class="step-num">۲</span><div class="step-body"><b>دیکته تازه</b><small>۱۲ کلمه از کلمه‌های پرکاربرد زندگی را می‌شنوی و می‌نویسی.</small></div><button type="button" class="btn btn-soft btn-small" data-act="nav" data-route="/writing/dictation?src=daily">شروع</button></div>';
    h += '<div class="spell-step card"><span class="step-num">۳</span><div class="step-body"><b>دفترچه اشتباه‌ها</b><small>' + (wrong.length ? wrong.length + ' کلمه اینجاست. فقط همین‌ها را تمرین کن.' : 'هنوز خالی است. هر کلمه‌ای را اشتباه بنویسی، اینجا می‌آید.') + '</small></div>' + (wrong.length ? '<button type="button" class="btn btn-soft btn-small" data-act="nav" data-route="/spelling/wrong">دیدن</button>' : '') + '</div>';
    h += '<div class="spell-step card"><span class="step-num">۴</span><div class="step-body"><b>آزمون دوره‌ای</b><small>۱۲ کلمه؛ ببین بعد از چند روز چه چیزهایی یادت مانده. بهترین نتیجه: ' + (st.spelling.examBest || 0) + '٪</small></div><button type="button" class="btn btn-soft btn-small" data-act="nav" data-route="/spelling/test">شروع</button></div>';
    h += '</div></section>';

    h += '<section class="section-block"><div class="section-heading"><div><span class="section-kicker">تمرین‌های بیشتر</span><h3>بیشتر تمرین کن</h3></div></div><div class="spell-more-links">';
    h += '<button type="button" class="spell-link card" data-act="nav" data-route="/spelling/confused"><span>👯 کلمه‌های شبیه هم</span><small>' + EA.DATA.confusedWords.length + ' جمله</small></button>';
    h += '<button type="button" class="spell-link card" data-act="nav" data-route="/spelling/patterns"><span>🧩 الگوهای املایی</span><small>' + EA.DATA.spellingPatterns.length + ' الگو</small></button>';
    h += '<button type="button" class="spell-link card" data-act="nav" data-route="/spelling/mastered"><span>🏅 یادگرفته‌ها</span><small>' + mastered.length + ' کلمه</small></button>';
    h += '<button type="button" class="spell-link card" data-act="nav" data-route="/spelling/forgotten"><span>🧠 فراموش‌شده‌ها</span><small>' + forgotten.length + ' کلمه</small></button>';
    h += '<button type="button" class="spell-link card" data-act="nav" data-route="/vocab"><span>🧠 بانک واژگان</span><small>' + vocabCount + ' کلمه</small></button>';
    h += '</div></section>';
    return h;
  }

  function listPage(kind) {
    var h = back('/spelling', 'املا');
    if (kind === 'wrong') {
      var wrong = EA.store.wrongWords();
      h += '<div class="section-heading"><div><span class="section-kicker">📕 دفترچه کلمات اشتباه</span><h3>کلمه‌هایی که باید بیشتر تمرین شوند</h3></div>' + (wrong.length ? '<button type="button" class="btn btn-primary" data-act="nav" data-route="/writing/dictation?src=wrong">✍️ تمرین همه</button>' : '') + '</div>';
      if (!wrong.length) h += '<div class="empty-state card"><div class="empty-emoji">🎉</div><b>هنوز هیچ کلمه اشتباهی نداری!</b><p class="fa">یک دیکته یا تمرین کلمه انجام بده. هر کلمه‌ای که اشتباه نوشتی، خودکار همین‌جا ذخیره می‌شود.</p><button type="button" class="btn btn-primary" data-act="nav" data-route="/writing/dictation?src=daily">🎧 شروع دیکته</button></div>';
      else {
        h += '<p class="lead-fa">این کلمه‌ها را اشتباه نوشته‌ای. روی «تمرین» هر کلمه بزن تا همان را جداگانه بنویسی، یا همه را با هم تمرین کن. کلمه‌ای که ۴ بار پشت سر هم درست نوشته شود، از این دفترچه بیرون می‌رود.</p>';
        h += '<div class="spell-list card">' + wrong.map(function (e) { return wordRow(e); }).join('') + '</div>';
      }
    } else if (kind === 'mastered') {
      var ms = EA.store.masteredWords();
      h += '<div class="section-heading"><div><span class="section-kicker">🏅 کلمه‌های یادگرفته‌شده</span><h3>کلمه‌هایی که خوب یاد گرفتی</h3></div><span class="level-count">' + ms.length + ' کلمه</span></div>';
      if (!ms.length) h += '<div class="empty-state card"><div class="empty-emoji">🌱</div><b>هنوز کلمه‌ای یادگرفته‌شده نشده.</b><p class="fa">هر کلمه ۴ بار درست نوشته شود، اینجا جایزه می‌گیرد. با مرور روزانه شروع کن.</p><button type="button" class="btn btn-primary" data-act="nav" data-route="/writing/dictation?src=daily">شروع تمرین</button></div>';
      else h += '<div class="spell-list card">' + ms.map(function (e) { return wordRow(e, { showMastered: true, showWrong: false }); }).join('') + '</div>';
    } else if (kind === 'forgotten') {
      var fs = EA.store.forgottenWords();
      h += '<div class="section-heading"><div><span class="section-kicker">🧠 کلمه‌های فراموش‌شده</span><h3>این کلمه‌ها را دوباره محکم کن</h3></div>' + (fs.length ? '<button type="button" class="btn btn-primary" data-act="nav" data-route="/writing/dictation?src=forgotten">تمرین همه</button>' : '') + '</div>';
      if (!fs.length) h += '<div class="empty-state card"><div class="empty-emoji">💪</div><b>فعلاً کلمه فراموش‌شده‌ای نداری.</b><p class="fa">اگر کلمه‌ای چند بار از یادت برود، اینجا نشان داده می‌شود تا دوباره تمرینش کنی.</p><button type="button" class="btn btn-primary" data-act="nav" data-route="/spelling">بازگشت به املا</button></div>';
      else h += '<p class="lead-fa">این کلمه‌ها را بیش از یک بار اشتباه نوشته‌ای یا از یاد برده‌ای. با هم تمرینشان کن.</p><div class="spell-list card">' + fs.map(function (e) { return wordRow(e); }).join('') + '</div>';
    } else if (kind === 'test') {
      var st = EA.store.getState();
      var wrong = EA.store.wrongWords();
      h += '<div class="result-card card test-intro"><div class="result-emoji">📝</div><h2>آزمون دوره‌ای املا</h2><p class="fa">در این آزمون ۱۲ کلمه می‌شنوی و می‌نویسی. اگر کلمه‌های سختی در دفترچه اشتباه داشته باشی، بیشترشان در آزمون می‌آیند. هر کلمه را می‌توانی چند بار بشنوی. نگران نباش؛ این آزمون برای این است که بفهمیم چه چیزی را باید بیشتر تمرین کنی.</p><div class="test-facts"><span>🎧 ۱۲ کلمه</span><span>🏅 بهترین نتیجه: ' + (st.spelling.examBest || 0) + '٪</span><span>📕 ' + wrong.length + ' کلمه در دفترچه اشتباه</span></div><div class="modal-actions"><button type="button" class="btn btn-primary btn-large" data-act="nav" data-route="/writing/dictation?src=exam">🚀 شروع آزمون</button><button type="button" class="btn btn-ghost" data-act="nav" data-route="/spelling">بازگشت</button></div><small class="fa small-note">آزمون را می‌توانی هر وقت خواستی تکرار کنی؛ نتیجه بهتر جایگزین قبلی می‌شود.</small></div>';
    }
    return h;
  }

  /* confused words quiz */
  function ensureQuiz() {
    var q = EA.state.spellingQuiz;
    if (q && !q.done) return q;
    var pool = EA.store.pickFresh(EA.DATA.confusedWords, 10, function (item) { return item.sentence; }, 'seenSentences').map(function (item) {
      var opts = EA.ui.shuffle([item.a, item.b]);
      return Object.assign({}, item, { opts: opts });
    });
    q = { pool: pool, i: 0, picked: [], attempts: 0, firstTry: true, answered: false, score: 0, results: [], newly: null, done: false, feedback: '' };
    EA.state.spellingQuiz = q;
    return q;
  }
  function renderConfused() {
    var q = ensureQuiz();
    var h = back('/spelling', 'املا');
    h += '<div class="session-top"><div><span class="section-kicker">👯 کلمه‌های شبیه هم</span><h3>کلمه درست را در جمله پیدا کن</h3></div><span class="session-count">' + Math.min(q.i + 1, q.pool.length) + ' از ' + q.pool.length + '</span></div>';
    if (q.done) {
      var stars = q.score >= q.pool.length - 1 ? 3 : q.score >= q.pool.length / 2 ? 2 : 1;
      h += '<div class="result-card card"><div class="result-emoji">' + (stars === 3 ? '🏆' : stars === 2 ? '🎖️' : '💪') + '</div><h2>' + (stars === 3 ? 'عالی! تفاوت کلمه‌ها را خوب تشخیص می‌دهی!' : 'خوب بود! این کلمه‌ها را دوباره مرور کن.') + '</h2><div class="result-score">' + q.score + ' از ' + q.pool.length + ' جمله از تلاش اول درست</div><div class="result-stars">' + EA.ui.starsText(stars) + '</div><div class="modal-actions"><button type="button" class="btn btn-primary btn-large" data-act="confused-again">🔄 یک دور دیگر</button><button type="button" class="btn btn-ghost" data-act="nav" data-route="/spelling">بازگشت به املا</button></div></div>';
      return h;
    }
    var it = q.pool[q.i];
    var parts = it.sentence.split('___');
    h += '<div class="bar session-bar"><i style="width:' + Math.round(q.i / q.pool.length * 100) + '%;background:#2A9D8F"></i></div>';
    h += '<div class="confused-card card"><span class="confused-kicker">جمله را بخوان و جای خالی را پر کن</span>';
    h += '<div class="confused-sentence en" dir="ltr">' + EA.ui.esc(parts[0]) + '<span class="blank-word">___</span>' + EA.ui.esc(parts[1] || '') + '</div>';
    h += '<div class="choose-options two">' + it.opts.map(function (op) {
      var cls = 'quiz-option en';
      if (q.answered && op === it.answer) cls += ' good';
      if (q.picked.indexOf(op) >= 0) cls += ' bad';
      return '<button type="button" class="' + cls + '" dir="ltr" data-act="confused-pick" data-choice="' + EA.ui.attr(op) + '"' + (q.answered || q.picked.indexOf(op) >= 0 ? ' disabled' : '') + '><b>' + EA.ui.esc(op) + '</b><small class="fa">' + EA.ui.esc(op === it.a ? it.faA : it.faB) + '</small></button>';
    }).join('') + '</div>';
    if (q.answered) {
      h += '<div class="comp-feedback good"><b>✅ درست است!</b> ' + EA.ui.esc(it.explain) + '</div>';
      h += '<div class="center-row"><button type="button" class="btn btn-primary btn-large" data-act="confused-next">' + (q.i + 1 >= q.pool.length ? 'دیدن نتیجه 🏁' : 'جمله بعدی ←') + '</button><button type="button" class="btn btn-ghost" data-act="say" data-text="' + EA.ui.attr(it.sentence.replace('___', it.answer)) + '">🔊 شنیدن جمله کامل</button></div>';
    } else if (q.picked.length) {
      h += '<div class="comp-feedback bad">این کلمه در این جمله درست نیست. به معنی جمله فکر کن و دوباره انتخاب کن. اگر خواستی، جمله را بشنو.</div><div class="center-row"><button type="button" class="btn btn-ghost" data-act="say" data-text="' + EA.ui.attr(it.sentence.replace('___', it.answer)) + '">🔊 شنیدن جمله</button></div>';
    }
    h += '</div>';
    return h;
  }
  EA.actions['confused-pick'] = function (d) {
    var q = EA.state.spellingQuiz; if (!q || q.done || q.answered) return;
    var it = q.pool[q.i]; var choice = d.choice;
    if (choice === it.answer) {
      q.answered = true;
      var firstTry = q.firstTry;
      if (firstTry) EA.store.recordSpelling(it.answer, true);
      if (firstTry) q.score++;
      q.results.push(firstTry);
      q.newly = EA.store.complete({ task: 'spelling', type: 'spelling', label: 'تفاوت کلمه‌های مشابه: ' + it.answer, stars: firstTry ? 2 : 1, icon: '👯' });
      EA.audio.ok(); EA.render(); EA.ui.celebrate(q.newly, { always: true, small: true });
    } else {
      if (q.picked.indexOf(choice) < 0) q.picked.push(choice);
      if (q.attempts === 0) { EA.store.recordSpelling(it.answer, false); }
      q.firstTry = false; q.attempts++; EA.audio.no(); EA.render();
    }
  };
  EA.actions['confused-next'] = function () {
    var q = EA.state.spellingQuiz; if (!q) return;
    q.i++;
    if (q.i >= q.pool.length) { q.done = true; EA.render(); EA.ui.celebrate([], { always: true, small: true }); return; }
    q.picked = []; q.attempts = 0; q.firstTry = true; q.answered = false; EA.render();
  };
  EA.actions['confused-again'] = function () { EA.state.spellingQuiz = null; EA.render(); };

  /* spelling patterns */
  function patternWords(p) { return p.examples.filter(function (w) { return !!EA.DATA.wordIndex[w]; }); }
  function renderPatterns() {
    var h = back('/spelling', 'املا');
    h += '<div class="section-heading"><div><span class="section-kicker">🧩 الگوهای املایی</span><h3>قاعده‌های نوشتن کلمه‌های انگلیسی</h3></div><span class="level-count">' + EA.DATA.spellingPatterns.length + ' الگو</span></div>';
    h += '<p class="lead-fa">بعضی صداها با چند حرف نوشته می‌شوند. وقتی الگو را بشناسی، نوشتن کلمه‌های جدید راحت‌تر می‌شود. روی هر الگو بزن تا قاعده، مثال‌ها و تمرین دیکته‌اش را ببینی.</p>';
    h += '<div class="pattern-grid big">';
    EA.DATA.spellingPatterns.forEach(function (p) {
      h += '<button type="button" class="pattern-card card" data-act="nav" data-route="/spelling/patterns/' + p.id + '"><b>' + EA.ui.esc(p.title) + '</b><small class="en" dir="ltr">' + EA.ui.esc(p.examples.slice(0, 5).join(' · ')) + '</small><span class="pattern-arrow">←</span></button>';
    });
    h += '</div>';
    return h;
  }
  function renderPattern(id) {
    var p = EA.DATA.spellingPatterns.find(function (x) { return x.id === id; });
    if (!p) return back('/spelling/patterns', 'الگوها') + '<div class="empty-state card">الگو پیدا نشد.</div>';
    var ws = patternWords(p);
    var h = back('/spelling/patterns', 'همه الگوها');
    h += '<div class="pattern-detail card"><span class="section-kicker">🧩 الگوی املایی</span><h2>' + EA.ui.esc(p.title) + '</h2><div class="p-rule fa"><b>قاعده:</b> ' + EA.ui.esc(p.rule) + '</div><div class="tip-box">👀 <b>دقت کن:</b> ' + EA.ui.esc(p.look) + '</div>';
    h += '<h4>کلمه‌های نمونه (برای شنیدن روی هر کدام بزن):</h4><div class="pattern-examples">' + p.examples.map(function (w) {
      var wi = info(w);
      return '<button type="button" class="pattern-word-btn" data-act="say" data-text="' + EA.ui.attr(w) + '"><span class="en" dir="ltr">' + EA.ui.esc(w) + '</span>' + (EA.DATA.wordIndex[w] ? '<small class="fa">' + EA.ui.esc(wi.fa || '') + '</small>' : '') + '<i>🔊</i></button>';
    }).join('') + '</div>';
    if (ws.length) h += '<div class="center-row"><button type="button" class="btn btn-primary btn-large" data-act="nav" data-route="/writing/dictation?src=words&words=' + encodeURIComponent(ws.slice(0, 12).join(',')) + '">🎧 دیکته این کلمه‌ها (' + Math.min(12, ws.length) + ' کلمه)</button><button type="button" class="btn btn-accent" data-act="nav" data-route="/spelling/patterns">الگوهای دیگر</button></div>';
    else h += '<p class="fa small-note">از این کلمه‌ها برای تمرین نوشتن استفاده کن: با انگشت روی هوا یا روی کاغذ بنویس و بلند بخوان.</p>';
    h += '</div>';
    var others = EA.DATA.spellingPatterns.filter(function (x) { return x.id !== id; }).slice(0, 5);
    h += '<div class="section-block"><h4 class="fa">الگوهای دیگر را هم ببین:</h4><div class="chip-row">' + others.map(function (o) { return '<button type="button" class="chip-btn" data-act="nav" data-route="/spelling/patterns/' + o.id + '">' + EA.ui.esc(o.title) + '</button>'; }).join('') + '</div></div>';
    return h;
  }

  EA.views.spelling = {
    render: function (params) {
      var a = params[0] || '', b = params[1] || '';
      if (!a) return renderHub();
      if (a === 'wrong' || a === 'mastered' || a === 'forgotten' || a === 'test') return listPage(a);
      if (a === 'confused') return renderConfused();
      if (a === 'patterns') return b ? renderPattern(b) : renderPatterns();
      return renderHub();
    }
  };
})();


/* ==== assets/js/views/vocab.js ==== */
/* بانک واژگان موضوعی: ۱۶ موضوع، کارت کلمه، مثال و تمرین تشخیص در متن */
(function () {
  'use strict';
  window.EA = window.EA || {};
  EA.views = EA.views || {};
  EA.actions = EA.actions || {};
  EA.state = EA.state || {};

  function cat(id) { return EA.DATA.vocab.find(function (c) { return c.id === id; }); }
  function back(route, label) { return '<div class="crumb-row"><button type="button" class="btn btn-ghost btn-small" data-act="nav" data-route="' + route + '">← ' + label + '</button></div>'; }
  function learnedCount(c) {
    var st = EA.store.getState();
    return c.words.filter(function (w) { return !!st.vocab.learned[w.w]; }).length;
  }
  function wordKnown(w) { return !!EA.store.getState().vocab.learned[w]; }

  function renderHome() {
    var total = 0, known = 0;
    EA.DATA.vocab.forEach(function (c) { total += c.words.length; known += learnedCount(c); });
    var h = '';
    h += '<div class="page-hero card" style="--hero-color:#7C6BE8;--hero-soft:#EFECFE"><div><span class="section-kicker">🧠 دایره لغات</span><h2>' + EA.DATA.vocab.length + ' موضوع، ' + total + ' کلمه برای کشف کردن</h2><p>برای هر کلمه: تصویر، معنی فارسی، تلفظ، جمله نمونه، تمرین نوشتن و پیدا کردن کلمه در جمله. کلمه‌ها را در داستان‌ها و تمرین‌ها هم دوباره می‌بینی.</p><div class="hero-actions"><button type="button" class="btn btn-primary btn-large" data-act="nav" data-route="/spelling">📕 رفتن به املا</button><button type="button" class="btn btn-ghost" data-act="nav" data-route="/stories">📚 کلمه‌ها را در داستان ببین</button></div></div><div class="hero-stat"><div class="ring" style="--p:' + (total ? Math.round(known / total * 100) : 0) + '"><span>' + known + '/' + total + '</span></div><small>کلمه یاد گرفته‌شده</small></div></div>';
    h += '<div class="vocab-grid">';
    EA.DATA.vocab.forEach(function (c) {
      var k = learnedCount(c), p = Math.round(k / c.words.length * 100);
      h += '<button type="button" class="vocab-cat card" style="--vc:' + c.color + ';--vsoft:' + (c.soft || '#F3F3F3') + '" data-act="nav" data-route="/vocab/' + c.id + '"><span class="vc-icon">' + c.icon + '</span><span class="vc-copy"><b>' + EA.ui.esc(c.fa) + '</b><small class="en" dir="ltr">' + EA.ui.esc(c.title) + '</small><span class="mini-progress"><span class="mini-progress-label"><span>' + k + ' از ' + c.words.length + ' کلمه</span><b>' + p + '٪</b></span><span class="bar"><i style="width:' + p + '%;background:' + c.color + '"></i></span></span></span><span class="mode-arrow">←</span></button>';
    });
    h += '</div>';
    return h;
  }

  function renderCat(id) {
    var c = cat(id);
    if (!c) return '<div class="empty-state card">موضوع پیدا نشد. <button type="button" class="btn btn-primary" data-act="nav" data-route="/vocab">بازگشت به واژگان</button></div>';
    var k = learnedCount(c);
    var h = back('/vocab', 'همه موضوع‌ها');
    h += '<div class="vocab-head card" style="--vc:' + c.color + ';--vsoft:' + (c.soft || '#F3F3F3') + '"><span class="vh-icon">' + c.icon + '</span><div><span class="section-kicker">موضوع واژگان</span><h2>' + EA.ui.esc(c.fa) + ' <small class="en" dir="ltr">' + EA.ui.esc(c.title) + '</small></h2><p class="fa">' + k + ' از ' + c.words.length + ' کلمه را یاد گرفته‌ای. روی هر کلمه بزن تا تلفظ، مثال و تمرین نوشتنش را ببینی.</p></div></div>';
    h += '<div class="word-card-grid">';
    c.words.forEach(function (w, i) {
      var known = wordKnown(w.w);
      h += '<button type="button" class="word-card card' + (known ? ' known' : '') + '" data-act="nav" data-route="/vocab/' + c.id + '/' + encodeURIComponent(w.w) + '"><span class="wc-emoji">' + w.e + '</span><b class="en" dir="ltr">' + EA.ui.esc(w.w) + '</b><small class="fa">' + EA.ui.esc(w.fa) + '</small><span class="wc-state">' + (known ? '✓ یاد گرفته شد' : 'ببین و یاد بگیر') + '</span></button>';
    });
    h += '</div>';
    h += '<div class="vocab-cat-actions"><button type="button" class="btn btn-primary" data-act="nav" data-route="/writing/words/play?mode=picture&src=vocab&cat=' + c.id + '">✍️ تمرین نوشتن کلمه‌های این موضوع</button><button type="button" class="btn btn-ghost" data-act="nav" data-route="/spelling">📕 دفترچه املا</button></div>';
    return h;
  }

  /* «کلمه را در جمله پیدا کن» */
  function ensureFind(c, idx) {
    var f = EA.state.vocabFind;
    var key = c.id + ':' + idx;
    if (!f || f.key !== key) {
      var words = c.words.map(function (x) { return x.w; });
      var others = EA.ui.shuffle(words.filter(function (x) { return x !== c.words[idx].w; })).slice(0, 2);
      f = { key: key, cat: c.id, idx: idx, word: c.words[idx].w, extras: others, wrong: [], solved: false, tried: [] };
      EA.state.vocabFind = f;
    }
    return f;
  }
  EA.actions['vocab-find'] = function (d, el) {
    var f = EA.state.vocabFind; if (!f || f.solved) return;
    var word = d.word;
    if (word === f.word) {
      f.solved = true;
      var c = cat(f.cat);
      var newly = EA.store.markInText(f.word, c ? c.title : '', false);
      EA.audio.ok(); EA.ui.celebrate(newly, { always: true, small: true });
      document.querySelectorAll('[data-vocab-find] .find-opt').forEach(function (b) {
        b.disabled = true;
        if (b.dataset.word === f.word) b.classList.add('ok');
      });
      var fb = document.querySelector('[data-find-feedback]');
      if (fb) fb.textContent = '✅ آفرین! کلمه «' + f.word + '» را در جمله پیدا کردی.';
    } else {
      if (f.wrong.indexOf(word) < 0) f.wrong.push(word);
      if (el) { el.classList.add('bad'); el.disabled = true; }
      EA.audio.no();
      var fb2 = document.querySelector('[data-find-feedback]');
      if (fb2) fb2.textContent = '🔎 این کلمه در جمله نیست. جمله را دوباره بخوان.';
    }
  };

  function findInSentence(text, target, f) {
    /* جمله را به کلمه‌ها می‌شکنیم و کلمه هدف را با نقطه‌گذاری حفظ می‌کنیم */
    var tokens = String(text).split(/\s+/);
    return tokens.map(function (tok) {
      var m = tok.match(/^([^A-Za-z]*)([A-Za-z’']+)([^A-Za-z]*)$/);
      if (!m) return EA.ui.esc(tok) + ' ';
      var core = m[2], low = core.toLowerCase();
      var isTarget = low === target;
      var isExtra = f.extras.indexOf(low) >= 0;
      if (isTarget || isExtra) {
        var cls = 'rword marked vocab-find-word';
        if (f.solved && isTarget) cls += ' found';
        return EA.ui.esc(m[1]) + '<button type="button" class="' + cls + '" dir="ltr" data-act="vocab-find" data-word="' + EA.ui.attr(low) + '">' + EA.ui.esc(core) + '</button>' + EA.ui.esc(m[3]) + ' ';
      }
      return EA.ui.esc(tok) + ' ';
    }).join('');
  }

  function renderWord(catId, wordId) {
    var c = cat(catId);
    if (!c) return '<div class="empty-state card">موضوع پیدا نشد.</div>';
    var idx = c.words.findIndex(function (w) { return w.w === wordId; });
    if (idx < 0) return '<div class="empty-state card">کلمه پیدا نشد. <button type="button" class="btn btn-primary" data-act="nav" data-route="/vocab/' + c.id + '">بازگشت به موضوع</button></div>';
    var w = c.words[idx];
    var st = EA.store.getState();
    var known = !!st.vocab.learned[w.w];
    var f = ensureFind(c, idx);
    var prev = c.words[(idx - 1 + c.words.length) % c.words.length];
    var next = c.words[(idx + 1) % c.words.length];
    var h = back('/vocab/' + c.id, c.icon + ' ' + c.fa);
    h += '<div class="word-detail card" style="--vc:' + c.color + ';--vsoft:' + (c.soft || '#F3F3F3') + '">';
    h += '<div class="wd-visual"><span class="wd-emoji">' + w.e + '</span></div>';
    h += '<div class="wd-main"><span class="section-kicker">' + c.icon + ' ' + EA.ui.esc(c.fa) + ' · کلمه ' + (idx + 1) + ' از ' + c.words.length + '</span><div class="wd-word-row"><h2 class="en" dir="ltr">' + EA.ui.esc(w.w) + '</h2><button type="button" class="big-speak-btn small" data-act="say" data-text="' + EA.ui.attr(w.w) + '" aria-label="پخش تلفظ">🔊</button><button type="button" class="btn btn-small btn-ghost" data-act="say" data-text="' + EA.ui.attr(w.w) + '" data-rate="0.55">🐢 آهسته</button></div><div class="wd-fa">' + EA.ui.esc(w.fa) + '</div>';
    h += '<div class="wd-example"><span class="ex-label">جمله نمونه:</span><div class="ex-sentence en" dir="ltr">' + EA.ui.esc(w.ex) + '</div><div class="ex-actions"><button type="button" class="btn btn-small btn-accent" data-act="say" data-text="' + EA.ui.attr(w.ex) + '">🔊 شنیدن جمله</button></div></div>';
    h += '<div class="wd-actions"><button type="button" class="btn ' + (known ? 'btn-success-soft' : 'btn-success') + '" data-act="vocab-learn" data-word="' + EA.ui.attr(w.w) + '" data-cat="' + EA.ui.attr(c.title) + '">' + (known ? '✓ یاد گرفته‌ام' : '✅ یاد گرفتم') + '</button><button type="button" class="btn btn-primary" data-act="nav" data-route="/writing/words/play?mode=picture&src=vocab&cat=' + c.id + '&word=' + encodeURIComponent(w.w) + '">✍️ تمرین نوشتن این کلمه</button></div></div>';
    h += '</div>';

    /* find word in sentence */
    h += '<div class="vocab-find card" data-vocab-find><div class="section-heading"><div><span class="section-kicker">🔎 کلمه را در جمله پیدا کن</span><h3>روی کلمه «' + EA.ui.esc(w.w) + '» در جمله زیر بزن</h3></div><button type="button" class="btn btn-small btn-ghost" data-act="say" data-text="' + EA.ui.attr(w.ex) + '">🔊 شنیدن جمله</button></div>';
    h += '<div class="find-sentence en" dir="ltr">' + findInSentence(w.ex, w.w, f) + '</div>';
    h += '<p class="fa small-note">در جمله، کلمه هدف و دو کلمه دیگر قابل انتخاب هستند. کلمه‌ای را انتخاب کن که معنی «' + EA.ui.esc(w.fa) + '» را دارد.</p>';
    h += '<div class="find-feedback" data-find-feedback>' + (f.solved ? '✅ آفرین! کلمه «' + EA.ui.esc(w.w) + '» را در جمله پیدا کردی.' : '') + '</div></div>';

    h += '<div class="story-pager"><button type="button" class="btn btn-ghost" data-act="nav" data-route="/vocab/' + c.id + '/' + encodeURIComponent(prev.w) + '">→ ' + prev.e + ' ' + EA.ui.esc(prev.w) + '</button><button type="button" class="btn btn-primary" data-act="nav" data-route="/vocab/' + c.id + '/' + encodeURIComponent(next.w) + '">' + next.e + ' ' + EA.ui.esc(next.w) + ' ←</button></div>';
    return h;
  }
  EA.actions['vocab-learn'] = function (d, el) {
    var newly = EA.store.markVocab(d.word, d.cat, false);
    EA.audio.ok(); EA.ui.celebrate(newly, { always: true, small: true });
    if (el) { el.classList.remove('btn-success'); el.classList.add('btn-success-soft'); el.textContent = '✓ یاد گرفته‌ام'; }
    if (!newly.length) EA.ui.toast('این کلمه قبلاً یاد گرفته شده بود. ✅', 'info', 1800);
  };

  EA.views.vocab = {
    render: function (params) {
      var a = params[0] || '', b = params[1] || '';
      if (!a) return renderHome();
      if (!b) return renderCat(a);
      return renderWord(a, b);
    }
  };
})();


/* ==== assets/js/views/games.js ==== */
/* بازی‌های آموزشی کوتاه: ۱۰ بازی متنوع برای تقویت خواندن، املا و جمله‌سازی */
(function () {
  'use strict';
  window.EA = window.EA || {};
  EA.views = EA.views || {};
  EA.actions = EA.actions || {};
  EA.state = EA.state || {};

  var GAMES = {
    match: { title: 'کلمه و تصویر را وصل کن', icon: '🧩', desc: 'تصویر را به کلمه انگلیسی‌اش وصل کن.', color: '#2A9D8F', soft: '#E4F5F1', rounds: 6, total: 6 },
    missing: { title: 'حرف گمشده', icon: '🔤', desc: 'حرف جاافتاده را پیدا کن تا کلمه کامل شود.', color: '#3E8EDE', soft: '#E8F2FD', rounds: 6, total: 6 },
    listen: { title: 'بشنو و بنویس', icon: '🎧', desc: 'کلمه را بشنو و آن را درست بنویس.', color: '#7C6BE8', soft: '#EFECFE', route: '/writing/dictation?src=game', total: 8 },
    complete: { title: 'جمله را کامل کن', icon: '✏️', desc: 'کلمه درست را در جمله ناقص انتخاب کن.', color: '#E08A2E', soft: '#FFF0E0', rounds: 6, total: 6 },
    reorder: { title: 'کلمه‌ها را مرتب کن', icon: '🧱', desc: 'کلمه‌ها را بچین تا یک جمله درست بسازی.', color: '#D95F8A', soft: '#FDECF3', rounds: 6, total: 6 },
    odd: { title: 'کلمه اشتباه را پیدا کن', icon: '🕵️', desc: 'کدام کلمه با سه کلمه دیگر فرق دارد؟', color: '#8B6B3D', soft: '#F6EEE2', rounds: 6, total: 6 },
    picture: { title: 'بخوان و تصویر درست را پیدا کن', icon: '🖼️', desc: 'جمله را بخوان و تصویر آن را انتخاب کن.', color: '#3D8F6D', soft: '#E8F6EE', rounds: 6, total: 6 },
    order: { title: 'داستان را به ترتیب بچین', icon: '🪜', desc: 'تصویرها را به ترتیب درست داستان بچین.', color: '#C26A3D', soft: '#FDEEE4', rounds: 4, total: 4 },
    mystery: { title: 'معمای سرنخ‌ها', icon: '🔍', desc: 'سرنخ‌ها را بخوان و حدس بزن چه چیزی است.', color: '#5B6ABF', soft: '#EBEEFB', rounds: 4, total: 4 },
    memory: { title: 'بازی حافظه', icon: '🧠', desc: 'کارت‌ها را برگردان و جفت‌های یکسان را پیدا کن.', color: '#C0568A', soft: '#FBEBF3', rounds: 6, total: 6 },
    simon: { title: 'سایمون می‌گوید', icon: '🕺', desc: 'فقط وقتی «سایمون می‌گوید» عمل کن؛ وگرنه دام است!', color: '#D9772E', soft: '#FDF0E2', rounds: 6, total: 6 }
  };
  var ORDER = ['match', 'missing', 'listen', 'complete', 'reorder', 'odd', 'picture', 'order', 'mystery', 'memory', 'simon'];

  function wi(w) { return EA.DATA.wordIndex[w] || { w: w, fa: '', e: '📝' }; }
  function shuffle(a) { return EA.ui.shuffle(a); }
  function pickWords(n, filter) {
    var pool = EA.DATA.wordBank.filter(function (x) { return (!filter || filter(x)) && x.e; });
    return shuffle(pool).slice(0, n);
  }
  function pickN(arr, n) { return shuffle(arr).slice(0, n); }

  function renderHub() {
    var st = EA.store.getState();
    var played = Object.keys(st.games.counts || {}).length;
    var h = '';
    h += '<div class="page-hero card" style="--hero-color:#D95F8A;--hero-soft:#FDECF3"><div><span class="section-kicker">🎮 بازی و تمرین</span><h2>یاد بگیر، بازی کن، لذت ببر!</h2><p>این بازی‌ها امتحان نیستند؛ تمرین‌های کوتاه و شادی هستند که خواندن، املا و جمله‌سازی را قوی می‌کنند. هر بازی فقط چند دقیقه طول می‌کشد.</p><div class="hero-actions"><button type="button" class="btn btn-primary btn-large" data-act="game-random">🎲 یک بازی تصادفی</button><button type="button" class="btn btn-ghost" data-act="nav" data-route="/progress">📊 پیشرفت من</button></div></div><div class="hero-guide small" aria-hidden="true"><div class="owl-bubble">سعی کن هر روز یک بازی کوتاه انجام بدهی!</div><div class="owl-big">🤖</div></div></div>';
    h += '<div class="section-heading"><div><span class="section-kicker">🎯 ' + ORDER.length + ' بازی آموزشی</span><h3>' + played + ' بازی را تا حالا امتحان کرده‌ای</h3></div><span class="hint-text">بهترین نتیجه‌ات در هر بازی ذخیره می‌شود.</span></div>';
    h += '<div class="game-grid">';
    ORDER.forEach(function (id) {
      var g = GAMES[id];
      var best = st.games.best[id];
      var plays = st.games.counts[id] || 0;
      var route = g.route || ('/games/' + id);
      var hclass = plays ? ' played' : '';
      h += '<button type="button" class="game-card card' + hclass + '" style="--gc:' + g.color + ';--gsoft:' + g.soft + '" data-act="nav" data-route="' + route + '">';
      h += '<span class="game-icon">' + g.icon + '</span><span class="game-info"><b>' + g.title + '</b><small>' + g.desc + '</small><span class="game-meta">' + (best ? '🏆 بهترین: ' + best.score + ' از ' + best.total : 'هنوز بازی نکردی') + (plays ? ' · ' + plays + ' بار' : '') + '</span></span><span class="mode-arrow">▶</span></button>';
    });
    h += '</div>';
    return h;
  }
  EA.actions['game-random'] = function () {
    var opts = ['match', 'missing', 'listen', 'complete', 'reorder', 'odd', 'picture', 'order', 'mystery', 'memory', 'simon'];
    EA.go('/games/' + opts[Math.floor(Math.random() * opts.length)]);
  };

  /* ---------- building game sessions ---------- */
  function startGame(id) {
    var g = GAMES[id];
    var s = { id: id, items: [], i: 0, score: 0, mistakes: 0, solved: false, done: false, seenResult: false, newly: null, feedback: '', picked: [], revealClues: 1, wrongPicks: [], opens: [], total: g.total };
    if (id === 'match') {
      var ws = pickWords(6, function (x) { return x.w.length <= 6; });
      var tiles = [];
      ws.forEach(function (x, pi) { tiles.push({ type: 'emoji', pair: pi, text: x.e }); tiles.push({ type: 'word', pair: pi, text: x.w }); });
      /* اطمینان از ۶ جفت یکتا */
      var uniq = [], seen = {};
      ws.forEach(function (x) { if (!seen[x.e]) { seen[x.e] = 1; uniq.push(x); } });
      if (uniq.length < 6) uniq = uniq.concat(pickWords(12, function (x) { return x.w.length <= 6; }).filter(function (x) { return uniq.indexOf(x) < 0 && !uniq.some(function (u) { return u.e === x.e; }); })).slice(0, 6);
      ws = uniq.slice(0, 6); tiles = [];
      ws.forEach(function (x, pi) { tiles.push({ type: 'emoji', pair: pi, text: x.e }); tiles.push({ type: 'word', pair: pi, text: x.w }); });
      s.tiles = shuffle(tiles); s.matched = []; s.selected = null; s.total = 6;
    } else if (id === 'missing') {
      pickWords(6, function (x) { return x.w.length >= 3 && x.w.length <= 6; }).forEach(function (x) {
        var w = x.w, hide = w.length <= 3 ? 1 : (1 + Math.floor(Math.random() * (w.length - 1)));
        if (hide >= w.length) hide = w.length - 1;
        var opts = [w[hide]];
        var pool = 'abcdefghijklmnopqrstuvwxyz'.split('');
        while (opts.length < 4) { var ch = pool[Math.floor(Math.random() * 26)]; if (opts.indexOf(ch) < 0) opts.push(ch); }
        s.items.push({ w: w, fa: x.fa, e: x.e, hide: hide, opts: shuffle(opts), answer: w[hide] });
      });
    } else if (id === 'complete') {
      s.items = pickN(EA.DATA.completeGame, 6).map(function (x) {
        var opts = x.options.map(function (t, i) { return { t: t, correct: i === x.answer }; });
        return { sentence: x.sentence, fa: x.fa, opts: shuffle(opts) };
      });
    } else if (id === 'reorder') {
      s.items = pickN(EA.DATA.sentenceLab.reorder, 6).map(function (x) {
        return { en: x.en, fa: x.fa, emoji: x.emoji, tokens: shuffle(x.en.split(/\s+/).map(function (t, i) { return { t: t, idx: i }; })), picked: [] };
      });
    } else if (id === 'odd') {
      s.items = pickN(EA.DATA.oddWords, 6).map(function (x) {
        return { why: x.why, opts: shuffle(x.words.map(function (w, i) { return { w: w, correct: i === x.answer }; })) };
      });
    } else if (id === 'picture') {
      s.items = pickN(EA.DATA.readPicGame, 6).map(function (x) {
        return { sentence: x.sentence, opts: shuffle(x.options.map(function (e, i) { return { e: e, correct: i === x.answer }; })) };
      });
    } else if (id === 'simon') {
      s.items = pickN(EA.DATA.simonSays, 6).map(function (x) {
        return { sentence: x.sentence, opts: shuffle(x.options.map(function (e, i) { return { e: e, correct: i === x.answer }; })) };
      });
    } else if (id === 'order') {
      s.items = pickN(EA.DATA.pictureStories, 4).map(function (x) {
        return { titleFa: x.titleFa, steps: x.items.map(function (it, i) { return { e: it.emoji, label: it.label, idx: i }; }), placed: [], bank: shuffle(x.items.map(function (it, i) { return { e: it.emoji, label: it.label, idx: i }; })) };
      });
    } else if (id === 'mystery') {
      s.items = pickN(EA.DATA.mysteries, 4).map(function (x) {
        return { titleFa: x.titleFa, clues: x.clues, explain: x.explain, opts: shuffle(x.options.map(function (t, i) { return { t: t, correct: i === x.answer }; })) };
      });
    } else if (id === 'memory') {
      var mw = pickWords(10, function (x) { return x.e && x.w.length <= 6; });
      var unique = [];
      mw.forEach(function (x) { if (!unique.some(function (u) { return u.e === x.e; })) unique.push(x); });
      unique = unique.slice(0, 6);
      var cards = [];
      unique.forEach(function (x, pi) { cards.push({ pair: pi, e: x.e, w: x.w, matched: false }); cards.push({ pair: pi, e: x.e, w: x.w, matched: false }); });
      s.cards = shuffle(cards); s.total = 6; s.moves = 0;
    }
    return s;
  }
  function ensureGame(id) {
    var s = EA.state.game;
    if (s && s.id === id && !s.done) return s;
    if (s && s.id === id && s.done && !s.seenResult) return s;
    s = startGame(id); EA.state.game = s; return s;
  }
  function finishGame(s) {
    s.done = true; s.seenResult = false;
    s.newly = EA.store.recordGame(s.id, s.score, s.total);
    EA.render();
    EA.ui.celebrate(s.newly, { always: true });
  }
  EA.actions['game-restart'] = function () { EA.state.game = null; EA.render(); };

  /* ---------- game render ---------- */
  function top(s, g) {
    var h = '<div class="crumb-row"><button type="button" class="btn btn-ghost btn-small" data-act="nav" data-route="/games">← همه بازی‌ها</button></div>';
    h += '<div class="session-top"><div><span class="section-kicker">' + g.icon + ' بازی آموزشی</span><h3>' + g.title + '</h3></div><span class="session-count">امتیاز: ' + s.score + '</span></div>';
    return h;
  }
  function resultCard(s, g) {
    s.seenResult = true;
    var pct = s.total ? Math.round(s.score / s.total * 100) : 0;
    var stars = pct >= 80 ? 3 : pct >= 50 ? 2 : 1;
    var best = EA.store.getState().games.best[s.id];
    var h = '<div class="result-card card"><div class="result-emoji">' + (stars === 3 ? '🏆' : stars === 2 ? '🎖️' : '💪') + '</div><h2>' + (stars === 3 ? 'آفرین! عالی بازی کردی!' : stars === 2 ? 'خوب بود! باز هم بازی کن.' : 'تمرین خوبی بود! دوباره امتحان کن.') + '</h2><div class="result-score">' + s.score + ' از ' + s.total + (s.id === 'memory' ? ' جفت پیدا شد' : ' درست') + (s.id === 'memory' ? ' <span>(' + s.moves + ' حرکت)</span>' : '') + '</div><div class="result-stars">' + EA.ui.starsText(stars) + '</div>';
    if (best) h += '<p class="fa small-note">🏅 بهترین نتیجه تو در این بازی: ' + best.score + ' از ' + best.total + '</p>';
    h += '<div class="modal-actions"><button type="button" class="btn btn-primary btn-large" data-act="game-restart">🔄 یک بار دیگر</button><button type="button" class="btn btn-accent" data-act="game-random">🎲 بازی دیگر</button><button type="button" class="btn btn-ghost" data-act="nav" data-route="/games">بازگشت به بازی‌ها</button></div></div>';
    return h;
  }
  function nextBtn(s, label) {
    return '<div class="center-row"><button type="button" class="btn btn-primary btn-large" data-act="game-next">' + (s.i + 1 >= s.items.length ? 'دیدن نتیجه 🏁' : (label || 'سؤال بعدی ←')) + '</button></div>';
  }

  function renderMatch(s, g) {
    var h = top(s, g);
    h += '<div class="bar session-bar"><i style="width:' + Math.round(s.matched.length / s.total * 100) + '%;background:' + g.color + '"></i></div>';
    h += '<div class="game-card-wrap card"><p class="fa game-hint">یک تصویر و کلمه انگلیسی آن را انتخاب کن تا جفت شوند. ' + s.matched.length + ' از ' + s.total + ' جفت پیدا شد.</p>';
    h += '<div class="match-grid">' + s.tiles.map(function (t, i) {
      var done = s.matched.indexOf(t.pair) >= 0;
      var sel = s.selected === i;
      var cls = 'match-tile ' + t.type + (done ? ' matched' : '') + (sel ? ' selected' : '');
      return '<button type="button" class="' + cls + '" data-act="game-match-pick" data-i="' + i + '"' + (done ? ' disabled' : '') + '><span class="' + (t.type === 'word' ? 'en' : 'mt-emoji') + '"' + (t.type === 'word' ? ' dir="ltr"' : '') + '>' + EA.ui.esc(t.text) + '</span></button>';
    }).join('') + '</div>';
    if (s.feedback) h += '<div class="comp-feedback bad">' + s.feedback + '</div>';
    h += '</div>';
    return h;
  }
  function itemRound(s, g, promptHtml, optionsHtml, feedbackHtml, extraHtml) {
    var h = top(s, g);
    h += '<div class="bar session-bar"><i style="width:' + Math.round(s.i / s.items.length * 100) + '%;background:' + g.color + '"></i></div>';
    h += '<div class="game-card-wrap card">' + (s.items[s.i] && s.items[s.i].titleFa ? '<span class="section-kicker">' + EA.ui.esc(s.items[s.i].titleFa) + '</span>' : '') + promptHtml + optionsHtml + (feedbackHtml || '') + (extraHtml || '') + '</div>';
    return h;
  }
  function optionButtons(prefix, opts, renderFn, solved, wrongArr, answered) {
    return '<div class="quiz-options' + (prefix === 'pic' ? ' pic' : '') + '">' + opts.map(function (op, i) {
      var cls = 'quiz-option' + (op.correct && answered ? ' good' : '') + (wrongArr.indexOf(i) >= 0 ? ' bad' : '');
      return '<button type="button" class="' + cls + '" data-act="game-pick" data-i="' + i + '"' + ((answered || wrongArr.indexOf(i) >= 0) ? ' disabled' : '') + '>' + renderFn(op) + '</button>';
    }).join('') + '</div>';
  }

  function renderGame(id) {
    if (!GAMES[id]) return renderHub();
    if (id === 'listen') return '<div class="empty-state card"><div class="empty-emoji">🎧</div><b>بشنو و بنویس</b><p class="fa">در این بازی ۱۲ کلمه می‌شنوی و می‌نویسی. هر کلمه را می‌توانی چند بار بشنوی.</p><button type="button" class="btn btn-primary btn-large" data-act="nav" data-route="/writing/dictation?src=game">🚀 شروع بازی</button><button type="button" class="btn btn-ghost" data-act="nav" data-route="/games">بازگشت</button></div>';
    var g = GAMES[id]; var s = ensureGame(id); var h = '';
    if (s.done) return resultCard(s, g);

    if (id === 'match') return renderMatch(s, g);

    if (id === 'memory') {
      h = top(s, g);
      h += '<div class="bar session-bar"><i style="width:' + Math.round(s.score / s.total * 100) + '%;background:' + g.color + '"></i></div>';
      h += '<div class="game-card-wrap card"><p class="fa game-hint">دو کارت را برگردان. اگر تصویرشان یکی بود، جفت شده‌اند! (' + s.score + ' از ' + s.total + ' جفت)</p>';
      h += '<div class="memory-grid">' + s.cards.map(function (c, i) {
        var open = c.matched || s.opens.indexOf(i) >= 0;
        return '<button type="button" class="memory-card' + (open ? ' open' : '') + (c.matched ? ' matched' : '') + '" data-act="game-memory-pick" data-i="' + i + '"' + ((open || s.opens.length >= 2) ? ' disabled' : '') + '><span class="mem-back">?</span><span class="mem-face">' + c.e + '<small class="en" dir="ltr">' + EA.ui.esc(c.w) + '</small></span></button>';
      }).join('') + '</div>';
      if (s.feedback) h += '<div class="comp-feedback bad">' + s.feedback + '</div><div class="center-row"><button type="button" class="btn btn-primary" data-act="game-memory-next">🔄 ادامه بده</button></div>';
      h += '</div>';
      return h;
    }

    var it = s.items[s.i];
    if (id === 'missing') {
      h = itemRound(s, g, '<div class="game-prompt"><div class="big-emoji">' + it.e + '</div><div class="pattern-word" dir="ltr">' + it.w.split('').map(function (ch, k) { return k === it.hide ? '<span class="missing-char">?</span>' : '<span>' + ch + '</span>'; }).join('') + '</div><div class="pattern-sound">' + EA.ui.esc(it.fa) + '</div></div>',
        '<div class="letter-opts" dir="ltr">' + it.opts.map(function (ch, oi) {
          var cls = 'letter-opt' + (s.solved && ch === it.answer ? ' good' : '') + (s.wrongPicks.indexOf(oi) >= 0 ? ' bad' : '');
          return '<button type="button" class="' + cls + '" data-act="game-pick" data-i="' + oi + '"' + ((s.solved || s.wrongPicks.indexOf(oi) >= 0) ? ' disabled' : '') + '>' + ch + '</button>';
        }).join('') + '</div>',
        s.solved ? '<div class="comp-feedback good"><b>✅ آفرین!</b> کلمه درست «' + EA.ui.esc(it.w) + '» است. <button type="button" class="link-btn" data-act="say" data-text="' + EA.ui.attr(it.w) + '">🔊 بشنو</button></div>' + nextBtn(s) : (s.wrongPicks.length ? '<div class="comp-feedback bad">این حرف درست نیست. حرف‌های دیگر را امتحان کن.</div>' : ''));
    } else if (id === 'complete') {
      var cparts = it.sentence.split('___');
      h = itemRound(s, g, '<div class="game-prompt"><div class="choose-sentence en" dir="ltr">' + EA.ui.esc(cparts[0]) + '<span class="blank-word">___</span>' + EA.ui.esc(cparts[1] || '') + '</div></div>',
        optionButtons('word', it.opts, function (op) { return '<span class="en" dir="ltr">' + EA.ui.esc(op.t) + '</span>'; }, s.solved, s.wrongPicks, s.solved),
        s.solved ? '<div class="comp-feedback good"><b>✅ درست است!</b> ' + EA.ui.esc(it.fa) + '</div>' + nextBtn(s) : (s.wrongPicks.length ? '<div class="comp-feedback bad">این کلمه در جمله جا نمی‌گیرد. به معنی جمله فکر کن.</div>' : ''));
    } else if (id === 'odd') {
      h = itemRound(s, g, '<div class="game-prompt"><div class="game-prompt-title">کدام کلمه با بقیه فرق دارد؟</div></div>',
        optionButtons('word', it.opts, function (op) { return '<span class="en" dir="ltr">' + EA.ui.esc(op.w) + '</span>'; }, s.solved, s.wrongPicks, s.solved),
        s.solved ? '<div class="comp-feedback good"><b>✅ درست است!</b> ' + EA.ui.esc(it.why) + '</div>' + nextBtn(s) : (s.wrongPicks.length ? '<div class="comp-feedback bad">این کلمه با بقیه هم‌گروه است. دوباره فکر کن.</div>' : ''));
    } else if (id === 'picture' || id === 'simon') {
      var simonHint = id === 'simon' ? (it.sentence.indexOf('Simon says') >= 0 ? 'سایمون گفت! تصویر درست را انتخاب کن.' : 'سایمون نگفت! نباید کاری کنی؛ گزینهٔ «🚫» را انتخاب کن.') : '';
      h = itemRound(s, g, '<div class="game-prompt"><div class="choose-sentence en" dir="ltr">' + EA.ui.esc(it.sentence) + '</div>' + '<button type="button" class="btn btn-small btn-ghost" data-act="say" data-text="' + EA.ui.attr(it.sentence) + '">🔊 شنیدن جمله</button></div>' + (simonHint ? '<p class="fa small-note">' + simonHint + '</p>' : ''),
        optionButtons('pic', it.opts, function (op) { return '<span class="pic-emoji">' + op.e + '</span>'; }, s.solved, s.wrongPicks, s.solved),
        s.solved ? '<div class="comp-feedback good"><b>✅ آفرین!</b> گزینهٔ درست را انتخاب کردی.</div>' + nextBtn(s) : (s.wrongPicks.length ? '<div class="comp-feedback bad">این گزینه درست نیست. جمله را دوباره بخوان.</div>' : ''));
    } else if (id === 'reorder') {
      var slots = it.tokens.map(function (_, k) { return '<span class="order-slot' + (k < it.picked.length ? ' filled' : '') + '">' + (k < it.picked.length ? EA.ui.esc(it.picked[k].t) : (k + 1)) + '</span>'; }).join('');
      var bank = it.tokens.map(function (tk, ti) { var used = it.picked.some(function (p) { return p.ti === ti; }); return '<button type="button" class="order-token' + (used ? ' used' : '') + '" data-act="game-token" data-ti="' + ti + '"' + (used ? ' disabled' : '') + '>' + EA.ui.esc(tk.t) + '</button>'; }).join('');
      h = itemRound(s, g, '<div class="game-prompt"><div class="sent-meaning fa">' + EA.ui.esc(it.fa) + ' ' + (it.emoji || '') + '</div><div class="order-slots" dir="ltr">' + slots + '</div></div>',
        '<div class="order-bank" dir="ltr">' + bank + '</div><div class="center-row"><button type="button" class="btn btn-small btn-ghost" data-act="game-undo"' + (it.picked.length ? '' : ' disabled') + '>↩️ برداشتن آخری</button><button type="button" class="btn btn-small btn-ghost" data-act="say" data-text="' + EA.ui.attr(it.en) + '">🔊 بشنو</button></div>',
        s.feedback ? '<div class="comp-feedback bad">' + EA.ui.esc(s.feedback) + '</div>' : '',
        s.solved ? '<div class="comp-feedback good"><b>✅ آفرین!</b> جمله درست ساخته شد.</div>' + nextBtn(s) : '');
    } else if (id === 'order') {
      var placed = it.placed.map(function (p, k) { return '<div class="story-step placed"><span class="step-no">' + (k + 1) + '</span><span class="step-emoji">' + p.e + '</span><small class="en" dir="ltr">' + EA.ui.esc(p.label) + '</small></div>'; }).join('');
      var empty = ''; for (var k = it.placed.length; k < it.steps.length; k++) empty += '<div class="story-step empty"><span class="step-no">' + (k + 1) + '</span><span>؟</span></div>';
      var bank2 = it.bank.map(function (p, bi) { var used = it.placed.some(function (x) { return x.idx === p.idx; }); return '<button type="button" class="pic-choice' + (used ? ' used' : '') + '" data-act="game-order-pick" data-idx="' + p.idx + '"' + (used || s.solved ? ' disabled' : '') + '><span class="pic-emoji">' + p.e + '</span><small class="en" dir="ltr">' + EA.ui.esc(p.label) + '</small></button>'; }).join('');
      h = itemRound(s, g, '<div class="game-prompt"><div class="game-prompt-title">' + EA.ui.esc(it.titleFa) + ' — اول چه اتفاقی می‌افتد؟</div><div class="story-steps">' + placed + empty + '</div></div>',
        '<div class="pic-choices">' + bank2 + '</div>',
        s.feedback ? '<div class="comp-feedback bad">' + EA.ui.esc(s.feedback) + '</div>' : '',
        s.solved ? '<div class="comp-feedback good"><b>✅ آفرین!</b> داستان به ترتیب درست چیده شد.</div>' + nextBtn(s) : '');
    } else if (id === 'mystery') {
      var cluesHtml = it.clues.slice(0, s.revealClues).map(function (c, k) { return '<div class="clue-row"><span class="clue-no">' + (k + 1) + '</span><span class="en" dir="ltr">' + EA.ui.esc(c) + '</span><button type="button" class="icon-btn speak" data-act="say" data-text="' + EA.ui.attr(c) + '">🔊</button></div>'; }).join('');
      h = itemRound(s, g, '<div class="game-prompt"><div class="game-prompt-title">🔍 این چیست؟ سرنخ‌ها را بخوان و حدس بزن.</div><div class="clues">' + cluesHtml + '</div>' + (s.revealClues < 3 && !s.solved ? '<div class="center-row"><button type="button" class="btn btn-small btn-soft" data-act="game-clue">سرنخ بعدی را نشان بده ←</button></div>' : '') + '</div>',
        optionButtons('word', it.opts, function (op) { return '<span class="en" dir="ltr">' + EA.ui.esc(op.t) + '</span>'; }, s.solved, s.wrongPicks, s.solved),
        s.solved ? '<div class="comp-feedback good"><b>✅ درست حدس زدی!</b> ' + EA.ui.esc(it.explain) + '</div>' + nextBtn(s) : (s.wrongPicks.length ? '<div class="comp-feedback bad">این جواب با سرنخ‌ها جور نیست. سرنخ‌ها را دوباره بخوان.</div>' : ''));
    }
    return h;
  }

  /* ---------- game actions ---------- */
  function curOpt(s) {
    var it = s.items[s.i];
    return it.opts[+arguments[1]];
  }
  EA.actions['game-pick'] = function (d) {
    var s = EA.state.game; if (!s || s.done || s.solved) return;
    var g = GAMES[s.id]; var i = +d.i; var it = s.items[s.i];
    var correct = false;
    if (s.id === 'missing') correct = it.opts[i] === it.answer;
    else correct = !!(it.opts[i] && it.opts[i].correct);
    if (correct) {
      s.solved = true; s.score++; s.feedback = '';
      EA.audio.ok(); EA.render();
    } else {
      if (s.wrongPicks.indexOf(i) < 0) s.wrongPicks.push(i);
      if (s.wrongPicks.length === 1) s.mistakes++;
      if (s.id === 'mystery' && s.revealClues < 3) s.revealClues++;
      EA.audio.no(); EA.render();
    }
  };
  EA.actions['game-next'] = function () {
    var s = EA.state.game; if (!s) return;
    s.i++;
    if (s.i >= s.items.length) { finishGame(s); return; }
    s.solved = false; s.wrongPicks = []; s.feedback = ''; s.revealClues = 1;
    EA.render();
  };
  EA.actions['game-clue'] = function () {
    var s = EA.state.game; if (!s || s.id !== 'mystery') return;
    s.revealClues = Math.min(3, (s.revealClues || 1) + 1); EA.audio.click(); EA.render();
  };
  EA.actions['game-match-pick'] = function (d) {
    var s = EA.state.game; if (!s || s.id !== 'match' || s.done) return;
    var i = +d.i; var t = s.tiles[i]; if (!t || s.matched.indexOf(t.pair) >= 0) return;
    if (s.selected === i) { s.selected = null; EA.render(); return; }
    if (s.selected == null) { s.selected = i; EA.audio.click(); EA.render(); return; }
    var a = s.tiles[s.selected];
    if (a.type === t.type) { s.selected = i; EA.audio.click(); EA.render(); return; }
    if (a.pair === t.pair) {
      s.matched.push(t.pair); s.score = s.matched.length; s.selected = null; s.feedback = '';
      EA.audio.ok();
      if (s.matched.length >= s.total) { finishGame(s); EA.ui.toast('🎉 همه جفت‌ها را پیدا کردی!', 'ok', 2000); return; }
      EA.render();
    } else {
      s.mistakes++; s.selected = null;
      var w1 = s.tiles[s.selected == null ? i : s.selected];
      s.feedback = 'این دو با هم جفت نیستند. دوباره امتحان کن!';
      EA.audio.no(); EA.render();
    }
  };
  EA.actions['game-token'] = function (d) {
    var s = EA.state.game; if (!s || s.id !== 'reorder' || s.solved) return;
    var it = s.items[s.i]; var ti = +d.ti; if (it.picked.some(function (p) { return p.ti === ti; })) return;
    it.picked.push({ ti: ti, t: it.tokens[ti].t, idx: it.tokens[ti].idx });
    if (it.picked.length === it.tokens.length) {
      var ok = it.picked.every(function (p, k) { return p.idx === k; });
      if (ok) { s.solved = true; s.score++; s.feedback = ''; EA.audio.ok(); EA.render(); }
      else { s.mistakes++; s.feedback = 'ترتیب کلمه‌ها درست نبود. اول کلمه‌هایی را بچین که با هم یک گروه معنی می‌سازند؛ مثلاً "The cat" یا "is playing".'; s.wrongPicks = s.wrongPicks || []; it.picked = []; EA.audio.no(); EA.render(); }
      return;
    }
    EA.audio.click(); EA.render();
  };
  EA.actions['game-undo'] = function () {
    var s = EA.state.game; if (!s || s.id !== 'reorder') return;
    s.items[s.i].picked.pop(); EA.render();
  };
  EA.actions['game-order-pick'] = function (d) {
    var s = EA.state.game; if (!s || s.id !== 'order' || s.solved) return;
    var it = s.items[s.i]; var idx = +d.idx;
    if (it.placed.some(function (x) { return x.idx === idx; })) return;
    var nextNeeded = it.placed.length;
    var step = it.bank.find(function (x) { return x.idx === idx; });
    if (idx === nextNeeded) {
      it.placed.push(step); s.feedback = '';
      EA.audio.ok();
      if (it.placed.length === it.steps.length) { s.solved = true; s.score++; EA.render(); }
      else EA.render();
    } else {
      if (!s.wrongPicks.length) s.mistakes++;
      s.wrongPicks = [s.wrongPicks.length + 1];
      s.feedback = 'این تصویر برای مرحله ' + (nextNeeded + 1) + ' زود است یا دیر. به ترتیب اتفاق‌ها فکر کن.';
      EA.audio.no(); EA.render();
    }
  };
  EA.actions['game-memory-pick'] = function (d) {
    var s = EA.state.game; if (!s || s.id !== 'memory' || s.feedback) return;
    var i = +d.i; var c = s.cards[i]; if (!c || c.matched || s.opens.indexOf(i) >= 0 || s.opens.length >= 2) return;
    s.opens.push(i); EA.audio.click();
    if (s.opens.length === 2) {
      var a = s.cards[s.opens[0]], b = s.cards[s.opens[1]];
      s.moves = (s.moves || 0) + 1;
      if (a.pair === b.pair) {
        a.matched = true; b.matched = true; s.score++; s.opens = []; EA.audio.ok();
        if (s.score >= s.total) { finishGame(s); EA.ui.toast('🎉 همه جفت‌ها را پیدا کردی!', 'ok', 2000); return; }
        EA.render();
      } else { s.mistakes++; s.feedback = 'این دو کارت جفت نبودند. دوباره به خاطر بسپار!'; EA.audio.no(); EA.render(); }
      return;
    }
    EA.render();
  };
  EA.actions['game-memory-next'] = function () {
    var s = EA.state.game; if (!s || s.id !== 'memory') return;
    s.opens = []; s.feedback = ''; EA.render();
  };

  EA.views.games = {
    render: function (params) {
      var a = params[0] || '';
      if (!a) return renderHub();
      return renderGame(a);
    }
  };
})();


/* ==== assets/js/views/progress.js ==== */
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


/* ==== assets/js/app.js ==== */
/* هسته برنامه: مسیریابی، رندر، رویدادها و کنترل‌های سراسری */
(function () {
  'use strict';
  window.EA = window.EA || {};
  EA.DATA = window.EA_DATA;
  EA.views = EA.views || {};
  EA.actions = EA.actions || {};
  EA.state = EA.state || {};
  EA.cleanupFns = [];
  EA.routeChanged = false;

  var SECTIONS = ['home', 'reading', 'writing', 'spelling', 'vocab', 'stories', 'games', 'progress'];
  var SPELL_TITLES = { wrong: 'دفترچه کلمات اشتباه', mastered: 'کلمه‌های یادگرفته‌شده', forgotten: 'کلمه‌های فراموش‌شده', test: 'آزمون دوره‌ای املا', confused: 'کلمه‌های شبیه هم', patterns: 'الگوهای املایی' };
  var WRITING_TITLES = { letters: 'نوشتن حروف', words: 'نوشتن کلمه‌ها', dictation: 'دیکته شنیداری', sentences: 'کارگاه جمله‌سازی', creative: 'نوشتن خلاق' };
  var READING_TITLES = { letters: 'حرف‌ها و صداها', blend: 'ترکیب صداها', cvc: 'کلمه‌های کوتاه', digraphs: 'الگوهای صوتی', tricky: 'کلمه‌های پرکاربرد', phrases: 'عبارت‌ها', sentences: 'جمله‌ها', paragraphs: 'پاراگراف‌ها', stories: 'داستان‌ها' };
  var SECTION_TITLES = { home: 'خانه و برنامه امروز', reading: 'آموزش خواندن', writing: 'آموزش نوشتن', spelling: 'املا و واژگان', stories: 'داستان‌ها', games: 'بازی‌ها', progress: 'پیشرفت من' };

  function safeDecode(s) { try { return decodeURIComponent(s); } catch (e) { return s; } }
  function enc(s) { return encodeURIComponent(String(s)); }
  function parseHash(hash) {
    var raw = String(hash == null ? location.hash : hash).replace(/^#\/?/, '');
    var qIdx = raw.indexOf('?');
    var pathPart = qIdx >= 0 ? raw.slice(0, qIdx) : raw;
    var queryPart = qIdx >= 0 ? raw.slice(qIdx + 1) : '';
    var segments = pathPart.split('/').filter(Boolean).map(safeDecode);
    var query = {};
    if (queryPart) {
      queryPart.split('&').forEach(function (pair) {
        if (!pair) return;
        var p = pair.split('=');
        query[safeDecode(p[0].replace(/\+/g, ' '))] = safeDecode((p[1] || '').replace(/\+/g, ' '));
      });
    }
    if (!segments.length) segments = ['home'];
    if (SECTIONS.indexOf(segments[0]) < 0) segments = ['home'];
    return { segments: segments, query: query };
  }
  function sectionOf(segments) {
    var sec = segments[0] === 'vocab' ? 'spelling' : segments[0];
    return SECTIONS.indexOf(sec) >= 0 ? sec : 'home';
  }
  function viewFor(sec) {
    if (sec === 'home') return { render: function (params, query) { return EA.views.home.render(params, query); } };
    if (sec === 'reading') return EA.views.reading;
    if (sec === 'writing') return EA.views.writing;
    if (sec === 'spelling') return EA.views.spelling;
    if (sec === 'stories') return EA.views.stories;
    if (sec === 'games') return EA.views.games;
    if (sec === 'progress') return EA.views.progress;
    if (segmentsSection(sec) === 'vocab') return EA.views.vocab;
    return EA.views.home;
  }
  function segmentsSection(s) { return s === 'vocab' ? 'vocab' : s; }

  function titleFor(segments) {
    var sec = segments[0], a = segments[1] || '';
    if (sec === 'home') return 'خانه و برنامه امروز';
    if (sec === 'reading') return a ? 'خواندن: ' + (READING_TITLES[a] || a) : 'آموزش خواندن';
    if (sec === 'writing') return a ? (WRITING_TITLES[a] || 'آموزش نوشتن') : 'آموزش نوشتن';
    if (sec === 'spelling') return a ? (SPELL_TITLES[a] || 'املا و واژگان') : 'املا و واژگان';
    if (sec === 'vocab') return a ? 'بانک واژگان' : 'واژگان';
    if (sec === 'stories') return a ? 'داستان' : 'کتابخانه داستان‌ها';
    if (sec === 'games') return a ? 'بازی آموزشی' : 'بازی‌ها و تمرین‌ها';
    if (sec === 'progress') return a === 'parent' ? 'گزارش والدین' : 'پیشرفت و دستاوردها';
    return 'انگلیسی من';
  }

  function parentRoute(segments, query) {
    var sec = segments[0], a = segments[1], b = segments[2], c = segments[3];
    if (sec === 'home' || !sec) return '';
    if (sec === 'reading') { if (c) return '/reading/' + enc(a); if (b) return '/reading/' + enc(a); if (a) return '/reading'; return ''; }
    if (sec === 'writing') {
      if (a === 'dictation') {
        var src = (query && query.src) || 'daily';
        if (src === 'game') return '/games';
        if (['due', 'wrong', 'forgotten', 'exam', 'daily', 'words'].indexOf(src) >= 0) return '/spelling';
        if (src === 'mistakes') return '/writing/words';
        return '/writing';
      }
      if (a === 'letters') return b ? '/writing/letters' : '/writing';
      if (a === 'words') return b === 'play' ? '/writing/words' : '/writing';
      if (a === 'sentences') return b ? '/writing/sentences' : '/writing';
      if (a === 'creative') return b ? '/writing/creative' : '/writing';
      return '/writing';
    }
    if (sec === 'spelling') {
      if (a === 'patterns' && b) return '/spelling/patterns';
      return a ? '/spelling' : '';
    }
    if (sec === 'vocab') { if (c) return '/vocab/' + enc(a); if (b) return '/vocab'; return ''; }
    if (sec === 'stories') return a ? '/stories' : '';
    if (sec === 'games') return a ? '/games' : '';
    if (sec === 'progress') return a === 'parent' ? '/progress' : '';
    return '';
  }

  function stopMedia() {
    try { if (EA.reader && EA.reader.stopAll) EA.reader.stopAll(); } catch (e) { /* ignore */ }
    try { EA.audio.stop(); } catch (e) { /* ignore */ }
  }
  function cleanup() {
    (EA.cleanupFns || []).forEach(function (fn) { try { fn(); } catch (e) { /* ignore */ } });
    EA.cleanupFns = [];
    EA.ui.closeModal();
  }

  function render() {
    var parsed = parseHash();
    var segments = parsed.segments, query = parsed.query;
    var sec = segments[0], rest = segments.slice(1);
    var main = document.getElementById('main');
    if (!main) return;
    var prevScroll = window.scrollY || 0;
    cleanup();
    var html = '';
    try {
      var view;
      if (sec === 'vocab') view = EA.views.vocab;
      else if (sec === 'home') view = EA.views.home;
      else view = EA.views[sec];
      if (!view || typeof view.render !== 'function') html = '<div class="empty-state card">این بخش پیدا نشد. <button type="button" class="btn btn-primary" data-act="nav" data-route="/home">بازگشت به خانه</button></div>';
      else html = view.render(sec === 'vocab' ? rest : rest, query);
    } catch (err) {
      console.error('Render error:', err);
      html = '<div class="empty-state card"><div class="empty-emoji">😥</div><b>مشکلی در نمایش این بخش پیش آمد.</b><p class="fa">صفحه را دوباره باز کن. اگر مشکل ادامه داشت، به خانه برگرد.</p><code class="error-code" dir="ltr">' + EA.ui.esc(String(err && err.message ? err.message : err)) + '</code><button type="button" class="btn btn-primary" data-act="nav" data-route="/home">بازگشت به خانه</button></div>';
    }
    main.innerHTML = '<div class="page page-' + EA.ui.attr(sec) + '">' + html + '</div>';
    updateChrome(segments, query);
    try {
      if (view && typeof view.mount === 'function') view.mount(rest, query);
    } catch (err2) {
      console.error('Mount error:', err2);
    }
    if (EA.routeChanged) {
      EA.routeChanged = false;
      window.scrollTo(0, 0);
    } else {
      window.scrollTo(0, prevScroll);
    }
  }
  EA.render = render;

  function updateChrome(segments, query) {
    var sec = sectionOf(segments);
    document.querySelectorAll('[data-nav]').forEach(function (el) {
      var on = el.getAttribute('data-nav') === sec;
      el.classList.toggle('active', on);
      if (on) el.setAttribute('aria-current', 'page'); else el.removeAttribute('aria-current');
    });
    document.title = titleFor(segments) + ' · انگلیسی من';
    var tt = document.getElementById('topTitle');
    if (tt) tt.textContent = titleFor(segments);
    var back = document.getElementById('backBtn');
    var parent = parentRoute(segments, query);
    if (back) { back.style.display = parent ? 'inline-flex' : 'none'; back.dataset.route = parent || '/home'; }
    var st = EA.store.getState();
    var sEl = document.getElementById('topStars');
    if (sEl) sEl.textContent = st.stars;
    var stEl = document.getElementById('topStreak');
    if (stEl) stEl.textContent = st.streak.count || 0;
    var soundOn = EA.audio.enabled();
    document.querySelectorAll('[data-sound-toggle]').forEach(function (b) {
      b.textContent = soundOn ? '🔊' : '🔇';
      b.setAttribute('aria-label', soundOn ? 'خاموش کردن صدا' : 'روشن کردن صدا');
      b.classList.toggle('muted', !soundOn);
    });
  }

  function go(route) {
    route = String(route || '/home');
    if (route.charAt(0) !== '/') route = '/' + route;
    var target = '#' + route;
    stopMedia();
    EA.ui.closeModal();
    if (location.hash === target) {
      EA.routeChanged = true;
      render();
      return;
    }
    /* اگر مسیر فقط در query تفاوت دارد، hashchange هم اتفاق می‌افتد */
    EA.routeChanged = true;
    location.hash = target;
  }
  EA.go = go;

  /* ---------- global actions ---------- */
  EA.actions['back'] = function () {
    var back = document.getElementById('backBtn');
    go((back && back.dataset.route) || '/home');
  };
  EA.actions['sound-toggle'] = function () {
    var on = EA.audio.toggle();
    document.querySelectorAll('[data-sound-toggle]').forEach(function (b) {
      b.textContent = on ? '🔊' : '🔇';
      b.classList.toggle('muted', !on);
      b.setAttribute('aria-label', on ? 'خاموش کردن صدا' : 'روشن کردن صدا');
    });
    EA.ui.toast(on ? '🔊 صدا روشن شد.' : '🔇 صدا خاموش شد.', 'info', 1600);
    if (on) { try { EA.audio.click(); } catch (e) { /* ignore */ } }
  };
  function setFont(delta) {
    var st = EA.store.getState();
    var cur = Number(st.profile.textSize) || 19;
    var next = Math.max(15, Math.min(28, cur + delta));
    st.profile.textSize = next; EA.store.save();
    EA.render();
    EA.ui.toast('اندازه متن: ' + next + 'px', 'info', 1400);
  }
  EA.actions['font-inc'] = function () { setFont(2); };
  EA.actions['font-dec'] = function () { setFont(-2); };

  /* ---------- delegated events ---------- */
  function handleClick(e) {
    var el = e.target && e.target.closest ? e.target.closest('[data-act]') : null;
    if (!el) return;
    if (el.disabled || el.getAttribute('aria-disabled') === 'true') return;
    var act = el.getAttribute('data-act');
    var d = {};
    Object.keys(el.dataset).forEach(function (k) { d[k] = el.dataset[k]; });
    if (act === 'nav') {
      e.preventDefault();
      go(d.route || '/home');
      return;
    }
    if (act === 'back') {
      e.preventDefault();
      EA.actions['back']();
      return;
    }
    if (act === 'say') {
      if (el.classList.contains('sentence-speak')) e.stopPropagation();
      if (!EA.audio.enabled()) { EA.ui.toast('🔇 صدا خاموش است. با دکمه 🔊 بالای صفحه روشنش کن.', 'warn', 2600); return; }
      if (!EA.audio.supported) { EA.ui.toast('مرورگر تو از پخش صدا پشتیبانی نمی‌کند. Chrome یا Edge را امتحان کن.', 'warn', 3000); return; }
      var rate = parseFloat(d.rate);
      var ok = EA.audio.speak(d.text, { rate: rate > 0 ? rate : EA.audio.currentRate() });
      if (!ok) EA.ui.toast('🔇 صدا خاموش است یا مرورگر صدا را پخش نکرد.', 'warn', 2600);
      return;
    }
    var fn = EA.actions[act];
    if (typeof fn === 'function') {
      e.preventDefault();
      try { fn(d, el, e); }
      catch (err) {
        console.error('Action error [' + act + ']:', err);
        EA.ui.toast('مشکلی پیش آمد. لطفاً دوباره تلاش کن.', 'error', 2800);
      }
    } else {
      console.warn('Unknown action:', act);
    }
  }
  document.addEventListener('click', handleClick);

  document.addEventListener('input', function (e) {
    var t = e.target;
    if (!t || !t.getAttribute) return;
    var prefix = t.getAttribute('data-comp-open');
    if (prefix == null) return;
    var q = t.getAttribute('data-q');
    var c = EA.state.comp && EA.state.comp[prefix];
    if (c && c.open && c.open[q]) c.open[q].draft = t.value;
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { EA.ui.closeModal(); return; }
    if (e.key !== 'Enter' && e.key !== ' ') return;
    var t = e.target;
    if (!t || !t.closest) return;
    if (t.matches('input, textarea, select, button, a')) return;
    var el = t.closest('[data-act]');
    if (el && el.getAttribute('role') === 'button') { e.preventDefault(); el.click(); }
  });

  window.addEventListener('hashchange', function () {
    EA.routeChanged = true;
    stopMedia();
    render();
  });

  function init() {
    try { EA.store.load(); } catch (e) { console.error('Store init error', e); }
    EA.routeChanged = true;
    render();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

