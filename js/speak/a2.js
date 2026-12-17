/* Speaking tests · A2 — 10 questions per unit.
   q: the question (read aloud) · ar: Arabic meaning · hint: how to start the answer · aim: what the teacher wants to hear (sent to the marker) */
window.SPEAK_Q=window.SPEAK_Q||{};
SPEAK_Q.a2=SPEAK_Q.a2||{};
SPEAK_Q.a2[1]={
 title:"Personality",
 qs:[
  {"q": "How would you describe your personality?", "ar": "توصف شخصيتك إزاي؟", "hint": "I'm quite … and I'm always …", "aim": "personality adjectives + frequency adverb"},
  {"q": "What do you always do in the morning?", "ar": "إيه اللي دايمًا بتعمله الصبح؟", "hint": "I always … before I …", "aim": "\"always\" before the main verb"},
  {"q": "What do you never do? Why?", "ar": "إيه اللي عمرك ما بتعمله؟ ليه؟", "hint": "I never … because …", "aim": "\"never\" in the right place"},
  {"q": "How often do you see your friends?", "ar": "بتشوف صحابك كل قد إيه؟", "hint": "I usually see them … / I sometimes …", "aim": "usually / sometimes / often; how often"},
  {"q": "Are you usually on time? Give an example.", "ar": "انت عادة بتيجي في ميعادك؟ ادي مثال.", "hint": "I'm usually on time. For example …", "aim": "adverb after be: \"I am usually …\""},
  {"q": "Describe someone in your family who is very different from you.", "ar": "اوصف حد في عيلتك مختلف عنك جدًا.", "hint": "My sister is very outgoing, but I am …", "aim": "contrast of two personalities"},
  {"q": "What kind of person do you like to work with?", "ar": "بتحب تشتغل مع نوع إيه من الناس؟", "hint": "I like working with people who are …", "aim": "adjectives: hard-working, reliable, patient, honest"},
  {"q": "What is a bad habit you sometimes have?", "ar": "إيه عادة وحشة عندك أحيانًا؟", "hint": "Sometimes I … , and I want to stop.", "aim": "sometimes + present simple"},
  {"q": "Do you think people can change their personality? Why?", "ar": "تفتكر الناس ممكن تغير شخصيتها؟ ليه؟", "hint": "I think people can … because …", "aim": "opinion + reason"},
  {"q": "Describe yourself and your habits to a new friend.", "ar": "اوصف نفسك وعاداتك لصاحب جديد.", "hint": "I'm a … person. I always … I usually … I hardly ever …", "aim": "5–6 sentences, adjectives and adverbs of frequency in the right position"}
 ]};

SPEAK_Q.a2[2]={
 title:"Describing a City",
 qs:[
  {"q": "Describe your city in three sentences.", "ar": "اوصف مدينتك في ٣ جمل.", "hint": "My city is … It has … The people are …", "aim": "adjectives + it has"},
  {"q": "What is the most beautiful place in your city?", "ar": "إيه أجمل مكان في مدينتك؟", "hint": "The most beautiful place is …", "aim": "superlative \"the most + adjective\""},
  {"q": "What is the biggest city in your country?", "ar": "إيه أكبر مدينة في بلدك؟", "hint": "The biggest city in Egypt is …", "aim": "\"the biggest\" (-est)"},
  {"q": "What is the best restaurant you know? Why?", "ar": "إيه أحسن مطعم تعرفه؟ ليه؟", "hint": "The best restaurant I know is … because …", "aim": "irregular \"the best\""},
  {"q": "Compare your city with another city you know.", "ar": "قارن مدينتك بمدينة تانية تعرفها.", "hint": "Cairo is bigger and noisier than …", "aim": "comparatives -er / more"},
  {"q": "What is the worst thing about living in a big city?", "ar": "إيه أوحش حاجة في العيشة في مدينة كبيرة؟", "hint": "The worst thing is the traffic.", "aim": "\"the worst\""},
  {"q": "Which city in the world would you like to visit? Why?", "ar": "نفسك تزور أنهي مدينة في العالم؟ ليه؟", "hint": "I'd like to visit … because it's one of the most … cities.", "aim": "\"one of the most + adjective + plural\""},
  {"q": "Is it better to live in the city centre or outside? Why?", "ar": "أحسن تعيش في وسط البلد ولا برا؟ ليه؟", "hint": "I think it's better to live … because …", "aim": "comparative + reason"},
  {"q": "What is the oldest building in your city?", "ar": "إيه أقدم مبنى في مدينتك؟", "hint": "The oldest building is …", "aim": "\"the oldest\""},
  {"q": "Describe your city to a tourist: the best places to go and what to try.", "ar": "اوصف مدينتك لسايح: أحسن الأماكن وإيه اللي يجربه.", "hint": "Welcome to … The most famous place is … The best food is …", "aim": "5–6 sentences using several superlatives"}
 ]};

