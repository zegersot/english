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
