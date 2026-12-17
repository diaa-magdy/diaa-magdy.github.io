/* Speaking tests · A2+ — 10 questions per unit.
   q: the question (read aloud) · ar: Arabic meaning · hint: how to start the answer · aim: what the teacher wants to hear (sent to the marker) */
window.SPEAK_Q=window.SPEAK_Q||{};
SPEAK_Q.a2p=SPEAK_Q.a2p||{};
SPEAK_Q.a2p[1]={
 title:"Chores",
 qs:[
  {"q": "What chores do you do at home?", "ar": "بتعمل أشغال بيت إيه؟", "hint": "I usually do the … and I sometimes …", "aim": "chore collocations: do the dishes, make the bed, take out the rubbish"},
  {"q": "Which chore do you hate the most? Why?", "ar": "أنهي شغلانة في البيت بتكرهها أكتر؟ ليه؟", "hint": "I hate … because …", "aim": "chore + reason"},
  {"q": "What chores have you done today?", "ar": "عملت أشغال بيت إيه النهارده؟", "hint": "Today I've already … but I haven't … yet.", "aim": "present perfect: have + V3, already / yet"},
  {"q": "Have you ever cooked a full meal for your family?", "ar": "عمرك طبخت وجبة كاملة لعيلتك؟", "hint": "Yes, I have. I've cooked … / No, I've never …", "aim": "\"Have you ever …?\" + ever / never"},
  {"q": "Who has done the most chores in your home this week?", "ar": "مين عمل أكتر أشغال بيت في بيتكم الأسبوع ده؟", "hint": "My mother has done most of them. She has …", "aim": "has + V3 with he/she"},
  {"q": "Have you finished all your housework this week?", "ar": "خلّصت كل شغل البيت الأسبوع ده؟", "hint": "Not yet. I've … but I still haven't …", "aim": "yet / still in present perfect"},
  {"q": "Is it fair to share chores between everyone? Why?", "ar": "من العدل إن الكل يتقاسم شغل البيت؟ ليه؟", "hint": "I think it's fair because …", "aim": "opinion + reason"},
  {"q": "How have chores at home changed since you were a child?", "ar": "شغل البيت اتغير إزاي من وانت صغير؟", "hint": "Since I was a child, I've started … and we've bought …", "aim": "present perfect with since"},
  {"q": "What is something you have never learned to do at home?", "ar": "إيه حاجة عمرك ما اتعلمت تعملها في البيت؟", "hint": "I've never learned how to …", "aim": "never + present perfect"},
  {"q": "Talk about how chores are shared in your home and what you have done this week.", "ar": "اتكلم عن تقسيم أشغال البيت عندكم وإيه اللي عملته الأسبوع ده.", "hint": "In my home, … This week I've … My brother hasn't … yet.", "aim": "5–6 sentences with present perfect, already, yet, ever, never"}
 ]};

SPEAK_Q.a2p[2]={
 title:"Habits",
 qs:[
  {"q": "What is a good habit you have?", "ar": "إيه عادة كويسة عندك؟", "hint": "I have a good habit: I …", "aim": "present simple for habits"},
  {"q": "What is a bad habit you want to stop?", "ar": "إيه عادة وحشة عايز تبطلها؟", "hint": "I want to stop … because …", "aim": "\"stop + -ing\""},
  {"q": "What did you use to do when you were a child?", "ar": "كنت بتعمل إيه وانت صغير؟", "hint": "When I was a child, I used to …", "aim": "\"used to + base verb\""},
  {"q": "What didn't you use to like that you like now?", "ar": "إيه اللي مكنتش بتحبه زمان وبتحبه دلوقتي؟", "hint": "I didn't use to like … , but now I …", "aim": "negative \"didn't use to\""},
  {"q": "Did you use to watch cartoons? Which ones?", "ar": "كنت بتتفرج على كرتون؟ أنهي؟", "hint": "Yes, I used to watch …", "aim": "question and answer with use(d) to"},
  {"q": "How do people change a bad habit?", "ar": "الناس بتغير العادة الوحشة إزاي؟", "hint": "First, they should … Then they can …", "aim": "steps with should / can"},
  {"q": "What habit did your grandparents use to have that people don't have now?", "ar": "إيه عادة كانت عند جدودك والناس دلوقتي مش بتعملها؟", "hint": "My grandparents used to … , but now people …", "aim": "used to vs present simple contrast"},
  {"q": "How long does it take to make a new habit, do you think?", "ar": "تفتكر العادة الجديدة بتاخد قد إيه عشان تتعمل؟", "hint": "I think it takes about …", "aim": "\"it takes + time\""},
  {"q": "What habit would you like to start this year?", "ar": "نفسك تبدأ عادة إيه السنة دي؟", "hint": "I'd like to start … because …", "aim": "\"would like to\" + reason"},
  {"q": "Compare your habits now with your habits five years ago.", "ar": "قارن عاداتك دلوقتي بعاداتك من ٥ سنين.", "hint": "Five years ago I used to … Now I … I didn't use to …", "aim": "5–6 sentences contrasting used to and present simple"}
 ]};

