/* ==== assets/js/data/vocab.js ==== */
/* بانک واژگان موضوعی — ۱۶ موضوع، هر کلمه با معنی، تصویر، مثال و تمرین */
(function () {
  'use strict';
  window.EA_DATA = window.EA_DATA || {};

  EA_DATA.vocab = [
    {
      id: 'animals', title: 'Animals', fa: 'حیوانات', icon: '🐾', color: '#3D8F6D', soft: '#E8F6EE',
      words: [
        { w: 'cat', fa: 'گربه', e: '🐈', ex: 'The cat sleeps on the sofa.' },
        { w: 'dog', fa: 'سگ', e: '🐶', ex: 'My dog likes to run in the park.' },
        { w: 'bird', fa: 'پرنده', e: '🐦', ex: 'A little bird sings in the tree.' },
        { w: 'fish', fa: 'ماهی', e: '🐟', ex: 'The fish swims in the pond.' },
        { w: 'rabbit', fa: 'خرگوش', e: '🐰', ex: 'The rabbit has long ears.' },
        { w: 'horse', fa: 'اسب', e: '🐴', ex: 'The horse runs very fast.' },
        { w: 'cow', fa: 'گاو', e: '🐄', ex: 'The cow eats grass on the farm.' },
        { w: 'sheep', fa: 'گوسفند', e: '🐑', ex: 'The sheep has soft white wool.' },
        { w: 'duck', fa: 'اردک', e: '🦆', ex: 'The duck swims in the lake.' },
        { w: 'lion', fa: 'شیر', e: '🦁', ex: 'The lion has a big mane.' },
        { w: 'elephant', fa: 'فیل', e: '🐘', ex: 'An elephant has a long trunk.' },
        { w: 'monkey', fa: 'میمون', e: '🐒', ex: 'The monkey climbs the tall tree.' }
      ]
    },
    {
      id: 'food', title: 'Food', fa: 'غذاها', icon: '🍽️', color: '#E07A4F', soft: '#FDEEE6',
      words: [
        { w: 'bread', fa: 'نان', e: '🍞', ex: 'I eat bread for breakfast.' },
        { w: 'rice', fa: 'برنج', e: '🍚', ex: 'We eat rice and chicken for dinner.' },
        { w: 'milk', fa: 'شیر', e: '🥛', ex: 'She drinks a glass of milk.' },
        { w: 'egg', fa: 'تخم‌مرغ', e: '🥚', ex: 'My mom cooks an egg for me.' },
        { w: 'cheese', fa: 'پنیر', e: '🧀', ex: 'The mouse likes cheese.' },
        { w: 'pizza', fa: 'پیتزا', e: '🍕', ex: 'We share a big pizza.' },
        { w: 'soup', fa: 'سوپ', e: '🍲', ex: 'Hot soup is good on a cold day.' },
        { w: 'sandwich', fa: 'ساندویچ', e: '🥪', ex: 'I put cheese in my sandwich.' },
        { w: 'chicken', fa: 'مرغ', e: '🍗', ex: 'Dad cooks chicken with rice.' },
        { w: 'salad', fa: 'سالاد', e: '🥗', ex: 'This salad has fresh tomatoes.' },
        { w: 'pasta', fa: 'ماکارونی', e: '🍝', ex: 'I like pasta with red sauce.' },
        { w: 'cake', fa: 'کیک', e: '🎂', ex: 'The birthday cake is sweet.' }
      ]
    },
    {
      id: 'fruits', title: 'Fruits', fa: 'میوه‌ها', icon: '🍎', color: '#D9534F', soft: '#FDECEC',
      words: [
        { w: 'apple', fa: 'سیب', e: '🍎', ex: 'The apple is red and sweet.' },
        { w: 'banana', fa: 'موز', e: '🍌', ex: 'The monkey eats a banana.' },
        { w: 'orange', fa: 'پرتقال', e: '🍊', ex: 'I drink orange juice every morning.' },
        { w: 'grape', fa: 'انگور', e: '🍇', ex: 'The grape is small and purple.' },
        { w: 'pear', fa: 'گلابی', e: '🍐', ex: 'The pear is green and juicy.' },
        { w: 'peach', fa: 'هلو', e: '🍑', ex: 'A peach has soft skin.' },
        { w: 'mango', fa: 'انبه', e: '🥭', ex: 'Mango is my favorite fruit.' },
        { w: 'lemon', fa: 'لیمو', e: '🍋', ex: 'A lemon is very sour.' },
        { w: 'strawberry', fa: 'توت‌فرنگی', e: '🍓', ex: 'The strawberry is small and red.' },
        { w: 'watermelon', fa: 'هندوانه', e: '🍉', ex: 'We eat watermelon in summer.' },
        { w: 'cherry', fa: 'گیلاس', e: '🍒', ex: 'The cherry has a long stem.' },
        { w: 'pineapple', fa: 'آناناس', e: '🍍', ex: 'The pineapple has a green crown.' }
      ]
    },
    {
      id: 'colors', title: 'Colors', fa: 'رنگ‌ها', icon: '🎨', color: '#7C6BE8', soft: '#EFECFE',
      words: [
        { w: 'red', fa: 'قرمز', e: '🔴', ex: 'The red ball is in the box.' },
        { w: 'blue', fa: 'آبی', e: '🔵', ex: 'The sky is blue today.' },
        { w: 'green', fa: 'سبز', e: '🟢', ex: 'The green frog sits on a leaf.' },
        { w: 'yellow', fa: 'زرد', e: '🟡', ex: 'I have a yellow pencil.' },
        { w: 'silver', fa: 'نقره‌ای', e: '🥈', ex: 'The silver coin shines in the sun.' },
        { w: 'purple', fa: 'بنفش', e: '🟣', ex: 'The purple flower smells nice.' },
        { w: 'pink', fa: 'صورتی', e: '🩷', ex: 'The pig is pink and fat.' },
        { w: 'black', fa: 'سیاه', e: '⚫', ex: 'My cat is black and white.' },
        { w: 'white', fa: 'سفید', e: '⚪', ex: 'The snow is white.' },
        { w: 'brown', fa: 'قهوه‌ای', e: '🟤', ex: 'The bear is big and brown.' },
        { w: 'gray', fa: 'خاکستری', e: '🩶', ex: 'The elephant is gray.' },
        { w: 'gold', fa: 'طلایی', e: '🥇', ex: 'She finds a gold key.' }
      ]
    },
    {
      id: 'body', title: 'My Body', fa: 'اعضای بدن', icon: '🖐️', color: '#C77A2E', soft: '#FBF0E3',
      words: [
        { w: 'head', fa: 'سر', e: '🙂', ex: 'Put the hat on your head.' },
        { w: 'eye', fa: 'چشم', e: '👁️', ex: 'I see with my eye.' },
        { w: 'ear', fa: 'گوش', e: '👂', ex: 'I hear with my ear.' },
        { w: 'nose', fa: 'بینی', e: '👃', ex: 'The dog has a black nose.' },
        { w: 'mouth', fa: 'دهان', e: '👄', ex: 'Open your mouth and say ah.' },
        { w: 'tooth', fa: 'دندان', e: '🦷', ex: 'I brush my tooth every night.' },
        { w: 'hand', fa: 'دست', e: '✋', ex: 'Wash your hand before lunch.' },
        { w: 'arm', fa: 'بازو', e: '💪', ex: 'He raises his arm to answer.' },
        { w: 'leg', fa: 'پا (ساق)', e: '🦵', ex: 'My leg is strong.' },
        { w: 'foot', fa: 'پا (کف پا)', e: '🦶', ex: 'My left foot is in the water.' },
        { w: 'hair', fa: 'مو', e: '💇', ex: 'Her hair is long and black.' },
        { w: 'finger', fa: 'انگشت', e: '👆', ex: 'Point to the map with your finger.' }
      ]
    },
    {
      id: 'family', title: 'Family', fa: 'خانواده', icon: '👨‍👩‍👧‍👦', color: '#C25B86', soft: '#FBEBF2',
      words: [
        { w: 'mother', fa: 'مادر', e: '👩', ex: 'My mother reads me a story.' },
        { w: 'father', fa: 'پدر', e: '👨', ex: 'My father plays football with me.' },
        { w: 'sister', fa: 'خواهر', e: '👧', ex: 'My sister is six years old.' },
        { w: 'brother', fa: 'برادر', e: '👦', ex: 'My brother likes to draw.' },
        { w: 'grandmother', fa: 'مادربزرگ', e: '👵', ex: 'My grandmother makes nice bread.' },
        { w: 'grandfather', fa: 'پدربزرگ', e: '👴', ex: 'My grandfather tells funny stories.' },
        { w: 'baby', fa: 'نوزاد', e: '👶', ex: 'The baby is sleeping.' },
        { w: 'aunt', fa: 'عمه / خاله', e: '👩‍🦱', ex: 'My aunt lives near the park.' },
        { w: 'uncle', fa: 'عمو / دایی', e: '👨‍🦱', ex: 'My uncle has a big van.' },
        { w: 'cousin', fa: 'پسرعمو / دخترعمو', e: '🧒', ex: 'My cousin and I play together.' },
        { w: 'family', fa: 'خانواده', e: '🏡', ex: 'My family eats dinner together.' },
        { w: 'friend', fa: 'دوست', e: '🧑‍🤝‍🧑', ex: 'My friend sits next to me.' }
      ]
    },
    {
      id: 'school', title: 'School', fa: 'مدرسه', icon: '🏫', color: '#3E7BD6', soft: '#E8F1FD',
      words: [
        { w: 'teacher', fa: 'معلم', e: '👩‍🏫', ex: 'Our teacher is very kind.' },
        { w: 'student', fa: 'دانش‌آموز', e: '🧑‍🎓', ex: 'Every student has a book.' },
        { w: 'book', fa: 'کتاب', e: '📖', ex: 'I read a book in class.' },
        { w: 'pencil', fa: 'مداد', e: '✏️', ex: 'I write with a pencil.' },
        { w: 'pen', fa: 'خودکار', e: '🖊️', ex: 'This pen is blue.' },
        { w: 'ruler', fa: 'خط‌کش', e: '📏', ex: 'I draw a line with a ruler.' },
        { w: 'eraser', fa: 'پاک‌کن', e: '🧽', ex: 'I use an eraser to fix my word.' },
        { w: 'bag', fa: 'کیف', e: '🎒', ex: 'My bag is behind the chair.' },
        { w: 'desk', fa: 'میز', e: '🪑', ex: 'The book is on the desk.' },
        { w: 'chair', fa: 'صندلی', e: '💺', ex: 'Please sit on the chair.' },
        { w: 'notebook', fa: 'دفتر', e: '📓', ex: 'I write a story in my notebook.' },
        { w: 'classroom', fa: 'کلاس درس', e: '🏫', ex: 'Our classroom has a big window.' }
      ]
    },
    {
      id: 'home', title: 'Home', fa: 'وسایل خانه', icon: '🏠', color: '#B5654A', soft: '#FBECE7',
      words: [
        { w: 'house', fa: 'خانه', e: '🏠', ex: 'My house has a red roof.' },
        { w: 'door', fa: 'در', e: '🚪', ex: 'Please close the door.' },
        { w: 'window', fa: 'پنجره', e: '🪟', ex: 'The cat looks out of the window.' },
        { w: 'table', fa: 'میز', e: '🪵', ex: 'Dinner is on the table.' },
        { w: 'bed', fa: 'تخت‌خواب', e: '🛏️', ex: 'My bed is next to the window.' },
        { w: 'lamp', fa: 'چراغ', e: '💡', ex: 'The lamp is on the desk.' },
        { w: 'mirror', fa: 'آینه', e: '🪞', ex: 'I see my face in the mirror.' },
        { w: 'kitchen', fa: 'آشپزخانه', e: '🍳', ex: 'Mom is cooking in the kitchen.' },
        { w: 'bathroom', fa: 'حمام', e: '🛁', ex: 'The bathroom is next to my room.' },
        { w: 'pillow', fa: 'بالش', e: '🛌', ex: 'My pillow is soft and white.' },
        { w: 'blanket', fa: 'پتو', e: '🧣', ex: 'I use a warm blanket in winter.' },
        { w: 'sofa', fa: 'مبل', e: '🛋️', ex: 'We sit on the sofa and read.' }
      ]
    },
    {
      id: 'nature', title: 'Nature', fa: 'طبیعت', icon: '🌳', color: '#2F8F6B', soft: '#E5F5EE',
      words: [
        { w: 'tree', fa: 'درخت', e: '🌳', ex: 'A tall tree is near the river.' },
        { w: 'flower', fa: 'گل', e: '🌸', ex: 'This flower is pink.' },
        { w: 'grass', fa: 'علف', e: '🌿', ex: 'The grass is green and wet.' },
        { w: 'mountain', fa: 'کوه', e: '⛰️', ex: 'The mountain has a white top.' },
        { w: 'river', fa: 'رودخانه', e: '🏞️', ex: 'The river runs to the sea.' },
        { w: 'sea', fa: 'دریا', e: '🌊', ex: 'We swim in the sea.' },
        { w: 'forest', fa: 'جنگل', e: '🌲', ex: 'Many animals live in the forest.' },
        { w: 'leaf', fa: 'برگ', e: '🍃', ex: 'A green leaf falls from the tree.' },
        { w: 'breeze', fa: 'نسیم', e: '🍃', ex: 'A cool breeze moves the leaves.' },
        { w: 'sunrise', fa: 'طلوع', e: '🌅', ex: 'We watch the sunrise from the hill.' },
        { w: 'cloud', fa: 'ابر', e: '☁️', ex: 'A white cloud is in the sky.' },
        { w: 'rain', fa: 'باران', e: '🌧️', ex: 'The rain makes the grass green.' }
      ]
    },
    {
      id: 'travel', title: 'Travel', fa: 'سفر', icon: '🧳', color: '#2E8FA3', soft: '#E5F4F7',
      words: [
        { w: 'travel', fa: 'سفر کردن', e: '✈️', ex: 'We travel to a new city in summer.' },
        { w: 'suitcase', fa: 'چمدان', e: '🧳', ex: 'My suitcase is full of clothes.' },
        { w: 'ticket', fa: 'بلیت', e: '🎫', ex: 'Dad has a ticket for the train.' },
        { w: 'map', fa: 'نقشه', e: '🗺️', ex: 'We look at the map to find the way.' },
        { w: 'hotel', fa: 'هتل', e: '🏨', ex: 'Our hotel is near the beach.' },
        { w: 'camera', fa: 'دوربین', e: '📷', ex: 'I take a photo with my camera.' },
        { w: 'airport', fa: 'فرودگاه', e: '🛫', ex: 'The plane is at the airport.' },
        { w: 'beach', fa: 'ساحل', e: '🏖️', ex: 'The children play on the beach.' },
        { w: 'island', fa: 'جزیره', e: '🏝️', ex: 'A small island is in the sea.' },
        { w: 'road', fa: 'جاده', e: '🛣️', ex: 'The road goes to the mountains.' },
        { w: 'bridge', fa: 'پل', e: '🌉', ex: 'We walk across the bridge.' },
        { w: 'tent', fa: 'چادر', e: '⛺', ex: 'We sleep in a tent in the forest.' }
      ]
    },
    {
      id: 'sports', title: 'Sports', fa: 'ورزش', icon: '⚽', color: '#D9772E', soft: '#FDF0E2',
      words: [
        { w: 'football', fa: 'فوتبال', e: '⚽', ex: 'The boys play football after school.' },
        { w: 'basketball', fa: 'بسکتبال', e: '🏀', ex: 'She throws the basketball high.' },
        { w: 'tennis', fa: 'تنیس', e: '🎾', ex: 'We play tennis on Saturday.' },
        { w: 'swimming', fa: 'شنا', e: '🏊', ex: 'Swimming is fun in summer.' },
        { w: 'running', fa: 'دویدن', e: '🏃', ex: 'Running every day makes me strong.' },
        { w: 'jumping', fa: 'پریدن', e: '🤸', ex: 'Jumping high is easy for the rabbit.' },
        { w: 'cycling', fa: 'دوچرخه‌سواری', e: '🚴', ex: 'Cycling in the park is great.' },
        { w: 'skiing', fa: 'اسکی', e: '⛷️', ex: 'Skiing is a winter sport.' },
        { w: 'volleyball', fa: 'والیبال', e: '🏐', ex: 'We play volleyball in the gym.' },
        { w: 'baseball', fa: 'بیسبال', e: '⚾', ex: 'I play baseball with my friends.' },
        { w: 'medal', fa: 'مدال', e: '🏅', ex: 'The winner gets a gold medal.' },
        { w: 'team', fa: 'تیم', e: '👥', ex: 'Our team plays together.' }
      ]
    },
    {
      id: 'feelings', title: 'Feelings', fa: 'احساسات', icon: '😊', color: '#D96A86', soft: '#FCEBF0',
      words: [
        { w: 'happy', fa: 'خوشحال', e: '😊', ex: 'I am happy when I see my friends.' },
        { w: 'sad', fa: 'ناراحت', e: '😢', ex: 'The boy is sad because he lost his ball.' },
        { w: 'angry', fa: 'عصبانی', e: '😠', ex: 'Do not be angry. Let us talk.' },
        { w: 'scared', fa: 'ترسیده', e: '😨', ex: 'The little mouse is scared of the cat.' },
        { w: 'tired', fa: 'خسته', e: '😴', ex: 'I am tired after the long walk.' },
        { w: 'brave', fa: 'شجاع', e: '🦁', ex: 'The brave girl helps the lost dog.' },
        { w: 'hungry', fa: 'گرسنه', e: '🍽️', ex: 'The baby is hungry and wants milk.' },
        { w: 'thirsty', fa: 'تشنه', e: '🥤', ex: 'After running, I am very thirsty.' },
        { w: 'excited', fa: 'هیجان‌زده', e: '🤩', ex: 'We are excited about the school trip.' },
        { w: 'proud', fa: 'مفتخر', e: '🥹', ex: 'Mom is proud of my story.' },
        { w: 'calm', fa: 'آرام', e: '😌', ex: 'The sea is calm this morning.' },
        { w: 'surprised', fa: 'متعجب', e: '😮', ex: 'I am surprised by the big gift.' }
      ]
    },
    {
      id: 'jobs', title: 'Jobs', fa: 'شغل‌ها', icon: '👩‍⚕️', color: '#5B6FC9', soft: '#ECEEFB',
      words: [
        { w: 'doctor', fa: 'پزشک', e: '👩‍⚕️', ex: 'The doctor helps sick children.' },
        { w: 'baker', fa: 'نانوا', e: '🧑‍🍳', ex: 'The baker makes fresh bread every morning.' },
        { w: 'nurse', fa: 'پرستار', e: '👨‍⚕️', ex: 'The nurse gives me a glass of water.' },
        { w: 'farmer', fa: 'کشاورز', e: '👨‍🌾', ex: 'The farmer works on the farm.' },
        { w: 'pilot', fa: 'خلبان', e: '👩‍✈️', ex: 'The pilot flies a big plane.' },
        { w: 'cook', fa: 'آشپز', e: '👨‍🍳', ex: 'The cook makes soup for lunch.' },
        { w: 'driver', fa: 'راننده', e: '🚌', ex: 'The bus driver smiles at us.' },
        { w: 'dentist', fa: 'دندان‌پزشک', e: '🦷', ex: 'The dentist checks my teeth.' },
        { w: 'officer', fa: 'افسر پلیس', e: '👮', ex: 'The police officer helps people.' },
        { w: 'artist', fa: 'هنرمند', e: '👩‍🎨', ex: 'The artist paints a colorful picture.' },
        { w: 'scientist', fa: 'دانشمند', e: '👩‍🔬', ex: 'The scientist looks at the stars.' },
        { w: 'writer', fa: 'نویسنده', e: '✍️', ex: 'The writer makes a new story.' }
      ]
    },
    {
      id: 'vehicles', title: 'Vehicles', fa: 'وسایل نقلیه', icon: '🚗', color: '#4A78B8', soft: '#E9F1FB',
      words: [
        { w: 'car', fa: 'ماشین', e: '🚗', ex: 'The red car is very fast.' },
        { w: 'bus', fa: 'اتوبوس', e: '🚌', ex: 'I go to school by bus.' },
        { w: 'train', fa: 'قطار', e: '🚂', ex: 'The train goes through the tunnel.' },
        { w: 'airplane', fa: 'هواپیما', e: '✈️', ex: 'The airplane flies above the clouds.' },
        { w: 'boat', fa: 'قایق', e: '🚤', ex: 'We row a boat on the lake.' },
        { w: 'ship', fa: 'کشتی', e: '🚢', ex: 'The ship sails across the sea.' },
        { w: 'truck', fa: 'کامیون', e: '🚛', ex: 'The truck carries apples to the shop.' },
        { w: 'bicycle', fa: 'دوچرخه', e: '🚲', ex: 'She rides her bicycle to the park.' },
        { w: 'motorcycle', fa: 'موتورسیکلت', e: '🏍️', ex: 'The motorcycle is loud.' },
        { w: 'helicopter', fa: 'هلیکوپتر', e: '🚁', ex: 'A helicopter flies over the town.' },
        { w: 'submarine', fa: 'زیردریایی', e: '🛥️', ex: 'A submarine travels under the sea.' },
        { w: 'ambulance', fa: 'آمبولانس', e: '🚑', ex: 'The ambulance goes to the hospital.' }
      ]
    },
    {
      id: 'space', title: 'Space', fa: 'فضا', icon: '🪐', color: '#5558B8', soft: '#EBEBFB',
      words: [
        { w: 'space', fa: 'فضا', e: '🌌', ex: 'Stars shine in space.' },
        { w: 'galaxy', fa: 'کهکشان', e: '🌌', ex: 'Our galaxy has millions of stars.' },
        { w: 'satellite', fa: 'ماهواره', e: '🛰️', ex: 'A satellite flies around the Earth.' },
        { w: 'star', fa: 'ستاره', e: '⭐', ex: 'I can see a bright star.' },
        { w: 'planet', fa: 'سیاره', e: '🪐', ex: 'Mars is a red planet.' },
        { w: 'earth', fa: 'زمین', e: '🌍', ex: 'The Earth is our home.' },
        { w: 'rocket', fa: 'موشک', e: '🚀', ex: 'The rocket flies to the Moon.' },
        { w: 'astronaut', fa: 'فضانورد', e: '🧑‍🚀', ex: 'The astronaut walks on the Moon.' },
        { w: 'spacesuit', fa: 'لباس فضانوردی', e: '🥽', ex: 'An astronaut wears a spacesuit.' },
        { w: 'comet', fa: 'ستاره دنباله‌دار', e: '☄️', ex: 'A comet has a long bright tail.' },
        { w: 'telescope', fa: 'تلسکوپ', e: '🔭', ex: 'We look at the stars with a telescope.' },
        { w: 'alien', fa: 'موجود فضایی', e: '👽', ex: 'The friendly alien has three eyes.' }
      ]
    },
    {
      id: 'sea', title: 'Sea Life', fa: 'دریا و موجودات دریایی', icon: '🐠', color: '#1E8FA3', soft: '#E3F5F8',
      words: [
        { w: 'seal', fa: 'فک دریایی', e: '🦭', ex: 'The seal swims fast in cold water.' },
        { w: 'dolphin', fa: 'دلفین', e: '🐬', ex: 'The dolphin jumps out of the water.' },
        { w: 'whale', fa: 'نهنگ', e: '🐋', ex: 'The blue whale is very big.' },
        { w: 'shark', fa: 'کوسه', e: '🦈', ex: 'The shark has sharp teeth.' },
        { w: 'octopus', fa: 'هشت‌پا', e: '🐙', ex: 'The octopus has eight arms.' },
        { w: 'crab', fa: 'خرچنگ', e: '🦀', ex: 'The crab walks on the sand.' },
        { w: 'turtle', fa: 'لاک‌پشت دریایی', e: '🐢', ex: 'The turtle swims slowly.' },
        { w: 'seahorse', fa: 'اسب دریایی', e: '🌊', ex: 'A seahorse is small and slow.' },
        { w: 'jellyfish', fa: 'عروس دریایی', e: '🪼', ex: 'The jellyfish floats in the sea.' },
        { w: 'starfish', fa: 'ستاره دریایی', e: '⭐', ex: 'I find a starfish on the beach.' },
        { w: 'coral', fa: 'مرجان', e: '🪸', ex: 'Colorful coral grows in the sea.' },
        { w: 'shell', fa: 'صدف', e: '🐚', ex: 'She puts a pretty shell in her pocket.' }
      ]
    }
    ,
    {
      id: 'actions', title: 'Actions', fa: 'افعال/حرکات', icon: '🏃', color: '#D9772E', soft: '#FDF0E2',
      words: [
        { w: 'run', fa: 'دویدن', e: '🏃', ex: 'I run in the park every morning.' },
        { w: 'jump', fa: 'پریدن', e: '🤸', ex: 'The frog can jump very high.' },
        { w: 'walk', fa: 'راه رفتن', e: '🚶', ex: 'We walk to school together.' },
        { w: 'sit', fa: 'نشستن', e: '🪑', ex: 'Please sit on the chair.' },
        { w: 'stand', fa: 'ایستادن', e: '🧍', ex: 'Stand up when the teacher comes.' },
        { w: 'clap', fa: 'کف زدن', e: '👏', ex: 'Clap your hands and sing along.' },
        { w: 'dance', fa: 'رقصیدن', e: '💃', ex: 'The children dance to the music.' },
        { w: 'sing', fa: 'آواز خواندن', e: '🎤', ex: 'She likes to sing a happy song.' },
        { w: 'read', fa: 'خواندن', e: '📖', ex: 'I read a story before bed.' },
        { w: 'write', fa: 'نوشتن', e: '✍️', ex: 'Write your name on the paper.' },
        { w: 'draw', fa: 'کشیدن', e: '🎨', ex: 'Draw a picture of your house.' },
        { w: 'play', fa: 'بازی کردن', e: '⚽', ex: 'We play football in the yard.' },
        { w: 'eat', fa: 'خوردن', e: '🍽️', ex: 'Eat your breakfast before school.' },
        { w: 'drink', fa: 'نوشیدن', e: '🥤', ex: 'Drink a glass of water.' },
        { w: 'sleep', fa: 'خوابیدن', e: '😴', ex: 'I sleep in my bed.' },
        { w: 'smile', fa: 'لبخند زدن', e: '😊', ex: 'Smile and be happy.' },
        { w: 'wave', fa: 'دست تکان دادن', e: '👋', ex: 'Wave goodbye to your friend.' },
        { w: 'listen', fa: 'گوش دادن', e: '👂', ex: 'Listen to the teacher carefully.' }
      ]
    },
    {
      id: 'numbers', title: 'Numbers', fa: 'اعداد', icon: '🔢', color: '#3E8EDE', soft: '#E8F2FD',
      words: [
        { w: 'one', fa: 'یک', e: '1️⃣', ex: 'I have one apple.' },
        { w: 'two', fa: 'دو', e: '2️⃣', ex: 'Two birds sit on the tree.' },
        { w: 'three', fa: 'سه', e: '3️⃣', ex: 'Three cats play in the yard.' },
        { w: 'four', fa: 'چهار', e: '4️⃣', ex: 'Four wheels on the car.' },
        { w: 'five', fa: 'پنج', e: '5️⃣', ex: 'Five fingers on each hand.' },
        { w: 'six', fa: 'شش', e: '6️⃣', ex: 'Six days in a school week.' },
        { w: 'seven', fa: 'هفت', e: '7️⃣', ex: 'Seven colors in the rainbow.' },
        { w: 'eight', fa: 'هشت', e: '8️⃣', ex: 'Eight legs on a spider.' },
        { w: 'nine', fa: 'نه', e: '9️⃣', ex: 'Nine players on the team.' },
        { w: 'ten', fa: 'ده', e: '🔟', ex: 'I can count to ten.' }
      ]
    }

  ];
})();


