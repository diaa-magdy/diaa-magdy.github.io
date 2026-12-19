/* ===== Lingo Planet · Intensive Grammar Course engine (route: #grammar) — v2 visual ===== */
(function(){
const GU=window.GRAMMAR_UNITS||{};
const UNIT_INFO=[
 [1,'Building Blocks','حجر الأساس',['brick','building_construction','puzzle_piece']],
 [2,'Be, Have & There','Be و Have و There',['house_with_garden','key','red_question_mark']],
 [3,'Paint with Words','ارسم بالكلمات',['artist_palette','paintbrush','sparkles']],
 [4,'The Present World','عالم المضارع',['alarm_clock','sun','spiral_calendar']],
 [5,'Back in Time','رجوع للماضي',['hourglass_not_done','scroll','camera']],
 [6,'Future & Modals','المستقبل والأفعال الناقصة',['crystal_ball','rocket','compass']],
 [7,'What If…?','ماذا لو…؟',['thought_balloon','shooting_star','light_bulb']],
 [8,'Grammar Masters','أبطال الجرامر',['trophy','crown','graduation_cap']]];
const TOOLS=[['input_latin_letters','Irregular Verbs','الأفعال الشاذة بتصريفاتها الـ ٣'],['magnet','Adjectives + Prepositions','الصفات وحروف الجر الثابتة'],['link','Verbs + Prepositions','الأفعال وحروف الجر الثابتة'],
 ['person_running','Verbs + -ing','أفعال بعدها ing'],['bullseye','Verbs + to','أفعال بعدها to + المصدر'],['shuffle_tracks_button','Verbs + both','أفعال بتاخد الاتنين']];
const STATIONS=[['story','open_book','Story','القصة'],['learn','light_bulb','Learn It','افهم القاعدة'],['play','video_game','Try It','جرّب بإيدك'],['form','puzzle_piece','Form & Uses','التكوين والاستخدام'],
 ['tricks','glowing_star','Tricks','تكات الجرامر'],['oops','face_with_peeking_eye','Fix Jack','صلّح لجاك'],['talk','speech_balloon','Let\'s Talk','محادثة'],['check','trophy','Lesson Check','تحدي الدرس']];
const TAGC={noun:'#2B7A96',pronoun:'#6550A0',verb:'#E2574C',adjective:'#1F7A43',adverb:'#D18E2F',preposition:'#A04B78',conjunction:'#3E62A8',article:'#7B6340'};
const SPK={L:['Linda','f','girl'],J:['Jack','m','boy'],B:['Boy','m2','child']};
const XP_Q=10,XP_ST=20,XP_LESSON=100;

/* ---------- helpers ---------- */
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const nrm=s=>String(s).toLowerCase().replace(/[’‘]/g,"'").replace(/[.,!?;:"]/g,'').replace(/\s+/g,' ').trim();
const noE=s=>String(s).replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}\u{200D}]/gu,'').trim();
const tx=s=>T(noE(String(s)).replace(/\[([^\]]+)\]/g,'*$1*')).replace(/_{3,}/g,'<span class="gr-blank">&nbsp;</span>');
const sp=(s,g)=>{try{stopAll();say(String(s).replace(/\[|\]/g,''),{g:g||'f'});}catch(e){}};
const ic=(n,c)=>`<img class="i3d ${c||''}" src="img/3d/${n}.webp" alt="" draggable="false" data-noe3d>`;
const spk=(s,g)=>`<button class="gr-spk" data-say="${esc(String(s).replace(/\*/g,''))}" data-g="${g||'f'}" aria-label="Listen">${ic('speaker_high_volume')}</button>`;
function scene(arr,cls,photo){if(photo)return `<div class="gr-scene photo ${cls||''}"><img src="${photo}" alt=""></div>`;
  const a=(arr||['open_book']).slice(0,3);return `<div class="gr-scene ${cls||''}"><span class="blob b1"></span><span class="blob b2"></span>${a.map((n,i)=>`<img class="s s${i}" src="img/3d/${n}.webp" alt="" data-noe3d>`).join('')}</div>`;}
function gp(){PROFILE.prog=PROFILE.prog||{};return PROFILE.prog.gram=PROFILE.prog.gram||{};}
function save(){try{API.saveProg();}catch(e){}}
function today(){const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();}
function streak(){const g=gp();const ds=new Set(g.days||[]);let n=0;const d=new Date();for(;;){const k=d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();if(ds.has(k)){n++;d.setDate(d.getDate()-1);}else break;}return n;}
function addXP(n,el){const g=gp();g.xp=(g.xp||0)+n;const t=today();g.days=g.days||[];if(!g.days.includes(t)){g.days.push(t);if(g.days.length>60)g.days=g.days.slice(-60);}
  $$('[data-xp]').forEach(x=>x.textContent=g.xp);if(el)fly(el,'+'+n+' XP');}
function fly(el,t){try{const r=el.getBoundingClientRect();const f=document.createElement('div');f.className='gr-fly';f.textContent=t;f.style.left=(r.left+r.width/2)+'px';f.style.top=(r.top)+'px';document.body.appendChild(f);setTimeout(()=>f.remove(),1100);}catch(e){}}
function lp(id){const g=gp();return g[id]=g[id]||{st:{}};}
function mark(id,st){const p=lp(id);if(!p.st[st]){p.st[st]=1;addXP(XP_ST);save();refreshTiles();if(STATIONS.every(s=>p.st[s[0]]))setTimeout(()=>celebrateLesson(id),500);}refreshTiles();}
function lessonPct(id){const p=(gp()[id]||{st:{}}).st;return Math.round(STATIONS.filter(s=>p[s[0]]).length/STATIONS.length*100);}
function uState(n){return gp()['u'+n]=gp()['u'+n]||{};}
function unitOpen(n){if(!GU[n])return false;if(n===1||(typeof canAll==='function'&&canAll()))return true;const t=(gp()['u'+(n-1)]||{}).test;return t!=null&&t>=((GU[n-1]||{}).test||{pass:70}).pass;}
function unitPct(n){const u=GU[n];if(!u)return 0;const ps=u.lessons.map(l=>lessonPct(l.id));const s=uState(n);return Math.round((ps.reduce((a,b)=>a+b,0)+(s.fun?100:0)+(s.test!=null?100:0))/(ps.length+2));}
const stars=p=>p>=90?3:p>=70?2:p>0?1:0;
const starRow=(n,c)=>`<span class="gr-stars ${c||''}">${[0,1,2].map(i=>`<img src="img/3d/star.webp" class="${i<n?'on':''}" alt="" data-noe3d>`).join('')}</span>`;
const ring=(p,c)=>`<span class="gr-ring ${c||''}" style="--p:${p}"><b>${p}%</b></span>`;
function page(html,cls){app.innerHTML=topBar()+`<main class="gr ${cls||''}">${html}</main>`;window.scrollTo(0,0);}
const back=(to,label)=>`<button class="gr-back" onclick="go('${to}')">${ic('left_arrow','sm')} ${label}</button>`;
const unitArt=n=>(UNIT_INFO.find(u=>u[0]===n)||[0,0,0,['open_book']])[3];

/* ---------- confetti ---------- */
function confetti(){try{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const c=document.createElement('canvas');c.className='gr-conf';document.body.appendChild(c);const x=c.getContext('2d');
  const W=c.width=innerWidth,H=c.height=innerHeight;const cols=['#1F7A43','#A6D46A','#F0A43C','#2347B8','#E2574C','#FFD54A'];
  const P=Array.from({length:140},()=>({x:W/2+(Math.random()-.5)*W*.3,y:H*.35,vx:(Math.random()-.5)*12,vy:-Math.random()*13-4,s:Math.random()*7+4,r:Math.random()*6,vr:(Math.random()-.5)*.3,c:cols[Math.floor(Math.random()*cols.length)]}));
  let t=0;const step=()=>{x.clearRect(0,0,W,H);P.forEach(p=>{p.vy+=.35;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);x.restore();});
    if(++t<120)requestAnimationFrame(step);else c.remove();};step();}catch(e){}}
function celebrateLesson(id){let l=null;for(const n in GU){l=GU[n].lessons.find(x=>x.id===id)||l;}if(!l)return;addXP(XP_LESSON);save();confetti();try{sp('Lesson complete! Amazing work!');}catch(e){}
  openModal(`<div class="gr-celebrate"><img class="ch" src="img/chatty.png" alt=""><h2>Lesson ${id} complete!</h2><p class="ar">برافو! خلصت كل محطات الدرس.</p><div class="xp">${ic('glowing_star')} +${XP_LESSON} XP</div>${starRow(stars(lp(id).best||0),'big')}</div>`);}

/* ---------- global taps: speakers ---------- */
document.addEventListener('click',e=>{const b=e.target.closest('.gr [data-say], .gr-celebrate [data-say]');if(b){e.preventDefault();e.stopPropagation();b.classList.add('play');setTimeout(()=>b.classList.remove('play'),600);sp(b.dataset.say,b.dataset.g);}},true);

