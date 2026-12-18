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