/* ==== assets/js/data/vocab-more.js ==== */
/* افزودن کلمه‌های تازه به موضوع‌های واژگان و ساخت موضوع‌های جدید */
(function () {
  'use strict';
  window.EA_DATA = window.EA_DATA || {};
  var D = EA_DATA;
  D.vocab = D.vocab || [];
  var seen = {};
  D.vocab.forEach(function (c) { c.words.forEach(function (w) { seen[String(w.w).toLowerCase()] = true; }); });
  function article(w) { return /^[aeiou]/i.test(w) ? 'an' : 'a'; }
  var templates = {
    animals: function (w) { return 'Look at the ' + w + '.'; },
    food: function (w) { return 'I like ' + w + '.'; },
    fruits: function (w) { return 'I like the ' + w + '.'; },
    colors: function (w) { return 'My bag is ' + w + '.'; },
    body: function (w) { return 'This is my ' + w + '.'; },
    family: function (w) { return 'I love my ' + w + '.'; },
    school: function (w) { return 'This is my ' + w + '.'; },
    home: function (w) { return 'This is our ' + w + '.'; },
    nature: function (w) { return 'Look at the ' + w + '.'; },
    travel: function (w) { return 'I take my ' + w + ' on my trip.'; },
    sports: function (w) { return 'I like ' + w + '.'; },
    feelings: function (w) { return 'I am ' + w + '.'; },
    jobs: function (w) { return 'My friend is ' + article(w) + ' ' + w + '.'; },
    vehicles: function (w) { return 'I see ' + article(w) + ' ' + w + '.'; },
    space: function (w) { return 'I see the ' + w + ' in the sky.'; },
    sea: function (w) { return 'Look at the ' + w + ' in the sea.'; },
    actions: function (w) { return 'I can ' + w + '.'; },
    numbers: function (w) { return 'The number is ' + w + '.'; },
    clothes: function (w) { return 'I put on my ' + w + '.'; },
    weather: function (w) { return 'It is ' + w + ' today.'; },
    time: function (w) { return 'I like ' + w + '.'; },
    places: function (w) { return 'I go to the ' + w + '.'; },
    toys: function (w) { return 'I play with my ' + w + '.'; },
    adjectives: function (w) { return 'It is ' + w + '.'; },
    health: function (w) { return 'I use my ' + w + '.'; },
    tools: function (w) { return 'I use ' + article(w) + ' ' + w + '.'; },
    art: function (w) { return 'I like ' + w + '.'; },
    tech: function (w) { return 'I use my ' + w + '.'; },
    farm: function (w) { return 'I see the ' + w + ' on the farm.'; },
    story: function (w) { return 'The story has ' + article(w) + ' ' + w + '.'; },
    kitchen: function (w) { return 'This is my ' + w + '.'; }
  };
  D.addVocabBatch = function (addTo, newTopics) {
    function norm(row, catId, defaultIcon) {
      var w = String(row[0]).toLowerCase().trim();
      if (!/^[a-z]+$/.test(w) || seen[w]) return null;
      seen[w] = true;
      var fa = row[1], e = row[2] || defaultIcon;
      var ex = row[3] || (templates[catId] ? templates[catId](w) : ('This is ' + w + '.'));
      return { w: w, fa: fa, e: e, ex: ex };
    }
    (addTo || []).forEach(function (batch) {
      var c = D.vocab.find(function (x) { return x.id === batch.id; });
      if (!c) return;
      batch.words.forEach(function (row) { var it = norm(row, batch.id, c.icon); if (it) c.words.push(it); });
    });
    (newTopics || []).forEach(function (t) {
      var cat = { id: t.id, title: t.title, fa: t.fa, icon: t.icon, color: t.color, soft: t.soft, words: [] };
      t.words.forEach(function (row) { var it = norm(row, t.id, t.icon); if (it) cat.words.push(it); });
      if (cat.words.length) D.vocab.push(cat);
    });
  };
})();