/* ================= COURSE HOME ================= */
function vCourse(){
  const g=gp(),nb=(g.nb||[]).length,st=streak();
  const done=Object.keys(GU).reduce((a,n)=>a+GU[n].lessons.filter(l=>lessonPct(l.id)===100).length,0);
  page(`<section class="gr-hero"><div class="tx"><span class="gr-kick">Grammar Course · From Zero to Hero</span><h1>Grammar <span>Made Fun!</span></h1>
     <p class="ar">كورس الجرامر المكثف: من التأسيس للاحتراف — ٨ وحدات و٣٩ درس، شرح إنجليزي وعربي، ألعاب واختبارات.</p>
     <div class="gr-stats"><div>${ic('glowing_star')}<b data-xp>${g.xp||0}</b><small>XP</small></div><div>${ic('fire')}<b>${st}</b><small class="ar">يوم ورا بعض</small></div><div>${ic('check_mark_button')}<b>${done}</b><small class="ar">درس خلص</small></div></div></div>
     <div class="art"><img class="fl f1" src="img/3d/open_book.webp" alt="" data-noe3d><img class="fl f2" src="img/3d/light_bulb.webp" alt="" data-noe3d><img class="fl f3" src="img/3d/trophy.webp" alt="" data-noe3d><img class="ch" src="img/chatty.png" alt="Chatty"></div></section>
   <h2 class="gr-h">${ic('world_map')} Units <small class="ar">· الوحدات</small></h2>
   <div class="gr-units">${UNIT_INFO.map(([n,t,ar,art])=>{const ready=!!GU[n],op=unitOpen(n),p=ready?unitPct(n):0,tb=(g['u'+n]||{}).test;
     return `<a class="gr-ucard c${n} ${ready&&op?'on':'off'}" ${ready&&op?`href="#grammar/u${n}"`:''} data-n="${n}">${scene(art,'u')}<div class="bd"><span class="num">UNIT ${n}</span><b>${t}</b><small class="ar">${ar}</small>
      ${ready?(op?`<div class="ft">${ring(p)}<span>${tb!=null?starRow(stars(tb)):'<small class="ar">ابدأ الوحدة</small>'}</span></div>`:`<span class="gr-badge">${ic('locked','sm')} انجح في اختبار الوحدة اللي قبلها</span>`):`<span class="gr-badge soon">${ic('hourglass_not_done','sm')} Coming soon</span>`}</div></a>`;}).join('')}</div>
   <h2 class="gr-h">${ic('hammer_and_wrench')} Grammar Toolbox <small class="ar">· صندوق الأدوات</small></h2>
   <div class="gr-tools">${TOOLS.map(t=>`<div class="gr-tool off"><span class="tic">${ic(t[0])}</span><b>${t[1]}</b><small class="ar">${t[2]}</small><span class="gr-badge soon">Coming soon</span></div>`).join('')}</div>
   <button class="gr-nb-btn" onclick="GRAMMAR.notebook()">${ic('notebook_with_decorative_cover')}<span><b>Tips Notebook</b><small class="ar">${nb} تكة محفوظة — راجعها كل يوم ٥ دقايق</small></span>${ic('left_arrow','sm')}</button>`);
  $$('.gr-ucard.off[data-n]').forEach(c=>c.onclick=()=>toast(GU[+c.dataset.n]?'لازم تنجح في اختبار الوحدة اللي قبلها الأول':'الوحدة دي هتنزل قريب جدًا'));
}

/* ================= UNIT PAGE ================= */
function vUnit(n){
  const u=GU[n];if(!u)return vCourse();
  if(!unitOpen(n)){toast('لازم تنجح في اختبار الوحدة اللي قبلها الأول');return vCourse();}
  const s=uState(n);
  page(`${back('grammar','All units')}
   <section class="gr-uhero c${n}">${scene(unitArt(n),'big')}<div class="tx"><span class="num">UNIT ${n}</span><h1>${u.title}</h1><p class="ar">${u.ar}</p><p class="hk">${esc(u.hook[0])}<br><span class="ar">${u.hook[1]}</span></p></div>${ring(unitPct(n),'w')}</section>
   <div class="gr-goals">${ic('bullseye')}<div><b class="ar">في آخر الوحدة هتقدر:</b><ul class="ar">${u.goals.map(g=>`<li>${g}</li>`).join('')}</ul></div></div>
   <div class="gr-path">${u.lessons.map((l,i)=>{const p=lessonPct(l.id),b=(gp()[l.id]||{}).best;
     return `<a class="gr-lcard c${n} ${p===100?'full':''}" href="#grammar/u${n}/${l.id}">${scene(l.art,'sm',l.photo)}<div class="tt"><span class="lid">Lesson ${l.id}</span><b>${l.title}</b><small class="ar">${l.ar}</small></div>
      <div class="st">${ring(p,'sm')}${b!=null?starRow(stars(b)):''}</div></a>`;}).join('')}
    <a class="gr-lcard fun c${n}" href="#grammar/u${n}/fun">${scene(['game_die','party_popper','confetti_ball'],'sm')}<div class="tt"><span class="lid">Fun Zone</span><b>${noE(u.fun.title)}</b><small class="ar">لعبة الوحدة</small></div><div class="st">${s.fun?ic('check_mark_button','md'):ic('play_button','md')}</div></a>
    <a class="gr-lcard test c${n}" href="#grammar/u${n}/test">${scene(['chequered_flag','memo','sports_medal'],'sm')}<div class="tt"><span class="lid">Review Test</span><b>Unit ${n} Review Test</b><small class="ar">النجاح من ${u.test.pass}% ويفتحلك الوحدة اللي بعدها</small></div><div class="st">${s.test!=null?`<b class="pc">${s.test}%</b>${starRow(stars(s.test))}`:ic('locked_with_key','md')}</div></a>
   </div>`);
}

/* ================= LESSON ================= */
let L=null,LN=0,ST='story';
function vLesson(n,id,st){
  const u=GU[n];const l=u&&u.lessons.find(x=>x.id===id);if(!l)return vUnit(n);
  if(!unitOpen(n))return vCourse();
  L=l;LN=n;ST=st&&STATIONS.some(s=>s[0]===st)?st:(STATIONS.find(s=>!lp(id).st[s[0]])||STATIONS[0])[0];
  page(`${back('grammar/u'+n,'Unit '+n)}
   <section class="gr-lhero c${n}">${scene(l.art,'big',l.photo)}<div class="tx"><span class="lid">Lesson ${l.id}</span><h1>${l.title}</h1><p class="ar">${l.ar}</p></div><span id="lring">${ring(lessonPct(l.id),'w')}</span></section>
   <div class="gr-chatty"><img src="img/chatty.png" alt=""><div class="bub"><b>${T(l.hook[0])}</b> ${spk(l.hook[0])}<span class="ar">${l.hook[1]}</span></div></div>
   <nav class="gr-tiles" id="grTiles"></nav><section id="gst" class="gr-st"></section>`);
  refreshTiles();showSt(ST,true);
}
function refreshTiles(){const el=$('#grTiles');if(!el||!L)return;const p=lp(L.id).st;
  el.innerHTML=STATIONS.map(([k,icn,en,ar])=>`<button class="gr-tile ${k===ST?'cur':''} ${p[k]?'done':''}" data-st="${k}"><span class="tic">${ic(icn)}</span><b>${en}</b><small class="ar">${ar}</small>${p[k]?`<i>${ic('check_mark_button')}</i>`:''}</button>`).join('');
  el.querySelectorAll('.gr-tile').forEach(b=>b.onclick=()=>showSt(b.dataset.st));const r=$('#lring');if(r)r.innerHTML=ring(lessonPct(L.id),'w');}
function nextBtn(k){const i=STATIONS.findIndex(s=>s[0]===k);const nx=STATIONS[i+1];
  return nx?`<div class="gr-next"><button class="btn b-g gr-go" data-next="${nx[0]}">التالي: ${nx[3]} ${ic(nx[1],'sm')}</button></div>`:`<div class="gr-next"><button class="btn b-g gr-go" onclick="go('grammar/u${LN}')">رجوع للوحدة</button></div>`;}
function showSt(k,first){
  ST=k;refreshTiles();try{stopAll();}catch(e){}
  const box=$('#gst');const s=STATIONS.find(x=>x[0]===k);
  box.innerHTML=`<h2 class="gr-sth">${ic(s[1])} ${s[2]} <small class="ar">· ${s[3]}</small></h2><div id="gbody" class="gr-in"></div>`;
  ({story:stStory,learn:stLearn,play:stPlay,form:stForm,tricks:stTricks,oops:stOops,talk:stTalk,check:stCheck})[k]($('#gbody'));
  bindNext(box);
  if(!first)box.scrollIntoView({behavior:'smooth',block:'start'});
}
function bindNext(box){box.querySelectorAll('[data-next]').forEach(b=>b.onclick=()=>{if(['learn','form'].includes(ST))mark(L.id,ST);showSt(b.dataset.next);});}

/* ---- 1 story ---- */
function stStory(b){const s=L.story;
  b.innerHTML=`<div class="gr-card gr-story">${scene(s.art,'wide',s.photo)}<div class="hd"><b>${esc(s.title)}</b>${spk(s.text.replace(/\*/g,''))}</div><p class="en">${tx(s.text)}</p><p class="ar note">${ic('light_bulb','sm')} ${s.ar}</p></div>
   <h3 class="gr-h3">${ic('thinking_face')} <span class="ar">فهمت القصة؟</span></h3><div id="sq"></div>`;
  miniQuiz($('#sq'),s.qs,()=>{mark(L.id,'story');$('#sq').insertAdjacentHTML('beforeend',nextBtn('story'));bindNext(b);});}

