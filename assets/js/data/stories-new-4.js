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
