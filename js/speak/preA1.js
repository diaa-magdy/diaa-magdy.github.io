/* Speaking tests · Pre A1 — 10 questions per unit.
   q: the question (read aloud) · ar: Arabic meaning · hint: how to start the answer · aim: what the teacher wants to hear (sent to the marker) */
window.SPEAK_Q=window.SPEAK_Q||{};
SPEAK_Q.preA1=SPEAK_Q.preA1||{};
SPEAK_Q.preA1[1]={
 title:'Introduce Yourself',
 qs:[
  {q:"What's your name?",ar:'ما اسمك؟',hint:'My name is …',aim:'full sentence "My name is …" or "I am …"'},
  {q:'How old are you?',ar:'كم عمرك؟',hint:"I'm … years old.",aim:'"I am … years old" with the number said clearly'},
  {q:'Where are you from?',ar:'من أين أنت؟',hint:"I'm from …",aim:'"I am from + country"'},
  {q:'Where do you live?',ar:'أين تسكن؟',hint:'I live in …',aim:'"I live in + city"'},
  {q:'What do you do?',ar:'ماذا تعمل؟',hint:"I'm a student. / I'm a …",aim:'job with a/an: "I am a student / an engineer"'},
  {q:'What languages do you speak?',ar:'ما اللغات التي تتحدثها؟',hint:'I speak … and …',aim:'"I speak Arabic and English"'},
  {q:'Do you have a big family or a small family?',ar:'هل عائلتك كبيرة أم صغيرة؟',hint:'I have a … family. There are … people in my family.',aim:'"I have a big/small family" + number of people'},
  {q:'How many brothers and sisters do you have?',ar:'كم أخًا وأختًا عندك؟',hint:'I have … brothers and … sister(s).',aim:'numbers + plural -s (brothers, sisters)'},
  {q:'What does your father do? What does your mother do?',ar:'ماذا يعمل والدك؟ وماذا تعمل والدتك؟',hint:'My father is a … He works in … My mother is a …',aim:'he is / she is + job with a/an; he works / she works (third person -s)'},
  {q:'Introduce yourself in four or five sentences: your name, age, city, job and family.',ar:'عرّف بنفسك في ٤ أو ٥ جمل: اسمك وعمرك ومدينتك وشغلك وعائلتك.',hint:'Hello! My name is … I am … years old. I live in … I am a … I have …',aim:'4–5 connected sentences using am/is/are, live, have'}
 ]};

/* ---- Units 2 to 7 ---- */
SPEAK_Q.preA1[2]={
 title:"A Busy Day",
 qs:[
  {"q": "What time do you get up every day?", "ar": "متى تستيقظ كل يوم؟", "hint": "I get up at … o'clock.", "aim": "\"I get up at + time\", present simple"},
  {"q": "What do you do in the morning?", "ar": "ماذا تفعل في الصباح؟", "hint": "I take a shower. Then I …", "aim": "two or three morning actions in the present simple, with \"then\""},
  {"q": "What do you eat for breakfast?", "ar": "ماذا تأكل في الفطور؟", "hint": "I eat … and I drink …", "aim": "\"I eat … / I drink …\" with food words"},
  {"q": "How do you go to school or work?", "ar": "كيف تذهب إلى المدرسة أو العمل؟", "hint": "I go to … by bus. / I walk to …", "aim": "\"I go to school/work by + transport\" or \"I walk to …\""},
  {"q": "What time do you have lunch?", "ar": "متى تتناول الغداء؟", "hint": "I have lunch at …", "aim": "\"I have lunch at + time\""},
  {"q": "What do you do after school or work?", "ar": "ماذا تفعل بعد المدرسة أو العمل؟", "hint": "After school, I …", "aim": "\"After school/work, I + verb\" (do homework, watch TV, play football)"},
  {"q": "Do you help at home? What do you do?", "ar": "هل تساعد في البيت؟ ماذا تفعل؟", "hint": "Yes, I do. I clean … / I wash …", "aim": "\"Yes, I do / No, I don't\" + a chore"},
  {"q": "What do you do in the evening?", "ar": "ماذا تفعل في المساء؟", "hint": "In the evening, I …", "aim": "\"In the evening, I + verb\" (read, listen to music, talk to my family)"},
  {"q": "What time do you go to bed?", "ar": "متى تذهب إلى النوم؟", "hint": "I go to bed at …", "aim": "\"I go to bed at + time\""},
  {"q": "Tell me about your day from morning to night.", "ar": "احكِ لي عن يومك من الصباح للمساء.", "hint": "I get up at … Then I … After that I … At night I …", "aim": "4–5 sentences in order, present simple, with then / after that"}
 ]};

