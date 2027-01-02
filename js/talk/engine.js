/* ================= LET'S TALK · Lingo Planet =================
   A 30-day speaking challenge for every level (questions in js/talk/<level>.js as TALK_Q[level] = 30 days × 5 questions).
   Practice, not a test: the student records 5 answers, all go to Gemini as ONE audio file
   (Firebase AI Logic · Gemini Developer API, same setup and App Check as the unit speaking test),
   and gets a medium report: what they said, their mistakes with corrections, words to pronounce better, a better answer, 2 tips.
   Day 1 is open from the start; the next day opens the day after the previous one is finished; finished days can be repeated.
   Every report is kept in full (js/speak/shared.js · REPS): students/{uid}/reports, key 'talk|<level>|d<day>'; marking uses LPMARK (faster).
   Saved on the student's account: students/{uid}.talk = {last: ms (any level, used by the 9 PM reminder), lv: level id, <level>: {d: {<day>: ms first finished}}}. */
(function(){
const FBV='13.5.1';
const C=()=>window.LP_CONFIG||{};
const MODELS=()=>C().talkModels||C().speakModels||['gemini-4-hydrogen','gemini-3.5-flash-lite','gemini-3.8-flash'];
const PERDAY=()=>C().talkTriesPerDay||2;
const RK=d=>'talk|'+LVL+'|d'+d;   /* saved-reports key */
const LONG=['b1','b1p','b2','b2p','c1'];
const MAXSEC=()=>LONG.includes(LVL)?90:60, MINSEC=2;
let ST=null; /* {d, D, recs:[], rec:null, busy:false, R:null} */

const has=lv=>!!(window.TALK_Q&&Array.isArray(TALK_Q[lv])&&TALK_Q[lv].length);
const DAYS=()=>VIDEO.talk(LVL);
const HASV=()=>DAYS().some(D=>D.v);
const mine=()=>{const t=(PROFILE&&PROFILE.talk)||{};return (t[LVL]&&t[LVL].d)||{};};
const doneAt=d=>mine()[d]||0;
const doneCount=()=>Object.keys(mine()).filter(k=>+k>=1&&+k<=DAYS().length).length;
const sameDay=(a,b)=>new Date(a).toDateString()===new Date(b).toDateString();
/* the first day not finished yet. All 30 days are open from the start (Dec 2026): the student can do any day,
   several days in one day, and repeat a day; every report is kept (REPS). Only limit: reports per day (talkTriesPerDay). */
function nextDay(){const N=DAYS().length;let d=1;while(d<=N&&doneAt(d))d++;
  if(d>N)return {d:0,open:false,all:true};
  return {d,open:true,all:false};}
const isOpen=d=>d>=1&&d<=DAYS().length;
const doneToday=()=>{const m=mine();return Object.values(m).some(t=>sameDay(t,Date.now()));};
const tryKey=()=>'lp_talk_'+(USER&&USER.uid||'x')+'_'+new Date().toDateString();
const triesToday=()=>{try{return +localStorage.getItem(tryKey())||0;}catch(e){return 0;}};
const addTry=()=>{try{localStorage.setItem(tryKey(),triesToday()+1);}catch(e){}};
const left=()=>canAll()?99:Math.max(0,PERDAY()-triesToday());

/* ---------- keep the answers and the report across a refresh ----------
   recordings: IndexedDB lp_talk/recs[uid|level|day] = [{blob,type,secs}|null,…] (kept until a report comes back or the student starts again)
   state: localStorage lp_talk_state_<uid|level|day> = {pending:true} while marking, or {R,at} for the last report (12 hours) */
const sk=d=>(USER&&USER.uid||'x')+'|'+LVL+'|'+d;
let DBP=null;
function db(){if(DBP)return DBP;DBP=new Promise((ok,no)=>{if(!window.indexedDB)return no(new Error('no indexedDB'));const r=indexedDB.open('lp_talk',1);
  r.onupgradeneeded=()=>{if(!r.result.objectStoreNames.contains('recs'))r.result.createObjectStore('recs');};r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error);});
  DBP.catch(()=>{DBP=null;});return DBP;}
async function idb(mode,fn){const d=await db();return new Promise((ok,no)=>{const t=d.transaction('recs',mode);let out;const q=fn(t.objectStore('recs'));
  if(q)q.onsuccess=()=>{out=q.result;};t.oncomplete=()=>ok(out);t.onerror=t.onabort=()=>no(t.error);});}
const keepRecs=(d,recs)=>idb('readwrite',st=>st.put(recs.map(r=>r?{blob:r.blob,type:r.type,secs:r.secs,mp3:r.mp3||null}:null),sk(d))).catch(e=>console.warn('keep answers',e));
const loadRecs=d=>idb('readonly',st=>st.get(sk(d))).catch(()=>null);
const clearRecs=d=>idb('readwrite',st=>st['delete'](sk(d))).catch(()=>{});
const SKEY=d=>'lp_talk_state_'+sk(d);
function getState(d){try{const o=JSON.parse(localStorage.getItem(SKEY(d))||'null');if(o&&o.R&&Date.now()-(o.at||0)>12*3600e3){localStorage.removeItem(SKEY(d));return null;}return o;}catch(e){return null;}}
function setState(d,o){try{o?localStorage.setItem(SKEY(d),JSON.stringify(o)):localStorage.removeItem(SKEY(d));}catch(e){}}
async function restore(own){const d=own.d;const a=await loadRecs(d);const st=getState(d);
  if(ST!==own)return;let got=0;
  if(Array.isArray(a))a.slice(0,own.recs.length).forEach((x,i)=>{if(x&&x.blob&&!own.recs[i]){own.recs[i]={blob:x.blob,type:x.type,secs:x.secs,mp3:x.mp3||null,url:URL.createObjectURL(x.blob)};if(!x.mp3)LPMARK.prep(own.recs[i]);got++;}});
  if(got){paint();if(!(st&&st.R))toast('✅ إجاباتك اللي سجلتها رجعت');}
  if(st&&st.R){const R=st.R;R.date=new Date(R.date||st.at||Date.now());own.R=R;report(R,false,true);}
  else if(st&&st.pending){if(own.recs.every(Boolean))grade();else setState(d,null);}
  else if(!got){ /* nothing half-done: show this day's last saved report */
    const L=await REPS.list(RK(d));if(ST!==own||!L.length||own.busy||own.recs.some(Boolean))return;own.R=REPS.revive(L[0]);report(own.R,false,true);}}

/* ---------- card on the level home (next to the units) ---------- */
function card(){const N=DAYS().length,c=doneCount(),nx=nextDay();
  const sub=nx.all?'🏆 خلّصت الـ'+N+' يوم!':(doneToday()?'✅ خلّصت النهارده · كمّل ':'▶ ')+'Day '+nx.d+' · '+esc(DAYS()[nx.d-1].t);
  return `<a class="ucard open tk-card" href="${H('talk')}">
    <div class="ucov tk-cov"><span>💬</span><em>${N} days</em></div>
    <div class="num">DAILY CHALLENGE</div><h3>Let's Talk</h3><div class="ar">${HASV()?'يوم فيديو تحكيه، ويوم أسئلة سبيكنج':'كل يوم '+DAYS()[0].qs.length+' أسئلة سبيكنج'}</div>
    <div class="bar"><i style="width:${Math.round(c/N*100)}%"></i></div><div class="pc">${c} / ${N} days · ${sub}</div></a>`;}

/* ---------- the 30-day page ----------
   The tick on a finished day only marks it. Nothing is opened by itself: the teacher checks the student's screenshot and opens a level from the dashboard. */
const TICK='<i class="tk-ok" role="img" aria-label="Done"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.6 4.6L19 7.6"/></svg></i>';
function view(){stopRec(true);ST=null;const N=DAYS().length,c=doneCount(),nx=nextDay();
  app.innerHTML=topBar(true)+`<main class="wrapc">
   <section class="hero tk-hero"><div class="tx"><span class="lv">${LV(LVL).code} · Let's Talk</span><h1>Let's <span>Talk!</span> 💬</h1>
     <p class="ar">تحدّي ${N} يوم: ${HASV()?'يوم تسمع فيديو وتحكيه وتجاوب 3 أسئلة، ويوم 5 أسئلة':'كل يوم '+DAYS()[0].qs.length+' أسئلة'}، تسجّل إجابتك بصوتك وتاخد تقرير بأخطاءك وتصحيحها.</p>
     <div class="stats3"><div class="stat"><b>${c} / ${N}</b><small>Days done</small></div><div class="stat"><b>${nx.all?'🏆':'Day '+nx.d}</b><small>${nx.all?'Finished':'Next'}</small></div><div class="stat"><b>${isAdmin()?'∞':left()}</b><small>Reports left today</small></div></div></div>
    <img class="ch" src="${PK().ch}" alt="" data-say="Let's talk! Speak English every day."></section>
   <section class="tk-board"><div class="tk-bh"><div><b dir="auto">${esc(PROFILE&&PROFILE.name||'')}</b><small>${LV(LVL).code} · Let's Talk challenge</small></div><span class="tk-cnt"><b id="tkDone">${c}</b> / ${N}</span></div>
   <div class="tk-days">${DAYS().map((D,i)=>{const d=i+1,dn=!!doneAt(d),op=isOpen(d),cur=!dn&&op;
     return `<button class="tk-day ${dn?'done':cur?'cur':'lock'}" ${op?`data-day="${d}"`:''} title="${esc(D.t)}">${D.v?'<i class="tk-vid" role="img" aria-label="Video">▶</i>':''}<b>${op?'Day':'🔒'}</b><span>${d}</span><small>${esc(D.t)}</small>${dn?TICK:''}</button>`;}).join('')}</div></section>
   <div class="ar tk-note">🔓 كل الأيام مفتوحة: اختار أي يوم، وليك ${PERDAY()===2?'تقريرين':PERDAY()+' تقارير'} في اليوم، وكل تقرير بيتحفظ لك.</div>
   <div id="tkArea"></div><div class="foot">Lingo Planet · Diaa Magdy — Speak more · Learn better · Grow further</div></main>`;
  $$('[data-day]').forEach(b=>b.onclick=()=>start(+b.dataset.day));
  if(!nx.all&&nx.open)start(nx.d,true);}

function start(d,quiet,fresh){const el=$('#tkArea');if(!el)return;if(!isOpen(d)){toast('🔒 اليوم ده لسه مفتحش');return;}
  if(!navigator.mediaDevices||!window.MediaRecorder){el.innerHTML=`<div class="spk-err"><b>🎙️ التسجيل مش مدعوم على الجهاز ده — افتح الأبليكيشن من Google Chrome</b></div>`;return;}
  stopRec(true);const D=DAYS()[d-1];ST={d,D,recs:new Array(D.qs.length).fill(null),rec:null,busy:false,R:null};
  $$('.tk-day').forEach(b=>b.classList.toggle('on',+b.dataset.day===d));
  el.innerHTML=`<div class="tk-head"><div><div class="num">DAY ${d} OF ${DAYS().length}${doneAt(d)?' · ✅ done':''}</div><h2 class="fred">${esc(D.t)}</h2><div class="ar">${esc(D.ar)}</div></div></div>
   <div class="spk-top"><b>💬 Let's Talk · Day ${d}</b><span class="spk-c" id="tkCount">0 / ${D.qs.length}</span><div class="bar"><i id="tkBar" style="width:0"></i></div></div>
   <div class="ar spk-help">اسمع السؤال 🔊، دوس <b>⏺ سجّل</b> وجاوب بالإنجليزي بجمل كاملة، ودوس <b>■ وقّف</b> لما تخلص${D.v?'':` (لحد ${MAXSEC()} ثانية)`}. تقدر تسمع نفسك وتعيد التسجيل.</div>
   ${VIDEO.box(D)}
   ${D.qs.map((q,i)=>`${VIDEO.head(D,i)}<div class="spq" id="tkq-${i}"><div class="spq-h"><span class="qn">${D.v?(i||'🎬'):i+1}</span><div class="qt"><b>${T(q.q)}</b><div class="ar">${esc(q.ar)}</div></div><button class="spk sm" data-say="${esc(q.q)}" aria-label="Listen">🔊</button></div>
     ${q.hint?`<details class="spq-hint"><summary class="ar">💡 محتاج مساعدة؟</summary><div dir="ltr">${esc(q.hint)}</div></details>`:''}
     <div class="spq-r"><button class="btn b-red" data-tkrec="${i}">⏺ Record <span class="ar">· سجّل</span></button><span class="spq-t" id="tkt-${i}"></span></div><div class="spq-a" id="tka-${i}"></div></div>`).join('')}
   <div class="row" style="justify-content:center;margin:18px 0"><button class="btn b-or" id="tkGo" style="font-size:18px;padding:14px 26px" onclick="TALK.grade()" disabled>✔ Finish & get my report <span class="ar">· صحّح</span></button></div>
   <div class="ar tk-note" style="text-align:center">${canAll()?'':left()?`باقيلك ${left()===1?'تقرير واحد':left()===2?'تقريرين':left()+' تقارير'} النهارده`:'⏳ خلصت تقارير النهارده. ارجع كمّل بكرة'}</div><div id="tkRes"></div>`;
  VIDEO.bind(el);$$('[data-tkrec]').forEach(b=>b.onclick=()=>toggleRec(+b.dataset.tkrec));
  if(window.LPMARK)LPMARK.warm();   /* load the marker while the student records */
  if(fresh){setState(d,null);clearRecs(d);}else restore(ST);
  if(!quiet)el.scrollIntoView({behavior:'smooth',block:'start'});}

/* ---------- recording (one answer per question) ---------- */
async function toggleRec(i){if(!ST||ST.busy)return;
  if(ST.rec){if(ST.rec.i===i)stopRec();return;}
  stopAll();VIDEO.pause();const own=ST;
  let stream;try{stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true}});}catch(e){toast('🎙️ اسمح للمايك عشان تسجّل');return;}
  if(ST!==own||ST.rec){stream.getTracks().forEach(t=>t.stop());return;}
  const ch=[];let mr;try{mr=new MediaRecorder(stream);}catch(e){stream.getTracks().forEach(t=>t.stop());toast('🎙️ التسجيل مش مدعوم هنا');return;}
  const rec={i,mr,stream,t0:Date.now(),drop:false};ST.rec=rec;const MAX=VIDEO.max(own.D,i,MAXSEC());
  mr.ondataavailable=e=>{if(e.data&&e.data.size)ch.push(e.data);};
  mr.onstop=()=>{clearInterval(rec.iv);clearTimeout(rec.to);stream.getTracks().forEach(t=>t.stop());if(own.rec===rec)own.rec=null;
    if(ST!==own)return;
    const secs=Math.round((Date.now()-rec.t0)/100)/10;const type=(mr.mimeType||'audio/webm').split(';')[0]||'audio/webm';
    if(!rec.drop){if(secs<MINSEC||!ch.length)toast('⏱️ التسجيل قصير أوي — جاوب بجملة كاملة');else{const blob=new Blob(ch,{type});if(own.recs[i])URL.revokeObjectURL(own.recs[i].url);const r={blob,type,secs,url:URL.createObjectURL(blob)};own.recs[i]=r;keepRecs(own.d,own.recs);
      LPMARK.prep(r).then(u=>{if(u&&own.recs[i]===r)keepRecs(own.d,own.recs);});}}  /* make the small MP3 now, in the background */
    paint();};
  mr.start(250);
  rec.iv=setInterval(()=>{const t=$('#tkt-'+i);if(t)t.textContent='⏺ '+Math.round((Date.now()-rec.t0)/1000)+'s / '+MAX+'s';},300);
  rec.to=setTimeout(()=>{if(own.rec===rec){toast('⏱️ خلص الوقت');stopRec();}},MAX*1000);
  paint();}
