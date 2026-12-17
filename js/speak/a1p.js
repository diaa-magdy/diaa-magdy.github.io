/* Speaking tests · A1+ — 10 questions per unit.
   q: the question (read aloud) · ar: Arabic meaning · hint: how to start the answer · aim: what the teacher wants to hear (sent to the marker) */
window.SPEAK_Q=window.SPEAK_Q||{};
SPEAK_Q.a1p=SPEAK_Q.a1p||{};
SPEAK_Q.a1p[1]={
 title:"My Daily Routine",
 qs:[
  {"q": "What time do you usually wake up, and what do you do first?", "ar": "بتصحى عادة الساعة كام، وبتعمل إيه الأول؟", "hint": "I usually wake up at … First, I …", "aim": "present simple + time; \"first\""},
  {"q": "What does your mother or father do every morning?", "ar": "مامتك أو باباك بيعمل إيه كل يوم الصبح؟", "hint": "My mother gets up at … She makes …", "aim": "third person -s: gets, makes, goes, has"},
  {"q": "How do you get to school or work, and how long does it take?", "ar": "بتروح المدرسة أو الشغل إزاي، وبتاخد قد إيه؟", "hint": "I go by … It takes about … minutes.", "aim": "\"I go by …\" + \"It takes … minutes\""},
  {"q": "Do you have lunch at home or outside?", "ar": "بتتغدى في البيت ولا برا؟", "hint": "I usually have lunch at …", "aim": "present simple with have lunch"},
  {"q": "What does your best friend do in the evening?", "ar": "صاحبك المفضل بيعمل إيه بالليل؟", "hint": "He watches … / She studies …", "aim": "third person: watches, studies, plays"},
  {"q": "Do you go to bed early or late? Why?", "ar": "بتنام بدري ولا متأخر؟ ليه؟", "hint": "I go to bed late because I …", "aim": "present simple + because"},
  {"q": "What don't you do on weekdays?", "ar": "إيه اللي مش بتعمله في أيام الأسبوع؟", "hint": "I don't … on weekdays.", "aim": "negative: \"I don't + verb\""},
  {"q": "Does your brother or sister help at home?", "ar": "أخوك أو أختك بيساعد في البيت؟", "hint": "Yes, he does. He … / No, she doesn't.", "aim": "\"Does he …? Yes, he does / No, he doesn't\" + -s verb"},
  {"q": "What is your favourite part of the day? Why?", "ar": "إيه أحلى جزء في يومك؟ ليه؟", "hint": "My favourite part of the day is … because …", "aim": "reason with because"},
  {"q": "Describe a normal day for you from morning to night.", "ar": "اوصف يوم عادي ليك من الصبح لحد بالليل.", "hint": "I wake up at … Then I … After that … In the evening …", "aim": "5–6 sentences in order, present simple, linkers then / after that"}
 ]};

SPEAK_Q.a1p[2]={
 title:"Feelings & Personality",
 qs:[
  {"q": "How do you feel today?", "ar": "حاسس بإيه النهارده؟", "hint": "Today I feel … because …", "aim": "feeling adjective + because"},
  {"q": "What makes you happy?", "ar": "إيه اللي بيفرّحك؟", "hint": "I feel happy when I …", "aim": "\"I feel happy when …\""},
  {"q": "What makes you angry or sad?", "ar": "إيه اللي بيزعلك أو بيعصبك؟", "hint": "I get angry when …", "aim": "\"I get angry / sad when …\""},
  {"q": "Describe your personality in three words.", "ar": "اوصف شخصيتك في ٣ كلمات.", "hint": "I am friendly, … and …", "aim": "three personality adjectives (friendly, shy, funny, lazy, kind)"},
  {"q": "Describe your best friend's personality.", "ar": "اوصف شخصية صاحبك المفضل.", "hint": "My best friend is very … He / She is …", "aim": "adjectives about another person, he/she is"},
  {"q": "Are you shy or confident? Give an example.", "ar": "انت خجول ولا واثق من نفسك؟ ادّي مثال.", "hint": "I am a bit shy. For example, I …", "aim": "adjective + \"for example\""},
  {"q": "Who is the funniest person in your family? Why?", "ar": "مين أكتر واحد دمه خفيف في عيلتك؟ ليه؟", "hint": "My … is very funny because he/she …", "aim": "\"very + adjective\" + reason"},
  {"q": "Is it good to be a quiet person? Why or why not?", "ar": "حلو إن الواحد يكون هادي؟ ليه؟", "hint": "I think it is … because …", "aim": "short opinion with I think + because"},
  {"q": "Put the adjective in the right place: describe your house and your teacher.", "ar": "حط الصفة في مكانها: اوصف بيتك ومدرسك.", "hint": "I have a small house. My teacher is kind.", "aim": "adjective before noun (\"a small house\") and after be (\"he is kind\")"},
  {"q": "Talk about yourself: your personality and how you feel these days.", "ar": "اتكلم عن نفسك: شخصيتك وحاسس بإيه اليومين دول.", "hint": "I'm a … person. I am usually … These days I feel …", "aim": "5–6 sentences with personality and feeling adjectives"}
 ]};