/* ---- 2 learn ---- */
function stLearn(b){const g=L.learn;
  b.innerHTML=g.cards.map((c,i)=>`<div class="gr-card gr-rule"><span class="n">${i+1}</span><p class="en">${tx(c[0])} ${spk(c[0])}</p><p class="ar">${c[1]}</p></div>`).join('')+
   (g.table?`<div class="gr-tbl"><table><thead><tr>${g.table.h.map(h=>`<th>${esc(noE(h))}</th>`).join('')}</tr></thead><tbody>${g.table.r.map(r=>`<tr>${r.map(c=>`<td>${esc(noE(c))}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`:'')+nextBtn('learn');}

/* ---- 3 play (widgets) ---- */
function stPlay(b){const w=L.play;
  b.innerHTML=`<div class="gr-card gr-play"><div class="hd"><b>${ic('video_game','md')} ${noE(w.title)}</b></div><p class="ar note">${w.ar}</p><div id="gw"></div></div><div id="gwn"></div>`;
  const done=()=>{mark(L.id,'play');confetti();$('#gwn').innerHTML=nextBtn('play');bindNext(b);};
  ({tag:wTag,train:wTrain,sort:wSort,switch:wSwitch,pick:wPick})[w.type]($('#gw'),w,done);}
const bad=btn=>{sfx(false);btn.classList.add('shake');setTimeout(()=>btn.classList.remove('shake'),400);};
function wTag(el,w,done){let i=0,j=0,found=[];
  const draw=()=>{const it=w.items[i];const toks=it.s.split(' ');const ask=it.ask[j];
    el.innerHTML=`<div class="gr-prog"><i style="width:${i/w.items.length*100}%"></i></div>
     <div class="gr-ask">${ask?`${ic('magnifying_glass_tilted_right','md')} Find the <b style="color:${TAGC[ask]}">${w.tags[ask].toUpperCase()}</b>`:`${ic('check_mark_button','md')} <span class="ar">كل كلمة ووظيفتها:</span>`}</div>
     <div class="gr-toks">${toks.map((t,k)=>{const g=it.g[k];const shown=!ask||found.includes(k);return `<button class="gr-tok ${shown&&g?'tg':''}" data-k="${k}" ${shown&&g?`style="--c:${TAGC[g]}"`:''} ${!g?'disabled':''}>${esc(t)}${shown&&g?`<small>${w.tags[g]}</small>`:''}</button>`;}).join('')}</div>
     ${ask?'':`<div class="gr-next"><button class="btn b-lime" id="tgn">${i<w.items.length-1?'الجملة اللي بعدها':'خلصت!'}</button></div>`}`;
    el.querySelectorAll('.gr-tok').forEach(btn=>btn.onclick=()=>{const k=+btn.dataset.k;if(!ask){sp(toks[k]);return;}
      if(it.g[k]===ask){sfx(true);addXP(5,btn);found.push(k);j++;if(j>=it.ask.length){found=[];sp(it.s.replace(/ \./,'.'));}draw();}else bad(btn);});
    const n=$('#tgn');if(n)n.onclick=()=>{i++;j=0;found=[];if(i<w.items.length)draw();else{el.innerHTML=`<div class="gr-win">${ic('detective','lg')}<b>Super detective!</b><span class="ar">خلصت كل الجمل.</span></div>`;done();}};};
  draw();}
function wTrain(el,w,done){let i=0;const end=w.end||'.';
  const draw=()=>{const it=w.items[i];let pos=0;const chips=shuf(it.map((c,k)=>k));
    el.innerHTML=`<div class="gr-prog"><i style="width:${i/w.items.length*100}%"></i></div>
     <div class="gr-train"><span class="eng">${ic('railway_car')}</span>${w.cars.map((c,k)=>`<div class="car" data-c="${k}"><span class="lb">${c}</span><span class="v"></span></div>`).join('')}</div>
     <div class="gr-chips">${chips.map(k=>`<button class="gr-chip" data-k="${k}">${esc(it[k][0])}</button>`).join('')}</div><div id="trm"></div>`;
    el.querySelectorAll('.gr-chip').forEach(btn=>btn.onclick=()=>{const k=+btn.dataset.k;
      if(it[k][1]===w.cars[pos]){sfx(true);const car=el.querySelector(`.car[data-c="${pos}"]`);car.classList.add('in');car.querySelector('.v').textContent=it[k][0];btn.remove();pos++;
        if(pos===w.cars.length){const sen=it.map(c=>c[0]).join(' ')+end;addXP(10,el.querySelector('.gr-train'));sp(sen);el.querySelector('.gr-train').classList.add('go');
          $('#trm').innerHTML=`<div class="gr-win">${T(sen)} ${spk(sen)}</div><div class="gr-next"><button class="btn b-lime" id="trn">${i<w.items.length-1?'القطر اللي بعده':'خلصت!'}</button></div>`;
          $('#trn').onclick=()=>{i++;if(i<w.items.length)draw();else{el.innerHTML=`<div class="gr-win">${ic('railway_car','lg')}<b>All aboard!</b><span class="ar">كل القطورات مشيت صح.</span></div>`;done();}};}}
      else{bad(btn);toast('الجزء ده مش مكانه دلوقتي — دوّر على '+w.cars[pos]);}});};
  draw();}
function wSort(el,w,done){const items=shuf(w.items);let i=0;const got={};w.bins.forEach(b=>got[b[0]]=[]);
  const draw=()=>{const it=items[i];
    el.innerHTML=`<div class="gr-prog"><i style="width:${i/items.length*100}%"></i></div>
     ${it?`<div class="gr-sortw"><button class="gr-word" data-say="${esc(it[0])}" data-g="f">${esc(it[0])} ${ic('speaker_high_volume','sm')}</button></div>`:`<div class="gr-win">${ic('party_popper','lg')}<b>Perfect sorting!</b></div>`}
     <div class="gr-bins n${w.bins.length}">${w.bins.map(b=>`<button class="gr-bin" data-b="${b[0]}" ${it?'':'disabled'}><b>${noE(b[1])}</b><small class="ar">${b[2]}</small><div class="ws">${got[b[0]].map(x=>`<span>${esc(x)}</span>`).join('')}</div></button>`).join('')}</div>`;
    if(it)sp(it[0]);
    el.querySelectorAll('.gr-bin').forEach(btn=>btn.onclick=()=>{if(btn.dataset.b===it[1]){sfx(true);addXP(5,btn);got[it[1]].push(it[0]);i++;draw();if(i>=items.length)done();}else bad(btn);});};
  draw();}
function wSwitch(el,w,done){const seen=new Set();
  const draw=r=>{el.innerHTML=`<div class="gr-chips">${w.rows.map((x,k)=>`<button class="gr-chip ${k===r?'on':''}" data-r="${k}">${x[0]}</button>`).join('')}</div>
    ${r==null?`<p class="ar note" style="text-align:center">${ic('backhand_index_pointing_up','sm')} اختار ضمير</p>`:`<div class="gr-forms">${w.cols.map((c,k)=>`<div class="f f${k}"><small>${c}</small><b>${w.rows[r][k]}</b></div>`).join('')}</div>
     <div class="gr-card gr-rule"><p class="en">${T(w.rows[r][5])} ${spk(w.rows[r][5])}</p></div>`}`;
    el.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{const k=+b.dataset.r;seen.add(k);draw(k);sp(w.rows[k][5]);if(seen.size===4)done();});};
  draw(null);}
function wPick(el,w,done){const items=shuf(w.items);let i=0,combo=0;
  const draw=()=>{const it=items[i];const ord=shuf(it.o.map((x,k)=>k));
    el.innerHTML=`<div class="gr-prog"><i style="width:${i/items.length*100}%"></i></div>${combo>1?`<div class="gr-combo">${ic('fire','sm')} ${combo} in a row!</div>`:''}
     <div class="gr-pickq">${esc(it.s).replace('___','<span class="gr-blank">?</span>')}</div><div class="gr-chips">${ord.map(k=>`<button class="gr-chip" data-k="${k}">${esc(it.o[k])}</button>`).join('')}</div>`;
    el.querySelectorAll('.gr-chip').forEach(btn=>btn.onclick=()=>{if(+btn.dataset.k===it.a){sfx(true);combo++;addXP(5,btn);btn.classList.add('ok');sp(it.s.replace('___',it.o[it.a]));i++;setTimeout(()=>{if(i<items.length)draw();else{el.innerHTML=`<div class="gr-win">${ic('high_voltage','lg')}<b>Tag master!</b></div>`;done();}},900);}else{combo=0;bad(btn);btn.classList.add('bad');btn.disabled=true;}});};
  draw();}

/* ---- 4 form & uses ---- */
function stForm(b){
  b.innerHTML=`<h3 class="gr-h3">${ic('puzzle_piece')} Form in Detail <small class="ar">· التكوين بالتفصيل</small></h3>${L.form.map(f=>`<div class="gr-card gr-rule"><p class="en">${tx(f[0])}</p><p class="ar">${f[1]}</p></div>`).join('')}
   <h3 class="gr-h3">${ic('round_pushpin')} Uses <small class="ar">· الاستخدامات</small></h3><div class="gr-uses">${L.uses.map((u,i)=>`<div class="gr-use"><span class="n">${i+1}</span><b>${esc(u.t)}</b><p class="ar">${u.ar}</p>${u.ex.map(e=>`<div class="gx">${T(e)} ${spk(e)}</div>`).join('')}</div>`).join('')}</div>
   <h3 class="gr-h3">${ic('speech_balloon')} Examples <small class="ar">· أمثلة</small></h3><div class="gr-card">${L.examples.map(e=>`<div class="gr-exr"><div class="en">${T(e[0])} ${spk(e[0])}</div><div class="ar">${e[1]}</div></div>`).join('')}</div>
   <h3 class="gr-h3">${ic('warning')} Don't Confuse! <small class="ar">· متلخبطش بين</small></h3>${L.confuse.map(c=>`<div class="gr-vs"><div>${T(c[0])}</div><span>VS</span><div>${T(c[1])}</div><p class="ar">${c[2]}</p></div>`).join('')}
   <details class="gr-more"><summary>${ic('rocket','sm')} Going Further (B2+) <small class="ar">· للمستوى المتقدم</small></summary>${L.further.map(f=>`<div class="gr-rule"><p class="en">${tx(f[0])}</p><p class="ar">${f[1]}</p></div>`).join('')}</details>`+nextBtn('form');}

/* ---- 5 tricks ---- */
function stTricks(b){const flipped=new Set();
  b.innerHTML=`<p class="ar note">${ic('backhand_index_pointing_up','sm')} دوس على الكارت عشان تقلبه — والتكة بتتحفظ أوتوماتيك في كشكول التكات بتاعك.</p>
   <div class="gr-flips">${L.tricks.map((t,i)=>`<button class="gr-flip" data-i="${i}"><div class="fr">${ic('glowing_star','md')}<p>${tx(t[0])}</p><small class="ar">اقلب الكارت</small></div><div class="bk ar">${ic('light_bulb','md')}<p>${t[1]}</p></div></button>`).join('')}</div><div id="tkn"></div>`;
  b.querySelectorAll('.gr-flip').forEach(c=>c.onclick=()=>{c.classList.toggle('on');const i=+c.dataset.i;if(!flipped.has(i)){flipped.add(i);sfx(true);
    const g=gp();g.nb=g.nb||[];const key=L.id+':'+i;if(!g.nb.includes(key)){g.nb.push(key);save();}
    if(flipped.size===L.tricks.length){mark(L.id,'tricks');$('#tkn').innerHTML=`<div class="gr-win">${ic('notebook_with_decorative_cover','lg')}<b class="ar">اتحفظوا في الكشكول!</b></div>`+nextBtn('tricks');bindNext(b);}}});}

/* ---- 6 oops ---- */
const avatar=(k,cls)=>`<span class="gr-av ${cls||''} ${k}">${ic(SPK[k][2])}</span>`;
function stOops(b){let i=0;
  const draw=()=>{const o=L.oops[i];
    b.innerHTML=`<div class="gr-prog"><i style="width:${i/L.oops.length*100}%"></i></div>
     <div class="gr-chat"><div class="row J">${avatar('J')}<div class="msg J"><span class="who">Jack</span><p class="wrong">${esc(o.w)}</p>${spk(o.w,'m')}</div></div></div>
     <p class="ar note">${ic('face_with_peeking_eye','sm')} جاك غلط! اختار الجملة الصح عشان تصلّحله:</p><div class="gr-opts" id="oo"></div><div id="ores"></div>`;
    sp(o.w,'m');
    const opts=shuf(o.o.map((x,k)=>k));$('#oo').innerHTML=opts.map(k=>`<button class="gr-opt" data-k="${k}">${esc(o.o[k])}</button>`).join('');
    b.querySelectorAll('.gr-opt').forEach(btn=>btn.onclick=()=>{const k=+btn.dataset.k;if(k===o.a){sfx(true);addXP(10,btn);btn.classList.add('ok');b.querySelectorAll('.gr-opt').forEach(x=>x.disabled=true);
        $('#ores').innerHTML=`<div class="gr-chat"><div class="row L"><div class="msg L"><span class="who">Linda</span><p>${esc(o.o[o.a])}</p>${spk(o.o[o.a],'f')}<small class="ar">${o.ar}</small></div>${avatar('L')}</div></div>
         <div class="gr-next"><button class="btn b-lime" id="on">${i<L.oops.length-1?'غلطة جاك اللي بعدها':'خلصت!'}</button></div>`;sp(o.o[o.a],'f');
        $('#on').onclick=()=>{i++;if(i<L.oops.length)draw();else{mark(L.id,'oops');b.innerHTML=`<div class="gr-win">${ic('hugging_face','lg')}<b>Thanks!</b><span class="ar">جاك اتعلم منك النهارده.</span></div>`+nextBtn('oops');bindNext(b);}};}
      else{bad(btn);btn.classList.add('bad');btn.disabled=true;}});};
  draw();}

/* ---- 7 talk ---- */
function stTalk(b){const t=L.talk;
  b.innerHTML=`<div class="gr-card"><div class="hd"><b>${esc(t.title)}</b><button class="btn b-g sm" id="tplay">${ic('play_button','sm')} شغّل المحادثة</button></div>
   <div class="gr-chat">${t.lines.map((l,i)=>`<div class="row ${l[0]}" data-i="${i}">${l[0]!=='L'?avatar(l[0]):''}<div class="msg ${l[0]}"><span class="who">${SPK[l[0]][0]}</span><p>${tx(l[1])}</p>${spk(l[1].replace(/\[|\]/g,''),SPK[l[0]][1])}</div>${l[0]==='L'?avatar('L'):''}</div>`).join('')}</div>
   <p class="ar note">${ic('light_bulb','sm')} ركّز على الكلمات الملوّنة — فيها جرامر الدرس.</p></div>
   <div class="gr-card gr-role"><div class="hd"><b>${ic('performing_arts','md')} Your turn: You are Jack!</b></div><p class="ar note">دلوقتي انت جاك — كمّل كلامه بالكلمة الصح.</p><div id="rp"></div></div><div id="tkn2"></div>`;
  $('#tplay').onclick=()=>{let i=0;const run=()=>{b.querySelectorAll('.gr-chat .row').forEach(m=>m.classList.remove('now'));if(i>=t.lines.length)return;const m=b.querySelector(`.row[data-i="${i}"]`);m.classList.add('now');m.scrollIntoView({block:'nearest',behavior:'smooth'});
    try{stopAll();say(t.lines[i][1].replace(/\[|\]/g,''),{g:SPK[t.lines[i][0]][1],onend:()=>{i++;setTimeout(run,250);}});}catch(e){}};run();};
  const pool=[...new Set(t.lines.flatMap(l=>[...l[1].matchAll(/\[([^\]]+)\]/g)].map(m=>m[1])))];
  const gaps=[];t.lines.forEach((l,i)=>{if(l[0]==='J'){[...l[1].matchAll(/\[([^\]]+)\]/g)].forEach(m=>gaps.push([i,m[1]]));}});
  let g=0;const rp=$('#rp');
  const draw=()=>{if(g>=gaps.length){mark(L.id,'talk');rp.innerHTML=`<div class="gr-win">${ic('performing_arts','lg')}<b>Great acting!</b><span class="ar">انت جاك أحسن من جاك</span></div>`;$('#tkn2').innerHTML=nextBtn('talk');bindNext(b);return;}
    const [li,ans]=gaps[g];const line=t.lines[li][1];const occ=gaps.slice(0,g).filter(x=>x[0]===li).length;let c=0;
    const shown=esc(line).replace(/\[([^\]]+)\]/g,(m,w)=>{const k=c++;return k<occ?`<b class="hl">${w}</b>`:k===occ?'<span class="gr-blank">?</span>':'<span class="gr-blank">…</span>';});
    const prev=li>0?t.lines[li-1]:null;
    const opts=shuf([ans,...shuf(pool.filter(x=>x!==ans)).slice(0,2)]);
    rp.innerHTML=`${prev?`<div class="gr-chat"><div class="row ${prev[0]}">${prev[0]!=='L'?avatar(prev[0]):''}<div class="msg ${prev[0]}"><span class="who">${SPK[prev[0]][0]}</span><p>${tx(prev[1])}</p></div>${prev[0]==='L'?avatar('L'):''}</div></div>`:''}
     <div class="gr-chat"><div class="row J">${avatar('J','me')}<div class="msg J me"><span class="who">You (Jack)</span><p>${shown}</p></div></div></div><div class="gr-opts">${opts.map(o=>`<button class="gr-opt" data-o="${esc(o)}">${esc(o)}</button>`).join('')}</div>`;
    rp.querySelectorAll('.gr-opt').forEach(btn=>btn.onclick=()=>{if(btn.dataset.o===ans){sfx(true);addXP(5,btn);btn.classList.add('ok');sp(line.replace(/\[|\]/g,''),'m');g++;setTimeout(draw,900);}else{bad(btn);btn.classList.add('bad');btn.disabled=true;}});};
  draw();}

