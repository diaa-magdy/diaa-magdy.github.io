// The class game. One engine for every unit: the unit's folder holds its content.js, voice files, photos and video.
{
const BASE='units/'+window.UNIT_ID+'/';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ic=n=>ICONS[n]?`<img class="i" src="${ICONS[n]}" alt="">`:`<img class="i ph" src="${PHOTOS[n]}" alt="">`; // a 3D icon, or a real photo
if(C.IC)for(const n of C.IC)if(!ICONS[n])ICONS[n]=window.ICB?ICB[n]:'../img/3d/'+n+'.webp'; // icons that only this unit needs
const mk=s=>esc(s).replace(/\*(.+?)\*/g,'<mark>$1</mark>');
const main=$('#main');
const A2=C.UNIT.system==='a2'; // A2 classes: say why, make the questions, discuss in groups
const FLOW=C.FLOW; // units built from the app's own lessons: the unit lists its stages, tabs and activities
// inside the app each icon of the unit opens one part: warm, talk or games
const MODE=window.MODE,HOME={warm:'warm-up',talk:'lets-talk',games:'extra'}[MODE],leave=()=>window.CLASSROOM.close();
const STAGES=MODE?[['warm-up','Warm up','sunrise',12],['lets-talk','Speaking time','speech_balloon',40]]:FLOW?FLOW.map(f=>f.slice(0,4)):A2?[
 ['warm-up','Warm up','sunrise',16],[C.UNIT.pick[0],C.UNIT.pick[1],C.UNIT.pick[2],14],['conversation','Conversation','clapper_board',14],['lets-talk',"Let's talk",'speech_balloon',14],
 ['games','Discuss','balance_scale',12],['grammar','Grammar','brain',8],['idioms','Idioms','light_bulb',3],['listening','Listening','headphone',6],['after','Before and after','trophy',3]]:[
 ['warm-up','Warm up','sunrise',13],[C.UNIT.pick[0],C.UNIT.pick[1],C.UNIT.pick[2],10],['conversation','Conversation','clapper_board',15],['lets-talk',"Let's talk",'speech_balloon',20],
 ['games','Games','game_die',10],['grammar','Grammar','brain',10],['idioms','Idioms','light_bulb',4],['listening','Listening','headphone',5],['after','Before and after','trophy',3]];

/* ---- saved state: names, stars, finished items ---- */
const KEY=C.UNIT.key,fresh=()=>({names:Array.from({length:8},(_,i)=>'Student '+(i+1)),stars:Array(8).fill(0),got:{},done:{},turn:0,pos:{},picks:Array.from({length:8},()=>[])});
let S=fresh();
try{S=Object.assign(S,JSON.parse(localStorage.getItem(KEY)||'null')||{names:JSON.parse(localStorage.getItem('lp-names')||'null')||S.names})}catch(e){} // a new unit starts with the same class
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S));localStorage.setItem('lp-names',JSON.stringify(S.names))}catch(e){}};

/* ---- sound: one voice file, cut by the times in voice.js ---- */
let ctx,buf,cur,raw=fetch(BASE+'voice.mp3').then(r=>r.arrayBuffer()).catch(()=>null);
const cut={}; // FLOW units keep many clips, so each one is its own small piece of the file: [from byte, bytes, seconds]
async function clip(k){const m=VOICE[k];if(!m)return null;const a=await raw;if(!a)return null;
  if(m.length>2)return cut[k]||(cut[k]=await ctx.decodeAudioData(a.slice(m[0],m[0]+m[1])));
  return buf||(buf=await ctx.decodeAudioData(a.slice(0)))}
const wake=()=>{ctx=ctx||new (window.AudioContext||window.webkitAudioContext)();if(ctx.state==='suspended')ctx.resume()};
const from0=m=>m.length>2?[0,m[2]+.15]:[m[0],m[1]];
let ask_=0;
async function play(k,then){
  try{
    wake();const fx=k[0]==='_',me=fx?ask_:++ask_,b=await clip(k);if(!b||me!==ask_)return;
    const m=from0(VOICE[k]);
    if(!fx){try{cur&&cur.stop()}catch(e){}}
    const n=ctx.createBufferSource();n.buffer=b;n.connect(ctx.destination);n.start(0,m[0],m[1]+.12);
    if(!fx)cur=n;
    if(then)n.onended=then;
  }catch(e){}
}
// several clips one after another, as one sentence
async function chain(keys){try{wake();const me=++ask_,all=[];for(const k of keys){const b=await clip(k);if(b)all.push([b,from0(VOICE[k])])}
  if(me!==ask_)return;try{cur&&cur.stop()}catch(e){}
  let t=ctx.currentTime+.05;const on=all.map(([b,m])=>{const n=ctx.createBufferSource();n.buffer=b;n.connect(ctx.destination);n.start(t,m[0],m[1]);t+=m[1]+.09;return n});
  cur={stop:()=>on.forEach(n=>{try{n.stop()}catch(e){}})}}catch(e){}}
const hush=()=>{ask_++;try{cur&&cur.stop()}catch(e){}};
const spk=k=>`<button class="spk" data-say="${k}" aria-label="Listen">${ic('speaker_high_volume')}</button>`;
main.addEventListener('click',e=>{const b=e.target.closest('[data-say]');if(b)play(b.dataset.say);const h=e.target.closest('[data-help]');if(h){h.textContent=h.dataset.help;h.classList.add('on')}});

/* ---- stars, turns, confetti ---- */
let toastT;
function toast(t){const s=$('#say');s.textContent=t;s.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>s.classList.remove('on'),1700)}
function burst(){const c=['#A1DC03','#FBA204','#1D940D','#fff','#6cc6ef'];$('#fx').innerHTML=Array.from({length:26},(_,i)=>`<i style="background:${c[i%5]};--x:${(Math.random()-.5)*760}px;--y:${(Math.random()-.6)*560}px;--r:${Math.random()*900}deg"></i>`).join('');setTimeout(()=>$('#fx').innerHTML='',1100)}
/* ---- the teacher rates every answer: 1, 2 or 3 stars for the student who spoke ---- */
let queue=[];
function award(id,quiet){if(!quiet)play('_ok');queue=queue.filter(q=>q.id!==id).concat({id,who:S.turn});drawRate()}
function closeRate(){queue=[];drawRate()}
function drawRate(){const r=$('#rate'),q=queue[0];r.hidden=!q;if(!q)return;
  const star=n=>`<img class="i" width="26" height="26" src="${ICONS.star}" alt="">`.repeat(n);
  r.innerHTML=`<b>How did ${esc(S.names[q.who])} do?</b>${[[1,'Good try'],[2,'Good'],[3,'Excellent']].map(([n,t])=>`<button data-n="${n}" aria-label="${t}, ${n} ${n>1?'stars':'star'}"><span>${star(n)}</span>${t}</button>`).join('')}`;
  $$('[data-n]',r).forEach(b=>b.onclick=()=>give(q,+b.dataset.n))}
function give(q,n){S.by=S.by||{};
  if(S.got[q.id]&&S.by[q.id]!==undefined)S.stars[S.by[q.id]]-=S.got[q.id]; // rating again replaces the old one
  S.got[q.id]=n;S.by[q.id]=q.who;S.stars[q.who]+=n;save();queue.shift();drawPlayers();drawRate();
  toast(['Good try','Good job','Excellent'][n-1]+', '+S.names[q.who]+'!');play(n===3?'_win':'_ok');if(n>1)burst();if(onTurn&&!queue.length)onTurn()}
function drawPlayers(){
  $('#players').innerHTML=S.names.map((n,i)=>`<button data-p="${i}" class="${i===S.turn?'on':''}" aria-pressed="${i===S.turn}"><b>${esc(n)}</b><span><img class="i" width="20" height="20" src="${ICONS.star}" alt="stars"> ${S.stars[i]}</span></button>`).join('')+`<button class="dice" aria-label="Pick a random student"><img class="i" width="34" height="34" src="${ICONS.game_die}" alt=""></button>`;
  const on=$('#players .on');if(on&&on.scrollIntoView&&innerWidth<900)$('#players').scrollLeft=on.offsetLeft-60}
let onTurn=null;
function setTurn(i){closeRate();S.turn=(i+8)%8;save();drawPlayers();onTurn&&onTurn()}
$('#players').addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.classList.contains('dice')){let n=0,to=Math.floor(Math.random()*8);const t=setInterval(()=>{S.turn=(S.turn+1)%8;drawPlayers();if(++n>9&&S.turn===to){clearInterval(t);setTurn(to);toast(S.names[to]+', your turn!')}},80)}
  else setTurn(+b.dataset.p)});

/* ---- timer ---- */
let left=0,run=false,tick;
function clock(min){clearInterval(tick);run=false;left=min*60;$('#clock').hidden=false;showClock();toggleClock()}
function showClock(){const m=Math.floor(left/60),s=left%60;$('#clockTime').textContent=m+':'+String(s).padStart(2,'0');$('#clockIcon').textContent=run?'❚❚':'▶';$('#clock').classList.toggle('end',left<=0)}
function toggleClock(){run=!run;clearInterval(tick);if(run)tick=setInterval(()=>{if(left>0){left--;if(!left)play('_win')}showClock()},1000);showClock()}
$('#clockBtn').onclick=toggleClock;$('#clockAdd').onclick=()=>{left+=60;showClock()};
$('#full').onclick=()=>{try{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{})}catch(e){}};
$('#homeBtn').onclick=()=>go(MODE?HOME:'map');

/* ---- shared pieces ---- */
const mix=a=>{const b=a.slice();do{for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}}while(b.join()===a.join()&&a.length>1);return b};
function frame(tabs,on){return `<section class="stage">${tabs?`<div class="tabs" role="tablist">${tabs.map((t,i)=>`<button role="tab" aria-selected="${i===on}" class="${i===on?'on':''}" data-tab="${i}">${t}</button>`).join('')}</div>`:''}<div class="body"></div></section>`}
function tabbed(id,tabs,fns){
  const k=id+'-tab',show=i=>{S.pos[k]=i;save();hush();closeRate();onTurn=null;main.innerHTML=frame(tabs,i);$$('[data-tab]').forEach(b=>b.onclick=()=>show(+b.dataset.tab));fns[i]($('.body'),()=>i<fns.length-1?show(i+1):finish(id))};
  show(Math.min(S.pos[k]||0,fns.length-1))}
function finish(id){S.done[id]=1;save();play('_win');burst();const n=STAGES.findIndex(s=>s[0]===id)+1;go(MODE?'students':n<STAGES.length?'map':'finish')}
// a run of items: one per student, next item = next student
function deck(box,key,n,draw,after){
  let i=Math.min(S.pos[key]||0,n-1);
  const show=()=>{S.pos[key]=i;save();hush();closeRate();
    box.innerHTML=`<div class="item"></div><div class="nav"><button class="btn soft" data-go="-1" ${i?'':'disabled'}>Previous</button><div class="dots">${Array.from({length:n},(_,d)=>`<button data-dot="${d}" aria-label="Number ${d+1}" class="${d===i?'on ':''}${S.got[key+d]?'done':''}"><i>${d+1}</i></button>`).join('')}</div><button class="btn or" data-go="1">${i===n-1?'Finish':'Next'}</button></div>`;
    draw($('.item',box),i,key+i,()=>{const d=$(`[data-dot="${i}"]`,box);d&&d.classList.add('done')});
    $$('[data-go]',box).forEach(b=>b.onclick=()=>{const d=+b.dataset.go;if(d>0&&i===n-1){S.pos[key]=0;setTurn(S.turn+1);after();return}i+=d;S.turn=(S.turn+d+8)%8;drawPlayers();show()});
    $$('[data-dot]',box).forEach(b=>b.onclick=()=>{i=+b.dataset.dot;show()})};
  show()}
// choose an answer
function choose(box,opts,right,ok){$$('.opt',box).forEach((b,j)=>b.onclick=()=>{if(box.dataset.ok)return;if(j===right){box.dataset.ok=1;b.classList.add('ok');ok()}else{b.classList.remove('no');void b.offsetWidth;b.classList.add('no');play('_bad')}})}
// put words in order
function order(box,words,good){
  const bank=$('.chips',box),slot=$('.slot',box);
  mix(words).forEach(w=>{const b=document.createElement('button');b.className='chip';b.textContent=w;b.onclick=()=>{if(slot.classList.contains('good'))return;(b.parentNode===bank?slot:bank).append(b);
    if(!bank.children.length){const said=[...slot.children].map(x=>x.textContent).join(' ');if(said===words.join(' ')){slot.classList.add('good');good(slot)}else{play('_bad');slot.style.animation='shake .35s';toast('Almost! Try again.');setTimeout(()=>{slot.style.animation='';bank.append(...slot.children)},650)}}};bank.append(b)})}