SPEAK_Q.a1p[3]={
 title:"Food & Drinks",
 qs:[
  {"q": "What do you usually have for breakfast?", "ar": "بتفطر إيه عادة؟", "hint": "I usually have some … and an …", "aim": "some / a / an with food"},
  {"q": "Is there any milk in your fridge now?", "ar": "فيه لبن في التلاجة دلوقتي؟", "hint": "Yes, there is some milk. / No, there isn't any.", "aim": "\"some\" in positive, \"any\" in negative/questions"},
  {"q": "How many cups of tea or coffee do you drink a day?", "ar": "بتشرب كام كوباية شاي أو قهوة في اليوم؟", "hint": "I drink … cups of …", "aim": "\"How many\" + countable plural"},
  {"q": "How much water do you drink every day?", "ar": "بتشرب مية قد إيه كل يوم؟", "hint": "I drink a lot of water. / I don't drink much water.", "aim": "\"much / a lot of\" with uncountable nouns"},
  {"q": "You are in a restaurant. Order a meal and a drink.", "ar": "انت في مطعم. اطلب وجبة ومشروب.", "hint": "I'd like a … and some …, please.", "aim": "polite order with I'd like + a/some"},
  {"q": "What food is popular in your country?", "ar": "إيه الأكل المشهور في بلدك؟", "hint": "In Egypt, many people eat …", "aim": "\"many people\" + food names"},
  {"q": "What do you need to make your favourite dish?", "ar": "محتاج إيه عشان تعمل أكلتك المفضلة؟", "hint": "I need some rice, two onions and …", "aim": "countable and uncountable ingredients with some / numbers"},
  {"q": "Do you eat a lot of sweets?", "ar": "بتاكل حلويات كتير؟", "hint": "I eat a lot of … / I don't eat many …", "aim": "\"many\" with countable plural, \"a lot of\""},
  {"q": "What is a healthy meal for you?", "ar": "إيه الوجبة الصحية بالنسبالك؟", "hint": "A healthy meal has some vegetables, …", "aim": "some / any / a / an used correctly"},
  {"q": "Talk about the food and drinks you like and how often you have them.", "ar": "اتكلم عن الأكل والمشروبات اللي بتحبها وبتاكلها قد إيه.", "hint": "I love … I usually have … I don't eat much …", "aim": "5–6 sentences mixing countable/uncountable with some, any, many, much"}
 ]};

