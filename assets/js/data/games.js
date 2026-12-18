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