/* ---- 8 lesson check ---- */
function pickCheck(q,n){const by={};q.forEach(x=>(by[x.k||'_']=by[x.k||'_']||[]).push(x));let out=[];
  Object.keys(by).forEach(k=>out.push(...shuf(by[k]).slice(0,2)));const rest=shuf(q.filter(x=>!out.includes(x)));out=out.concat(rest.slice(0,Math.max(0,n-out.length)));return shuf(out).slice(0,n);}
function stCheck(b){const best=lp(L.id).best;
  b.innerHTML=`<div class="gr-start">${scene(['trophy','sports_medal','glowing_star'],'wide')}<h3>Lesson ${L.id} Check</h3><p class="ar">١٢ سؤال متنوعين من تدريبات الكتاب — كل مرة أسئلة مختلفة. النجاح من ٧٠٪.</p>${best!=null?`<p class="ar">أحسن نتيجة: <b>${best}%</b></p>${starRow(stars(best))}`:''}<button class="btn b-g gr-go" id="cgo">ابدأ التحدي ${ic('rocket','sm')}</button></div>`;
  $('#cgo').onclick=()=>runQuiz(b,pickCheck(L.quiz,12),(sc,tot)=>{const p=Math.round(sc/tot*100);const lpx=lp(L.id);if(lpx.best==null||p>lpx.best)lpx.best=p;if(p>=70){mark(L.id,'check');confetti();}else save();
    const e=L.end;
    b.innerHTML=resultBox(p,tot,sc,70)+`<div class="gr-card gr-speak"><div class="hd"><b>${ic('speaking_head','md')} Speaking Challenge <small class="ar">· تحدي الكلام</small></b></div>${L.speak.map(s=>`<p class="en">• ${T(s)} ${spk(s)}</p>`).join('')}<p class="ar note">قولها بصوت عالي لنفسك أو مع صاحبك.</p></div>
     <div class="gr-card gr-end">${ic(/RIDDLE/.test(e[0])?'red_question_mark':/TIP/.test(e[0])?'memo':/FACT/.test(e[0])?'globe_showing_europeafrica':'flexed_biceps','md')}<b>${noE(e[0])}</b><p class="en">${T(e[1])}</p><p class="ar">${e[2]}</p>${e[3]?`<details><summary class="ar">اعرف الإجابة</summary><b>${esc(e[3])}</b></details>`:''}</div>
     <div class="gr-next"><button class="btn b-soft" id="cagain">${ic('counterclockwise_arrows_button','sm')} جرّب أسئلة تانية</button><button class="btn b-g" onclick="go('grammar/u${LN}')">رجوع للوحدة</button></div>`;
    $('#cagain').onclick=()=>stCheck(b);});}