/* ---- 1 warm up ---- */
function warm(){if(C.WARMUP)return tabbed('warm-up',['Questions',...C.WARMUP.map(t=>t[0])],[warmQs,...C.WARMUP.map((t,i)=>(b,next)=>ACT[t[1]](b,next,t[2],'wu'+i+'-'))]);tabbed('warm-up',MODE?['Questions','What is it?','Describe the picture']:A2?['Before','Find the word','Look closely']:['Before','What is it?','Describe the picture'],[MODE?warmQs:(b,next)=>oneQuestion(b,'before',next),A2?findWord:
 (b,next)=>{b.innerHTML=`<h2 class="ask">What is it?</h2><p class="hint">Say the word first. Then tap the picture to check.</p><div class="words">${C.WORDS.map((w,i)=>`<button class="word pic" data-w="${i}" aria-label="Picture ${i+1}, tap to check">${ic(w[1])}<b>?</b><span></span></button>`).join('')}</div><div class="row"><button class="btn or" id="nx">Now describe the pictures</button></div>`;
  $$('.pic',b).forEach(q=>q.onclick=()=>{const w=C.WORDS[q.dataset.w];$('b',q).textContent=w[0];$('span',q).textContent=w[2];q.classList.add('open');play('w'+q.dataset.w)});$('#nx').onclick=next},
 (b,next)=>deck(b,'warm',8,(x,i,id,done)=>{const w=C.WARM[i];
   x.innerHTML=`<div class="split big"><img class="photo" src="${PHOTOS[w[0]]}" alt="Photo to describe"><div class="side"><h2 class="ask">${A2?'What are they like?':'Describe the picture'}</h2><p class="hint">${A2?'Say 3 sentences. Tell us why you think so.':'Who is it? What is happening? Say 2 or 3 sentences.'}</p>${A2?'<button class="help" data-help="He looks ______. I think she is ______, because ______.">Help</button>':''}<button class="btn" id="ck">Show the answer</button><div class="res"></div></div></div>`;
   $('#ck').onclick=()=>{play('p'+i);$('#ck').remove();$('.res',x).innerHTML=`<div class="rule"><p>${esc(w[1])}.</p></div><br><div class="row"><button class="btn soft" data-say="p${i}">Listen again</button></div>`;award(id,true);done()}},next)])}

// one easy question for each student to start the class
function warmQs(b,next){deck(b,'wq',C.WARMQ.length,(x,i,id,done)=>{const q=C.WARMQ[i];x.innerHTML=`<p class="hint">${esc(S.names[S.turn])}, this is your question.</p><div class="row"><h2 class="ask">${esc(q[0])}</h2>${spk('wq'+i)}</div><br><div class="row"><button class="help" data-help="${esc(q[1])}">Help</button><button class="btn" id="rt">Rate ${esc(S.names[S.turn])}</button></div>`;$('#rt').onclick=()=>{award(id,true);done()}},next)}
// A2: a short story about a person, and the student finds the word
function findWord(b,next){deck(b,'word',8,(x,i,id,done)=>{const w=C.WORDS[i];
 x.innerHTML=`<div class="row"><p class="story">${esc(w[2])}</p>${spk('z'+i)}</div><h2 class="ask">What is this person like?</h2><br><div class="row"><button class="btn" id="ck">Show the answer</button></div><div class="res"></div>`;
 $('#ck').onclick=()=>{play('w'+i);$('#ck').parentNode.remove();$('.res',x).innerHTML=`<div class="rule"><h3>${esc(w[0])} ${ic(w[1])}</h3><p>Do you know ${/^[aeiou]|^hon/.test(w[0])?'an':'a'} <mark>${esc(w[0])}</mark> person? Tell us about them.</p></div>`;award(id,true);done()}},next)}

/* ---- the same question at the start and at the end of the class ---- */
function oneQuestion(b,when,next){const draw=()=>{const t=S.turn,after=when==='after';
  b.innerHTML=`<h2 class="ask">${esc(C.UNIT.ba)}</h2><p class="hint">${after?'The same question again. Can you say more now?':'Answer in '+(FLOW?C.UNIT.sec:A2?30:20)+' seconds. No help! We will ask you again at the end.'}</p>
  <div class="ba">${S.names.map((n,i)=>{const x=S.got['before'+i]||0,y=S.got['after'+i]||0,st=k=>k?ic('star').repeat(k):'<span>-</span>';return `<button data-t="${i}" class="${i===t?'on':''}"><b>${esc(n)}</b><span class="r"><i>Before</i>${st(x)}</span>${after?`<span class="r"><i>After</i>${st(y)}</span>`:''}</button>`}).join('')}</div>
  <div class="row"><button class="btn" id="rt">Rate ${esc(S.names[t])}</button><button class="btn or" id="ns">Next student</button><button class="btn soft" id="nx">${after?'See the winners':'Start the class'}</button></div>`;
  $$('[data-t]',b).forEach(x=>x.onclick=()=>setTurn(+x.dataset.t));$('#rt').onclick=()=>award(when+t,true);$('#ns').onclick=()=>setTurn(t+1);$('#nx').onclick=next};
 onTurn=draw;draw()}
function afterStage(){main.innerHTML=frame();oneQuestion($('.body'),'after',()=>finish('after'))}

/* ---- 2 my day ---- */
function myDay(){main.innerHTML=frame();const b=$('.body');b.style.justifyContent='flex-start';
 let friend=false,shown_=false;
 const list=(a)=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a[a.length-1];
 // read the answer aloud: the chosen food, in the order on the screen
 const tell=()=>{const p=S.picks[S.turn],rest=p.map((i,k)=>(k&&k===p.length-1?'e_':'n_')+i);
  if(!friend){p.length===1?play('h'+p[0]):chain(['ilike',...rest]);return}
  const v=window.speechSynthesis&&speechSynthesis.getVoices().find(x=>/^en[-_]US/i.test(x.lang)); // the student's own name needs the browser's voice
  if(v){speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(S.names[S.turn]+' '+C.UNIT.pick[6]+' '+list(p.map(i=>C.HABITS[i][1]))+'.');u.voice=v;u.lang='en-US';u.rate=.85;speechSynthesis.speak(u)}else if(VOICE.likes)chain(['likes',...rest])};
 const draw=()=>{const p=S.picks[S.turn],nm=esc(S.names[S.turn]);
  const x=$('.colwrap')?$('.colwrap').scrollLeft:0;
  b.innerHTML=`<h2 class="ask">${C.UNIT.pick[3]}</h2><p class="hint">${nm}, ${C.UNIT.pick[4]}</p>
  <div class="habits">${C.HABITS.map((h,i)=>`<button class="habit ${p.includes(i)?'on':''}" data-h="${i}" aria-pressed="${p.includes(i)}">${ic(h[2])}<span>${p.includes(i)?h[0]:'?'}</span></button>`).join('')}</div>
  <div class="speak">${p.length&&!shown_?'Say it! Then check.':p.length?(friend?`${nm} ${C.UNIT.pick[6]} <em>${list(p.map(i=>C.HABITS[i][1]))}</em>.`:`${C.UNIT.pick[5]} <em>${list(p.map(i=>C.HABITS[i][0]))}</em>.`):`${C.UNIT.pick[5]} <em>______</em>.`}</div>
  <div class="row"><button class="btn soft" id="sh" ${p.length?'':'disabled'}>${shown_?'Hide the answer':'Show the answer'}</button>${shown_&&p.length?'<button class="btn soft" id="ls">Listen again</button>':''}<button class="btn soft" id="fr" ${p.length?'':'disabled'}>${friend?'Say it with I':'Talk about '+nm}</button><button class="btn" id="said" ${p.length?'':'disabled'}>${S.got['day'+S.turn]?'Rate again':'Rate the answer'}</button><button class="btn or" id="nx">Next student</button><button class="btn soft" id="fin">Finish</button></div>
  <div class="colwrap"><div class="cols">${S.names.map((n,j)=>`<button class="col ${j===S.turn?'on':''}" data-c="${j}"><b>${esc(n)}</b>${S.picks[j].map(i=>`<span>${ic(C.HABITS[i][2])}${C.HABITS[i][0]}</span>`).join('')}</button>`).join('')}</div></div>`;
  $('.colwrap').scrollLeft=x;
  $$('[data-h]').forEach(q=>q.onclick=()=>{const i=+q.dataset.h,k=p.indexOf(i);shown_=false;k<0?p.push(i):p.splice(k,1);save();draw()});
  $$('[data-c]').forEach(q=>q.onclick=()=>setTurn(+q.dataset.c));
  $('#sh').onclick=()=>{shown_=!shown_;draw();shown_?tell():hush()};if($('#ls'))$('#ls').onclick=tell;$('#fr').onclick=()=>{friend=!friend;draw();shown_&&tell()};$('#said').onclick=()=>{award('day'+S.turn)};
  $('#nx').onclick=()=>{friend=shown_=false;setTurn(S.turn+1)};$('#fin').onclick=()=>finish(C.UNIT.pick[0])};
 onTurn=draw;draw()}

/* ---- 2 for A2: an interview. The student sees a topic and makes the question ---- */
function interview(){tabbed(C.UNIT.pick[0],['Ask a friend','Tell the class'],[
 // base is the first student of the pair. After a change the other one asks, with four new topics
 (b,next)=>{let open=[],base=S.turn,swap=false;const draw=()=>{const x=(base+1)%8,t=swap?x:base,p=swap?base:x,A=esc(S.names[t]),B=esc(S.names[p]),o=(base%4<2)!==swap?0:4;
  b.innerHTML=`<h2 class="ask">${A} asks, ${B} answers</h2><p class="hint">${A}, look at the topic and make a question. ${B}, answer and say why.</p><div class="cue4">${C.INTER.slice(o,o+4).map((q,i)=>`<div class="${open.includes(i)?'on':''}">${ic(q[1])}<b>${esc(q[0])}</b>${open.includes(i)?`<p>${esc(q[2])}</p>${spk('a'+(o+i))}`:`<button class="help" data-o="${i}">Show the question</button>`}</div>`).join('')}</div>
  <div class="row"><button class="btn" id="two">Rate the two students</button><button class="btn soft" id="sw">Change: ${B} asks</button><button class="btn or" id="np">Next two students</button><button class="btn soft" id="nx">Tell the class</button></div>${pad()}`;
  $$('[data-o]',b).forEach(q=>q.onclick=()=>{open.push(+q.dataset.o);play('a'+(o+ +q.dataset.o));draw()});
  $('#two').onclick=()=>{const k=S.turn;S.turn=t;award('in'+t,true);S.turn=p;award('im'+p,true);S.turn=k};
  $('#sw').onclick=()=>{open=[];swap=!swap;closeRate();draw()};$('#np').onclick=()=>setTurn(base+2);$('#nx').onclick=next;bindPad(b)};
  onTurn=()=>{if(S.turn!==base){base=S.turn;open=[];swap=false;draw()}};draw()},
 (b,next)=>{const draw=()=>{const t=S.turn,p=t%2?t-1:t+1,B=esc(S.names[p]);
  b.innerHTML=`<h2 class="ask">${esc(S.names[t])}, tell us about ${B}</h2><p class="hint">What did you learn? Say 4 sentences without help.</p><div class="rep">${C.REPORT.map(r=>`<button data-r><b>?</b><span>${r.replace(/\{B\}/g,B)}</span></button>`).join('')}</div><div class="row"><button class="btn" id="rt">Rate ${esc(S.names[t])}</button><button class="btn or" id="ns">Next student</button><button class="btn soft" id="nx">Finish</button></div>${pad()}`;
  $$('[data-r]',b).forEach(q=>q.onclick=()=>q.classList.add('on'));$('#rt').onclick=()=>award('rep'+t,true);$('#ns').onclick=()=>setTurn(t+1);$('#nx').onclick=next;bindPad(b)};onTurn=draw;draw()}])}