/* ==== assets/js/data/vocab-more-topics.js ==== */
/* کلمه‌های تازه برای ۱۸ موضوع اصلی واژگان */
(function () {
  'use strict';
  var D = window.EA_DATA;
  D.addVocabBatch([
    { id: 'animals', words: [
      ['tiger', 'ببر', '🐯'], ['bear', 'خرس', '🐻'], ['wolf', 'گرگ', '🐺'], ['fox', 'روباه', '🦊'], ['deer', 'گوزن', '🦌'],
      ['goat', 'بز', '🐐'], ['pig', 'خوک', '🐷'], ['hen', 'مرغ', '🐔'], ['chick', 'جوجه', '🐤'], ['mouse', 'موش', '🐭'],
      ['frog', 'قورباغه', '🐸'], ['turtle', 'لاک‌پشت', '🐢'], ['snake', 'مار', '🐍'], ['spider', 'عنکبوت', '🕷️'], ['ant', 'مورچه', '🐜'],
      ['bee', 'زنبور', '🐝'], ['owl', 'جغد', '🦉'], ['eagle', 'عقاب', '🦅'], ['parrot', 'طوطی', '🦜'], ['panda', 'پاندا', '🐼'],
      ['koala', 'کوالا', '🐨'], ['zebra', 'گورخر', '🦓'], ['giraffe', 'زرافه', '🦒'], ['camel', 'شتر', '🐫'], ['donkey', 'الاغ', '🫏'],
      ['kangaroo', 'کانگورو', '🦘'], ['penguin', 'پنگوئن', '🐧'], ['dolphin', 'دلفین', '🐬'], ['whale', 'نهنگ', '🐋'], ['squirrel', 'سنجاب', '🐿️'],
      ['hedgehog', 'جوجه‌تیغی', '🦔'], ['bat', 'خفاش', '🦇'], ['crocodile', 'تمساح', '🐊'], ['dinosaur', 'دایناسور', '🦕'], ['butterfly', 'پروانه', '🦋']
    ] },
    { id: 'food', words: [
      ['butter', 'کره', '🧈'], ['honey', 'عسل', '🍯'], ['sugar', 'شکر', '🍬'], ['salt', 'نمک', '🧂'], ['oil', 'روغن', '🫗'],
      ['juice', 'آبمیوه', '🧃'], ['water', 'آب', '💧'], ['tea', 'چای', '🍵'], ['meat', 'گوشت', '🥩'], ['burger', 'همبرگر', '🍔'],
      ['fries', 'سیب‌زمینی سرخ‌کرده', '🍟'], ['noodles', 'نودل', '🍜'], ['pancake', 'پنکیک', '🥞'], ['cookie', 'کلوچه', '🍪'], ['candy', 'آب‌نبات', '🍬'],
      ['chocolate', 'شکلات', '🍫'], ['popcorn', 'پاپ‌کورن', '🍿'], ['yogurt', 'ماست', '🍶'], ['cream', 'خامه', '🍨'], ['flour', 'آرد', '🌾'],
      ['dough', 'خمیر', '🥟'], ['pepper', 'فلفل', '🌶️'], ['carrot', 'هویج', '🥕'], ['potato', 'سیب‌زمینی', '🥔'], ['tomato', 'گوجه‌فرنگی', '🍅'],
      ['onion', 'پیاز', '🧅'], ['corn', 'ذرت', '🌽'], ['beans', 'لوبیا', '🫘'], ['nuts', 'آجیل', '🥜'], ['breakfast', 'صبحانه', '🥞'],
      ['lunch', 'ناهار', '🍱'], ['dinner', 'شام', '🍽️'], ['snack', 'میان‌وعده', '🥨'], ['dessert', 'دسر', '🍰']
    ] },
    { id: 'fruits', words: [
      ['kiwi', 'کیوی', '🥝'], ['plum', 'آلو', '🟣'], ['coconut', 'نارگیل', '🥥'], ['apricot', 'زردآلو', '🍑'], ['pomegranate', 'انار', '🔴'],
      ['fig', 'انجیر', '🌿'], ['date', 'خرما', '🌴'], ['avocado', 'آووکادو', '🥑'], ['blueberry', 'بلوبری', '🫐'], ['raspberry', 'تمشک', '🍓'],
      ['lime', 'لیموترش', '🍈'], ['papaya', 'پاپایا', '🥭'], ['grapefruit', 'گریپ‌فروت', '🍊']
    ] },
    { id: 'colors', words: [
      ['violet', 'بنفش روشن', '🟣'], ['turquoise', 'فیروزه‌ای', '🔵'], ['beige', 'کرم', '🟫'], ['maroon', 'زرشکی', '🍷'],
      ['coral', 'مرجانی', '🟠'], ['navy', 'سرمه‌ای', '🔵'], ['indigo', 'نیلی', '🟣'], ['cream', 'شیری', '🥛']
    ] },
    { id: 'body', words: [
      ['neck', 'گردن', '🧣'], ['shoulder', 'شانه', '💪'], ['back', 'پشت', '🔙'], ['chest', 'سینه', '🫀'], ['stomach', 'شکم', '🫃'],
      ['knee', 'زانو', '🦵'], ['elbow', 'آرنج', '💪'], ['wrist', 'مچ دست', '⌚'], ['ankle', 'قوزک پا', '🦶'], ['toe', 'انگشت پا', '🦶'],
      ['tongue', 'زبان', '👅'], ['lip', 'لب', '👄'], ['face', 'صورت', '😊'], ['skin', 'پوست', '🧴'], ['heart', 'قلب', '❤️'],
      ['brain', 'مغز', '🧠'], ['bone', 'استخوان', '🦴'], ['nail', 'ناخن', '💅'], ['cheek', 'گونه', '😊'], ['chin', 'چانه', '🙂']
    ] },
    { id: 'family', words: [
      ['mom', 'مامان', '👩'], ['dad', 'بابا', '👨'], ['son', 'پسر', '👦'], ['daughter', 'دختر', '👧'], ['child', 'کودک', '🧒'],
      ['parents', 'والدین', '👪'], ['grandparents', 'پدربزرگ و مادربزرگ', '👴'], ['nephew', 'برادرزاده یا خواهرزاده', '👦'], ['niece', 'خواهرزاده یا برادرزاده', '👧'], ['twin', 'دوقلو', '👯'],
      ['neighbor', 'همسایه', '🏘️'], ['guest', 'مهمان', '🧑', 'We have a guest today.']
    ] },
    { id: 'school', words: [
      ['class', 'کلاس', '🏫'], ['lesson', 'درس', '📘'], ['homework', 'تکلیف', '📚'], ['test', 'آزمون', '📝'], ['exam', 'امتحان', '📄'],
      ['question', 'پرسش', '❓'], ['answer', 'جواب', '✅'], ['story', 'داستان', '📖'], ['picture', 'تصویر', '🖼️'], ['paper', 'کاغذ', '📄'],
      ['glue', 'چسب', '🧴'], ['scissors', 'قیچی', '✂️'], ['crayon', 'مدادشمعی', '🖍️'], ['paint', 'رنگ', '🎨'], ['board', 'تخته', '🧑‍🏫'],
      ['library', 'کتابخانه', '📚'], ['alphabet', 'الفبا', '🔤'], ['number', 'عدد', '🔢']
    ] },
    { id: 'home', words: [
      ['room', 'اتاق', '🛏️'], ['wall', 'دیوار', '🧱'], ['floor', 'کف زمین', '⬇️'], ['roof', 'سقف', '🏠'], ['clock', 'ساعت دیواری', '🕰️'],
      ['shelf', 'قفسه', '📚'], ['key', 'کلید', '🔑'], ['lock', 'قفل', '🔒'], ['plate', 'بشقاب', '🍽️'], ['spoon', 'قاشق', '🥄'],
      ['fork', 'چنگال', '🍴'], ['knife', 'چاقو', '🔪'], ['bowl', 'کاسه', '🥣'], ['bottle', 'بطری', '🍼'], ['glass', 'لیوان', '🥛'],
      ['towel', 'حوله', '🧺'], ['soap', 'صابون', '🧼'], ['brush', 'برس', '🪥'], ['comb', 'شانه', '💈'], ['basket', 'سبد', '🧺'],
      ['bucket', 'سطل', '🪣'], ['broom', 'جارو', '🧹'], ['carpet', 'فرش', '🧶'], ['curtain', 'پرده', '🪟'], ['fridge', 'یخچال', '🧊'],
      ['oven', 'فر', '🍞'], ['stove', 'اجاق', '🔥'], ['sink', 'سینک ظرفشویی', '🚰'], ['shower', 'دوش', '🚿'], ['toilet', 'توالت', '🚽'],
      ['garden', 'باغ', '🏡'], ['yard', 'حیاط', '🏡'], ['gate', 'درب حیاط', '🚪'], ['stairs', 'پله‌ها', '🪜'], ['garage', 'گاراژ', '🚗']
    ] },
    { id: 'nature', words: [
      ['sun', 'خورشید', '☀️'], ['moon', 'ماه', '🌙'], ['sky', 'آسمان', '🌤️'], ['snow', 'برف', '❄️'], ['wind', 'باد', '🌬️'],
      ['storm', 'طوفان', '⛈️'], ['thunder', 'رعدوبرق', '🌩️'], ['rainbow', 'رنگین‌کمان', '🌈'], ['lake', 'دریاچه', '🏞️'], ['ocean', 'اقیانوس', '🌊'],
      ['stone', 'سنگ', '🪨'], ['rock', 'صخره', '🪨'], ['hill', 'تپه', '⛰️'], ['island', 'جزیره', '🏝️'], ['cave', 'غار', '🕳️'],
      ['sand', 'شن', '🏖️'], ['ground', 'زمین', '🟫'], ['fire', 'آتش', '🔥'], ['smoke', 'دود', '💨'], ['ice', 'یخ', '🧊'],
      ['mud', 'گِل', '🟤'], ['seed', 'دانه', '🌰'], ['plant', 'گیاه', '🪴'], ['root', 'ریشه', '🌱'], ['branch', 'شاخه', '🌿'],
      ['waterfall', 'آبشار', '💦'], ['volcano', 'آتشفشان', '🌋'], ['insect', 'حشره', '🐛'], ['worm', 'کرم', '🪱'], ['sunrise', 'طلوع', '🌅']
    ] },
    { id: 'travel', words: [
      ['passport', 'گذرنامه', '🛂'], ['luggage', 'چمدان‌ها', '🧳'], ['backpack', 'کوله‌پشتی', '🎒'], ['compass', 'قطب‌نما', '🧭'], ['postcard', 'کارت‌پستال', '📮'],
      ['souvenir', 'سوغات', '🎁'], ['visa', 'روادید', '📄'], ['journey', 'سفر', '🛤️', 'We had a long journey.'], ['trip', 'مسافرت', '🧳', 'We had a fun trip.'], ['vacation', 'تعطیلات', '🏖️', 'We go on vacation in summer.']
    ] },
    { id: 'sports', words: [
      ['hockey', 'هاکی', '🏒'], ['golf', 'گلف', '⛳'], ['karate', 'کاراته', '🥋'], ['dancing', 'رقصیدن', '💃'], ['hiking', 'کوه‌پیمایی', '🥾'],
      ['fishing', 'ماهیگیری', '🎣'], ['climbing', 'سنگ‌نوردی', '🧗'], ['skating', 'اسکیت', '⛸️'], ['surfing', 'موج‌سواری', '🏄'], ['racing', 'مسابقه', '🏁'],
      ['camping', 'کمپینگ', '⛺'], ['sailing', 'قایق‌رانی', '⛵']
    ] },
    { id: 'feelings', words: [
      ['worried', 'نگران', '😟'], ['shy', 'خجالتی', '😳'], ['nervous', 'مضطرب', '😬'], ['lonely', 'تنها', '😔'], ['bored', 'بی‌حوصله', '🥱'],
      ['relaxed', 'آرام', '😌'], ['hopeful', 'امیدوار', '🤞'], ['grateful', 'سپاسگزار', '🙏'], ['jealous', 'حسود', '😒'], ['confused', 'گیج', '😕'],
      ['patient', 'صبور', '🧘'], ['friendly', 'خوش‌برخورد', '🙂']
    ] },
    { id: 'jobs', words: [
      ['engineer', 'مهندس', '🧑‍🔧'], ['lawyer', 'وکیل', '⚖️'], ['chef', 'سرآشپز', '👨‍🍳'], ['waiter', 'پیشخدمت', '🤵'], ['firefighter', 'آتش‌نشان', '🧑‍🚒'],
      ['postman', 'نامه‌رسان', '📮'], ['mechanic', 'مکانیک', '🧑‍🔧'], ['carpenter', 'نجار', '🪚'], ['barber', 'آرایشگر مردانه', '💈'], ['gardener', 'باغبان', '👨‍🌾'],
      ['cleaner', 'نظافت‌چی', '🧹'], ['librarian', 'کتابدار', '📚'], ['journalist', 'خبرنگار', '📰'], ['photographer', 'عکاس', '📷'], ['actor', 'بازیگر', '🎭'],
      ['singer', 'خواننده', '🎤'], ['dancer', 'رقصنده', '💃'], ['musician', 'نوازنده', '🎸'], ['builder', 'ساختمان‌ساز', '🏗️'], ['sailor', 'ملوان', '⛵']
    ] },
    { id: 'vehicles', words: [
      ['van', 'ون', '🚐'], ['taxi', 'تاکسی', '🚕'], ['bike', 'دوچرخه', '🚲'], ['scooter', 'اسکوتر', '🛵'], ['skateboard', 'اسکیت‌برد', '🛹'],
      ['subway', 'مترو', '🚇'], ['tram', 'تراموا', '🚊'], ['tractor', 'تراکتور', '🚜'], ['sled', 'سورتمه', '🛷'], ['canoe', 'قایق پارویی', '🛶'],
      ['wagon', 'واگن', '🛻'], ['ferry', 'کشتی مسافربری', '⛴️']
    ] },
    { id: 'space', words: [
      ['meteor', 'شهاب‌سنگ', '☄️'], ['spaceship', 'سفینه فضایی', '🚀'], ['crater', 'دهانه آتشفشان', '🌑', 'The moon has a big crater.'], ['universe', 'جهان', '🌌', 'Stars shine in the universe.'], ['orbit', 'مدار', '🛰️', 'The moon is in orbit around Earth.'],
      ['gravity', 'جاذبه', '🌍', 'Gravity pulls things down.'], ['sun', 'خورشید', '☀️'], ['moon', 'ماه', '🌙']
    ] },
    { id: 'sea', words: [
      ['wave', 'موج', '🌊'], ['tide', 'جزرومد', '🌊', 'The tide goes in and out.'], ['reef', 'صخره مرجانی', '🪸'], ['seaweed', 'علف دریایی', '🌿'], ['lobster', 'خرچنگ دریایی', '🦞'],
      ['squid', 'ماهی مرکب', '🦑'], ['eel', 'مارماهی', '🐍'], ['pelican', 'پلیکان', '🐦'], ['seagull', 'مرغ دریایی', '🕊️'], ['starfish', 'ستاره دریایی', '⭐']
    ] },
    { id: 'actions', words: [
      ['wash', 'شستن', '🧼'], ['brush', 'مسواک زدن', '🪥'], ['cook', 'آشپزی کردن', '🍳'], ['clean', 'تمیز کردن', '🧹'], ['open', 'باز کردن', '🚪'],
      ['close', 'بستن', '🚪'], ['push', 'هل دادن', '🚪'], ['pull', 'کشیدن', '🪢'], ['carry', 'حمل کردن', '🎒'], ['throw', 'پرتاب کردن', '⚾'],
      ['catch', 'گرفتن', '🧤'], ['kick', 'لگد زدن', '⚽'], ['climb', 'بالا رفتن', '🧗'], ['swim', 'شنا کردن', '🏊'], ['ride', 'سوار شدن', '🚲'],
      ['drive', 'رانندگی کردن', '🚗'], ['fly', 'پرواز کردن', '🕊️'], ['help', 'کمک کردن', '🤝'], ['work', 'کار کردن', '💼'], ['wait', 'منتظر ماندن', '⏳'],
      ['share', 'تقسیم کردن', '🤝'], ['count', 'شمردن', '🔢'], ['cut', 'بریدن', '✂️'], ['build', 'ساختن', '🧱'], ['wake', 'بیدار شدن', '⏰', 'I wake up early.']
    ] },
    { id: 'numbers', words: [
      ['zero', 'صفر', '0️⃣'], ['eleven', 'یازده'], ['twelve', 'دوازده'], ['thirteen', 'سیزده'], ['fourteen', 'چهارده'],
      ['fifteen', 'پانزده'], ['sixteen', 'شانزده'], ['seventeen', 'هفده'], ['eighteen', 'هجده'], ['nineteen', 'نوزده'],
      ['twenty', 'بیست'], ['thirty', 'سی'], ['forty', 'چهل'], ['fifty', 'پنجاه'], ['sixty', 'شصت'],
      ['seventy', 'هفتاد'], ['eighty', 'هشتاد'], ['ninety', 'نود'], ['hundred', 'صد', '💯'], ['thousand', 'هزار', '🔢']
    ] }
  ]);
})();


