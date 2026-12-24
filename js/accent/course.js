/* ================= AMERICAN ACCENT COURSE · Lingo Planet =================
   Course page (#accent) and lessons (#accent/l1-02). Each lesson is accent/lesson.html in a frame, with its words in accent/data/<id>.js,
   clips in audio/accent/<id>/ and its video in video/accent/<id>.mp4.
   Locked like the grammar course: LEVELS ids 'accent1'…'accent4', each level opened per student from the dashboard (level 1 is the gift, 2-4 are paid).
   CFG.accentLive=false: students who don't have it see "Coming soon" and can't choose it yet. Set true to start selling it.
   To add a lesson: put its files in place, then give it a version (v) below.
   Progress: PROFILE.prog.accent[<id>] = {story,secret,twist,shadow,record,ear,video,done: 1} */
(function(){
const C=()=>window.LP_CONFIG||{};
const LEV=[
 {n:1,en:'Zero',ar:'الأصوات من الصفر',ls:[
  {id:'l1-01',t:'Long E, Short O, Long U and Schwa',ph:'/iː/ /ɑ/ /uː/ /ə/',w:'tea, hot, food, banana',ic:'hot_beverage',c:'or',v:'1d8828b0'},
  {id:'l1-02',t:'Long E and Short I',ph:'/iː/ /ɪ/',w:'sheep, ship',ic:'ewe',c:'bl',v:'7e956ee4'},
  {id:'l1-03',t:'Short E and Short A',ph:'/ɛ/ /æ/',w:'bed, bad',ic:'bed',c:'pu',v:'ca26c832'},
  {id:'l1-04',t:'Short U, Short O and Open O',ph:'/ʌ/ /ɑ/ /ɔ/',w:'cut, cot, caught',ic:'scissors',c:'te',v:'6073c998'},
  {id:'l1-05',t:'Short OO and Long U',ph:'/ʊ/ /uː/',w:'full, fool',ic:'glass_of_milk',c:'or',v:'3e91ef30'},
  {id:'l1-06',t:'Stops and Fricatives',ph:'/p/ /b/ /f/ /v/',w:'pen, Ben, fan, van',ic:'pen',c:'bl',v:'b19fed2b'},
  {id:'l1-07',t:'Voiceless TH and Voiced TH',ph:'/θ/ /ð/',w:'think, this',ic:'thinking_face',c:'pu',v:'0979d7a5'},
  {id:'l1-08',t:'Diphthongs',ph:'/oʊ/ /eɪ/ /aɪ/ /aʊ/ /ɔɪ/',w:'go, day, my, now, boy',ic:'boy',c:'te',v:'56258f83'},
  {id:'l1-09',t:'Fricatives, Affricates and Nasal NG',ph:'/ʃ/ /tʃ/ /dʒ/ /ŋ/',w:'she, chair, job, sing',ic:'chair',c:'or',v:'5571940b'},
  {id:'l1-10',t:'Level 1 Test',ph:'',w:'20 questions on all the sounds',ic:'trophy',c:'bl',test:1,v:'eff7fd03'}]},
 {n:2,en:'Builder',ar:'نطق الكلمات الأمريكي',ls:[
  {id:'l2-01',t:'The American R',ph:'/r/ /ɝ/ /ɚ/',w:'red, bird, teacher',ic:'red_heart',c:'or',v:'4d533a42'},
  {id:'l2-02',t:'R-colored Vowels',ph:'/ɑr/ /ɔr/ /ɛr/ /ɪr/',w:'car, four, chair, ear',ic:'automobile',c:'bl',v:'f2d76261'},
  {id:'l2-03',t:'Flap T and True T',ph:'/ɾ/ /t/',w:'water, city, ten',ic:'droplet',c:'pu',v:'e40d95ac'},
  {id:'l2-04',t:'Held T, Glottal T and Silent T',ph:'/t̚/ /ʔ/ /n/',w:'hot, button, twenty',ic:'fire',c:'te',v:'67d8b8c9'},
  {id:'l2-05',t:'Light L and Dark L',ph:'/l/ /ɫ/',w:'light, ball',ic:'light_bulb',c:'or',v:'3bec21d3'},
  {id:'l2-06',t:'The -ED Endings',ph:'/t/ /d/ /ɪd/',w:'worked, played, wanted',ic:'laptop',c:'bl',v:'7c73333b'},
  {id:'l2-07',t:'The -S Endings',ph:'/s/ /z/ /ɪz/',w:'cats, dogs, buses',ic:'cat',c:'pu',v:'4ef45704'},
  {id:'l2-08',t:'Consonant Clusters',ph:'/sp/ /str/ /sk/',w:'speak, street, school',ic:'speaking_head',c:'te',v:'fd781d10'},
  {id:'l2-09',t:'Word Stress',ph:'●○ ○●',w:'REcord, reCORD',ic:'studio_microphone',c:'or',v:'35393e5b'},
  {id:'l2-10',t:'Level 2 Test',ph:'',w:'20 questions on the whole level',ic:'trophy',c:'bl',test:1,v:'a6bac0e8'}]},
 {n:3,en:'Flow',ar:'الكلام المتوصل والريتم',ls:[
  {id:'l3-01',t:'Consonant Linking',ph:'/n‿æ/ /ɾ‿ʌ/ /t‿t/',w:'an apple, get up, hot tea',ic:'red_apple',c:'or',v:'d8a132d2'},
  {id:'l3-02',t:'Linking Y and Linking W',ph:'/ʲ/ /ʷ/',w:'see it, go out',ic:'eyes',c:'bl',v:'6447a811'},
  {id:'l3-03',t:'Gonna, Wanna and Gotta',ph:'/ˈɡʌnə/ /ˈwɑnə/ /ˈɡɑɾə/',w:'going to, want to, got to',ic:'rocket',c:'pu',v:'7879c755'},
  {id:'l3-04',t:'Weak Forms',ph:'/tə/ /fɚ/ /ən/ /əv/',w:'to, for, and, of',ic:'hamburger',c:'te',v:'c23e84fc'},
  {id:'l3-05',t:'Can and Can’t',ph:'/kən/ /kænt̚/',w:'I can go, I can’t go',ic:'thumbs_up',c:'or',v:'f59e43a9'},
  {id:'l3-06',t:'Yod Coalescence',ph:'/dʒ/ /tʃ/ /ʃ/',w:'did you, don’t you, miss you',ic:'thinking_face',c:'bl',v:'5ef97fc2'},
  {id:'l3-07',t:'H-Dropping',ph:'/ɪm/ /h/',w:'tell him, go home',ic:'speaking_head',c:'pu',v:'1dfc5973'},
  {id:'l3-08',t:'Sentence Stress',ph:'● ⬤  ⬤ •',w:'call Sam, call him',ic:'telephone_receiver',c:'te',v:'431facd8'},
  {id:'l3-09',t:'Falling and Rising Intonation',ph:'↘ ↗',w:'It’s ready. It’s ready?',ic:'chart_increasing',c:'or',v:'da861c45'},
  {id:'l3-10',t:'Level 3 Test',ph:'',w:'20 questions on the whole level',ic:'trophy',c:'bl',test:1,v:'223e0f01'}]},
 {n:4,en:'Hero',ar:'مواقف حقيقية بأكسنت كامل',ls:[
  {id:'l4-01',t:'Contractions',ph:'/aɪl/ /aɪd/ /aɪv/',w:'At a restaurant: I’ll, I’d, I’ve',ic:'credit_card',c:'or',v:'cd5865c8'},
  {id:'l4-02',t:'Modal Reductions',ph:'/ˈʃʊdəv/ /ˈʃʊdəntəv/',w:'Telling a story: should’ve',ic:'bus',c:'bl',v:'c63ff4d2'},
  {id:'l4-03',t:'Question Reductions',ph:'/ˈwʌɾəjə/ /ˈwʌtʃə/',w:'Small talk: whaddaya, whatcha',ic:'waving_hand',c:'pu',v:'f3588343'},
  {id:'l4-04',t:'Nasal Assimilation',ph:'/m/ /ŋ/',w:'A job interview: in Paris, in Canada',ic:'briefcase',c:'te',v:'0b18eafa'},
  {id:'l4-05',t:'Number Stress',ph:'○● ●○',w:'At the airport: thirteen, thirty',ic:'airplane',c:'or',v:'fcf2a2b0'},
  {id:'l4-06',t:'Compound Stress',ph:'●○ ○●',w:'In the city: greenhouse, green house',ic:'house',c:'bl',v:'68743349'},
  {id:'l4-07',t:'Contrastive Stress',ph:'• ⬤  ⬤ •',w:'Shopping: I want TEA',ic:'shopping_bags',c:'pu',v:'5e7ee3ce'},
  {id:'l4-08',t:'Thought Groups',ph:'⬤⬤ | ⬤',w:'On the phone: where to pause',ic:'mobile_phone',c:'te',v:'f8098d11'},
  {id:'l4-09',t:'Tag Questions',ph:'↘ ↗',w:'Real talk: It’s good, isn’t it?',ic:'speech_balloon',c:'or',v:'bb1a5a97'},
  {id:'l4-10',t:'Level 4 Test',ph:'',w:'20 questions on the whole level',ic:'trophy',c:'bl',test:1,v:'31441c89'}]}];
const STEPS=['story','secret','twist','shadow','record','ear'];
const ALL=()=>LEV.flatMap(v=>(v.ls||[]).filter(l=>l.v)),find=id=>ALL().findIndex(l=>l.id===id);
const lvN=id=>+id[1],has=n=>(LEV[n-1].ls||[]).some(l=>l.v),isOpen=n=>hasLevel('accent'+n);
const any=s=>LEV.some(v=>s?lvState(s,'accent'+v.n).on:isOpen(v.n));
const mine=()=>{PROFILE.prog=PROFILE.prog||{};return PROFILE.prog.accent=PROFILE.prog.accent||{};};
const pctL=id=>{const p=mine()[id]||{};return Math.round(STEPS.filter(s=>p[s]).length/STEPS.length*100);};
function mark(id,k){if(!PROFILE||find(id)<0)return;const m=mine();m[id]=m[id]||{};if(m[id][k])return;m[id][k]=1;API.saveProg();}
const live=()=>!!C().accentLive;
function close(){const f=document.getElementById('acFrame');if(f)f.remove();document.body.classList.remove('ac-open');}
addEventListener('hashchange',()=>{if(!/^#accent\/l/.test(location.hash))close();});
function view(rest){
  const i=find(rest);
  if(i>=0){const l=ALL()[i];if(isOpen(lvN(l.id)))return lesson(l);close();course();return locked(lvN(l.id));}
  close();course();}
function lesson(l){close();app.innerHTML='';document.body.classList.add('ac-open');
  const f=document.createElement('iframe');f.id='acFrame';f.title='American Accent · '+l.t;f.allow='microphone; autoplay';f.src='accent/'+(l.test?'test':'lesson')+'.html?l='+l.id+'&v='+l.v+'#story';document.body.appendChild(f);}
function course(){const ready=ALL().filter(l=>isOpen(lvN(l.id))),nx=ready.find(l=>pctL(l.id)<100)||ready[0];
  app.innerHTML=topBar('home')+`<main class="wrapc ac">
   <section class="ac-hero"><div><span class="ac-k">American Accent</span><h1>From zero to hero</h1><p class="ar">كورس الأمريكان أكسنت المكثف: اتفرج، اسمع، قلّد، وقارن نطقك بالنطق الأمريكي.</p>
     ${nx?`<a class="btn b-lime" href="#accent/${nx.id}">${pctL(nx.id)?'Continue':'Start'} Lesson ${+nx.id.slice(3)}</a>`:''}</div><img src="img/3d/studio_microphone.webp" alt=""></section>
   ${LEV.map(v=>`<section class="ac-lev"><h2><span>Level ${v.n}</span> ${v.en}</h2><p class="ar">${v.ar}</p>
     ${!isOpen(v.n)&&has(v.n)?`<div class="ac-list">${v.ls.map((l,i)=>`<button class="ac-l off ac-lock" onclick="ACCENT.locked(${v.n})"><span class="ac-ic ${l.c}"><img src="img/3d/${l.ic}.webp" alt=""><b>${i+1}</b></span><div><strong>${l.t}</strong>${l.ph?`<span class="ac-ph">${l.ph}</span>`:''}<span class="ac-w">${l.w}</span></div><em aria-label="Locked">🔒</em></button>`).join('')}</div>`:!isOpen(v.n)?`<button class="ac-l off ac-lock" onclick="ACCENT.locked(${v.n})"><b>🔒</b><div><strong>${v.soon||'10 lessons'}</strong><span class="ar">المستوى ده باشتراك</span></div><em>${has(v.n)?(live()?'Subscribe':'Locked'):'Soon'}</em></button>`:v.ls?`<div class="ac-list">${v.ls.map((l,i)=>{const p=l.v?pctL(l.id):0,in_=`<span class="ac-ic ${l.c}"><img src="img/3d/${l.ic}.webp" alt=""><b>${i+1}</b></span><div><strong>${l.t}</strong>${l.ph?`<span class="ac-ph">${l.ph}</span>`:''}<span class="ac-w">${l.w}</span>${l.v?`<i class="ac-bar"><i style="width:${p}%"></i></i>`:''}</div><em>${!l.v?'Soon':p>=100?'Done':p?p+'%':'Open'}</em>`;return l.v?`<a class="ac-l" href="#accent/${l.id}">${in_}</a>`:`<div class="ac-l off">${in_}</div>`;}).join('')}</div>`:`<div class="ac-l off"><b>10</b><div><strong>${v.soon}</strong><span class="ar">10 دروس جايين قريب</span></div><em>Soon</em></div>`}</section>`).join('')}
   <div class="foot">Lingo Planet · Diaa Magdy — Speak more · Learn better · Grow further</div></main>`;updateProg();scrollTo(0,0);}
/* card on the home page */
function card(){const st=any()?{on:true}:{expired:LEV.some(v=>lvState(PROFILE,'accent'+v.n).expired)},t=st.on?'Open · Start the course':st.expired?'Expired · Renew':live()?'Subscribe to open':'Coming soon · قريبًا';
  return `<a class="gr-course ac-card" href="#accent"><img src="img/3d/studio_microphone.webp" alt=""><div><h3>American Accent</h3><p class="ar">كورس الأمريكان أكسنت المكثف — From zero to hero</p><span class="gr-cbadge ${st.on?'on':''}">${t}</span></div></a>`;}
function locked(n=1){if(live()&&has(n))return subscribe('accent'+n);toast(!any()?'🎙️ كورس الأمريكان أكسنت نازل قريب جدًا':has(n)?'🔒 المستوى ده باشتراك. كلّم الأدمن':'🎙️ المستوى ده نازل قريب، وهيبقى باشتراك');}
function adminRow(s){const g=((s||{}).prog||{}).accent||{};return `<div class="mini-prog">${ALL().filter(l=>lvState(s,'accent'+lvN(l.id)).on).map(l=>`<span>Accent ${lvN(l.id)} · L${+l.id.slice(3)} ${Math.round(STEPS.filter(k=>(g[l.id]||{})[k]).length/STEPS.length*100)}%</span>`).join('')}</div>`;}
window.ACCENT={next:n=>LEV[n]&&has(n+1)?{n:n+1,open:isOpen(n+1),en:LEV[n].en,ar:LEV[n].ar,ls:LEV[n].ls.filter(l=>!l.test).slice(0,4).map(l=>l.t)}:null,any,has,view,card,mark,locked,live,adminRow};
})();
