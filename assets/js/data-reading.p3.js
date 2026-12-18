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

