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

/* normalize legacy stories with object sentences */
(function () {
  try {
    var D = window.EA_DATA;
    if (!D || !D.stories) return;
    D.stories.forEach(function (s) {
      if (Array.isArray(s.sentences) && s.sentences.length && typeof s.sentences[0] === 'object') {
        s.fa = s.sentences.map(function (x) { return (x && x.fa) || ''; });
        s.sentences = s.sentences.map(function (x) { return (x && x.en) || ''; });
      }
      if (!s.minutes) s.minutes = s.mins || 2;
      if (!Array.isArray(s.fa)) s.fa = [];
      if (!s.vocab) s.vocab = [];
    });
  } catch (e) { console.error('normalize stories err', e); }
})();