/* ---- 3 conversation ---- */
const PAIR=[...new Set((C.LINES||[]).map(l=>l[0]))];
function convo(){tabbed('conversation',['Watch',A2?'Tell us':'Check','Role-play',C.UNIT.scene.tab],[
 (b,next)=>{b.innerHTML=`<h2 class="ask">Watch ${PAIR.join(' and ')}</h2><video controls playsinline preload="metadata" poster="${BASE}${C.UNIT.poster}" src="${BASE}${C.UNIT.video}"></video><div class="row"><button class="btn or" id="nx">Check what we understand</button></div>`;$('#nx').onclick=next},
 (b,next)=>deck(b,'vid',C.VQ.length,(x,i,id,done)=>{const q=C.VQ[i];
  if(A2){x.innerHTML=`<h2 class="ask">${esc(q[0])}</h2><p class="hint">Say a full sentence. No choices this time!</p><br><div class="row"><button class="btn" id="ck">Show the answer</button></div><div class="res"></div>`;$('#ck').onclick=()=>{play('v'+i);$('#ck').parentNode.remove();$('.res',x).innerHTML=`<div class="rule"><p>${esc(q[1])}</p></div>`;award(id,true);done()};return}
  x.innerHTML=`<h2 class="ask">${esc(q[0])}</h2><br><div class="opts" style="max-width:640px;margin:auto">${q[1].map(o=>`<button class="opt">${esc(o)}</button>`).join('')}</div>`;choose(x,q[1],q[2],()=>{award(id);done()})},next),
 (b,next)=>{let hide=false,me=0;const draw=()=>{b.innerHTML=`<div class="row"><button class="btn ${hide?'soft':''}" id="m0">Read</button><button class="btn ${hide?'':'soft'}" id="m1">Hide the key words</button></div><div class="lines">${C.LINES.map((l,i)=>{let t=esc(l[1]);if(hide){const g=esc(l[2]);t=t.replace(g,`<button class="gap" aria-label="Show the hidden words">${g}</button>`)}return `<div class="ln ${l[0]===PAIR[1]?'b':''}"><span class="who">${l[0]}</span>${spk('l'+i)}<p>${t}</p></div>`}).join('')}</div><div class="row"><button class="btn" id="star">Rate the two students</button><button class="btn or" id="nx">Your turn: ${C.UNIT.scene.tab}</button></div>`;
   $('#m0').onclick=()=>{hide=false;draw()};$('#m1').onclick=()=>{hide=true;draw()};$$('.gap',b).forEach(g=>g.onclick=()=>g.classList.add('show'));
   $('#star').onclick=()=>{const t=S.turn;award('rp'+t,true);S.turn=(t+1)%8;award('rp'+S.turn,true);S.turn=t};$('#nx').onclick=next};draw()},scene])}

/* two students talk, the teacher only listens and writes mistakes */
let picked=[],help_=false;
function scene(b,next){
 const Q=C.UNIT.scene,M=Q.items,priced=M.some(m=>m[2]),draw=()=>{const a=esc(S.names[S.turn]),c=esc(S.names[(S.turn+1)%8]),sum=picked.reduce((x,i)=>x+(M[i][2]||0),0),n=i=>picked.filter(x=>x===i).length;
  b.innerHTML=`<h2 class="ask">${Q.title.split('{A}').join(a).split('{B}').join(c)}</h2><div class="split rest"><div class="menu">${M.map((m,i)=>`<button class="mi ${n(i)?'on':''}" data-m="${i}">${ic(m[1])}<b>${m[0]}</b>${m[2]?`<span>${m[2]} EGP${n(i)?' x '+n(i):''}</span>`:''}</button>`).join('')}</div>
  <div class="talkc ${help_?'':'cue'}">${Q.lines.map(l=>`<p class="${l[0]?'c':''}"><b>${Q.roles[l[0]]}</b><i>${l[1]}</i><span>${l[2].replace('{sum}',sum||'______')}</span></p>`).join('')}</div></div>
  <div class="row"><button class="btn soft" id="hp">${help_?'Hide the help':'Help'}</button><button class="btn" id="two">Rate the two students</button><button class="btn or" id="np">Next two students</button><button class="btn soft" id="nx">Finish</button></div>${pad()}`;
  $$('[data-m]',b).forEach(q=>q.onclick=()=>{const i=+q.dataset.m;priced?picked.push(i):n(i)?picked.splice(picked.indexOf(i),1):picked.push(i);draw()});
  $('#two').onclick=()=>{const t=S.turn;award('sc'+t,true);S.turn=(t+1)%8;award('sd'+t,true);S.turn=t};
  $('#hp').onclick=()=>{help_=!help_;draw()};$('#np').onclick=()=>{picked=[];setTurn(S.turn+2)};$('#nx').onclick=next;bindPad(b)};
 picked=[];help_=false;onTurn=draw;draw()}
/* the teacher's list of mistakes, shown on the last screen */
function pad(){return `<form class="pad"><label for="mist">Teacher: write a mistake, fix it at the end</label><input id="mist" maxlength="80" autocomplete="off" placeholder="I want a rice"><button class="btn soft">Save</button><span>${(S.fix||[]).length} saved</span></form>`}
function bindPad(b){const f=$('.pad',b),q=$('#mist',b);f.onsubmit=e=>{e.preventDefault();const v=q.value.trim();if(!v)return;S.fix=(S.fix||[]).concat(v);save();q.value='';$('span',f).textContent=S.fix.length+' saved'}}


/* ---- 4 talk ---- */
function talk(){main.innerHTML=frame();const b=$('.body');
 const draw=()=>{const t=S.turn,T=C.TALK[t];b.innerHTML=`<div class="row"><img class="i" width="72" height="72" src="${ICONS[T[1]]}" alt=""><h2 class="ask">${esc(S.names[t])}: ${T[0]}</h2></div><div class="qs">${T[2].map((q,j)=>`<div class="q ${S.got['talk'+t+j]?'done':''}">${q[2]?spk(q[2]):`<span class="spk go">${ic('stopwatch')}</span>`}<b>${esc(q[0])}</b><button class="help" data-help="${esc(q[1])}">Help</button><button class="st" data-j="${j}" aria-label="Rate this answer">${ic('star')}<small>${S.got['talk'+t+j]||''}</small></button></div>`).join('')}</div><div class="row"><button class="btn or" id="nx">Next student</button><button class="btn soft" id="fin">Finish</button></div>${pad()}`;bindPad(b);
  $$('.st',b).forEach(x=>x.onclick=()=>{award('talk'+t+x.dataset.j,true)});$('#nx').onclick=()=>setTurn(t+1);$('#fin').onclick=()=>finish('lets-talk')};
 onTurn=draw;draw()}