SPEAK_Q.a2[3]={
 title:"Weekends",
 qs:[
  {"q": "What do you usually do at the weekend?", "ar": "بتعمل إيه عادة في الويك إند؟", "hint": "At the weekend I usually …", "aim": "present simple, weekend activities"},
  {"q": "What did you do last weekend?", "ar": "عملت إيه الويك إند اللي فات؟", "hint": "Last weekend I …", "aim": "past simple"},
  {"q": "Does anyone in your family work at the weekend?", "ar": "حد في عيلتك بيشتغل في الويك إند؟", "hint": "Yes, someone does. My … / No, nobody does.", "aim": "someone / nobody / anyone"},
  {"q": "Is there anything you don't like doing at the weekend?", "ar": "فيه حاجة مش بتحب تعملها في الويك إند؟", "hint": "I don't like doing anything …", "aim": "\"anything\" in negatives"},
  {"q": "Do you prefer to do something active or nothing at all?", "ar": "بتفضل تعمل حاجة فيها حركة ولا متعملش حاجة خالص؟", "hint": "I prefer doing something … / I like doing nothing.", "aim": "something / nothing"},
  {"q": "Tell me about a weekend when nothing went right.", "ar": "احكيلي عن ويك إند محصلش فيه حاجة صح.", "hint": "Nothing went right. First, … Then nobody …", "aim": "nothing / nobody in a short story"},
  {"q": "Is there somewhere special you go at the weekend?", "ar": "فيه مكان مميز بتروحه في الويك إند؟", "hint": "Yes, there is somewhere I love: …", "aim": "somewhere / anywhere"},
  {"q": "Does everyone in your family like the same weekend activities?", "ar": "كل اللي في عيلتك بيحبوا نفس أنشطة الويك إند؟", "hint": "Not everyone. My … likes … but I …", "aim": "everyone + singular verb (everyone likes)"},
  {"q": "What are your plans for next weekend?", "ar": "إيه خططك للويك إند الجاي؟", "hint": "Next weekend I want to …", "aim": "future plans (want to / would like to)"},
  {"q": "Describe your perfect weekend.", "ar": "اوصف الويك إند المثالي بالنسبالك.", "hint": "On my perfect weekend, I … Everyone … Nobody …", "aim": "5–6 sentences using at least three indefinite pronouns correctly"}
 ]};