SPEAK_Q.a1p[4]={
 title:"Places in the City",
 qs:[
  {"q": "What city or town do you live in?", "ar": "انت عايش في أنهي مدينة؟", "hint": "I live in … It's a … city.", "aim": "\"I live in …\" + an adjective"},
  {"q": "What places are there near your home?", "ar": "فيه أماكن إيه جنب بيتك؟", "hint": "There is a … near my home. There are some …", "aim": "there is / there are + places (bank, pharmacy, mosque, park)"},
  {"q": "Where is the nearest supermarket?", "ar": "فين أقرب سوبرماركت؟", "hint": "It's next to the … / It's between … and …", "aim": "prepositions: next to, between, opposite, behind"},
  {"q": "Is there a park in your area? Where is it?", "ar": "فيه جنينة في منطقتك؟ فين؟", "hint": "Yes, there is. It's in front of …", "aim": "\"in front of / behind / near\""},
  {"q": "Where do you buy medicine?", "ar": "بتشتري الدوا منين؟", "hint": "At the pharmacy. It's on … Street.", "aim": "\"on + street\", \"at the + place\""},
  {"q": "Give directions from your home to a café.", "ar": "وصّف الطريق من بيتك لكافيه.", "hint": "Go straight, then turn left. The café is on the right.", "aim": "imperatives: go straight, turn left/right, it's on the left"},
  {"q": "What is your favourite place in your city? Why?", "ar": "إيه أكتر مكان بتحبه في مدينتك؟ ليه؟", "hint": "My favourite place is … because …", "aim": "place + because"},
  {"q": "Where is your school or work? Describe it.", "ar": "مدرستك أو شغلك فين؟ اوصفه.", "hint": "It's near the … , opposite the …", "aim": "two prepositions of place"},
  {"q": "Is your city good for young people? Why?", "ar": "مدينتك حلوة للشباب؟ ليه؟", "hint": "Yes, because there are … / No, because there aren't any …", "aim": "there are / there aren't any + reasons"},
  {"q": "Describe the area where you live: the places and where they are.", "ar": "اوصف المنطقة اللي ساكن فيها: الأماكن ومكانها.", "hint": "I live in … Near my home there is … The bank is next to …", "aim": "5–6 sentences, there is/are and prepositions of place"}
 ]};

SPEAK_Q.a1p[5]={
 title:"My Last Vacation",
 qs:[
  {"q": "What did you do yesterday?", "ar": "عملت إيه امبارح؟", "hint": "Yesterday I … and then I …", "aim": "past simple: regular -ed and irregular verbs"},
  {"q": "Where did you go on your last vacation?", "ar": "رحت فين في آخر إجازة؟", "hint": "I went to …", "aim": "\"went\" (irregular past)"},
  {"q": "Who did you go with?", "ar": "رحت مع مين؟", "hint": "I went with my …", "aim": "\"I went with …\""},
  {"q": "How did you travel there?", "ar": "سافرت إزاي؟", "hint": "We travelled by … It took …", "aim": "past simple travelled / took"},
  {"q": "Where did you stay?", "ar": "قعدت فين؟", "hint": "We stayed in a … / at my uncle's house.", "aim": "regular past \"stayed\""},
  {"q": "What did you eat there?", "ar": "كلت إيه هناك؟", "hint": "I ate … It was delicious.", "aim": "\"ate\" + \"it was …\""},
  {"q": "What did you see or visit?", "ar": "شفت أو زرت إيه؟", "hint": "I saw … and we visited …", "aim": "\"saw\" and \"visited\""},
  {"q": "Did you buy anything?", "ar": "اشتريت حاجة؟", "hint": "Yes, I bought … / No, I didn't buy anything.", "aim": "\"Did you …? Yes, I did / No, I didn't\" + bought"},
  {"q": "What was the best thing about the vacation?", "ar": "إيه أحلى حاجة في الإجازة؟", "hint": "The best thing was … because …", "aim": "\"was\" + because"},
  {"q": "Tell me the story of your last vacation from start to end.", "ar": "احكيلي قصة آخر إجازة ليك من الأول للآخر.", "hint": "Last summer I went to … First we … Then … In the end …", "aim": "5–6 sentences in past simple with first / then / in the end"}
 ]};