SPEAK_Q.preA1[3]={
 title:"Talking About Animals",
 qs:[
  {"q": "Do you have a pet?", "ar": "هل عندك حيوان أليف؟", "hint": "Yes, I have a … / No, I don't.", "aim": "\"I have a/an + animal\" or \"I don't have a pet\""},
  {"q": "What is your favourite animal?", "ar": "ما حيوانك المفضل؟", "hint": "My favourite animal is the …", "aim": "\"My favourite animal is …\""},
  {"q": "Why do you like it?", "ar": "لماذا تحبه؟", "hint": "I like it because it is …", "aim": "\"because it is + adjective\" (cute, strong, fast, funny)"},
  {"q": "Describe a cat. What does it look like?", "ar": "صف القطة. شكلها إيه؟", "hint": "A cat is small. It has …", "aim": "\"It is …\" + \"It has + body parts\" (ears, a tail)"},
  {"q": "What animals live on a farm?", "ar": "ما الحيوانات التي تعيش في المزرعة؟", "hint": "Cows, … and … live on a farm.", "aim": "three farm animals with plural -s"},
  {"q": "What animals live in the zoo?", "ar": "ما الحيوانات التي تعيش في حديقة الحيوان؟", "hint": "Lions, … and … live in the zoo.", "aim": "three wild animals with plural -s"},
  {"q": "Which animal is big and which animal is small?", "ar": "أي حيوان كبير وأي حيوان صغير؟", "hint": "An elephant is big. A mouse is small.", "aim": "\"A/An + animal + is + big/small\""},
  {"q": "Look at your friend's pet. What is its name? Use his or her.", "ar": "تخيل حيوان صاحبك. اسمه إيه؟ استخدم his أو her.", "hint": "This is my friend's dog. His name is …", "aim": "\"this is\" + \"his/her name is …\""},
  {"q": "Can a fish fly? What can a bird do?", "ar": "هل يقدر السمك يطير؟ والعصفور يقدر يعمل إيه؟", "hint": "No, it can't. A bird can …", "aim": "\"can / can't\" + action verbs"},
  {"q": "Talk about an animal you like: what it looks like, where it lives and what it eats.", "ar": "اتكلم عن حيوان بتحبه: شكله، بيعيش فين، وبياكل إيه.", "hint": "I like the … It is … It lives in … It eats …", "aim": "4–5 sentences with it is / it has / it lives / it eats"}
 ]};