/* ==== assets/js/data/vocab-more-topics-2.js ==== */
/* موضوع‌های تازه واژگان: پوشاک، آب‌وهوا، زمان، مکان‌های شهر، اسباب‌بازی */
(function () {
  'use strict';
  var D = window.EA_DATA;
  D.addVocabBatch([], [
    { id: 'clothes', title: 'Clothes', fa: 'پوشاک', icon: '👕', color: '#D96A86', soft: '#FCEBF0', words: [
      ['shirt', 'پیراهن', '👕'], ['pants', 'شلوار', '👖'], ['jeans', 'شلوار جین', '👖'], ['shorts', 'شورت', '🩳'], ['dress', 'پیراهن زنانه', '👗'],
      ['skirt', 'دامن', '👗'], ['coat', 'پالتو', '🧥'], ['jacket', 'کاپشن', '🧥'], ['sweater', 'پلیور', '🧶'], ['hoodie', 'هودی', '🧥'],
      ['suit', 'کت‌وشلوار', '🤵'], ['tie', 'کراوات', '👔'], ['belt', 'کمربند', '🎽'], ['sock', 'جوراب', '🧦'], ['shoe', 'کفش', '👞'],
      ['boot', 'چکمه', '🥾'], ['sandal', 'صندل', '🩴'], ['slipper', 'دمپایی', '🩴'], ['hat', 'کلاه', '🎩'], ['cap', 'کلاه لبه‌دار', '🧢'],
      ['scarf', 'شال گردن', '🧣'], ['glove', 'دستکش', '🧤'], ['mitten', 'دستکش بی‌انگشتی', '🧤'], ['ring', 'انگشتر', '💍'], ['watch', 'ساعت مچی', '⌚'],
      ['glasses', 'عینک', '👓'], ['sunglasses', 'عینک آفتابی', '🕶️'], ['pocket', 'جیب', '👖'], ['button', 'دکمه', '🔘'], ['zipper', 'زیپ', '🤐'],
      ['collar', 'یقه', '👕'], ['sleeve', 'آستین', '👕'], ['uniform', 'لباس فرم', '👔'], ['pajamas', 'لباس خواب', '🛌'], ['apron', 'پیش‌بند', '👨‍🍳'],
      ['helmet', 'کلاه ایمنی', '⛑️'], ['necklace', 'گردنبند', '📿'], ['bracelet', 'دستبند', '📿'], ['earring', 'گوشواره', '💎'], ['umbrella', 'چتر', '☂️']
    ] },
    { id: 'weather', title: 'Weather', fa: 'آب‌وهوا', icon: '🌦️', color: '#4A90C2', soft: '#E8F2FB', words: [
      ['sunny', 'آفتابی', '☀️'], ['rainy', 'بارانی', '🌧️'], ['windy', 'بادی', '🌬️'], ['cloudy', 'ابری', '☁️'], ['snowy', 'برفی', '🌨️'],
      ['foggy', 'مه‌آلود', '🌫️'], ['stormy', 'طوفانی', '⛈️'], ['hot', 'داغ', '🔥'], ['cold', 'سرد', '🥶'], ['warm', 'گرم', '🌤️'],
      ['cool', 'خنک', '😎'], ['wet', 'خیس', '💦'], ['dry', 'خشک', '🏜️'], ['icy', 'یخی', '🧊'], ['chilly', 'خنک و سرد', '🧥'],
      ['freezing', 'یخبندان', '🥶'], ['clear', 'صاف', '🌞'], ['humid', 'مرطوب', '💧'], ['drizzle', 'نم‌نم باران', '🌦️', 'I see drizzle on the window.'],
      ['hail', 'تگرگ', '🌨️', 'Hail falls like small ice balls.'], ['frost', 'شبنم یخ‌زده', '❄️', 'Frost is white on the grass.'], ['lightning', 'آذرخش', '⚡', 'Lightning shines in the dark sky.'],
      ['forecast', 'پیش‌بینی هوا', '📺', 'The forecast says it will rain.'], ['temperature', 'دما', '🌡️', 'The temperature is high today.'], ['sunlight', 'نور خورشید', '🌞', 'Sunlight comes through the window.'],
      ['season', 'فصل', '🍂', 'Spring is my favorite season.']
    ] },
    { id: 'time', title: 'Time', fa: 'زمان و روزها', icon: '⏰', color: '#8B6BB5', soft: '#F1ECFB', words: [
      ['day', 'روز', '☀️', 'It is a sunny day.'], ['night', 'شب', '🌙', 'I sleep at night.'], ['morning', 'صبح', '🌅', 'I wake up in the morning.'],
      ['noon', 'ظهر', '☀️', 'We eat lunch at noon.'], ['afternoon', 'بعدازظهر', '🌤️', 'We play in the afternoon.'], ['evening', 'عصر', '🌆', 'We read in the evening.'],
      ['today', 'امروز', '📅', 'Today is a good day.'], ['tomorrow', 'فردا', '📅', 'See you tomorrow.'], ['yesterday', 'دیروز', '📅', 'Yesterday was fun.'],
      ['week', 'هفته', '🗓️', 'There are seven days in a week.'], ['month', 'ماه', '🗓️', 'This month is very busy.'], ['year', 'سال', '🗓️', 'A year has twelve months.'],
      ['hour', 'ساعت', '⏰', 'I wait for an hour.'], ['minute', 'دقیقه', '⏱️', 'Wait a minute, please.'], ['second', 'ثانیه', '⏱️', 'One second, please.'],
      ['half', 'نیم', '⏱️', 'I ate half of the cake.'], ['early', 'زود', '🌅', 'I come to school early.'], ['late', 'دیر', '🌙', 'Do not be late.'],
      ['now', 'حالا', '📍', 'We go now.'], ['soon', 'به‌زودی', '⏳', 'I will come soon.'], ['always', 'همیشه', '♾️', 'I always brush my teeth.'],
      ['never', 'هرگز', '🚫', 'I never give up.'], ['often', 'اغلب', '🔁', 'We often play outside.'], ['sometimes', 'گاهی', '🔁', 'I sometimes drink tea.'],
      ['before', 'قبل از', '⬅️', 'Wash your hands before lunch.'], ['after', 'بعد از', '➡️', 'We play after school.'], ['spring', 'بهار', '🌸'],
      ['summer', 'تابستان', '☀️'], ['autumn', 'پاییز', '🍂'], ['winter', 'زمستان', '❄️'],
      ['monday', 'دوشنبه', '1️⃣'], ['tuesday', 'سه‌شنبه', '2️⃣'], ['wednesday', 'چهارشنبه', '3️⃣'], ['thursday', 'پنج‌شنبه', '4️⃣'],
      ['friday', 'جمعه', '5️⃣'], ['saturday', 'شنبه', '6️⃣'], ['sunday', 'یکشنبه', '7️⃣'],
      ['january', 'ژانویه', '1️⃣'], ['february', 'فوریه', '2️⃣'], ['march', 'مارس', '3️⃣'], ['april', 'آپریل', '4️⃣'],
      ['may', 'مه', '5️⃣'], ['june', 'ژوئن', '6️⃣'], ['july', 'ژوئیه', '7️⃣'], ['august', 'اوت', '8️⃣'],
      ['september', 'سپتامبر', '9️⃣'], ['october', 'اکتبر', '🔟'], ['november', 'نوامبر', '🔢'], ['december', 'دسامبر', '🎄']
    ] },
    { id: 'places', title: 'Places', fa: 'مکان‌های شهر', icon: '🏙️', color: '#5E8C6A', soft: '#EAF5ED', words: [
      ['city', 'شهر', '🏙️'], ['town', 'شهرک', '🏘️'], ['village', 'روستا', '🏡'], ['street', 'خیابان', '🛣️'], ['road', 'جاده', '🛣️'],
      ['park', 'پارک', '🏞️'], ['hospital', 'بیمارستان', '🏥'], ['bank', 'بانک', '🏦'], ['shop', 'مغازه', '🏪'], ['store', 'فروشگاه', '🏬'],
      ['supermarket', 'سوپرمارکت', '🛒'], ['market', 'بازار', '🛒'], ['museum', 'موزه', '🏛️'], ['cinema', 'سینما', '🎬'], ['restaurant', 'رستوران', '🍽️'],
      ['cafe', 'کافه', '☕'], ['bakery', 'نانوایی', '🥖'], ['pharmacy', 'داروخانه', '💊'], ['playground', 'زمین بازی', '🛝'], ['stadium', 'ورزشگاه', '🏟️'],
      ['zoo', 'باغ‌وحش', '🦁'], ['farm', 'مزرعه', '🚜'], ['square', 'میدان', '⬜'], ['corner', 'گوشه', '📐'], ['building', 'ساختمان', '🏢'],
      ['office', 'دفتر کار', '🏢'], ['factory', 'کارخانه', '🏭'], ['tower', 'برج', '🗼'], ['castle', 'قلعه', '🏰'], ['fountain', 'فواره', '⛲'],
      ['bridge', 'پل', '🌉'], ['airport', 'فرودگاه', '🛫'], ['station', 'ایستگاه', '🚉'], ['hotel', 'هتل', '🏨'], ['mosque', 'مسجد', '🕌'],
      ['parking', 'پارکینگ', '🅿️']
    ] },
    { id: 'toys', title: 'Toys & Games', fa: 'اسباب‌بازی و بازی', icon: '🧸', color: '#E08A3C', soft: '#FFF0E4', words: [
      ['toy', 'اسباب‌بازی', '🧸'], ['doll', 'عروسک', '🪆'], ['ball', 'توپ', '⚽'], ['balloon', 'بادکنک', '🎈'], ['robot', 'ربات', '🤖'],
      ['puzzle', 'پازل', '🧩'], ['blocks', 'بلوک‌ها', '🧱'], ['marble', 'تیله', '🔮'], ['kite', 'بادبادک', '🪁'], ['puppet', 'عروسک خیمه‌شب‌بازی', '🎭'],
      ['swing', 'تاب', '🛝'], ['slide', 'سرسره', '🛝'], ['sandbox', 'جعبه شن', '🏖️'], ['bubble', 'حباب', '🫧'], ['chess', 'شطرنج', '♟️', 'I play chess with my dad.'],
      ['teddy', 'خرس عروسکی', '🧸'], ['dice', 'تاس', '🎲'], ['cards', 'کارت بازی', '🃏'], ['domino', 'دومینو', '🎲'], ['tag', 'بازی تعقیب', '🏃', 'We play tag in the park.'],
      ['hopscotch', 'لی‌لی', '🦵', 'We play hopscotch outside.'], ['boomerang', 'بومرنگ', '🪃'], ['slingshot', 'تیرکمان', '🎯'], ['top', 'فرفره', '🌀'],
      ['kaleidoscope', 'کالیدوسکوپ', '🔭']
    ] }
  ]);
})();