function resultBox(p,tot,sc,pass){const ok=p>=pass;return `<div class="gr-result ${ok?'ok':'no'}">${ic(ok?'trophy':'flexed_biceps','xl')}${starRow(stars(p),'big')}<b>${p}%</b><span>${sc} / ${tot}</span><p class="ar">${ok?'برافو! نجحت.':'قربت! راجع الدرس وجرّب تاني — النجاح من '+pass+'٪.'}</p></div>`;}

/* ================= QUIZ RUNNER ================= */
function miniQuiz(el,qs,onDone){let i=0;
  const draw=()=>{if(i>=qs.length){onDone();return;}const host=document.createElement('div');el.appendChild(host);renderQ(host,qs[i],()=>{i++;draw();},true);};
  draw();}
function runQuiz(el,qs,onDone){let i=0,sc=0,combo=0;const log=[];
  const draw=()=>{if(i>=qs.length){onDone(sc,qs.length,log);return;}
    el.innerHTML=`<div class="gr-qtop"><span>${i+1}/${qs.length}</span><div class="gr-prog"><i style="width:${i/qs.length*100}%"></i></div>${combo>1?`<span class="gr-combo">${ic('fire','sm')}${combo}</span>`:`<span>${ic('check_mark_button','sm')}${sc}</span>`}</div><div id="qh"></div>`;
    renderQ($('#qh'),qs[i],(ok,your,right)=>{log.push({q:String(qs[i].q||(qs[i].w?'Order: '+qs[i].w:'')).replace(/\*/g,''),your:your,right:right,ok:ok});if(ok){sc++;combo++;}else combo=0;i++;draw();});};
  draw();}
const KLAB={A:'أكمل',B:'رتّب الكلمات',C:'طلّع الغلطة',D:'أعد الكتابة',E:'اختار الإجابة الصح'};
function renderQ(h,q,next,mini){
  const lab=q.t==='fix'?['face_with_peeking_eye','طلّع الغلطة واختار الجملة الصح']:q.t==='order'?['puzzle_piece','رتّب الكلمات وكوّن جملة']:q.t==='gap'?['writing_hand','اكتب الإجابة']:q.t==='bank'?['backhand_index_pointing_up','اختار الكلمة الصح']:['bullseye',KLAB[q.k]||'اختار الإجابة الصح'];
  h.innerHTML=`<div class="gr-q ${mini?'mini':''}"><small class="lab">${ic(lab[0],'sm')}<span class="ar">${lab[1]}</span></small><div class="qq ${q.t==='fix'?'wrong':''}">${tx(q.q||'')}</div><div class="qa"></div><div class="qf"></div></div>`;
  const qa=h.querySelector('.qa'),qf=h.querySelector('.qf');let answered=false;
  const finish=(ok,right,your)=>{if(answered)return;answered=true;sfx(ok);if(ok)addXP(XP_Q,qa);
    qf.innerHTML=`<div class="gr-fb ${ok?'ok':'no'}">${ic(ok?'check_mark_button':'light_bulb','sm')}<div><b>${ok?'صح!':'الإجابة الصح:'}</b>${ok?'':` <span class="en">${esc(right)}</span>`}${q.why?`<p class="ar">${q.why}</p>`:''}</div></div><div class="gr-next"><button class="btn ${mini?'b-soft':'b-g gr-go'}">${mini?'السؤال اللي بعده':'التالي'}</button></div>`;
    const nb=qf.querySelector('button');nb.onclick=()=>{if(mini)nb.parentNode.remove();next(ok,your,right);};};
  if(q.t==='mcq'||q.t==='fix'){const ord=shuf(q.o.map((x,k)=>k));
    qa.innerHTML=`<div class="gr-opts">${ord.map((k,n)=>`<button class="gr-opt" data-k="${k}"><span class="ltr">${'ABC'[n]||''}</span>${esc(q.o[k])}</button>`).join('')}</div>`;
    qa.querySelectorAll('.gr-opt').forEach(b=>b.onclick=()=>{if(answered)return;const k=+b.dataset.k;const ok=k===q.a;b.classList.add(ok?'ok':'bad');if(!ok)qa.querySelector(`[data-k="${q.a}"]`).classList.add('ok');qa.querySelectorAll('.gr-opt').forEach(x=>x.disabled=true);finish(ok,q.o[q.a],q.o[k]);});}
  else if(q.t==='bank'){
    qa.innerHTML=`<div class="gr-chips">${q.bank.map(w=>`<button class="gr-chip" data-w="${esc(w)}">${esc(w)}</button>`).join('')}</div>`;
    qa.querySelectorAll('.gr-chip').forEach(b=>b.onclick=()=>{if(answered)return;const ok=nrm(b.dataset.w)===nrm(q.a);b.classList.add(ok?'ok':'bad');if(!ok)qa.querySelectorAll('.gr-chip').forEach(x=>{if(nrm(x.dataset.w)===nrm(q.a))x.classList.add('ok');});qa.querySelectorAll('.gr-chip').forEach(x=>x.disabled=true);finish(ok,q.a,b.dataset.w);});}
  else if(q.t==='gap'){
    qa.innerHTML=`<form class="gr-gap"><input class="inp" dir="ltr" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Type here…"><button class="btn b-g">Check</button></form>`;
    const f=qa.querySelector('form'),inp=f.querySelector('input');
    f.onsubmit=e=>{e.preventDefault();if(answered||!inp.value.trim())return;const ok=q.a.some(a=>nrm(a)===nrm(inp.value));inp.classList.add(ok?'ok':'bad');inp.disabled=true;finish(ok,q.a[0],inp.value.trim());};}
  else if(q.t==='order'){const words=q.w.split(' / ');const pick=[];const pool=shuf(words.map((w,k)=>k));
    const draw=()=>{qa.innerHTML=`<div class="gr-line">${pick.map((k,p)=>`<button class="gr-chip on" data-p="${p}">${esc(words[k])}</button>`).join('')||'<span class="ph ar">دوس على الكلمات بالترتيب…</span>'}</div>
      <div class="gr-chips">${pool.filter(k=>!pick.includes(k)).map(k=>`<button class="gr-chip" data-k="${k}">${esc(words[k])}</button>`).join('')}</div>
      ${pick.length===words.length?`<div class="gr-next"><button class="btn b-g" id="ochk">Check</button></div>`:''}`;
      qa.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{pick.push(+b.dataset.k);draw();});
      qa.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{pick.splice(+b.dataset.p,1);draw();});
      const c=qa.querySelector('#ochk');if(c)c.onclick=()=>{const s=pick.map(k=>words[k]).join(' ');const ok=nrm(s)===nrm(q.a);
        qa.querySelector('.gr-line').classList.add(ok?'ok':'bad');c.remove();qa.querySelectorAll('button').forEach(x=>x.disabled=true);finish(ok,q.a,s);if(ok)sp(q.a);};};
    draw();}
}