SPEAK_Q.a2[4]={
 title:"Travel",
 qs:[
  {"q": "Where are you going to travel next?", "ar": "هتسافر فين المرة الجاية؟", "hint": "I'm going to travel to …", "aim": "\"be going to\" for plans"},
  {"q": "Who are you going to travel with?", "ar": "هتسافر مع مين؟", "hint": "I'm going to go with …", "aim": "\"going to\""},
  {"q": "How are you going to get there?", "ar": "هتروح إزاي؟", "hint": "We're going to take a … / fly …", "aim": "\"going to + verb\" with transport"},
  {"q": "What are you going to pack?", "ar": "هتاخد إيه معاك في الشنطة؟", "hint": "I'm going to pack …", "aim": "going to + travel items"},
  {"q": "What is the best place you have visited? Why did you like it?", "ar": "إيه أحلى مكان زرته؟ ليه عجبك؟", "hint": "The best place I visited was … because …", "aim": "past simple + reason"},
  {"q": "Do you prefer the beach or the mountains for a holiday? Why?", "ar": "بتفضل البحر ولا الجبل في الإجازة؟ ليه؟", "hint": "I prefer … because …", "aim": "preference + reason"},
  {"q": "What are you not going to do on your next trip?", "ar": "إيه اللي مش هتعمله في رحلتك الجاية؟", "hint": "I'm not going to …", "aim": "negative \"not going to\""},
  {"q": "What is a problem that can happen when you travel?", "ar": "إيه مشكلة ممكن تحصل وانت مسافر؟", "hint": "Sometimes you can lose your … or miss your …", "aim": "travel vocabulary: miss a flight, lose luggage, delay"},
  {"q": "Ask a hotel receptionist two questions.", "ar": "اسأل موظف الاستقبال في الفندق سؤالين.", "hint": "Is breakfast included? What time is check-out?", "aim": "polite travel questions"},
  {"q": "Tell me about your plans for your dream trip.", "ar": "احكيلي عن خططك لرحلة أحلامك.", "hint": "I'm going to visit … First, I'm going to … Then …", "aim": "5–6 sentences with going to and travel words"}
 ]};

SPEAK_Q.a2[5]={
 title:"Sports",
 qs:[
  {"q": "What sport do you like, and why?", "ar": "بتحب أنهي رياضة، وليه؟", "hint": "I like … because …", "aim": "sport + reason"},
  {"q": "Do you play any sport or do any exercise?", "ar": "بتلعب رياضة أو بتعمل تمارين؟", "hint": "I play … / I go … / I do …", "aim": "play / go / do with sports"},
  {"q": "What are you doing right now?", "ar": "بتعمل إيه دلوقتي؟", "hint": "Right now I'm …", "aim": "present continuous: am + verb-ing"},
  {"q": "Imagine you are watching a football match. Describe what is happening.", "ar": "تخيل إنك بتتفرج على ماتش كورة. اوصف اللي بيحصل.", "hint": "The players are running. One player is kicking the ball …", "aim": "present continuous: is/are + -ing, several actions"},
  {"q": "What is your family doing at home now?", "ar": "عيلتك بتعمل إيه في البيت دلوقتي؟", "hint": "My mother is cooking and my brother is …", "aim": "present continuous with he/she/they"},
  {"q": "What are the benefits of doing sport?", "ar": "إيه فوايد الرياضة؟", "hint": "Sport makes you healthy. It helps you …", "aim": "present simple for general facts"},
  {"q": "Who is your favourite player? What do they usually do?", "ar": "مين لاعبك المفضل؟ بيعمل إيه عادة؟", "hint": "My favourite player is … He usually …", "aim": "present simple for habits vs continuous"},
  {"q": "Are you studying or working on anything these days?", "ar": "انت بتذاكر أو شغال على حاجة اليومين دول؟", "hint": "These days I'm learning …", "aim": "present continuous for temporary actions"},
  {"q": "Is sport more important for children or for adults? Why?", "ar": "الرياضة أهم للأطفال ولا للكبار؟ ليه؟", "hint": "I think it's more important for … because …", "aim": "opinion + comparative"},
  {"q": "Talk about your favourite sport: how you play it and describe a game as if you are watching it now.", "ar": "اتكلم عن رياضتك المفضلة وإزاي بتتلعب، واوصف ماتش كأنك بتتفرج عليه دلوقتي.", "hint": "I love … You play it with … Now the team is …", "aim": "5–6 sentences mixing present simple and present continuous correctly"}
 ]};