SPEAK_Q.a2p[3]={
 title:"Happiness",
 qs:[
  {"q": "What makes you happy?", "ar": "إيه اللي بيسعدك؟", "hint": "Spending time with … makes me happy.", "aim": "gerund as subject: \"Spending time … makes me happy\""},
  {"q": "What activity do you enjoy the most?", "ar": "إيه النشاط اللي بتستمتع بيه أكتر؟", "hint": "I really enjoy …", "aim": "\"enjoy + -ing\""},
  {"q": "Is money important for happiness? Why?", "ar": "الفلوس مهمة للسعادة؟ ليه؟", "hint": "Having money is … , but …", "aim": "gerund subject + opinion"},
  {"q": "What do you avoid doing when you feel stressed?", "ar": "إيه اللي بتتجنب تعمله لما تكون مضغوط؟", "hint": "I avoid … when I'm stressed.", "aim": "\"avoid + -ing\""},
  {"q": "Are you good at making other people happy? How?", "ar": "انت شاطر في إنك تسعد الناس؟ إزاي؟", "hint": "I'm good at … I usually …", "aim": "preposition + gerund: good at -ing"},
  {"q": "What is a small thing that makes your day better?", "ar": "إيه حاجة صغيرة بتخلي يومك أحسن؟", "hint": "Drinking a cup of … in the morning makes my day better.", "aim": "gerund subject"},
  {"q": "Do you prefer being alone or being with people?", "ar": "بتفضل تكون لوحدك ولا وسط الناس؟", "hint": "I prefer being … because …", "aim": "\"prefer + -ing\""},
  {"q": "What advice would you give someone who feels sad?", "ar": "تنصح بإيه حد حاسس بالحزن؟", "hint": "I'd tell them to try … Talking to a friend can …", "aim": "advice with gerunds (try -ing, -ing can help)"},
  {"q": "What did you love doing as a child that still makes you happy?", "ar": "إيه حاجة كنت بتحب تعملها وانت صغير ولسه بتسعدك؟", "hint": "I loved … and I still enjoy …", "aim": "love / still enjoy + -ing"},
  {"q": "Talk about how to live a happier life.", "ar": "اتكلم إزاي الواحد يعيش حياة أسعد.", "hint": "Being grateful is important. Exercising helps … I suggest …", "aim": "5–6 sentences with several gerunds as subjects and after verbs"}
 ]};