/* ================= FUN ZONE ================= */
function vFun(n){const u=GU[n];if(!u||!unitOpen(n))return vCourse();const f=u.fun;
  page(`${back('grammar/u'+n,'Unit '+n)}<section class="gr-lhero c${n}">${scene(['game_die','party_popper','confetti_ball'],'big')}<div class="tx"><span class="lid">Fun Zone</span><h1>${noE(f.title)}</h1><p class="ar">${f.ar}</p></div></section><section id="fz"></section>`);
  ({bingo:fBingo,interview:fInterview,board:fBoard,truths:fTruths,mission:fMission})[f.type]($('#fz'),f,n);}
function funWin(el,n,msg){uState(n).fun=1;addXP(50);save();confetti();
  el.insertAdjacentHTML('beforeend',`<div class="gr-result ok">${ic('party_popper','xl')}<b>${msg[0]}</b><p class="ar">${msg[1]}</p></div><div class="gr-next"><button class="btn b-soft" onclick="GRAMMAR.view('u${n}/fun')">${ic('counterclockwise_arrows_button','sm')} العب تاني</button><button class="btn b-g" onclick="go('grammar/u${n}')">رجوع للوحدة</button></div>`);}
function fBingo(el,f,n){const marked=new Set([15]);let queue=shuf(f.words),cur=null,taps=0,won=false;
  el.innerHTML=`<div class="gr-bcall"><span class="ar">الكلمة:</span><button class="gr-word" id="bw">…</button><button class="btn b-soft sm" id="bskip">Skip</button></div><div class="gr-bingo" id="bg"></div><div id="bres"></div>`;
  const lines=[[0,1,2,3],[4,5,6,7],[8,9,10,11],[12,13,14,15],[0,4,8,12],[1,5,9,13],[2,6,10,14],[3,7,11,15],[0,5,10,15],[3,6,9,12]];
  const draw=()=>{$('#bg').innerHTML=f.cells.map((c,k)=>`<button class="cell ${marked.has(k)?'on':''}" data-k="${k}">${k===15?ic('glowing_star','md')+'<span>FREE</span>':esc(noE(c))}</button>`).join('');
    $$('#bg .cell').forEach(b=>b.onclick=()=>{if(won||!cur)return;const k=+b.dataset.k;taps++;
      if(!marked.has(k)&&cur[1].includes(f.cells[k])){marked.add(k);sfx(true);addXP(5,b);draw();
        if(lines.some(l=>l.every(x=>marked.has(x)))){won=true;sp('Bingo!');funWin($('#bres'),n,['BINGO!','برافو! كمّلت خط كامل في '+taps+' محاولة.']);return;}call();}
      else bad(b);});};
  const call=()=>{let tries=0;do{if(!queue.length)queue=shuf(f.words);cur=queue.shift();tries++;}while(cur[1].every(c=>marked.has(f.cells.indexOf(c)))&&tries<60);
    $('#bw').innerHTML=esc(cur[0])+' '+ic('speaker_high_volume','sm');sp(cur[0]);};
  $('#bw').onclick=()=>cur&&sp(cur[0]);$('#bskip').onclick=()=>{if(!won)call();};
  draw();call();}
function fInterview(el,f,n){const done={};let miss=0;const ppl=shuf(f.people);
  const draw=()=>{el.innerHTML=`<h3 class="gr-h3">${ic('magnifying_glass_tilted_right')} Find someone who…</h3><div class="gr-iv">${f.cells.map((c,k)=>`<button class="gr-ivc ${done[k]!=null?'on':''}" data-k="${k}">${done[k]!=null?`${ic(ppl[k][1],'lg')}<b>${ppl[k][0]}</b>`:`${ic('red_question_mark','md')}`}<small>${esc(c.find.replace(/^…/,'…'))}</small></button>`).join('')}</div><div id="ivq"></div><div id="ivr"></div>`;
    el.querySelectorAll('.gr-ivc:not(.on)').forEach(b=>b.onclick=()=>ask(+b.dataset.k));};
  const ask=k=>{const c=f.cells[k];const ord=shuf(c.o.map((x,i)=>i));const box=$('#ivq');
    box.innerHTML=`<div class="gr-card gr-ivbox"><div class="hd"><b>Find someone who ${esc(c.find.replace(/^…/,''))}</b></div><p class="ar note">اختار السؤال الصح عشان تسأل بيه زمايلك:</p><div class="gr-opts">${ord.map(i=>`<button class="gr-opt" data-i="${i}">${esc(c.o[i])}</button>`).join('')}</div></div>`;
    box.scrollIntoView({behavior:'smooth',block:'center'});
    box.querySelectorAll('.gr-opt').forEach(b=>b.onclick=()=>{if(+b.dataset.i===c.a){sfx(true);addXP(10,b);sp(c.o[c.a],'m');done[k]=1;const p=ppl[k];
        box.innerHTML=`<div class="gr-chat"><div class="row J">${avatar('J')}<div class="msg J"><span class="who">You</span><p>${esc(c.o[c.a])}</p></div></div><div class="row L"><div class="msg L"><span class="who">${p[0]}</span><p>${esc(c.ans)}</p>${spk(c.ans,'f')}</div><span class="gr-av">${ic(p[1])}</span></div></div>`;
        setTimeout(()=>sp(c.ans,'f'),1400);
        setTimeout(()=>{draw();if(Object.keys(done).length===f.cells.length)funWin($('#ivr'),n,['Interview complete!','لقيت كل الناس بـ '+miss+' غلطة بس!']);},2600);}
      else{miss++;bad(b);b.classList.add('bad');b.disabled=true;}});};
  draw();}

/* board race (also snakes & ladders): roll, move, answer the square's question; wrong = go back */
function fBoard(el,f,n){const S=f.squares,last=S.length-1;let pos=0,rolls=0,miss=0,busy=false,won=false;
  el.innerHTML=`<div class="c${n}"><div class="gr-bhud"><div class="gr-die" id="bdie">?</div><button class="btn b-g gr-go" id="broll">${ic('game_die','sm')} ارمي الزهر</button><div class="gr-bst"><b id="bpos">1</b><small class="ar">من ${S.length}</small></div></div>
   <div class="gr-boardg" id="bgrid"></div><div id="bq"></div><div id="bres"></div></div>`;
  const kind=s=>s.jump>0?'ladder':s.jump<0?'snake':s.back?'back':s.free?'free':'';
  const draw=()=>{$('#bgrid').innerHTML=S.map((s,k)=>{const kd=kind(s);return `<div class="sq ${k===pos?'me':''} ${k<pos?'past':''} ${kd} ${k===last?'fin':''}" data-k="${k}"><span class="no">${k+1}</span>${kd==='ladder'?ic('ladder','sm'):kd==='snake'?ic('lizard','sm'):kd==='back'?ic('left_arrow','sm'):kd==='free'?ic('glowing_star','sm'):k===last?ic('chequered_flag','sm'):''}<small>${esc(noE(s.p))}</small>${k===pos?`<span class="tok">${ic('person_running')}</span>`:''}</div>`;}).join('');
    $('#bpos').textContent=pos+1;const me=$('#bgrid .sq.me');if(me)me.scrollIntoView({block:'nearest',behavior:'smooth'});};
  const ask=(from,then)=>{const s=S[pos];const box=$('#bq');
    if(!s.q){box.innerHTML='';then();return;}
    const ord=shuf(s.o.map((x,k)=>k));
    box.innerHTML=`<div class="gr-card gr-bqbox"><div class="hd"><b>${ic('round_pushpin','md')} Square ${pos+1}: ${esc(noE(s.p))}</b></div><div class="qq">${tx(s.q)}</div><div class="gr-opts">${ord.map(k=>`<button class="gr-opt" data-k="${k}">${esc(s.o[k])}</button>`).join('')}</div><div id="bfb"></div></div>`;
    box.scrollIntoView({behavior:'smooth',block:'nearest'});
    box.querySelectorAll('.gr-opt').forEach(b=>b.onclick=()=>{const k=+b.dataset.k;box.querySelectorAll('.gr-opt').forEach(x=>x.disabled=true);
      const jm=s.jump?Math.max(0,Math.min(last,pos+s.jump)):-1;
      if(k===s.a){sfx(true);addXP(5,b);b.classList.add('ok');sp(String(s.q).replace(/_{3,}/,s.o[s.a]));
        const okm=s.jump>0?'صح! السلّم هيطلّعك لمربع '+(jm+1):s.jump<0?'صح! نجيت من التعبان، خليك في مكانك.':'صح! خليك في مكانك.';
        $('#bfb').innerHTML=`<p class="ar note ok">${ic(s.jump>0?'ladder':'check_mark_button','sm')} ${okm}</p>`;setTimeout(()=>{if(s.jump>0){pos=jm;draw();}then();},s.jump>0?1500:1100);}
      else{miss++;bad(b);b.classList.add('bad');box.querySelector(`[data-k="${s.a}"]`).classList.add('ok');
        const to=s.jump<0?jm:s.jump>0?pos:from;const bm=s.jump<0?'التعبان نزّلك لمربع '+(to+1):s.jump>0?'مطلعتش السلّم، خليك هنا.':'هترجع لمربع '+(from+1);
        $('#bfb').innerHTML=`<p class="ar note">${ic('light_bulb','sm')} الإجابة الصح: <b class="en">${esc(s.o[s.a])}</b> — ${bm}.</p>`;
        setTimeout(()=>{pos=to;draw();then();},1900);}});};
  const land=from=>{const s=S[pos];
    if(s.jump&&s.q){ask(from,done);return;}
    if(s.back||s.jump){const to=Math.max(0,Math.min(last,pos+(s.jump||-s.back)));const msg=s.jump>0?'سلّم! اطلع لمربع '+(to+1):'ارجع لمربع '+(to+1);
      $('#bq').innerHTML=`<p class="ar note" style="text-align:center">${ic(s.jump>0?'ladder':'left_arrow','sm')} ${msg}</p>`;sfx(s.jump>0);
      setTimeout(()=>{pos=to;draw();if(S[pos].q&&!S[pos].back&&!S[pos].jump)ask(pos,done);else done();},1200);return;}
    if(s.free){$('#bq').innerHTML=`<p class="ar note" style="text-align:center">${ic('glowing_star','sm')} مربع راحة! ارمي تاني.</p>`;done();return;}
    ask(from,done);};
  const done=()=>{busy=false;if(pos===last&&!won){won=true;$('#bq').innerHTML='';sp('You win!');funWin($('#bres'),n,['You win!','وصلت للنهاية في '+rolls+' رمية و'+miss+' غلطة بس!']);$('#broll').disabled=true;}};
  $('#broll').onclick=()=>{if(busy||won)return;busy=true;rolls++;const d=$('#bdie');d.classList.add('roll');let t=0;
    const spin=setInterval(()=>{d.textContent=1+Math.floor(Math.random()*6);if(++t>8){clearInterval(spin);d.classList.remove('roll');const r=1+Math.floor(Math.random()*6);d.textContent=r;
      const from=pos;pos=Math.min(last,pos+r);draw();setTimeout(()=>land(from),500);}},70);};
  draw();}