SPEAK_Q.a2[6]={
 title:"Taking Photos",
 qs:[
  {"q": "Do you like taking photos? What do you take photos of?", "ar": "بتحب تصور؟ بتصور إيه؟", "hint": "Yes, I like taking photos of …", "aim": "\"like + -ing\", photo topics"},
  {"q": "Do you use a phone or a camera?", "ar": "بتصور بالموبايل ولا بكاميرا؟", "hint": "I use my phone because …", "aim": "reason"},
  {"q": "Describe your favourite photo.", "ar": "اوصف صورتك المفضلة.", "hint": "In my favourite photo, I'm … with …", "aim": "describing a picture: in the photo, there is …"},
  {"q": "What were you doing when someone took that photo?", "ar": "كنت بتعمل إيه لما حد صورك الصورة دي؟", "hint": "I was … when my friend took the photo.", "aim": "past continuous + past simple (when)"},
  {"q": "What were you doing at eight o'clock last night?", "ar": "كنت بتعمل إيه الساعة ٨ امبارح بالليل؟", "hint": "At eight o'clock I was …", "aim": "past continuous at a time in the past"},
  {"q": "What was your family doing when you got home yesterday?", "ar": "عيلتك كانت بتعمل إيه لما رجعت البيت امبارح؟", "hint": "When I got home, my mum was … and my dad was …", "aim": "was/were + -ing with several people"},
  {"q": "Tell me about a time something funny happened while you were taking a photo.", "ar": "احكيلي عن موقف مضحك حصل وانت بتصور.", "hint": "While I was taking a photo, a … suddenly …", "aim": "while + past continuous, then past simple"},
  {"q": "Do you share your photos on social media? Why or why not?", "ar": "بتنزل صورك على السوشيال ميديا؟ ليه؟", "hint": "I share … / I don't share … because …", "aim": "opinion + reason"},
  {"q": "What makes a photo good?", "ar": "إيه اللي بيخلي الصورة حلوة؟", "hint": "A good photo has good light and …", "aim": "photo vocabulary: light, background, smile, focus"},
  {"q": "Tell the story behind a special photo of yours.", "ar": "احكي الحكاية اللي ورا صورة مميزة عندك.", "hint": "It was … We were … when … Then …", "aim": "5–6 sentences mixing past continuous and past simple"}
 ]};

SPEAK_Q.a2[7]={
 title:"The Weather",
 qs:[
  {"q": "What's the weather like today?", "ar": "الجو عامل إيه النهارده؟", "hint": "Today it's … and …", "aim": "weather adjectives: sunny, cloudy, windy, hot"},
  {"q": "What's the weather usually like in winter in your city?", "ar": "الجو عادة عامل إزاي في الشتا في مدينتك؟", "hint": "In winter it's usually … , but sometimes …", "aim": "usually + but"},
  {"q": "What is your favourite kind of weather? Why?", "ar": "بتحب أنهي نوع من الجو؟ ليه؟", "hint": "I love … weather because …", "aim": "reason"},
  {"q": "What do you do on a very hot day?", "ar": "بتعمل إيه في يوم حر جدًا؟", "hint": "When it's very hot, I …", "aim": "when + present"},
  {"q": "Summer is fun, but it has problems. Talk about both.", "ar": "الصيف حلو بس ليه مشاكل. اتكلم عن الاتنين.", "hint": "Summer is fun. However, it is very …", "aim": "\"however\" to show contrast"},
  {"q": "Although you don't like rain, what is good about it?", "ar": "مع إنك مش بتحب المطر، إيه الحلو فيه؟", "hint": "Although I don't like rain, it …", "aim": "\"although + clause\""},
  {"q": "What will the weather be like tomorrow, do you think?", "ar": "تفتكر الجو هيبقى عامل إزاي بكرة؟", "hint": "I think it will be …", "aim": "\"will be\" for a forecast"},
  {"q": "Compare the weather in Egypt and in a cold country.", "ar": "قارن الجو في مصر وفي بلد بارد.", "hint": "Egypt is hot, but … is cold and …", "aim": "contrast with but / whereas"},
  {"q": "What clothes do you wear in different weather?", "ar": "بتلبس إيه في الجو المختلف؟", "hint": "When it's cold, I wear … , but when it's hot …", "aim": "two clauses joined by but"},
  {"q": "Talk about the seasons in your country: the good and bad things about each.", "ar": "اتكلم عن الفصول في بلدك: الحلو والوحش في كل فصل.", "hint": "In summer it's … but … Winter is … ; however … Although …", "aim": "5–6 sentences using but, however and although correctly"}
 ]};