SPEAK_Q.a2p[4]={
 title:"The Countryside",
 qs:[
  {"q": "Have you ever lived in or visited the countryside?", "ar": "عمرك عشت في الريف أو زرته؟", "hint": "Yes, I've visited … / No, I haven't, but …", "aim": "present perfect experience"},
  {"q": "What is life like in the countryside?", "ar": "العيشة في الريف عاملة إزاي؟", "hint": "Life in the countryside is quieter and …", "aim": "comparatives describing country life"},
  {"q": "Compare the countryside and the city.", "ar": "قارن الريف والمدينة.", "hint": "The city is busier, but the countryside is …", "aim": "two or three comparatives"},
  {"q": "What will you do if you visit a farm next month?", "ar": "هتعمل إيه لو زرت مزرعة الشهر الجاي؟", "hint": "If I visit a farm, I'll …", "aim": "first conditional: If + present, will"},
  {"q": "If it rains this weekend, what will you do?", "ar": "لو المطرة نزلت الويك إند ده، هتعمل إيه؟", "hint": "If it rains, I will stay …", "aim": "first conditional"},
  {"q": "What will happen if people keep cutting down trees?", "ar": "هيحصل إيه لو الناس فضلت تقطع الشجر؟", "hint": "If people keep cutting down trees, the air will …", "aim": "first conditional about a real result"},
  {"q": "Describe a beautiful place in nature that you know.", "ar": "اوصف مكان جميل في الطبيعة تعرفه.", "hint": "There's a … with green fields and …", "aim": "nature vocabulary: field, river, hill, fresh air"},
  {"q": "Would you like to live in a village? Why or why not?", "ar": "تحب تعيش في قرية؟ ليه؟", "hint": "I'd like to … because … / I wouldn't because …", "aim": "opinion + reason"},
  {"q": "If you go to the countryside, what won't you miss from the city?", "ar": "لو رحت الريف، إيه اللي مش هيوحشك من المدينة؟", "hint": "If I go to the countryside, I won't miss the …", "aim": "negative \"won't\" in first conditional"},
  {"q": "Plan a weekend in the countryside and say what will happen in different situations.", "ar": "خطط ويك إند في الريف وقول إيه اللي هيحصل في مواقف مختلفة.", "hint": "If the weather is nice, we'll … If we get tired, we'll … Unless …", "aim": "5–6 sentences with several first conditionals"}
 ]};

SPEAK_Q.a2p[5]={
 title:"Success",
 qs:[
  {"q": "What does success mean to you?", "ar": "النجاح بالنسبالك يعني إيه؟", "hint": "For me, success means …", "aim": "personal definition"},
  {"q": "Who is a successful person you admire? Why?", "ar": "مين شخص ناجح بتقدّره؟ ليه؟", "hint": "I admire … because he/she …", "aim": "reason + past/present simple"},
  {"q": "What is your biggest goal right now?", "ar": "إيه أكبر هدف عندك دلوقتي؟", "hint": "My biggest goal is to …", "aim": "goal + infinitive"},
  {"q": "What challenges stop people from being successful?", "ar": "إيه التحديات اللي بتمنع الناس من النجاح؟", "hint": "Fear, laziness and … can stop people.", "aim": "challenge vocabulary"},
  {"q": "If you had a lot of money, what would you do?", "ar": "لو معاك فلوس كتير، كنت هتعمل إيه؟", "hint": "If I had a lot of money, I would …", "aim": "second conditional: If + past, would"},
  {"q": "If you could have any job in the world, what would it be?", "ar": "لو تقدر تشتغل أي شغلانة في العالم، كانت هتبقى إيه؟", "hint": "If I could have any job, I'd be a …", "aim": "\"If I could …, I'd …\""},
  {"q": "If you were the president of your country, what would you change?", "ar": "لو كنت رئيس بلدك، كنت هتغير إيه؟", "hint": "If I were the president, I would …", "aim": "\"If I were …\" (not was)"},
  {"q": "If you didn't have to work or study, how would you spend your day?", "ar": "لو مش مضطر تشتغل أو تذاكر، كنت هتقضي يومك إزاي؟", "hint": "If I didn't have to work, I would …", "aim": "negative in the if-clause"},
  {"q": "What is more important for success, talent or hard work? Why?", "ar": "إيه أهم للنجاح، الموهبة ولا التعب؟ ليه؟", "hint": "I think hard work is more important because …", "aim": "opinion + comparative"},
  {"q": "Talk about your dreams and what you would do if they came true.", "ar": "اتكلم عن أحلامك وإيه اللي كنت هتعمله لو اتحققت.", "hint": "My dream is to … If I became … , I would … If I had …", "aim": "5–6 sentences with several second conditionals"}
 ]};