SPEAK_Q.preA1[4]={
 title:"At a Café · My World",
 qs:[
  {"q": "You are in a café. Order a drink.", "ar": "أنت في كافيه. اطلب مشروبًا.", "hint": "Can I have a … , please?", "aim": "polite order: \"Can I have a … , please?\""},
  {"q": "What do you want to eat with your drink?", "ar": "ماذا تريد أن تأكل مع مشروبك؟", "hint": "I'd like a piece of cake, please.", "aim": "\"I'd like …, please\" with a food"},
  {"q": "How much is it? Ask the waiter.", "ar": "بكم؟ اسأل الويتر.", "hint": "How much is it, please?", "aim": "the question \"How much is it?\" said clearly"},
  {"q": "What do you have in your bag?", "ar": "ماذا عندك في شنطتك؟", "hint": "I have a … , a … and some …", "aim": "\"I have a/an + things\" (book, pen, phone)"},
  {"q": "Do you have a phone? What colour is it?", "ar": "هل عندك موبايل؟ لونه إيه؟", "hint": "Yes, I have a phone. It is …", "aim": "\"I have a phone. It is + colour\""},
  {"q": "What does your best friend have?", "ar": "ماذا يملك صديقك المفضل؟", "hint": "My friend has a …", "aim": "\"he/she has\" (third person has, not have)"},
  {"q": "Does your family have a car?", "ar": "هل عائلتك عندها عربية؟", "hint": "Yes, we have a … / No, we don't.", "aim": "\"We have a … / We don't have a …\""},
  {"q": "What is your favourite thing? Why?", "ar": "ما الشيء المفضل عندك؟ لماذا؟", "hint": "My favourite thing is my … because …", "aim": "\"My favourite thing is …\" + because"},
  {"q": "What do you like doing at a café?", "ar": "ماذا تحب أن تفعل في الكافيه؟", "hint": "I like drinking … and talking with …", "aim": "\"I like + verb-ing\" with café activities"},
  {"q": "Talk about the things you have and the things your family has.", "ar": "اتكلم عن الحاجات اللي عندك واللي عند عيلتك.", "hint": "I have … My brother has … We have …", "aim": "4–5 sentences mixing have and has correctly"}
 ]};

SPEAK_Q.preA1[5]={
 title:"Food",
 qs:[
  {"q": "What is your favourite food?", "ar": "ما أكلتك المفضلة؟", "hint": "My favourite food is …", "aim": "\"My favourite food is …\""},
  {"q": "What food do you not like?", "ar": "ما الأكل الذي لا تحبه؟", "hint": "I don't like …", "aim": "\"I don't like + food\""},
  {"q": "What fruit do you like?", "ar": "ما الفاكهة التي تحبها؟", "hint": "I like apples and …", "aim": "fruit words with plural -s (apples, bananas, oranges)"},
  {"q": "What vegetables do you eat?", "ar": "ما الخضروات التي تأكلها؟", "hint": "I eat tomatoes, carrots and …", "aim": "plurals: tomatoes, carrots, potatoes"},
  {"q": "What do you drink every day?", "ar": "ماذا تشرب كل يوم؟", "hint": "I drink water and …", "aim": "\"I drink + drink words\" (water, tea, juice, milk)"},
  {"q": "What do you eat for dinner?", "ar": "ماذا تأكل في العشاء؟", "hint": "For dinner, I eat …", "aim": "\"For dinner I eat …\" with two foods"},
  {"q": "You are at a restaurant. Order your food.", "ar": "أنت في مطعم. اطلب أكلك.", "hint": "Can I have a burger and chips, please?", "aim": "polite order with \"Can I have …, please?\""},
  {"q": "How many eggs do you eat in a week?", "ar": "كم بيضة تأكل في الأسبوع؟", "hint": "I eat … eggs.", "aim": "a number + plural noun (eggs)"},
  {"q": "What is a healthy food? What is not healthy?", "ar": "ما الأكل الصحي؟ وما الأكل غير الصحي؟", "hint": "… is healthy. … is not healthy.", "aim": "\"… is healthy / is not healthy\""},
  {"q": "Talk about the food you eat in one day: breakfast, lunch and dinner.", "ar": "اتكلم عن الأكل اللي بتاكله في يوم: فطار وغدا وعشا.", "hint": "For breakfast I eat … For lunch … For dinner …", "aim": "4–5 sentences, food words and plurals"}
 ]};

