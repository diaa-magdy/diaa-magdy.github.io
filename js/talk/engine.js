/* ================= LET'S TALK · Lingo Planet =================
   A 30-day speaking challenge for every level (questions in js/talk/<level>.js as TALK_Q[level] = 30 days × 5 questions).
   Practice, not a test: the student records 5 answers, all go to Gemini as ONE audio file
   (Firebase AI Logic · Gemini Developer API, same setup and App Check as the unit speaking test),
   and gets a medium report: what they said, their mistakes with corrections, words to pronounce better, a better answer, 2 tips.
   Day 1 is open from the start; the next day opens the day after the previous one is finished; finished days can be repeated.
   Saved on the student's account: students/{uid}.talk = {last: ms (any level, used by the 9 PM reminder), lv: level id, <level>: {d: {<day>: ms first finished}}}. */
(function(){
const FBV='13.5.1';
const C=()=>window.LP_CONFIG||{};
const MODELS=()=>C().talkModels||C().speakModels||['gemini-4-hydrogen','gemini-3.5-flash-lite','gemini-3.8-flash'];
const limit=(p,ms,what)=>{let t;return Promise.race([p,new Promise((_,no)=>{t=setTimeout(()=>no(new Error('TIMEOUT '+what+' after '+Math.round(ms/1000)+'s')),ms);})]).finally(()=>clearTimeout(t));};
const PERDAY=()=>C().talkTriesPerDay||2;
const LONG=['b1','b1p','b2','b2p','c1'];
const MAXSEC=()=>LONG.includes(LVL)?90:60, MINSEC=2;
let ST=null; /* {d, D, recs:[], rec:null, busy:false, R:null} */

const has=lv=>!!(window.TALK_Q&&Array.isArray(TALK_Q[lv])&&TALK_Q[lv].length);
const DAYS=()=>TALK_Q[LVL]||[];
const mine=()=>{const t=(PROFILE&&PROFILE.talk)||{};return (t[LVL]&&t[LVL].d)||{};};
const doneAt=d=>mine()[d]||0;
const doneCount=()=>Object.keys(mine()).filter(k=>+k>=1&&+k<=DAYS().length).length;
const sameDay=(a,b)=>new Date(a).toDateString()===new Date(b).toDateString();
/* the first day not finished yet, and whether it is open today */
function nextDay(){const N=DAYS().length;let d=1;while(d<=N&&doneAt(d))d++;
  if(d>N)return {d:0,open:false,all:true};
  const open=d===1||canAll()||!sameDay(doneAt(d-1),Date.now());return {d,open,all:false};}
const isOpen=d=>canAll()||!!doneAt(d)||(nextDay().d===d&&nextDay().open);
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
const keepRecs=(d,recs)=>idb('readwrite',st=>st.put(recs.map(r=>r?{blob:r.blob,type:r.type,secs:r.secs}:null),sk(d))).catch(e=>console.warn('keep answers',e));
const loadRecs=d=>idb('readonly',st=>st.get(sk(d))).catch(()=>null);
const clearRecs=d=>idb('readwrite',st=>st['delete'](sk(d))).catch(()=>{});
const SKEY=d=>'lp_talk_state_'+sk(d);
function getState(d){try{const o=JSON.parse(localStorage.getItem(SKEY(d))||'null');if(o&&o.R&&Date.now()-(o.at||0)>12*3600e3){localStorage.removeItem(SKEY(d));return null;}return o;}catch(e){return null;}}
function setState(d,o){try{o?localStorage.setItem(SKEY(d),JSON.stringify(o)):localStorage.removeItem(SKEY(d));}catch(e){}}
async function restore(own){const d=own.d;const a=await loadRecs(d);const st=getState(d);
  if(ST!==own)return;let got=0;
  if(Array.isArray(a))a.slice(0,own.recs.length).forEach((x,i)=>{if(x&&x.blob&&!own.recs[i]){own.recs[i]={blob:x.blob,type:x.type,secs:x.secs,url:URL.createObjectURL(x.blob)};got++;}});
  if(got){paint();if(!(st&&st.R))toast('✅ إجاباتك اللي سجلتها رجعت');}
  if(st&&st.R){const R=st.R;R.date=new Date(R.date||st.at||Date.now());own.R=R;report(R,false);}
  else if(st&&st.pending){if(own.recs.every(Boolean))grade();else setState(d,null);}}

/* ---------- card on the level home (next to the units) ---------- */
function card(){const N=DAYS().length,c=doneCount(),nx=nextDay();
  const sub=nx.all?'🏆 خلّصت الـ'+N+' يوم!':doneToday()?'✅ خلّصت تمرين النهارده':'▶ Day '+nx.d+' · '+esc(DAYS()[nx.d-1].t);
  return `<a class="ucard open tk-card" href="${H('talk')}">
    <div class="ucov tk-cov"><span>💬</span><em>${N} days</em></div>
    <div class="num">DAILY CHALLENGE</div><h3>Let's Talk</h3><div class="ar">كل يوم ${DAYS()[0].qs.length} أسئلة سبيكنج</div>
    <div class="bar"><i style="width:${Math.round(c/N*100)}%"></i></div><div class="pc">${c} / ${N} days · ${sub}</div></a>`;}

/* ---------- the 30-day page ---------- */
function view(){stopRec(true);ST=null;const N=DAYS().length,c=doneCount(),nx=nextDay();
  app.innerHTML=topBar(true)+`<main class="wrapc">
   <section class="hero tk-hero"><div class="tx"><span class="lv">${LV(LVL).code} · Let's Talk</span><h1>Let's <span>Talk!</span> 💬</h1>
     <p class="ar">تحدّي ${N} يوم: كل يوم ${DAYS()[0].qs.length} أسئلة، تسجّل إجابتك بصوتك وتاخد تقرير بأخطاءك وتصحيحها.</p>
     <div class="stats3"><div class="stat"><b>${c} / ${N}</b><small>Days done</small></div><div class="stat"><b>${nx.all?'🏆':'Day '+nx.d}</b><small>${nx.all?'Finished':'Next'}</small></div><div class="stat"><b>${isAdmin()?'∞':left()}</b><small>Reports left today</small></div></div></div>
    <img class="ch" src="${PK().ch}" alt="" data-say="Let's talk! Speak English every day."></section>
   <div class="tk-days">${DAYS().map((D,i)=>{const d=i+1,dn=!!doneAt(d),op=isOpen(d),cur=!dn&&op;
     return `<button class="tk-day ${dn?'done':cur?'cur':'lock'}" ${op?`data-day="${d}"`:''} title="${esc(D.t)}"><b>${dn?'✅':op?'Day':'🔒'}</b><span>${d}</span><small>${esc(D.t)}</small></button>`;}).join('')}</div>
   ${!nx.all&&!nx.open?`<div class="ar tk-note">🌙 خلّصت تمرين النهارده — يوم ${nx.d} هيفتح بكرة. تقدر تعيد أي يوم خلّصته.</div>`:''}
   <div id="tkArea"></div><div class="foot">Lingo Planet · Diaa Magdy — Speak more · Learn better · Grow further</div></main>`;
  $$('[data-day]').forEach(b=>b.onclick=()=>start(+b.dataset.day));
  if(!nx.all&&nx.open)start(nx.d,true);}

function start(d,quiet,fresh){const el=$('#tkArea');if(!el)return;if(!isOpen(d)){toast('🔒 اليوم ده لسه مفتحش');return;}
  if(!navigator.mediaDevices||!window.MediaRecorder){el.innerHTML=`<div class="spk-err"><b>🎙️ التسجيل مش مدعوم على الجهاز ده — افتح الأبليكيشن من Google Chrome</b></div>`;return;}
  stopRec(true);const D=DAYS()[d-1];ST={d,D,recs:new Array(D.qs.length).fill(null),rec:null,busy:false,R:null};
  $$('.tk-day').forEach(b=>b.classList.toggle('on',+b.dataset.day===d));
  el.innerHTML=`<div class="tk-head"><div><div class="num">DAY ${d} OF ${DAYS().length}${doneAt(d)?' · ✅ done':''}</div><h2 class="fred">${esc(D.t)}</h2><div class="ar">${esc(D.ar)}</div></div></div>
   <div class="spk-top"><b>💬 Let's Talk · Day ${d}</b><span class="spk-c" id="tkCount">0 / ${D.qs.length}</span><div class="bar"><i id="tkBar" style="width:0"></i></div></div>
   <div class="ar spk-help">اسمع السؤال 🔊، دوس <b>⏺ سجّل</b> وجاوب بالإنجليزي بجمل كاملة، ودوس <b>■ وقّف</b> لما تخلص (لحد ${MAXSEC()} ثانية). تقدر تسمع نفسك وتعيد التسجيل.</div>
   ${D.qs.map((q,i)=>`<div class="spq" id="tkq-${i}"><div class="spq-h"><span class="qn">${i+1}</span><div class="qt"><b>${T(q.q)}</b><div class="ar">${esc(q.ar)}</div></div><button class="spk sm" data-say="${esc(q.q)}" aria-label="Listen">🔊</button></div>
     ${q.hint?`<details class="spq-hint"><summary class="ar">💡 محتاج مساعدة؟</summary><div dir="ltr">${esc(q.hint)}</div></details>`:''}
     <div class="spq-r"><button class="btn b-red" data-tkrec="${i}">⏺ Record <span class="ar">· سجّل</span></button><span class="spq-t" id="tkt-${i}"></span></div><div class="spq-a" id="tka-${i}"></div></div>`).join('')}
   <div class="row" style="justify-content:center;margin:18px 0"><button class="btn b-or" id="tkGo" style="font-size:18px;padding:14px 26px" onclick="TALK.grade()" disabled>✔ Finish & get my report <span class="ar">· صحّح</span></button></div>
   <div class="ar tk-note" style="text-align:center">${canAll()?'':`عندك ${left()} تقرير النهارده`}</div><div id="tkRes"></div>`;
  $$('[data-tkrec]').forEach(b=>b.onclick=()=>toggleRec(+b.dataset.tkrec));
  if(fresh){setState(d,null);clearRecs(d);}else restore(ST);
  if(!quiet)el.scrollIntoView({behavior:'smooth',block:'start'});}

/* ---------- recording (one answer per question) ---------- */
async function toggleRec(i){if(!ST||ST.busy)return;
  if(ST.rec){if(ST.rec.i===i)stopRec();return;}
  stopAll();const own=ST;
  let stream;try{stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true}});}catch(e){toast('🎙️ اسمح للمايك عشان تسجّل');return;}
  if(ST!==own||ST.rec){stream.getTracks().forEach(t=>t.stop());return;}
  const ch=[];let mr;try{mr=new MediaRecorder(stream);}catch(e){stream.getTracks().forEach(t=>t.stop());toast('🎙️ التسجيل مش مدعوم هنا');return;}
  const rec={i,mr,stream,t0:Date.now(),drop:false};ST.rec=rec;const MAX=MAXSEC();
  mr.ondataavailable=e=>{if(e.data&&e.data.size)ch.push(e.data);};
  mr.onstop=()=>{clearInterval(rec.iv);clearTimeout(rec.to);stream.getTracks().forEach(t=>t.stop());if(own.rec===rec)own.rec=null;
    if(ST!==own)return;
    const secs=Math.round((Date.now()-rec.t0)/100)/10;const type=(mr.mimeType||'audio/webm').split(';')[0]||'audio/webm';
    if(!rec.drop){if(secs<MINSEC||!ch.length)toast('⏱️ التسجيل قصير أوي — جاوب بجملة كاملة');else{const blob=new Blob(ch,{type});if(own.recs[i])URL.revokeObjectURL(own.recs[i].url);own.recs[i]={blob,type,secs,url:URL.createObjectURL(blob)};keepRecs(own.d,own.recs);}}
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

/* ---------- marking with Gemini (same Firebase AI Logic app as the speaking test) ---------- */
let AIX=null;
async function aiReady(){if(AIX)return AIX;
  const [A,M]=await Promise.all([import(`https://www.gstatic.com/firebasejs/${FBV}/firebase-app.js`),import(`https://www.gstatic.com/firebasejs/${FBV}/firebase-ai.js`)]);
  const app=A.getApps().find(a=>a.name==='lp-ai')||A.initializeApp(C().firebase,'lp-ai');
  const ac=C().appCheck||{};
  if(ac.siteKey&&!app._lpAC){const K=await import(`https://www.gstatic.com/firebasejs/${FBV}/firebase-app-check.js`);
    const Prov=ac.provider==='recaptcha-v3'?K.ReCaptchaV3Provider:K.ReCaptchaEnterpriseProvider;
    try{K.initializeAppCheck(app,{provider:new Prov(ac.siteKey),isTokenAutoRefreshEnabled:true});}catch(e){console.warn('app check',e);}
    app._lpAC=true;}
  AIX={M,ai:M.getAI(app,{backend:new M.GoogleAIBackend()})};return AIX;}
async function joinAudio(recs){const AC=window.AudioContext||window.webkitAudioContext;const ctx=new AC();
  try{const bufs=[];for(const r of recs){bufs.push(await new Promise((ok,no)=>{r.blob.arrayBuffer().then(ab=>{const p=ctx.decodeAudioData(ab,ok,no);if(p&&p.then)p.then(ok,no);},no);}));}
    const GAP=1.2;const total=bufs.reduce((t,b)=>t+b.duration,0)+GAP*(bufs.length-1);
    const RATE=total<=360?16000:8000;
    const len=Math.ceil(total*RATE)+RATE;const out=new Float32Array(len);const marks=[];let pos=0;
    for(let i=0;i<bufs.length;i++){const b=bufs[i];const n=Math.ceil(b.duration*RATE);
      const oc=new OfflineAudioContext(1,n,RATE);const src=oc.createBufferSource();src.buffer=b;src.connect(oc.destination);src.start();
      const rb=await oc.startRendering();const d=rb.getChannelData(0);out.set(d.subarray(0,Math.min(d.length,len-pos)),pos);
      marks.push([pos/RATE,(pos+d.length)/RATE]);pos+=d.length+Math.round(GAP*RATE);}
    const N=Math.min(len,pos);const buf=new ArrayBuffer(44+N*2);const v=new DataView(buf);
    const w=(o,t)=>{for(let i=0;i<t.length;i++)v.setUint8(o+i,t.charCodeAt(i));};
    w(0,'RIFF');v.setUint32(4,36+N*2,true);w(8,'WAVE');w(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);
    v.setUint32(24,RATE,true);v.setUint32(28,RATE*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);w(36,'data');v.setUint32(40,N*2,true);
    for(let i=0;i<N;i++){const x=Math.max(-1,Math.min(1,out[i]));v.setInt16(44+i*2,x<0?x*0x8000:x*0x7fff,true);}
    return {blob:new Blob([buf],{type:'audio/wav'}),marks};}
  finally{try{ctx.close();}catch(e){}}}
const mmss=t=>{const m=Math.floor(t/60),s=t-m*60;return m+':'+(s<10?'0':'')+s.toFixed(1);};
const b64=blob=>new Promise((ok,no)=>{const fr=new FileReader();fr.onload=()=>ok(String(fr.result).split(',')[1]||'');fr.onerror=()=>no(fr.error);fr.readAsDataURL(blob);});

function brief(D,d){const code=LV(LVL).code;
  return `You are a kind, experienced English speaking teacher at Lingo Planet academy (teacher: Mr. Diaa Magdy). The students are Arabic speakers, mostly from Egypt.
This is "Let's Talk", a DAILY speaking practice, not a test. Level: ${code}. Day ${d}: ${D.t}.
You will receive ONE audio recording with the student's ${D.qs.length} answers in order, separated by short silences. Before it you get each question and the exact time (minutes:seconds) where its answer starts and ends. Mark each answer only from its own part of the recording.
The student wants a clear, medium-length report: enough to know exactly what they got wrong and how to say it right, but not a long exam report.
For each answer:
- transcript: exactly what the student said in English, word for word, keeping their mistakes. Write [Arabic] for Arabic speech, [unclear] for words you cannot understand, and "" if silent.
- grammar: the real grammar or word-choice mistakes (at most 4, the most important first), each {wrong: the student's words, right: the corrected words, ar: a very short reason in simple Egyptian Arabic}.
- pron: only pronunciation mistakes that change the meaning or make the word hard to understand (at most 3), each {word: the word they meant, heard: what it sounded like, tip_ar: a short tip in simple Egyptian Arabic}. Ignore small accent differences.
- relevant: false if the answer is silent, in Arabic, or does not answer the question.
- better: a corrected, natural answer at ${code} level built on what they tried to say (1 or 2 short sentences).
Then:
- summary_ar: 2 short sentences in simple Egyptian Arabic: how they did today overall, kind and honest.
- tips: exactly 2 practical tips for tomorrow, each {en, ar}, the ar part in simple Egyptian Arabic.
Judge against the ${code} level. Never invent words the student did not say. Answer with JSON only, exactly in this shape:
{"answers":[{"n":1,"transcript":"","relevant":true,"grammar":[{"wrong":"","right":"","ar":""}],"pron":[{"word":"","heard":"","tip_ar":""}],"better":""}],"summary_ar":"","tips":[{"en":"","ar":""}]}`;}

function why(e){const s=String((e&&(e.code||''))+' '+(e&&e.message||e)+' '+(e&&e.customErrorData&&JSON.stringify(e.customErrorData)||''));
  if(/TIMEOUT|timed? ?out|deadline|aborted/i.test(s))return 'timeout';
  if(/app.?check|UNAUTHENTICATED|\b401\b/i.test(s))return 'appcheck';
  if(/429|quota|RESOURCE_EXHAUSTED|rate.?limit/i.test(s))return 'quota';
  if(/api.?not.?enabled|SERVICE_DISABLED|has not been used|PERMISSION_DENIED|403|API key|billing/i.test(s))return 'setup';
  if(/404|not.?found|not supported|is not available|unsupported/i.test(s))return 'model';
  if(/Failed to fetch|NetworkError|network|offline|ERR_/i.test(s))return 'net';return 'other';}
function parse(txt){let t=String(txt||'').trim().replace(/^```(?:json)?/i,'').replace(/```$/,'').trim();try{return JSON.parse(t);}catch(e){const a=t.indexOf('{'),b=t.lastIndexOf('}');if(a>=0&&b>a)return JSON.parse(t.slice(a,b+1));throw e;}}
const arr=x=>Array.isArray(x)?x:[];
function clean(J,D){const answers=D.qs.map((q,i)=>{const a=arr(J.answers).find(x=>+x.n===i+1)||arr(J.answers)[i]||{};
    return {q:q.q,transcript:String(a.transcript||''),relevant:a.relevant!==false,grammar:arr(a.grammar).filter(g=>g&&g.wrong&&g.right&&g.wrong!==g.right).slice(0,4),pron:arr(a.pron).filter(p=>p&&p.word).slice(0,3),better:String(a.better||'')};});
  const fixes=answers.reduce((s,a)=>s+a.grammar.length+a.pron.length,0);
  return {answers,fixes,summary_ar:String(J.summary_ar||''),tips:arr(J.tips).filter(t=>t&&(t.en||t.ar)).slice(0,2),date:new Date()};}

async function grade(){if(!ST||ST.busy||ST.rec)return;const d=ST.d,D=ST.D;
  if(ST.recs.some(r=>!r)){toast('🎙️ سجّل إجابة كل الأسئلة الأول');return;}
  if(!left()){toast('⏳ خلصت تقارير النهارده — جرّب بكرة');return;}
  ST.busy=true;paint();setState(d,{pending:true});const res=$('#tkRes');
  res.innerHTML=`<div class="spk-wait"><img src="${PK().ch}" alt=""><div><b>${LV(LVL).chn} is listening to you… 🎧</b><div class="ar">بنسمع إجاباتك ونطلّعلك أخطاءك وتصحيحها، استنى نص دقيقة تقريبًا.</div><div class="dots"><i></i><i></i><i></i></div></div></div>`;
  res.scrollIntoView({behavior:'smooth',block:'center'});
  let out=null,last='other',lastErr=null;const own=ST;
  const T0=Date.now(),END=T0+170000;
  try{const {M,ai}=await limit(aiReady(),30000,'loading the marker');
    const J=await joinAudio(own.recs);
    const parts=[{text:`Here are the student's ${D.qs.length} answers, all in the one recording below.\n`+D.qs.map((q,i)=>`Answer ${i+1}: from ${mmss(J.marks[i][0])} to ${mmss(J.marks[i][1])}. Question: "${q.q}".`).join('\n')},{inlineData:{mimeType:'audio/wav',data:await b64(J.blob)}}];
    for(const name of MODELS()){const room=END-Date.now();if(room<20000)break;
      try{const m=M.getGenerativeModel(ai,{model:name,systemInstruction:brief(D,d),generationConfig:{responseMimeType:'application/json',temperature:0.2}},{timeout:Math.min(100000,room)});
        const r=await limit(m.generateContent(parts),Math.min(105000,room),name);out=clean(parse(r.response.text()),D);out.model=name;break;}
      catch(e){lastErr=e;last=why(e);console.warn('lets talk',name,e);if(last==='setup'||last==='net'||last==='appcheck')break;}}
  }catch(e){lastErr=e;last=why(e);console.warn(e);}
  if(ST!==own)return;
  ST.busy=false;paint();
  if(!out){setState(d,null);const msg={quota:'التصحيح وصل لحده النهارده. إجاباتك لسه هنا، جرّب تاني بعد شوية أو بكرة.',net:'النت فصل. اتأكد من النت ودوس جرّب تاني — إجاباتك لسه محفوظة.',timeout:'التصحيح أخد وقت أطول من العادي ومخلصش. إجاباتك لسه محفوظة، دوس جرّب تاني.',
      setup:isAdmin()?'Gemini لسه مش متفعّل: Firebase Console ← AI Logic ← Get started ← Gemini Developer API.':'التصحيح مش شغال دلوقتي، جرّب بعد شوية.',model:'التصحيح مش شغال دلوقتي، جرّب بعد شوية.',
      appcheck:isAdmin()?'App Check قافل Gemini: راجع App Check لـ Firebase AI Logic ومفتاح reCAPTCHA في js/config.js.':'التصحيح مش شغال دلوقتي، جرّب بعد شوية.',other:'حصلت مشكلة في التصحيح. دوس جرّب تاني — إجاباتك لسه محفوظة.'}[last];
    res.innerHTML=`<div class="spk-err"><b>⚠️ ${msg}</b>${isAdmin()&&lastErr?`<div class="adm" dir="ltr">${esc(String(lastErr.message||lastErr).slice(0,300))}</div>`:''}<div class="row" style="justify-content:center;margin-top:10px"><button class="btn b-g" onclick="TALK.grade()">↻ Try again · جرّب تاني</button></div></div>`;
    sfx(false);return;}
  addTry();ST.R=out;const first=!doneAt(d);setState(d,{R:out,at:Date.now()});clearRecs(d);save(d);report(out,first);}

function save(d){if(!PROFILE)return;const now=Date.now();PROFILE.talk=PROFILE.talk||{};const t=PROFILE.talk;
  t[LVL]=t[LVL]||{};t[LVL].d=t[LVL].d||{};const isNew=!t[LVL].d[d];if(isNew)t[LVL].d[d]=now;t.last=now;t.lv=LVL;
  if(isAdmin())return; /* the teacher's own practice is not stored */
  if(PROFILE._local)return API.saveProg();
  const patch={talk:{last:now,lv:LVL}};if(isNew)patch.talk[LVL]={d:{[d]:now}};
  if(ONLINE&&fdb&&USER)fdb.collection('students').doc(USER.uid).set(patch,{merge:true}).catch(e=>console.warn(e));
  else if(!ONLINE&&USER){L.students[USER.uid]=PROFILE;lsave();}}

/* ---------- medium report ---------- */
function report(R,first){const d=ST.d,N=DAYS().length,res=$('#tkRes');const nx=nextDay();if(!res)return;
  res.innerHTML=`<div class="result"><div class="res-top"><img class="ch" src="${PK().ch}" alt=""><div class="pc" style="font-size:44px">Day ${d} ✅</div>
    <div class="pass y">${R.fixes?`🛠️ ${R.fixes} ${R.fixes===1?'thing':'things'} to fix · ${R.fixes} حاجة تصلّحها`:'🌟 No mistakes today! · مفيش أخطاء النهارده'}</div>
    ${R.summary_ar?`<div class="ar" style="margin-top:8px;color:#d6f0c6;font-weight:700">${esc(R.summary_ar)}</div>`:''}</div>
   <div class="res-b"><div class="fb"><h4>🔁 Your answers · إجاباتك</h4>${R.answers.map((a,i)=>`<div class="spk-ans"><div class="q"><span class="qn">${i+1}</span> ${esc(a.q)}</div>
      <div class="said">🗣️ <i>${esc(a.transcript)||'—'}</i>${a.relevant?'':' <span class="neg ar">(الإجابة مش على السؤال أو مش مسموعة)</span>'}</div>
      ${a.grammar.map(g=>`<div class="fix"><span class="neg">✖ ${esc(g.wrong)}</span> → <span class="hl">✔ ${esc(g.right)}</span> <span class="ar">${esc(g.ar||'')}</span></div>`).join('')}
      ${a.pron.map(p=>`<div class="fix">🔈 <b>${esc(p.word)}</b>${p.heard?` <span class="neg">(${esc(p.heard)})</span>`:''} <button class="mini" data-say="${esc(p.word)}">🔊</button> <span class="ar">${esc(p.tip_ar||'')}</span></div>`).join('')}
      ${!a.grammar.length&&!a.pron.length&&a.relevant&&a.transcript?`<div class="fix hl">✔ Great answer! · إجابة ممتازة</div>`:''}
      ${a.better?`<div class="better">✨ <b>Better:</b> ${esc(a.better)} <button class="mini" data-say="${esc(a.better)}">🔊</button></div>`:''}</div>`).join('')}</div>
    ${R.tips.length?`<div class="fb"><h4>💡 For tomorrow · لبكرة</h4>${R.tips.map(t=>`<div class="spk-li"><b>${esc(t.en||'')}</b><div class="ar">${esc(t.ar||'')}</div></div>`).join('')}</div>`:''}
    <div class="ar tk-note" style="text-align:center">${nx.all?'🏆 خلّصت كل أيام Let\'s Talk في الليفل ده!':first&&d<N?`🌙 يوم ${d+1} هيفتح بكرة — نتكلم تاني بكرة!`:''}</div>
    <div class="row" style="justify-content:center;margin-top:14px">${left()?`<button class="btn b-soft" onclick="TALK.start(${d},false,true)">↻ Try again</button>`:''}<button class="btn b-g" onclick="TALK.view()">📅 All days · كل الأيام</button></div></div></div>`;
  if(!res)return;$$('.tk-day').forEach(b=>{if(+b.dataset.day===d){b.classList.remove('cur','lock');b.classList.add('done');const x=b.querySelector('b');if(x)x.textContent='✅';}});
  res.scrollIntoView({behavior:'smooth'});speakNow(R.fixes<=2?'Great talking! See you tomorrow!':'Good job! Keep talking every day.');ui('win',.7);}

addEventListener('hashchange',()=>{if(ST&&ST.rec)stopRec(true);});
window.TALK={has,card,view,start,grade,done:doneToday};
})();
