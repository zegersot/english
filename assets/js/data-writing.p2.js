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