/* ==== assets/js/data/vocab-more-topics-3.js ==== */
/* موضوع‌های تازه واژگان: صفت‌ها، سلامت، ابزار، هنر، فناوری، مزرعه، قصه‌ها */
(function () {
  'use strict';
  var D = window.EA_DATA;
  D.addVocabBatch([], [
    { id: 'adjectives', title: 'Adjectives', fa: 'صفت‌ها', icon: '✨', color: '#C76FA0', soft: '#FBEDF5', words: [
      ['big', 'بزرگ', '🔵'], ['small', 'کوچک', '🔹'], ['tall', 'بلندقد', '🧍'], ['short', 'کوتاه', '📏'], ['long', 'بلند', '➖'],
      ['fat', 'چاق', '🐖'], ['thin', 'لاغر', '🪶'], ['old', 'پیر', '👴'], ['new', 'جدید', '✨'], ['young', 'جوان', '🧒'],
      ['good', 'خوب', '👍'], ['bad', 'بد', '👎'], ['fast', 'سریع', '⚡'], ['slow', 'آهسته', '🐢'], ['loud', 'بلند (صدا)', '📢'],
      ['quiet', 'ساکت', '🤫'], ['hard', 'سخت', '🧱'], ['soft', 'نرم', '☁️'], ['strong', 'قوی', '💪'], ['weak', 'ضعیف', '🪶'],
      ['kind', 'مهربان', '💗', 'She is kind.'], ['funny', 'خنده‌دار', '😂'], ['pretty', 'زیبا', '🌸'], ['nice', 'قشنگ', '🙂'], ['sweet', 'شیرین', '🍬'],
      ['sour', 'ترش', '🍋'], ['salty', 'شور', '🧂'], ['fresh', 'تازه', '🥬'], ['ready', 'آماده', '✅'], ['busy', 'پرمشغله', '🐝'],
      ['free', 'آزاد', '🕊️'], ['easy', 'آسان', '😌'], ['difficult', 'سخت', '😓'], ['right', 'درست', '✅'], ['wrong', 'غلط', '❌'],
      ['same', 'یکسان', '🟰'], ['different', 'متفاوت', '🔀'], ['empty', 'خالی', '🕳️'], ['full', 'پر', '🈵'], ['high', 'بالا', '🔝'],
      ['low', 'پایین', '🔽'], ['near', 'نزدیک', '📍'], ['far', 'دور', '🏞️'], ['dirty', 'کثیف', '🧽'], ['bright', 'درخشان', '🌟'],
      ['dark', 'تاریک', '🌑'], ['heavy', 'سنگین', '🏋️'], ['light', 'سبک', '🪶'], ['deep', 'عمیق', '🕳️'], ['wide', 'پهن', '↔️'],
      ['narrow', 'باریک', '↔️'], ['round', 'گرد', '⚪'], ['square', 'مربع', '🟥'], ['sharp', 'تیز', '🔪'], ['smooth', 'صاف', '🧴'],
      ['rough', 'زبر', '🪨'], ['beautiful', 'زیبا', '🌺'], ['careful', 'مراقب', '⚠️', 'Be careful on the road.'], ['polite', 'مؤدب', '🙇', 'The boy is polite.'], ['healthy', 'سالم', '💪'],
      ['sick', 'بیمار', '🤒'], ['sleepy', 'خواب‌آلود', '😪', 'The baby is sleepy.'], ['colorful', 'رنگارنگ', '🌈'], ['noisy', 'پرسروصدا', '📢'], ['silent', 'ساکت', '🤫'],
      ['modern', 'مدرن', '🏙️'], ['ancient', 'باستانی', '🏛️'], ['rich', 'ثروتمند', '💰', 'The man is rich.'], ['poor', 'فقیر', '🕳️', 'The family is poor.'], ['safe', 'امن', '🛡️'],
      ['dangerous', 'خطرناک', '⚠️'], ['delicious', 'خوشمزه', '😋']
    ] },
    { id: 'health', title: 'Health', fa: 'سلامت', icon: '🩺', color: '#3D9A8B', soft: '#E6F5F2', words: [
      ['medicine', 'دارو', '💊'], ['pill', 'قرص', '💊'], ['bandage', 'چسب زخم', '🩹'], ['fever', 'تب', '🌡️', 'I have a fever.'], ['cough', 'سرفه', '🤧', 'I have a cough.'],
      ['headache', 'سردرد', '🤕', 'I have a headache.'], ['stomachache', 'دل‌درد', '🤢', 'I have a stomachache.'], ['toothache', 'دندان‌درد', '🦷', 'I have a toothache.'], ['pain', 'درد', '😣', 'I have a pain in my leg.'], ['wound', 'زخم', '🩹', 'The wound is small.'],
      ['checkup', 'معاینه', '🩺', 'I have a checkup today.'], ['vaccine', 'واکسن', '💉', 'The nurse gives a vaccine.'], ['rest', 'استراحت', '🛋️', 'I need rest after school.'], ['exercise', 'ورزش', '🏃', 'I do exercise every day.'], ['diet', 'رژیم غذایی', '🥗', 'A good diet keeps you strong.'],
      ['toothbrush', 'مسواک', '🪥'], ['toothpaste', 'خمیردندان', '🧴'], ['tissue', 'دستمال کاغذی', '🧻'], ['mask', 'ماسک', '😷'], ['ill', 'بیمار', '🤒', 'He is ill today.'],
      ['sneeze', 'عطسه کردن', '🤧', 'I sneeze in the dust.'], ['breathe', 'نفس کشیدن', '😮‍💨', 'I breathe slowly and calm down.'], ['breath', 'نفس', '😮‍💨', 'Take a deep breath.'], ['heartbeat', 'ضربان قلب', '💓', 'I can hear my heartbeat.'], ['injury', 'آسیب', '🩹', 'The injury on my knee is small.'],
      ['cure', 'درمان', '💊', 'The doctor found a cure.'], ['allergy', 'حساسیت', '🤧', 'I have an allergy to milk.'], ['thermometer', 'دماسنج', '🌡️']
    ] },
    { id: 'tools', title: 'Tools', fa: 'ابزار و باغبانی', icon: '🛠️', color: '#7A7F8A', soft: '#EFF1F4', words: [
      ['hammer', 'چکش', '🔨'], ['nail', 'میخ', '🔩'], ['screw', 'پیچ', '🔩'], ['screwdriver', 'پیچ‌گوشتی', '🪛'], ['saw', 'اره', '🪚'],
      ['axe', 'تبر', '🪓'], ['ladder', 'نردبان', '🪜'], ['rope', 'طناب', '🪢'], ['hose', 'شیلنگ', '🚿'], ['shovel', 'بیل', '🪏'],
      ['wheelbarrow', 'فرقون', '🛒'], ['magnet', 'آهنربا', '🧲'], ['flashlight', 'چراغ‌قوه', '🔦'], ['battery', 'باتری', '🔋'], ['string', 'نخ', '🧵'],
      ['chain', 'زنجیر', '⛓️'], ['hook', 'قلاب', '🪝'], ['needle', 'سوزن', '🪡'], ['thread', 'نخ خیاطی', '🧵'], ['tape', 'نوار چسب', '📼'],
      ['tool', 'ابزار', '🛠️'], ['pliers', 'انبردست', '🔧'], ['drill', 'دریل', '🛠️'], ['rake', 'چنگک باغبانی', '🍂'], ['spade', 'بیلچه', '🪏'],
      ['sprinkler', 'آب‌پاش', '💦'], ['toolbox', 'جعبه ابزار', '🧰']
    ] },
    { id: 'art', title: 'Art & Music', fa: 'هنر و موسیقی', icon: '🎨', color: '#B25AB5', soft: '#F7EAF8', words: [
      ['music', 'موسیقی', '🎵'], ['song', 'آهنگ', '🎶'], ['guitar', 'گیتار', '🎸'], ['piano', 'پیانو', '🎹'], ['violin', 'ویولن', '🎻'],
      ['flute', 'فلوت', '🪈'], ['trumpet', 'ترومپت', '🎺'], ['drum', 'طبل', '🥁'], ['bell', 'زنگ', '🔔'], ['radio', 'رادیو', '📻'],
      ['palette', 'پالت رنگ', '🎨'], ['canvas', 'بوم نقاشی', '🖼️'], ['drawing', 'نقاشی', '🖍️'], ['coloring', 'رنگ‌آمیزی', '🖍️'], ['craft', 'کاردستی', '✂️'],
      ['clay', 'خمیر بازی', '🧱'], ['sticker', 'برچسب', '🏷️'], ['glitter', 'اکلیل', '✨'], ['chalk', 'گچ', '🖍️'], ['marker', 'ماژیک', '🖍️'],
      ['sketch', 'طرح', '✏️'], ['statue', 'مجسمه', '🗿'], ['theater', 'تئاتر', '🎭'], ['concert', 'کنسرت', '🎤'], ['band', 'گروه موسیقی', '🎸'],
      ['stage', 'صحنه', '🎭']
    ] },
    { id: 'tech', title: 'Technology', fa: 'فناوری', icon: '💻', color: '#4A6FB5', soft: '#E9EFFB', words: [
      ['computer', 'کامپیوتر', '💻'], ['laptop', 'لپ‌تاپ', '💻'], ['tablet', 'تبلت', '📱'], ['phone', 'تلفن', '📱'], ['screen', 'صفحه‌نمایش', '🖥️'],
      ['keyboard', 'صفحه‌کلید', '⌨️'], ['printer', 'چاپگر', '🖨️'], ['television', 'تلویزیون', '📺'], ['remote', 'کنترل', '📱'], ['charger', 'شارژر', '🔌'],
      ['internet', 'اینترنت', '🌐'], ['website', 'وب‌سایت', '🌐'], ['email', 'ایمیل', '📧'], ['password', 'رمز عبور', '🔑'], ['message', 'پیام', '💬'],
      ['video', 'ویدئو', '🎥'], ['photo', 'عکس', '📸'], ['file', 'پرونده', '📁'], ['folder', 'پوشه', '📁'], ['alarm', 'زنگ ساعت', '⏰'],
      ['app', 'برنامه', '📱'], ['cable', 'کابل', '🔌'], ['plug', 'دوشاخه', '🔌'], ['switch', 'کلید برق', '🔘'], ['headphones', 'هدفون', '🎧'],
      ['speaker', 'بلندگو', '🔊'], ['microphone', 'میکروفون', '🎤']
    ] },
    { id: 'farm', title: 'Farm', fa: 'مزرعه', icon: '🚜', color: '#7A9A3D', soft: '#F1F7E4', words: [
      ['barn', 'انبار', '🏚️'], ['field', 'کشتزار', '🌾'], ['fence', 'حصار', '🪵'], ['hay', 'یونجه', '🌾'], ['straw', 'کاه', '🌾'],
      ['wheat', 'گندم', '🌾'], ['well', 'چاه', '🕳️'], ['stable', 'طویله', '🐎'], ['rooster', 'خروس', '🐓'], ['lamb', 'بره', '🐑'],
      ['calf', 'گوساله', '🐄'], ['foal', 'کره اسب', '🐴'], ['piglet', 'بچه‌خوک', '🐖'], ['wool', 'پشم', '🐑'], ['tail', 'دم', '🐒'],
      ['wing', 'بال', '🕊️'], ['feather', 'پر', '🪶'], ['beak', 'منقار', '🐦'], ['nest', 'لانه', '🪹'], ['hive', 'کندو', '🐝'],
      ['harvest', 'برداشت', '🌾'], ['plow', 'گاوآهن', '🚜'], ['saddle', 'زین', '🐎'], ['bridle', 'افسار', '🐴'], ['pasture', 'چراگاه', '🌿'],
      ['crop', 'محصول', '🌽'], ['soil', 'خاک', '🟤'], ['dirt', 'خاک', '🌱'], ['orchard', 'باغ میوه', '🍎'], ['pond', 'برکه', '💧'],
      ['stream', 'نهر', '🏞️']
    ] },
    { id: 'story', title: 'Story Land', fa: 'قصه‌ها و شخصیت‌ها', icon: '🧚', color: '#A05AC7', soft: '#F4EAFB', words: [
      ['king', 'پادشاه', '🤴'], ['queen', 'ملکه', '👸'], ['prince', 'شاهزاده', '🤴'], ['princess', 'شاهدخت', '👸'], ['dragon', 'اژدها', '🐉'],
      ['giant', 'غول', '🧌'], ['wizard', 'جادوگر', '🧙'], ['fairy', 'پری', '🧚'], ['witch', 'جادوگر زن', '🧙‍♀️'], ['knight', 'شوالیه', '🛡️'],
      ['pirate', 'دزد دریایی', '🏴‍☠️'], ['treasure', 'گنج', '💎'], ['magic', 'جادو', '✨', 'The story is full of magic.'], ['crown', 'تاج', '👑'], ['sword', 'شمشیر', '⚔️'],
      ['shield', 'سپر', '🛡️'], ['unicorn', 'تک‌شاخ', '🦄'], ['mermaid', 'پری دریایی', '🧜‍♀️'], ['monster', 'هیولا', '👾'], ['hero', 'قهرمان', '🦸'],
      ['spell', 'طلسم', '🪄'], ['potion', 'معجون', '🧪'], ['wand', 'عصای جادویی', '🪄'], ['elf', 'جن کوچک', '🧝'], ['dwarf', 'کوتوله', '⛏️'],
      ['quest', 'جستجو', '🗺️'], ['kingdom', 'پادشاهی', '🏰']
    ] }
  ]);
})();


/* ==== assets/js/data/vocab-more-topics-4.js ==== */
/* کلمه‌های تکمیلی موضوع‌های واژگان: آشپزخانه، کارها، مدرسه، خانواده، احساسات، پوشاک، شهر، خودرو */
(function () {
  'use strict';
  var D = window.EA_DATA;
  D.addVocabBatch([
    { id: 'home', words: [
      ['pot', 'قابلمه', '🍲'], ['pan', 'ماهیتابه', '🍳'], ['kettle', 'کتری', '🫖'], ['teapot', 'قوری', '🫖'], ['cup', 'فنجان', '☕'],
      ['mug', 'لیوان دسته‌دار', '🍵'], ['jar', 'شیشه', '🫙'], ['tray', 'سینی', '🍽️'], ['napkin', 'دستمال سفره', '🧻'], ['grater', 'رنده', '🧀'],
      ['peeler', 'پوست‌کن', '🥕'], ['whisk', 'همزن', '🥚'], ['blender', 'مخلوط‌کن', '🥤'], ['toaster', 'توستر', '🍞'], ['freezer', 'فریزر', '🧊'],
      ['cabinet', 'کابینت', '🗄️'], ['drawer', 'کشو', '🗄️'], ['closet', 'کمد', '🚪'], ['hanger', 'چوب‌لباسی', '🧥'], ['iron', 'اتو', '♨️'],
      ['vacuum', 'جاروبرقی', '🧹'], ['sponge', 'اسفنج', '🧽'], ['cloth', 'پارچه', '🧻'], ['mop', 'تی', '🧹'], ['detergent', 'شوینده', '🧴'],
      ['dish', 'ظرف', '🍽️'], ['carton', 'کارتن', '📦'], ['lid', 'درب', '🫙'], ['cork', 'درپوش', '🍾']
    ] },
    { id: 'actions', words: [
      ['boil', 'جوشاندن', '♨️'], ['bake', 'پختن', '🍞'], ['fry', 'سرخ کردن', '🍳'], ['pour', 'ریختن', '🫗'], ['stir', 'هم زدن', '🥄'],
      ['chop', 'خرد کردن', '🔪'], ['peel', 'پوست کندن', '🍌'], ['serve', 'سرو کردن', '🍽️'], ['taste', 'چشیدن', '👅'], ['smell', 'بو کردن', '👃'],
      ['measure', 'اندازه گرفتن', '📏'], ['mix', 'ترکیب کردن', '🔀'], ['add', 'اضافه کردن', '➕'], ['fill', 'پر کردن', '🫗'], ['spill', 'ریختن', '💧'],
      ['drop', 'انداختن', '⬇️'], ['lift', 'بلند کردن', '🏋️'], ['bend', 'خم شدن', '🤸'], ['stretch', 'کشش دادن', '🧘'], ['shout', 'فریاد زدن', '📣'],
      ['whisper', 'پچ‌پچ کردن', '🤫'], ['knock', 'در زدن', '🚪'], ['sweep', 'جارو کردن', '🧹'], ['wipe', 'پاک کردن', '🧽'], ['fold', 'تا کردن', '👕'],
      ['hang', 'آویزان کردن', '🧥'], ['plant', 'کاشتن', '🌱'], ['feed', 'غذا دادن', '🐕'], ['chase', 'تعقیب کردن', '🏃'], ['hide', 'پنهان شدن', '🙈'],
      ['find', 'پیدا کردن', '🔍'], ['lose', 'گم کردن', '🧦'], ['keep', 'نگه داشتن', '🤲'], ['give', 'دادن', '🎁'], ['take', 'برداشتن', '🤲'],
      ['bring', 'آوردن', '📦'], ['send', 'فرستادن', '📨'], ['show', 'نشان دادن', '👀'], ['tell', 'گفتن', '🗣️'], ['ask', 'پرسیدن', '❓'],
      ['answer', 'جواب دادن', '✅'], ['laugh', 'خندیدن', '😂'], ['cry', 'گریه کردن', '😢'], ['dream', 'خواب دیدن', '💭'], ['wish', 'آرزو کردن', '🌠']
    ] },
    { id: 'school', words: [
      ['globe', 'کره زمین', '🌍'], ['classmate', 'همکلاسی', '🧑‍🎓'], ['principal', 'مدیر مدرسه', '🧑‍💼'], ['recess', 'زنگ تفریح', '🔔'], ['grade', 'نمره', '💯'],
      ['certificate', 'گواهی', '📜'], ['diploma', 'دیپلم', '🎓'], ['project', 'پروژه', '📋'], ['science', 'علوم', '🔬'], ['history', 'تاریخ', '📜'],
      ['geography', 'جغرافیا', '🗺️'], ['art', 'هنر', '🎨'], ['english', 'انگلیسی', '🔤'], ['language', 'زبان', '🗣️'], ['sentence', 'جمله', '📝'],
      ['letter', 'حرف', '🔤'], ['word', 'کلمه', '🔤'], ['page', 'صفحه', '📄'], ['dictionary', 'فرهنگ لغت', '📖']
    ] },
    { id: 'family', words: [
      ['kid', 'بچه', '🧒'], ['toddler', 'کودک نوپا', '🧸'], ['relative', 'فامیل', '👨‍👩‍👧'], ['playmate', 'هم‌بازی', '🧸'], ['roommate', 'هم‌اتاقی', '🛏️'],
      ['grandson', 'نوه پسر', '👦'], ['granddaughter', 'نوه دختر', '👧']
    ] },
    { id: 'feelings', words: [
      ['joyful', 'شادمان', '😄'], ['cheerful', 'خوشحال', '😊'], ['upset', 'دلگیر', '😞'], ['embarrassed', 'خجالت‌زده', '😳'], ['curious', 'کنجکاو', '🤔'],
      ['confident', 'بااعتمادبه‌نفس', '😎'], ['thankful', 'سپاسگزار', '🙏'], ['peaceful', 'آرام', '🕊️'], ['playful', 'بازیگوش', '🐶'], ['serious', 'جدی', '😐'],
      ['silly', 'بامزه', '🤪'], ['stubborn', 'لجباز', '😤'], ['gentle', 'ملایم', '🌸'], ['generous', 'بخشنده', '🎁']
    ] },
    { id: 'clothes', words: [
      ['raincoat', 'بارانی', '🧥'], ['swimsuit', 'لباس شنا', '🩱'], ['costume', 'لباس نمایش', '🎭'], ['diaper', 'پوشک', '👶'], ['bib', 'پیش‌بند بچگانه', '👶'],
      ['shoelace', 'بند کفش', '👟'], ['cuff', 'سرآستین', '👕'], ['sneakers', 'کفش ورزشی', '👟'], ['beanie', 'کلاه بافتنی', '🧢'], ['vest', 'جلیقه', '🦺'],
      ['cardigan', 'ژاکت بافتنی', '🧶'], ['blouse', 'بلوز زنانه', '👚'], ['robe', 'ردای حمام', '🛁'], ['earmuffs', 'گوش‌بند', '🎧']
    ] },
    { id: 'places', words: [
      ['hairdresser', 'آرایشگاه', '💈'], ['clinic', 'درمانگاه', '🏥'], ['kindergarten', 'مهدکودک', '🧸'], ['university', 'دانشگاه', '🎓'], ['gym', 'باشگاه ورزشی', '🏋️'],
      ['pool', 'استخر', '🏊'], ['aquarium', 'آکواریوم', '🐠'], ['planetarium', 'آسمان‌نما', '🪐'], ['gallery', 'گالری', '🖼️'], ['bookstore', 'کتاب‌فروشی', '📚'],
      ['butcher', 'قصابی', '🥩'], ['florist', 'گل‌فروشی', '💐'], ['newsstand', 'روزنامه‌فروشی', '📰'], ['mall', 'مرکز خرید', '🛍️'], ['neighborhood', 'محله', '🏘️'],
      ['downtown', 'مرکز شهر', '🏙️'], ['capital', 'پایتخت', '🏛️'], ['monument', 'یادبود', '🗿'], ['lighthouse', 'فانوس دریایی', '🗼'], ['windmill', 'آسیاب بادی', '🌬️'],
      ['camp', 'اردوگاه', '⛺'], ['cabin', 'کلبه', '🏕️'], ['ranch', 'مزرعه دام', '🐎'], ['church', 'کلیسا', '⛪'], ['temple', 'معبد', '🛕']
    ] },
    { id: 'travel', words: [
      ['wallet', 'کیف پول', '👛'], ['purse', 'کیف دستی', '👛']
    ] },
    { id: 'vehicles', words: [
      ['wheel', 'چرخ', '🛞'], ['engine', 'موتور', '🛠️'], ['seat', 'صندلی', '💺'], ['trailer', 'تریلر', '🚛'], ['jeep', 'جیپ', '🚙'],
      ['racecar', 'ماشین مسابقه', '🏎️'], ['firetruck', 'ماشین آتش‌نشانی', '🚒']
    ] }
  ]);
})();