/* ---- 5 would you rather ---- */
// A2: opinions, then a decision in a group of four
function discuss(){tabbed('games',['Agree or disagree','Choose together'],[
 (b,next)=>deck(b,'opi',8,(x,i,id,done)=>{const q=C.OPIN[i],n=(S.turn+1)%8;
  x.innerHTML=`<div class="row">${ic(q[1])}<h2 class="ask">${esc(q[0])}</h2>${spk('d'+i)}</div><br><div class="ad"><button data-a="I agree">${ic('thumbs_up')}I agree</button><button data-a="I don't agree">${ic('thumbs_down')}I don't agree</button></div><br><div class="speak">${esc(S.names[S.turn])}, choose and give two reasons.</div>`;
  $$('[data-a]',x).forEach((k,j,a)=>k.onclick=()=>{a.forEach(z=>z.className=z===k?'pick':'un');$('.speak',x).innerHTML=`${esc(k.dataset.a)}, because ______. <em>Now ${esc(S.names[n])}: what do you think?</em>`;if(!x.dataset.ok){x.dataset.ok=1;const t=S.turn;award(id,true);S.turn=n;award(id+'b',true);S.turn=t;done()}})},next),
 (b,next)=>{let pick=-1,talk_=false;const draw=()=>{const g=S.turn<4?0:4,m=C.CHOOSE.missions[g?1:0];
  b.innerHTML=`<div class="row">${ic(m[1])}<h2 class="ask sm">${esc(m[0])}</h2>${spk('m'+(g?1:0))}</div><p class="hint">First, say why your person is the best. Then talk together and choose one.</p><div class="ppl">${C.CHOOSE.people.map((p,i)=>`<button data-c="${i}" class="${i===pick?'on':''}">${ic(p[0])}<b>${p[1]}</b>${p[2].map(f=>`<span>${esc(f)}</span>`).join('')}<small>${esc(S.names[g+i])} speaks for ${p[1]}</small></button>`).join('')}</div>${pick>=0?`<div class="speak">You chose <em>${C.CHOOSE.people[pick][1]}</em>. Tell us why!</div>`:''}${talk_?`<div class="speak">I think we should choose ______, because ______. <em>I agree. / I don't agree, because ______.</em></div>`:''}
  <div class="row"><button class="btn soft" id="hp">${talk_?'Hide the help':'Help'}</button><button class="btn" id="r4">Rate the four students</button><button class="btn or" id="og">The other group</button><button class="btn soft" id="nx">Finish</button></div>`;
  $$('[data-c]',b).forEach(q=>q.onclick=()=>{pick=+q.dataset.c;draw()});$('#hp').onclick=()=>{talk_=!talk_;draw()};
  $('#r4').onclick=()=>{const t=S.turn;for(let i=0;i<4;i++){S.turn=g+i;award('cho'+(g+i),true)}S.turn=t};
  $('#og').onclick=()=>{pick=-1;setTurn(g?0:4)};$('#nx').onclick=next};onTurn=draw;draw()}])}
function games(){if(A2)return discuss();tabbed('games',['Would you rather','Guess it'],GAMES)}
const GAMES=[
 (b,next)=>deck(b,'wyr',8,(x,i,id,done)=>{const q=C.WYR[i];
  x.innerHTML=`<div class="row"><h2 class="ask">Would you rather&hellip;</h2>${spk('r'+i)}</div><br><div class="vs"><button>${ic(q[1])}${esc(q[0])}</button><b>or</b><button>${ic(q[3])}${esc(q[2])}</button></div><br><div class="speak">Choose, then tell us why.</div>`;
  $$('.vs button',x).forEach((k,j,a)=>k.onclick=()=>{a.forEach(z=>z.className=z===k?'pick':'un');$('.speak',x).innerHTML=`I'd rather <em>${esc(q[j*2])}</em>, because ______.`;award(id,true);done()})},next),
 // the photo is covered: open one part, make a guess, next student
 (b,next)=>deck(b,'gue',4,(x,i,id,done)=>{const q=C.GUESS[i];
  x.innerHTML=`<div class="split big"><div class="cover"><img class="photo" src="${PHOTOS[q[0]]}" alt="Hidden photo">${Array.from({length:12},(_,k)=>`<button data-k="${k}" aria-label="Open part ${k+1}">${k+1}</button>`).join('')}</div><div class="side"><h2 class="ask">Guess it!</h2><p class="hint">Choose a number. Then make one guess.</p><div class="row"><button class="help" data-help="Is it a ______? / I think it's a ______.">Help</button></div><button class="btn" id="ck">Show the answer</button><div class="res"></div></div></div>`;
  $$('[data-k]',x).forEach(k=>k.onclick=()=>{k.classList.add('gone');play('_ok')});
  $('#ck').onclick=()=>{$$('[data-k]',x).forEach(k=>k.classList.add('gone'));$('#ck').remove();play('u'+i);$('.res',x).innerHTML=`<div class="rule"><p>${esc(q[1])}</p></div><br><div class="row"><button class="btn soft" data-say="u${i}">Listen again</button></div>`;award(id,true);done()}},next)];

/* ---- 6 grammar ---- */
function grammar(){tabbed('grammar',['Questions','Your turn: pictures','Your turn: sentences'],[
 (b,next)=>deck(b,'gram',8,(x,i,id,done)=>{const g=C.GRAM[i];x.innerHTML=`<h2 class="ask">${esc(g[0])}</h2><br><div class="opts line">${g[1].map(o=>`<button class="opt">${esc(o)}</button>`).join('')}</div><br><div class="box"></div>`;
   choose(x,g[1],g[2],()=>{award(id,true);done();play('g'+i);$('.box',x).innerHTML=`<div class="rule"><h3>${mk(g[3])}</h3><p>${mk(g[4])}</p><br><button class="spk" data-say="g${i}" style="margin:auto" aria-label="Listen">${ic('speaker_high_volume')}</button></div>`})},next),
 (b,next)=>deck(b,'say',8,(x,i,id,done)=>{const s=C.SAY[i],no=/isn't/.test(s[4]);x.innerHTML=`<div class="split"><div class="${no?'none':''}"><img class="photo" src="${PHOTOS[s[0]]}" alt="Photo to talk about"></div><div class="side"><h2 class="ask">${C.UNIT.say}</h2><p class="hint">${s[4].endsWith('?')?'Ask a question about it.':'Say a full sentence.'}</p><div class="row"><button class="btn soft" id="hp">Help</button><button class="btn" id="ck">Show the answer</button></div><div class="res"></div></div></div>`;
   $('#hp').onclick=()=>{$('.res',x).innerHTML=`<div class="prompt"><span>${s[1]}</span><span class="v">${s[2]}</span><span>${s[3]}</span></div>`};
   $('#ck').onclick=()=>{play('s'+i);$('#ck').remove();$('#hp').remove();$('.res',x).innerHTML=`<div class="rule"><p>${mk(s[4])}</p></div><br><div class="row"><button class="btn soft" data-say="s${i}">Listen again</button></div>`;award(id,true);done()}},next),
 (b,next)=>deck(b,'fix',4,(x,i,id,done)=>{
   if(i%2===0){const n=i/2,f=C.FIX[n],w=f[0].split(' ');x.innerHTML=`<h2 class="ask">Find the wrong word</h2><p class="hint">Tap it, then say the correct sentence.</p><br><div class="tapw">${w.map(t=>`<button>${esc(t)}</button>`).join('')}</div><br><div class="row after"></div>`;
    $$('.tapw button',x).forEach((q,j)=>q.onclick=()=>{if(x.dataset.ok)return;if(j===f[1]){x.dataset.ok=1;q.className='ok';q.innerHTML=`<s>${esc(w[j])}</s>${esc(f[2])}`;play('f'+n);award(id,true);done();$('.after',x).innerHTML=`<span class="sent">${esc(f[3])}</span>${spk('f'+n)}`}else{q.className='';void q.offsetWidth;q.className='no';play('_bad')}})}
   else{const n=(i-1)/2,o=C.ORD[n];x.innerHTML=`<h2 class="ask">Put the words in order</h2><br><div class="slot"></div><br><div class="chips"></div><div class="row after"></div>`;
    order(x,o[1],slot=>{slot.innerHTML=`<span class="sent">${esc(o[0])}</span>`;play('o'+n);award(id,true);done();$('.after',x).innerHTML=spk('o'+n)})}},next)])}

/* ---- 7 idioms ---- */
function idioms(){main.innerHTML=frame();deck($('.body'),'idi',2,(x,i,id,done)=>{const d=C.IDI[i];
 x.innerHTML=`<div class="pair">${d[1].map(ic).join('')}</div><h2 class="ask">&ldquo;${esc(d[0])}&rdquo;</h2><p class="hint">What does it mean?</p><br><div class="opts line">${d[2].map(o=>`<button class="opt">${esc(o)}</button>`).join('')}</div><br><div class="box"></div>`;
 choose(x,d[2],d[3],()=>{award(id,true);done();play('i'+i);$('.box',x).innerHTML=`<div class="rule"><h3>${esc(d[4])}</h3><p>Everyone answers: <b>${esc(d[5][0])}</b></p><p><mark>${esc(d[5][1])}</mark></p><br><div class="row"><button class="btn or" data-say="i${i}">Listen</button><button class="btn soft" data-say="j${i}">Hear the question</button></div></div>`})},()=>finish('idioms'))}

/* ---- 8 listening ---- */
const rec=FLOW||MODE?new Audio():new Audio(BASE+'listen.mp3');rec.preload='metadata';
// A2: after the questions, the class tells the story again, one sentence each
function listening(){if(!A2){main.innerHTML=frame();listen($('.body'),()=>finish('listening'));return}
 tabbed('listening',['Listen','Tell it again'],[listen,(b,next)=>{const draw=()=>{b.innerHTML=`<h2 class="ask">Tell the story again</h2><p class="hint">One student, one sentence. Use the words to remember.</p><div class="ret">${C.RETELL.map((w,i)=>`<button data-r="${i}" class="${S.got['ret'+i]?'done':''} ${i===S.turn?'on':''}"><b>${i+1}</b><span>${esc(w)}</span><small>${esc(S.names[i])}</small></button>`).join('')}</div><div class="row"><button class="btn" id="rt">Rate ${esc(S.names[S.turn])}</button><button class="btn or" id="ns">Next student</button><button class="btn soft" id="nx">Finish</button></div>`;
  $$('[data-r]',b).forEach(q=>q.onclick=()=>setTurn(+q.dataset.r));$('#rt').onclick=()=>award('ret'+S.turn,true);$('#ns').onclick=()=>setTurn(S.turn+1);$('#nx').onclick=next};onTurn=draw;S.turn=0;drawPlayers();draw()}])}
function listen(b,next,D={text:C.STORY,qs:C.LQ},key='lis'){b.innerHTML=`<div class="player"><img class="i" src="${ICONS.headphone}" alt=""><button class="btn or" id="pl">Play</button><input type="range" id="sk" min="0" max="100" value="0" step="0.1" aria-label="Move in the recording"><time id="tm">0:00</time><button class="btn soft" id="sl" aria-pressed="false">Slow</button><button class="btn soft" id="sc">Show the text</button></div><p class="script" hidden></p><div class="dk"></div>`;
 const f=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
 const up=()=>{const p=$('#pl');if(!p)return;p.textContent=rec.paused?'Play':'Pause';if(rec.duration){$('#sk').value=rec.currentTime/rec.duration*100;$('#tm').textContent=f(rec.currentTime)+' / '+f(rec.duration)}};
 ['play','pause','timeupdate','loadedmetadata','ended'].forEach(e=>rec['on'+e]=up);up();
 $('#pl').onclick=()=>{hush();rec.paused?rec.play().catch(()=>{}):rec.pause()};
 $('#sk').oninput=e=>{if(rec.duration)rec.currentTime=e.target.value/100*rec.duration};
 $('#sl').onclick=e=>{const s=rec.playbackRate===1;rec.playbackRate=s?.8:1;e.target.setAttribute('aria-pressed',s);e.target.textContent=s?'Normal speed':'Slow'};
 $('#sc').onclick=e=>{const s=$('.script');s.textContent=D.text;s.hidden=!s.hidden;e.target.textContent=s.hidden?'Show the text':'Hide the text'};
 rec.playbackRate=1;
 deck($('.dk'),key,D.qs.length,(x,i,id,done)=>{const q=D.qs[i];x.innerHTML=`<div class="row"><h2 class="ask">${esc(q[0])}</h2>${FLOW?'':spk('q'+i)}</div><br><div class="opts line">${q[1].map(o=>`<button class="opt">${esc(o)}</button>`).join('')}</div>`;choose(x,q[1],q[2],()=>{award(id);done()})},next)}

/*FLOW*/
/* ---- activities for the units built from the app: every tab in C.FLOW is [name, activity, its data] ---- */
function flow(f){const [id,,,,tabs]=f;tabbed(id,tabs.length>1?tabs.map(t=>t[0]):null,tabs.map((t,i)=>(b,next)=>ACT[t[1]](b,next,t[2],id+'-'+i+'-')))}
const nameAt=i=>esc(S.names[(i+8)%8]);
const rateMany=(who,id)=>{const t=S.turn;who.forEach(i=>{S.turn=(i+8)%8;award(id+S.turn,true)});S.turn=t};
const say2=(k)=>k?spk(k):'';
const talkIn=n=>n===60?'1 minute':n%60?n+' seconds':n/60+' minutes';
// a countdown for one speaker
function counter(b,n){const q=$('[data-sec]',b);if(!q)return;q.onclick=()=>{q.disabled=true;let l=n;q.textContent=l;const k=setInterval(()=>{if(!q.isConnected)return clearInterval(k);q.textContent=--l;if(l<=0){clearInterval(k);play('_win');q.disabled=false;q.textContent='Time! Start again'}},1000);timers.push(k)}}
const secBtn=n=>`<button class="btn or" data-sec>Start ${talkIn(n)}</button>`;
const face=t=>{const [h,m]=t.split(':').map(Number),L=(a,r,w)=>`<line x1="50" y1="50" x2="${50+r*Math.sin(a)}" y2="${50-r*Math.cos(a)}" stroke="#0C6115" stroke-width="${w}" stroke-linecap="round"/>`;
 return `<svg class="face" viewBox="0 0 100 100" role="img" aria-label="Clock"><circle cx="50" cy="50" r="46" fill="#fff" stroke="#1D940D" stroke-width="5"/>${Array.from({length:12},(_,i)=>`<text x="${50+36*Math.sin((i+1)*Math.PI/6)}" y="${54-36*Math.cos((i+1)*Math.PI/6)}" text-anchor="middle" font-size="11" font-weight="700" fill="#24402a">${i+1}</text>`).join('')}${L((h%12+m/60)*Math.PI/6,20,5)}${L(m*Math.PI/30,30,3.4)}<circle cx="50" cy="50" r="3.5" fill="#FBA204"/></svg>`};
const ACT={
 before:(b,next)=>oneQuestion(b,'before',next),
 after:(b,next)=>oneQuestion(b,'after',next),
 // pictures: say the word, tap to check. With d.see the words are open first, and one button hides them
 pics(b,next,d){let hide=!d.see;const draw=()=>{b.innerHTML=`<h2 class="ask">${esc(d.t)}</h2><p class="hint">${hide?'Say the word first. Then tap the picture to check.':'Tap, listen and repeat. Then hide the words.'}</p><div class="words">${d.list.map((w,i)=>`<button class="word pic ${hide?'':'open'}" data-w="${i}" aria-label="Picture ${i+1}, tap to check">${w[1]?ic(w[1]):`<b class="num">${esc(w[4])}</b>`}<b>${hide?'?':esc(w[0])}</b><span>${hide?'':esc(w[3]||'')}</span></button>`).join('')}</div><div class="row">${d.see?`<button class="btn" id="hd">${hide?'Show the words':'Hide the words'}</button>`:''}<button class="btn or" id="nx">Next</button></div>`;
   $$('.pic',b).forEach(q=>q.onclick=()=>{const w=d.list[q.dataset.w],again=q.classList.contains('open');if(!again){$('b:not(.num)',q).textContent=w[0];$('span',q).textContent=w[3]||'';q.classList.add('open')}play(w[2])});
   if($('#hd'))$('#hd').onclick=()=>{hide=!hide;draw()};$('#nx').onclick=next};draw()},
 // one card for each student: a question, picture or photo; then the answer
 cards(b,next,d,key){deck(b,key,d.list.length,(x,i,id,done)=>{const c=d.list[i],me=nameAt(S.turn),fr=nameAt(S.turn+1);
   const top=`${c.clock?face(c.clock):''}<h2 class="ask ${c.q&&c.q.length>70?'sm':''}">${c.p?ic(c.p)+' ':''}${mk(c.q||d.q||'')}</h2>${c.qa&&!c.hear?`<div class="row">${spk(c.qa)}</div>`:''}${c.hear?`<div class="row"><button class="btn or" data-say="${c.qa}">Listen</button></div>`:''}<p class="hint">${esc(c.k||d.k||'')}</p>`;
   const helpT=c.h||d.h,act=c.o?`<div class="opts line">${c.o.map(o=>`<button class="opt">${esc(o)}</button>`).join('')}</div>`:c.ch||d.ch?`<div class="ad">${(c.ch||d.ch).map(a=>`<button data-a="${esc(a)}">${/^I (agree|disagree|don't)/.test(a)?ic(a==='I agree'?'thumbs_up':'thumbs_down'):''}${esc(a)}</button>`).join('')}</div>`:`<div class="row">${helpT?`<button class="help" data-help="${esc(helpT)}">Help</button>`:''}${c.sec||d.sec?secBtn(c.sec||d.sec):''}${c.r?`<button class="btn" id="ck">${d.show||'Show the answer'}</button>`:`<button class="btn" id="rt">Rate ${me}</button>`}</div>`;
   const tail='<div class="res"></div>';
   x.innerHTML=c.ph?`<div class="split big"><img class="photo" src="${PHOTOS[c.ph]}" alt="Photo to talk about"><div class="side">${top}${act}${tail}</div></div>`:top+'<br>'+act+tail;
   const open=()=>{const th=c.then||d.then;$('.res',x).innerHTML=`<div class="rule">${c.r?`<${c.r.length>90?'p':'h3'}>${mk(c.r)}</${c.r.length>90?'p':'h3'}>`:''}${c.n?`<p>${mk(c.n)}</p>`:''}${th?`<p class="then">${esc(th).replace('{B}',fr)}</p>`:''}${c.ra?`<div class="row">${spk(c.ra)}</div>`:''}</div>`;if(c.ra)play(c.ra);award(id,true);done()};
   if(c.o)choose(x,c.o,c.a,()=>{play('_ok');open()});
   $$('[data-a]',x).forEach((k,j,a)=>k.onclick=()=>{a.forEach(z=>z.className=z===k?'pick':'un');$('.res',x).innerHTML=`<div class="speak">${esc(k.dataset.a)}, because ______. <em>Now ${fr}: what do you think?</em></div>`;if(!x.dataset.ok){x.dataset.ok=1;const t=S.turn;award(id,true);S.turn=(t+1)%8;award(id+'b',true);S.turn=t;done()}});
   if($('#ck',x))$('#ck',x).onclick=()=>{const r=$('#ck',x).parentNode;$('#ck',x).remove();if(!r.children.length)r.remove();open()};
   if($('#rt',x))$('#rt',x).onclick=()=>{award(id,true);done()};
   counter(x,c.sec||d.sec)},next)},
 video(b,next,d){b.innerHTML=`<h2 class="ask">${esc(d.t)}</h2><video controls playsinline preload="metadata" poster="${BASE}${d.poster}" src="${BASE}${d.src}"></video><div class="row"><button class="btn or" id="nx">${esc(d.next||'Next')}</button></div>`;$('#nx').onclick=next},
 // the conversation: read it in pairs, then with hidden words
 role(b,next,d,key){let hide=false;const P=[...new Set(d.lines.map(l=>l[0]))];const draw=()=>{b.innerHTML=`<div class="row"><button class="btn ${hide?'soft':''}" id="m0">Read</button><button class="btn ${hide?'':'soft'}" id="m1">Hide the key words</button></div><div class="lines">${d.lines.map(l=>{let t=esc(l[1]);if(hide&&l[2]){const g=esc(l[2]);t=t.replace(g,`<button class="gap" aria-label="Show the hidden words">${g}</button>`)}return `<div class="ln ${l[0]===P[1]?'b':''}"><span class="who">${esc(l[0])}</span>${say2(l[3])}<p>${t}</p></div>`}).join('')}</div><div class="row"><button class="btn" id="star">Rate the two students</button><button class="btn or" id="ns">Next two students</button><button class="btn soft" id="nx">Finish</button></div>`;
   $('#m0').onclick=()=>{hide=false;draw()};$('#m1').onclick=()=>{hide=true;draw()};$$('.gap',b).forEach(g=>g.onclick=()=>g.classList.add('show'));
   $('#star').onclick=()=>rateMany([S.turn,S.turn+1],key);$('#ns').onclick=()=>{setTurn(S.turn+2);toast(S.names[S.turn]+' and '+S.names[(S.turn+1)%8])};$('#nx').onclick=next};draw()},
 // each student gets their own questions. The example answer comes after the student speaks
 talk(b,next,d,key){const n=Math.floor(d.list.length/8)||1;const draw=()=>{const t=S.turn,q=d.list.slice(t*n,t*n+n);
   b.innerHTML=`<h2 class="ask">${nameAt(t)}, ${n>1?`answer your ${n} questions`:'answer the question'}</h2><p class="hint">${esc(d.k||'Say at least two sentences for every question.')}</p><div class="qs">${q.map((x,j)=>`<div class="q ${S.got[key+t+j]?'done':''}">${x[1]?spk(x[1]):`<span class="spk go">${ic('speech_balloon')}</span>`}<b>${esc(x[0])}</b>${x[2]?`<button class="help" data-help="${esc(x[2])}">Example</button>`:''}<button class="st" data-j="${j}" aria-label="Rate this answer">${ic('star')}<small>${S.got[key+t+j]||''}</small></button></div>`).join('')}</div><div class="row"><button class="btn or" id="ns">Next student</button><button class="btn soft" id="nx">Finish</button></div>${pad()}`;bindPad(b);
   $$('.st',b).forEach(x=>x.onclick=()=>award(key+t+x.dataset.j,true));$('#ns').onclick=()=>setTurn(t+1);$('#nx').onclick=next};onTurn=draw;draw()},
 // two students: one asks, one answers, then they change
 ask(b,next,d,key){let open=[],base=S.turn,swap=false;const h=d.list.length/2;const draw=()=>{const x=(base+1)%8,t=swap?x:base,p=swap?base:x,o=(base%4<2)!==swap?0:h;
   b.innerHTML=`<h2 class="ask">${nameAt(t)} asks, ${nameAt(p)} answers</h2><p class="hint">${nameAt(t)}, ${d.cue?'look at the topic and make a question':'ask, then ask one more question of your own'}. ${nameAt(p)}, answer and say why.</p><div class="cue4">${d.list.slice(o,o+h).map((q,i)=>`<div class="${open.includes(i)||!d.cue?'on':''}">${d.cue?`${ic(q[1])}<b>${esc(q[0])}</b>`:''}${open.includes(i)||!d.cue?`<p>${esc(q[2])}</p>${say2(q[3])}`:`<button class="help" data-o="${i}">Show the question</button>`}</div>`).join('')}</div>
   <div class="row"><button class="btn" id="two">Rate the two students</button><button class="btn soft" id="sw">Change: ${nameAt(p)} asks</button><button class="btn or" id="np">Next two students</button><button class="btn soft" id="nx">Finish</button></div>${pad()}`;
   $$('[data-o]',b).forEach(q=>q.onclick=()=>{const i=+q.dataset.o;open.push(i);draw();if(d.list[o+i][3])play(d.list[o+i][3])});
   $('#two').onclick=()=>rateMany([t,p],key+(swap?'s':'')) ;$('#sw').onclick=()=>{open=[];swap=!swap;closeRate();draw()};$('#np').onclick=()=>setTurn(base+2);$('#nx').onclick=next;bindPad(b)};
  onTurn=()=>{if(S.turn!==base){base=S.turn;open=[];swap=false;draw()}};draw()},
 report(b,next,d,key){const draw=()=>{const t=S.turn,p=t%2?t-1:t+1;b.innerHTML=`<h2 class="ask">${nameAt(t)}, tell us about ${nameAt(p)}</h2><p class="hint">What did you learn? Say 4 sentences without help.</p><div class="rep">${d.list.map(r=>`<button data-r><b>?</b><span>${esc(r).replace(/\{B\}/g,nameAt(p))}</span></button>`).join('')}</div><div class="row"><button class="btn" id="rt">Rate ${nameAt(t)}</button><button class="btn or" id="ns">Next student</button><button class="btn soft" id="nx">Finish</button></div>${pad()}`;
   $$('[data-r]',b).forEach(q=>q.onclick=()=>q.classList.add('on'));$('#rt').onclick=()=>award(key+t,true);$('#ns').onclick=()=>setTurn(t+1);$('#nx').onclick=next;bindPad(b)};onTurn=draw;draw()},
 // a real situation for two students: each one sees what they want
 act(b,next,d,key){deck(b,key,d.list.length,(x,i,id,done)=>{const c=d.list[i],t=S.turn;x.innerHTML=`<h2 class="ask">${ic(c.p)} ${esc(c.t)}</h2><div class="roles"><div><b>${nameAt(t)}</b><p>${esc(c.a)}</p></div><div class="r2"><b>${nameAt(t+1)}</b><p>${esc(c.b)}</p></div></div><div class="useful" hidden>${c.u.map(u=>`<span>${esc(u)}</span>`).join('')}</div><div class="row"><button class="btn soft" id="hp">Help</button>${secBtn(d.sec||90)}<button class="btn" id="two">Rate the two students</button></div>${pad()}`;
   $('#hp').onclick=()=>{const u=$('.useful',x);u.hidden=!u.hidden;$('#hp').textContent=u.hidden?'Help':'Hide the help'};$('#two').onclick=()=>{rateMany([t,t+1],id);done()};counter(x,d.sec||90);bindPad(x)},next)},
 // a friend has a problem: the others give advice, and the friend chooses the best
 clinic(b,next,d,key){deck(b,key,d.list.length,(x,i,id,done)=>{const c=d.list[i],t=S.turn;x.innerHTML=`<h2 class="ask">${ic(c[1])} ${nameAt(t)} has a problem</h2><div class="say1"><p>${esc(c[0])}</p>${say2(c[2])}</div><p class="hint">${nameAt(t)}, say the problem in your own words. Then three friends give advice. Choose the best advice!</p><div class="three">${[1,2,3].map(k=>`<button data-v="${k}"><b>${nameAt(t+k)}</b><span>${esc(d.start[k-1])}</span></button>`).join('')}</div>`;
   $$('[data-v]',x).forEach(q=>q.onclick=()=>{$$('[data-v]',x).forEach(z=>z.className=z===q?'yes':'');play('_win');toast(S.names[(t+ +q.dataset.v)%8]+' is the best doctor!');rateMany([t+ +q.dataset.v,t],id);done()})},next)},
 // four students choose together
 group(b,next,d,key){let pick=-1,help=false;const draw=()=>{const g=S.turn<4?0:4,m=d.list[(g?1:0)%d.list.length];
   b.innerHTML=`<h2 class="ask sm">${ic(m.p)} ${esc(m.t)}</h2><p class="hint">${esc(d.k||'First, each student speaks for one choice. Then talk together and choose one.')}</p><div class="ppl">${m.o.map((p,i)=>`<button data-c="${i}" class="${i===pick?'on':''}">${ic(p[0])}<b>${esc(p[1])}</b>${p[2].map(f=>`<span class="${f[0]==='+'?'pl':f[0]==='-'?'mi_':''}">${esc(f.replace(/^[+-] ?/,''))}</span>`).join('')}<small>${nameAt(g+i)} speaks for this</small></button>`).join('')}</div>${pick>=0?`<div class="speak">You chose <em>${esc(m.o[pick][1])}</em>. Give us two reasons!</div>`:''}${help?`<div class="useful">${d.u.map(u=>`<span>${esc(u)}</span>`).join('')}</div>`:''}
   <div class="row"><button class="btn soft" id="hp">${help?'Hide the help':'Help'}</button><button class="btn" id="r4">Rate the four students</button><button class="btn or" id="og">The other group</button><button class="btn soft" id="nx">Finish</button></div>${pad()}`;
   $$('[data-c]',b).forEach(q=>q.onclick=()=>{pick=+q.dataset.c;draw()});$('#hp').onclick=()=>{help=!help;draw()};$('#r4').onclick=()=>rateMany([g,g+1,g+2,g+3],key);$('#og').onclick=()=>{pick=-1;setTurn(g?0:4)};$('#nx').onclick=next;bindPad(b)};onTurn=draw;draw()},
 // one student starts the story, three friends continue
 build(b,next,d,key){deck(b,key,d.list.length,(x,i,id,done)=>{const c=d.list[i],t=S.turn;x.innerHTML=`<h2 class="ask sm">${esc(c[0])}</h2><p class="hint">Four students, one story. Every student says two sentences and uses one picture.</p><div class="st4">${c[1].map((p,k)=>`<div>${ic(p)}<b>${nameAt(t+k)}</b><span>${['One day, ______.','Suddenly, ______.','So, ______.','In the end, ______.'][k]}</span></div>`).join('')}</div><div class="row">${secBtn(120)}<button class="btn" id="r4">Rate the four students</button></div>`;
   $('#r4').onclick=()=>{rateMany([t,t+1,t+2,t+3],id);done()};counter(x,120)},()=>next())},
 // two teams and one idea
 debate(b,next,d,key){let help=false,k=0,sw=false,open={};const draw=()=>{const m=d.list[k],T=[sw?4:0,sw?0:4];
   b.innerHTML=`<h2 class="ask sm">${ic(m.p)} ${esc(m.t)}</h2><div class="deb">${[['Team A: you agree',m.f],['Team B: you disagree',m.g]].map(([n,l],s)=>`<div class="${s?'r2':''}"><h3>${n}</h3><small>${[0,1,2,3].map(i=>nameAt(T[s]+i)).join(', ')}</small>${l.map((q,i)=>`<button data-i="${s}${i}">${open[k+''+s+i]?esc(q):'Idea '+(i+1)+': tap if you need it'}</button>`).join('')}<button class="btn" data-t="${s}">Rate this team</button></div>`).join('')}</div>
   <div class="useful" ${help?'':'hidden'}><span>I see your point, but ______.</span><span>That may be true. However, ______.</span><span>Let me give you an example.</span></div>
   <div class="row">${secBtn(60)}<button class="btn soft" id="hp">${help?'Hide the help':'Help'}</button><button class="btn soft" id="sw">Change sides</button><button class="btn or" id="nm">${k<d.list.length-1?'Next debate':'First debate'}</button><button class="btn soft" id="nx">Finish</button></div>${pad()}`;
   $$('[data-i]',b).forEach(q=>q.onclick=()=>{open[k+q.dataset.i]=1;draw()});$$('[data-t]',b).forEach(q=>q.onclick=()=>rateMany([0,1,2,3].map(i=>T[+q.dataset.t]+i),key+k));
   $('#hp').onclick=()=>{help=!help;draw()};$('#sw').onclick=()=>{sw=!sw;draw()};$('#nm').onclick=()=>{k=(k+1)%d.list.length;draw()};$('#nx').onclick=next;counter(b,60);bindPad(b)};draw()},
 // a case: four people, four different goals, one decision
 case(b,next,d,key){let help=false,open=[];const draw=()=>{const g=S.turn<4?0:4;
   b.innerHTML=`<h2 class="ask sm">${ic(d.p)} ${esc(d.t)}</h2><p class="casep">${esc(d.x)}</p><div class="ppl goals">${d.roles.map((p,i)=>`<button data-c="${i}" class="${open.includes(i)?'on':''}">${ic(p[0])}<b>${esc(p[1])}</b><small>${nameAt(g+i)}</small>${open.includes(i)?`<span>${esc(p[2])}</span>`:'<span>Tap to see your goal</span>'}</button>`).join('')}</div>${help?`<div class="useful">${d.u.map(u=>`<span>${esc(u)}</span>`).join('')}</div>`:''}
   <div class="row">${secBtn(240)}<button class="btn soft" id="hp">${help?'Hide the help':'Help'}</button><button class="btn" id="r4">Rate the four students</button><button class="btn or" id="og">The other group</button><button class="btn soft" id="nx">Finish</button></div>${pad()}`;
   $$('[data-c]',b).forEach(q=>q.onclick=()=>{const i=+q.dataset.c;open.includes(i)?open.splice(open.indexOf(i),1):open.push(i);draw()});$('#r4').onclick=()=>rateMany([g,g+1,g+2,g+3],key);$('#hp').onclick=()=>{help=!help;draw()};$('#og').onclick=()=>{open=[];setTurn(g?0:4)};$('#nx').onclick=next;counter(b,240);bindPad(b)};onTurn=draw;draw()},
 // a short presentation, then a hard question from a friend
 panel(b,next,d,key){deck(b,key,d.list.length,(x,i,id,done)=>{const c=d.list[i],t=S.turn;x.innerHTML=`<h2 class="ask sm">${ic(c[1])} ${esc(c[0])}</h2><p class="hint">${nameAt(t)}, you are the expert. Speak for ${talkIn(d.sec)} and cover the three points.</p><div class="three pts">${c[2].map((q,j)=>`<div><b>${j+1}</b><span>${esc(q)}</span></div>`).join('')}</div><div class="speak">${nameAt(t+1)}, ask a hard question: <em>${esc(d.ask[i%d.ask.length])}</em></div><div class="row">${secBtn(d.sec)}<button class="btn" id="two">Rate the two students</button></div>${pad()}`;
   $('#two').onclick=()=>{rateMany([t,t+1],id);done()};counter(x,d.sec);bindPad(x)},next)},
 // the rule: students make an example first, then open the card
 board(b,next,d){b.innerHTML=`<h2 class="ask">${esc(d.t)}</h2><p class="hint">Make an example first. Then tap the card to check.</p><div class="board n${d.list.length}">${d.list.map((r,i)=>`<button data-r="${i}"><b>${esc(r[0])}</b><small>${esc(r[1]||'')}</small><span>?</span></button>`).join('')}</div><div class="row"><button class="btn or" id="nx">Practice it</button></div>`;
  $$('[data-r]',b).forEach(q=>q.onclick=()=>{const r=d.list[q.dataset.r];if(!q.classList.contains('on')){q.classList.add('on');$('span',q).innerHTML=r[2].map(esc).join('<br>')}if(r[3])play(r[3])});$('#nx').onclick=next},
 // put the words in order (grammar only)
 order(b,next,d,key){deck(b,key,d.list.length,(x,i,id,done)=>{const o=d.list[i];x.innerHTML=`<h2 class="ask">Make the sentence</h2><p class="hint">Say it first, then tap the words.</p><div class="slot"></div><br><div class="chips"></div><div class="row after"></div>`;
   order(x,o[1],slot=>{slot.innerHTML=`<span class="sent">${esc(o[0])}</span>`;play(o[2]||'_ok');award(id,true);done();$('.after',x).innerHTML=say2(o[2])})},next)},
 // sounds: tap and repeat
 sounds(b,next,d){b.innerHTML=`<h2 class="ask">${esc(d.t)}</h2><p class="hint">${esc(d.k)}</p><div class="snd">${d.list.map(g=>`<div><h3>${esc(g[0])} <small>${esc(g[1])}</small></h3>${g[2].map(w=>`<button data-say="${w[2]}">${w[1]?ic(w[1]):''}${esc(w[0])}</button>`).join('')}</div>`).join('')}</div><div class="row"><button class="btn or" id="nx">Next</button></div>`;$('#nx').onclick=next},
 // find the word for every picture
 match(b,next,d,key){const w=mix(d.list.map((_,i)=>i));let on=-1,ok=0;b.innerHTML=`<h2 class="ask">Match the pictures and the words</h2><p class="hint">${nameAt(S.turn)} starts. After every pair, say a sentence. Then the next student plays.</p><div class="mat"><div>${d.list.map((p,i)=>`<button data-a="${i}" aria-label="Picture ${i+1}">${ic(p[1])}</button>`).join('')}</div><div>${w.map(i=>`<button data-b="${i}">${esc(d.list[i][0])}</button>`).join('')}</div></div><div class="row"><button class="btn or" id="nx">Next</button></div>`;
  $$('[data-a]',b).forEach(q=>q.onclick=()=>{if(q.classList.contains('ok'))return;$$('[data-a]',b).forEach(z=>z.classList.toggle('on',z===q));on=+q.dataset.a});
  $$('[data-b]',b).forEach(q=>q.onclick=()=>{if(on<0){toast('Tap a picture first');return}if(+q.dataset.b===on){[q,$(`[data-a="${on}"]`,b)].forEach(z=>{z.classList.remove('on');z.classList.add('ok')});play(d.list[on][2]);award(key+on,true);on=-1;if(++ok===d.list.length)burst()}else{play('_bad');toast('Try again')}});$('#nx').onclick=next},
 // a big wheel: spin it, a question comes out. Questions do not come back until all of them are used
 wheel(b,next,d,key){const N=d.slices.length,step=360/N,bagK=key+'bag',cntK=key+'cnt',seenK=key+'seen';
  S[bagK]=S[bagK]||{};S[cntK]=S[cntK]||Array(8).fill(0);S[seenK]=S[seenK]||Array.from({length:8},()=>[]);
  const COL=['#1D940D','#FBA204','#0C6115','#A1DC03'],P=(a,r)=>[50+r*Math.sin(a*Math.PI/180),50-r*Math.cos(a*Math.PI/180)].map(x=>x.toFixed(2)).join(' ');
  let rot=0,at=S.turn,busy=false;
  const disc=`<svg class="bigw" viewBox="0 0 100 100" aria-hidden="true"><g class="rot">${d.slices.map((c,i)=>`<path d="M50 50L${P(i*step-step/2,48)}A48 48 0 0 1 ${P(i*step+step/2,48)}Z" fill="${COL[i%4]}" stroke="#fff" stroke-width=".8"/>`).join('')}${d.slices.map((c,i)=>`<g transform="rotate(${i*step} 50 50)"><image href="${ICONS[d.cats[c].i]}" x="42.5" y="6.5" width="15" height="15"/>${/^Unit/.test(d.cats[c].n)?`<text x="50" y="28.5" text-anchor="middle" font-size="5.4" font-weight="800" fill="${i%4%2?'#22330a':'#fff'}">${d.cats[c].n}</text>`:''}</g>`).join('')}</g><circle cx="50" cy="50" r="48" fill="none" stroke="#0A2116" stroke-width="1.6"/><path d="M45.5 0H54.5L50 9Z" fill="#e33b2e" stroke="#fff" stroke-width=".8"/></svg>`;
  b.innerHTML=`<div class="wst"><div class="wleft"><div class="wbox">${disc}<button class="hub" id="sp">Spin</button></div></div><div class="wright"></div></div><div class="row"><button class="btn or" id="ns">Next student</button><button class="btn soft" id="nx">Finish</button></div>`;
  const R=$('.wright',b),G=$('.rot',b),tk=()=>{try{const o=ctx.createOscillator(),g=ctx.createGain();o.frequency.value=900;g.gain.setValueAtTime(.06,ctx.currentTime);g.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+.04);o.connect(g);g.connect(ctx.destination);o.start();o.stop(ctx.currentTime+.05)}catch(e){}};
  const intro=()=>{const n=S[cntK][S.turn];R.innerHTML=`<h2 class="ask">${nameAt(S.turn)}, ${esc(d.t)}</h2><p class="hint">${esc(d.k)}</p><div class="turns" aria-label="Turns played">${Array.from({length:d.turns},(_,i)=>`<i class="${i<n?'on':''}"></i>`).join('')}</div>`;$('#sp').disabled=false};
  const take=c=>{const L=d.cats[c].list.length;let q=S[bagK][c];if(!q||!q.length)q=S[bagK][c]=mix([...Array(L).keys()]);const i=q.pop();save();return i};
  const card=c=>{const K=d.cats[c],i=take(c),q=K.list[i],v=K.v?K.v+'_'+i:'',t=S.turn,id=key+'r'+(S.pos[key+'n']=(S.pos[key+'n']||0)+1);
   S[cntK][t]++;S[seenK][t].push(c);save();const num=S[cntK][t];
   const chip=`<div class="wchip">${ic(K.i)}<b>${esc(K.n)}</b><span>${esc(K.t)}</span></div>`,say=v?spk(v):'';
   const body=c==='rather'?`<div class="row"><h2 class="ask">Would you rather&hellip;</h2>${say}</div><div class="vs"><button>${ic(q[1])}${esc(q[0])}</button><b>or</b><button>${ic(q[3])}${esc(q[2])}</button></div><div class="speak">Choose, then tell us why.</div>`
    :c==='quick'?`<div class="five">${q[0].split(' / ').map(x=>`<b>${esc(x)}</b>`).join('')}</div>`
    :c==='act'?`<div class="row">${ic(q[2])}<h2 class="ask">${esc(q[0])}</h2></div><p class="how">${esc(q[1])}</p>`
    :`<div class="row">${q[2]?ic(q[2]):''}<h2 class="ask">${esc(q[0])}</h2>${say}</div>`;
   const h=q[1]&&!['rather','act'].includes(c)?q[1]:K.h,tw=d.twist&&num>1?d.twist[(num+t+i)%d.twist.length]:'';
   R.innerHTML=`${chip}${body}${tw?`<p class="twist">${ic('glowing_star')}<b>Bonus:</b> ${esc(tw)}</p>`:''}<div class="row">${h?`<button class="help" data-help="${esc(h)}">Help</button>`:''}${c==='act'?'':secBtn(30)}<button class="btn" id="rt">Rate ${nameAt(t)}</button></div><div class="turns" aria-label="Turns played">${Array.from({length:Math.max(d.turns,num)},(_,j)=>`<i class="${j<num?'on':''}"></i>`).join('')}</div>`;
   $('#rt').onclick=()=>award(id,true);counter(R,30);if(v)play(v);
   $$('.vs button',R).forEach((k,j,a)=>k.onclick=()=>{a.forEach(z=>z.className=z===k?'pick':'un');$('.speak',R).innerHTML=`I'd rather <em>${esc(q[j*2])}</em>, because ______.`});
   if(innerWidth<900)R.scrollIntoView({behavior:'smooth',block:'start'})};
  $('#sp').onclick=()=>{if(busy)return;busy=true;wake();closeRate();$('#sp').disabled=true;stopTimers();
   const seen=S[seenK][S.turn],cats=[...new Set(d.slices)],fresh_=cats.filter(c=>!seen.includes(c)),pool=d.slices.map((c,i)=>i).filter(i=>!fresh_.length||fresh_.includes(d.slices[i])),k=any(pool);
   R.innerHTML=`<h2 class="ask">Where will it stop?</h2>`;
   const from=rot,to=from+1440+((360-k*step-from%360)%360+360)%360+(Math.random()-.5)*step*.6,T=3400,t0=performance.now();let last=Math.floor(from/step);
   const slow=matchMedia('(prefers-reduced-motion: reduce)').matches;
   const fr=now=>{if(!G.isConnected){busy=false;return}const p=slow?1:Math.min(1,(now-t0)/T),e=1-Math.pow(1-p,3.2);rot=from+(to-from)*e;G.setAttribute('transform',`rotate(${rot} 50 50)`);const z=Math.floor(rot/step+.5);if(z!==last){last=z;tk()}
    if(p<1)requestAnimationFrame(fr);else{busy=false;$('#sp').disabled=false;$('#sp').textContent='Again';play('_ok');later(()=>card(d.slices[k]),450)}};requestAnimationFrame(fr)};
  $('#ns').onclick=()=>{if(!busy)setTurn(S.turn+1)};$('#nx').onclick=next;
  onTurn=()=>{if(S.turn!==at&&!busy){at=S.turn;stopTimers();hush();$('#sp').textContent='Spin';intro();if(innerWidth<900)b.scrollIntoView({block:'start'})}};intro()},
 // role-play for two: one asks four questions, the other answers, then they change
 duo(b,next,d,key){let k=S.pos[key]||0,side=0,open=[],base=S.turn;const draw=()=>{const c=d.list[k],A=nameAt(base),B=nameAt(base+1),me=side?B:A,fr=side?A:B;
   b.innerHTML=`<div class="duo"><div class="row">${ic(c.p)}<h2 class="ask">${esc(c.t)}</h2></div><p class="hint">${esc(c.x)}</p><div class="roles"><div class="${side?'':'asks'}"><b>${A}</b><p>${esc(c.a)}</p>${side?'<small>Answers</small>':'<small>Asks</small>'}</div><div class="r2 ${side?'asks':''}"><b>${B}</b><p>${esc(c.b)}</p>${side?'<small>Asks</small>':'<small>Answers</small>'}</div></div>
   <p class="hint">${me}, make a question from each picture. ${fr}, answer like your role!</p><div class="cue4">${c.q[side].map((q,i)=>`<div class="${open.includes(i)?'on':''}">${ic(q[1])}<b>${esc(q[0])}</b>${open.includes(i)?`<p>${esc(q[2])}</p>${spk(q[3])}`:`<button class="help" data-o="${i}">Show the question</button>`}</div>`).join('')}</div>
   <div class="row"><button class="btn soft" id="sw">Change: ${fr} asks</button><button class="btn" id="two">Rate the two students</button><button class="btn or" id="np">Next two students</button><button class="btn soft" id="nx">Finish</button></div>${pad()}</div>`;
   $$('[data-o]',b).forEach(q=>q.onclick=()=>{const i=+q.dataset.o;open.push(i);draw();play(c.q[side][i][3])});
   $('#sw').onclick=()=>{side=1-side;open=[];closeRate();draw()};$('#two').onclick=()=>rateMany([base,base+1],key+k+'-');
   $('#np').onclick=()=>{k=(k+1)%d.list.length;S.pos[key]=k;setTurn(base+2)};$('#nx').onclick=next;bindPad(b)};
  onTurn=()=>{if(S.turn!==base&&!queue.length){base=S.turn;side=0;open=[];draw()}};draw()},
 // listen to the text and answer
 listen(b,next,d,key){rec.src=BASE+d.src;listen(b,next,d,key)},
 retell(b,next,d,key){let i=0,off=0;const N=d.list.length,draw=()=>{b.innerHTML=`<h2 class="ask">${esc(d.t||'Tell it again')}</h2><p class="hint">One student, one point. Use the words to remember.</p><div class="ret">${d.list.map((w,j)=>`<button data-r="${j}" class="${S.got[key+j]?'done':''} ${j===i?'on':''}">${w[0]?ic(w[0]):`<b>${j+1}</b>`}<span>${esc(w[1])}</span><small>${j===i?nameAt(S.turn):''}</small></button>`).join('')}</div><div class="row"><button class="btn" id="rt">Rate ${nameAt(S.turn)}</button><button class="btn or" id="ns">Next student</button><button class="btn soft" id="nx">Finish</button></div>`;
   $$('[data-r]',b).forEach(q=>q.onclick=()=>{i=+q.dataset.r;draw()});$('#rt').onclick=()=>award(key+i,true);$('#ns').onclick=()=>{i=(i+1)%N;setTurn(S.turn+1)};$('#nx').onclick=next};onTurn=draw;draw()}
};
/*END*/

/* ---- extra games: no clock, open them any time ---- */
// They use the words, photos and topics of the unit, so every unit has them.
const EXTRA=[['flash','Quick look','eyes','See a photo for 3 seconds. What did you see?'],['secret','Secret word','locked','Open the letters and find the word.'],['wheel','Lucky wheel','bullseye','Spin, then do what it says.'],['missing','What is missing?','detective','One picture goes away. Which one?'],
 ['race','20 seconds','stopwatch','Say as many words as you can.'],['lie','Find the lie','lying_face','Three sentences. One is not true!'],['chain','Memory chain','link','Remember it all and add one more.'],['story','Story time','open_book','Three photos, one funny story.']];
if(C.PLUS)EXTRA.unshift(...C.PLUS.map(g=>g.slice(0,4))); // the games made for this level come first
if(MODE&&C.WYR)EXTRA.push(['rather','Would you rather','balance_scale','Choose one and tell us why.'],['guess','Guess it','puzzle_piece','Open the photo part by part.']);
let timers=[],xid='';
const later=(f,t)=>{timers.push(setTimeout(f,t))},stopTimers=()=>{timers.forEach(t=>{clearTimeout(t);clearInterval(t)});timers=[]};
const any=a=>a[Math.floor(Math.random()*a.length)],some=(a,n)=>mix(a).slice(0,n);
const bag={};const pull=(k,n)=>{if(!bag[k]||!bag[k].length)bag[k]=mix([...Array(n).keys()]);return bag[k].pop()}; // no repeats until all are used
function extra(){main.innerHTML=`${frame()}`;$('.body').innerHTML=`<h2 class="ask">${MODE?'Speaking games':'Extra games'}</h2><p class="hint">${MODE?'Choose a game. You can stop at any time.':'Do you have time? Choose one. You can stop at any time.'}</p><div class="xg">${EXTRA.map(g=>`<button data-x="${g[0]}">${ic(g[2])}<b>${g[1]}</b><small>${g[3]}</small></button>`).join('')}</div>`;
 $$('[data-x]').forEach(b=>b.onclick=()=>go('extra-'+b.dataset.x))}
// a round for one student. draw fills the box, and stars go to a new id every round
function rounds(name,draw){main.innerHTML=frame();const b=$('.body');
 const show=()=>{stopTimers();hush();closeRate();S.pos.x=(S.pos.x||0)+1;save();xid='x'+S.pos.x;b.innerHTML=`<div class="xb"></div><div class="row"><button class="btn or" id="nr">Next student</button><button class="btn soft" id="mg">Another game</button></div>`;
  draw($('.xb',b),esc(S.names[S.turn]));$('#mg').onclick=()=>go('extra');$('#nr').onclick=()=>setTurn(S.turn+1)};
 onTurn=()=>{};show();onTurn=()=>{if(S.turn!==at){at=S.turn;show()}};let at=S.turn}
const told=(x,k,t)=>{$('.res',x).innerHTML=`<div class="rule"><p>${t}</p></div><br><div class="row"><button class="btn soft" data-say="${k}">Listen again</button></div>`;play(k);award(xid,true)};
const XG={
 flash:()=>rounds('flash',(x,n)=>{const i=pull('flash',C.WARM.length),w=C.WARM[i];
  x.innerHTML=`<div class="split big"><div class="flash"><img class="photo" src="${PHOTOS[w[0]]}" alt=""><button class="btn or" id="see">Show it for 3 seconds</button></div><div class="side"><h2 class="ask">${n}, look fast!</h2><p class="hint">Then tell us everything you saw: people, things, colors.</p><button class="help" data-help="I saw ______. There was ______.">Help</button><button class="btn" id="ck" disabled>Show the answer</button><div class="res"></div></div></div>`;
  const f=$('.flash',x),see=$('#see');see.onclick=()=>{f.classList.add('open');see.hidden=true;later(()=>{f.classList.remove('open');see.hidden=false;see.textContent='Look again';$('#ck')&&($('#ck').disabled=false)},3000)};
  $('#ck').onclick=()=>{stopTimers();f.classList.add('open');see.remove();$('#ck').remove();told(x,'p'+i,esc(w[1])+'.')}}),
 secret:()=>rounds('secret',(x,n)=>{const i=pull('secret',C.WORDS.length),w=C.WORDS[i];
  x.innerHTML=`<h2 class="ask">${n}, what is the secret word?</h2><p class="hint">Tap a box to open a letter. Fewer letters, more stars!</p><div class="lets">${[...w[0]].map(c=>/[a-z]/i.test(c)?`<button data-c="${c}" aria-label="Open a letter">?</button>`:`<i>${c===' '?'&nbsp;':c}</i>`).join('')}</div><div class="row"><button class="help" data-help="${esc(w[2])}">Help</button><button class="btn" id="ck">Show the answer</button></div><div class="res"></div>`;
  const op=b=>{b.textContent=b.dataset.c;b.className='open'};$$('[data-c]',x).forEach(b=>b.onclick=()=>{op(b);play('_ok')});
  $('#ck').onclick=()=>{$$('[data-c]',x).forEach(op);$('#ck').parentNode.remove();told(x,'w'+i,'Now use it in a sentence!')}}),
 wheel:()=>rounds('wheel',(x,n)=>{const T=C.TALK,D=['Say 3 sentences about it.','Ask a friend 2 questions about it.','Talk about it for 20 seconds.','Say one good thing and one bad thing about it.'];
  x.innerHTML=`<div class="split"><div class="whl"><div class="disc">${T.map((t,i)=>`<span style="--a:${i*45}deg">${ic(t[1])}</span>`).join('')}</div><b class="pin"></b><button class="btn or" id="sp">Spin</button></div><div class="side"><h2 class="ask">${n}, spin the wheel!</h2><div class="res"></div></div></div>`;
  $('#sp').onclick=()=>{const k=pull('wheel',T.length),d=$('.disc',x);$('#sp').disabled=true;d.style.transform=`rotate(${1800-k*45}deg)`;
   later(()=>{play('_ok');$('.res',x).innerHTML=`<div class="rule"><h3>${esc(T[k][0])}</h3><p>${any(D)}</p></div>`;award(xid,true)},3100)}}),
 missing:()=>rounds('missing',(x,n)=>{const p=some([...C.HABITS.keys()],6),gone=any(p);
  const cards=a=>a.map(i=>`<div>${i<0?'<b>?</b>':ic(C.HABITS[i][2])}</div>`).join('');
  x.innerHTML=`<h2 class="ask">${n}, look and remember!</h2><p class="hint">Say the 6 pictures. Then one goes away.</p><div class="cards">${cards(p)}</div><div class="row"><button class="btn" id="hd">Take one away</button></div><div class="res"></div>`;
  $('#hd').onclick=()=>{$('.ask',x).textContent=S.names[S.turn]+', what is missing?';$('.hint',x).textContent='Say a full sentence.';$('.cards',x).innerHTML=cards(mix(p.map(i=>i===gone?-1:i)));const h=$('#hd');h.textContent='Show the answer';
   h.onclick=()=>{h.parentNode.remove();$$('.cards div',x).forEach(d=>{if($('b',d))d.innerHTML=ic(C.HABITS[gone][2])});told(x,'h'+gone,`${esc(C.UNIT.pick[5])} <mark>${esc(C.HABITS[gone][0])}</mark>.`)}}}),
 race:()=>rounds('race',(x,n)=>{const t=C.TALK[pull('race',C.TALK.length)];let c=0,l=20;S.race=S.race||{};
  x.innerHTML=`<div class="row"><h2 class="ask">${n}: ${esc(t[0])}</h2>${ic(t[1])}</div><p class="hint">Say all the words you know about it. Teacher, tap for every good word.</p><div class="rc"><div><small>Seconds</small><b id="sec">20</b></div><button class="btn or" id="plus" disabled>+1 word</button><div><small>Words</small><b id="cnt">0</b></div></div><div class="row"><button class="btn" id="st">Start</button></div><p class="hint" id="best">${Object.keys(S.race).length?'Best so far: '+(k=>esc(S.names[k])+', '+S.race[k]+' words')(Object.keys(S.race).sort((a,b)=>S.race[b]-S.race[a])[0]):''}</p>`;
  $('#plus').onclick=()=>{$('#cnt').textContent=++c};
  $('#st').onclick=()=>{$('#st').remove();$('#plus').disabled=false;const who=S.turn,k=setInterval(()=>{$('#sec').textContent=--l;if(l)return;clearInterval(k);play('_win');later(()=>{if($('#plus'))$('#plus').disabled=true;S.race[who]=Math.max(S.race[who]||0,c);save()},2500);award(xid,true)},1000);timers.push(k)}}),
 lie:()=>rounds('lie',(x,n)=>{const t=C.TALK[pull('lie',C.TALK.length)];
  x.innerHTML=`<div class="row"><h2 class="ask">${n}, tell us 3 things!</h2>${ic(t[1])}</div><p class="hint">Talk about you. Topic: ${esc(t[0])}. Two are true and one is a lie. Friends, find the lie!</p><div class="three">${[1,2,3].map(i=>`<button data-v="${i}"><b>${i}</b><span>Is this the lie?</span></button>`).join('')}</div><div class="row"><button class="help" data-help="I think number ___ is a lie, because ______.">Help for friends</button></div>`;
  $$('[data-v]',x).forEach(b=>b.onclick=()=>{$$('[data-v]',x).forEach(q=>{q.className=q===b?'lie':'yes';$('span',q).textContent=q===b?'It is a lie!':'It is true.'});play('_win');award(xid,true)})}),
 story:()=>rounds('story',(x)=>{const P=C.WARM.map(w=>w[0]).concat(C.SAY.map(w=>w[0])).filter((v,i,a)=>a.indexOf(v)===i),p=some(P,3),t=S.turn;
  x.innerHTML=`<h2 class="ask">Make one story together</h2><p class="hint">Three students, three photos. Be funny!</p><div class="st3">${p.map((q,i)=>`<div><img class="photo" src="${PHOTOS[q]}" alt="Photo ${i+1} of the story"><b>${esc(S.names[(t+i)%8])}</b><span>${['One day, ______.','Then, ______.','In the end, ______.'][i]}</span></div>`).join('')}</div><div class="row"><button class="btn" id="r3">Rate the three students</button></div>`;
  $('#r3').onclick=()=>{for(let i=0;i<3;i++){S.turn=(t+i)%8;award(xid+'-'+i,true)}S.turn=t}}),
 chain:()=>{main.innerHTML=frame();const b=$('.body');let L=[],order=mix([...C.HABITS.keys()]),seen=false,at=S.turn;
  const draw=()=>{const last=L[L.length-1];
   b.innerHTML=`<h2 class="ask">${esc(S.names[S.turn])}, say the chain!</h2><p class="hint">${L.length>1?'Remember all the pictures in order, then add the new one.':'Start the chain. The next student says it again and adds one more.'}</p><div class="cards ch">${L.map(i=>`<div class="${i===last||seen?'':'back'}">${i===last||seen?ic(C.HABITS[i][2]):'<b>?</b>'}</div>`).join('')}</div>${seen?`<div class="speak">${esc(C.UNIT.pick[5])} <em>${L.length<2?esc(C.HABITS[L[0]][0]):L.slice(0,-1).map(i=>esc(C.HABITS[i][0])).join(', ')+' and '+esc(C.HABITS[last][0])}</em>.</div>`:''}<div class="row"><button class="btn" id="ck">${seen?'Listen again':'Show the answer'}</button><button class="btn or" id="nr">Next student, add one</button></div><div class="row"><button class="btn soft" id="na">New chain</button><button class="btn soft" id="mg">Another game</button></div>`;
   $('#ck').onclick=()=>{const first=!seen;seen=true;draw();L.length<2?play('h'+L[0]):chain(['ilike',...L.map((i,k)=>(k===L.length-1?'e_':'n_')+i)]);if(first)award(xid,true)};
   $('#nr').onclick=()=>setTurn(S.turn+1);$('#mg').onclick=()=>go('extra');$('#na').onclick=()=>{L=[];closeRate();add()}};
  const add=()=>{hush();if(L.length>=8||L.length>=order.length){L=[];order=mix(order);toast('New chain!')}L.push(order.find(i=>!L.includes(i)));seen=false;S.pos.x=(S.pos.x||0)+1;save();xid='x'+S.pos.x;draw()};
  onTurn=()=>{if(S.turn!==at){at=S.turn;add()}};order=mix(order);add()}};

if(MODE){const one=f=>()=>{main.innerHTML=frame();f($('.body'),()=>go('extra'))};XG.rather=one(GAMES[0]);XG.guess=one(GAMES[1]);for(const g of C.PLUS||[])XG[g[0]]=one((b,next)=>ACT[g[4]](b,next,g[5],'pl'+g[0]+'-'))}

/* ---- inside the app: names, stars, a new class ---- */
function students(){main.innerHTML=frame();const b=$('.body');b.innerHTML=`<h2 class="ask">Students and stars</h2><p class="hint">Tap a name to change it.</p><div class="stu">${S.names.map((n,i)=>`<label><input maxlength="14" autocomplete="off" aria-label="Name of student ${i+1}" value="${esc(n)}"><span>${ic('star')} ${S.stars[i]}</span></label>`).join('')}</div><div class="row"><button class="btn" id="podium">See the winners</button><button class="btn or" id="bk">Back to the unit</button><button class="btn soft" id="reset">Start a new class</button></div>`;
 $$('.stu input').forEach((q,i)=>{q.onfocus=()=>q.select();q.oninput=()=>{S.names[i]=q.value.trim()||'Student '+(i+1);save();drawPlayers()}});
 $('#podium').onclick=()=>go('finish');$('#bk').onclick=leave;
 let sure=false;$('#reset').onclick=e=>{if(!sure){sure=true;e.target.textContent='Tap again to clear names and stars';return}S=fresh();save();drawPlayers();students()}}

/* ---- map and end ---- */
const HILLS={day:'<path d="M0 120C200 20 380 60 560 110S960 160 1200 40V400H0Z" fill="#4fae3a"/><path d="M0 210C240 130 460 240 700 190S1040 140 1200 190V400H0Z" fill="#1D940D"/>',
 food:'<path d="M0 90H1200V130H0Z" fill="#c9813f"/><path d="M0 130H1200V400H0Z" fill="#9a5a2a"/>',
 beach:'<path d="M0 90H1200V400H0Z" fill="#1fa3c9"/><path d="M0 190C260 150 520 230 800 180S1100 160 1200 190V400H0Z" fill="#f2d08a"/>',
 city:'<path d="M0 400V150H70V80H170V170H230V40H330V140H420V100H520V190H600V60H690V150H780V20H870V130H960V90H1060V170H1130V70H1200V400Z" fill="#7fb3cf"/><path d="M0 230C240 190 460 250 700 220S1040 190 1200 220V400H0Z" fill="#1D940D"/>'};
function map(){const nx=STAGES.findIndex(s=>!S.done[s[0]]);
 main.innerHTML=`<section class="map ${C.UNIT.theme}${STAGES.length<5?' conv4':''}"><img class="sky" src="${ICONS[C.UNIT.sky[0]]}" alt="" style="left:31%;top:2%"><img class="sky" src="${ICONS[C.UNIT.sky[1]]}" alt="" style="right:4%;top:6%">
 <svg class="hill" viewBox="0 0 1200 400" preserveAspectRatio="none" aria-hidden="true">${HILLS[C.UNIT.theme]||HILLS.day}<path d="M0 300C260 250 520 330 800 290S1100 270 1200 300V400H0Z" fill="#0C6115"/></svg>
 <div class="hero"><img src="img/chatty.webp" alt="Chatty, the Lingo Planet bird"><div class="bubble"><h2>${C.UNIT.map}</h2><p>${nx<0?'You finished! Look at your stars.':nx?'Next stop: '+STAGES[nx][1]+'.':C.UNIT.start}</p></div></div>
 <div class="stops">${STAGES.map((s,i)=>`<button class="stop ${S.done[s[0]]?'done':''} ${i===nx?'next':''}" data-s="${s[0]}">${ic(s[2])}<b>${s[1]}</b><small>${S.done[s[0]]?'Done':s[3]+' min'}</small></button>`).join('')}</div>
 <div class="names"><b>Players</b>${S.names.map((n,i)=>`<input id="name${i}" maxlength="14" autocomplete="off" aria-label="Name of student ${i+1}" value="${esc(n)}">`).join('')}</div>
 <div class="credit"><span>Mr. Diaa Magdy, Lingo Planet Academy.${window.PHOTOS&&Object.keys(PHOTOS).length?' Photos: Pexels':''}</span><span><a href="./">All units</a> &nbsp; <button id="podium">See the winners</button> &nbsp; <button id="reset">Start a new class</button></span></div></section>`;
 $$('.stop').forEach(b=>b.onclick=()=>go(b.dataset.s));
 $$('.names input').forEach((q,i)=>{q.onfocus=()=>q.select();q.oninput=()=>{S.names[i]=q.value.trim()||'Student '+(i+1);save();drawPlayers()}});
 $('#podium').onclick=()=>go('finish');
 if(window.CLASSROOM)$('.credit a').onclick=e=>{e.preventDefault();leave()};
 let sure=false;$('#reset').onclick=e=>{if(!sure){sure=true;e.target.textContent='Tap again to clear names and stars';return}S=fresh();save();drawPlayers();map()}}
function end(){const r=S.names.map((n,i)=>[n,S.stars[i]]).sort((a,b)=>b[1]-a[1]);const p=(x,m)=>`<div>${ic(m)}<span>${esc(x[0])}</span><span>${x[1]} ${x[1]===1?'star':'stars'}</span></div>`;
 main.innerHTML=`<section class="end ${C.UNIT.theme}"><h2>${C.UNIT.end}</h2><div class="pod">${p(r[1],'2nd_place_medal')}${p(r[0],'1st_place_medal')}${p(r[2],'3rd_place_medal')}</div><div class="home"><b>${C.UNIT.homeTitle||'Now on the Lingo Planet app:'}</b> ${C.UNIT.test}</div>${(S.fix||[]).length?`<div class="home fixl"><b>Let's fix these together</b><ul>${S.fix.map(f=>`<li>${esc(f)}</li>`).join('')}</ul></div>`:''}<div class="row"><button class="btn or" id="back">${MODE?'Back to the unit':'Back to the map'}</button>${C.NOEXTRA||MODE&&MODE!=='games'?'':`<button class="btn soft" id="xm">${MODE?'Speaking games':'Extra games'}</button>`}</div></section>`;$('#back').onclick=()=>MODE?leave():go('map');if($('#xm'))$('#xm').onclick=()=>go('extra');burst()}

/* ---- routing on #stage ---- */
const VIEWS=FLOW?{finish:end,extra}:{'warm-up':warm,[C.UNIT.pick[0]]:A2?interview:myDay,'conversation':convo,'lets-talk':talk,'games':games,'after':afterStage,'grammar':grammar,'idioms':idioms,'listening':listening,'finish':end,'extra':extra};
if(FLOW)for(const f of FLOW)VIEWS[f[0]]=()=>flow(f);
for(const g of EXTRA)VIEWS['extra-'+g[0]]=XG[g[0]];
if(MODE){VIEWS.students=students;delete VIEWS['']}
if(MODE==='talk'&&!Object.keys(S.got).some(k=>k.startsWith('talk')))S.turn=0; // the first time, start with the first student
let shown,from='map',held=null; // from: where the class was before the extra games; held: the time left there
function go(v){if(location.hash.slice(1)===v)view();else location.hash=v}
function view(){if(MODE&&!VIEWS[location.hash.slice(1)]){location.replace('#'+HOME);return}
 const v=location.hash.slice(1),s=STAGES.find(x=>x[0]===v),x=v.startsWith('extra'),g=EXTRA.find(e=>'extra-'+e[0]===v);
 if(x&&!(shown||'').startsWith('extra')){from=shown||'map';held=STAGES.some(k=>k[0]===from)?{v:from,left}:null}
 stopTimers();shown=v;onTurn=null;hush();closeRate();rec.pause();$$('video').forEach(v=>v.pause());
 $('#stageName').textContent=s?s[1]:g?g[1]:x?(MODE?'Speaking games':'Extra games'):MODE&&v==='students'?'Students':C.UNIT.title;
 if(s){clock(s[3]);if(held&&held.v===v){left=held.left;showClock()}}else{clearInterval(tick);run=false;$('#clock').hidden=true}
 if(!x)held=null;
 $('#backBtn').hidden=false;$('#backBtn span').textContent=s||x||v==='finish'?'Back':C.NOEXTRA?'Units':'All units';$('#extraBtn').hidden=C.NOEXTRA?true:MODE?v==='students':x;if(MODE)$('#backBtn span').textContent=v===HOME?'Unit':'Back';
 (VIEWS[v]||map)();main.scrollTop=0}
// one step back: a game to the list of games, the list to the place before it, a stage to the map, the map to the units
$('#backBtn').onclick=()=>{const v=shown||'';if(v.startsWith('extra-'))go('extra');else if(MODE)v===HOME?leave():go(HOME);else if(v==='extra')go(from);else if(VIEWS[v])go('map');else $('.credit a').click()};
$('#extraBtn').onclick=()=>go(MODE?'students':'extra');
addEventListener('hashchange',view);
addEventListener('pagehide',()=>{hush();try{ctx&&ctx.close()}catch(e){}}); // free the sound when the teacher goes back to the app
drawPlayers();view();
}
