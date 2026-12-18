/* ==== assets/js/data/writing.js ==== */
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
  C('rap', 'ضربه زدن سریع', 'wrap', 'بسته‌بندی کردن', 'Please ___ the gift with paper.', 'wrap', 'کادو را بسته‌بندی کردن wrap است؛ rap یعنی ضربه سریع.');
  C('read', 'خواندن', 'reed', 'نی', 'A ___ grows near the water.', 'reed', 'گیاه نی reed است؛ read یعنی خواندن.');
  C('real', 'واقعی', 'reel', 'چرخ قرقره', 'The fish was caught on a ___.', 'reel', 'قرقره ماهیگیری reel است؛ real یعنی واقعی.');
  C('ring', 'حلقه / زنگ', 'wring', 'فشار دادن و چلاندن', 'Please ___ the wet towel.', 'wring', 'چلاندن حوله wring است؛ ring یعنی حلقه.');
  C('role', 'نقش', 'roll', 'نان گرد', 'I ate a sweet ___ for breakfast.', 'roll', 'نان گرد roll است؛ role یعنی نقش.');
  C('root', 'ریشه', 'route', 'مسیر', 'The tree ___ grows under the ground.', 'root', 'ریشه درخت root است؛ route یعنی مسیر.');
  C('rose', 'گل رز', 'rows', 'ردیف‌ها', 'The ___ smells sweet.', 'rose', 'گل رز rose است؛ rows جمع ردیف است.');
  C('rough', 'زبر', 'ruff', 'یقه پف‌دار', 'The puppy has a white ___ around its neck.', 'ruff', 'یقه پف‌دار ruff است؛ rough یعنی زبر.');
  C('sail', 'بادبان', 'sale', 'فروش', 'The boat has a white ___.', 'sail', 'بادبان sail است؛ sale یعنی فروش.');
  C('scene', 'صحنه', 'seen', 'دیده‌شده', 'I have ___ that movie.', 'seen', 'شکل گذشته دیدن seen است؛ scene یعنی صحنه.');
  C('seam', 'درز', 'seem', 'به نظر رسیدن', 'The shirt has a torn ___.', 'seam', 'درز لباس seam است؛ seem یعنی به نظر رسیدن.');
  C('sew', 'دوختن', 'so', 'بنابراین / خیلی', 'My mother can ___ a button.', 'sew', 'دوختن sew است؛ so یعنی بنابراین.');
  C('sight', 'منظره / دیدنی', 'site', 'مکان', 'The castle is a famous ___.', 'site', 'مکان site است؛ sight یعنی منظره.');
  C('sole', 'کف پا / کفش', 'soul', 'روح', 'The ___ of my shoe has a hole.', 'sole', 'کف کفش sole است؛ soul یعنی روح.');
  C('stair', 'پله', 'stare', 'خیره نگاه کردن', 'Do not ___ at people.', 'stare', 'خیره نگاه کردن stare است؛ stair یعنی پله.');
  C('stake', 'تیرک / سهم', 'steak', 'استیک', 'We cooked a ___ for dinner.', 'steak', 'گوشت استیک steak است؛ stake یعنی تیرک.');
  C('steal', 'دزدیدن', 'steel', 'فولاد', 'The bridge is made of ___.', 'steel', 'فولاد steel است؛ steal یعنی دزدیدن.');
  C('suite', 'مجموعه اتاق', 'sweet', 'شیرین', 'This cake is very ___.', 'sweet', 'شیرین sweet است؛ suite یعنی سوئیت.');
  C('threw', 'پرتاب کرد', 'through', 'از میان', 'He ___ the ball to me.', 'threw', 'پرتاب کرد threw؛ through یعنی از میان.');
  C('throne', 'تخت پادشاهی', 'thrown', 'پرتاب‌شده', 'The king sat on his ___.', 'throne', 'تخت پادشاه throne است؛ thrown شکل پرتاب‌شده است.');
  C('tide', 'جزر و مد', 'tied', 'بسته‌شده', 'The ___ comes in at night.', 'tide', 'جزر و مد tide است؛ tied یعنی بسته‌شده.');
  C('toe', 'انگشت پا', 'tow', 'یدک کشیدن', 'I hurt my big ___.', 'toe', 'انگشت پا toe است؛ tow یعنی یدک کشیدن.');
  C('war', 'جنگ', 'wore', 'پوشید', 'She ___ a red dress.', 'wore', 'گذشته پوشیدن wore است؛ war یعنی جنگ.');
  C('way', 'راه / روش', 'weigh', 'وزن کردن', 'Please ___ the apples.', 'weigh', 'وزن کردن weigh است؛ way یعنی راه.');
  C('wear', 'پوشیدن', 'where', 'کجا', '___ is my bag?', 'where', 'پرسش مکان where است؛ wear یعنی پوشیدن.');
  C('wood', 'چوب', 'would', 'می‌خواستم (شرطی)', 'I ___ like some tea.', 'would', 'درخواست مؤدبانه would است؛ wood یعنی چوب.');
  C('aloud', 'با صدای بلند', 'allowed', 'اجازه داشت', 'Please read the story ___.', 'aloud', 'بلند خواندن aloud است؛ allowed یعنی اجازه داشت.');
  C('berry', 'توت', 'bury', 'دفن کردن', 'The dog likes to ___ bones.', 'bury', 'دفن کردن bury است؛ berry یعنی توت.');
  C('bread', 'نان', 'bred', 'پرورش داده شد', 'We eat ___ every day.', 'bread', 'نان bread است؛ bred گذشته پرورش دادن است.');
  C('cell', 'سلول / باتری', 'sell', 'فروختن', 'He wants to ___ his old bike.', 'sell', 'فروختن sell است؛ cell یعنی سلول.');
  C('die', 'مردن', 'dye', 'رنگ کردن', 'She wants to ___ her hair red.', 'dye', 'رنگ کردن dye است؛ die یعنی مردن.');
  C('doe', 'آهوی ماده', 'dough', 'خمیر', 'We roll the ___ to make bread.', 'dough', 'خمیر dough است؛ doe یعنی آهوی ماده.');
  C('eye', 'چشم', 'I', 'من', 'My ___ is blue.', 'eye', 'چشم eye است؛ I یعنی من.');

  function M(wrong, right, fa, hint) {
    D.misspelledWords.push({ wrong: wrong, right: right, fa: fa, hint: hint });
  }
  M('agian', 'again', 'دوباره', 'بعد از a حرف i می‌آید: a-g-a-i-n.');
  M('alwys', 'always', 'همیشه', 'همه حروف always: a-l-w-a-y-s.');
  M('anouther', 'another', 'یکی دیگر', 'یک an و یک other: a-n-o-t-h-e-r.');
  M('arownd', 'around', 'دور و اطراف', 'around با a شروع می‌شود: a-r-o-u-n-d.');
  M('belive', 'believe', 'باور کردن', 'بعد از l حرف i و e می‌آید: b-e-l-i-e-v-e.');
  M('baloon', 'balloon', 'بادکنک', 'دو l و دو o دارد: b-a-l-l-o-o-n.');
  M('befor', 'before', 'قبل از', 'حرف e در پایان: b-e-f-o-r-e.');
  M('brohter', 'brother', 'برادر', 'حرف t بعد از o می‌آید: b-r-o-t-h-e-r.');
  M('buton', 'button', 'دکمه', 'دو t دارد: b-u-t-t-o-n.');
  M('camra', 'camera', 'دوربین', 'سه حرف صدادار دارد: c-a-m-e-r-a.');
  M('carot', 'carrot', 'هویج', 'دو r دارد: c-a-r-r-o-t.');
  M('caut', 'caught', 'گرفت (گذشته)', 'با gh نوشته می‌شود: c-a-u-g-h-t.');
  M('childern', 'children', 'بچه‌ها', 'جمع child می‌شود children: c-h-i-l-d-r-e-n.');
  M('clasroom', 'classroom', 'کلاس درس', 'دو s دارد: c-l-a-s-s-r-o-o-m.');
  M('colr', 'color', 'رنگ', 'در پایان or است: c-o-l-o-r.');
  M('comeing', 'coming', 'در حال آمدن', 'e حذف می‌شود: c-o-m-i-n-g.');
  M('coud', 'could', 'می‌توانست', 'حرف l بی‌صداست ولی نوشته می‌شود: c-o-u-l-d.');
  M('cusin', 'cousin', 'پسرخاله/دخترخاله', 'ou دارد: c-o-u-s-i-n.');
  M('diner', 'dinner', 'شام', 'دو n دارد: d-i-n-n-e-r.');
  M('doktor', 'doctor', 'پزشک', 'با c نوشته می‌شود: d-o-c-t-o-r.');
  M('dolfin', 'dolphin', 'دلفین', 'با ph نوشته می‌شود: d-o-l-p-h-i-n.');
  M('dor', 'door', 'در', 'دو o دارد: d-o-o-r.');
  M('dragin', 'dragon', 'اژدها', 'حرف a بعد از g: d-r-a-g-o-n.');
  M('drawin', 'drawing', 'نقاشی کردن', 'در پایان ing: d-r-a-w-i-n-g.');
  M('eigth', 'eight', 'هشت', 'ترتیب: e-i-g-h-t.');
  M('enouf', 'enough', 'کافی', 'با gh نوشته می‌شود: e-n-o-u-g-h.');
  M('evry', 'every', 'هر', 'حرف e دوم: e-v-e-r-y.');
  M('exiting', 'exciting', 'هیجان‌انگیز', 'حرف c دارد: e-x-c-i-t-i-n-g.');
  M('febuary', 'February', 'فوریه', 'اول February با r: F-e-b-r-u-a-r-y.');
  M('finaly', 'finally', 'در نهایت', 'دو l دارد: f-i-n-a-l-l-y.');
  M('frist', 'first', 'اول', 'حرف r بعد از i: f-i-r-s-t.');
  M('fotball', 'football', 'فوتبال', 'دو o دارد: f-o-o-t-b-a-l-l.');
  M('gardan', 'garden', 'باغ', 'با e نوشته می‌شود: g-a-r-d-e-n.');
  M('girafe', 'giraffe', 'زرافه', 'دو f دارد: g-i-r-a-f-f-e.');
  M('granma', 'grandma', 'مادربزرگ', 'حرف d دارد: g-r-a-n-d-m-a.');
  M('granpa', 'grandpa', 'پدربزرگ', 'حرف d دارد: g-r-a-n-d-p-a.');
  M('gril', 'girl', 'دختر', 'ترتیب: g-i-r-l.');
  M('gras', 'grass', 'چمن', 'دو s دارد: g-r-a-s-s.');
  M('grean', 'green', 'سبز', 'با ee نوشته می‌شود: g-r-e-e-n.');
  M('ges', 'guess', 'حدس زدن', 'دو s دارد: g-u-e-s-s.');
  M('gitar', 'guitar', 'گیتار', 'حرف u دارد: g-u-i-t-a-r.');
  M('hallowen', 'Halloween', 'هالووین', 'دو l و دو e دارد: H-a-l-l-o-w-e-e-n.');
  M('hungrey', 'hungry', 'گرسنه', 'فقط یک r: h-u-n-g-r-y.');
  M('hollyday', 'holiday', 'تعطیلات', 'یک l دارد: h-o-l-i-d-a-y.');
  M('homewrok', 'homework', 'تکلیف خانه', 'ترتیب work: h-o-m-e-w-o-r-k.');
  M('invit', 'invite', 'دعوت کردن', 'حرف e در پایان: i-n-v-i-t-e.');
  M('jaket', 'jacket', 'کاپشن', 'حرف c دارد: j-a-c-k-e-t.');
  M('janury', 'January', 'ژانویه', 'حرف u بعد از r: J-a-n-u-a-r-y.');
  M('juce', 'juice', 'آبمیوه', 'حرف i دارد: j-u-i-c-e.');
  M('kitin', 'kitten', 'گربه کوچک', 'دو t و یک e: k-i-t-t-e-n.');
  M('nock', 'knock', 'در زدن', 'با k بی‌صدا شروع می‌شود: k-n-o-c-k.');
  M('laf', 'laugh', 'خندیدن', 'با gh نوشته می‌شود: l-a-u-g-h.');
  M('libary', 'library', 'کتابخانه', 'حرف r دارد: l-i-b-r-a-r-y.');
  M('lisin', 'listen', 'گوش دادن', 'حرف t بی‌صدا است: l-i-s-t-e-n.');
  M('littel', 'little', 'کوچک', 'دو l و دو t: l-i-t-t-l-e.');
  M('lonch', 'lunch', 'ناهار', 'با u نوشته می‌شود: l-u-n-c-h.');
  M('monky', 'monkey', 'میمون', 'حرف e قبل از y: m-o-n-k-e-y.');
  M('moutain', 'mountain', 'کوه', 'حرف n قبل از t: m-o-u-n-t-a-i-n.');
  M('mowse', 'mouse', 'موش', 'با ou نوشته می‌شود: m-o-u-s-e.');
  M('movei', 'movie', 'فیلم', 'ترتیب: m-o-v-i-e.');
  M('musick', 'music', 'موسیقی', 'در پایان c است، نه ck: m-u-s-i-c.');
  M('nunber', 'number', 'عدد', 'با m نوشته می‌شود: n-u-m-b-e-r.');
  M('outsid', 'outside', 'بیرون', 'حرف e در پایان: o-u-t-s-i-d-e.');
  M('pankake', 'pancake', 'پنکیک', 'با c نوشته می‌شود: p-a-n-c-a-k-e.');
  M('peper', 'paper', 'کاغذ', 'با a نوشته می‌شود: p-a-p-e-r.');
  M('pencel', 'pencil', 'مداد', 'با i در پایان: p-e-n-c-i-l.');
  M('picter', 'picture', 'تصویر', 'با tu نوشته می‌شود: p-i-c-t-u-r-e.');
  M('piret', 'pirate', 'دزد دریایی', 'حرف a دارد: p-i-r-a-t-e.');
  M('pleese', 'please', 'لطفاً', 'با ea نوشته می‌شود: p-l-e-a-s-e.');
  M('prety', 'pretty', 'زیبا / خیلی', 'دو t دارد: p-r-e-t-t-y.');
  M('pumkin', 'pumpkin', 'کدو تنبل', 'حرف p بی‌صدا وسط است: p-u-m-p-k-i-n.');
  M('questin', 'question', 'پرسش', 'با tion نوشته می‌شود: q-u-e-s-t-i-o-n.');
  M('rayny', 'rainy', 'بارانی', 'با i نوشته می‌شود: r-a-i-n-y.');
  M('realy', 'really', 'واقعاً', 'دو l دارد: r-e-a-l-l-y.');
  M('rember', 'remember', 'به یاد آوردن', 'دو e وسط دارد: r-e-m-e-m-b-e-r.');
  M('robat', 'robot', 'ربات', 'با o نوشته می‌شود: r-o-b-o-t.');
  M('roket', 'rocket', 'موشک', 'با ck نوشته می‌شود: r-o-c-k-e-t.');
  M('saterday', 'Saturday', 'شنبه', 'با ur نوشته می‌شود: S-a-t-u-r-d-a-y.');
  M('scery', 'scary', 'ترسناک', 'با a نوشته می‌شود: s-c-a-r-y.');
  M('secend', 'second', 'دوم', 'با o نوشته می‌شود: s-e-c-o-n-d.');
  M('sentense', 'sentence', 'جمله', 'در پایان ce: s-e-n-t-e-n-c-e.');
  M('sevin', 'seven', 'هفت', 'با e نوشته می‌شود: s-e-v-e-n.');
  M('sistr', 'sister', 'خواهر', 'حرف e قبل از r: s-i-s-t-e-r.');
  M('snoman', 'snowman', 'آدم‌برفی', 'حرف w دارد: s-n-o-w-m-a-n.');
  M('speling', 'spelling', 'هجی کردن', 'دو l دارد: s-p-e-l-l-i-n-g.');
  M('squirle', 'squirrel', 'سنجاب', 'دو r دارد: s-q-u-i-r-r-e-l.');
  M('strawbery', 'strawberry', 'توت‌فرنگی', 'دو r دارد: s-t-r-a-w-b-e-r-r-y.');
  M('swiming', 'swimming', 'شنا کردن', 'دو m دارد: s-w-i-m-m-i-n-g.');
  M('thenk', 'thank', 'تشکر کردن', 'با a نوشته می‌شود: t-h-a-n-k.');
  M('thig', 'thing', 'چیز', 'حرف n دارد: t-h-i-n-g.');
  M('thrid', 'third', 'سوم', 'ترتیب: t-h-i-r-d.');
  M('tran', 'train', 'قطار', 'با ai نوشته می‌شود: t-r-a-i-n.');
  M('tre', 'tree', 'درخت', 'دو e دارد: t-r-e-e.');
  M('tusday', 'Tuesday', 'سه‌شنبه', 'با es نوشته می‌شود: T-u-e-s-d-a-y.');
  M('umbrela', 'umbrella', 'چتر', 'دو l دارد: u-m-b-r-e-l-l-a.');
  M('unkle', 'uncle', 'عمو/دایی', 'با c نوشته می‌شود: u-n-c-l-e.');
  M('wensday', 'Wednesday', 'چهارشنبه', 'حرف d وسط است: W-e-d-n-e-s-d-a-y.');
  M('welcom', 'welcome', 'خوش آمدید', 'حرف e در پایان: w-e-l-c-o-m-e.');
  M('wonderdul', 'wonderful', 'شگفت‌انگیز', 'با ful در پایان: w-o-n-d-e-r-f-u-l.');
  M('wordl', 'world', 'جهان', 'ترتیب: w-o-r-l-d.');
  M('yestarday', 'yesterday', 'دیروز', 'با er نوشته می‌شود: y-e-s-t-e-r-d-a-y.');

  function O(words, answer, why) { D.oddWords.push({ words: words, answer: answer, why: why }); }
  O(['hand', 'foot', 'nose', 'chair'], 3, 'دست، پا و بینی اعضای بدن‌اند؛ صندلی وسیله است.');
  O(['one', 'two', 'three', 'apple'], 3, 'یک، دو و سه عدد هستند؛ سیب میوه است.');
  O(['cow', 'sheep', 'hen', 'tractor'], 3, 'گاو، گوسفند و مرغ حیوان‌اند؛ تراکتور وسیله است.');
  O(['mother', 'father', 'sister', 'window'], 3, 'مادر، پدر و خواهر اعضای خانواده‌اند؛ پنجره وسیله است.');
  O(['see', 'hear', 'smell', 'table'], 3, 'دیدن، شنیدن و بوییدن حس‌اند؛ میز وسیله است.');
  O(['bicycle', 'bus', 'train', 'sock'], 3, 'دوچرخه، اتوبوس و قطار وسیله نقلیه‌اند؛ جوراب پوشیدنی است.');
  O(['red', 'blue', 'yellow', 'chair'], 3, 'قرمز، آبی و زرد رنگ‌اند؛ صندلی وسیله است.');
  O(['rain', 'snow', 'wind', 'book'], 3, 'باران، برف و باد آب‌وهوا هستند؛ کتاب وسیله است.');
  O(['teacher', 'doctor', 'farmer', 'carrot'], 3, 'معلم، پزشک و کشاورز شغل‌اند؛ هویج خوراکی است.');
  O(['Monday', 'Sunday', 'Friday', 'June'], 3, 'دوشنبه، یکشنبه و جمعه روز هفته‌اند؛ ژوئن ماه است.');
  O(['cabbage', 'lettuce', 'spinach', 'peach'], 3, 'کلم، کاهو و اسفناج سبزی‌اند؛ هلو میوه است.');
  O(['pencil', 'ruler', 'eraser', 'pillow'], 3, 'مداد، خط‌کش و پاک‌کن لوازم مدرسه‌اند؛ بالش لوازم خواب است.');
  O(['spoon', 'fork', 'knife', 'cup'], 3, 'قاشق، چنگال و چاقو ابزار غذا خوردن‌اند؛ فنجان ظرف نوشیدنی است.');
  O(['shirt', 'coat', 'jacket', 'boot'], 3, 'پیراهن، پالتو و کاپشن پوشش بالاتنه‌اند؛ چکمه برای پاست.');
  O(['square', 'circle', 'triangle', 'yellow'], 3, 'مربع، دایره و مثلث شکل‌اند؛ زرد رنگ است.');
  O(['happy', 'sad', 'angry', 'table'], 3, 'خوشحال، ناراحت و عصبانی احساس‌اند؛ میز وسیله است.');
  O(['bee', 'ant', 'fly', 'rose'], 3, 'زنبور، مورچه و مگس حشره‌اند؛ گل رز گیاه است.');
  O(['sea', 'lake', 'river', 'cloud'], 3, 'دریا، دریاچه و رودخانه آب‌اند؛ ابر در آسمان است.');
  O(['uncle', 'aunt', 'cousin', 'bread'], 3, 'عمو، خاله و پسرخاله فامیل‌اند؛ نان خوراکی است.');
  O(['jump', 'run', 'swim', 'pencil'], 3, 'پریدن، دویدن و شنا کردن حرکت‌اند؛ مداد وسیله است.');
  O(['January', 'May', 'July', 'Friday'], 3, 'ژانویه، مه و ژوئیه ماه‌اند؛ جمعه روز هفته است.');
  O(['egg', 'milk', 'cheese', 'carrot'], 3, 'تخم‌مرغ، شیر و پنیر لبنیات و پروتئین‌اند؛ هویج سبزی است.');
})();