/* two truths & a lie: find the sentence with the grammar mistake */
function fTruths(el,f,n){let i=0,miss=0;const R=f.rounds;
  const draw=()=>{const r=R[i];const ord=shuf(r.s.map((x,k)=>k));
    el.innerHTML=`<div class="c${n}"><div class="gr-prog"><i style="width:${i/R.length*100}%"></i></div>
     <div class="gr-tlhead"><span class="gr-av big">${ic(r.icon,'lg')}</span><div><b>${esc(r.who)}</b><small class="ar">قال ٣ جمل… واحدة منهم «كدبة» فيها غلطة. لاقيها!</small></div></div>
     <div class="gr-tls">${ord.map((k,j)=>`<div class="gr-tl" role="button" tabindex="0" data-k="${k}"><span class="n">${j+1}</span><span class="t">${esc(r.s[k])}</span>${spk(r.s[k],'f')}</div>`).join('')}</div><div id="tlr"></div></div>`;
    el.querySelectorAll('.gr-tl').forEach(b=>b.onclick=e=>{if(e.target.closest('[data-say]')||b.classList.contains('off'))return;const k=+b.dataset.k;
      if(k===r.lie){sfx(true);addXP(10,b);b.classList.add('lie');el.querySelectorAll('.gr-tl').forEach(x=>x.classList.add('off'));
        $('#tlr').innerHTML=`<div class="gr-chat"><div class="row L"><div class="msg L"><span class="who">Linda</span><p>${esc(r.fix)}</p>${spk(r.fix,'f')}<small class="ar">${r.why}</small></div>${avatar('L')}</div></div><div class="gr-next"><button class="btn b-lime" id="tln">${i<R.length-1?'الشخص اللي بعده':'خلصت!'}</button></div>`;sp(r.fix,'f');
        $('#tln').onclick=()=>{i++;if(i<R.length)draw();else{el.innerHTML=`<div class="c${n}"><div class="gr-win">${ic('lying_face','lg')}<b>Lie detector!</b><span class="ar">كشفت كل الكدب.</span></div><div id="tlw"></div></div>`;funWin($('#tlw'),n,['Lie detector!','لقيت الـ '+R.length+' كدبات بـ '+miss+' غلطة بس!']);}};}
      else{miss++;bad(b);b.classList.add('truth','off');toast('دي صح! دوّر على التانية');}});};
  draw();}

/* mission (detective case file / escape room): solve each clue in order, then the final question */
function fMission(el,f,n){let i=0,miss=0;const S=f.steps,esc8=f.style==='escape';
  const head=()=>`<div class="gr-mhud">${S.map((s,k)=>`<span class="lk ${k<i?'on':''} ${k===i?'cur':''}">${k<i?(esc8&&s.digit!=null?`<b>${esc(String(s.digit))}</b>`:ic('check_mark_button','sm')):ic(esc8?'locked':'magnifying_glass_tilted_right','sm')}</span>`).join('')}<span class="lk fin ${i>S.length?'on':''}">${ic(esc8?'door':'trophy','sm')}</span></div>`;
  const step=()=>{const s=S[i];const ord=shuf(s.o.map((x,k)=>k));
    el.innerHTML=`<div class="c${n}">${head()}<div class="gr-card gr-mcard ${esc8?'esc':''}"><div class="hd"><b>${ic(esc8?'old_key':'page_facing_up','md')} ${esc8?(s.room?esc(s.room):'Room '+(i+1)):'Clue '+(i+1)}</b></div>
     <p class="clue">${tx(s.clue)}</p><div class="qq">${tx(s.q)}</div><div class="gr-opts">${ord.map(k=>`<button class="gr-opt" data-k="${k}">${esc(s.o[k])}</button>`).join('')}</div><div id="mfb"></div></div></div>`;
    el.querySelectorAll('.gr-opt').forEach(b=>b.onclick=()=>{const k=+b.dataset.k;
      if(k===s.a){sfx(true);addXP(10,b);b.classList.add('ok');el.querySelectorAll('.gr-opt').forEach(x=>x.disabled=true);sp(String(s.q).replace(/_{3,}/,s.o[s.a]));
        $('#mfb').innerHTML=`<div class="gr-fb ok">${ic('check_mark_button','sm')}<div><b>${esc8&&s.digit!=null?'Unlocked! Code digit: '+esc(String(s.digit)):'Good deduction!'}</b><p class="ar">${s.why||''}</p></div></div><div class="gr-next"><button class="btn b-lime" id="mnx">${i<S.length-1?(esc8?'الأوضة اللي بعدها':'الدليل اللي بعده'):'للسؤال الأخير'}</button></div>`;
        $('#mnx').onclick=()=>{i++;i<S.length?step():fin();};}
      else{miss++;bad(b);b.classList.add('bad');b.disabled=true;}});};
  const fin=()=>{const F=f.final;const ord=shuf(F.o.map((x,k)=>k));const code=esc8?S.map(s=>s.digit).join(''):'';
    el.innerHTML=`<div class="c${n}">${head()}<div class="gr-card gr-mcard final ${esc8?'esc':''}"><div class="hd"><b>${ic(esc8?'door':'detective','md')} ${esc8?'The Last Door':'Case Closed?'}</b></div>
     ${esc8?`<div class="gr-code">${code.split('').map(d=>`<span>${esc(d)}</span>`).join('')}</div>`:''}<div class="qq">${tx(F.q)}</div><div class="gr-opts">${ord.map(k=>`<button class="gr-opt" data-k="${k}">${esc(F.o[k])}</button>`).join('')}</div><div id="mres"></div></div></div>`;
    el.querySelectorAll('.gr-opt').forEach(b=>b.onclick=()=>{const k=+b.dataset.k;
      if(k===F.a){sfx(true);b.classList.add('ok');el.querySelectorAll('.gr-opt').forEach(x=>x.disabled=true);i=S.length+1;
        $('#mres').innerHTML=`<div class="gr-chat"><div class="row L"><div class="msg L"><span class="who">Linda</span><p>${esc(F.reveal[0])}</p>${spk(F.reveal[0],'f')}<small class="ar">${F.reveal[1]}</small></div>${avatar('L')}</div></div><div id="mwin"></div>`;
        funWin($('#mwin'),n,[esc8?'You escaped!':'Case solved!',(esc8?'خرجت من الأوضة بـ ':'حليت القضية بـ ')+miss+' غلطة بس!']);}
      else{miss++;bad(b);b.classList.add('bad');b.disabled=true;}});};
  el.innerHTML=`<div class="c${n}"><div class="gr-card gr-mcard intro"><div class="hd"><b>${ic(esc8?'locked_with_key':'detective','lg')} ${esc(f.intro[0])}</b></div><p class="ar">${f.intro[1]}</p><div class="gr-next"><button class="btn b-g gr-go" id="mgo">${esc8?'ادخل الأوضة':'ابدأ التحقيق'} ${ic('rocket','sm')}</button></div></div></div>`;
  $('#mgo').onclick=step;}