SPEAK_Q.a2p[6]={
 title:"Technology in Our Lives",
 qs:[
  {"q": "What device can't you live without? Why?", "ar": "إيه الجهاز اللي متقدرش تعيش من غيره؟ ليه؟", "hint": "I can't live without my … because …", "aim": "device + reason"},
  {"q": "What are the advantages of technology?", "ar": "إيه مميزات التكنولوجيا؟", "hint": "One advantage is that … Another is …", "aim": "advantages vocabulary"},
  {"q": "What are the disadvantages of technology?", "ar": "إيه عيوب التكنولوجيا؟", "hint": "One disadvantage is that …", "aim": "disadvantages vocabulary"},
  {"q": "Your friend said, 'I am tired of my phone.' Report what he said.", "ar": "صاحبك قال: أنا زهقت من موبايلي. انقل كلامه.", "hint": "He said that he was tired of his phone.", "aim": "reported speech: am → was, my → his"},
  {"q": "Your teacher said, 'Technology helps us learn.' Report it.", "ar": "مدرسك قال: التكنولوجيا بتساعدنا نتعلم. انقل كلامه.", "hint": "My teacher said that technology helped us learn.", "aim": "present simple → past simple in reported speech"},
  {"q": "Your mother said, 'I will buy a new laptop.' Report it.", "ar": "مامتك قالت: هشتري لابتوب جديد. انقلي كلامها.", "hint": "She said that she would buy a new laptop.", "aim": "will → would"},
  {"q": "Tell me something interesting a friend told you about technology recently.", "ar": "قولي حاجة مثيرة صاحبك قالهالك عن التكنولوجيا قريب.", "hint": "My friend told me that …", "aim": "\"told me that\" + backshift"},
  {"q": "How has technology changed the way we talk to each other?", "ar": "التكنولوجيا غيرت طريقة كلامنا مع بعض إزاي؟", "hint": "Now we … but before people used to …", "aim": "contrast now and before"},
  {"q": "Should children have smartphones? Why or why not?", "ar": "الأطفال المفروض يبقى معاهم موبايلات؟ ليه؟", "hint": "I think children should … because …", "aim": "opinion with should + reason"},
  {"q": "Talk about technology in your life and report what two people said about it.", "ar": "اتكلم عن التكنولوجيا في حياتك وانقل كلام اتنين قالوا رأيهم فيها.", "hint": "I use … every day. My father said that … My friend told me that …", "aim": "5–6 sentences with at least two correct reported statements"}
 ]};

SPEAK_Q.a2p[7]={
 title:"Our Planet",
 qs:[
  {"q": "What is the biggest environmental problem in your country?", "ar": "إيه أكبر مشكلة بيئية في بلدك؟", "hint": "I think the biggest problem is …", "aim": "environment vocabulary: pollution, rubbish, water, heat"},
  {"q": "What must people do to protect the environment?", "ar": "الناس لازم تعمل إيه عشان تحمي البيئة؟", "hint": "People must … and they must not …", "aim": "must / mustn't"},
  {"q": "What do you have to do at home to save water?", "ar": "لازم تعمل إيه في البيت عشان توفر مية؟", "hint": "I have to … I don't have to …", "aim": "have to / don't have to"},
  {"q": "What should the government do about pollution?", "ar": "الحكومة المفروض تعمل إيه في التلوث؟", "hint": "The government should …", "aim": "should for advice"},
  {"q": "What mustn't you do on the beach?", "ar": "إيه اللي ممنوع تعمله على البحر؟", "hint": "You mustn't leave rubbish on the beach.", "aim": "\"mustn't\" for prohibition"},
  {"q": "What's the difference between 'mustn't' and 'don't have to'? Give an example.", "ar": "إيه الفرق بين mustn't و don't have to؟ ادي مثال.", "hint": "You mustn't … but you don't have to …", "aim": "clear contrast: prohibition vs no obligation"},
  {"q": "Do you recycle? What do you recycle?", "ar": "بتعمل إعادة تدوير؟ بتدور إيه؟", "hint": "Yes, I recycle … / No, but I should …", "aim": "recycle vocabulary"},
  {"q": "What will happen to the planet if we don't change?", "ar": "هيحصل إيه للكوكب لو متغيرناش؟", "hint": "If we don't change, the planet will …", "aim": "first conditional"},
  {"q": "Give three pieces of advice to students to help the planet.", "ar": "ادي ٣ نصايح للطلبة عشان يساعدوا الكوكب.", "hint": "You should … You shouldn't … You must …", "aim": "should / shouldn't / must"},
  {"q": "Talk about how we can protect our planet: what we must do, should do and don't have to do.", "ar": "اتكلم إزاي نحمي كوكبنا: اللي لازم نعمله واللي المفروض واللي مش لازم.", "hint": "We must … We should … We don't have to … but we mustn't …", "aim": "5–6 sentences using must, have to, should, mustn't, don't have to correctly"}
 ]};