SPEAK_Q.a1p[6]={
 title:"Clothes & Shopping",
 qs:[
  {"q": "What are you wearing today?", "ar": "انت لابس إيه النهارده؟", "hint": "Today I'm wearing a … and …", "aim": "clothes words (shirt, jeans, jacket, shoes)"},
  {"q": "What clothes do you wear on special days?", "ar": "بتلبس إيه في المناسبات؟", "hint": "On special days I wear …", "aim": "clothes vocabulary"},
  {"q": "Where do you like to buy clothes? Why?", "ar": "بتحب تشتري هدومك منين؟ ليه؟", "hint": "I like buying clothes from … because it is cheaper.", "aim": "reason using a comparative (cheaper, better)"},
  {"q": "You are in a shop. Ask for a size and the price.", "ar": "انت في محل. اسأل على المقاس والسعر.", "hint": "Do you have this in medium? How much is it?", "aim": "polite shop questions"},
  {"q": "Compare jeans and a suit. Which is more comfortable?", "ar": "قارن الجينز والبدلة. أنهي أريح؟", "hint": "Jeans are more comfortable than a suit.", "aim": "\"more + long adjective + than\""},
  {"q": "Compare shopping online and shopping in a shop.", "ar": "قارن الشراء أونلاين والشراء من المحل.", "hint": "Online shopping is easier but shops are …", "aim": "two comparatives (easier, faster, cheaper, better)"},
  {"q": "Is your city bigger or smaller than Cairo?", "ar": "مدينتك أكبر ولا أصغر من القاهرة؟", "hint": "My city is smaller than Cairo.", "aim": "\"bigger / smaller than\""},
  {"q": "Who is taller, you or your brother or sister?", "ar": "مين أطول، انت ولا أخوك أو أختك؟", "hint": "My brother is taller than me.", "aim": "\"taller than\", short adjective -er"},
  {"q": "Which is better for you, summer clothes or winter clothes? Why?", "ar": "أنهي أحسن ليك، لبس الصيف ولا الشتا؟ ليه؟", "hint": "Summer clothes are better because they are lighter.", "aim": "irregular \"better\" + another comparative"},
  {"q": "Talk about your last shopping trip: what you bought and compare two things you saw.", "ar": "اتكلم عن آخر مرة اشتريت فيها هدوم: اشتريت إيه، وقارن بين حاجتين شفتهم.", "hint": "Last week I went to … I bought … The blue shirt was cheaper than …", "aim": "5–6 sentences with past simple and comparatives"}
 ]};

SPEAK_Q.a1p[7]={
 title:"Technology & Social Media",
 qs:[
  {"q": "What phone do you have, and what do you use it for?", "ar": "عندك موبايل إيه، وبتستخدمه في إيه؟", "hint": "I have a … I use it for …", "aim": "\"use it for + noun / -ing\""},
  {"q": "What apps do you use every day?", "ar": "بتستخدم تطبيقات إيه كل يوم؟", "hint": "I use WhatsApp, … and …", "aim": "app names + present simple"},
  {"q": "How many hours do you spend on your phone a day?", "ar": "بتقعد على الموبايل كام ساعة في اليوم؟", "hint": "I spend about … hours on my phone.", "aim": "\"spend … hours on\""},
  {"q": "Which social media app is your favourite? Why?", "ar": "أنهي تطبيق سوشيال ميديا بتحبه أكتر؟ ليه؟", "hint": "My favourite is … because …", "aim": "reason with because"},
  {"q": "Tell a friend how to send a voice message on WhatsApp.", "ar": "قول لصاحبك إزاي يبعت فويس على واتساب.", "hint": "Open the chat. Press and hold the microphone. Speak, then let go.", "aim": "imperatives in order: open, press, hold, speak"},
  {"q": "Give a friend three tips to keep their phone safe.", "ar": "ادي صاحبك ٣ نصايح يحافظ بيها على موبايله.", "hint": "Use a strong password. Don't share it. Don't open strange links.", "aim": "positive and negative imperatives (don't + verb)"},
  {"q": "What do you do when your phone battery is low?", "ar": "بتعمل إيه لما بطارية الموبايل تخلص؟", "hint": "I charge it. / I turn off …", "aim": "action verbs: charge, turn off, close"},
  {"q": "Is social media good or bad for students? Why?", "ar": "السوشيال ميديا كويسة ولا وحشة للطلبة؟ ليه؟", "hint": "I think it is … because …", "aim": "opinion with I think + because"},
  {"q": "Tell a younger brother or sister how to study English with an app.", "ar": "قول لأخوك الصغير إزاي يذاكر إنجليزي بتطبيق.", "hint": "Download the app. Practise every day. Don't skip …", "aim": "imperatives giving instructions"},
  {"q": "Talk about technology in your life and give some advice to new users.", "ar": "اتكلم عن التكنولوجيا في حياتك وادي نصايح لحد لسه بيستخدمها.", "hint": "I use my phone for … I love … My advice: don't … , always …", "aim": "5–6 sentences, present simple + imperatives for advice"}
 ]};