/* ================= UNIT TEST ================= */
function vTest(n){const u=GU[n];if(!u||!unitOpen(n))return vCourse();const s=uState(n);
  const pool=u.lessons.flatMap(l=>l.quiz);const qs=shuf(u.test.qs.concat(pickCheck(pool,u.test.extra||10)));
  page(`${back('grammar/u'+n,'Unit '+n)}<section class="gr-lhero c${n}">${scene(['chequered_flag','memo','sports_medal'],'big')}<div class="tx"><span class="lid">Review Test</span><h1>Unit ${n} Review Test</h1><p class="ar">اختبار الوحدة</p></div></section><section class="gr-st" id="tb"></section>`);
  const b=$('#tb');
  b.innerHTML=`<div class="gr-start">${ic('chequered_flag','xl')}<h3>${qs.length} Questions</h3><p class="ar">أسئلة من كل دروس الوحدة. النجاح من ${u.test.pass}٪ — ولما تنجح الوحدة اللي بعدها تتفتحلك.</p>${s.test!=null?`<p class="ar">أحسن نتيجة: <b>${s.test}%</b></p>${starRow(stars(s.test))}`:''}<button class="btn b-g gr-go" id="tgo">Start the test ${ic('rocket','sm')}</button></div>`;
  $('#tgo').onclick=()=>runQuiz(b,qs,(sc,tot,log)=>{const p=Math.round(sc/tot*100);if(s.test==null||p>s.test)s.test=p;
    const R={n,p,sc,tot,pass:p>=u.test.pass,date:new Date(),log,title:u.title};LASTG=R;s.last={p,sc,tot,ts:Date.now()};s.tries=(s.tries||0)+1;save();
    try{API.addScore('gram-u'+n,p);}catch(e){}if(p>=u.test.pass)confetti();
    b.innerHTML=resultBox(p,tot,sc,u.test.pass)+(p>=u.test.pass?`<p class="ar gr-unl">${ic('unlocked','sm')} ${GU[n+1]?'الوحدة '+(n+1)+' اتفتحتلك!':'الوحدة '+(n+1)+' هتتفتحلك أول ما تنزل.'}</p>`:'')+
     sendBox(R)+`<div class="gr-next"><button class="btn b-soft" onclick="GRAMMAR.view('u${n}/test')">${ic('counterclockwise_arrows_button','sm')} اختبار جديد</button>${p>=u.test.pass&&GU[n+1]?`<button class="btn b-g" onclick="go('grammar/u${n+1}')">الوحدة ${n+1}</button>`:`<button class="btn b-g" onclick="go('grammar/u${n}')">رجوع للوحدة</button>`}</div>`;});}

/* ================= RESULT PDF + SEND TO TEACHER ================= */
let LASTG=null;
function resultMsg(R){return `السلام عليكم يا مستر 👋\nدي نتيجة اختبار الوحدة ${R.n} (${R.title}) في كورس الجرامر المكثف:\nالاسم: ${PROFILE.name||''}\nالجيميل: ${PROFILE.email||''}\nالنتيجة: ${R.p}% (${R.sc}/${R.tot}) — ${R.pass?'ناجح ✅':'محتاج أعيد ❌'}\nوهبعتلك ملف الـ PDF بالتفاصيل.`;}
function sendBox(R){let wa='';try{wa=contactBtns(resultMsg(R));}catch(e){wa='';}
  return `<div class="gr-card gr-send"><div class="hd"><b>${ic('page_facing_up','md')} ابعت نتيجتك للمستر</b></div>
   <ol class="ar"><li>نزّل ملف النتيجة PDF.</li><li>دوس على رقم الأدمن وابعت الرسالة، وارفق معاها ملف الـ PDF.</li></ol>
   <button class="btn b-g gr-go" id="gpdf" onclick="GRAMMAR.pdf()">${ic('page_facing_up','sm')} نزّل النتيجة PDF</button>${wa}</div>`;}
async function pdf(){const R=LASTG;if(!R)return;const b=$('#gpdf');if(b){b.disabled=true;}
  const wrong=R.log.filter(x=>!x.ok);const d=R.date;
  const host=$('#report')||document.body.appendChild(Object.assign(document.createElement('div'),{id:'report'}));
  host.innerHTML=`<div class="rep gr-rep" id="grRep"><div class="rep-h"><img src="img/chatty.png" alt=""><div class="t"><b>LINGO PLANET</b><small>DIAA MAGDY · Intensive Grammar Course</small></div><div style="margin-inline-start:auto;text-align:end;font-weight:800"><div style="font-family:Fredoka;font-size:20px;color:#1F3FA8">Unit Test Result</div>Unit ${R.n} · ${esc(R.title)}</div></div>
   <table><tr><th>Student</th><td>${esc(PROFILE.name||'')}</td><th>Date</th><td>${d.toLocaleDateString('en-GB')} ${d.toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'})}</td></tr>
   <tr><th>Email</th><td>${esc(PROFILE.email||'')}</td><th>Total</th><td style="font-weight:900;font-size:18px;color:${R.pass?'#17a34a':'#e0384b'}">${R.p}% (${R.sc}/${R.tot}) — ${R.pass?'PASSED':'NOT PASSED'}</td></tr></table>
   <h3 style="font-family:Fredoka;color:#1F3FA8;margin:16px 0 6px">Answers</h3>
   <table><tr><th>#</th><th>Question</th><th>Student's answer</th><th>Correct answer</th></tr>${R.log.map((x,i)=>`<tr><td>${i+1}</td><td>${esc(x.q)}</td><td style="color:${x.ok?'#17a34a':'#e0384b'};font-weight:700">${x.ok?'✔ ':'✘ '}${esc(x.your||'—')}</td><td>${x.ok?'':esc(x.right)}</td></tr>`).join('')}</table>
   <p style="font-size:13px;color:#5d7366">${wrong.length?wrong.length+' mistake(s) to review.':'No mistakes — excellent!'}</p>
   <div style="display:flex;justify-content:space-between;align-items:flex-end;margin-top:26px"><div style="font-size:12px;color:#5d7366">Automatic marking · reviewed by the teacher</div><div style="text-align:center"><div class="sig">Diaa Magdy</div><div style="border-top:2px solid #0A2116;font-weight:800;font-size:13px;padding-top:3px">Teacher & CEO · Diaa Magdy</div></div></div></div>`;
  try{if(typeof toPDF!=='function')throw 0;await toPDF($('#grRep'),`LingoPlanet_Grammar_Unit${R.n}_${String(PROFILE.name||'student').replace(/\s+/g,'_')}.pdf`);}catch(e){toast('الـ PDF بيشتغل جوه التطبيق');}
  finally{host.innerHTML='';if(b)b.disabled=false;}}
function adminRow(s){const g=((s||{}).prog||{}).gram||{};const cells=Object.keys(GU).map(n=>{const u=g['u'+n]||{};const ls=GU[n].lessons.filter(l=>{const p=(g[l.id]||{}).st||{};return STATIONS.every(x=>p[x[0]]);}).length;
   return `<span title="Unit ${n}">U${n} ${ls}/${GU[n].lessons.length}${u.test!=null?' · 📝'+u.test+'%':''}</span>`;}).join('');
  return `<div class="mini-prog"><span style="background:#1F3FA8;color:#fff">Grammar</span>${cells}${g.xp?`<span>⭐ ${g.xp} XP</span>`:''}</div>`;}

/* ================= NOTEBOOK ================= */
function notebook(){const nb=gp().nb||[];
  const items=nb.map(k=>{const [id,i]=k.split(':');for(const n in GU){const l=GU[n].lessons.find(x=>x.id===id);if(l&&l.tricks[+i])return [id,l.tricks[+i]];}return null;}).filter(Boolean);
  openModal(`<div class="gr-nbm"><div class="hd">${ic('notebook_with_decorative_cover','lg')}<div><h2>Tips Notebook</h2><p class="ar">كل التكات اللي قلبتها في الدروس — راجعها كل يوم ٥ دقايق.</p></div></div>
   ${items.length?items.map(([id,t])=>`<div class="gr-nb"><span>${id}</span><p>${tx(t[0])}</p><p class="ar">${t[1]}</p></div>`).join(''):'<p class="ar" style="text-align:center;color:var(--mut)">لسه فاضي — افتح محطة Tricks في أي درس.</p>'}</div>`);}

/* ================= ROUTER ================= */
function view(path){path=path||'';const m=path.match(/^u(\d+)(?:\/(.+))?$/);
  if(!m)return vCourse();const n=+m[1],r=m[2]||'';
  if(!r)return vUnit(n);if(r==='fun')return vFun(n);if(r==='test')return vTest(n);
  const lm=r.match(/^([\d.]+)(?:\/(\w+))?$/);if(lm)return vLesson(n,lm[1],lm[2]);return vUnit(n);}
window.GRAMMAR={view,notebook,pdf,adminRow,UNIT_INFO};
})();
