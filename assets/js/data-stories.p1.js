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