/* ==== assets/js/data/bank-more.js ==== */
/* کلمه‌های تکمیلی بانک نوشتن و املا */
(function () {
  'use strict';
  window.EA_DATA = window.EA_DATA || {};
  EA_DATA.bankMore = [];
  EA_DATA.addBankMore = function (rows) {
    rows.forEach(function (r) {
      var w = String(r[0]).toLowerCase().trim();
      if (!/^[a-z]+$/.test(w)) return;
      EA_DATA.bankMore.push([w, r[1], r[2] || '📘', 3]);
    });
  };
})();


/* ==== assets/js/data/bank-more-1.js ==== */
/* دسته اول کلمه‌های تکمیلی: حیوانات، غذا، خانه، لباس، بدن، خانواده، طبیعت */
(function () {
  'use strict';
  EA_DATA.addBankMore([
    ['antelope', 'بز کوهی', '🦌'], ['baboon', 'بابون', '🐒'], ['badger', 'گورکن', '🦡'], ['beaver', 'بیدستر', '🦫'], ['buffalo', 'بوفالو', '🐃'],
    ['bull', 'گاو نر', '🐂'], ['cheetah', 'یوزپلنگ', '🐆'], ['cobra', 'کبرا', '🐍'], ['cockroach', 'سوسک', '🪳'], ['cricket', 'جیرجیرک', '🦗'],
    ['crow', 'کلاغ', '🐦‍⬛'], ['dove', 'کبوتر', '🕊️'], ['dragonfly', 'سنجاقک', '🦟'], ['ferret', 'راسو', '🦦'], ['flamingo', 'فلامینگو', '🦩'],
    ['gazelle', 'آهو', '🦌'], ['goldfish', 'ماهی قرمز', '🐠'], ['goose', 'غاز', '🦢'], ['hamster', 'همستر', '🐹'], ['hawk', 'شاهین', '🦅'],
    ['hippo', 'اسب آبی', '🦛'], ['hyena', 'کفتار', '🐺'], ['iguana', 'ایگوانا', '🦎'], ['ladybug', 'کفشدوزک', '🐞'], ['leopard', 'پلنگ', '🐆'],
    ['lizard', 'مارمولک', '🦎'], ['llama', 'لاما', '🦙'], ['mole', 'موش کور', '🦫'], ['mosquito', 'پشه', '🦟'], ['ostrich', 'شترمرغ', '🦤'],
    ['otter', 'سمور آبی', '🦦'], ['peacock', 'طاووس', '🦚'], ['pigeon', 'کبوتر', '🕊️'], ['pony', 'اسب کوچک', '🐴'], ['porcupine', 'خارپشت', '🦔'],
    ['python', 'پیتون', '🐍'], ['raccoon', 'راسو آمریکایی', '🦝'], ['rhino', 'کرگدن', '🦏'], ['robin', 'سینهسرخ', '🐦'], ['salamander', 'سمندر', '🦎'],
    ['scorpion', 'عقرب', '🦂'], ['skunk', 'راسوی بدبو', '🦨'], ['sloth', 'تنبل', '🦥'], ['sparrow', 'گنجشک', '🐦'], ['swan', 'قو', '🦢'],
    ['toad', 'وزغ', '🐸'], ['turkey', 'بوقلمون', '🦃'], ['vulture', 'لاشخور', '🦅'], ['walrus', 'شیر دریایی', '🦭'], ['wasp', 'زنبور زرد', '🐝'],
    ['weasel', 'راسو', '🦡'], ['woodpecker', 'دارکوب', '🐦'], ['yak', 'یاک', '🐂'],
    ['artichoke', 'کنگر فرنگی', '🥬'], ['asparagus', 'مارچوبه', '🥬'], ['bacon', 'بیکن', '🥓'], ['bagel', 'نان بیگل', '🥯'], ['basil', 'ریحان', '🌿'],
    ['beet', 'چغندر', '🍠'], ['biscuit', 'بیسکویت', '🍪'], ['broccoli', 'کلم بروکلی', '🥦'], ['cabbage', 'کلم', '🥬'], ['caramel', 'کارامل', '🍮'],
    ['cashew', 'بادام هندی', '🥜'], ['cauliflower', 'گل کلم', '🥦'], ['celery', 'کرفس', '🥬'], ['cereal', 'غله صبحانه', '🥣'], ['cheddar', 'پنیر چدار', '🧀'],
    ['chickpea', 'نخود', '🫘'], ['cinnamon', 'دارچین', '🪵'], ['clam', 'صدف', '🦪'], ['cocoa', 'کاکائو', '🍫'], ['cranberry', 'زغال اخته', '🔴'],
    ['cucumber', 'خیار', '🥒'], ['cupcake', 'کاپ کیک', '🧁'], ['curry', 'کاری', '🍛'], ['custard', 'کاستارد', '🍮'], ['dumpling', 'دامپلینگ', '🥟'],
    ['eggplant', 'بادمجان', '🍆'], ['garlic', 'سیر', '🧄'], ['ginger', 'زنجبیل', '🫚'], ['gravy', 'آب گوشت', '🍲'], ['herb', 'سبزی خوردن', '🌿'],
    ['ketchup', 'سس کچاپ', '🍅'], ['leek', 'تره فرنگی', '🥬'], ['lemonade', 'لیموناد', '🍋'], ['lentil', 'عدس', '🫘'], ['lettuce', 'کاهو', '🥬'],
    ['marshmallow', 'مارشمالو', '🍡'], ['mayonnaise', 'سس مایونز', '🥚'], ['mint', 'نعنا', '🌿'], ['muffin', 'مافین', '🧁'], ['mustard', 'خردل', '🌭'],
    ['nutmeg', 'جوز هندی', '🌰'], ['oatmeal', 'جو دوسر', '🥣'], ['olive', 'زیتون', '🫒'], ['omelette', 'املت', '🍳'], ['oregano', 'آویشن', '🌿'],
    ['oyster', 'صخره صدفی', '🦪'], ['parsley', 'جعفری', '🌿'], ['peanut', 'بادام زمینی', '🥜'], ['pecan', 'گردو آمریکایی', '🌰'], ['pickle', 'خیارشور', '🥒'],
    ['pistachio', 'پسته', '🥜'], ['porridge', 'فرنی', '🥣'], ['pretzel', 'شیرینی نمکی', '🥨'], ['prune', 'آلو خشک', '🫐'], ['pudding', 'پودینگ', '🍮'],
    ['radish', 'تربچه', '🌶️'], ['raisin', 'کشمش', '🍇'], ['rosemary', 'رزماری', '🌿'], ['rye', 'چاودار', '🌾'], ['saffron', 'زعفران', '🌺'],
    ['salmon', 'ماهی سالمون', '🐟'], ['sardine', 'ساردین', '🐟'], ['scallop', 'گوشماهی', '🦪'], ['sesame', 'کنجد', '🌰'], ['shrimp', 'میگو', '🍤'],
    ['spinach', 'اسفناج', '🥬'], ['squash', 'کدو', '🎃'], ['steak', 'استیک', '🥩'], ['stew', 'خورش', '🍲'], ['sushi', 'سوشی', '🍣'],
    ['syrup', 'شربت', '🍯'], ['taco', 'تاکو', '🌮'], ['tofu', 'توفو', '⬜'], ['tuna', 'تن ماهی', '🐟'], ['turnip', 'شلغم', '🥬'],
    ['vanilla', 'وانیل', '🍦'], ['vinegar', 'سرکه', '🧴'], ['waffle', 'وافل', '🧇'], ['walnut', 'گردو', '🌰'], ['zucchini', 'کدو سبز', '🥒'],
    ['balcony', 'بالکن', '🏠'], ['basement', 'زیرزمین', '🏚️'], ['blinds', 'پرده کرکره', '🪟'], ['boiler', 'دیگ بخار', '♨️'], ['bookshelf', 'قفسه کتاب', '📚'],
    ['cushion', 'کوسن', '🛋️'], ['doormat', 'پادری', '🚪'], ['drain', 'فاضلاب', '🚰'], ['dryer', 'خشککن', '🧺'], ['faucet', 'شیر آب', '🚰'],
    ['fireplace', 'شومینه', '🔥'], ['frame', 'قاب', '🖼️'], ['furniture', 'مبلمان', '🛋️'], ['hallway', 'راهرو', '🚪'], ['heater', 'بخاری', '🔥'],
    ['hinge', 'لولا', '🚪'], ['laundry', 'لباسهای شستنی', '🧺'], ['mattress', 'تشک', '🛏️'], ['microwave', 'مایکروویو', '🍲'], ['outlet', 'پریز برق', '🔌'],
    ['pantry', 'انبار خوراک', '🥫'], ['patio', 'حیاط پشتی', '🏡'], ['porch', 'ایوان', '🏠'], ['quilt', 'لحاف', '🛌'], ['radiator', 'رادیاتور', '♨️'],
    ['rug', 'قالیچه', '🧶'], ['sheet', 'ملافه', '🛌'], ['shutter', 'کرکره', '🪟'], ['socket', 'پریز', '🔌'], ['trash', 'زباله', '🗑️'],
    ['vase', 'گلدان', '🏺'], ['cupboard', 'کمد ظرف', '🗄️'], ['cutlery', 'قاشق و چنگال', '🍴'], ['apartment', 'آپارتمان', '🏢'], ['cottage', 'کلبه', '🏡'],
    ['bandana', 'دستمال سر', '🧣'], ['bathrobe', 'ردای حمام', '🛁'], ['blazer', 'کت تک', '🧥'], ['bonnet', 'کلاه نوزاد', '👶'], ['brooch', 'سنجاق سینه', '📌'],
    ['buckle', 'سگک', '🎽'], ['cloak', 'شنل', '🧥'], ['flipflops', 'دمپایی لاانگشتی', '🩴'], ['goggles', 'عینک شنا', '🥽'], ['hood', 'کلاه پشت لباس', '🧥'],
    ['jersey', 'پیراهن ورزشی', '👕'], ['kimono', 'کیمونو', '👘'], ['overalls', 'سرهمی', '👖'], ['poncho', 'شنل بارانی', '🧥'], ['shawl', 'شال', '🧣'],
    ['stocking', 'جوراب ساقبلند', '🧦'], ['tuxedo', 'کت و شلوار مجلسی', '🤵'], ['trousers', 'شلوار', '👖'], ['tunic', 'تونیک', '👚'],
    ['eyebrow', 'ابرو', '👁️'], ['eyelash', 'مژه', '👁️'], ['eyelid', 'پلک', '👁️'], ['forehead', 'پیشانی', '😊'], ['heel', 'پاشنه', '🦶'],
    ['hip', 'لگن', '🧍'], ['jaw', 'فک', '😬'], ['lung', 'شش', '🫁'], ['muscle', 'عضله', '💪'], ['palm', 'کف دست', '✋'],
    ['rib', 'دنده', '🦴'], ['skull', 'جمجمه', '💀'], ['spine', 'ستون فقرات', '🦴'], ['thigh', 'ران', '🦵'], ['throat', 'گلو', '👄'],
    ['thumb', 'شست دست', '👍'], ['waist', 'کمر', '🧍'], ['belly', 'شکم', '🫃'], ['moustache', 'سبیل', '👨'], ['nerve', 'عصب', '⚡'],
    ['adult', 'بزرگسال', '🧑'], ['teenager', 'نوجوان', '🧑'], ['senior', 'سالمند', '👴'], ['infant', 'نوزاد', '👶'], ['bride', 'عروس', '👰'],
    ['groom', 'داماد', '🤵'], ['orphan', 'یتیم', '🧒'], ['ancestor', 'نیاکان', '🏺'], ['citizen', 'شهروند', '🧑'], ['stranger', 'غریبه', '🧑'],
    ['visitor', 'بازدیدکننده', '🧑'], ['volunteer', 'داوطلب', '🙋'], ['sibling', 'خواهر یا برادر', '👧'], ['buddy', 'رفیق', '🤝'], ['partner', 'همکار', '🤝'],
    ['teammate', 'همتیمی', '👥'], ['crowd', 'جمعیت', '👥'], ['audience', 'تماشاگران', '👏'],
    ['avalanche', 'بهمن', '🏔️'], ['blizzard', 'کولاک', '🌨️'], ['blossom', 'شکوفه', '🌸'], ['boulder', 'صخره بزرگ', '🪨'], ['brook', 'جویبار', '🏞️'],
    ['bush', 'بوته', '🌿'], ['canyon', 'دره', '🏞️'], ['cliff', 'صخره ساحلی', '⛰️'], ['coast', 'ساحل', '🏖️'], ['desert', 'بیابان', '🏜️'],
    ['dew', 'شبنم', '💧'], ['drought', 'خشکسالی', '🏜️'], ['dune', 'تلماسه', '🏜️'], ['dusk', 'غروب', '🌆'], ['eclipse', 'خورشیدگرفتگی', '🌑'],
    ['earthquake', 'زلزله', '🏚️'], ['flood', 'سیل', '🌊'], ['gale', 'باد شدید', '🌬️'], ['glacier', 'یخچال طبیعی', '🧊'], ['grove', 'بیشه', '🌳'],
    ['horizon', 'افق', '🌅'], ['hurricane', 'توفان', '🌀'], ['iceberg', 'کوه یخ', '🧊'], ['jungle', 'جنگل انبوه', '🌴'], ['lagoon', 'تالاب', '🏝️'],
    ['lava', 'گدازه', '🌋'], ['meadow', 'علفزار', '🌼'], ['monsoon', 'باران فصلی', '🌧️'], ['oasis', 'واحه', '🌴'], ['pebble', 'ریگ', '🪨'],
    ['plateau', 'فلات', '🏔️'], ['prairie', 'دشت', '🌾'], ['ripple', 'موج کوچک', '💧'], ['savanna', 'دشت گرمسیری', '🦒'], ['sleet', 'باران یخزده', '🌨️'],
    ['slope', 'شیب', '⛰️'], ['snowflake', 'دانه برف', '❄️'], ['swamp', 'باتلاق', '🐊'], ['tornado', 'گردباد', '🌪️'], ['twilight', 'گرگومیش', '🌆'],
    ['valley', 'دره', '🏞️'], ['wetland', 'زمین باتلاقی', '🌿'], ['wilderness', 'طبیعت وحش', '🌲'], ['clover', 'شبدر', '🍀'], ['fern', 'سرخس', '🌿'],
    ['moss', 'خزه', '🟩'], ['ivy', 'پیچک', '🌿'], ['orchid', 'ثعلب', '🌺'], ['tulip', 'لاله', '🌷'], ['daisy', 'گل مینا', '🌼'],
    ['lily', 'سوسن', '🪷'], ['rose', 'رز', '🌹'], ['sunflower', 'آفتابگردان', '🌻'], ['violetflower', 'بنفشه', '🌼']
  ]);
})();