/* ==== assets/js/data/sentence-more.js ==== */
/* جمله‌های بیشتر برای «انتخاب کلمه» و «کلمه جاافتاده» در بخش املا */
(function () {
  'use strict';
  var D = window.EA_DATA;
  var L = D.sentenceLab;
  function CH(id, sentence, options, answer, fa) { L.choose.push({ id: id, sentence: sentence, options: options, answer: answer, fa: fa }); }
  function FI(id, before, after, answer, fa, hint) { L.fill.push({ id: id, before: before, after: after, answer: answer, fa: fa, hint: hint }); }

  CH('c25', 'I ___ a student.', ['am', 'is', 'are'], 0, 'من دانش‌آموزم.');
  CH('c26', 'They ___ my friends.', ['is', 'are', 'am'], 1, 'آن‌ها دوستان من هستند.');
  CH('c27', 'He ___ a red car.', ['have', 'has', 'having'], 1, 'او یک ماشین قرمز دارد.');
  CH('c28', 'We ___ to school every day.', ['go', 'goes', 'going'], 0, 'ما هر روز به مدرسه می‌رویم.');
  CH('c29', 'She ___ milk in the morning.', ['drink', 'drinks', 'drinking'], 1, 'او صبح شیر می‌نوشد.');
  CH('c30', 'There ___ two cats on the wall.', ['is', 'are', 'am'], 1, 'دو گربه روی دیوار هستند.');
  CH('c31', 'This is ___ apple.', ['a', 'an', 'two'], 1, 'این یک سیب است.');
  CH('c32', 'I have ___ orange.', ['a', 'an', 'two'], 1, 'من یک پرتقال دارم.');
  CH('c33', 'The cat is ___ the box.', ['in', 'on', 'at'], 0, 'گربه داخل جعبه است.');
  CH('c34', 'The book is ___ the table.', ['in', 'on', 'under'], 1, 'کتاب روی میز است.');
  CH('c35', 'My father is ___ doctor.', ['a', 'an', 'the'], 0, 'پدرم پزشک است.');
  CH('c36', '___ is your name?', ['What', 'Who', 'Where'], 0, 'اسم تو چیست؟');
  CH('c37', '___ are you? I am fine.', ['What', 'How', 'Where'], 1, 'حالت چطور است؟ خوبم.');
  CH('c38', '___ is my bag? It is on the chair.', ['What', 'Where', 'Who'], 1, 'کیفم کجاست؟ روی صندلی است.');
  CH('c39', 'I ___ a brother.', ['has', 'have', 'am'], 1, 'من یک برادر دارم.');
  CH('c40', 'She ___ my sister.', ['is', 'are', 'am'], 0, 'او خواهر من است.');
  CH('c41', 'The children ___ playing.', ['is', 'are', 'am'], 1, 'بچه‌ها در حال بازی هستند.');
  CH('c42', 'My mother ___ dinner.', ['cook', 'cooks', 'cooking'], 1, 'مادرم شام می‌پزد.');
  CH('c43', 'We ___ TV in the evening.', ['watch', 'watches', 'watching'], 0, 'ما عصر تلویزیون تماشا می‌کنیم.');
  CH('c44', 'He ___ his homework.', ['do', 'does', 'doing'], 1, 'او تکلیفش را انجام می‌دهد.');
  CH('c45', 'I ___ like fish.', ['do not', 'does not', 'is not'], 0, 'من ماهی دوست ندارم.');
  CH('c46', 'She ___ like milk.', ['do not', 'does not', 'are not'], 1, 'او شیر دوست ندارد.');
  CH('c47', 'There ___ a book on the desk.', ['is', 'are', 'am'], 0, 'یک کتاب روی میز است.');
  CH('c48', 'I am ___ than my brother.', ['tall', 'taller', 'tallest'], 1, 'من از برادرم بلندترم.');
  CH('c49', 'This is the ___ cake in the shop.', ['big', 'bigger', 'biggest'], 2, 'این بزرگ‌ترین کیک مغازه است.');
  CH('c50', 'I ___ my teeth every morning.', ['brush', 'brushes', 'brushing'], 0, 'هر صبح دندان‌هایم را مسواک می‌زنم.');
  CH('c51', 'My sister ___ a new dress.', ['have', 'has', 'is'], 1, 'خواهرم یک پیراهن نو دارد.');
  CH('c52', 'The bird ___ in the sky.', ['fly', 'flies', 'flying'], 1, 'پرنده در آسمان پرواز می‌کند.');
  CH('c53', 'We ___ in the park yesterday.', ['play', 'played', 'playing'], 1, 'دیروز در پارک بازی کردیم.');
  CH('c54', 'She ___ a cake last night.', ['bake', 'baked', 'bakes'], 1, 'او دیشب کیک پخت.');
  CH('c55', 'I ___ to the zoo last week.', ['go', 'went', 'goes'], 1, 'هفته پیش به باغ‌وحش رفتم.');
  CH('c56', 'They ___ happy at the party.', ['was', 'were', 'is'], 1, 'آن‌ها در مهمانی خوشحال بودند.');
  CH('c57', 'He ___ tired yesterday.', ['was', 'were', 'are'], 0, 'او دیروز خسته بود.');
  CH('c58', 'I ___ a new pencil.', ['need', 'needs', 'needing'], 0, 'من یک مداد نو لازم دارم.');
  CH('c59', 'The dog ___ under the tree.', ['sleep', 'sleeps', 'sleeping'], 1, 'سگ زیر درخت می‌خوابد.');
  CH('c60', 'My shoes ___ under the bed.', ['is', 'are', 'am'], 1, 'کفش‌هایم زیر تخت هستند.');
  CH('c61', 'This is ___ book. It is mine.', ['my', 'me', 'I'], 0, 'این کتاب من است.');
  CH('c62', 'That is ___ hat. It is hers.', ['she', 'her', 'hers'], 1, 'آن کلاه اوست.');
  CH('c63', 'These are ___ toys. They are ours.', ['we', 'our', 'us'], 1, 'این‌ها اسباب‌بازی‌های ما هستند.');
  CH('c64', 'I can ___ very fast.', ['run', 'runs', 'running'], 0, 'من می‌توانم خیلی تند بدوم.');
  CH('c65', 'She can ___ a bike.', ['ride', 'rides', 'riding'], 0, 'او می‌تواند دوچرخه سواری کند.');
  CH('c66', '___ you like ice cream?', ['Do', 'Does', 'Is'], 0, 'بستنی دوست داری؟');
  CH('c67', '___ he play football?', ['Do', 'Does', 'Are'], 1, 'آیا او فوتبال بازی می‌کند؟');
  CH('c68', 'I have ___ books.', ['a', 'an', 'three'], 2, 'من سه کتاب دارم.');
  CH('c69', 'The sun is ___ than the moon.', ['bright', 'brighter', 'brightest'], 1, 'خورشید از ماه درخشان‌تر است.');
  CH('c70', 'My father ___ a blue car.', ['drive', 'drives', 'driving'], 1, 'پدرم یک ماشین آبی می‌راند.');
  CH('c71', 'The baby ___ in the crib.', ['sleep', 'sleeps', 'sleeping'], 1, 'نوزاد در تخت می‌خوابد.');
  CH('c72', 'We ___ our hands before lunch.', ['wash', 'washes', 'washing'], 0, 'قبل از ناهار دست‌هایمان را می‌شوییم.');

  FI('f27', 'I go', 'school every day.', 'to', 'من هر روز به مدرسه می‌روم.', 'حرف اضافه مکان: به سمت');
  FI('f28', 'The cat is', 'the table.', 'under', 'گربه زیر میز است.', 'زیر = under');
  FI('f29', 'My mother is', 'the kitchen.', 'in', 'مادرم در آشپزخانه است.', 'داخل = in');
  FI('f30', 'The book is', 'the bag.', 'in', 'کتاب داخل کیف است.', 'داخل = in');
  FI('f31', 'I wake up', 'seven o’clock.', 'at', 'ساعت هفت بیدار می‌شوم.', 'برای ساعت از at استفاده می‌کنیم');
  FI('f32', 'We play football', 'Friday.', 'on', 'ما جمعه‌ها فوتبال بازی می‌کنیم.', 'برای روز هفته از on استفاده می‌کنیم');
  FI('f33', 'I have a gift', 'you.', 'for', 'یک هدیه برای تو دارم.', 'برای = for');
  FI('f34', 'The cup is', 'the table.', 'on', 'فنجان روی میز است.', 'روی = on');
  FI('f35', 'The bird flies', 'the tree.', 'over', 'پرنده از روی درخت پرواز می‌کند.', 'از روی = over');
  FI('f36', 'I go to bed', 'night.', 'at', 'شب‌ها به رختخواب می‌روم.', 'at night یعنی شب‌ها');
  FI('f37', 'She is good', 'math.', 'at', 'او در ریاضی خوب است.', 'good at یعنی خوب در');
  FI('f38', 'I am afraid', 'dogs.', 'of', 'من از سگ‌ها می‌ترسم.', 'afraid of یعنی ترسیدن از');
  FI('f39', 'Look', 'the board.', 'at', 'به تخته نگاه کن.', 'look at یعنی نگاه کردن به');
  FI('f40', 'Listen', 'me.', 'to', 'به من گوش کن.', 'listen to یعنی گوش دادن به');
  FI('f41', 'I live', 'a small house.', 'in', 'در یک خانه کوچک زندگی می‌کنم.', 'داخل = in');
  FI('f42', 'The dog runs', 'the garden.', 'around', 'سگ دور باغ می‌دود.', 'دور و اطراف = around');
  FI('f43', 'I sit', 'my friend.', 'beside', 'من کنار دوستم می‌نشینم.', 'کنار = beside');
  FI('f44', 'The picture is', 'the wall.', 'on', 'تصویر روی دیوار است.', 'روی = on');
  FI('f45', 'The ball is', 'the box.', 'inside', 'توپ داخل جعبه است.', 'داخل = inside');
  FI('f46', 'I brush my teeth', 'breakfast.', 'before', 'قبل از صبحانه دندان‌هایم را مسواک می‌زنم.', 'قبل از = before');
  FI('f47', 'I wash my hands', 'lunch.', 'after', 'بعد از ناهار دست‌هایم را می‌شورم.', 'بعد از = after');
  FI('f48', 'We eat dinner', 'the evening.', 'in', 'ما عصر شام می‌خوریم.', 'in the evening یعنی عصر');
  FI('f49', 'The train goes', 'the tunnel.', 'through', 'قطار از داخل تونل می‌گذرد.', 'از میان = through');
  FI('f50', 'The cat jumps', 'the fence.', 'onto', 'گربه روی حصار می‌پرد.', 'روی چیزی پریدن = onto');
  FI('f51', 'I am', 'a red shirt.', 'wearing', 'من یک پیراهن قرمز پوشیده‌ام.', 'پوشیدن در حال انجام = wearing');
  FI('f52', 'She is', 'a book.', 'reading', 'او در حال خواندن کتاب است.', 'خواندن در حال انجام = reading');
  FI('f53', 'They are', 'football.', 'playing', 'آن‌ها در حال فوتبال بازی کردن هستند.', 'بازی کردن در حال انجام = playing');
  FI('f54', 'He is', 'a song.', 'singing', 'او در حال خواندن آواز است.', 'آواز خواندن در حال انجام = singing');
  FI('f55', 'I am', 'milk.', 'drinking', 'من در حال نوشیدن شیر هستم.', 'نوشیدن در حال انجام = drinking');
  FI('f56', 'The baby is', 'in the bed.', 'sleeping', 'نوزاد در تخت خوابیده است.', 'خوابیدن در حال انجام = sleeping');
  FI('f57', 'We are', 'to the park.', 'going', 'ما به پارک می‌رویم.', 'رفتن در حال انجام = going');
  FI('f58', 'My father is', 'the car.', 'washing', 'پدرم در حال شستن ماشین است.', 'شستن در حال انجام = washing');
  FI('f59', 'I like to', 'books.', 'read', 'دوست دارم کتاب بخوانم.', 'خواندن = read');
  FI('f60', 'I want to', 'some water.', 'drink', 'می‌خواهم کمی آب بنوشم.', 'نوشیدن = drink');
  FI('f61', 'She wants to', 'a picture.', 'draw', 'او می‌خواهد یک نقاشی بکشد.', 'کشیدن نقاشی = draw');
  FI('f62', 'We want to', 'a sand castle.', 'build', 'می‌خواهیم یک قلعه شنی بسازیم.', 'ساختن = build');
  FI('f63', 'I can', 'very high.', 'jump', 'من می‌توانم خیلی بالا بپرم.', 'پریدن = jump');
  FI('f64', 'The fish can', 'in the water.', 'swim', 'ماهی می‌تواند در آب شنا کند.', 'شنا کردن = swim');
  FI('f65', 'My sister can', 'a song.', 'sing', 'خواهرم می‌تواند آواز بخواند.', 'آواز خواندن = sing');
  FI('f66', 'I have a', 'of shoes.', 'pair', 'من یک جفت کفش دارم.', 'جفت = pair');
  FI('f67', 'I drink a', 'of milk.', 'glass', 'من یک لیوان شیر می‌نوشم.', 'لیوان = glass');
  FI('f68', 'I eat a', 'of bread.', 'piece', 'من یک تکه نان می‌خورم.', 'تکه = piece');
  FI('f69', 'I need a', 'of paper.', 'sheet', 'من یک برگ کاغذ لازم دارم.', 'برگ کاغذ = sheet');
  FI('f70', 'The cat has a long', '.', 'tail', 'گربه یک دم بلند دارد.', 'دم = tail');
  FI('f71', 'The elephant has a long', '.', 'trunk', 'فیل یک خرطوم بلند دارد.', 'خرطوم فیل = trunk');
  FI('f72', 'The rabbit has long', '.', 'ears', 'خرگوش گوش‌های بلندی دارد.', 'گوش‌ها = ears');
  FI('f73', 'The bird has two', '.', 'wings', 'پرنده دو بال دارد.', 'بال‌ها = wings');
  FI('f74', 'I have ten', 'on my hands.', 'fingers', 'من ده انگشت روی دست‌هایم دارم.', 'انگشت‌های دست = fingers');
  FI('f75', 'I see with my', '.', 'eyes', 'من با چشم‌هایم می‌بینم.', 'چشم‌ها = eyes');
  FI('f76', 'I hear with my', '.', 'ears', 'من با گوش‌هایم می‌شنوم.', 'گوش‌ها = ears');
  FI('f77', 'I smell with my', '.', 'nose', 'من با بینی‌ام بو می‌کشم.', 'بینی = nose');
  FI('f78', 'I walk with my', '.', 'feet', 'من با پاهایم راه می‌روم.', 'پاها = feet');
})();