function stopRec(drop){if(!ST||!ST.rec)return;const r=ST.rec;r.drop=!!drop;try{if(r.mr.state!=='inactive')r.mr.stop();else{r.stream.getTracks().forEach(t=>t.stop());ST.rec=null;}}catch(e){ST.rec=null;}}
function paint(){if(!ST)return;const N=ST.recs.length;const got=ST.recs.filter(Boolean).length;
  ST.recs.forEach((r,i)=>{const b=$(`[data-tkrec="${i}"]`),a=$('#tka-'+i),t=$('#tkt-'+i),cd=$('#tkq-'+i);if(!b)return;const on=ST.rec&&ST.rec.i===i;
    b.disabled=ST.busy||(!!ST.rec&&!on);b.innerHTML=on?'■ Stop <span class="ar">· وقّف</span>':r?'↻ Record again <span class="ar">· أعد</span>':'⏺ Record <span class="ar">· سجّل</span>';b.classList.toggle('on',!!on);
    if(!on)t.textContent=r?`✅ ${Math.round(r.secs)}s`:'';cd.classList.toggle('done',!!r);cd.classList.toggle('rec',!!on);
    const want=r?r.url:'';if(a.dataset.u!==want){a.dataset.u=want;a.innerHTML=r?`<audio controls preload="none" src="${r.url}"></audio>`:'';}});
  const c=$('#tkCount');if(c)c.textContent=`${got} / ${N}`;const bar=$('#tkBar');if(bar)bar.style.width=(got/N*100)+'%';
  const g=$('#tkGo');if(g)g.disabled=ST.busy||!!ST.rec||got<N;}