/* ==== assets/js/data/bank-more-2.js ==== */
/* دسته دوم کلمه‌های تکمیلی: کارها و صفت‌ها */
(function () {
  'use strict';
  EA_DATA.addBankMore([
    ['accept', 'پذیرفتن', '✅'], ['agree', 'موافقت کردن', '🤝'], ['allow', 'اجازه دادن', '🙌'], ['appear', 'ظاهر شدن', '👀'], ['arrive', 'رسیدن', '🚶'],
    ['belong', 'تعلق داشتن', '🔗'], ['believe', 'باور کردن', '💭'], ['borrow', 'قرض گرفتن', '📚'], ['bounce', 'بالا و پایین پریدن', '⚽'], ['celebrate', 'جشن گرفتن', '🎉'],
    ['choose', 'انتخاب کردن', '✅'], ['collect', 'جمع کردن', '🧺'], ['compare', 'مقایسه کردن', '⚖️'], ['complain', 'شکایت کردن', '😤'], ['continue', 'ادامه دادن', '➡️'],
    ['decide', 'تصمیم گرفتن', '💡'], ['deliver', 'تحویل دادن', '📦'], ['describe', 'توصیف کردن', '🗣️'], ['discover', 'کشف کردن', '🔍'], ['enjoy', 'لذت بردن', '😊'],
    ['enter', 'وارد شدن', '🚪'], ['escape', 'فرار کردن', '🏃'], ['explain', 'توضیح دادن', '🗣️'], ['explore', 'کاوش کردن', '🧭'], ['finish', 'تمام کردن', '🏁'],
    ['follow', 'دنبال کردن', '👣'], ['forget', 'فراموش کردن', '💭'], ['forgive', 'بخشیدن', '🤗'], ['gather', 'گرد آوردن', '👥'], ['greet', 'سلام کردن', '👋'],
    ['grow', 'رشد کردن', '🌱'], ['guess', 'حدس زدن', '🤔'], ['happen', 'اتفاق افتادن', '⚡'], ['invite', 'دعوت کردن', '💌'], ['join', 'پیوستن', '🤝'],
    ['juggle', 'شعبده‌بازی کردن', '🤹'], ['kneel', 'زانو زدن', '🧎'], ['lead', 'رهبری کردن', '🧭'], ['leave', 'ترک کردن', '🚶'], ['lend', 'قرض دادن', '💸'],
    ['lie', 'دراز کشیدن', '🛌'], ['march', 'راهپیمایی کردن', '🥁'], ['marry', 'ازدواج کردن', '💍'], ['mention', 'اشاره کردن', '💬'], ['mind', 'اهمیت دادن', '🧠'],
    ['miss', 'از دست دادن', '😢'], ['notice', 'متوجه شدن', '👀'], ['obey', 'اطاعت کردن', '🙇'], ['offer', 'پیشنهاد دادن', '🎁'], ['order', 'سفارش دادن', '🧾'],
    ['pack', 'بسته‌بندی کردن', '🎒'], ['pardon', 'بخشیدن', '🙏'], ['pass', 'رد شدن', '➡️'], ['pause', 'مکث کردن', '⏸️'], ['perform', 'اجرا کردن', '🎭'],
    ['plan', 'برنامه‌ریزی کردن', '🗓️'], ['practice', 'تمرین کردن', '🔁'], ['prefer', 'ترجیح دادن', '💖'], ['prepare', 'آماده کردن', '🧰'], ['pretend', 'وانمود کردن', '🎭'],
    ['promise', 'قول دادن', '🤞'], ['protect', 'محافظت کردن', '🛡️'], ['provide', 'فراهم کردن', '📦'], ['relax', 'استراحت کردن', '😌'], ['remember', 'به یاد آوردن', '🧠'],
    ['repeat', 'تکرار کردن', '🔁'], ['reply', 'پاسخ دادن', '↩️'], ['return', 'برگشتن', '🔄'], ['save', 'نجات دادن', '🦸'], ['scare', 'ترساندن', '👻'],
    ['search', 'جستجو کردن', '🔍'], ['seem', 'به نظر رسیدن', '💭'], ['select', 'انتخاب کردن', '👆'], ['shake', 'تکان دادن', '🤝'], ['shine', 'درخشیدن', '✨'],
    ['sigh', 'آه کشیدن', '😮‍💨'], ['skip', 'جست‌وخیز کردن', '🦘'], ['slide', 'سُر خوردن', '🛝'], ['solve', 'حل کردن', '🧩'], ['sort', 'مرتب کردن', '📚'],
    ['sparkle', 'درخشیدن', '✨'], ['spend', 'خرج کردن', '💰'], ['spread', 'پهن کردن', '🧈'], ['squeak', 'جیرجیر کردن', '🐭'], ['stare', 'خیره نگاه کردن', '👁️'],
    ['stay', 'ماندن', '🏠'], ['study', 'درس خواندن', '📚'], ['succeed', 'موفق شدن', '🏆'], ['suggest', 'پیشنهاد دادن', '💡'], ['surprise', 'غافلگیر کردن', '🎁'],
    ['survive', 'زنده ماندن', '🌱'], ['swallow', 'قورت دادن', '😮'], ['thank', 'تشکر کردن', '🙏'], ['treat', 'رفتار کردن', '🍬'], ['trust', 'اعتماد کردن', '🤝'],
    ['try', 'تلاش کردن', '💪'], ['tumble', 'ولو شدن', '🤸'], ['visit', 'دیدار کردن', '🏠'], ['warn', 'هشدار دادن', '⚠️'], ['wiggle', 'تکان خوردن', '🐛'],
    ['wonder', 'شگفت‌زده شدن', '🤩'], ['worry', 'نگران شدن', '😟'], ['yawn', 'خمیازه کشیدن', '🥱'], ['yell', 'داد زدن', '📣'], ['act', 'بازی کردن', '🎭'],
    ['admire', 'تحسین کردن', '👏'], ['advise', 'مشورت دادن', '💡'], ['aim', 'هدف گرفتن', '🎯'], ['announce', 'اعلام کردن', '📢'], ['apologize', 'عذرخواهی کردن', '🙇'],
    ['appreciate', 'قدردانی کردن', '🙏'], ['argue', 'بحث کردن', '💬'], ['arrange', 'چیدن', '📋'], ['attach', 'چسباندن', '📎'], ['avoid', 'دوری کردن', '🚫'],
    ['behave', 'رفتار کردن', '🙂'], ['blend', 'ترکیب کردن', '🥤'], ['bloom', 'شکفتن', '🌸'], ['blush', 'سرخ شدن', '😊'], ['boast', 'فخر فروختن', '😤'],
    ['bother', 'مزاحم شدن', '😣'], ['brake', 'ترمز کردن', '🛑'], ['breed', 'پرورش دادن', '🐕'], ['bury', 'دفن کردن', '🕳️'], ['calm', 'آرام کردن', '🧘'],
    ['care', 'اهمیت دادن', '❤️'], ['cause', 'ایجاد کردن', '⚡'], ['challenge', 'به چالش کشیدن', '🏔️'], ['change', 'عوض کردن', '🔄'], ['chat', 'گپ زدن', '💬'],
    ['cheer', 'تشویق کردن', '📣'], ['chew', 'جویدن', '😋'], ['clap', 'دست زدن', '👏'], ['clear', 'پاک کردن', '🧹'], ['coach', 'مربیگری کردن', '🏋️'],
    ['collapse', 'فرو ریختن', '🏚️'], ['combine', 'ترکیب کردن', '🔗'], ['compete', 'رقابت کردن', '🏁'], ['complete', 'کامل کردن', '✅'], ['concentrate', 'تمرکز کردن', '🎯'],
    ['confess', 'اعتراف کردن', '🤫'], ['confuse', 'گیج کردن', '😕'], ['connect', 'وصل کردن', '🔌'], ['consider', 'فکر کردن', '🤔'], ['contain', 'شامل بودن', '📦'],
    ['copy', 'رونوشت کردن', '📄'], ['correct', 'تصحیح کردن', '✏️'], ['crack', 'ترک برداشتن', '🪨'], ['crawl', 'خزیدن', '🐛'], ['create', 'خلق کردن', '🎨'],
    ['cross', 'عبور کردن', '🚸'], ['crush', 'له کردن', '🍇'], ['cycle', 'دوچرخه‌سواری کردن', '🚲'], ['dare', 'جرئت کردن', '💪'], ['delay', 'تأخیر کردن', '⏳'],
    ['depend', 'وابسته بودن', '🔗'], ['deserve', 'لایق بودن', '🎖️'], ['desire', 'خواستن', '💫'], ['destroy', 'نابود کردن', '💥'], ['develop', 'توسعه دادن', '🌱'],
    ['disagree', 'مخالفت کردن', '❌'], ['disappear', 'ناپدید شدن', '💨'], ['dive', 'شیرجه رفتن', '🤿'], ['divide', 'تقسیم کردن', '➗'], ['donate', 'اهداء کردن', '🎁'],
    ['doubt', 'شک داشتن', '❓'], ['drag', 'کشیدن', '🪢'], ['drip', 'چکیدن', '💧'], ['drown', 'غرق شدن', '🌊'], ['earn', 'درآمد داشتن', '💰'],
    ['educate', 'آموزش دادن', '📚'], ['elect', 'انتخاب کردن', '🗳️'], ['employ', 'استخدام کردن', '💼'], ['empty', 'خالی کردن', '🗑️'], ['encourage', 'تشویق کردن', '📣'],
    ['end', 'تمام کردن', '🏁'], ['entertain', 'سرگرم کردن', '🎮'], ['erase', 'پاک کردن', '🧽'], ['exchange', 'تبادل کردن', '🔄'], ['exist', 'وجود داشتن', '🌟'],
    ['expect', 'انتظار داشتن', '⏳'], ['experience', 'تجربه کردن', '🧭'], ['express', 'بیان کردن', '💬'], ['fade', 'محو شدن', '🌫️'], ['fail', 'شکست خوردن', '❌'],
    ['fear', 'ترسیدن', '😨'], ['fetch', 'آوردن', '🐕'], ['fight', 'جنگیدن', '🥊'], ['float', 'شناور بودن', '🛟'], ['flow', 'جریان داشتن', '🌊'],
    ['focus', 'تمرکز کردن', '🎯'], ['forbid', 'ممنوع کردن', '🚫'], ['force', 'مجبور کردن', '💪'], ['form', 'شکل دادن', '🧱'], ['freeze', 'یخ زدن', '🧊'],
    ['frighten', 'ترساندن', '👻'], ['grin', 'پوزخند زدن', '😁'], ['guarantee', 'تضمین کردن', '✅'], ['guard', 'محافظت کردن', '💂'], ['hand', 'دادن', '🤲'],
    ['handle', 'دست زدن', '🧤'], ['harm', 'آسیب زدن', '💔'], ['hate', 'متنفر بودن', '😠'], ['heal', 'درمان کردن', '🩹'], ['heat', 'گرم کردن', '🔥'],
    ['hire', 'استخدام کردن', '💼'], ['honor', 'احترام گذاشتن', '🎖️'], ['hop', 'جست‌وخیز کردن', '🐇'], ['hunt', 'شکار کردن', '🏹'], ['hurry', 'عجله کردن', '🏃'],
    ['identify', 'شناسایی کردن', '🔍'], ['ignore', 'نادیده گرفتن', '🙈'], ['imagine', 'تصور کردن', '💭'], ['improve', 'بهتر کردن', '📈'], ['include', 'شامل بودن', '📦'],
    ['increase', 'افزایش دادن', '📈'], ['inform', 'اطلاع دادن', '📢'], ['injure', 'زخمی کردن', '🩹'], ['inspect', 'بازرسی کردن', '🔍'], ['inspire', 'الهام بخشیدن', '✨'],
    ['install', 'نصب کردن', '🔧'], ['intend', 'قصد داشتن', '🎯'], ['invent', 'اختراع کردن', '💡'], ['invest', 'سرمایه‌گذاری کردن', '💰'], ['involve', 'درگیر کردن', '🔗'],
    ['iron', 'اتو کردن', '♨️'], ['jog', 'دویدن آرام', '🏃'], ['joke', 'شوخی کردن', '😂'], ['knit', 'بافتن', '🧶'], ['label', 'برچسب زدن', '🏷️'],
    ['land', 'فرود آمدن', '✈️'], ['last', 'دوام آوردن', '⏳'], ['launch', 'پرتاب کردن', '🚀'], ['learn', 'یاد گرفتن', '📚'], ['lick', 'لیسیدن', '👅'],
    ['light', 'روشن کردن', '💡'], ['list', 'فهرست کردن', '📝'], ['load', 'بار کردن', '🚚'], ['lock', 'قفل کردن', '🔒'], ['mail', 'پست کردن', '📮'],
    ['manage', 'مدیریت کردن', '📋'], ['mark', 'علامت زدن', '✏️'], ['match', 'تطبیق دادن', '🧩'], ['melt', 'آب شدن', '🧊'], ['mend', 'وصله کردن', '🪡'],
    ['moan', 'ناله کردن', '😩'], ['nod', 'سر تکان دادن', '🙂'], ['absent', 'غایب', '🪑'], ['active', 'فعال', '🏃'], ['adorable', 'دوست‌داشتنی', '🥰'],
    ['afraid', 'ترسیده', '😨'], ['alike', 'شبیه', '👥'], ['alive', 'زنده', '🌱'], ['alone', 'تنها', '🧍'], ['amazing', 'شگفت‌انگیز', '🤩'],
    ['anxious', 'مضطرب', '😬'], ['asleep', 'خوابیده', '😴'], ['awake', 'بیدار', '👀'], ['awesome', 'عالی', '🌟'], ['awful', 'افتضاح', '😖'],
    ['bare', 'برهنه', '🧍'], ['bitter', 'تلخ', '☕'], ['blank', 'خالی', '⬜'], ['blond', 'بلوند', '👱'], ['bold', 'دلیر', '🦁'],
    ['boring', 'خسته‌کننده', '🥱'], ['brief', 'کوتاه', '⏱️'], ['brilliant', 'درخشان', '💡'], ['cautious', 'محتاط', '👀'], ['certain', 'مطمئن', '✅'],
    ['charming', 'جذاب', '😍'], ['cheap', 'ارزان', '🏷️'], ['chubby', 'تپل', '🧸'], ['clumsy', 'دست‌وپاچلفتی', '🤕'], ['comfortable', 'راحت', '🛋️'],
    ['common', 'معمولی', '👥'], ['complete', 'کامل', '✅'], ['considerate', 'باتوجه', '❤️'], ['content', 'خشنود', '😊'], ['correct', 'درست', '✅'],
    ['courageous', 'شجاع', '🦁'], ['crazy', 'دیوانه', '🤪'], ['creative', 'خلاق', '🎨'], ['crowded', 'شلوغ', '👥'], ['cruel', 'بی‌رحم', '😠'],
    ['damp', 'نمناک', '💧'], ['dear', 'عزیز', '💖'], ['decent', 'مناسب', '👍'], ['delicate', 'ظریف', '🌸'], ['eager', 'مشتاق', '😃'],
    ['elderly', 'مسن', '👴'], ['elegant', 'شیک', '👗'], ['enormous', 'عظیم', '🐘'], ['entire', 'تمام', '🟰'], ['excellent', 'عالی', '🏆'],
    ['expensive', 'گران', '💰'], ['faithful', 'وفادار', '🐕'], ['famous', 'مشهور', '⭐'], ['fancy', 'فانتزی', '✨'], ['fantastic', 'فوق‌العاده', '🎉'],
    ['fearless', 'بی‌باک', '🦁'], ['fierce', 'درنده', '🐯'], ['fine', 'خوب', '👍'], ['firm', 'محکم', '🧱'], ['flat', 'صاف', '⬜'],
    ['foolish', 'نادان', '🤡'], ['fortunate', 'خوش‌شانس', '🍀'], ['fragile', 'شکننده', '🥚'], ['frequent', 'مکرر', '🔁'], ['frozen', 'یخ‌زده', '🧊'],
    ['gigantic', 'غول‌آسا', '🐋'], ['glad', 'خوشحال', '😊'], ['glorious', 'باشکوه', '🌟'], ['graceful', 'ظریف', '🩰'], ['greedy', 'حریص', '💰'],
    ['grumpy', 'بداخلاق', '😤'], ['guilty', 'گناهکار', '😔'], ['handy', 'در دسترس', '🛠️'], ['harmful', 'زیان‌بار', '⚠️'], ['harmless', 'بی‌ضرر', '🕊️'],
    ['harsh', 'خشن', '🥶'], ['helpful', 'کمک‌کننده', '🤝'], ['hidden', 'پنهان', '🙈'], ['honest', 'صادق', '😇'], ['hopeless', 'ناامید', '😞'],
    ['humble', 'فروتن', '🙇'], ['idle', 'بیکار', '🛋️'], ['immense', 'بسیار بزرگ', '🌌'], ['impolite', 'بی‌ادب', '😤'], ['incredible', 'باورنکردنی', '🤯'],
    ['independent', 'مستقل', '🧍'], ['innocent', 'بی‌گناه', '😇'], ['intelligent', 'باهوش', '🧠'], ['interesting', 'جالب', '🤔'], ['jolly', 'شاد', '🎅'],
    ['juicy', 'آبدار', '🍉'], ['keen', 'مشتاق', '🔎'], ['lazy', 'تنبل', '🦥'], ['lively', 'سرزنده', '🎉'], ['lovely', 'دلپذیر', '💗'],
    ['loyal', 'وفادار', '🤝'], ['lucky', 'خوش‌شانس', '🍀'], ['mature', 'بالغ', '🧑'], ['mean', 'بدجنس', '😠'], ['messy', 'نامرتب', '🌀'],
    ['mighty', 'توانا', '💪'], ['modest', 'فروتن', '🙏'], ['naughty', 'شیطون', '😜'], ['neat', 'مرتب', '✨'], ['noble', 'نجیب', '👑'],
    ['obedient', 'فرمان‌بردار', '🙇'], ['odd', 'عجیب', '🤨'], ['painful', 'دردناک', '🤕'], ['pale', 'رنگ‌پریده', '😶'], ['perfect', 'کامل', '💯'],
    ['pleasant', 'خوشایند', '😊'], ['plump', 'تپل', '🐷'], ['popular', 'محبوب', '🌟'], ['powerful', 'قدرتمند', '⚡'], ['precious', 'ارزشمند', '💎'],
    ['precise', 'دقیق', '🎯'], ['private', 'خصوصی', '🔒'], ['proper', 'درست', '✅'], ['quick', 'سریع', '⚡'], ['rare', 'کمیاب', '💎'],
    ['recent', 'اخیر', '📅'], ['regular', 'منظم', '🔁'], ['reliable', 'قابل‌اعتماد', '🛡️'], ['remarkable', 'چشمگیر', '✨'], ['responsible', 'مسئول', '🧑'],
    ['royal', 'سلطنتی', '👑'], ['rude', 'بی‌ادب', '😠'], ['rusty', 'زنگ‌زده', '🔩'], ['scary', 'ترسناک', '👻'], ['selfish', 'خودخواه', '😒'],
    ['sensible', 'عاقل', '🧠'], ['sensitive', 'حساس', '💗'], ['shiny', 'براق', '✨'], ['sincere', 'صمیمی', '🤝'], ['skillful', 'ماهر', '🛠️'],
    ['slender', 'باریک', '🌾'], ['smart', 'باهوش', '🤓'], ['sorry', 'متأسف', '😔'], ['special', 'ویژه', '⭐'], ['speedy', 'سریع', '⚡'],
    ['spicy', 'تند', '🌶️'], ['splendid', 'باشکوه', '🎇'], ['spotless', 'بی‌لکه', '✨'], ['stale', 'بیات', '🍞'], ['steady', 'ثابت', '🪨'],
    ['sticky', 'چسبناک', '🍯'], ['strange', 'عجیب', '❓'], ['strict', 'سختگیر', '😠'], ['successful', 'موفق', '🏆'], ['super', 'عالی', '🦸'],
    ['talented', 'بااستعداد', '🌟'], ['tame', 'رام', '🐑'], ['tasty', 'خوشمزه', '😋'], ['tender', 'نرم', '🥩'], ['terrible', 'وحشتناک', '😱'],
    ['thick', 'ضخیم', '📚'], ['thoughtful', 'بافکر', '💭'], ['tidy', 'مرتب', '🧹'], ['tiny', 'ریز', '🐜'], ['tough', 'سخت', '💪'],
    ['tricky', 'فریبکار', '🎩'], ['truthful', 'راستگو', '😇'], ['typical', 'معمول', '📊'], ['ugly', 'زشت', '👹'], ['unique', 'یکتا', '💎'],
    ['unusual', 'غیرعادی', '❓'], ['useful', 'مفید', '🛠️'], ['useless', 'بی‌فایده', '🗑️'], ['usual', 'معمول', '🔁'], ['valuable', 'ارزشمند', '💎'],
    ['vast', 'پهناور', '🌍'], ['watery', 'آبکی', '💧'], ['wealthy', 'ثروتمند', '💰'], ['weird', 'عجیب', '👽'], ['wicked', 'پلید', '😈'],
    ['wild', 'وحشی', '🐺'], ['wise', 'دانا', '🦉'], ['wonderful', 'شگفت‌انگیز', '🌟'], ['wooden', 'چوبی', '🪵'], ['worse', 'بدتر', '👎']
  ]);
})();