SPEAK_Q.preA1[6]={
 title:"The House",
 qs:[
  {"q": "Do you live in a house or a flat?", "ar": "هل تسكن في بيت أم شقة؟", "hint": "I live in a …", "aim": "\"I live in a house / a flat\""},
  {"q": "How many rooms are there in your home?", "ar": "كم أوضة في بيتك؟", "hint": "There are … rooms in my home.", "aim": "\"There are + number + rooms\""},
  {"q": "What rooms are there in your home?", "ar": "ما الأوض الموجودة في بيتك؟", "hint": "There is a kitchen, a … and …", "aim": "\"There is a …\" with room names (kitchen, bedroom, bathroom)"},
  {"q": "What is in your bedroom?", "ar": "ماذا يوجد في أوضة نومك؟", "hint": "There is a bed and a … in my bedroom.", "aim": "\"There is a/an …\" with furniture"},
  {"q": "Where is your bed? Use a preposition.", "ar": "فين سريرك؟ استخدم حرف جر.", "hint": "My bed is next to the …", "aim": "prepositions: next to, under, near, in front of"},
  {"q": "Where is the TV in your home?", "ar": "فين التلفزيون في بيتك؟", "hint": "The TV is in the living room, on …", "aim": "\"in the + room\" and \"on / next to\""},
  {"q": "Where do you put your books?", "ar": "فين بتحط كتبك؟", "hint": "My books are on the …", "aim": "\"are on / in / under the …\""},
  {"q": "What is your favourite room? Why?", "ar": "ما أوضتك المفضلة؟ ليه؟", "hint": "My favourite room is the … because …", "aim": "\"My favourite room is …\" + because"},
  {"q": "Is there a garden or a balcony in your home?", "ar": "هل عندك جنينة أو بلكونة؟", "hint": "Yes, there is a … / No, there isn't.", "aim": "\"Yes, there is / No, there isn't\""},
  {"q": "Describe your home: the rooms and where things are.", "ar": "اوصف بيتك: الأوض والحاجات فين.", "hint": "My home is … There are … The sofa is next to …", "aim": "4–5 sentences with there is / there are and prepositions"}
 ]};

SPEAK_Q.preA1[7]={
 title:"Time, Days & Seasons",
 qs:[
  {"q": "What day is it today?", "ar": "النهارده إيه؟", "hint": "Today is …", "aim": "\"Today is + day of the week\""},
  {"q": "What is your favourite day of the week? Why?", "ar": "ما يومك المفضل في الأسبوع؟ ليه؟", "hint": "My favourite day is … because …", "aim": "day name + because"},
  {"q": "What time is it now?", "ar": "الساعة كام دلوقتي؟", "hint": "It's … o'clock. / It's half past …", "aim": "telling the time: o'clock / half past / quarter past"},
  {"q": "When is your birthday?", "ar": "إمتى عيد ميلادك؟", "hint": "My birthday is in …", "aim": "\"My birthday is in + month\""},
  {"q": "What do you do on Friday?", "ar": "بتعمل إيه يوم الجمعة؟", "hint": "On Friday, I …", "aim": "\"On + day, I + verb\""},
  {"q": "What is the weather like in summer in your city?", "ar": "الجو عامل إزاي في الصيف في مدينتك؟", "hint": "In summer, it is hot and sunny.", "aim": "\"In summer it is + weather adjectives\""},
  {"q": "What is your favourite season? Why?", "ar": "ما فصلك المفضل؟ ليه؟", "hint": "My favourite season is … because …", "aim": "season name + because"},
  {"q": "What do you wear in winter?", "ar": "بتلبس إيه في الشتا؟", "hint": "In winter, I wear a jacket and …", "aim": "\"In winter I wear …\""},
  {"q": "What month is it now? What is the next month?", "ar": "إحنا في أنهي شهر؟ والشهر الجاي إيه؟", "hint": "It's … The next month is …", "aim": "month names said clearly"},
  {"q": "Talk about your week: what you do on different days.", "ar": "اتكلم عن أسبوعك: بتعمل إيه في الأيام المختلفة.", "hint": "On Saturday I … On Monday I … On Friday I …", "aim": "4–5 sentences with on + days and times"}
 ]};