/* ---------- marking with Gemini (js/speak/shared.js) ---------- */
function brief(D,d){const code=LV(LVL).code;
  return `You are a kind, experienced English speaking teacher at Lingo Planet academy (teacher: Mr. Diaa Magdy). The students are Arabic speakers, mostly from Egypt.
This is "Let's Talk", a DAILY speaking practice, not a test. Level: ${code}. Day ${d}: ${D.t}.${VIDEO.brief(D)}
You will receive ONE audio recording with the student's ${D.qs.length} answers in order, separated by short silences. Before it you get each question and the exact time (minutes:seconds) where its answer starts and ends. Mark each answer only from its own part of the recording.
The student wants a clear, medium-length report: enough to know exactly what they got wrong and how to say it right, but not a long exam report.
For each answer:
- transcript: exactly what the student said in English, word for word, keeping their mistakes. Write [Arabic] for Arabic speech, [unclear] for words you cannot understand, and "" if silent.
- grammar: the real grammar or word-choice mistakes (at most 4, the most important first), each {wrong: the student's words, right: the corrected words, ar: a very short reason in simple Egyptian Arabic, type: one of "tense", "agreement", "article", "preposition", "plural", "word order", "word choice", "missing word", "other"}.
- pron: only pronunciation mistakes that change the meaning or make the word hard to understand (at most 3), each {word: the word they meant, heard: what it sounded like, tip_ar: a short tip in simple Egyptian Arabic}. Ignore small accent differences.
- relevant: false if the answer is silent, in Arabic, or does not answer the question.
- better: a corrected, natural answer at ${code} level built on what they tried to say (1 or 2 short sentences${D.v?'; answer 1: 3 to 5':''}).
Then:
- summary_ar: 2 short sentences in simple Egyptian Arabic: how they did today overall, kind and honest.
- tips: exactly 2 practical tips for tomorrow, each {en, ar}, the ar part in simple Egyptian Arabic.
Judge against the ${code} level. Never invent words the student did not say. Answer with JSON only, exactly in this shape:
{"answers":[{"n":1,"transcript":"","relevant":true,"grammar":[{"wrong":"","right":"","ar":"","type":""}],"pron":[{"word":"","heard":"","tip_ar":""}],"better":""}],"summary_ar":"","tips":[{"en":"","ar":""}]}`;}