/* ==== assets/js/data/bank-more-3.js ==== */
/* دسته سوم کلمه‌های تکمیلی: شهر، مدرسه، شغل‌ها، ورزش، فناوری، سفر، جشن‌ها */
(function () {
  'use strict';
  EA_DATA.addBankMore([
    ['alley', 'کوچه', '🏘️'], ['arcade', 'گذرگاه بازی', '🕹️'], ['avenue', 'خیابان پهن', '🛣️'], ['boulevard', 'بلوار', '🛣️'], ['cafeteria', 'سلف‌سرویس', '🍽️'],
    ['cemetery', 'قبرستان', '🪦'], ['circus', 'سیرک', '🎪'], ['courtyard', 'حیاط مرکزی', '🏡'], ['crossroads', 'چهارراه', '🚦'], ['embassy', 'سفارت', '🏛️'],
    ['harbor', 'بندر', '⚓'], ['hostel', 'خوابگاه', '🛏️'], ['inn', 'مهمان‌خانه', '🏨'], ['intersection', 'تقاطع', '🚦'], ['lane', 'کوچه باریک', '🛣️'],
    ['motel', 'متل', '🏨'], ['observatory', 'رصدخانه', '🔭'], ['palace', 'کاخ', '🏰'], ['pavement', 'پیاده‌رو', '🚶'], ['pier', 'اسکله', '⚓'],
    ['plaza', 'میدان', '🏟️'], ['port', 'بندر', '🚢'], ['prison', 'زندان', '⛓️'], ['resort', 'تفریحگاه', '🏖️'], ['roundabout', 'میدان گرد', '🔄'],
    ['sidewalk', 'پیاده‌رو', '🚶'], ['terrace', 'تراس', '🏠'], ['warehouse', 'انبار', '🏭'], ['laundromat', 'خشک‌شویی', '🧺'], ['skyscraper', 'آسمان‌خراش', '🏙️'],
    ['assignment', 'تکلیف', '📝'], ['atlas', 'اطلس', '🗺️'], ['biology', 'زیست‌شناسی', '🧬'], ['calculator', 'ماشین‌حساب', '🧮'], ['campus', 'محوطه دانشگاه', '🏫'],
    ['chalkboard', 'تخته گچی', '🖍️'], ['chemistry', 'شیمی', '🧪'], ['course', 'دوره', '📘'], ['degree', 'مدرک', '🎓'], ['easel', 'سه‌پایه نقاشی', '🖼️'],
    ['encyclopedia', 'دانشنامه', '📚'], ['essay', 'مقاله', '📝'], ['geometry', 'هندسه', '📐'], ['grammar', 'دستور زبان', '✏️'], ['highlighter', 'ماژیک هایلایت', '🖍️'],
    ['laboratory', 'آزمایشگاه', '🔬'], ['lecture', 'سخنرانی', '🎙️'], ['literature', 'ادبیات', '📖'], ['mathematics', 'ریاضیات', '🔢'], ['paragraph', 'بند', '📄'],
    ['physics', 'فیزیک', '⚛️'], ['poetry', 'شعر', '📜'], ['projector', 'پروژکتور', '📽️'], ['pupil', 'دانش‌آموز', '🧑‍🎓'], ['quiz', 'آزمون کوتاه', '❓'],
    ['scholarship', 'بورسیه', '🎓'], ['semester', 'نیم‌سال', '📅'], ['spelling', 'هجی کردن', '🔤'], ['subject', 'درس', '📚'], ['textbook', 'کتاب درسی', '📘'],
    ['timetable', 'برنامه درسی', '🗓️'], ['vocabulary', 'واژگان', '💬'],
    ['accountant', 'حسابدار', '🧾'], ['architect', 'معمار', '📐'], ['athlete', 'ورزشکار', '🏃'], ['author', 'نویسنده', '✍️'], ['babysitter', 'پرستار بچه', '👶'],
    ['biologist', 'زیست‌شناس', '🧬'], ['cashier', 'صندوق‌دار', '💵'], ['chemist', 'شیمیدان', '🧪'], ['clerk', 'کارمند', '🗂️'], ['coach', 'مربی', '📋'],
    ['comedian', 'کمدین', '😂'], ['designer', 'طراح', '✏️'], ['detective', 'کارآگاه', '🕵️'], ['diver', 'غواص', '🤿'], ['editor', 'ویراستار', '📝'],
    ['electrician', 'برقکار', '💡'], ['fisherman', 'ماهیگیر', '🎣'], ['guard', 'نگهبان', '💂'], ['historian', 'تاریخ‌نگار', '📜'], ['inventor', 'مخترع', '💡'],
    ['janitor', 'سرایدار', '🧹'], ['jeweler', 'جواهرساز', '💎'], ['judge', 'قاضی', '⚖️'], ['lifeguard', 'نجات‌گر شنا', '🛟'], ['magician', 'شعبده‌باز', '🎩'],
    ['mayor', 'شهردار', '🏛️'], ['miner', 'معدنکار', '⛏️'], ['painter', 'نقاش', '🎨'], ['pharmacist', 'داروساز', '💊'], ['plumber', 'لوله‌کش', '🔧'],
    ['poet', 'شاعر', '📜'], ['porter', 'باربر', '🧳'], ['professor', 'استاد', '🧑‍🏫'], ['programmer', 'برنامه‌نویس', '💻'], ['receptionist', 'مسئول پذیرش', '🛎️'],
    ['reporter', 'خبرنگار', '📰'], ['sculptor', 'مجسمه‌ساز', '🗿'], ['soldier', 'سرباز', '🪖'], ['surgeon', 'جراح', '🩺'], ['tailor', 'خیاط', '🧵'],
    ['technician', 'تکنسین', '🔧'], ['veterinarian', 'دامپزشک', '🐕'], ['welder', 'جوشکار', '🔥'], ['zookeeper', 'نگهبان باغ‌وحش', '🦁'],
    ['archery', 'تیراندازی', '🏹'], ['badminton', 'بدمینتون', '🏸'], ['bowling', 'بولینگ', '🎳'], ['boxing', 'بوکس', '🥊'], ['cricket', 'کریکت', '🏏'],
    ['fencing', 'شمشیربازی', '🤺'], ['gymnastics', 'ژیمناستیک', '🤸'], ['judo', 'جودو', '🥋'], ['marathon', 'ماراتن', '🏃'], ['polo', 'چوگان', '🐎'],
    ['rowing', 'قایق‌سواری', '🚣'], ['rugby', 'راگبی', '🏉'], ['skateboarding', 'اسکیت‌سواری', '🛹'], ['snorkeling', 'غواصی سطحی', '🤿'], ['snowboarding', 'اسنوبرد', '🏂'],
    ['taekwondo', 'تکواندو', '🥋'], ['trampoline', 'ترامپولین', '🤸'], ['weightlifting', 'وزنه‌برداری', '🏋️'], ['wrestling', 'کشتی', '🤼'], ['yoga', 'یوگا', '🧘'],
    ['juggling', 'شعبده‌بازی', '🤹'],
    ['browser', 'مرورگر', '🌐'], ['cursor', 'نشانگر', '🖱️'], ['desktop', 'رومیزی', '🖥️'], ['digital', 'دیجیتال', '💻'], ['display', 'نمایشگر', '🖥️'],
    ['download', 'بارگیری', '⬇️'], ['gadget', 'ابزارک', '📱'], ['hardware', 'سخت‌افزار', '🖥️'], ['inbox', 'صندوق ورودی', '📥'], ['joystick', 'دسته بازی', '🕹️'],
    ['login', 'ورود', '🔑'], ['memory', 'حافظه', '🧠'], ['monitor', 'نمایشگر', '🖥️'], ['network', 'شبکه', '🌐'], ['pixel', 'پیکسل', '🟦'],
    ['podcast', 'پادکست', '🎙️'], ['router', 'مسیریاب', '📡'], ['software', 'نرم‌افزار', '💿'], ['storage', 'حافظه ذخیره', '💾'], ['touchscreen', 'صفحه لمسی', '📱'],
    ['username', 'نام کاربری', '👤'], ['webcam', 'وب‌کم', '📷'], ['wireless', 'بی‌سیم', '📶'], ['database', 'پایگاه داده', '🗄️'],
    ['aircraft', 'هواگرد', '✈️'], ['barge', 'کرجی', '🚢'], ['carriage', 'درشکه', '🐎'], ['cruise', 'سفر دریایی', '🛳️'], ['departure', 'خروج', '🛫'],
    ['destination', 'مقصد', '📍'], ['elevator', 'آسانسور', '🛗'], ['escalator', 'پله برقی', '🛗'], ['expedition', 'سفر اکتشافی', '🧭'], ['flight', 'پرواز', '✈️'],
    ['gondola', 'قایق ونیزی', '🛶'], ['itinerary', 'برنامه سفر', '🗺️'], ['landing', 'فرود', '🛬'], ['platform', 'سکو', '🚉'], ['runway', 'باند فرودگاه', '🛫'],
    ['shuttle', 'سرویس رفت‌وبرگشت', '🚌'], ['sightseeing', 'گشت‌وگذار', '📸'], ['voyage', 'سفر دریایی', '⛵'], ['passenger', 'مسافر', '🧑'], ['fuel', 'سوخت', '⛽'],
    ['route', 'مسیر', '🗺️'],
    ['birthday', 'تولد', '🎂'], ['wedding', 'عروسی', '💒'], ['party', 'مهمانی', '🎉'], ['holiday', 'تعطیلات', '🏖️'], ['festival', 'جشنواره', '🎪'],
    ['carnival', 'کارناوال', '🎠'], ['parade', 'رژه', '🎺'], ['gift', 'هدیه', '🎁'], ['present', 'کادو', '🎁'], ['candle', 'شمع', '🕯️'],
    ['invitation', 'دعوت', '💌'], ['card', 'کارت', '💌'], ['ribbon', 'روبان', '🎀'], ['confetti', 'کاغذ رنگی', '🎊'], ['fireworks', 'آتش‌بازی', '🎆'],
    ['lantern', 'فانوس', '🏮'], ['picnic', 'پیک‌نیک', '🧺'], ['anniversary', 'سالگرد', '💍'], ['ceremony', 'مراسم', '🎎'], ['tradition', 'سنت', '🏮'],
    ['custom', 'رسم', '📜'], ['culture', 'فرهنگ', '🌍'], ['greeting', 'احوال‌پرسی', '👋'], ['hug', 'بغل', '🤗'], ['kiss', 'بوسه', '😘']
  ]);
})();

