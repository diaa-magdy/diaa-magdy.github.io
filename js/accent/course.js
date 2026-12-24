/* ================= AMERICAN ACCENT COURSE · Lingo Planet =================
   Course page (#accent) and lessons (#accent/l1-02). Each lesson is accent/lesson.html in a frame, with its words in accent/data/<id>.js,
   clips in audio/accent/<id>/ and its video in video/accent/<id>.mp4.
   Locked like the grammar course: LEVELS id 'accent' (opened per student from the dashboard).
   CFG.accentLive=false: students who don't have it see "Coming soon" and can't choose it yet. Set true to start selling it.
   To add a lesson: put its files in place, then give it a version (v) below.
   Progress: PROFILE.prog.accent[<id>] = {story,secret,twist,shadow,record,ear,video,done: 1} */
(function(){
const C=()=>window.LP_CONFIG||{};
const LEV=[
 {n:1,en:'Zero',ar:'الأصوات من الصفر',ls:[
  {id:'l1-01',t:'tea, hot, food, banana',ar:'4 أشكال للبق والـ schwa',v:'6e1576d6'},
  {id:'l1-02',t:'sheep, ship',ar:'Long E و Short I',v:'84be3e5d'},
  {id:'l1-03',t:'bed, bad',ar:'Short E و Short A',v:'fd350dd0'},
  {t:'cut, cot, caught',ar:'3 أصوات بنكتبهم كلهم "كت"'},
  {t:'full, fool',ar:'الفرق بين الـ oo القصيرة والطويلة'},
  {t:'pen, Ben · fan, van',ar:'P و B و F و V'},
  {t:'think, this',ar:'الـ TH بنوعيها'},
  {t:'go, day, my, now, boy',ar:'الأصوات المركبة'},
  {t:'she, chair, job, sing',ar:'SH و CH و J و NG'},
  {t:'Level 1 test',ar:'مراجعة واختبار المستوى'}]},
 {n:2,en:'Builder',ar:'نطق الكلمات الأمريكي',soon:'red, car, water, city…'},
 {n:3,en:'Flow',ar:'الكلام المتوصل والريتم',soon:'gonna, wanna, linking…'},
 {n:4,en:'Hero',ar:'مواقف حقيقية بأكسنت كامل',soon:'interviews, travel, stories…'}];
const STEPS=['story','secret','twist','shadow','record','ear'];
const find=id=>LEV[0].ls.findIndex(l=>l.id===id);
const mine=()=>{PROFILE.prog=PROFILE.prog||{};return PROFILE.prog.accent=PROFILE.prog.accent||{};};
const pctL=id=>{const p=mine()[id]||{};return Math.round(STEPS.filter(s=>p[s]).length/STEPS.length*100);};
function mark(id,k){if(!PROFILE||find(id)<0)return;const m=mine();m[id]=m[id]||{};if(m[id][k])return;m[id][k]=1;API.saveProg();}
const live=()=>!!C().accentLive;
function close(){const f=document.getElementById('acFrame');if(f)f.remove();document.body.classList.remove('ac-open');}
addEventListener('hashchange',()=>{if(!/^#accent\/l/.test(location.hash))close();});
function view(rest){
  const i=find(rest);
  if(i>=0&&LEV[0].ls[i].v)return lesson(LEV[0].ls[i]);
  close();course();}
function lesson(l){close();app.innerHTML='';document.body.classList.add('ac-open');
  const f=document.createElement('iframe');f.id='acFrame';f.title='American Accent · '+l.t;f.allow='microphone; autoplay';f.src='accent/lesson.html?l='+l.id+'&v='+l.v+'#story';document.body.appendChild(f);}
function course(){const L1=LEV[0].ls,ready=L1.filter(l=>l.v),nx=ready.find(l=>pctL(l.id)<100)||ready[0];
  app.innerHTML=topBar('home')+`<main class="wrapc ac">
   <section class="ac-hero"><div><span class="ac-k">American Accent</span><h1>From zero to hero</h1><p class="ar">كورس الأمريكان أكسنت المكثف: اتفرج، اسمع، قلّد، وقارن نطقك بالنطق الأمريكي.</p>
     <a class="btn b-lime" href="#accent/${nx.id}">${pctL(nx.id)?'Continue':'Start'} Lesson ${find(nx.id)+1}</a></div><img src="img/3d/studio_microphone.webp" alt=""></section>
   ${LEV.map(v=>`<section class="ac-lev"><h2><span>Level ${v.n}</span> ${v.en}</h2><p class="ar">${v.ar}</p>
     ${v.ls?`<div class="ac-list">${v.ls.map((l,i)=>l.v?`<a class="ac-l" href="#accent/${l.id}"><b>${i+1}</b><div><strong>${l.t}</strong><span class="ar">${l.ar}</span><i class="ac-bar"><i style="width:${pctL(l.id)}%"></i></i></div><em>${pctL(l.id)>=100?'Done':pctL(l.id)?pctL(l.id)+'%':'Open'}</em></a>`:`<div class="ac-l off"><b>${i+1}</b><div><strong>${l.t}</strong><span class="ar">${l.ar}</span></div><em>Soon</em></div>`).join('')}</div>`:`<div class="ac-l off"><b>10</b><div><strong>${v.soon}</strong><span class="ar">10 دروس جايين قريب</span></div><em>Soon</em></div>`}</section>`).join('')}
   <div class="foot">Lingo Planet · Diaa Magdy — Speak more · Learn better · Grow further</div></main>`;updateProg();scrollTo(0,0);}
/* card on the home page */
function card(){const st=canAll()?{on:true}:lvState(PROFILE,'accent'),t=st.on?'Open · Start the course':st.expired?'Expired · Renew':live()?'Subscribe to open':'Coming soon · قريبًا';
  return `<a class="gr-course ac-card" href="#accent"><img src="img/3d/studio_microphone.webp" alt=""><div><h3>American Accent</h3><p class="ar">كورس الأمريكان أكسنت المكثف — From zero to hero</p><span class="gr-cbadge ${st.on?'on':''}">${t}</span></div></a>`;}
function locked(){if(live())return subscribe('accent');toast('🎙️ كورس الأمريكان أكسنت نازل قريب جدًا');}
function adminRow(s){const g=((s||{}).prog||{}).accent||{};return `<div class="mini-prog">${LEV[0].ls.filter(l=>l.v).map(l=>`<span>L${l.id.slice(-1)} ${Math.round(STEPS.filter(k=>(g[l.id]||{})[k]).length/STEPS.length*100)}%</span>`).join('')}</div>`;}
window.ACCENT={view,card,mark,locked,live,adminRow};
})();