function parse(txt){let t=String(txt||'').trim().replace(/^```(?:json)?/i,'').replace(/```$/,'').trim();try{return JSON.parse(t);}catch(e){const a=t.indexOf('{'),b=t.lastIndexOf('}');if(a>=0&&b>a)return JSON.parse(t.slice(a,b+1));throw e;}}
const arr=x=>Array.isArray(x)?x:[];
function clean(J,D){const answers=D.qs.map((q,i)=>{const a=arr(J.answers).find(x=>+x.n===i+1)||arr(J.answers)[i]||{};
    return {q:q.q,sum:!!q.sum,transcript:String(a.transcript||''),relevant:a.relevant!==false,grammar:arr(a.grammar).filter(g=>g&&g.wrong&&g.right&&g.wrong!==g.right).slice(0,4),pron:arr(a.pron).filter(p=>p&&p.word).slice(0,3),better:String(a.better||'')};});
  const fixes=answers.reduce((s,a)=>s+a.grammar.length+a.pron.length,0);
  return {answers,fixes,summary_ar:String(J.summary_ar||''),tips:arr(J.tips).filter(t=>t&&(t.en||t.ar)).slice(0,2),date:new Date()};}

async function grade(){if(!ST||ST.busy||ST.rec)return;const d=ST.d,D=ST.D;
  if(ST.recs.some(r=>!r)){toast('🎙️ سجّل إجابة كل الأسئلة الأول');return;}
  if(!left()){toast('⏳ خلصت تقارير النهارده — إجاباتك محفوظة، صحّحها بكرة');return;}
  ST.busy=true;paint();setState(d,{pending:true});const res=$('#tkRes');
  res.innerHTML=`<div class="spk-wait"><img src="${PK().ch}" alt=""><div><b>${LV(LVL).chn} is listening to you… 🎧</b><div class="ar">بنسمع إجاباتك ونطلّعلك أخطاءك وتصحيحها، استنى نص دقيقة تقريبًا.</div><div class="dots"><i></i><i></i><i></i></div></div></div>`;
  res.scrollIntoView({behavior:'smooth',block:'center'});
  let out=null,last='other',lastErr=null;const own=ST,lv=LVL;
  try{out=await LPMARK.mark({system:brief(D,d),recs:own.recs,models:MODELS(),onStep:s=>{const w=$('#tkRes .spk-wait .ar');if(s==='wait'&&w)w.textContent='في ضغط على التصحيح دلوقتي، هنجرّب تاني لوحدنا كمان شوية. متقفلش الصفحة.';},check:t=>clean(parse(t),D),
      head:m=>`Here are the student's ${D.qs.length} answers, all in the one recording below.\n`+D.qs.map((q,i)=>`Answer ${i+1}: from ${m[i][0]} to ${m[i][1]}. Question: "${q.q}".`).join('\n')});}
  catch(e){lastErr=e;last=LPMARK.why(e);console.warn(e);}
  if(ST!==own){if(out&&LVL===lv){addTry();keep(d,D,out,own.recs);setState(d,null);clearRecs(d);save(d);toast('✅ تقرير Let\'s Talk بتاع يوم '+d+' جاهز ومتحفظ');}return;} /* the student left the page while marking */
  ST.busy=false;paint();
  if(!out){setState(d,null);const msg={quota:'التصحيح وصل لحده النهارده. إجاباتك محفوظة على موبايلك، افتح الصفحة دي بكرة بعد الضهر ودوس صحّح من غير ما تسجّل تاني.',busy:'في ضغط على التصحيح دلوقتي. إجاباتك محفوظة، استنى دقيقتين ودوس جرّب تاني.',net:'النت فصل. اتأكد من النت ودوس جرّب تاني — إجاباتك لسه محفوظة.',timeout:'التصحيح أخد وقت أطول من العادي ومخلصش. إجاباتك لسه محفوظة، دوس جرّب تاني.',
      setup:isAdmin()?'Gemini لسه مش متفعّل: Firebase Console ← AI Logic ← Get started ← Gemini Developer API.':'التصحيح مش شغال دلوقتي، جرّب بعد شوية.',model:'التصحيح مش شغال دلوقتي، جرّب بعد شوية.',
      appcheck:isAdmin()?'App Check قافل Gemini: راجع App Check لـ Firebase AI Logic ومفتاح reCAPTCHA في js/config.js.':'التصحيح مش شغال دلوقتي، جرّب بعد شوية.',other:'حصلت مشكلة في التصحيح. دوس جرّب تاني — إجاباتك لسه محفوظة.'}[last];
    res.innerHTML=`<div class="spk-err"><b>⚠️ ${msg}</b>${isAdmin()&&lastErr?`<div class="adm" dir="ltr">${esc(String(lastErr.message||lastErr).slice(0,300))}</div>`:''}<div class="row" style="justify-content:center;margin-top:10px"><button class="btn b-g" onclick="TALK.grade()">↻ Try again · جرّب تاني</button></div></div>`;
    sfx(false);return;}
  addTry();const item=keep(d,D,out,own.recs);out._id=item.id;ST.R=out;const first=!doneAt(d);setState(d,null);clearRecs(d);save(d);report(out,first);}