/* ==== assets/js/data/expand-words.js ==== */
/* گسترش خودکار تمرین‌ها از روی بانک کلمه‌ها (بعد از writing.js بارگذاری می‌شود) */
(function () {
  'use strict';
  var D = window.EA_DATA;
  if (!D || !D.wordBank) return;
  if (!D.trickyWords) D.trickyWords = [];

  /* ۰) یکسان‌سازی داستان‌های قدیمی که ساختار متفاوت داشتند */
  if (D.stories) {
    var legacyInfo = {
      e20: ['طبیعت و رشد', 'چیزهای خوب با آب، نور و صبر رشد می‌کنند.'],
      e21: ['مسئولیت وسایل', 'از وسایل نو خود مراقبت کنیم تا سالم بمانند.'],
      e22: ['مهربانی با حیوانات', 'کمک به حیوان گمشده کار خوبی است.'],
      e23: ['یادگیری رنگ‌ها', 'تکرار و آهنگ به یاد گرفتن رنگ‌ها و کلمه‌ها کمک می‌کند.']
    };
    D.stories.forEach(function (s) {
      if (Array.isArray(s.sentences) && s.sentences.length && typeof s.sentences[0] === 'object') {
        s.fa = s.sentences.map(function (x) { return x.fa || ''; });
        s.sentences = s.sentences.map(function (x) { return x.en || ''; });
      }
      if (!s.minutes) s.minutes = s.mins || 2;
      if (!Array.isArray(s.fa)) s.fa = [];
      if (!s.vocab) s.vocab = [];
      s.vocab = s.vocab.map(function (v) {
        if (typeof v === 'string') {
          var wi = D.wordIndex && D.wordIndex[v];
          return { w: v, fa: (wi && wi.fa) || '', emoji: (wi && wi.e) || '📘' };
        }
        return v;
      });
      if (legacyInfo[s.id]) {
        if (!s.theme) s.theme = legacyInfo[s.id][0];
        if (!s.lesson) s.lesson = legacyInfo[s.id][1];
        if (!s.series) s.series = null;
      }
      if (s.id === 'e20') { s.title = 'The Little Seed Grows'; s.titleFa = 'دانه کوچولو رشد می‌کند'; }
    });
  }

  var bank = D.wordBank;
  var bankWords = [];
  var bankMap = {};
  bank.forEach(function (b) {
    var w = (b.w || b.word || '').toLowerCase();
    if (!/^[a-z]+$/.test(w) || bankMap[w]) return;
    bankMap[w] = b;
    bankWords.push(w);
  });

  /* ۱) کلمه‌های سخت‌خوانی: رساندن به حدود ۳ برابر */
  var trickySet = {};
  D.trickyWords.forEach(function (t) { trickySet[t.w] = true; });
  var trickyTarget = 650;
  for (var i = 0; i < bankWords.length && D.trickyWords.length < trickyTarget; i++) {
    var w = bankWords[i];
    if (trickySet[w] || w.length < 3) continue;
    trickySet[w] = true;
    D.trickyWords.push({ w: w, fa: bankMap[w].fa || '' });
  }

  /* ۲) کلمه‌های بیشتر برای هر صدای ترکیبی */
  var digRe = {
    sh: /sh/, ch: /ch/, th: /th/, wh: /wh/, ck: /ck/, oo: /oo/, ee: /ee/, ea: /ea/,
    ai: /ai/, ou: /ou/, igh: /igh/, ph: /ph/, er: /er/, oi: /oi/, ar: /ar/,
    or: /or/, ng: /ng/, wa: /wa/, tion: /tion/
  };
  if (!D.digraphs) D.digraphs = [];
  D.digraphs.forEach(function (d) {
    var re = digRe[d.id];
    if (!re) return;
    var have = {};
    d.words.forEach(function (x) { have[x] = true; });
    var added = 0;
    for (var j = 0; j < bankWords.length && added < 20; j++) {
      var w = bankWords[j];
      if (have[w] || w.length < 3 || w.length > 9) continue;
      if (!re.test(w)) continue;
      have[w] = true;
      d.words.push(w);
      added++;
    }
  });

  /* ۳) کلمه‌های سه‌حرفی بیشتر برای بخش‌های ترکیب صدا و CVC */
  var shortSet = {};
  D.cvcWords.forEach(function (x) { shortSet[x.w] = true; });
  D.blendWords.forEach(function (x) { shortSet[x.w] = true; });
  bankWords.forEach(function (w) {
    if (w.length !== 3 || shortSet[w]) return;
    shortSet[w] = true;
    var b = bankMap[w];
    var item = { w: w, s: w.split(''), fa: b.fa || '', emoji: b.emoji || '🔤' };
    if (/^[^aeiou][aeiou][^aeiou]$/.test(w)) D.cvcWords.push(item);
    else D.blendWords.push(item);
  });

  /* ۴) جمله‌های بیشتر برای آزمایشگاه جمله (چیدن، شنیدن، رونویسی) */
  var L = D.sentenceLab;
  if (L) {
    /* چند جمله از آزمایشگاه جمله را به جمله‌های خواندن هم اضافه کن */
    var readSet = {};
    D.sentences.forEach(function (s) { readSet[(s.text || '').toLowerCase()] = true; });
    var addRead = function (text, fa, emoji) {
      var key = (text || '').toLowerCase();
      if (!key || readSet[key]) return;
      readSet[key] = true;
      D.sentences.push({ id: 'xs' + D.sentences.length, text: text, fa: fa || '', emoji: emoji || '📝' });
    };
    L.reorder.forEach(function (x) { addRead(x.en, x.fa, x.emoji); });
    L.listen.forEach(function (x) { addRead(x.en, x.fa, '🎧'); });
    L.copy.forEach(function (x) { addRead(x.text, x.fa, '✍️'); });
    var rSet = {}, lSet = {}, cSet = {};
    L.reorder.forEach(function (x) { rSet[(x.en || '').toLowerCase()] = true; });
    L.listen.forEach(function (x) { lSet[(x.en || '').toLowerCase()] = true; });
    L.copy.forEach(function (x) { cSet[(x.text || '').toLowerCase()] = true; });
    var n = 0;
    D.sentences.forEach(function (s) {
      var key = (s.text || '').toLowerCase();
      if (!key) return;
      n++;
      if (!rSet[key]) { rSet[key] = true; L.reorder.push({ id: 'xr' + n, en: s.text, fa: s.fa, emoji: s.emoji || '📝' }); }
      if (!lSet[key]) { lSet[key] = true; L.listen.push({ id: 'xl' + n, en: s.text, fa: s.fa }); }
      if (!cSet[key]) { cSet[key] = true; L.copy.push({ id: 'xc' + n, text: s.text, fa: s.fa }); }
    });

    /* ۵) تصویرنویسی: ساختن تمرین از کلمه‌های عینی واژگان */
    var picWords = [
      ['cat', 'گربه', '🐈'], ['dog', 'سگ', '🐕'], ['bird', 'پرنده', '🐦'], ['fish', 'ماهی', '🐟'],
      ['cow', 'گاو', '🐄'], ['sheep', 'گوسفند', '🐑'], ['horse', 'اسب', '🐎'], ['duck', 'اردک', '🦆'],
      ['rabbit', 'خرگوش', '🐇'], ['elephant', 'فیل', '🐘'], ['lion', 'شیر', '🦁'], ['monkey', 'میمون', '🐒'],
      ['bear', 'خرس', '🐻'], ['frog', 'قورباغه', '🐸'], ['apple', 'سیب', '🍎'], ['banana', 'موز', '🍌'],
      ['orange', 'پرتقال', '🍊'], ['pear', 'گلابی', '🍐'], ['cake', 'کیک', '🎂'], ['bread', 'نان', '🍞'],
      ['milk', 'شیر', '🥛'], ['ball', 'توپ', '⚽'], ['book', 'کتاب', '📖'], ['car', 'ماشین', '🚗'],
      ['bus', 'اتوبوس', '🚌'], ['train', 'قطار', '🚂'], ['bike', 'دوچرخه', '🚲'], ['boat', 'قایق', '⛵'],
      ['plane', 'هواپیما', '✈️'], ['tree', 'درخت', '🌳'], ['flower', 'گل', '🌸'], ['sun', 'خورشید', '☀️'],
      ['moon', 'ماه', '🌙'], ['star', 'ستاره', '⭐'], ['house', 'خانه', '🏠'], ['hat', 'کلاه', '🎩'],
      ['shoe', 'کفش', '👟'], ['cup', 'فنجان', '☕'], ['chair', 'صندلی', '🪑'], ['bed', 'تخت', '🛏️'],
      ['pencil', 'مداد', '✏️'], ['bag', 'کیف', '🎒'], ['clock', 'ساعت', '🕐'], ['key', 'کلید', '🔑'],
      ['egg', 'تخم‌مرغ', '🥚'], ['kite', 'بادبادک', '🪁'], ['drum', 'طبل', '🥁'], ['robot', 'ربات', '🤖']
    ];
    var picHave = {};
    L.picture.forEach(function (p) {
      picHave[(p.answer || '').toLowerCase()] = true;
      /* مطمئن شو همه کلمه‌های جمله‌های پذیرفته‌شده در بانک کلمه‌ها هستند */
      p.accepts.forEach(function (a) {
        a.replace(/[.]/g, '').split(/\s+/).forEach(function (t) {
          if (t && p.bank.indexOf(t) < 0) p.bank.push(t);
        });
      });
    });
    var picTarget = 48;
    var extraTokens = ['I', 'see', 'a', 'an', 'This', 'is', 'Look', 'at', 'the', 'have', 'my', 'like', 'can', 'It'];
    picWords.forEach(function (row, idx) {
      if (L.picture.length >= picTarget) return;
      var w = row[0], fa = row[1], emoji = row[2];
      var art = /^[aeiou]/.test(w) ? 'an' : 'a';
      var answer = 'I see ' + art + ' ' + w + '.';
      if (picHave[answer.toLowerCase()]) return;
      var accepts = [answer, 'This is ' + art + ' ' + w + '.', 'Look at the ' + w + '.'];
      var tokens = [];
      accepts.forEach(function (s) {
        s.replace(/[.]/g, '').split(/\s+/).forEach(function (t) {
          if (t && tokens.indexOf(t) < 0) tokens.push(t);
        });
      });
      extraTokens.forEach(function (t) { if (tokens.indexOf(t) < 0) tokens.push(t); });
      L.picture.push({
        id: 'vp' + (idx + 1), emoji: emoji,
        promptEn: 'Write about the ' + w + '.', promptFa: 'درباره ' + fa + ' بنویس.',
        answer: answer, accepts: accepts, bank: tokens
      });
      picHave[answer.toLowerCase()] = true;
    });
  }

  /* ۶) مثال‌های بیشتر برای الگوهای املایی */
  var patRe = {
    'ck': /ck/,
    'silent-e': /^[a-z]{2,6}[aeiou][^aeiouwxy]e$/,
    'sh-ch-th': /(sh|ch|th)/,
    'ee-ea': /(ee|ea)/,
    'ai-ay': /(ai|ay)/,
    'oo': /oo/,
    'ow-ou': /(ow|ou)/,
    'er-ir-ur': /(er|ir|ur)/,
    'kn-wr': /^(kn|wr)/,
    'double': /(ll|ss|ff|zz|tt|pp|rr|nn|mm|dd|gg|bb|cc|kk)/,
    'tion': /tion$/
  };
  D.spellingPatterns.forEach(function (p) {
    var re = patRe[p.id];
    if (!re) return;
    var have = {};
    p.examples.forEach(function (x) { have[x] = true; });
    var added = 0;
    for (var k = 0; k < bankWords.length && added < 30; k++) {
      var w = bankWords[k];
      if (have[w] || w.length < 3 || w.length > 10) continue;
      if (!re.test(w)) continue;
      have[w] = true;
      p.examples.push(w);
      added++;
    }
  });
})();


