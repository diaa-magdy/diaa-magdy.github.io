/* ================= MY ROAD MAP · Lingo Planet (#road) =================
   One page that shows the student where they are now, where they are going, and how their speaking is changing.
   Costs nothing from the Gemini free limit: everything is counted from what is already saved:
   · students/{uid}/reports (js/speak/shared.js · REPS): every Let's Talk and Speaking Test report,
   · PROFILE.speak (unit speaking tests, also the ones from before reports were kept), PROFILE.prog / tests / finals / talk / act.
   A small summary of each report stays on the phone (lp_road_<uid>), so online reports are read once and later only the new ones.
   Mistake types: new reports carry g.type from the marker; older ones are sorted here by comparing the wrong and the right words.
   Speaking time: new reports carry secs (real recording time); older ones are estimated from the number of words. */
(function(){
const WPM=90;                                    /* learner speed used only for old reports without secs */
const arr=x=>Array.isArray(x)?x:[];
const uid=()=>(USER&&USER.uid)||'x';
const KEY=()=>'lp_road_'+uid();
const DAY=864e5;

/* ---------- mistake types ---------- */
const TYPES={tense:['Verb tenses','الأزمنة','⏰'],agreement:['He / she / it + verb','توافق الفعل مع الفاعل','🤝'],article:['a / an / the','أدوات a / an / the','🔤'],preposition:['Prepositions','حروف الجر','📍'],plural:['Singular & plural','المفرد والجمع','🔢'],order:['Word order','ترتيب الجملة','🔀'],word:['Word choice','اختيار الكلمة','💬'],missing:['Missing words','كلمات ناقصة','🧩'],other:['Other grammar','أخطاء تانية','📘']};
const FROM={'word order':'order','word choice':'word','missing word':'missing','missing words':'missing','subject-verb agreement':'agreement','prepositions':'preposition','articles':'article','tenses':'tense','verb tense':'tense'};
const PREP=new Set('in on at to for from of with by about into onto over under between during since until through after before'.split(' '));
const ART=new Set(['a','an','the']);
const AUX=new Set("am is are was were be been being have has had do does did will would can could should may might must going".split(' '));
const toks=s=>String(s||'').toLowerCase().replace(/[^a-z0-9' ]/g,' ').split(/\s+/).filter(Boolean);
function minus(a,b){b=b.slice();return a.filter(x=>{const i=b.indexOf(x);if(i<0)return true;b.splice(i,1);return false;});}
function typeOf(g){const t=String(g.type||'').trim().toLowerCase();if(TYPES[t])return t;if(FROM[t])return FROM[t];
  const a=toks(g.wrong),b=toks(g.right),out=minus(a,b),inn=minus(b,a),all=out.concat(inn),ar=String(g.ar||'');
  if(!all.length)return a.join(' ')!==b.join(' ')?'order':'other';
  if(all.every(x=>ART.has(x)))return 'article';
  if(all.every(x=>PREP.has(x)))return 'preposition';
  if(/ترتيب/.test(ar))return 'order';
  if(/حرف (ال)?جر|حروف (ال)?جر/.test(ar))return 'preposition';
  if(/جمع|مفرد/.test(ar)&&!/فعل/.test(ar))return 'plural';
  if(/\b(he|she|it)\b/i.test(ar)&&/s\b|فعل/.test(ar))return 'agreement';
  if(/ماضي|مضارع|مستقبل|زمن|تصريف|مستمر/.test(ar))return 'tense';
  const pair=out.length===1&&inn.length===1?[out[0],inn[0]]:null;
  if(pair){const [x,y]=pair;const s=(p,q)=>q===p+'s'||q===p+'es'||(p.endsWith('y')&&q===p.slice(0,-1)+'ies');
    if(s(x,y)||s(y,x)){const i=b.indexOf(y),prev=b[i-1]||'';return /^(he|she|it|who|that|mother|father|brother|sister|friend|everyone)$/.test(prev)||/^(i|you|we|they)$/.test(prev)?'agreement':'plural';}
    if(/^(is|are|am|was|were|has|have|do|does)$/.test(x)&&/^(is|are|am|was|were|has|have|do|does)$/.test(y))return 'agreement';
    if(x.slice(0,3)===y.slice(0,3)||y===x+'ed'||y===x+'ing')return 'tense';}
  if(all.every(x=>AUX.has(x))&&(!out.length||!inn.length))return out.length?'other':'missing';
  if(all.some(x=>AUX.has(x))&&all.every(x=>AUX.has(x)||/(ed|ing|en)$/.test(x)||a.some(y=>y.slice(0,3)===x.slice(0,3)&&y!==x)||b.some(y=>y.slice(0,3)===x.slice(0,3)&&y!==x)))return 'tense';
  if(!out.length)return 'missing';
  return 'word';}

/* ---------- one report → a small summary ---------- */
const words=s=>String(s||'').replace(/\[[^\]]*\]/g,' ').split(/\s+/).filter(x=>/[a-z]/i.test(x)).length;
function pack(x){const R=x&&x.R;if(!x||!x.id||!R||!Array.isArray(R.answers))return null;
  let w=0,g=0,p=0;const m=[],pr=[];
  R.answers.forEach(a=>{w+=words(a.transcript);arr(a.grammar).forEach(z=>{if(!z||!z.wrong||!z.right)return;g++;m.push([typeOf(z),String(z.wrong).slice(0,90),String(z.right).slice(0,90)]);});
    arr(a.pron).forEach(z=>{if(z&&z.word){p++;pr.push(String(z.word).toLowerCase().slice(0,30));}});});
  return {at:+x.at||0,k:x.kind==='speak'?'s':'t',lv:x.lv||'',n:+x.n||0,w,g,p,sec:x.secs>0?Math.round(x.secs):0,sc:R.score!=null?+R.score:null,r:R.ratings||null,sl:R.level||'',m,pr};}
function load(){try{const o=JSON.parse(localStorage.getItem(KEY())||'null');if(o&&o.v===1&&o.it)return o;}catch(e){}return {v:1,sync:0,it:{}};}
function store(o){try{localStorage.setItem(KEY(),JSON.stringify(o));}catch(e){console.warn('road',e);}}
function takeLocal(o){REPS.local().forEach(x=>{if(!o.it[x.id]){const s=pack(x);if(s)o.it[x.id]=s;}});return o;}
/* new online reports only (2 days of overlap for reports that were uploaded late) */
async function sync(o){if(!REPS.online())return true;const now=Date.now();
  try{const q=await REPS.col().where('at','>',Math.max(0,o.sync-2*DAY)).get();
    q.docs.forEach(d=>{const x=d.data();if(!o.it[x.id]){const s=pack(x);if(s)o.it[x.id]=s;}});o.sync=now;store(o);return true;}
  catch(e){console.warn('road map: online reports',e);return false;}}
const listOf=o=>Object.values(o.it).filter(x=>x.at).sort((a,b)=>a.at-b.at);

/* ---------- numbers ---------- */
const secsOf=x=>x.sec||Math.round(x.w/WPM*60);
const rate=(L,q)=>{const w=L.reduce((s,x)=>s+x.w,0);return w>=20?L.reduce((s,x)=>s+(q?x[q]:x.g+x.p),0)/w*100:null;};
const f1=x=>(Math.round(x*10)/10).toString();
const RATE=[['grammar','Grammar','القواعد'],['pronunciation','Pronunciation','النطق'],['fluency','Fluency','الطلاقة'],['accuracy','Accuracy','الدقة'],['accent','Accent','الأكسنت']];
/* every marked unit speaking test, oldest first (old ones have only the last try of each unit) */
function tests(L){const T=L.filter(x=>x.k==='s'&&x.r).map(x=>({at:x.at,r:x.r,sc:x.sc,sl:x.sl,k:(x.lv==='preA1'?'':x.lv+'-')+'u'+x.n}));const seen=new Set(T.map(t=>t.k));
  Object.entries(PROFILE.speak||{}).forEach(([k,v])=>{if(v&&v.ratings&&v.date&&!seen.has(k))T.push({at:+new Date(v.date),r:v.ratings,sc:v.last,sl:v.level||'',k});});
  return T.filter(t=>t.at).sort((a,b)=>a.at-b.at);}
const lvs=()=>LVLS();
const ix=id=>lvs().findIndex(l=>l.id===id);
const lvPct=id=>PACKS[id]?withLevel(id,overall):0;
const passed=id=>!!(PACKS[id]&&withLevel(id,()=>{const f=getFinal();return f&&f.best>=(FINAL.pass||60);}));
/* the level the student is studying now: the last level they spoke in, else the highest open one they started, else the one they subscribed to */
function current(L){const open=lvs().filter(l=>PACKS[l.id]&&hasLevel(l.id)).map(l=>l.id);
  if(canAll()&&PACKS[LVL])return LVL;
  const last=L.length?L[L.length-1].lv:'';if(open.includes(last))return last;
  const tl=(PROFILE.talk||{}).lv;if(open.includes(tl))return tl;
  const st=open.filter(id=>lvPct(id)>0),w=PROFILE.wantLevel;return st[st.length-1]||(open.includes(w)?w:'')||open[open.length-1]||(ix(w)>=0?w:'preA1');}
function goalOf(cur){const g=PROFILE.goal;return ix(g)>=ix(cur)&&ix(g)>=0?g:'c1';}
function setGoal(id){PROFILE.goal=id;if(ONLINE&&fdb&&USER&&!PROFILE._local&&!isAdmin())fdb.collection('students').doc(USER.uid).set({goal:id},{merge:true}).catch(e=>console.warn('goal',e));else if(!ONLINE&&USER&&!isAdmin()){L.students[USER.uid]=PROFILE;lsave();}}

/* ---------- drawing ---------- */
const P=[[50,72],[180,72],[310,72],[310,180],[180,180],[50,180],[50,288],[180,288],[310,288]];
const SEG=['Q115 46 180 72','Q245 98 310 72','C366 72 366 180 310 180','Q245 206 180 180','Q115 154 50 180','C-6 180 -6 288 50 288','Q115 262 180 288','Q245 314 310 288'];
function map(cur,goal,pc){const c=ix(cur),g=ix(goal),V=lvs();
  const seg=i=>`M${P[i][0]} ${P[i][1]} ${SEG[i]}`;
  return `<svg class="rd-map" viewBox="-10 0 380 336" role="img" aria-label="You are at ${esc(V[c].code)}, ${pc}% done. Your goal is ${esc(V[g].code)}.">
   ${SEG.map((_,i)=>`<path d="${seg(i)}" class="rd-r"/>`).join('')}
   ${SEG.map((_,i)=>i<c?`<path d="${seg(i)}" class="rd-g"/>`:i===c&&pc>0?`<path d="${seg(i)}" class="rd-g" pathLength="100" stroke-dasharray="${pc} 200"/>`:'').join('')}
   ${SEG.map((_,i)=>`<path d="${seg(i)}" class="rd-d"/>`).join('')}
   ${V.map((l,i)=>{const [x,y]=P[i],me=i===c,go=i===g;const ok=passed(l.id);
     return `<g class="rd-s ${me?'me':i<c?'past':i<=g?'next':'far'}${go?' goal':''}"><circle cx="${x}" cy="${y}" r="${me?27:21}"/><text x="${x}" y="${y+(l.code.length>4?4:5)}" text-anchor="middle" style="font-size:${me?(l.code.length>4?13:18):(l.code.length>4?10.5:14)}px">${esc(l.code)}</text>
      ${ok?`<circle cx="${x+17}" cy="${y+15}" r="8.5" class="rd-ok"/><path d="M${x+13} ${y+15}l3 3 5.5-6" class="rd-tick"/>`:''}
      ${go?`<g transform="translate(${x+(me?16:10)} ${y-(me?50:46)})"><path d="M2 0v28" class="rd-pole"/><path d="M2 1h21l-6 7 6 7H2z" class="rd-flag"/></g>`:''}
      ${me?`<g><rect x="${x-39}" y="${y+31}" width="78" height="18" rx="9" class="rd-here"/><text x="${x}" y="${y+44}" text-anchor="middle" class="rd-ht">You are here</text></g>`:''}</g>`;}).join('')}</svg>`;}
function line(V){const W=320,H=120,mx=Math.max(...V,1)*1.15,n=V.length,x=i=>n<2?W/2:22+i*(W-44)/(n-1),y=v=>H-14-v/mx*(H-42);
  return `<svg class="rd-line" viewBox="0 0 ${W} ${H}" role="img" aria-label="Mistakes in every 100 words, from ${f1(V[0])} to ${f1(V[n-1])}"><path d="M10 ${H-14}H${W-10}" class="ax"/>
   ${n>1?`<polyline points="${V.map((v,i)=>x(i).toFixed(1)+','+y(v).toFixed(1)).join(' ')}"/>`:''}${V.map((v,i)=>`<circle cx="${x(i).toFixed(1)}" cy="${y(v).toFixed(1)}" r="${i===n-1?6:3.5}" class="${i===n-1?'now':''}"/>`).join('')}
   ${(n>1?[0,n-1]:[0]).map(i=>`<text x="${x(i)}" y="${(y(V[i])-11).toFixed(1)}" text-anchor="${n<2?'middle':i?'end':'start'}">${f1(V[i])}</text>`).join('')}</svg>`;}
const weekOf=t=>{const d=new Date(t);d.setHours(0,0,0,0);d.setDate(d.getDate()-(d.getDay()+1)%7);return +d;};   /* weeks start on Saturday */
function weeks(L){const w0=weekOf(Date.now()),out=[];for(let i=5;i>=0;i--){const d=new Date(w0);d.setDate(d.getDate()-7*i);const a=+d;d.setDate(d.getDate()+7);const b=+d;
    out.push([new Date(a),L.filter(x=>x.at>=a&&x.at<b).reduce((s,x)=>s+secsOf(x),0)/60]);}
  const mx=Math.max(...out.map(x=>x[1]),1);return `<div class="rd-wk">${out.map(([d,m],i)=>`<div class="${i===5?'now':''}"><b>${m?(m<1?'<1':Math.round(m)):'0'}</b><i style="height:${Math.round(m/mx*74)+3}px"></i><small>${i===5?'This week':d.toLocaleDateString('en-GB',{day:'numeric',month:'short'})}</small></div>`).join('')}</div>`;}
const mins=s=>s<60?(s?'<1':'0')+' min':s<3600?Math.round(s/60)+' min':Math.floor(s/3600)+' h '+Math.round(s%3600/60)+' min';
const sec=(t,ar,body)=>`<section class="rd-c"><h2>${t} <span class="ar">${ar}</span></h2>${body}</section>`;

function body(L,netOk){const cur=current(L),goal=goalOf(cur),pc=lvPct(cur),V=lvs(),c=ix(cur),l=V[c],nxt=V[c+1];
  const total=L.reduce((s,x)=>s+secsOf(x),0),est=L.some(x=>!x.sec),T=tests(L),lastT=T[T.length-1];
  const R=L.filter(x=>x.w>=12),k=Math.min(5,Math.floor(R.length/2));
  /* each point is the average of k reports in a row, so the first and last points are the same numbers as in the sentence below */
  let V1=k?R.slice(k-1).map((_,i)=>rate(R.slice(i,i+k))):R.map(x=>rate([x]));V1=V1.filter(x=>x!=null);
  if(V1.length>16){const m=V1.length;V1=Array.from({length:16},(_,i)=>V1[Math.round(i*(m-1)/15)]);}
  const a=k?rate(R.slice(0,k)):null,b=k?rate(R.slice(-k)):null;
  const cnt={};L.slice(-25).forEach(x=>x.m.forEach(m=>{(cnt[m[0]]=cnt[m[0]]||[]).push(m);}));
  const top=Object.entries(cnt).sort((x,y)=>(x[0]==='other')-(y[0]==='other')||y[1].length-x[1].length).slice(0,3);const allM=Object.values(cnt).reduce((s,x)=>s+x.length,0);
  const pc2={};L.slice(-25).forEach(x=>x.pr.forEach(w=>pc2[w]=(pc2[w]||0)+1));const pw=Object.entries(pc2).sort((x,y)=>y[1]-x[1]).slice(0,6);
  const units=PACKS[cur]?withLevel(cur,()=>UNIT_LIST.map(n=>{const t=testBest(n),s=(PROFILE.speak||{})[KP()+'u'+n];return {n,tb:t,p:pct(n),ok:t!=null&&t>=UNITS[n].test.pass,s:s?s.best:null,h:H('unit-'+n),t:UNITS[n].title};})):[];
  const td=Object.keys(((PROFILE.talk||{})[cur]||{}).d||{}).length,tn=window.TALK_Q&&TALK_Q[cur]?TALK_Q[cur].length:0,th=(cur==='preA1'?'':cur+'/')+'talk';
  const gp=[['g','Grammar','الجرامر'],['p','Pronunciation','النطق']].map(([q,en,ar])=>[en,ar,rate(R.slice(0,k||5),q),rate(R.slice(-(k||5)),q)]);
  const split=R.length&&gp[0][3]!=null?`<div class="rd-gp">${gp.map(([en,ar,x,y])=>`<div><small>${en} <span class="ar">${ar}</span></small><b>${f1(y)}</b>${k&&x!=null&&f1(x)!==f1(y)?`<em>was ${f1(x)}</em>`:''}</div>`).join('')}</div>`:'';
  const act=PROFILE.act||{},days=Object.entries(act.days||{}).filter(([d,v])=>v>0&&Date.now()-new Date(d+'T12:00')<30*DAY).length;
  const said=L.reduce((s,x)=>s+x.w,0);
  let trend='';if(R.length>=4&&a!=null&&b!=null&&a>0){const d=Math.round((a-b)/a*100);
    trend=d>=8?`<p class="rd-say good">You make <b>${d}% fewer</b> mistakes now than when you started. <span class="ar">أخطاؤك قلّت ${d}% عن البداية.</span></p>`
      :d<=-8?`<p class="rd-say">Your mistakes went up a little. That often happens when your sentences get longer. Check your top mistakes below. <span class="ar">أخطاؤك زادت شوية، وده بيحصل لما جملك تطول. بص على أكتر أخطاءك تحت.</span></p>`
      :`<p class="rd-say">You are steady. Work on your top mistake below to go down faster. <span class="ar">إنت ثابت. ركّز على أكتر غلطة عندك تحت عشان الرقم ينزل.</span></p>`;}
  const n=Math.min(2,Math.floor(T.length/2)),av=(X,q)=>X.reduce((s,t)=>s+(+t.r[q]||0),0)/X.length;
  const ut=units.map(u=>u.tb).filter(x=>x!=null),us=units.map(u=>u.s).filter(x=>x!=null),mean=X=>X.reduce((s,x)=>s+x,0)/X.length,fin=PACKS[cur]?withLevel(cur,()=>getFinal()):null;
  const all=[[mins(act.sec||0),'Time in the app','وقتك في التطبيق'],[days+' / 30','Active days, last 30','أيام دخلت فيها آخر ٣٠ يوم'],[said.toLocaleString('en-US'),'English words you said','كلمة إنجليزي قلتها'],
    [units.filter(u=>u.ok).length+' / '+(units.length||7),'Unit tests passed','اختبارات يونت نجحت فيها'],[ut.length?Math.round(mean(ut))+'%':'—','Unit test average','متوسط اختبارات اليونت'],[us.length?f1(mean(us))+' / 10':'—','Speaking test average','متوسط اختبارات السبيكنج'],
    [td+' / '+(tn||30),"Let's Talk days","أيام Let's Talk"],[fin?fin.best+'%':'—','Final exam','الامتحان النهائي']];
  return `<section class="rd-hero"><div class="rd-hd"><img src="${l.ch}" alt=""><div><small>${esc((PROFILE.name||'').split(' ')[0])}'s road map</small><h1>${l.code}${goal!==cur?` <span>→</span> ${V[ix(goal)].code}`:''}</h1>
     <p>${pc}% of ${l.code} done${nxt&&goal!==cur?`. Next stop: ${nxt.code}`:''}<span class="ar">خلّصت ${pc}% من ${l.code}</span></p></div></div>${map(cur,goal,pc)}
     <label class="rd-goal"><span>My goal <span class="ar">هدفي</span></span><select id="rdGoal">${V.slice(c).map(x=>`<option value="${x.id}" ${x.id===goal?'selected':''}>${x.code} · ${x.en}</option>`).join('')}</select></label></section>
   <div class="rd-nums"><div><b>${est&&total?'≈ ':''}${mins(total)}</b><small>Speaking time <span class="ar">وقت كلامك</span></small></div><div><b>${L.length}</b><small>Reports <span class="ar">تقارير</span></small></div>
     <div><b>${b!=null?f1(b):V1.length?f1(V1[V1.length-1]):'—'}</b><small>Mistakes in 100 words <span class="ar">أخطاء في كل ١٠٠ كلمة</span></small></div><div><b>${lastT&&lastT.sl?esc(lastT.sl):'—'}</b><small>Speaking level, last test <span class="ar">مستوى كلامك في آخر اختبار</span></small></div></div>
   ${L.length?'':`<section class="rd-c rd-empty"><h2>Your speaking starts here</h2><p>Finish one Let's Talk day and your mistakes, speaking time and progress will show up on this page.<span class="ar">اعمل يوم واحد في Let's Talk، وهيظهرلك هنا أخطاؤك ووقت كلامك وتحسنك.</span></p>${tn?`<a class="btn b-or" href="#${th}">Start Let's Talk</a>`:''}</section>`}
   ${V1.length?sec('Your mistakes','أخطاؤك',`<p class="rd-sub">In every 100 words, from ${R.length} report${R.length>1?'s':''}${k>1?`, ${k} at a time`:''}. Lower is better.<span class="ar">في كل ١٠٠ كلمة. كل ما الرقم ينزل أحسن.</span></p>${line(V1)}${split}${trend||(R.length<4?`<p class="rd-say">Do ${4-R.length} more report${R.length===3?'':'s'} to see if you are improving.<span class="ar">اعمل كمان ${4-R.length} عشان نقارن.</span></p>`:'')}`):''}
   ${top.length?sec('Work on these first','ركّز على دول الأول',top.map(([t,M])=>{const D=TYPES[t],ex=[...new Map(M.slice().reverse().map(m=>[m[1]+m[2],m])).values()].slice(0,2);
      return `<div class="rd-m"><div class="rd-mh"><b>${D[2]} ${D[0]} <span class="ar">${D[1]}</span></b><span>${Math.round(M.length/allM*100)}%</span></div><div class="bar"><i style="width:${Math.round(M.length/allM*100)}%"></i></div>${ex.map(m=>`<div class="rd-x"><span class="neg">${esc(m[1])}</span> → <span class="hl">${esc(m[2])}</span> <button class="mini" data-say="${esc(m[2])}" aria-label="Listen">🔊</button></div>`).join('')}</div>`;}).join('')
      +(pw.length?`<div class="rd-m"><div class="rd-mh"><b>🗣️ Pronunciation: shadow these words <span class="ar">النطق: اتمرن عليهم شادوينج</span></b></div><div class="rd-pw">${pw.map(([w])=>`<button data-say="${esc(w)}">🔊 ${esc(w)}</button>`).join('')}</div></div>`:'')):''}
   ${T.length?sec('Your speaking skills','مهارات كلامك',`<p class="rd-sub">${n?`Out of 10. The light part is where you started.<span class="ar">من ١٠. الجزء الفاتح هو بدايتك.</span>`:`Out of 10, from your unit speaking test${T.length>1?'s':''}.<span class="ar">من ١٠، من اختبار السبيكنج.</span>`}</p>`+RATE.map(([q,en,ar])=>{const now=av(T.slice(-Math.max(1,n)),q),was=n?av(T.slice(0,n),q):null,d=was==null?0:Math.round((now-was)*10)/10;
      return `<div class="rd-k"><b>${en} <span class="ar">${ar}</span></b><div class="rd-b"><i style="width:${now*10}%"></i>${was!=null?`<u style="width:${Math.min(was,now)*10}%"></u>`:''}</div><span>${f1(now)}${d?` <em class="${d>0?'up':'dn'}">${d>0?'+':'−'}${f1(Math.abs(d))}</em>`:''}</span></div>`;}).join('')):''}
   ${L.length?sec('Your speaking time','وقت كلامك',`<p class="rd-sub">Minutes you spoke English each week.<span class="ar">دقايق كلامك بالإنجليزي كل أسبوع.</span></p>${weeks(L)}${est?`<p class="rd-note">≈ Older recordings are estimated from the number of words you said.<span class="ar">التسجيلات القديمة محسوبة بالتقريب من عدد كلماتك.</span></p>`:''}`):''}
   ${sec('Everything you did','كل اللي عملته',`<div class="rd-all">${all.map(([v,en,ar])=>`<div><b>${v}</b><small>${en} <span class="ar">${ar}</span></small></div>`).join('')}</div>`)}
   ${units.length&&hasLevel(cur)?sec('Your steps in '+l.code,'خطواتك في '+l.code,`<div class="rd-us">${units.map(u=>`<a class="${u.ok?'ok':u.p?'on':''}" href="${u.h}"><i>${u.ok?'✓':u.n}</i><div><b>Unit ${u.n}</b><small>${esc(u.t)}</small></div><span>${u.p}%${u.tb!=null||u.s!=null?`<small>${u.tb!=null?'📝 '+u.tb+'%':''}${u.s!=null?' 🎙️ '+f1(u.s):''}</small>`:''}</span></a>`).join('')}
      ${tn?`<a class="${td>=tn?'ok':td?'on':''}" href="#${th}"><i>💬</i><div><b>Let's Talk</b><small>${tn}-day challenge</small></div><span>${td} / ${tn}<small>days</small></span></a>`:''}</div>`):''}
   ${netOk?'':`<p class="rd-note">These are the reports saved on this phone. We could not reach the ones on your account.<span class="ar">دي التقارير اللي على موبايلك بس، ما قدرناش نوصل للي على حسابك.</span></p>`}
   <p class="rd-note">Automatic marking. It is a guide, not a certificate.<span class="ar">التصحيح تلقائي، وده مؤشر لتقدمك مش شهادة.</span></p>`;}

async function view(){const tok=view.t=(view.t||0)+1;const o=takeLocal(load());store(o);
  const show=ok=>{const el=$('#rdBody');if(!el||view.t!==tok)return;const L=listOf(o);useLevel(current(L));el.innerHTML=canAll()?staffBody(L,ok):body(L,ok);
    $$('[data-rdlv]').forEach(b=>b.onclick=()=>{useLevel(b.dataset.rdlv);show(ok);const on=$('[data-rdlv][aria-pressed=true]');if(on){on.scrollIntoView({block:'nearest',inline:'center'});on.focus({preventScroll:true});}});const g=$('#rdGoal');if(g)g.onchange=()=>{setGoal(g.value);show(ok);};updateProg();};
  app.innerHTML=topBar('home')+`<main class="wrapc rd" id="rdBody"></main>`;scrollTo(0,0);
  const first=!o.sync&&REPS.online();if(first&&!Object.keys(o.it).length)$('#rdBody').innerHTML=`<div class="rd-c rd-empty"><p>Getting your reports…<span class="ar">بنجيب تقاريرك…</span></p></div>`;else show(true);
  const n0=Object.keys(o.it).length,ok=await sync(o);if(first||!ok||Object.keys(o.it).length!==n0)show(ok);}

/* ---------- owner, admins and teachers: every level is open, so they pick a level and get that level's own report ----------
   If they never recorded in that level, a clearly marked example shows what a student sees. Nothing of the example is saved. */
const ofLevel=(L,id)=>L.filter(x=>x.lv===id);
function onlyLevel(P0,id){const own=k=>id==='preA1'?/^u\d/.test(k):k.indexOf(id+'-u')===0;
  return Object.assign({},P0,{speak:Object.fromEntries(Object.entries(P0.speak||{}).filter(([k])=>own(k)))});}
function withProfile(P1,fn){const old=PROFILE;PROFILE=P1;try{return fn();}finally{PROFILE=old;}}
function sample(id){const now=Date.now(),kp=id==='preA1'?'':id+'-';
  const EX=[['tense','I go there yesterday','I went there yesterday'],['tense','I have went','I have gone'],['agreement','She work in a bank','She works in a bank'],['article','I saw movie','I saw a movie'],['tense','He come last week','He came last week'],['preposition','good in English','good at English'],['agreement','My friends is here','My friends are here'],['plural','two brother','two brothers'],['tense','I am go now','I am going now'],['word','I did a mistake','I made a mistake']];
  const L=Array.from({length:12},(_,i)=>{const s=i%4===0,w=s?190:110,g=Math.max(2,Math.round(w/100*(11-i*.55))),b=5+i*.17;
    const m=Array.from({length:g},(_,j)=>EX[(i*3+j)%EX.length]);
    return {at:now-(33-i*3)*DAY,k:s?'s':'t',lv:id,n:s?i/4+1:i+1,w,g,p:2,sec:Math.round(w/WPM*60),sc:b,sl:s?LV(id).code.replace('+',''):'',m,pr:[['think','world'],['very','clothes'],['park','think']][i%3],
      r:s?{grammar:Math.round(b*2)/2,pronunciation:6.5,fluency:Math.round((b+.5)*2)/2,accuracy:Math.round(b*2)/2,accent:7}:null};});
  const P1={name:'Student',goal:PROFILE.goal,prog:{},tests:{},speak:{},finals:{},talk:{[id]:{d:{}}},act:{sec:31400,days:{}}};
  withLevel(id,()=>[1,2,3].forEach(n=>{const A=unitActs(n);P1.prog[kp+'u'+n]=Object.fromEntries(A.slice(0,n===3?Math.ceil(A.length/2):A.length).map(a=>[a,1]));if(n<3)P1.tests[kp+'u'+n]={best:92-n*6};}));
  [6.1,6.6,7.2].forEach((b,i)=>P1.speak[kp+'u'+(i+1)]={best:b,last:b});for(let d=1;d<=9;d++)P1.talk[id].d[d]=now;
  for(let i=0;i<28;i+=2)P1.act.days[new Date(now-i*DAY).toISOString().slice(0,10)]=900;
  return {L,P1};}
function staffBody(all,ok){const id=LVL,mine=ofLevel(all,id),code=LV(id).code,has=mine.length||tests([]).some(t=>Object.keys(onlyLevel(PROFILE,id).speak).includes(t.k));
  const chips=`<div class="rd-pick"><b>Choose a level <span class="ar">اختار الليفل</span></b><div>${lvs().filter(l=>PACKS[l.id]).map(l=>`<button data-rdlv="${l.id}" aria-pressed="${l.id===id}">${l.code}</button>`).join('')}</div></div>`;
  if(has)return chips+withProfile(onlyLevel(PROFILE,id),()=>body(mine,ok));
  const S=sample(id);return chips+`<p class="rd-ex">Example: what a ${code} student sees. You have no recordings in ${code}.<span class="ar">ده مثال لشكل تقرير طالب في ${code}. إنت لسه ما سجّلتش في الليفل ده.</span></p>`+withProfile(S.P1,()=>body(S.L,true));}

/* entry card (levels page and level home) */
function card(){if(!PROFILE)return '';return `<a class="rd-entry" href="#road"><svg viewBox="0 0 64 48" aria-hidden="true"><path d="M6 40C30 40 14 22 34 22S50 8 58 8" class="rd-r"/><path d="M6 40C30 40 14 22 34 22" class="rd-g"/><circle cx="34" cy="22" r="6"/></svg><div><b>My Road Map</b> <span class="ar">خريطة تقدمي</span><small>Where you are, your goal and your mistakes</small></div><span class="rd-go">▶</span></a>`;}
window.ROAD={view,card,_t:{typeOf,pack}};
})();