/* keep the full report (phone + student's account) */
function keep(d,D,R,recs){return REPS.add({kind:'talk',k:RK(d),lv:LVL,n:d,t:D.t||'',secs:REPS.secs(recs)},R);}

function save(d){if(!PROFILE)return;const now=Date.now();PROFILE.talk=PROFILE.talk||{};const t=PROFILE.talk;
  t[LVL]=t[LVL]||{};t[LVL].d=t[LVL].d||{};const isNew=!t[LVL].d[d];if(isNew)t[LVL].d[d]=now;t.last=now;t.lv=LVL;
  if(isAdmin())return; /* the teacher's own practice is not stored */
  if(PROFILE._local)return API.saveProg();
  const patch={talk:{last:now,lv:LVL}};if(isNew)patch.talk[LVL]={d:{[d]:now}};
  if(ONLINE&&fdb&&USER)fdb.collection('students').doc(USER.uid).set(patch,{merge:true}).catch(e=>console.warn(e));
  else if(!ONLINE&&USER){L.students[USER.uid]=PROFILE;lsave();}}

/* ---------- medium report ---------- */
function report(R,first,quiet){const d=ST.d,N=DAYS().length,res=$('#tkRes');const nx=nextDay();if(!res)return;
  res.innerHTML=`<div class="result"><div class="res-top"><img class="ch" src="${PK().ch}" alt=""><div class="pc" style="font-size:44px">Day ${d} ✅</div>
    <div class="pass y">${R.fixes?`🛠️ ${R.fixes} ${R.fixes===1?'thing':'things'} to fix · ${R.fixes} حاجة تصلّحها`:'🌟 No mistakes today! · مفيش أخطاء النهارده'}</div>
    ${R.summary_ar?`<div class="ar" style="margin-top:8px;color:#d6f0c6;font-weight:700">${esc(R.summary_ar)}</div>`:''}</div>
   <div class="res-b"><div class="fb"><h4>🔁 Your answers · إجاباتك</h4>${R.answers.map((a,i)=>`<div class="spk-ans"><div class="q"><span class="qn">${R.answers[0].sum?(i||'🎬'):i+1}</span> ${a.sum?'Your summary of the video <span class="ar">· ملخصك للفيديو</span>':esc(a.q)}</div>
      <div class="said">🗣️ <i>${esc(a.transcript)||'—'}</i>${a.relevant?'':' <span class="neg ar">(الإجابة مش على السؤال أو مش مسموعة)</span>'}</div>
      ${a.grammar.map(g=>`<div class="fix"><span class="neg">✖ ${esc(g.wrong)}</span> → <span class="hl">✔ ${esc(g.right)}</span> <span class="ar">${esc(g.ar||'')}</span></div>`).join('')}
      ${a.pron.map(p=>`<div class="fix">🔈 <b>${esc(p.word)}</b>${p.heard?` <span class="neg">(${esc(p.heard)})</span>`:''} <button class="mini" data-say="${esc(p.word)}">🔊</button> <span class="ar">${esc(p.tip_ar||'')}</span></div>`).join('')}
      ${!a.grammar.length&&!a.pron.length&&a.relevant&&a.transcript?`<div class="fix hl">✔ Great answer! · إجابة ممتازة</div>`:''}
      ${a.better?`<div class="better">✨ <b>Better:</b> ${esc(a.better)} <button class="mini" data-say="${esc(a.better)}">🔊</button></div>`:''}</div>`).join('')}</div>
    ${R.tips.length?`<div class="fb"><h4>💡 For tomorrow · لبكرة</h4>${R.tips.map(t=>`<div class="spk-li"><b>${esc(t.en||'')}</b><div class="ar">${esc(t.ar||'')}</div></div>`).join('')}</div>`:''}
    <div class="ar tk-note" style="text-align:center">${nx.all?'🏆 خلّصت كل أيام Let\'s Talk في الليفل ده!':''}</div>
    <div class="row" style="justify-content:center;margin-top:14px">${!nx.all&&nx.d!==d?`<button class="btn b-or" onclick="TALK.start(${nx.d})">▶ Day ${nx.d} <span class="ar">· اليوم اللي بعده</span></button>`:''}${left()?`<button class="btn b-soft" onclick="TALK.start(${d},false,true)">↻ Try again</button>`:''}<button class="btn b-g" onclick="TALK.view()">📅 All days · كل الأيام</button><a class="btn b-soft" href="#road">🗺️ My road map <span class="ar">· تقدمي</span></a></div><div id="tkHist"></div></div></div>`;
  REPS.hist($('#tkHist'),RK(d),R._id,x=>{ST.R=x;report(x,false,true);$('#tkRes').scrollIntoView({behavior:'smooth'});},x=>x.fixes?x.fixes+' 🛠️':'🌟');
  if(quiet)return;$$('.tk-day').forEach(b=>{if(+b.dataset.day===d){b.classList.remove('cur','lock');b.classList.add('done');if(!b.querySelector('.tk-ok'))b.insertAdjacentHTML('beforeend',TICK);}});const cn=$('#tkDone');if(cn)cn.textContent=doneCount();
  res.scrollIntoView({behavior:'smooth'});speakNow(R.fixes<=2?'Great talking! See you tomorrow!':'Good job! Keep talking every day.');ui('win',.7);}

addEventListener('hashchange',()=>{if(ST&&ST.rec)stopRec(true);});
window.TALK={has,card,view,start,grade,done:doneToday};
})();
