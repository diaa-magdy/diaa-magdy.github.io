/* ===== Lingo Planet · Learn English through Movies (Movie Nights) — route: #movies ===== */
(function(){
const SC=[
{t:"Leaving home",yt:"Vsjghjdt7GY",c:"#6b4bd8",g:"Family · advice with should",
 sum:"Judy leaves the family carrot farm to start her new job in the big city. Her parents are proud, but very worried, and they give her lots of advice at the train station.",
 ar:"جودي بتسيب مزرعة العيلة ورايحة المدينة الكبيرة تشتغل. أهلها فخورين بيها بس قلقانين جدًا وبيدّوها نصايح كتير في محطة القطر.",
 words:[["farm","/fɑːrm/","easy","مزرعة","My grandfather lives on a farm."],["train","/treɪn/","easy","قطر","The train leaves at nine."],["goodbye","/ɡʊdˈbaɪ/","easy","مع السلامة","Saying goodbye is hard."],["parents","/ˈperənts/","easy","الأهل (الأب والأم)","Her parents love her very much."],
  ["worried","/ˈwɜːrid/","med","قلقان","Her mom is worried about the big city."],["proud","/praʊd/","med","فخور","I'm proud of my son."],["advice","/ədˈvaɪs/","med","نصيحة","Can you give me some advice?"],["dangerous","/ˈdeɪndʒərəs/","med","خطير","Big cities can be dangerous."],
  ["overprotective","/ˌoʊvərprəˈtektɪv/","adv","بيخاف عليه زيادة عن اللزوم","Some parents are overprotective."],["homesick","/ˈhoʊmsɪk/","adv","حاسس بالحنين للبيت","In her first week, she felt homesick."],["repellent","/rɪˈpelənt/","adv","طارد (رذاذ يبعد حيوان أو حشرة)","Her dad gives her a fox repellent spray."]],
 expr:[["I'm proud of you.","easy","أنا فخور بيك","Say it when someone does something great.",""],["Take care!","easy","خلي بالك من نفسك","A warm way to say goodbye.",""],["Just in case","med","احتياطي / للاحتياط","\"Take an umbrella, just in case.\"",""],["Follow your dream","med","حقق حلمك","\"Don't give up. Follow your dream!\"",""],["Leave the nest","adv","يسيب بيت أهله ويستقل","When young people leave home for the first time.",""]],
 gram:[{t:"should / shouldn't (advice)",lv:"Easy",d:"Her parents give advice before she leaves.",rows:[["You should…","You should call us every day."],["You shouldn't…","You shouldn't talk to strangers."],["Should I…?","Should I take the spray?"]],tip:"should + verb (no to): You should go. Not: You should to go."},
  {t:"be + going to (plans)",lv:"Medium",d:"Talk about Judy's plans in the city.",rows:[["I'm going to…","I'm going to be a police officer."],["She's going to…","She's going to live in Zootopia."],["Are you going to…?","Are you going to miss your family?"]],tip:"Use going to for plans you already decided."}],
 speak:{easy:["Who is in Judy's family?","How do her parents feel?"],med:["What advice did your parents give you before something big?","Would you like to live in a big city? Why?"],adv:["Why do parents worry when children chase big dreams?","Is it better to stay safe or to take risks?"],
  role:["Saying goodbye","A is a parent, B leaves home for a new job.","A gives 3 pieces of advice with should / shouldn't.","B answers and promises something with going to."]},
 quiz:[["Where is Judy going?",["To the big city","To school","To the farm"],0],["\"I'm proud of you\" means…",["I'm angry with you","I'm happy about what you did","I'm tired of you"],1],["You ___ call your mom every day.",["should","should to","shoulding"],0],["\"Take this, just in case\" means…",["for fun","maybe you will need it","it's a gift"],1],["She ___ be a police officer.",["going to","is going to","is go to"],1]]},

{t:"Meeting Clawhauser",yt:"JSVhHDeETiM",c:"#2f7d6d",g:"Introductions · polite words",
 sum:"Judy's first day at the police station. The friendly cheetah at the front desk is very excited to meet the first bunny officer, and he calls her \"cute\". Judy politely explains why that word is a problem.",
 ar:"أول يوم لجودي في قسم الشرطة. الفهد اللي في الاستقبال فرحان جدًا إنه شاف أول أرنبة ظابطة، وبيقولها \"cute\"، وهي بتشرحله بأدب ليه الكلمة دي مش لطيفة.",
 words:[["first day","/fɜːrst deɪ/","easy","أول يوم","It's my first day at work."],["cute","/kjuːt/","easy","كيوت / لطيف","The baby is so cute!"],["desk","/desk/","easy","مكتب","He works at the front desk."],["donut","/ˈdoʊnʌt/","easy","دونات","He loves donuts."],
  ["receptionist","/rɪˈsepʃənɪst/","med","موظف الاستقبال","The receptionist said hello."],["excited","/ɪkˈsaɪtɪd/","med","متحمس","He is so excited to meet her."],["polite","/pəˈlaɪt/","med","مؤدب","Always be polite with new people."],["hire","/haɪər/","med","يعيّن في شغل","They hired a new teacher."],
  ["awkward","/ˈɔːkwərd/","adv","موقف محرج","That was an awkward moment."],["offensive","/əˈfensɪv/","adv","مسيء","Some words can be offensive."],["stereotype","/ˈsteriətaɪp/","adv","صورة نمطية","\"All bunnies are cute\" is a stereotype."]],
 expr:[["O.M. goodness!","easy","يا نهار أبيض! (مفاجأة)","A funny, polite way to say \"Oh my God!\"","O.M. goodness! They really did hire a bunny!"],["Nice to meet you.","easy","اتشرفت بمعرفتك","Say it the first time you meet someone.",""],["Even cuter than I thought","med","أحلى مما كنت متخيل","even + comparative = more than expected.","You are even cuter than I thought you'd be."],["No offense","adv","من غير زعل","Say it before something that may sound rude.",""],["That's a little…","adv","ده شوية… (بنقول مش لطيف بأدب)","A soft way to say something is not OK.","…when other animals do it, that's a little…"]],
 gram:[{t:"Introducing yourself",lv:"Easy",d:"First-day English: name, job, first time.",rows:[["I'm…","I'm Judy Hopps."],["I'm a / an…","I'm a police officer."],["This is my first…","This is my first day."]],tip:"a + consonant sound (a police officer), an + vowel sound (an officer)."},
  {t:"even + comparative",lv:"Medium",d:"Use even to make a comparison stronger.",rows:[["even bigger","The city is even bigger than I thought."],["even cuter","She's even cuter in real life."],["even more","It's even more exciting!"]],tip:"even goes before the comparative: even better, even more beautiful."}],
 speak:{easy:["How does Clawhauser feel?","What does he love to eat?"],med:["Describe your first day at school or work.","What do you say when you meet someone new?"],adv:["Why can a nice word like cute sound rude?","Which words should we avoid when we talk about people?"],
  role:["First day at work","A is a new employee, B is the friendly receptionist.","B is very excited and asks many questions.","A introduces herself and politely corrects one thing B says."]},
 quiz:[["Clawhauser works at the…",["front desk","farm","shop"],0],["\"O.M. goodness!\" shows…",["surprise","anger","sadness"],0],["I'm ___ police officer.",["an","a","the"],1],["The city is ___ bigger than I thought.",["even","very","so much"],0],["\"Offensive\" words are…",["kind","rude","short"],1]]},

{t:"Nick's trick",yt:"7IQ2dCkpMJE",c:"#c2562d",g:"Shopping · can / can't",
 sum:"Judy follows a fox into an elephant ice-cream shop. The owner refuses to sell him a giant ice pop. Judy uses the rules to make the owner serve him, and even pays for it. But is the fox really what he seems?",
 ar:"جودي بتمشي ورا ثعلب لحد محل آيس كريم أفيال. صاحب المحل رافض يبيعله. جودي بتستخدم القوانين وتخليه يبيعله، وتدفع هي كمان. بس هل الثعلب فعلًا زي ما هو باين؟",
 words:[["shop","/ʃɑːp/","easy","محل","The ice-cream shop is busy."],["sell","/sel/","easy","يبيع","He doesn't want to sell it."],["pay","/peɪ/","easy","يدفع","Judy pays for the ice cream."],["customer","/ˈkʌstəmər/","easy","زبون","The customer is always right."],
  ["refuse","/rɪˈfjuːz/","med","يرفض","The owner refuses to serve him."],["fair / unfair","/fer/","med","عادل / ظالم","That's not fair!"],["owner","/ˈoʊnər/","med","صاحب المحل","The owner is an elephant."],["serve","/sɜːrv/","med","يخدم الزبون","They didn't serve him."],
  ["health code","/helθ koʊd/","adv","قواعد الصحة والنظافة","Restaurants must follow the health code."],["violation","/ˌvaɪəˈleɪʃən/","adv","مخالفة","That's a violation of the rules."],["discrimination","/dɪˌskrɪmɪˈneɪʃən/","adv","تمييز","Refusing a customer because of who he is is discrimination."]],
 expr:[["Beat it!","med","امشي من هنا! (سلانج)","Rude slang for \"Go away!\" Don't use it with your teacher.","So beat it."],["Can I help you?","easy","أقدر أساعدك؟","What shop workers say to customers.",""],["Keep the change.","easy","خلي الباقي","Say it when you don't want the change back.",""],["We have the right to refuse service.","adv","من حقنا نرفض نخدم أي حد","A sign in some shops. Discuss: is it fair?",""],["A health code violation","adv","مخالفة صحية","Judy uses the rules as a weapon.","a health code violation"]],
 gram:[{t:"can / can't",lv:"Easy",d:"Ability and permission in the shop.",rows:[["Can I have…?","Can I have a big ice pop?"],["You can't…","You can't come in here."],["Can you…?","Can you help me, please?"]],tip:"can + verb, the same with all people: I can, he can, they can."},
  {t:"have to / don't have to",lv:"Medium",d:"Rules: what is necessary and what is not.",rows:[["have to","Workers have to wear gloves."],["has to","He has to sell it to him."],["don't have to","You don't have to pay, I'll pay."]],tip:"don't have to = not necessary. It doesn't mean \"not allowed\"."}],
 speak:{easy:["What does the fox want to buy?","Who pays for it?"],med:["Have you ever seen someone treated unfairly in a shop?","What do you say when you order food?"],adv:["Was the owner wrong, even if the fox is a trickster?","Should shops have the right to refuse customers?"],
  role:["At the ice-cream shop","A is a customer, B is a shop worker who doesn't want to help.","A asks politely with Can I…?","B refuses, then A explains a rule with have to."]},
 quiz:[["\"Beat it!\" means…",["Go away!","Hit it!","Eat it!"],0],["Who pays for the ice pop?",["The fox","Judy","The elephant"],1],["Workers ___ wear gloves.",["have to","has to","having to"],0],["\"Keep the change\" means…",["give me my money","you can keep the extra money","change your clothes"],1],["Refusing someone because of who they are is…",["discrimination","a donut","a customer"],0]]},

{t:"The sloths at the DMV",yt:"bY73vFGhSVk",c:"#e23b4e",g:"Polite requests · comparatives",
 sum:"Judy is in a hurry. She needs to check a car's license plate for her case. Nick takes her to the DMV, where every worker is a very, very slow sloth.",
 ar:"جودي مستعجلة جدًا وعايزة تكشف على نمرة عربية عشان القضية. نيك بياخدها لمكتب مرور كل موظفينه حيوانات كسلان بطيئة جدًا.",
 words:[["slow","/sloʊ/","easy","بطيء","The sloth is very slow. He needs ten seconds to smile."],["fast","/fæst/","easy","سريع","Judy wants a fast answer."],["hurry","/ˈhʌri/","easy","استعجال","Hurry up! The movie is starting."],["joke","/dʒoʊk/","easy","نكتة","Nick tells a joke, and Flash laughs… slowly."],["officer","/ˈɔːfɪsər/","easy","ضابط شرطة","Judy is a police officer."],["wait","/weɪt/","easy","ينتظر","We waited for one hour."],
  ["sloth","/slɔːθ/","med","حيوان الكسلان","A sloth sleeps most of the day."],["license plate","/ˈlaɪsəns pleɪt/","med","نمرة العربية","She wrote down the car's license plate."],["case","/keɪs/","med","قضية","The officer is working on a new case."],["impatient","/ɪmˈpeɪʃənt/","med","مش صبور","Judy is impatient. She can't wait."],["employee","/ɪmˈplɔɪiː/","med","موظف","Every employee here is a sloth!"],
  ["frustrated","/ˈfrʌstreɪtɪd/","adv","متضايق ومحبط","She was frustrated because nothing was moving."],["deadpan","/ˈdedpæn/","adv","بيهزر بوش جامد","Nick keeps a deadpan face when he tells the joke."],["pun","/pʌn/","adv","تلاعب بالألفاظ","DMV here means Department of Mammal Vehicles. It's a pun."],["sarcastic","/sɑːrˈkæstɪk/","adv","بيتريق","\"Oh great, the fastest guy here,\" she said, being sarcastic."],["irony","/ˈaɪrəni/","adv","مفارقة","The irony: the slowest worker is called Flash."]],
 expr:[["What can I do for you today?","easy","أقدر أخدمك بإيه النهارده؟","What employees say to customers. Flash says it… very… slowly.","What… can I… do… for you… today?"],["I'm in a hurry.","easy","أنا مستعجل","Use it when you have no time.",""],["Run a plate","med","يكشف على نمرة عربية","Police English: check who owns a car.",""],["What do you call a…?","med","بداية نكتة","The classic way to start a joke in English.","What do you call a three-humped camel?"],["Take forever","med","ياخد وقت طويل جدًا","\"This line is taking forever!\"",""],["Hundred-yard dash","adv","سباق جري قصير (100 ياردة)","A short running race. Nick uses it to tease the slow sloth.","Flash, Flash, hundred-yard dash!"],["Anyone can be anything","adv","أي حد يقدر يبقى أي حاجة","The big message of the film. Nick uses it against Judy.","…he can't be fast?"]],
 gram:[{t:"Polite requests",lv:"Easy",d:"Judy needs help, so she asks politely. Teach the ladder from direct to very polite.",rows:[["Can you…?","Can you check this plate?"],["Could you…?","Could you check it, please?"],["I would like…","I would like to check a plate."],["Would you mind…?","Would you mind checking it?"]],tip:"Would you mind + verb-ing, not to + verb."},
  {t:"Comparatives & superlatives",lv:"Medium",d:"Fast, faster, the fastest. Funny with a sloth called Flash!",rows:[["fast","faster → the fastest"],["slow","slower → the slowest"],["funny","funnier → the funniest"],["patient","more patient → the most patient"]],tip:"Short words take -er/-est. Long words take more/most."},
  {t:"too + adjective",lv:"Medium",d:"Too means more than we want: it is a problem.",rows:[["too slow","He is too slow for Judy."],["too long","The line is too long."],["not … enough","He isn't fast enough."]],tip:"\"Very slow\" is a fact. \"Too slow\" is a problem."}],
 speak:{easy:["Is Flash fast or slow? How do you know?","Who is funny in the scene? Why?"],med:["Have you ever waited a long time in a government office?","Why does Nick take Judy to the sloths when she is in a hurry?"],adv:["Is \"sloths are slow\" a stereotype here, or the truth?","Why is slow comedy sometimes funnier than fast comedy?"],
  role:["The slowest office","A is a customer in a big hurry, B is a very slow employee.","A uses: I'm in a hurry · Could you…? · Seriously?","B speaks… very… slowly. The class votes for the funniest pair."]},
 quiz:[["Where does the scene happen?",["At the DMV","At a school","At a hospital"],0],["Flash is a…",["fox","sloth","rabbit"],1],["\"I'm in a hurry\" means…",["I'm hungry","I have no time","I'm tired"],1],["Flash is ___ worker in the office.",["the slowest","the slower","slowest"],0],["Which one is the most polite?",["Check this plate.","Can you check this plate?","Would you mind checking this plate?"],2],["\"He is ___ slow for Judy.\" It's a problem.",["very","too","enough"],1]]},

{t:"Mr. Big",yt:"eVBhTH-VcjM",c:"#3b5bb8",g:"Formal vs informal · owe / favor",
 sum:"Judy and Nick are taken by huge polar bears to meet Mr. Big, the most powerful boss in Tundratown. Everyone is scared of him, but he is a tiny shrew. Today is his daughter's wedding, and Nick once tricked him.",
 ar:"دببة قطبية ضخمة بتاخد جودي ونيك لمستر بيج، أخطر زعيم في المدينة الباردة. الكل خايف منه مع إنه فأر صغير جدًا. النهارده فرح بنته، ونيك كان نصب عليه قبل كده.",
 words:[["boss","/bɔːs/","easy","زعيم / مدير","Mr. Big is the boss."],["wedding","/ˈwedɪŋ/","easy","فرح","Today is his daughter's wedding."],["tiny","/ˈtaɪni/","easy","صغير جدًا","He is tiny, but everyone is scared."],["daughter","/ˈdɔːtər/","easy","بنت","His daughter is the bride."],
  ["bride","/braɪd/","med","العروسة","The bride looks beautiful."],["respect","/rɪˈspekt/","med","احترام","Show respect to older people."],["scared","/skerd/","med","خايف","Nick is scared of Mr. Big."],["rug","/rʌɡ/","med","سجادة","Nick sold him a bad rug."],
  ["owe","/oʊ/","adv","مدين لـ","I owe you one."],["favor","/ˈfeɪvər/","adv","خدمة / جميل","Can you do me a favor?"],["unannounced","/ˌʌnəˈnaʊnst/","adv","من غير ميعاد","Never visit a boss unannounced."]],
 expr:[["Ice 'em!","adv","اتخلص منهم! (سلانج عصابات)","Gangster slang from the film: throw them into icy water. Funny, not for real life!","Ice 'em!"],["Do me a favor","med","اعملي خدمة","\"Do me a favor and close the door.\"",""],["I owe you one.","med","ليك عندي جميل","Say it when someone helps you.",""],["You're in big trouble.","easy","انت في مشكلة كبيرة","When someone did something very wrong.",""],["On the day my daughter is getting married","adv","في يوم فرح بنتي (بغضب)","Mr. Big is angry about the bad timing.","…on the day my daughter is getting married."]],
 gram:[{t:"Formal vs informal",lv:"Medium",d:"Nick is too relaxed with a powerful boss. Compare the two styles.",rows:[["Hi!","Good evening, sir."],["What's up?","How may I help you?"],["Sorry.","I sincerely apologize."],["Wanna…?","Would you like to…?"]],tip:"Formal English for bosses, interviews and older people. Informal for friends."},
  {t:"Present continuous for future plans",lv:"Advanced",d:"The wedding is planned, so we use the present continuous.",rows:[["is getting married","My daughter is getting married today."],["are having","We're having a party tonight."],["am meeting","I'm meeting the boss at six."]],tip:"Fixed plans with a time: present continuous. Decisions now: will."}],
 speak:{easy:["Who is Mr. Big?","Why is everyone scared of him?"],med:["How do you speak to an important person?","Describe a wedding in your country."],adv:["Why is it funny that the scariest boss is tiny?","Can a small person be powerful? Give examples."]
  ,role:["Meeting the boss","A is a very important boss, B made a mistake.","B must apologize in formal English.","A asks B to do a favor to fix it."]},
 quiz:[["Mr. Big is a…",["tiny shrew","big bear","fox"],0],["\"I owe you one\" means…",["you helped me, I'll help you later","I have one dollar","I'm angry"],0],["Which one is formal?",["What's up?","How may I help you?","Wanna eat?"],1],["My daughter ___ married today.",["is getting","gets","get"],0],["\"Do me a favor\" means…",["help me","be quiet","go home"],0]]},

{t:"Nick's story",yt:"zsfqPG5La6s",c:"#8a3e7a",g:"Past simple & continuous · feelings",
 sum:"On a gondola high above the city, Nick finally tells Judy his story. When he was a young fox, he tried to join a scout group. What happened that day changed how he sees the world.",
 ar:"في التليفريك فوق المدينة، نيك بيحكي لجودي حكايته. وهو ثعلب صغير حاول يدخل فرقة كشافة، واللي حصل يومها غيّر نظرته للدنيا.",
 words:[["young","/jʌŋ/","easy","صغير في السن","When he was young, he had a dream."],["sad","/sæd/","easy","حزين","It's a sad story."],["uniform","/ˈjuːnɪfɔːrm/","easy","زي موحد","His mom bought him a new uniform."],["dream","/driːm/","easy","حلم","He had a dream."],
  ["scout","/skaʊt/","med","كشافة","He wanted to be a scout."],["trust","/trʌst/","med","ثقة / يثق","People didn't trust him."],["fit in","/fɪt ɪn/","med","يندمج مع الناس","He wanted to fit in."],["hurt","/hɜːrt/","med","مجروح / يجرح","He felt very hurt."],
  ["sly","/slaɪ/","adv","مكار","People think foxes are sly."],["untrustworthy","/ʌnˈtrʌstwɜːrði/","adv","مش أهل للثقة","They called him untrustworthy."],["judge","/dʒʌdʒ/","adv","يحكم على حد","Don't judge people by how they look."]],
 expr:[["fit in","med","يندمج / يبقى زيهم","Feel part of a group.","…I was gonna fit in."],["gonna","easy","= going to (كلام عامي)","Spoken American English. Write going to in exams!","I was gonna fit in."],["get to someone","adv","يأثر فيه ويضايقه","\"Don't let them see they get to you.\"","Never let them see that they get to you."],["no point in…","adv","مفيش فايدة من","\"There's no point in crying.\"","…there's no point in trying to be anything else."]],
 gram:[{t:"Past simple vs past continuous",lv:"Medium",d:"Nick tells a story: background (was …ing) + action (past simple).",rows:[["was standing","I was standing with the scouts…"],["came","…when they came closer."],["was wearing","He was wearing a new uniform."],["felt","He felt hurt."]],tip:"Long background action: was/were + ing. Short action that interrupts: past simple."},
  {t:"used to",lv:"Advanced",d:"Habits or states in the past that are not true now.",rows:[["used to","He used to trust everyone."],["didn't use to","He didn't use to be a trickster."],["Did you use to…?","Did you use to have a dream?"]],tip:"used to + verb: for the past only. Not for now."}],
 speak:{easy:["What did Nick want to be?","How did he feel?"],med:["Tell a story from when you were young. Use was …ing and the past simple.","Did you ever want to fit in with a group?"],adv:["Do people become what others think they are?","What can we do when people judge us?"],
  role:["Tell your story","A tells a true or invented childhood story.","Use: When I was young… / I was …ing when…","B asks 3 questions and says how A must have felt."]},
 quiz:[["Nick wanted to join the…",["scouts","police","shop"],0],["\"gonna\" means…",["going to","want to","got to"],0],["He ___ his uniform when they came.",["was wearing","wore","wears"],0],["\"fit in\" means…",["feel part of a group","buy clothes","be angry"],0],["He ___ trust everyone, but not now.",["used to","use to","is used"],0]]},

{t:"Saying sorry",yt:"40jxrlhpSa4",c:"#b8862f",g:"Apologies · should have",
 sum:"After Judy says something hurtful on TV, her friendship with Nick breaks. She finds him under a bridge and gives a real apology. Nick has a surprise for her.",
 ar:"بعد ما جودي قالت كلام جارح في التلفزيون، صداقتها مع نيك اتكسرت. بتلاقيه تحت كوبري وبتعتذر له اعتذار حقيقي، ونيك عنده لها مفاجأة.",
 words:[["sorry","/ˈsɑːri/","easy","آسف","I'm so sorry."],["friend","/frend/","easy","صاحب","He is my best friend."],["bridge","/brɪdʒ/","easy","كوبري","He sits under the bridge."],["cry","/kraɪ/","easy","يعيط","She starts to cry."],
  ["apologize","/əˈpɑːlədʒaɪz/","med","يعتذر","She wants to apologize."],["forgive","/fərˈɡɪv/","med","يسامح","Can you forgive me?"],["mistake","/mɪˈsteɪk/","med","غلطة","I made a big mistake."],["hurtful","/ˈhɜːrtfəl/","med","جارح","Her words were hurtful."],
  ["ignorant","/ˈɪɡnərənt/","adv","جاهل / مش فاهم","I was ignorant."],["irresponsible","/ˌɪrɪˈspɑːnsəbl/","adv","مش مسؤول","It was irresponsible."],["small-minded","/ˌsmɔːl ˈmaɪndɪd/","adv","تفكيره ضيق","She felt small-minded."]],
 expr:[["I was wrong.","easy","أنا كنت غلطان","The strongest words in an apology.",""],["I didn't mean it.","easy","مكنتش أقصد","When your words hurt someone by mistake.",""],["Make it up to you","med","أعوضك","\"Let me make it up to you.\"",""],["A three-word apology","adv","الاعتذار في 3 كلمات","Judy describes herself with three strong adjectives.","I was ignorant and irresponsible and small-minded."],["Let you erase it","adv","هخليك تمسحه","Nick plays a joke with the recording pen.","I'll let you erase it in 48 hours."]],
 gram:[{t:"should have + past participle",lv:"Advanced",d:"Regret: something was better to do in the past, but you didn't.",rows:[["should have listened","I should have listened to you."],["shouldn't have said","I shouldn't have said that."],["should have thought","I should have thought first."]],tip:"should have + V3. In speech: should've."},
  {t:"Saying sorry well",lv:"Easy",d:"A good apology has three parts.",rows:[["Say it","I'm really sorry."],["Explain","I was wrong. I didn't think."],["Fix it","Let me make it up to you."]],tip:"Don't say \"Sorry, but…\". The but cancels the apology."}],
 speak:{easy:["Why is Nick sad?","What does Judy say?"],med:["When was the last time you said sorry? What happened?","Is it hard for you to say \"I was wrong\"?"],adv:["What makes an apology real?","Should we always forgive a friend? Why or why not?"],
  role:["Make it right","A hurt B's feelings by mistake.","A apologizes with the 3 parts and one should have.","B decides: forgive now, or ask for something first?"]},
 quiz:[["Where does Judy find Nick?",["Under a bridge","At the DMV","At school"],0],["\"I didn't mean it\" means…",["I didn't want to hurt you","I didn't say it","I'm hungry"],0],["I ___ listened to you.",["should have","should","should had"],0],["To \"forgive\" someone means…",["stop being angry with them","hurt them","call them"],0],["Which one cancels an apology?",["I'm sorry, but…","I was wrong.","Let me make it up to you."],0]]}
];
const DEF={
"farm":"land where people grow food and keep animals","train":"a long vehicle that runs on tracks and carries people","goodbye":"what you say when you leave someone","parents":"your mother and father",
"worried":"thinking that something bad may happen","proud":"happy because someone did something good","advice":"an idea that helps someone decide what to do","dangerous":"can hurt you; not safe",
"overprotective":"trying too hard to keep someone safe","homesick":"sad because you are far from home","repellent":"a spray that keeps an animal or insect away",
"first day":"the day you start something new","cute":"small and nice to look at","desk":"a table where you work","donut":"a sweet round cake with a hole in the middle",
"receptionist":"the person who welcomes visitors at the front desk","excited":"very happy and full of energy about something","polite":"speaking and acting nicely to others","hire":"give someone a job",
"awkward":"uncomfortable and embarrassing","offensive":"rude; it makes people feel bad","stereotype":"a fixed, simple idea about a group of people that is often wrong",
"shop":"a place where you buy things","sell":"give something for money","pay":"give money for something","customer":"a person who buys something",
"refuse":"say no to doing something","fair / unfair":"right and equal for everyone / not right or equal","owner":"the person who has something, like a shop","serve":"give food or help to a customer",
"health code":"rules that keep food places clean and safe","violation":"breaking a rule or a law","discrimination":"treating someone badly because of who they are",
"slow":"not quick; takes a long time","fast":"quick; moves at high speed","hurry":"the need to do something quickly","joke":"a short funny story that makes people laugh","officer":"a member of the police","wait":"stay until something happens",
"sloth":"a very slow animal that lives in trees","license plate":"the sign with numbers and letters on a car","case":"a crime the police are working on","impatient":"not able to wait calmly","employee":"a person who works for a company",
"frustrated":"annoyed because you can't do what you want","deadpan":"funny with a serious face","pun":"a joke with a word that has two meanings","sarcastic":"saying the opposite of what you mean, to make fun","irony":"when the result is the opposite of what you expect",
"boss":"the person in charge","wedding":"the party when two people get married","tiny":"very, very small","daughter":"a person's female child",
"bride":"a woman on her wedding day","respect":"a feeling that someone is important","scared":"afraid","rug":"a small carpet on the floor",
"owe":"need to give back money or help to someone","favor":"something kind you do to help someone","unannounced":"without telling anyone before",
"young":"not old; in the early part of life","sad":"unhappy","uniform":"special clothes that a group wears","dream":"something you really want in the future",
"scout":"a member of a club for kids that learns outdoor skills","trust":"believe that someone is honest and good","fit in":"feel part of a group","hurt":"feeling pain inside because of what someone did",
"sly":"clever in a tricky way","untrustworthy":"you can't believe or depend on them","judge":"decide what someone is like, often too fast",
"sorry":"what you say when you feel bad about a mistake","friend":"a person you like and trust","bridge":"a road over a river or a street","cry":"have tears because you're sad",
"apologize":"say you are sorry","forgive":"stop being angry with someone","mistake":"something wrong that you did","hurtful":"makes someone feel sad or upset",
"ignorant":"not knowing or understanding something","irresponsible":"not thinking about what can go wrong","small-minded":"thinking in a narrow, unfair way"};
const EXD={
"I'm proud of you.":"I'm happy about what you did.","Take care!":"Be safe. A warm goodbye.","Just in case":"because maybe it will be needed","Follow your dream":"try hard to get what you really want","Leave the nest":"leave your parents' home to live alone",
"O.M. goodness!":"a cute, polite way to show big surprise","Nice to meet you.":"what you say when you meet someone for the first time","Even cuter than I thought":"cuter than I expected","No offense":"I don't want to make you upset, but…","That's a little…":"a soft way to say \"that's not OK\"",
"Beat it!":"Go away! (rude)","Can I help you?":"a shop worker's question to a customer","Keep the change.":"you can keep the extra money","We have the right to refuse service.":"we can choose not to serve anyone","A health code violation":"breaking the rules of cleanliness for food",
"What can I do for you today?":"How can I help you?","I'm in a hurry.":"I have no time; I need to be quick.","Run a plate":"check a car's number to find the owner","What do you call a…?":"a common way to start a joke","Take forever":"take a very long time","Hundred-yard dash":"a short, fast running race","Anyone can be anything":"everyone can become what they want",
"Ice 'em!":"get rid of them (gangster slang)","Do me a favor":"please help me with something","I owe you one.":"you helped me, so I'll help you later","You're in big trouble.":"you did something wrong and there will be a problem","On the day my daughter is getting married":"at the worst possible time",
"fit in":"be accepted as part of a group","gonna":"going to (spoken)","get to someone":"make someone upset or angry","no point in…":"no reason to do it, it won't help",
"I was wrong.":"I made a mistake.","I didn't mean it.":"I didn't want to hurt you.","Make it up to you":"do something good because I hurt you","A three-word apology":"three strong words to say what you did wrong","Let you erase it":"allow you to delete it"};

/* ---------- films library ---------- */
const FILMS=[
 {id:'zootopia',t:'Zootopia',y:2016,st:'Disney',lv:'All levels',art:'city',c:['#1b1446','#7a2a4e'],ready:true,scenes:SC,
  blurb:'A small bunny becomes a big-city police officer and teams up with a clever fox. Funny, fast and full of everyday English.',
  ar:'أرنبة صغيرة بتبقى ظابطة في مدينة كبيرة وبتشتغل مع ثعلب ذكي. فيلم مضحك ومليان إنجليزي بنستخدمه كل يوم.'},
 {id:'paddington-2',t:'Paddington 2',y:2017,st:'StudioCanal',lv:'Easy to medium',art:'london',c:['#123a6b','#3d7cc9'],blurb:'Very polite British English, kind jokes and lots of requests and thank-yous.',ar:'إنجليزي بريطاني مؤدب جدًا ونكت لطيفة.'},
 {id:'inside-out',t:'Inside Out',y:2015,st:'Pixar',lv:'Medium',art:'feelings',c:['#2a1950','#6b3fc4'],blurb:'The best film for feelings: joy, sadness, anger, fear and disgust.',ar:'أحسن فيلم لكلمات المشاعر.'},
 {id:'kung-fu-panda',t:'Kung Fu Panda',y:2008,st:'DreamWorks',lv:'Easy to medium',art:'mountains',c:['#0f3a2a','#c48a1f'],blurb:'Simple, funny lines about believing in yourself.',ar:'جمل بسيطة ومضحكة عن الثقة في النفس.'},
 {id:'up',t:'Up',y:2009,st:'Pixar',lv:'Medium',art:'balloons',c:['#1d6fb8','#8fd0ff'],blurb:'Adventure words and short, emotional scenes.',ar:'كلمات مغامرة ومشاهد قصيرة مؤثرة.'},
 {id:'home-alone',t:'Home Alone',y:1990,st:'20th Century',lv:'Medium to advanced',art:'snow',c:['#0d1b3a','#9b1c2c'],blurb:'American family English, slang and big comedy.',ar:'إنجليزي العيلة الأمريكية وسلانج وكوميديا.'},
 {id:'ratatouille',t:'Ratatouille',y:2007,st:'Pixar',lv:'Medium',art:'paris',c:['#2b1640','#d0713a'],blurb:'Kitchen and food English in the city of Paris.',ar:'إنجليزي المطبخ والأكل في باريس.'},
 {id:'finding-nemo',t:'Finding Nemo',y:2003,st:'Pixar',lv:'Easy',art:'ocean',c:['#053a5c','#1aa0b8'],blurb:'Clear voices, family words and the sea.',ar:'أصوات واضحة وكلمات العيلة والبحر.'},
 {id:'coco',t:'Coco',y:2017,st:'Pixar',lv:'Medium',art:'marigold',c:['#3b0f3f','#f08a24'],blurb:'Family, music and dreams. Great for past tenses.',ar:'العيلة والمزيكا والأحلام، ممتاز للأزمنة الماضية.'}
];
const FD=id=>FILMS.find(f=>f.id===id);

/* ---------- engine ---------- */
const H=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const LVC={easy:["Easy","#3ecf8e"],med:["Medium","#ffc85c"],adv:["Advanced","#ff6b81"]};
const EXT=/claude\.ai|claudeusercontent/.test(location.hostname); /* preview inside Claude: videos open on YouTube */
let film=FILMS[0],cur=0,tab='words',score=0;
const AR_KEY='mv-ar',LAST='mv-last';
const arOn=()=>{try{return localStorage.getItem(AR_KEY)==='1'}catch(e){return false}};
const q=s=>document.querySelector(s);
const ytUrl=id=>`https://www.youtube.com/watch?v=${id}&cc_load_policy=1&cc_lang_pref=en`;

/* original poster art, no film characters or logos */
function art(kind,c,id){const g=`mvg-${id}`;const bg=`<defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c[0]}"/><stop offset="1" stop-color="${c[1]}"/></linearGradient></defs><rect width="400" height="600" fill="url(#${g})"/>`;
 const A={
 city:`<circle cx="300" cy="120" r="48" fill="#ffe7a8"/><circle cx="300" cy="120" r="90" fill="#ffd98a" opacity=".1"/><g fill="#241a45"><rect x="20" y="300" width="70" height="300"/><rect x="250" y="260" width="60" height="340"/><rect x="320" y="320" width="80" height="280"/></g><g fill="#130f2a"><rect x="80" y="360" width="90" height="240"/><path d="M170 600V340l45-45 45 45v260Z"/><rect x="260" y="380" width="120" height="220"/></g><g fill="#ffd27a" opacity=".7">${[...Array(18)].map((_,i)=>`<rect x="${92+(i%3)*24}" y="${380+Math.floor(i/3)*34}" width="10" height="14"/>`).join('')}${[...Array(12)].map((_,i)=>`<rect x="${275+(i%4)*24}" y="${400+Math.floor(i/4)*34}" width="10" height="14"/>`).join('')}</g>`,
 london:`<circle cx="90" cy="110" r="40" fill="#fff" opacity=".18"/><g fill="#0b2546"><rect x="250" y="190" width="56" height="410"/><path d="M250 190l28-60 28 60Z"/><rect x="0" y="420" width="400" height="180"/><path d="M40 420q60-70 120 0Z"/></g><circle cx="278" cy="250" r="18" fill="#ffe7a8"/><rect x="60" y="470" width="150" height="70" rx="10" fill="#c8262e"/><g fill="#ffe7a8" opacity=".85"><rect x="72" y="482" width="26" height="20"/><rect x="106" y="482" width="26" height="20"/><rect x="140" y="482" width="26" height="20"/><rect x="174" y="482" width="26" height="20"/></g><circle cx="90" cy="545" r="12" fill="#111"/><circle cx="180" cy="545" r="12" fill="#111"/>`,
 feelings:`${[['#ffd23f',120,170],['#3d7bff',270,220],['#ff4040',140,330],['#a34cff',280,380],['#3ecf6e',200,480]].map(([f,x,y])=>`<circle cx="${x}" cy="${y}" r="62" fill="${f}" opacity=".9"/><circle cx="${x-18}" cy="${y-20}" r="16" fill="#fff" opacity=".35"/>`).join('')}`,
 mountains:`<circle cx="290" cy="140" r="56" fill="#ffd27a"/><path d="M0 600V360l90-120 80 110 70-150 160 220v180Z" fill="#0a2a1e"/><path d="M0 600V440l120-90 110 80 90-60 80 70v160Z" fill="#06201a"/><path d="M160 250h80l-14-20h-52Z M170 250h60v30h-60Z" fill="#8b1d1d"/><g stroke="#3e8a3a" stroke-width="8">${[30,52,74,336,358].map(x=>`<line x1="${x}" y1="600" x2="${x}" y2="380"/>`).join('')}</g>`,
 balloons:`<g opacity=".25" fill="#fff"><ellipse cx="80" cy="460" rx="90" ry="26"/><ellipse cx="320" cy="520" rx="110" ry="30"/></g>${[['#ff4d6d',150,140],['#ffd23f',210,110],['#3d7bff',260,160],['#3ecf6e',190,190],['#a34cff',120,200],['#ff9f1c',240,220],['#ff4d6d',170,250]].map(([f,x,y])=>`<ellipse cx="${x}" cy="${y}" rx="30" ry="36" fill="${f}"/><line x1="${x}" y1="${y+36}" x2="200" y2="380" stroke="#fff" stroke-width="1.5" opacity=".7"/>`).join('')}`,
 snow:`<g fill="#fff">${[...Array(40)].map((_,i)=>`<circle cx="${(i*97)%400}" cy="${(i*53)%560}" r="${1+i%3}" opacity=".8"/>`).join('')}</g><path d="M60 600V360l140-110 140 110v240Z" fill="#2a1a20"/><path d="M40 370l160-130 160 130" stroke="#fff" stroke-width="14" fill="none"/><g fill="#ffd27a">${[[100,400],[250,400],[100,490],[250,490]].map(([x,y])=>`<rect x="${x}" y="${y}" width="50" height="50"/>`).join('')}</g><rect x="0" y="570" width="400" height="30" fill="#e9f1ff"/>`,
 paris:`<circle cx="100" cy="130" r="44" fill="#ffd9a8"/><path d="M200 120l-50 480h30l20-160 20 160h30Z" fill="#1a0d28"/><path d="M170 330h60M160 420h80" stroke="#1a0d28" stroke-width="10"/><g fill="#1a0d28"><rect x="0" y="480" width="140" height="120"/><rect x="270" y="460" width="130" height="140"/></g><g fill="#ffc27a" opacity=".8">${[...Array(8)].map((_,i)=>`<rect x="${12+(i%4)*32}" y="${500+Math.floor(i/4)*40}" width="14" height="18"/>`).join('')}</g>`,
 ocean:`<g fill="#fff" opacity=".2">${[...Array(10)].map((_,i)=>`<circle cx="${40+i*36}" cy="${80+(i%4)*70}" r="${4+i%5}"/>`).join('')}</g><path d="M0 470q50-40 100 0t100 0 100 0 100 0v130H0Z" fill="#04283f"/><g fill="#ff7a1a"><path d="M150 300q50-40 100 0-50 40-100 0Z"/><path d="M150 300l-30-24v48Z"/></g><circle cx="230" cy="296" r="5" fill="#111"/><g fill="#0aa"><path d="M60 600q10-90 30-140 10 60 0 140Z"/><path d="M330 600q-10-110 20-160 0 90-10 160Z"/></g>`,
 marigold:`${[...Array(26)].map((_,i)=>`<circle cx="${(i*71)%400}" cy="${(i*113)%600}" r="${5+i%4}" fill="#ffb020" opacity=".75"/>`).join('')}<path d="M0 600V430h400v170Z" fill="#240a28"/><path d="M60 430V330l40-40 40 40v100M260 430V300l50-50 50 50v130" fill="#3b1240"/><g fill="#ffcf6a">${[[80,360],[110,360],[280,320],[320,320],[280,370],[320,370]].map(([x,y])=>`<rect x="${x}" y="${y}" width="14" height="18"/>`).join('')}</g>`};
 return `<svg viewBox="0 0 400 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${bg}${A[kind]||''}</svg>`;}

function heroBg(f,k){return `<div class="mv-hbg" style="background:radial-gradient(60% 80% at 78% 30%,${f.c[1]}88,transparent 70%),linear-gradient(180deg,${f.c[0]},#0c0c11)"></div><div class="mv-hposter">${art(f.art,f.c,k)}<b>${H(f.t)}</b></div>`;}
function poster(f,big){return `<a class="mv-poster ${f.ready?'':'soon'}" href="#movies/${f.id}" data-film="${f.id}">${art(f.art,f.c,f.id+(big?'b':''))}<span class="pk ${f.ready?'':'gray'}">${f.ready?'Now showing':'Coming soon'}</span><div class="pt"><h3>${H(f.t)}</h3><span>${H(f.lv)} · ${f.y}</span></div></a>`;}

function shell(inner){app.innerHTML=topBar('home')+`<div class="mv ${arOn()?'':'noar'}">
  <div class="mv-bar"><a class="mv-brand" href="#movies"><i>▶</i>Lingo Planet <span>Movie Nights</span></a><button class="mv-tog" id="mvAr" aria-pressed="${arOn()}">${arOn()?'عربي ✓':'عربي'}</button></div>
  ${inner}
  <div class="mv-foot">Lingo Planet Movie Nights · Learn English through movies · Diaa Magdy</div>
  <div class="mv-player" id="mvPlayer"><div class="box" id="mvBox"></div><button class="x" id="mvX" aria-label="Close">✕</button></div>
  <div class="mv-toast" id="mvToast"></div></div>`;bind();window.scrollTo(0,0);}

function library(){
  const f=FILMS[0];let last=null;try{last=JSON.parse(localStorage.getItem(LAST)||'null')}catch(e){}
  const lf=last&&FD(last.f);
  shell(`<section class="mv-hero lib">${heroBg(f,'hero')}<div class="mv-txt">
    <span class="mv-badge">Featured film</span><h1>${H(f.t)}</h1>
    <div class="mv-meta"><b>${H(f.lv)}</b><span>${H(f.st)} · ${f.y}</span><span>${f.scenes.length} scenes</span><span>English subtitles</span></div>
    <p>${H(f.blurb)}</p><p class="ar mv-ar">${H(f.ar)}</p>
    <div class="mv-btns"><a class="mv-btn play" href="#movies/${f.id}">▶ Start the film</a></div></div></section>
   ${lf&&lf.ready?`<section class="mv-sec"><h2>Continue watching</h2><div class="mv-row"><a class="mv-scene on" href="#movies/${lf.id}/${last.s+1}"><div class="mv-thumb" style="background:linear-gradient(135deg,${lf.scenes[last.s].c},#111)">${last.s+1}<small>▶ ${H(lf.t)}</small></div><div class="mv-info"><b>${H(lf.scenes[last.s].t)}</b><span>Scene ${last.s+1} of ${lf.scenes.length}</span></div></a></div></section>`:''}
   <section class="mv-sec"><h2>Now showing</h2><div class="mv-row">${FILMS.filter(x=>x.ready).map(x=>poster(x)).join('')}</div></section>
   <section class="mv-sec"><h2>Coming soon</h2><div class="mv-row">${FILMS.filter(x=>!x.ready).map(x=>poster(x)).join('')}</div></section>
   <section class="mv-sec"><h2>Easy to start</h2><div class="mv-row">${FILMS.filter(x=>/Easy|All/.test(x.lv)).map(x=>poster(x)).join('')}</div></section>`);
}

function filmPage(sub){
  const s=film.scenes[cur];
  try{localStorage.setItem(LAST,JSON.stringify({f:film.id,s:cur}))}catch(e){}
  shell(`<section class="mv-hero">${heroBg(film,'fh')}<div class="mv-txt">
    <a class="mv-back" href="#movies">← All films</a>
    <span class="mv-badge">Scene ${cur+1} of ${film.scenes.length}</span><h1>${H(film.t)}</h1>
    <div class="mv-meta"><b>${H(film.lv)}</b><span>${H(film.st)} · ${film.y}</span><span>English subtitles</span></div>
    <h3>${H(s.t)}</h3><p>${H(s.sum)}</p><p class="ar mv-ar">${H(s.ar)}</p>
    <div class="mv-btns"><a class="mv-btn play" data-play="1" href="${ytUrl(s.yt)}" target="_blank" rel="noopener">▶ Play scene</a><button class="mv-btn ghost" id="mvGoLesson">Start the lesson</button></div></div></section>
  <section class="mv-sec"><h2>${H(film.t)} · Scenes</h2><div class="mv-row">${film.scenes.map((x,i)=>`<a class="mv-scene ${i===cur?'on':''}" href="#movies/${film.id}/${i+1}"><div class="mv-thumb" style="background:linear-gradient(135deg,${x.c},#111)">${i+1}<small>▶ Scene ${i+1}</small></div><div class="mv-info"><b>${H(x.t)}</b><span>${H(x.g)}</span></div></a>`).join('')}</div></section>
  <section class="mv-sec" id="mvLesson"><h2>Scene ${cur+1} lesson · ${H(s.t)}</h2>
   <div class="mv-tabs">${[['words','Key words'],['expr','Expressions & slang'],['gram','Grammar'],['speak','Speaking'],['quiz','Quiz']].map(([k,n])=>`<button data-tab="${k}" aria-selected="${k===tab}">${n}</button>`).join('')}</div>
   <div id="mvPanel"></div>
   <p class="mv-src">${s.yt==='40jxrlhpSa4'?'Clip: a fan upload on YouTube, it may be removed later. ':'Clip: official Disney clip on YouTube. '}Short lines are written from the film to help students remember; check them with the subtitles.</p></section>
  <section class="mv-sec"><h2>More films</h2><div class="mv-row">${FILMS.filter(x=>x!==film).map(x=>poster(x)).join('')}</div></section>`);
  panel();
}

function view(sub){
  const p=(sub||'').split('/');
  if(!p[0]) return library();
  const f=FD(p[0]);
  if(!f) return library();
  if(!f.ready){library();return toast2(`🎬 ${f.t} — coming soon · قريب جدًا`);}
  if(f!==film){film=f;cur=0;}
  const n=+p[1];cur=n>=1&&n<=f.scenes.length?n-1:(p[1]?0:cur);
  filmPage();
}

function toast2(t){const e=q('#mvToast');if(!e)return;e.textContent=t;e.classList.add('on');clearTimeout(toast2.t);toast2.t=setTimeout(()=>e.classList.remove('on'),2200);}
function wordCard(w,ipa,l,ar,ex){return `<div class="mv-wc" style="--c:${LVC[l][1]}"><button class="mv-say" data-say="${H(w)}" aria-label="Listen">🔊</button><div class="w">${H(w)}</div><div class="ipa">${H(ipa)}</div><p class="def">${H(DEF[w]||'')}</p><p class="ar mv-ar">${H(ar)}</p><p class="ex">${H(ex)}</p></div>`;}
function panel(){
  const s=film.scenes[cur],P=q('#mvPanel');if(!P)return;
  if(typeof hasLevel==='function'&&!hasLevel('movies')){const st=typeof lvState==='function'?lvState(PROFILE,'movies'):{};P.innerHTML=`<div class="mv-lock"><div class="lk">🔒</div><h3>${st.expired?'Your subscription ended':'Subscribe to open the lessons'}</h3><p class="ar">المشاهد متاحة للكل. الشرح (الكلمات والتعبيرات والسلانج والجرامر والكويز) بالاشتراك — كلّم الأدمن.</p><button class="mv-btn play" id="mvSub">🎟️ اشترك · كلّم الأدمن</button></div>`;const b=q('#mvSub');if(b)b.onclick=()=>subscribe('movies');return;}
  if(tab==='words') P.innerHTML=Object.keys(LVC).map(k=>`<div class="mv-lvh"><i style="background:${LVC[k][1]}"></i>${LVC[k][0]}</div><div class="mv-row">${s.words.filter(w=>w[2]===k).map(w=>wordCard(...w)).join('')}</div>`).join('');
  if(tab==='expr') P.innerHTML=`<div class="mv-row">${s.expr.map(([e,l,ar,use,line])=>`<div class="mv-wc ec" style="--c:${LVC[l][1]}"><button class="mv-say" data-say="${H(e)}" aria-label="Listen">🔊</button><div class="ipa">${LVC[l][0]}</div><div class="w">${H(e)}</div>${line?`<div class="mv-line"><span>🎬 In the scene</span>“${H(line)}”</div>`:''}<p class="def">${H(EXD[e]||'')}</p><p class="ar mv-ar">${H(ar)}</p><p class="ex">${H(use)}</p>${line?`<a class="mv-replay" data-play="1" href="${ytUrl(s.yt)}" target="_blank" rel="noopener">↺ Listen again in the scene</a>`:''}</div>`).join('')}</div>`;
  if(tab==='gram') P.innerHTML=`<div class="mv-gg">${s.gram.map(g=>`<div class="mv-gc"><small>${g.lv}</small><h3>${H(g.t)}</h3><p>${H(g.d)}</p><table>${g.rows.map(r=>`<tr><td>${H(r[0])}</td><td>${H(r[1])}</td></tr>`).join('')}</table><div class="tip">${H(g.tip)}</div></div>`).join('')}</div>`;
  if(tab==='speak'){const sp=s.speak;P.innerHTML=`<div class="mv-gg">${[['Easy',sp.easy],['Medium',sp.med],['Advanced',sp.adv]].map(([n,a])=>`<div class="mv-gc"><h3>${n}</h3><ul>${a.map(x=>`<li>${H(x)}</li>`).join('')}</ul></div>`).join('')}<div class="mv-gc role"><h3>Role-play: ${H(sp.role[0])}</h3><ul>${sp.role.slice(1).map(x=>`<li>${H(x)}</li>`).join('')}</ul></div></div>`;}
  if(tab==='quiz'){score=0;P.innerHTML=`<div class="mv-qh"><span id="mvScore">0 / ${s.quiz.length}</span><button class="mv-reset" id="mvReset">Start again</button></div>${s.quiz.map((x,i)=>`<div class="mv-q" data-i="${i}"><p>${i+1}. ${H(x[0])}</p><div class="mv-opts">${x[1].map((o,j)=>`<button data-j="${j}">${H(o)}</button>`).join('')}</div><div class="mv-fb"></div></div>`).join('')}`;q('#mvReset').onclick=panel;}
}
function play(){const b=q('#mvBox');try{stopAll();}catch(e){}
  b.innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${film.scenes[cur].yt}?autoplay=1&cc_load_policy=1&cc_lang_pref=en&rel=0&modestbranding=1&playsinline=1" title="${H(film.scenes[cur].t)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;q('#mvPlayer').classList.add('on');}
function closeP(){const p=q('#mvPlayer');if(!p)return;p.classList.remove('on');q('#mvBox').innerHTML='';}
function bind(){
  const root=q('.mv');
  root.addEventListener('click',e=>{
    const t=e.target;
    const pl=t.closest('[data-play]');if(pl){if(EXT)return;e.preventDefault();return play();}
    const sf=t.closest('[data-film]');if(sf&&!FD(sf.dataset.film).ready){e.preventDefault();return toast2(`🎬 ${FD(sf.dataset.film).t} — coming soon · قريب جدًا`);}
    if(t.id==='mvGoLesson'){return q('#mvLesson').scrollIntoView({behavior:'smooth'});}
    if(t.id==='mvX'||t.id==='mvPlayer')return closeP();
    const sy=t.closest('[data-say]');if(sy){try{speakNow(sy.dataset.say);}catch(err){}return;}
    const tb=t.closest('[data-tab]');if(tb){tab=tb.dataset.tab;root.querySelectorAll('[data-tab]').forEach(x=>x.setAttribute('aria-selected',x===tb));return panel();}
    if(t.id==='mvAr'){const on=!arOn();try{localStorage.setItem(AR_KEY,on?'1':'0')}catch(err){}root.classList.toggle('noar',!on);t.setAttribute('aria-pressed',on);t.textContent=on?'عربي ✓':'عربي';return;}
    const ob=t.closest('.mv-q .mv-opts button');if(ob){const card=ob.closest('.mv-q');if(card.dataset.done)return;card.dataset.done=1;
      const x=film.scenes[cur].quiz[+card.dataset.i],j=+ob.dataset.j,bs=card.querySelectorAll('.mv-opts button');bs[x[2]].classList.add('ok');
      if(j===x[2]){score++;card.querySelector('.mv-fb').textContent='Correct!';}else{ob.classList.add('no');card.querySelector('.mv-fb').textContent='Answer: '+x[1][x[2]];}
      q('#mvScore').textContent=score+' / '+film.scenes[cur].quiz.length;}
  });
}
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeP();});
window.addEventListener('hashchange',closeP);
window.MOVIES={view};
})();
