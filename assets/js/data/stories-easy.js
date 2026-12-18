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