/* ==== assets/js/data/games.js ==== */
/* داده‌های بازی‌های آموزشی */
(function () {
  'use strict';
  window.EA_DATA = window.EA_DATA || {};

  EA_DATA.pictureStories = [
    { id: 'ps1', titleFa: 'کاشتن گل', items: [{ emoji: '🌰', label: 'seed' }, { emoji: '🌱', label: 'sprout' }, { emoji: '🌿', label: 'green plant' }, { emoji: '🌻', label: 'flower' }] },
    { id: 'ps2', titleFa: 'صبح مدرسه', items: [{ emoji: '⏰', label: 'wake up' }, { emoji: '🪥', label: 'brush teeth' }, { emoji: '🍞', label: 'eat breakfast' }, { emoji: '🎒', label: 'go to school' }] },
    { id: 'ps3', titleFa: 'پروانه شدن', items: [{ emoji: '🥚', label: 'egg' }, { emoji: '🐛', label: 'caterpillar' }, { emoji: '🪺', label: 'chrysalis' }, { emoji: '🦋', label: 'butterfly' }] },
    { id: 'ps4', titleFa: 'ساخت کارت هدیه', items: [{ emoji: '📄', label: 'paper' }, { emoji: '🖍️', label: 'draw' }, { emoji: '✂️', label: 'cut and fold' }, { emoji: '🎁', label: 'give the card' }] },
    { id: 'ps5', titleFa: 'باران و رنگین‌کمان', items: [{ emoji: '☀️', label: 'sunny day' }, { emoji: '☁️', label: 'clouds come' }, { emoji: '🌧️', label: 'rain falls' }, { emoji: '🌈', label: 'rainbow appears' }] },
    { id: 'ps6', titleFa: 'سفر با قایق', items: [{ emoji: '🧳', label: 'pack a bag' }, { emoji: '🚤', label: 'get on the boat' }, { emoji: '🏝️', label: 'arrive at the island' }, { emoji: '🏕️', label: 'make a camp' }] }
  ];

  EA_DATA.mysteries = [
    { id: 'my1', titleFa: 'معمای ۱', clues: ['I live in the sea.', 'I have eight arms.', 'I can change my color.'], options: ['octopus', 'dolphin', 'crab', 'starfish'], answer: 0, explain: 'هشت‌پا در دریا زندگی می‌کند، هشت بازو دارد و رنگش را عوض می‌کند.' },
    { id: 'my2', titleFa: 'معمای ۲', clues: ['I am in the sky at night.', 'I am round and bright.', 'I go around the Earth.'], options: ['sun', 'moon', 'rocket', 'cloud'], answer: 1, explain: 'ماه شب‌ها در آسمان است، گرد و روشن است و دور زمین می‌گردد.' },
    { id: 'my3', titleFa: 'معمای ۳', clues: ['I am very big and gray.', 'I have a long trunk.', 'I have two big ears.'], options: ['lion', 'horse', 'elephant', 'monkey'], answer: 2, explain: 'فیل بزرگ و خاکستری است، خرطوم بلند و دو گوش بزرگ دارد.' },
    { id: 'my4', titleFa: 'معمای ۴', clues: ['I am a machine.', 'I have one bright eye.', 'I can clean, cook and tell jokes.'], options: ['robot', 'bicycle', 'camera', 'lamp'], answer: 0, explain: 'ربات یک ماشین است؛ در داستان مایلو، بولت یک چشم آبی و کارهای زیادی دارد.' },
    { id: 'my5', titleFa: 'معمای ۵', clues: ['I have four wheels.', 'I carry many people.', 'I stop at a bus stop.'], options: ['train', 'bus', 'boat', 'bicycle'], answer: 1, explain: 'اتوبوس چهار چرخ دارد، مسافر زیاد حمل می‌کند و در ایستگاه اتوبوس می‌ایستد.' },
    { id: 'my6', titleFa: 'معمای ۶', clues: ['I am small and green.', 'I can jump very high.', 'I live near water.'], options: ['frog', 'rabbit', 'bird', 'fish'], answer: 0, explain: 'قورباغه کوچک و سبز است، خوب می‌پرد و نزدیک آب زندگی می‌کند.' },
    { id: 'my7', titleFa: 'معمای ۷', clues: ['I have many pages.', 'I have words and pictures.', 'You read me at school and at home.'], options: ['notebook', 'book', 'bag', 'ruler'], answer: 1, explain: 'کتاب صفحه‌های زیادی با نوشته و تصویر دارد و آن را می‌خوانیم.' },
    { id: 'my8', titleFa: 'معمای ۸', clues: ['I lived millions of years ago.', 'I was enormous.', 'I had very big teeth.'], options: ['elephant', 'dinosaur', 'shark', 'tiger'], answer: 1, explain: 'دایناسورها میلیون‌ها سال پیش زندگی می‌کردند و بعضی‌شان دندان‌های خیلی بزرگ داشتند.' }
  ];

  EA_DATA.readPicGame = [
    { sentence: 'The cat is sleeping on the sofa.', options: ['🐈', '🐶', '🐦', '🐟'], answer: 0 },
    { sentence: 'The fish is swimming in the water.', options: ['🦁', '🐟', '🐝', '🐢'], answer: 1 },
    { sentence: 'A big yellow bus is on the road.', options: ['🚲', '🚀', '🚌', '⛵'], answer: 2 },
    { sentence: 'The boy is riding a bicycle.', options: ['🏍️', '🛹', '🚗', '🚲'], answer: 3 },
    { sentence: 'It is raining and the girl has an umbrella.', options: ['☂️', '🌂', '🧢', '👒'], answer: 0 },
    { sentence: 'The monkey is eating a banana.', options: ['🍎', '🍌', '🍕', '🍇'], answer: 1 },
    { sentence: 'The rabbit can jump very high.', options: ['🐢', '🐌', '🐇', '🐘'], answer: 2 },
    { sentence: 'The rocket is flying into space.', options: ['✈️', '🚁', '🛸', '🚀'], answer: 3 },
    { sentence: 'The dog is running in the park.', options: ['🐕', '🐈', '🐄', '🐑'], answer: 0 },
    { sentence: 'The boy is reading a book under the tree.', options: ['🎮', '📖', '📱', '🎨'], answer: 1 },
    { sentence: 'The little bird is singing on the branch.', options: ['🦆', '🦉', '🐦', '🐔'], answer: 2 },
    { sentence: 'The girl is painting a picture.', options: ['🖍️', '✂️', '📷', '🎨'], answer: 3 }
  ];

  EA_DATA.completeGame = [
    { sentence: 'The sun is very ___.', options: ['hot', 'run', 'book'], answer: 0, fa: 'خورشید خیلی داغ است.' },
    { sentence: 'I ___ milk every morning.', options: ['drink', 'read', 'jump'], answer: 0, fa: 'من هر صبح شیر می‌نوشم.' },
    { sentence: 'The bird can ___ in the sky.', options: ['swim', 'fly', 'sleep'], answer: 1, fa: 'پرنده می‌تواند در آسمان پرواز کند.' },
    { sentence: 'My mother is very ___.', options: ['kind', 'chair', 'rain'], answer: 0, fa: 'مادرم خیلی مهربان است.' },
    { sentence: 'We go to school by ___.', options: ['bus', 'egg', 'cat'], answer: 0, fa: 'ما با اتوبوس به مدرسه می‌رویم.' },
    { sentence: 'The fish lives in the ___.', options: ['tree', 'water', 'sky'], answer: 1, fa: 'ماهی در آب زندگی می‌کند.' },
    { sentence: 'I brush my ___ every night.', options: ['teeth', 'book', 'shoe'], answer: 0, fa: 'من هر شب دندان‌هایم را مسواک می‌زنم.' },
    { sentence: 'The elephant is very ___.', options: ['big', 'small', 'short'], answer: 0, fa: 'فیل خیلی بزرگ است.' },
    { sentence: 'At night, I can see the ___.', options: ['moon', 'school', 'bus'], answer: 0, fa: 'شب‌ها ماه را می‌بینم.' },
    { sentence: 'The rabbit likes to eat ___.', options: ['carrots', 'pencils', 'chairs'], answer: 0, fa: 'خرگوش دوست دارد هویج بخورد.' },
    { sentence: 'I read a ___ before I sleep.', options: ['story', 'sandwich', 'window'], answer: 0, fa: 'قبل از خواب یک داستان می‌خوانم.' },
    { sentence: 'She is happy because she has a new ___.', options: ['toy', 'sad', 'run'], answer: 0, fa: 'او خوشحال است چون یک اسباب‌بازی جدید دارد.' }
  ];

  EA_DATA.simonSays = [
    { sentence: 'Simon says touch your nose.', options: ['👃', '👂', '✋', '👄'], answer: 0 },
    { sentence: 'Simon says clap your hands.', options: ['👏', '💃', '🧍', '🚶'], answer: 0 },
    { sentence: 'Simon says jump up high.', options: ['🧎', '🤸', '🚶', '🧍'], answer: 1 },
    { sentence: 'Simon says wave hello.', options: ['💃', '👋', '👂', '👏'], answer: 1 },
    { sentence: 'Touch your toes. (No Simon says!)', options: ['👣', '🤸', '🧍', '🚫'], answer: 3 },
    { sentence: 'Simon says stand up.', options: ['🧍', '💃', '😴', '👏'], answer: 0 },
    { sentence: 'Simon says point to the sky.', options: ['👉', '👏', '💃', '😴'], answer: 0 },
    { sentence: 'Simon says sit down.', options: ['🧍', '💃', '🪑', '👏'], answer: 2 },
    { sentence: 'Simon says dance.', options: ['💃', '😴', '🧍', '👏'], answer: 0 },
    { sentence: 'Close your eyes. (No Simon says!)', options: ['😴', '👏', '💃', '🚫'], answer: 3 }
  ];

})();

