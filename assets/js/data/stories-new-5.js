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
