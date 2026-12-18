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
