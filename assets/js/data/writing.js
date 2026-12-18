/* داده‌های آموزش نوشتن، املا و جمله‌سازی */
(function () {
  'use strict';
  window.EA_DATA = window.EA_DATA || {};

  /* راهنمای نوشتن ۲۶ حرف: شکل بزرگ، کوچک، مراحل و نکته */
  EA_DATA.letterGuides = [
    { id: 'a', upper: 'A', lower: 'a', steps: ['از بالا شروع کن و دو خط کج بکش', 'وسط را با یک خط وصل کن', 'برای a کوچک: دایره بکش و یک خط کوتاه کنارش بگذار'], tip: 'a مثل سیب، اول دایره بعد خط.' },
    { id: 'b', upper: 'B', lower: 'b', steps: ['یک خط بلند عمودی بکش', 'دو شکم گرد به سمت راست اضافه کن', 'برای b کوچک: اول خط بلند، بعد یک شکم'], tip: 'b کوچک یک خط بلند دارد که بالا می‌رود.' },
    { id: 'c', upper: 'C', lower: 'c', steps: ['از بالا شروع کن و یک قوس باز به چپ بکش', 'انتهای قوس را کمی به راست برگردان'], tip: 'c مثل یک هلال باز است.' },
    { id: 'd', upper: 'D', lower: 'd', steps: ['یک خط بلند عمودی بکش', 'یک شکم بزرگ به سمت راست ببند', 'برای d کوچک: اول دایره، بعد خط بلند در سمت راست'], tip: 'd کوچک برعکس b است؛ خط بلندش سمت راست است.' },
    { id: 'e', upper: 'E', lower: 'e', steps: ['یک خط عمودی بکش', 'سه خط افقی از بالا به پایین اضافه کن', 'برای e کوچک: یک دایره باز بکش و خط وسط را ادامه بده'], tip: 'e کوچک شبیه یک حلقه باز است.' },
    { id: 'f', upper: 'F', lower: 'f', steps: ['یک خط بلند عمودی بکش', 'خط افقی در بالا و خط کوتاه‌تر در وسط اضافه کن', 'برای f کوچک: خط بلند با یک قوس کوچک در بالا و خط وسط'], tip: 'f کوچک از بالا قلاب دارد.' },
    { id: 'g', upper: 'G', lower: 'g', steps: ['یک دایره بزرگ بکش و دهانش را باز بگذار', 'در سمت راست یک خط کوتاه به داخل ببر', 'برای g کوچک: دایره بکش و دنباله‌اش را پایین ببر'], tip: 'g کوچک دنباله دارد که زیر خط می‌رود.' },
    { id: 'h', upper: 'H', lower: 'h', steps: ['دو خط عمودی بلند بکش', 'وسط آن‌ها را با یک خط افقی وصل کن', 'برای h کوچک: خط بلند، بعد یک قوس کوچک'], tip: 'h کوچک یک کوه کوچک دارد.' },
    { id: 'i', upper: 'I', lower: 'i', steps: ['یک خط عمودی بکش', 'در بالا و پایین خط تزئینی کوتاه بگذار (I بزرگ)', 'برای i کوچک: یک خط کوتاه و یک نقطه بالای آن'], tip: 'i کوچک نقطه دارد!' },
    { id: 'j', upper: 'J', lower: 'j', steps: ['یک خط عمودی بکش و در پایین به چپ قلاب بده', 'برای J بزرگ خط بالایی هم اضافه کن', 'برای j کوچک: قلاب کوتاه و یک نقطه در بالا'], tip: 'j کوچک مثل i است ولی دنباله‌اش پایین می‌رود.' },
    { id: 'k', upper: 'K', lower: 'k', steps: ['یک خط بلند عمودی بکش', 'دو خط کج از وسط به بالا و پایین بکش', 'برای k کوچک: خط بلند و یک زاویه کوچک در وسط'], tip: 'k یک خط و دو دست دارد.' },
    { id: 'l', upper: 'L', lower: 'l', steps: ['یک خط بلند عمودی بکش', 'در پایین یک خط افقی به راست بکش (L بزرگ)', 'برای l کوچک فقط یک خط بلند عمودی بکش'], tip: 'l کوچک ساده‌ترین حرف است: یک خط بلند.' },
    { id: 'm', upper: 'M', lower: 'm', steps: ['دو خط عمودی بلند بکش', 'از بالا دو خط کج به وسط بکش (M بزرگ)', 'برای m کوچک: یک خط کوتاه و دو قوس کوچک'], tip: 'm کوچک دو کوه کوچک دارد.' },
    { id: 'n', upper: 'N', lower: 'n', steps: ['دو خط عمودی بکش', 'یک خط کج از بالای چپ به پایین راست بکش', 'برای n کوچک: یک خط کوتاه و یک قوس'], tip: 'n کوچک یک کوه دارد و m دو کوه.' },
    { id: 'o', upper: 'O', lower: 'o', steps: ['از بالا شروع کن', 'یک دایره کامل بکش و به نقطه شروع برگرد'], tip: 'o مثل یک حلقه گرد است.' },
    { id: 'p', upper: 'P', lower: 'p', steps: ['یک خط بلند عمودی بکش', 'یک شکم گرد در بالا به سمت راست اضافه کن', 'برای p کوچک: خط بلند به پایین می‌رود و شکم بالا است'], tip: 'p کوچک دنباله‌اش پایین خط است.' },
    { id: 'q', upper: 'Q', lower: 'q', steps: ['یک دایره بزرگ بکش', 'یک خط کوتاه کج از پایین دایره به بیرون بکش', 'برای q کوچک: دایره و یک خط عمودی در سمت راست که پایین می‌رود'], tip: 'q کوچک برعکس p است؛ خطش سمت راست است.' },
    { id: 'r', upper: 'R', lower: 'r', steps: ['یک خط بلند عمودی بکش', 'یک شکم کوچک در بالا بکش', 'یک خط کج از وسط به پایین راست بکش (R بزرگ)', 'برای r کوچک: خط کوتاه و یک قوس کوچک'], tip: 'r کوچک یک دست کوچک دارد.' },
    { id: 's', upper: 'S', lower: 's', steps: ['از بالا به راست قوس بکش', 'بعد به چپ برگرد', 'در پایین دوباره به راست قوس بکش'], tip: 's مثل یک مار موج‌دار است.' },
    { id: 't', upper: 'T', lower: 't', steps: ['یک خط افقی در بالا بکش', 'یک خط عمودی از وسط آن پایین بیاور', 'برای t کوچک: خط عمودی با یک خط کوتاه در بالا'], tip: 't کوچک یک صلیب کوچک است.' },
    { id: 'u', upper: 'U', lower: 'u', steps: ['از بالا یک خط به پایین بکش', 'در پایین قوس بزن و بالا بیا', 'برای u کوچک همین شکل را کوتاه‌تر بکش'], tip: 'u مثل یک لیوان است.' },
    { id: 'v', upper: 'V', lower: 'v', steps: ['از بالا به راست یک خط کج به پایین بکش', 'از همان نقطه پایین به بالا چپ برگرد'], tip: 'v مثل یک علامت تیک بزرگ است.' },
    { id: 'w', upper: 'W', lower: 'w', steps: ['دو خط کج به پایین بکش', 'بین آن‌ها یک خط کج به بالا بکش', 'دوباره به پایین و بالا برو (W بزرگ)', 'برای w کوچک همان شکل را کوچک‌تر بکش'], tip: 'w مثل دو v کنار هم است.' },
    { id: 'x', upper: 'X', lower: 'x', steps: ['از بالا چپ به پایین راست یک خط کج بکش', 'از بالا راست به پایین چپ خط دیگری بکش'], tip: 'x مثل یک ضربدر است.' },
    { id: 'y', upper: 'Y', lower: 'y', steps: ['دو خط کج از بالا به وسط بکش (مثل V)', 'از وسط یک خط عمودی به پایین بکش', 'برای y کوچک: یک خط کوتاه کج و یک خط بلند که پایین می‌رود'], tip: 'y کوچک دنباله‌اش زیر خط می‌رود.' },
    { id: 'z', upper: 'Z', lower: 'z', steps: ['یک خط افقی از چپ به راست بکش', 'یک خط کج به پایین چپ بکش', 'یک خط افقی به راست بکش'], tip: 'z مثل یک زیگزاگ تند است.' }
  ];

  /* حروف‌هایی که شکلشان شبیه هم است؛ برای تمرین تشخیص حرف درست */
  EA_DATA.letterTwins = {
    b: ['b', 'd', 'p', 'q'], d: ['d', 'b', 'q', 'p'], p: ['p', 'q', 'b', 'd'], q: ['q', 'p', 'd', 'b'],
    m: ['m', 'n', 'w', 'r'], n: ['n', 'm', 'h', 'r'], u: ['u', 'n', 'v', 'a'], i: ['i', 'l', 'j', 't'],
    l: ['l', 'i', 'j', 't'], e: ['e', 'c', 'a', 'o'], a: ['a', 'e', 'o', 'c'], g: ['g', 'q', 'a', 'j'],
    h: ['h', 'n', 'b', 'k'], f: ['f', 't', 'l', 'e'], t: ['t', 'f', 'l', 'i'], v: ['v', 'u', 'w', 'y'],
    w: ['w', 'v', 'm', 'u'], y: ['y', 'v', 'j', 'g'], s: ['s', 'z', 'c', 'e'], z: ['z', 's', 'x', 'c'],
    c: ['c', 'e', 'o', 'g'], o: ['o', 'a', 'c', 'q'], r: ['r', 'n', 'p', 'm'], k: ['k', 'h', 'x', 'r'],
    j: ['j', 'i', 'g', 'y'], x: ['x', 'k', 's', 'z']
  };

  /* کلمه‌های تکمیلی برای نوشتن و املا (بعضی در بانک واژگان هم هستند) */
  var extra = [
    ['hat', 'کلاه', '🎩', 1], ['cup', 'فنجان', '☕', 1], ['fox', 'روباه', '🦊', 1], ['jam', 'مربا', '🍯', 1],
    ['big', 'بزرگ', '🔵', 1], ['pig', 'خوک', '🐷', 1], ['top', 'بالا', '🔝', 1], ['box', 'جعبه', '📦', 1],
    ['van', 'ون', '🚐', 1], ['ant', 'مورچه', '🐜', 1], ['owl', 'جغد', '🦉', 1], ['bee', 'زنبور', '🐝', 1],
    ['hen', 'مرغ', '🐔', 1], ['pot', 'قابلمه', '🍲', 1], ['mop', 'تی', '🧹', 1], ['net', 'تور', '🥅', 1],
    ['sit', 'نشستن', '🪑', 1], ['tap', 'ضربه زدن', '👆', 1], ['dig', 'کندن', '⛏️', 1], ['hot', 'داغ', '🔥', 1],
    ['bug', 'حشره', '🐛', 1], ['fun', 'تفریح', '🎉', 1], ['hug', 'بغل', '🤗', 1], ['rub', 'مالیدن', '🧴', 1],
    ['cut', 'بریدن', '✂️', 1], ['put', 'گذاشتن', '📦', 1], ['log', 'تنه درخت', '🪵', 1], ['ten', 'ده', '🔟', 1],
    ['fin', 'باله', '🐟', 1], ['jug', 'پارچ', '🫗', 1], ['win', 'بردن', '🏆', 1], ['zip', 'زیپ', '🤐', 1],
    ['run', 'دویدن', '🏃', 1], ['fly', 'پرواز کردن', '🕊️', 1], ['sky', 'آسمان', '🌤️', 1], ['toy', 'اسباب‌بازی', '🧸', 1],
    ['sea', 'دریا', '🌊', 1], ['tea', 'چای', '🍵', 1], ['pie', 'پای', '🥧', 1], ['key', 'کلید', '🔑', 1],
    ['kite', 'بادبادک', '🪁', 2], ['nose', 'بینی', '👃', 2], ['hand', 'دست', '✋', 2], ['home', 'خانه', '🏠', 2],
    ['book', 'کتاب', '📖', 2], ['cake', 'کیک', '🎂', 2], ['milk', 'شیر', '🥛', 2], ['tree', 'درخت', '🌳', 2],
    ['star', 'ستاره', '⭐', 2], ['bird', 'پرنده', '🐦', 2], ['rain', 'باران', '🌧️', 2], ['frog', 'قورباغه', '🐸', 2],
    ['duck', 'اردک', '🦆', 2], ['bear', 'خرس', '🐻', 2], ['lion', 'شیر', '🦁', 2], ['ship', 'کشتی', '🚢', 2],
    ['door', 'در', '🚪', 2], ['baby', 'نوزاد', '👶', 2], ['bell', 'زنگ', '🔔', 2], ['pink', 'صورتی', '🩷', 2],
    ['jump', 'پریدن', '🦘', 2], ['kick', 'لگد زدن', '🦵', 2], ['play', 'بازی کردن', '🎮', 2], ['sing', 'آواز خواندن', '🎤', 2],
    ['ring', 'انگشتر', '💍', 2], ['king', 'پادشاه', '👑', 2], ['song', 'آهنگ', '🎵', 2], ['long', 'بلند', '📏', 2],
    ['look', 'نگاه کردن', '👀', 2], ['cook', 'آشپزی کردن', '👨‍🍳', 2], ['good', 'خوب', '👍', 2], ['food', 'غذا', '🍔', 2],
    ['moon', 'ماه', '🌙', 2], ['boat', 'قایق', '🚤', 2], ['fish', 'ماهی', '🐟', 2], ['coat', 'پالتو', '🧥', 2],
    ['chair', 'صندلی', '🪑', 2], ['sheep', 'گوسفند', '🐑', 2], ['green', 'سبز', '🟢', 2], ['three', 'سه', '3️⃣', 2],
    ['house', 'خانه', '🏠', 2], ['horse', 'اسب', '🐴', 2], ['shirt', 'پیراهن', '👕', 2], ['train', 'قطار', '🚂', 2],
    ['snail', 'حلزون', '🐌', 2], ['cloud', 'ابر', '☁️', 2], ['sweet', 'شیرین', '🍬', 2], ['light', 'نور', '💡', 2],
    ['night', 'شب', '🌙', 2], ['apple', 'سیب', '🍎', 2], ['house', 'خانه', '🏠', 2], ['water', 'آب', '💧', 2],
    ['happy', 'خوشحال', '😊', 2], ['table', 'میز', '🪵', 2], ['tiger', 'ببر', '🐯', 2], ['pizza', 'پیتزا', '🍕', 2],
    ['flower', 'گل', '🌸', 2], ['pencil', 'مداد', '✏️', 2], ['banana', 'موز', '🍌', 2], ['orange', 'پرتقال', '🍊', 2],
    ['rabbit', 'خرگوش', '🐰', 2], ['turtle', 'لاک‌پشت', '🐢', 2], ['pencil', 'مداد', '✏️', 2], ['school', 'مدرسه', '🏫', 2],
    ['friend', 'دوست', '🤝', 2], ['family', 'خانواده', '👨‍👩‍👧‍👦', 2], ['summer', 'تابستان', '☀️', 2], ['winter', 'زمستان', '❄️', 2],
    ['garden', 'باغ', '🏡', 2], ['yellow', 'زرد', '🟡', 2], ['purple', 'بنفش', '🟣', 2], ['letter', 'نامه', '✉️', 2],
    ['kitten', 'بچه‌گربه', '🐱', 2], ['puppy', 'بچه‌سگ', '🐶', 2], ['monkey', 'میمون', '🐒', 2], ['window', 'پنجره', '🪟', 2],
    ['rabbit', 'خرگوش', '🐰', 2], ['pretty', 'زیبا', '🌸', 2], ['little', 'کوچک', '🤏', 2], ['mother', 'مادر', '👩', 2],
    ['father', 'پدر', '👨', 2], ['sister', 'خواهر', '👧', 2], ['brother', 'برادر', '👦', 2], ['people', 'مردم', '👥', 2],
    ['beautiful', 'زیبا', '🌺', 3], ['elephant', 'فیل', '🐘', 3], ['butterfly', 'پروانه', '🦋', 3], ['rainbow', 'رنگین‌کمان', '🌈', 3],
    ['birthday', 'تولد', '🎂', 3], ['breakfast', 'صبحانه', '🥞', 3], ['homework', 'تکلیف', '📚', 3], ['chocolate', 'شکلات', '🍫', 3],
    ['mountain', 'کوه', '⛰️', 3], ['dinosaur', 'دایناسور', '🦕', 3], ['sandwich', 'ساندویچ', '🥪', 3], ['adventure', 'ماجراجویی', '🧭', 3],
    ['dangerous', 'خطرناک', '⚠️', 3], ['wonderful', 'شگفت‌انگیز', '🌟', 3], ['important', 'مهم', '❗', 3], ['vegetable', 'سبزیجات', '🥦', 3],
    ['crocodile', 'تمساح', '🐊', 3], ['favorite', 'مورد علاقه', '💖', 3], ['different', 'متفاوت', '🔀', 3], ['computer', 'کامپیوتر', '💻', 3],
    ['astronaut', 'فضانورد', '🧑‍🚀', 3], ['champion', 'قهرمان', '🏆', 3], ['umbrella', 'چتر', '☂️', 3], ['dolphin', 'دلفین', '🐬', 3],
    ['parachute', 'چتر نجات', '🪂', 3], ['squirrel', 'سنجاب', '🐿️', 3], ['chameleon', 'آفتاب‌پرست', '🦎', 3], ['strawberry', 'توت‌فرنگی', '🍓', 3],
    ['watermelon', 'هندوانه', '🍉', 3], ['grandmother', 'مادربزرگ', '👵', 3], ['grandfather', 'پدربزرگ', '👴', 3], ['library', 'کتابخانه', '📚', 3],
    ['treasure', 'گنج', '💎', 3], ['mystery', 'معما', '🕵️', 3], ['invention', 'اختراع', '💡', 3], ['celebrate', 'جشن گرفتن', '🎉', 3]
  ];

  /* کلمه‌های پرکاربرد زندگی روزمره (خانه، لباس، غذا، بدن، کارها، صفت‌ها، شهر، زمان) */
  var extraMore = [
    ['room', 'اتاق', '🛏️', 2], ['wall', 'دیوار', '🧱', 2], ['floor', 'کف زمین', '⬇️', 2], ['roof', 'سقف', '🏠', 2],
    ['lamp', 'چراغ', '💡', 2], ['clock', 'ساعت دیواری', '🕰️', 2], ['sofa', 'مبل', '🛋️', 2], ['desk', 'میز تحریر', '🗄️', 2],
    ['shelf', 'قفسه', '📚', 2], ['bag', 'کیف', '👝', 2], ['key', 'کلید', '🔑', 1], ['lock', 'قفل', '🔒', 2],
    ['plate', 'بشقاب', '🍽️', 2], ['spoon', 'قاشق', '🥄', 2], ['fork', 'چنگال', '🍴', 2], ['knife', 'چاقو', '🔪', 3],
    ['bowl', 'کاسه', '🥣', 2], ['bottle', 'بطری', '🍼', 2], ['glass', 'لیوان', '🥛', 2], ['towel', 'حوله', '🧺', 2],
    ['soap', 'صابون', '🧼', 2], ['brush', 'برس', '🪥', 2], ['comb', 'شانه', '💈', 2], ['mirror', 'آینه', '🪞', 2],
    ['pillow', 'بالش', '🛌', 2], ['blanket', 'پتو', '🛌', 2], ['carpet', 'فرش', '🧶', 2], ['basket', 'سبد', '🧺', 2],
    ['bucket', 'سطل', '🪣', 2], ['broom', 'جارو', '🧹', 2], ['phone', 'تلفن', '📱', 2], ['camera', 'دوربین', '📷', 2],
    ['radio', 'رادیو', '📻', 2], ['laptop', 'لپ‌تاپ', '💻', 3], ['charger', 'شارژر', '🔌', 3], ['button', 'دکمه', '🔘', 2],
    ['stove', 'اجاق', '🔥', 2], ['fridge', 'یخچال', '🧊', 3], ['oven', 'فر', '🍞', 2], ['sink', 'سینک ظرفشویی', '🚰', 2],
    ['yard', 'حیاط', '🏡', 2], ['gate', 'درب حیاط', '🚪', 2], ['stairs', 'پله‌ها', '🪜', 2], ['kitchen', 'آشپزخانه', '🍳', 3],
    ['bathroom', 'حمام', '🛁', 3], ['bedroom', 'اتاق خواب', '🛏️', 3], ['pants', 'شلوار', '👖', 2], ['dress', 'پیراهن زنانه', '👗', 2],
    ['skirt', 'دامن', '👗', 2], ['jacket', 'کاپشن', '🧥', 2], ['shoe', 'کفش', '👟', 2], ['sock', 'جوراب', '🧦', 1],
    ['boot', 'چکمه', '🥾', 2], ['belt', 'کمربند', '🎽', 2], ['glove', 'دستکش', '🧤', 2], ['scarf', 'شال گردن', '🧣', 2],
    ['shorts', 'شورت', '🩳', 2], ['jeans', 'شلوار جین', '👖', 2], ['sweater', 'پلیور', '🧶', 3], ['pocket', 'جیب', '👖', 2],
    ['glasses', 'عینک', '👓', 2], ['sandals', 'صندل', '🩴', 3], ['butter', 'کره', '🧈', 2], ['honey', 'عسل', '🍯', 2],
    ['sugar', 'شکر', '🍬', 2], ['salt', 'نمک', '🧂', 2], ['oil', 'روغن', '🫗', 2], ['burger', 'همبرگر', '🍔', 2],
    ['fries', 'سیب‌زمینی سرخ‌کرده', '🍟', 2], ['juice', 'آبمیوه', '🧃', 2], ['meat', 'گوشت', '🥩', 2], ['fruit', 'میوه', '🍎', 2],
    ['melon', 'طالبی', '🍈', 2], ['carrot', 'هویج', '🥕', 2], ['potato', 'سیب‌زمینی', '🥔', 2], ['tomato', 'گوجه‌فرنگی', '🍅', 2],
    ['onion', 'پیاز', '🧅', 2], ['beans', 'لوبیا', '🫘', 2], ['corn', 'ذرت', '🌽', 2], ['peas', 'نخود فرنگی', '🟢', 2],
    ['nuts', 'آجیل', '🥜', 2], ['cookie', 'کلوچه', '🍪', 2], ['candy', 'آب‌نبات', '🍬', 2], ['snack', 'میان‌وعده', '🥨', 2],
    ['lunch', 'ناهار', '🍱', 2], ['dinner', 'شام', '🍽️', 2], ['yogurt', 'ماست', '🍶', 3], ['pancake', 'پنکیک', '🥞', 2],
    ['popcorn', 'پاپ‌کورن', '🍿', 2], ['pepper', 'فلفل', '🌶️', 2], ['pumpkin', 'کدو حلوایی', '🎃', 2], ['cream', 'خامه', '🍦', 2],
    ['picnic', 'پیک‌نیک', '🧺', 2], ['restaurant', 'رستوران', '🍽️', 3], ['goat', 'بز', '🐐', 2], ['chick', 'جوجه', '🐤', 2],
    ['mouse', 'موش', '🐭', 2], ['rat', 'موش', '🐀', 2], ['wolf', 'گرگ', '🐺', 2], ['zebra', 'گورخر', '🦓', 2],
    ['panda', 'پاندا', '🐼', 2], ['koala', 'کوالا', '🐨', 2], ['kangaroo', 'کانگورو', '🦘', 3], ['snake', 'مار', '🐍', 2],
    ['spider', 'عنکبوت', '🕷️', 2], ['insect', 'حشره', '🐛', 2], ['whale', 'نهنگ', '🐋', 2], ['shark', 'کوسه', '🦈', 2],
    ['crab', 'خرچنگ', '🦀', 2], ['eagle', 'عقاب', '🦅', 2], ['parrot', 'طوطی', '🦜', 2], ['farm', 'مزرعه', '🚜', 2],
    ['zoo', 'باغ‌وحش', '🦁', 1], ['deer', 'گوزن', '🦌', 2], ['camel', 'شتر', '🐫', 2], ['donkey', 'الاغ', '🐴', 2],
    ['pet', 'حیوان خانگی', '🐕', 1], ['snow', 'برف', '❄️', 2], ['wind', 'باد', '🌬️', 2], ['storm', 'طوفان', '⛈️', 2],
    ['thunder', 'رعدوبرق', '🌩️', 2], ['leaf', 'برگ', '🍃', 2], ['grass', 'چمن', '🌱', 2], ['plant', 'گیاه', '🪴', 2],
    ['seed', 'دانه', '🌰', 2], ['forest', 'جنگل', '🌲', 2], ['river', 'رودخانه', '🏞️', 2], ['lake', 'دریاچه', '🏞️', 2],
    ['ocean', 'اقیانوس', '🌊', 2], ['beach', 'ساحل', '🏖️', 2], ['sand', 'شن', '🏖️', 2], ['stone', 'سنگ', '🪨', 2],
    ['rock', 'صخره', '🪨', 2], ['hill', 'تپه', '⛰️', 2], ['island', 'جزیره', '🏝️', 2], ['cave', 'غار', '🕳️', 2],
    ['fire', 'آتش', '🔥', 2], ['smoke', 'دود', '💨', 2], ['ice', 'یخ', '🧊', 2], ['mud', 'گِل', '🟤', 2],
    ['earth', 'زمین', '🌍', 2], ['world', 'جهان', '🌍', 2], ['spring', 'بهار', '🌸', 2], ['autumn', 'پاییز', '🍂', 2],
    ['sunny', 'آفتابی', '☀️', 2], ['rainy', 'بارانی', '🌧️', 2], ['windy', 'بادی', '🌬️', 2], ['cloudy', 'ابری', '☁️', 2],
    ['cold', 'سرد', '🥶', 1], ['warm', 'گرم', '🌤️', 2], ['cool', 'خنک', '😎', 2], ['wet', 'خیس', '💦', 2],
    ['dry', 'خشک', '🏜️', 2], ['head', 'سر', '🙂', 1], ['face', 'صورت', '😊', 1], ['hair', 'مو', '💇', 2],
    ['eye', 'چشم', '👁️', 2], ['ear', 'گوش', '👂', 2], ['mouth', 'دهان', '👄', 2], ['tooth', 'دندان', '🦷', 2],
    ['neck', 'گردن', '🧣', 2], ['arm', 'بازو', '💪', 2], ['leg', 'پا', '🦵', 2], ['knee', 'زانو', '🦵', 2],
    ['foot', 'پا', '🦶', 2], ['toe', 'انگشت پا', '🦶', 2], ['finger', 'انگشت', '👆', 2], ['heart', 'قلب', '❤️', 2],
    ['skin', 'پوست', '🧴', 2], ['doctor', 'پزشک', '👨‍⚕️', 2], ['nurse', 'پرستار', '👩‍⚕️', 2], ['dentist', 'دندان‌پزشک', '🦷', 3],
    ['hospital', 'بیمارستان', '🏥', 3], ['medicine', 'دارو', '💊', 3], ['sick', 'بیمار', '🤒', 2], ['healthy', 'سالم', '💪', 3],
    ['tired', 'خسته', '😴', 2], ['sleepy', 'خواب‌آلود', '😪', 2], ['hungry', 'گرسنه', '🍽️', 2], ['thirsty', 'تشنه', '🥤', 2],
    ['rest', 'استراحت', '🛋️', 2], ['mom', 'مامان', '👩', 1], ['boy', 'پسر', '👦', 1], ['girl', 'دختر', '👧', 2],
    ['man', 'مرد', '👨', 1], ['woman', 'زن', '👩', 2], ['child', 'کودک', '🧒', 2], ['aunt', 'خاله یا عمه', '👩', 2],
    ['uncle', 'عمو یا دایی', '👨', 2], ['cousin', 'پسرخاله یا دخترعمو', '🧑', 2], ['grandma', 'مادربزرگ', '👵', 2], ['grandpa', 'پدربزرگ', '👴', 2],
    ['neighbor', 'همسایه', '🏘️', 3], ['teacher', 'معلم', '👩‍🏫', 2], ['farmer', 'کشاورز', '👨‍🌾', 2], ['driver', 'راننده', '🚗', 2],
    ['pilot', 'خلبان', '👨‍✈️', 2], ['police', 'پلیس', '👮', 2], ['worker', 'کارگر', '👷', 2], ['singer', 'خواننده', '🎤', 2],
    ['artist', 'هنرمند', '🎨', 2], ['player', 'بازیکن', '⚽', 2], ['student', 'دانش‌آموز', '🧑‍🎓', 2], ['class', 'کلاس', '🏫', 2],
    ['page', 'صفحه', '📄', 2], ['pen', 'خودکار', '🖊️', 2], ['eraser', 'پاک‌کن', '🧽', 2], ['ruler', 'خط‌کش', '📏', 2],
    ['paper', 'کاغذ', '📄', 2], ['glue', 'چسب', '🧴', 2], ['scissors', 'قیچی', '✂️', 2], ['crayon', 'مدادشمعی', '🖍️', 2],
    ['paint', 'رنگ', '🎨', 2], ['lesson', 'درس', '📘', 2], ['answer', 'جواب', '✅', 2], ['word', 'کلمه', '🔤', 2],
    ['picture', 'تصویر', '🖼️', 2], ['music', 'موسیقی', '🎵', 2], ['math', 'ریاضی', '🔢', 2], ['test', 'آزمون', '📝', 2],
    ['notebook', 'دفتر', '📓', 2], ['marker', 'ماژیک', '🖍️', 2], ['map', 'نقشه', '🗺️', 1], ['number', 'عدد', '🔢', 2],
    ['walk', 'راه رفتن', '🚶', 2], ['stand', 'ایستادن', '🧍', 2], ['eat', 'خوردن', '🍽️', 1], ['drink', 'نوشیدن', '🥤', 2],
    ['sleep', 'خوابیدن', '😴', 2], ['wake', 'بیدار شدن', '⏰', 2], ['wash', 'شستن', '🧼', 2], ['dance', 'رقصیدن', '💃', 2],
    ['swim', 'شنا کردن', '🏊', 2], ['ride', 'سوار شدن', '🚲', 2], ['drive', 'رانندگی کردن', '🚗', 2], ['climb', 'بالا رفتن', '🧗', 2],
    ['catch', 'گرفتن', '🧤', 2], ['throw', 'پرتاب کردن', '⚾', 2], ['push', 'هل دادن', '🚪', 2], ['pull', 'کشیدن', '🪢', 2],
    ['open', 'باز کردن', '🚪', 2], ['close', 'بستن', '🚪', 2], ['give', 'دادن', '🎁', 2], ['take', 'برداشتن', '🤲', 2],
    ['make', 'ساختن', '🛠️', 2], ['see', 'دیدن', '👀', 1], ['watch', 'تماشا کردن', '📺', 2], ['listen', 'گوش دادن', '👂', 2],
    ['speak', 'صحبت کردن', '🗣️', 2], ['talk', 'حرف زدن', '💬', 2], ['tell', 'گفتن', '🗨️', 2], ['ask', 'پرسیدن', '❓', 2],
    ['help', 'کمک کردن', '🤝', 2], ['work', 'کار کردن', '💼', 2], ['clean', 'تمیز کردن', '🧹', 2], ['draw', 'نقاشی کشیدن', '✏️', 2],
    ['read', 'خواندن', '📖', 2], ['write', 'نوشتن', '✍️', 2], ['count', 'شمردن', '🔢', 2], ['find', 'پیدا کردن', '🔍', 2],
    ['lose', 'گم کردن', '🧦', 2], ['buy', 'خریدن', '🛒', 2], ['sell', 'فروختن', '🏪', 2], ['pay', 'پرداخت کردن', '💳', 2],
    ['wait', 'صبر کردن', '⏳', 2], ['stop', 'ایستادن', '🛑', 2], ['start', 'شروع کردن', '🚦', 2], ['live', 'زندگی کردن', '🏡', 2],
    ['love', 'دوست داشتن', '❤️', 2], ['need', 'نیاز داشتن', '🙏', 2], ['think', 'فکر کردن', '🤔', 2], ['smile', 'لبخند زدن', '😊', 2],
    ['laugh', 'خندیدن', '😂', 2], ['cry', 'گریه کردن', '😢', 2], ['share', 'قسمت کردن', '🤝', 2], ['carry', 'حمل کردن', '🎒', 2],
    ['hold', 'نگه داشتن', '🤲', 2], ['touch', 'لمس کردن', '👆', 2], ['smell', 'بو کردن', '👃', 2], ['taste', 'چشیدن', '👅', 2],
    ['build', 'ساختن', '🧱', 2], ['fix', 'تعمیر کردن', '🔧', 1], ['break', 'شکستن', '💔', 2], ['turn', 'چرخیدن', '🔄', 2],
    ['move', 'حرکت کردن', '🏃', 2], ['bring', 'آوردن', '📦', 2], ['meet', 'ملاقات کردن', '🤝', 2], ['visit', 'بازدید کردن', '🏛️', 2],
    ['travel', 'سفر کردن', '✈️', 2], ['hurry', 'عجله کردن', '🏃', 2], ['small', 'کوچک', '🔹', 1], ['tall', 'بلندقد', '🧍', 2],
    ['short', 'کوتاه', '📏', 2], ['old', 'پیر یا قدیمی', '👴', 1], ['new', 'جدید', '✨', 2], ['young', 'جوان', '🧒', 2],
    ['bad', 'بد', '👎', 2], ['sad', 'غمگین', '😢', 2], ['angry', 'عصبانی', '😠', 2], ['dirty', 'کثیف', '🧽', 2],
    ['fast', 'سریع', '⚡', 2], ['slow', 'آهسته', '🐢', 2], ['loud', 'بلند (صدا)', '📢', 2], ['quiet', 'ساکت', '🤫', 2],
    ['hard', 'سخت', '🧱', 2], ['soft', 'نرم', '☁️', 2], ['strong', 'قوی', '💪', 2], ['weak', 'ضعیف', '🪶', 2],
    ['kind', 'مهربان', '💗', 2], ['funny', 'خنده‌دار', '😂', 2], ['nice', 'خوب و مهربان', '😊', 2], ['sour', 'ترش', '🍋', 2],
    ['salty', 'شور', '🧂', 2], ['fresh', 'تازه', '🥬', 2], ['ready', 'آماده', '✅', 2], ['busy', 'پرمشغله', '🐝', 2],
    ['free', 'آزاد', '🕊️', 2], ['easy', 'آسان', '😌', 2], ['early', 'زود', '🌅', 2], ['late', 'دیر', '🌙', 2],
    ['right', 'درست', '✅', 2], ['wrong', 'غلط', '❌', 2], ['same', 'یکسان', '🟰', 2], ['empty', 'خالی', '🕳️', 2],
    ['full', 'پر', '🈵', 2], ['high', 'بالا', '🔝', 2], ['low', 'پایین', '🔽', 2], ['near', 'نزدیک', '📍', 2],
    ['far', 'دور', '🏞️', 2], ['first', 'اول', '1️⃣', 2], ['last', 'آخر', '🔚', 2], ['next', 'بعدی', '➡️', 2],
    ['second', 'دوم', '2️⃣', 2], ['third', 'سوم', '3️⃣', 2], ['shop', 'مغازه', '🏪', 2], ['store', 'فروشگاه', '🏬', 2],
    ['market', 'بازار', '🛒', 2], ['bank', 'بانک', '🏦', 2], ['street', 'خیابان', '🛣️', 2], ['road', 'جاده', '🛣️', 2],
    ['city', 'شهر', '🏙️', 2], ['town', 'شهرک', '🏘️', 2], ['village', 'روستا', '🏡', 3], ['car', 'ماشین', '🚗', 1],
    ['taxi', 'تاکسی', '🚕', 2], ['plane', 'هواپیما', '✈️', 2], ['bike', 'دوچرخه', '🚲', 2], ['truck', 'کامیون', '🚚', 2],
    ['wheel', 'چرخ', '🛞', 2], ['ticket', 'بلیت', '🎫', 2], ['station', 'ایستگاه', '🚉', 2], ['airport', 'فرودگاه', '🛫', 3],
    ['hotel', 'هتل', '🏨', 2], ['museum', 'موزه', '🏛️', 2], ['cinema', 'سینما', '🎬', 2], ['playground', 'زمین بازی', '🛝', 3],
    ['pool', 'استخر', '🏊', 2], ['bridge', 'پل', '🌉', 2], ['day', 'روز', '☀️', 1], ['morning', 'صبح', '🌅', 2],
    ['noon', 'ظهر', '☀️', 2], ['evening', 'عصر', '🌆', 2], ['today', 'امروز', '📅', 2], ['tomorrow', 'فردا', '📅', 3],
    ['yesterday', 'دیروز', '📅', 3], ['week', 'هفته', '🗓️', 2], ['month', 'ماه', '🗓️', 2], ['year', 'سال', '🗓️', 2],
    ['hour', 'ساعت', '⏰', 2], ['minute', 'دقیقه', '⏱️', 2], ['before', 'قبل از', '⬅️', 2], ['always', 'همیشه', '♾️', 2],
    ['never', 'هرگز', '🚫', 2], ['often', 'اغلب', '🔁', 2], ['sometimes', 'گاهی', '🔁', 3], ['now', 'حالا', '📍', 2],
    ['soon', 'به‌زودی', '⏳', 2], ['again', 'دوباره', '🔁', 2], ['very', 'خیلی', '❗', 2], ['with', 'با', '🤝', 1],
    ['from', 'از', '⬅️', 1], ['into', 'به داخل', '📥', 2], ['about', 'درباره', '💭', 2], ['under', 'زیر', '⬇️', 2],
    ['over', 'روی', '⬆️', 2], ['between', 'بین', '↔️', 2], ['because', 'چون', '💡', 2], ['people', 'مردم', '👥', 2],
    ['back', 'پشت', '🔙', 1], ['sail', 'بادبان', '⛵', 2], ['tail', 'دم', '🐒', 2], ['brown', 'قهوه‌ای', '🟤', 2],
    ['knock', 'در زدن', '🚪', 2], ['wrist', 'مچ دست', '💪', 2], ['wrap', 'کادو کردن', '🎁', 2], ['doll', 'عروسک', '🪆', 2],
    ['kiss', 'بوسیدن', '😘', 2], ['off', 'خاموش', '⏹️', 1], ['puff', 'پف کردن', '💨', 2], ['buzz', 'وزوز کردن', '🐝', 2],
    ['fizz', 'شرشر کردن', '🫧', 2], ['action', 'عمل', '🎬', 2], ['vacation', 'تعطیلات', '🏖️', 3], ['nation', 'سرزمین', '🌍', 2],
    ['invitation', 'دعوت‌نامه', '💌', 3], ['direction', 'جهت', '🧭', 3], ['collection', 'مجموعه', '🗃️', 3], ['know', 'دانستن', '🧠', 2],
    ['won', 'برد', '🏆', 2], ['son', 'پسر', '👦', 2], ['pair', 'جفت', '👟', 2], ['weather', 'هوا', '🌦️', 3],
    ['four', 'چهار', '4️⃣', 2], ['hear', 'شنیدن', '👂', 2], ['here', 'اینجا', '📍', 2], ['blue', 'آبی', '🔵', 2],
    ['eight', 'هشت', '8️⃣', 2], ['which', 'کدام', '❓', 2], ['witch', 'جادوگر', '🧙‍♀️', 2], ['their', 'مال آن‌ها', '👥', 2],
    ['there', 'آنجا', '📍', 2], ['your', 'مال تو', '🫵', 2], ['cape', 'شنل', '🦸', 2], ['hope', 'امید', '🌟', 2],
    ['cute', 'بامزه', '🥰', 2], ['rope', 'طناب', '🪢', 2], ['kite', 'بادبادک', '🪁', 2], ['late', 'دیر', '🌙', 2],
    ['wait', 'صبر کردن', '⏳', 2], ['train', 'قطار', '🚂', 2], ['rain', 'باران', '🌧️', 2], ['play', 'بازی کردن', '🎮', 2],
    ['book', 'کتاب', '📖', 2], ['look', 'نگاه کردن', '👀', 2], ['good', 'خوب', '👍', 2], ['moon', 'ماه', '🌙', 2],
    ['food', 'غذا', '🍔', 2], ['school', 'مدرسه', '🏫', 2], ['cool', 'خنک', '😎', 2], ['spoon', 'قاشق', '🥄', 2],
    ['bird', 'پرنده', '🐦', 2], ['girl', 'دختر', '👧', 2], ['shirt', 'پیراهن', '👕', 2], ['turn', 'چرخیدن', '🔄', 2],
    ['hurt', 'درد گرفتن', '🤕', 2], ['water', 'آب', '💧', 2], ['flower', 'گل', '🌸', 2], ['house', 'خانه', '🏠', 2],
    ['pick', 'برداشتن', '🤏', 1], ['pack', 'بسته‌بندی کردن', '🎒', 2], ['name', 'نام', '🏷️', 2], ['game', 'بازی', '🎮', 2],
    ['this', 'این', '👉', 1], ['bath', 'حمام', '🛁', 2], ['queen', 'ملکه', '👸', 2], ['feet', 'پاها', '🦶', 2],
    ['seat', 'صندلی', '💺', 2], ['say', 'گفتن', '🗣️', 2], ['mail', 'نامه', '📮', 2], ['too', 'همچنین', '➕', 2],
    ['round', 'گرد', '⚪', 2], ['sound', 'صدا', '🔊', 2], ['found', 'پیدا کرد', '🔍', 2], ['down', 'پایین', '⬇️', 2],
    ['shout', 'فریاد زدن', '📣', 2], ['clown', 'دلقک', '🤡', 2], ['knight', 'شوالیه', '🛡️', 2], ['ball', 'توپ', '⚽', 1],
    ['call', 'زنگ زدن', '📞', 2], ['fall', 'افتادن', '🍂', 2], ['question', 'پرسش', '❓', 2], ['attention', 'توجه', '👀', 3],
    ['section', 'بخش', '📑', 3], ['fraction', 'کسر', '➗', 3]
  ];

  /* بانک یکپارچه کلمات: از بانک واژگان + کلمات تکمیلی ساخته می‌شود */
  (function buildWordBank() {
    var map = new Map();
    (EA_DATA.vocab || []).forEach(function (cat) {
      cat.words.forEach(function (item) {
        if (!/^[a-z]+$/.test(item.w)) return;
        var lv = item.w.length <= 4 ? 2 : item.w.length <= 6 ? 3 : 4;
        if (!map.has(item.w)) map.set(item.w, { w: item.w, fa: item.fa, e: item.e, level: lv, cat: cat.id, ex: item.ex });
      });
    });
    extra.concat(extraMore).concat(EA_DATA.bankMore || []).forEach(function (row) {
      var w = row[0];
      if (!/^[a-z]+$/.test(w)) return;
      if (map.has(w)) {
        var cur = map.get(w);
        if (!cur.ex) cur.ex = 'I can see a ' + w + '.';
      } else {
        map.set(w, { w: w, fa: row[1], e: row[2], level: row[3], cat: 'extra' });
      }
    });
    /* برای کلمه‌های تکمیلی یک جمله نمونه ساده بساز */
    map.forEach(function (item) {
      if (!item.ex) item.ex = 'This is a ' + item.w + '.';
    });
    EA_DATA.wordBank = Array.from(map.values());
    EA_DATA.wordIndex = {};
    EA_DATA.wordBank.forEach(function (x) { EA_DATA.wordIndex[x.w] = x; });
  })();

  /* مرحله‌های نوشتن کلمه: اول ۳ حرفی، بعد ۴، ۵ و ۶ حرفی — با کلمه‌های فراوان */
  EA_DATA.wordSteps = [3, 4, 5, 6].map(function (len) {
    var names = { 3: 'کلمه‌های ۳ حرفی', 4: 'کلمه‌های ۴ حرفی', 5: 'کلمه‌های ۵ حرفی', 6: 'کلمه‌های ۶ حرفی' };
    var words = EA_DATA.wordBank.filter(function (x) {
      return x.w.length === len && /^[a-z]+$/.test(x.w) && x.fa && x.e;
    }).map(function (x) { return x.w; });
    return { id: 'step' + len, len: len, title: names[len], words: words, target: 12 };
  });

  /* الگوهای املایی مهم */
  EA_DATA.spellingPatterns = [
    { id: 'ck', title: 'ck در پایان کلمه', rule: 'بعد از صدای کوتاه، صدای «ک» در پایان کلمه اغلب با ck نوشته می‌شود: duck، sock، kick. اما در آغاز کلمه با c یا k: cat، kite.', examples: ['duck', 'back', 'sock', 'neck', 'truck', 'kick', 'clock', 'ticket', 'black', 'pick', 'pack', 'rocket', 'pocket', 'bucket', 'jacket'], look: 'دقت کن: picnic و music در پایان c دارند، نه ck.' },
    { id: 'silent-e', title: 'e بی‌صدا (Magic e)', rule: 'وقتی e در پایان کلمه‌ای مثل cake باشد، صدای مصوت قبلش را بلند می‌کند: cap → cape، kit → kite، hop → hope. خود e خوانده نمی‌شود ولی نوشته می‌شود.', examples: ['cake', 'kite', 'nose', 'home', 'bike', 'rope', 'cute', 'late', 'cape', 'hope', 'name', 'game', 'five', 'nine'], look: 'کلمه‌های cake، bike و home از خانواده Magic e هستند.' },
    { id: 'sh-ch-th', title: 'sh، ch، th', rule: 'این دو حرف با هم یک صدا می‌سازند: sh = «ش»، ch = «چ»، th = زبان بین دندان‌ها. هر دو حرف را کنار هم بنویس.', examples: ['ship', 'shop', 'fish', 'chair', 'cheese', 'lunch', 'three', 'this', 'bath', 'mother', 'father', 'wash', 'brush', 'catch', 'beach', 'shoe'], look: 'صدای «ش» را با sh بنویس، نه sh/ch را با هم قاطی کن.' },
    { id: 'ee-ea', title: 'ee و ea', rule: 'هر دو صدای بلند «ای» می‌دهند. بعضی کلمه‌ها با ee و بعضی با ea نوشته می‌شوند: tree، green، bee / sea، read، eat. باید هر کلمه را جداگانه به خاطر بسپاری.', examples: ['tree', 'green', 'bee', 'sleep', 'sea', 'read', 'eat', 'beach', 'clean', 'teacher', 'sweet', 'queen', 'feet', 'seat', 'meat', 'team'], look: 'tree با ee است، اما sea با ea.' },
    { id: 'ai-ay', title: 'ai و ay', rule: 'صدای بلند «ای»: ai بیشتر در وسط کلمه می‌آید (rain، train، wait) و ay در پایان کلمه (play، day، say، today).', examples: ['rain', 'train', 'wait', 'paint', 'play', 'day', 'say', 'today', 'mail', 'tail', 'chair', 'sail'], look: 'در play و day صدای «ای» با ay نوشته می‌شود.' },
    { id: 'oo', title: 'oo بلند و کوتاه', rule: 'oo دو صدا دارد: بلند مثل moon، food، school و کوتاه مثل book، look، good. هر دو با oo نوشته می‌شوند.', examples: ['moon', 'food', 'school', 'spoon', 'book', 'look', 'good', 'foot', 'cook', 'pool', 'room', 'door', 'cool', 'too', 'zoo'], look: 'book و moon هر دو oo دارند، اما صدایشان فرق دارد.' },
    { id: 'ow-ou', title: 'ow و ou', rule: 'صدای «اَو»: ou در وسط کلمه (house، mouse، cloud) و ow در پایان یا قبل از n (cow، now، town، brown).', examples: ['house', 'mouse', 'cloud', 'cow', 'now', 'town', 'brown', 'flower', 'round', 'sound', 'found', 'down', 'shout', 'clown'], look: 'house با ou است؛ cow با ow.' },
    { id: 'er-ir-ur', title: 'er، ir، ur', rule: 'این سه الگو اغلب صدای «اِر» می‌دهند: teacher، bird، nurse، turn. برای نوشتن باید کلمه را حفظ کنی.', examples: ['teacher', 'water', 'dinner', 'bird', 'girl', 'shirt', 'nurse', 'turn', 'hurt', 'purple', 'mother', 'father', 'sister', 'brother', 'winter', 'summer', 'garden'], look: 'bird با ir است، nurse با ur و teacher با er.' },
    { id: 'kn-wr', title: 'kn و wr (حرف بی‌صدا)', rule: 'در kn حرف k خوانده نمی‌شود: know، knee، knife. در wr حرف w خوانده نمی‌شود: write، wrong، wrist.', examples: ['know', 'knee', 'knife', 'knock', 'write', 'wrong', 'wrist', 'wrap', 'knight', 'writer'], look: 'write با wr شروع می‌شود، نه r تنها.' },
    { id: 'double', title: 'حروف دوتایی ll، ss، ff، zz', rule: 'در پایان بعضی کلمه‌های کوتاه حرف آخر دوتا نوشته می‌شود: ball، bell، hill، class، kiss، off، puff، buzz. صدای دوتایی شنیده نمی‌شود ولی باید نوشته شود.', examples: ['ball', 'bell', 'hill', 'doll', 'class', 'kiss', 'off', 'puff', 'buzz', 'fizz', 'call', 'fall', 'tall', 'wall', 'small', 'full'], look: 'bell با ll است، نه l تنها.' },
    { id: 'tion', title: 'tion در پایان کلمه', rule: 'در کلمه‌های بلند، tion در پایان صدای «شِن» می‌دهد: station، question، action، vacation. با t شروع می‌شود نه sh.', examples: ['station', 'question', 'action', 'vacation', 'nation', 'invitation', 'direction', 'collection', 'attention', 'section', 'fraction'], look: 'station با tion نوشته می‌شود، نه shen.' }
  ];

  /* کلمات شبیه هم: انتخاب املای درست در جمله */
  EA_DATA.confusedWords = [
    { a: 'their', faA: 'مال آن‌ها', b: 'there', faB: 'آنجا', sentence: 'The children put ___ bags on the table.', answer: 'their', explain: 'برای مالکیت از their استفاده می‌کنیم: bags مال بچه‌هاست.' },
    { a: 'there', faA: 'آنجا', b: 'their', faB: 'مال آن‌ها', sentence: 'Look! The cat is over ___.', answer: 'there', explain: 'برای مکان از there استفاده می‌کنیم: آنجا.' },
    { a: 'to', faA: 'به', b: 'too', faB: 'همچنین / خیلی', sentence: 'I go ___ school by bus.', answer: 'to', explain: 'to برای جهت و مقصد است: به مدرسه.' },
    { a: 'too', faA: 'همچنین / خیلی', b: 'to', faB: 'به', sentence: 'I like apples, and my sister likes apples ___.', answer: 'too', explain: 'too یعنی «همچنین» و معمولاً در پایان جمله می‌آید.' },
    { a: 'two', faA: 'دو', b: 'too', faB: 'همچنین / خیلی', sentence: 'I have ___ cats at home.', answer: 'two', explain: 'two عدد ۲ است.' },
    { a: 'here', faA: 'اینجا', b: 'hear', faB: 'شنیدن', sentence: 'Come ___, please. Sit next to me.', answer: 'here', explain: 'here یعنی اینجا؛ hear یعنی شنیدن.' },
    { a: 'hear', faA: 'شنیدن', b: 'here', faB: 'اینجا', sentence: 'I can ___ the birds singing.', answer: 'hear', explain: 'hear فعل شنیدن است.' },
    { a: 'sea', faA: 'دریا', b: 'see', faB: 'دیدن', sentence: 'We swim in the blue ___.', answer: 'sea', explain: 'sea یعنی دریا؛ see یعنی دیدن.' },
    { a: 'see', faA: 'دیدن', b: 'sea', faB: 'دریا', sentence: 'I can ___ a big ship.', answer: 'see', explain: 'see فعل دیدن است.' },
    { a: 'son', faA: 'پسر', b: 'sun', faB: 'خورشید', sentence: 'The ___ is bright in the sky.', answer: 'sun', explain: 'sun یعنی خورشید؛ son یعنی پسر.' },
    { a: 'no', faA: 'نه', b: 'know', faB: 'دانستن', sentence: 'I ___ the answer!', answer: 'know', explain: 'know فعل دانستن است و k آن خوانده نمی‌شود.' },
    { a: 'right', faA: 'درست / راست', b: 'write', faB: 'نوشتن', sentence: 'Please ___ your name on the paper.', answer: 'write', explain: 'write فعل نوشتن است؛ w آن خوانده نمی‌شود.' },
    { a: 'new', faA: 'جدید', b: 'knew', faB: 'می‌دانست', sentence: 'I have a ___ red bag.', answer: 'new', explain: 'new یعنی جدید؛ knew گذشته فعل know است.' },
    { a: 'one', faA: 'یک', b: 'won', faB: 'برد', sentence: 'Our team ___ the football game!', answer: 'won', explain: 'won گذشته فعل win (بردن) است.' },
    { a: 'your', faA: 'مال تو', b: 'you\'re', faB: 'تو هستی', sentence: 'Is this ___ red bag?', answer: 'your', explain: 'your یعنی «مال تو». you\'re کوتاه‌شده you are است.' },
    { a: 'then', faA: 'بعد', b: 'than', faB: 'از (مقایسه)', sentence: 'I ate lunch and ___ I went to the park.', answer: 'then', explain: 'then یعنی «بعد، سپس». than برای مقایسه است.' },
    { a: 'of', faA: 'از', b: 'off', faB: 'خاموش', sentence: 'Please turn ___ the light.', answer: 'off', explain: 'off یعنی خاموش یا دور. of یعنی «از».' },
    { a: 'lose', faA: 'گم کردن', b: 'loose', faB: 'شل', sentence: 'My tooth is ___.', answer: 'loose', explain: 'loose یعنی شل و لق؛ lose فعل گم کردن است.' },
    { a: 'quiet', faA: 'ساکت', b: 'quite', faB: 'خیلی', sentence: 'Please be ___ in the library.', answer: 'quiet', explain: 'quiet یعنی ساکت؛ quite یعنی خیلی یا نسبتاً.' },
    { a: 'bear', faA: 'خرس', b: 'bare', faB: 'برهنه', sentence: 'I saw a big brown ___ in the zoo.', answer: 'bear', explain: 'bear یعنی خرس؛ bare یعنی بی‌پوشش.' },
    { a: 'week', faA: 'هفته', b: 'weak', faB: 'ضعیف', sentence: 'We go to school five days a ___.', answer: 'week', explain: 'week یعنی هفته؛ weak یعنی ضعیف.' },
    { a: 'write', faA: 'نوشتن', b: 'right', faB: 'درست', sentence: 'Your answer is ___!', answer: 'right', explain: 'right یعنی درست؛ write فعل نوشتن است.' },
    { a: 'wait', faA: 'صبر کردن', b: 'weight', faB: 'وزن', sentence: 'Please ___ for me at the gate.', answer: 'wait', explain: 'wait یعنی منتظر ماندن؛ weight یعنی وزن.' },
    { a: 'flower', faA: 'گل', b: 'flour', faB: 'آرد', sentence: 'My mom buys ___ to make bread.', answer: 'flour', explain: 'flour یعنی آرد؛ flower یعنی گل.' },
    { a: 'hole', faA: 'سوراخ', b: 'whole', faB: 'کامل', sentence: 'I ate the ___ apple.', answer: 'whole', explain: 'whole یعنی کامل و تمام؛ hole یعنی سوراخ.' },
    { a: 'tail', faA: 'دم', b: 'tale', faB: 'قصه', sentence: 'The dog has a long ___.', answer: 'tail', explain: 'tail دم حیوان است؛ tale یعنی قصه.' },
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
