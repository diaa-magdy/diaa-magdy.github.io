/* ================= SPEAKING TEST · Lingo Planet =================
   One "Speaking Test" tile per unit (questions live in js/speak/<level>.js as SPEAK_Q[level][unit]).
   The student records one answer per question. All answers go to Gemini in ONE request
   (Firebase AI Logic · Gemini Developer API · free tier, the key stays inside Firebase, nothing secret in this code).
   Report: grammar · pronunciation · fluency · accuracy · accent (each /10), speaking level, tips, score /10, PDF + WhatsApp.
   The result is saved on the student's account: students/{uid}.speak[<level->u<n>] = {best,last,ratings,level,date,tries}.
   Every report is also kept in full (js/speak/shared.js · REPS): students/{uid}/reports, key 'speak|<level>|u<n>'.
   Faster marking (js/speak/shared.js · LPMARK): small MP3 per answer made while recording, models raced after a delay. */
(function(){
const FBV='13.5.1';                       /* Firebase JS SDK version for the AI module (loaded only when a test is marked) */
const MAXSEC=60, MINSEC=2;                /* seconds per answer */
const C=()=>window.LP_CONFIG||{};
const MODELS=()=>C().speakModels||['gemini-4-hydrogen','gemini-3.5-flash-lite','gemini-3.8-flash'];
const RK=n=>'speak|'+LVL+'|u'+n;   /* saved-reports key */
const PERDAY=()=>C().speakTriesPerDay||3;
const RATE=[['grammar','Grammar','القواعد','📘'],['pronunciation','Pronunciation','النطق','🗣️'],['fluency','Fluency','الطلاقة','🌊'],['accuracy','Accuracy','الدقة','🎯'],['accent','Accent','الأكسنت','🎧']];
const LEVELS_OK=['Pre A1','A1','A2','B1','B2','C1'];
let ST=null;   /* {n, lv, D, recs:[], rec:null, busy:false, R:null} */

const has=(lv,n)=>!!(window.SPEAK_Q&&SPEAK_Q[lv]&&SPEAK_Q[lv][n]&&SPEAK_Q[lv][n].qs&&SPEAK_Q[lv][n].qs.length);
const key=n=>KP()+'u'+n;
function best(n,prof){prof=prof||PROFILE;const r=(prof&&prof.speak||{})[key(n)];return r?r:null;}
const dayKey=n=>'lp_spk_'+(USER&&USER.uid||'x')+'_'+key(n)+'_'+new Date().toDateString();
const triesToday=n=>{try{return +localStorage.getItem(dayKey(n))||0;}catch(e){return 0;}};
const addTry=n=>{try{localStorage.setItem(dayKey(n),triesToday(n)+1);}catch(e){}};
const left=n=>canAll()?99:Math.max(0,PERDAY()-triesToday(n));
const stars=s=>s>=9?'⭐⭐⭐':s>=7?'⭐⭐☆':s>=5?'⭐☆☆':'☆☆☆';
const f1=x=>(Math.round(x*10)/10).toString();

/* ---------- keep the answers and the report across a refresh ----------
   recordings: IndexedDB lp_speak/recs[uid|level-unit] = [{blob,type,secs}|null,…] (kept until a report comes back or the student retakes)
   state: localStorage lp_spk_state_<uid|level-unit> = {pending:true} while marking, or {R,at} for the last report */
const sk=n=>(USER&&USER.uid||'x')+'|'+key(n);
let DBP=null;
function db(){if(DBP)return DBP;DBP=new Promise((ok,no)=>{if(!window.indexedDB)return no(new Error('no indexedDB'));const r=indexedDB.open('lp_speak',1);
  r.onupgradeneeded=()=>{if(!r.result.objectStoreNames.contains('recs'))r.result.createObjectStore('recs');};r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error);});
  DBP.catch(()=>{DBP=null;});return DBP;}
async function idb(mode,fn){const d=await db();return new Promise((ok,no)=>{const t=d.transaction('recs',mode);let out;const q=fn(t.objectStore('recs'));
  if(q)q.onsuccess=()=>{out=q.result;};t.oncomplete=()=>ok(out);t.onerror=t.onabort=()=>no(t.error);});}
const keepRecs=(n,recs)=>idb('readwrite',st=>st.put(recs.map(r=>r?{blob:r.blob,type:r.type,secs:r.secs,mp3:r.mp3||null}:null),sk(n))).catch(e=>console.warn('keep answers',e));
const loadRecs=n=>idb('readonly',st=>st.get(sk(n))).catch(()=>null);
const clearRecs=n=>idb('readwrite',st=>st['delete'](sk(n))).catch(()=>{});
const SKEY=n=>'lp_spk_state_'+sk(n);
function getState(n){try{const o=JSON.parse(localStorage.getItem(SKEY(n))||'null');if(o&&o.R&&Date.now()-(o.at||0)>12*3600e3){localStorage.removeItem(SKEY(n));return null;}return o;}catch(e){return null;}}
function setState(n,o){try{o?localStorage.setItem(SKEY(n),JSON.stringify(o)):localStorage.removeItem(SKEY(n));}catch(e){}}
async function resume(n){const st=getState(n);const a=await loadRecs(n);
  if(!$('#spkArea .test-start'))return; /* the student moved on or already opened the test */
  if((st&&st.R)||(Array.isArray(a)&&a.some(Boolean)))return begin(n,{a,s:st});
  /* nothing half-done: show the last saved report (the student doesn't have to record again) */
  const L=await REPS.list(RK(n));if(!L.length||!$('#spkArea .test-start'))return;
  ST={n,lv:LVL,D:VIDEO.speak(LVL,n),recs:[],rec:null,busy:false,R:REPS.revive(L[0])};report(ST.R,true);}

/* ---------- start screen ---------- */
function start(n){const el=$('#spkArea');if(!el)return;stopRec(true);const D=VIDEO.speak(LVL,n);const b=best(n);
  el.innerHTML=`<div class="test-start"><h2 class="fred" style="margin:0;font-size:26px">Speaking Test · Unit ${n} 🎙️</h2>
   <div class="ar" style="color:#d6f0c6;font-weight:700;margin-top:4px;max-width:85%">${D.v?`هتسمع فيديو قصير وتلخّصه بصوتك، وبعدها تجاوب ${D.qs.length-1} أسئلة.`:`هتسمع ${D.qs.length} أسئلة، وتسجّل إجابة كل سؤال بصوتك لوحده.`} بعدها هيطلعلك تقرير وتقييم من 10.</div>
   <ul>${D.v?'<li>🎬 Video summary</li>':''}<li>🎙️ ${D.qs.length} recordings</li><li>📘 Grammar</li><li>🗣️ Pronunciation</li><li>🌊 Fluency</li><li>🎯 Accuracy</li><li>🎧 Accent</li><li>📄 PDF</li></ul>
   ${b?`<div style="font-weight:800;margin:6px 0">🏆 Best: ${f1(b.best)} / 10 · Level: ${esc(b.level||'—')}</div>`:''}
   <div class="ar" style="font-size:13px;color:#d6f0c6;margin:4px 0 12px;max-width:62%">🔇 اقعد في مكان هادي، وقرّب الموبايل منك، واتكلم بجمل كاملة. ${isAdmin()?'':`(عندك ${left(n)} محاولات تصحيح النهارده)`}</div>
   <button class="btn b-lime" style="font-size:17px" onclick="SPK.begin(${n})">▶ Start <span class="ar">· ابدأ</span></button><img class="ch" src="${PK().ch}" alt=""></div><div id="spkRes"></div>`;resume(n);}

/* ---------- questions ---------- */
function begin(n,opt){opt=opt||{};const el=$('#spkArea');if(!el)return;stopRec(true);const D=VIDEO.speak(LVL,n);
  if(!navigator.mediaDevices||!window.MediaRecorder){toast('🎙️ التسجيل مش مدعوم على الجهاز ده — افتح الأبليكيشن من Google Chrome');return;}
  ST={n,lv:LVL,D,recs:new Array(D.qs.length).fill(null),rec:null,busy:false,R:null};const own=ST;
  el.innerHTML=`<div class="spk-top"><b>🎙️ Unit ${n} · Speaking Test</b><span class="spk-c" id="spkCount">0 / ${D.qs.length}</span><div class="bar"><i id="spkBar" style="width:0"></i></div></div>
   <div class="ar spk-help">اسمع السؤال 🔊، دوس <b>⏺ سجّل</b> وجاوب بالإنجليزي، ودوس <b>■ وقّف</b> لما تخلص. تقدر تسمع نفسك وتعيد التسجيل.</div>
   ${VIDEO.box(D)}
   ${D.qs.map((q,i)=>`${VIDEO.head(D,i)}<div class="spq" id="spq-${i}"><div class="spq-h"><span class="qn">${D.v?(i||'🎬'):i+1}</span><div class="qt"><b>${T(q.q)}</b><div class="ar">${esc(q.ar)}</div></div><button class="spk sm" data-say="${esc(q.q)}" aria-label="Listen">🔊</button></div>
     ${q.hint?`<details class="spq-hint"><summary class="ar">💡 محتاج مساعدة؟</summary><div dir="ltr">${esc(q.hint)}</div></details>`:''}
     <div class="spq-r"><button class="btn b-red" data-rec="${i}">⏺ Record <span class="ar">· سجّل</span></button><span class="spq-t" id="spt-${i}"></span></div><div class="spq-a" id="spa-${i}"></div></div>`).join('')}
   <div class="row" style="justify-content:center;margin:18px 0"><button class="btn b-or" id="spkGo" style="font-size:18px;padding:14px 26px" onclick="SPK.grade()" disabled>✔ Finish & get my report <span class="ar">· صحّح</span></button></div><div id="spkRes"></div>`;
  VIDEO.bind(el);$$('[data-rec]').forEach(b=>b.onclick=()=>toggleRec(+b.dataset.rec));
  if(window.LPMARK)LPMARK.warm();   /* load the marker while the student records */
  if(opt.fresh){setState(n,null);clearRecs(n);}else restore(own,opt);
  el.scrollIntoView({behavior:'smooth',block:'start'});}

async function restore(own,opt){const n=own.n;const a=opt.a!==undefined?opt.a:await loadRecs(n);const st=opt.s!==undefined?opt.s:getState(n);
  if(ST!==own)return;let got=0;
  if(Array.isArray(a))a.slice(0,own.recs.length).forEach((x,i)=>{if(x&&x.blob&&!own.recs[i]){own.recs[i]={blob:x.blob,type:x.type,secs:x.secs,mp3:x.mp3||null,url:URL.createObjectURL(x.blob)};if(!x.mp3)LPMARK.prep(own.recs[i]);got++;}});
  if(got){paint();if(!(st&&st.R))toast('✅ إجاباتك اللي سجلتها رجعت');}
  if(st&&st.R){const R=st.R;R.date=new Date(R.date||st.at||Date.now());own.R=R;report(R);}
  else if(st&&st.pending){if(own.recs.every(Boolean))grade();else setState(n,null);}}
async function toggleRec(i){if(!ST||ST.busy)return;
  if(ST.rec){if(ST.rec.i===i)stopRec();return;}
  stopAll();VIDEO.pause();const own=ST;const MAX=VIDEO.max(own.D,i,MAXSEC);
  let stream;try{stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true}});}catch(e){toast('🎙️ اسمح للمايك عشان تسجّل');return;}
  if(ST!==own||ST.rec){stream.getTracks().forEach(t=>t.stop());return;}
  const ch=[];let mr;try{mr=new MediaRecorder(stream);}catch(e){stream.getTracks().forEach(t=>t.stop());toast('🎙️ التسجيل مش مدعوم هنا');return;}
  const rec={i,mr,stream,t0:Date.now(),drop:false};ST.rec=rec;
  mr.ondataavailable=e=>{if(e.data&&e.data.size)ch.push(e.data);};
  mr.onstop=()=>{clearInterval(rec.iv);clearTimeout(rec.to);stream.getTracks().forEach(t=>t.stop());if(own.rec===rec)own.rec=null;
    if(ST!==own)return;
    const secs=Math.round((Date.now()-rec.t0)/100)/10;const type=(mr.mimeType||'audio/webm').split(';')[0]||'audio/webm';
    if(!rec.drop){if(secs<MINSEC||!ch.length)toast('⏱️ التسجيل قصير أوي — جاوب بجملة كاملة');else{const blob=new Blob(ch,{type});if(own.recs[i])URL.revokeObjectURL(own.recs[i].url);const r={blob,type,secs,url:URL.createObjectURL(blob)};own.recs[i]=r;keepRecs(own.n,own.recs);
      LPMARK.prep(r).then(u=>{if(u&&own.recs[i]===r)keepRecs(own.n,own.recs);});}}  /* make the small MP3 now, in the background */
    paint();};
  mr.start(250);
  rec.iv=setInterval(()=>{const t=$('#spt-'+i);if(t)t.textContent='⏺ '+Math.round((Date.now()-rec.t0)/1000)+'s / '+MAX+'s';},300);
  rec.to=setTimeout(()=>{if(own.rec===rec){toast('⏱️ خلص الوقت');stopRec();}},MAX*1000);
  paint();}
function stopRec(drop){if(!ST||!ST.rec)return;const r=ST.rec;r.drop=!!drop;try{if(r.mr.state!=='inactive')r.mr.stop();else{r.stream.getTracks().forEach(t=>t.stop());ST.rec=null;}}catch(e){ST.rec=null;}}

function paint(){if(!ST)return;const N=ST.recs.length;const got=ST.recs.filter(Boolean).length;
  ST.recs.forEach((r,i)=>{const b=$(`[data-rec="${i}"]`),a=$('#spa-'+i),t=$('#spt-'+i),card=$('#spq-'+i);if(!b)return;const on=ST.rec&&ST.rec.i===i;
    b.disabled=ST.busy||(!!ST.rec&&!on);b.innerHTML=on?'■ Stop <span class="ar">· وقّف</span>':r?'↻ Record again <span class="ar">· أعد</span>':'⏺ Record <span class="ar">· سجّل</span>';b.classList.toggle('on',!!on);
    if(!on)t.textContent=r?`✅ ${Math.round(r.secs)}s`:'';card.classList.toggle('done',!!r);card.classList.toggle('rec',!!on);
    const want=r?r.url:'';if(a.dataset.u!==want){a.dataset.u=want;a.innerHTML=r?`<audio controls preload="none" src="${r.url}"></audio>`:'';}});
  const c=$('#spkCount');if(c)c.textContent=`${got} / ${N}`;const bar=$('#spkBar');if(bar)bar.style.width=(got/N*100)+'%';
  const g=$('#spkGo');if(g)g.disabled=ST.busy||!!ST.rec||got<N;}

/* ---------- marking with Gemini (Firebase AI Logic · js/speak/shared.js) ---------- */
function brief(D,n){const code=LV(LVL).code;
  return `You are an experienced, kind English speaking examiner at Lingo Planet academy (teacher: Mr. Diaa Magdy). The students are Arabic speakers, mostly from Egypt.
Test level: ${code}. Unit ${n}: ${D.title||''}.${VIDEO.brief(D)}
You will receive ONE audio recording with the student's ${D.qs.length} answers in order, separated by short silences. Before it you get each question, what the teacher wants to hear, and the exact time (minutes:seconds) where its answer starts and ends in the recording. Mark each answer only from its own part of the recording.
Listen carefully and mark each answer like a real teacher:
- transcript: exactly what the student said in English, word for word, keeping their mistakes. Write [Arabic] for Arabic speech, [unclear] for words you cannot understand, and "" if the recording is silent.
- grammar: each grammar or word-choice mistake as {wrong: the student's words, right: the corrected words, ar: a very short reason in simple Egyptian Arabic, type: one of "tense", "agreement", "article", "preposition", "plural", "word order", "word choice", "missing word", "other"}.
- pron: ONLY pronunciation mistakes that change the meaning or make the word hard to understand, for example eat/eight, ship/sheep, live/leave, p→b (park/bark), v→f (very/fery), th→s or z (think/sink), dropped -s or -ed endings, a missing or extra vowel that changes the word. Each as {word: the word they meant, heard: what it sounded like, tip_ar: how to fix it in simple Egyptian Arabic}. Do not list small accent differences.
- relevant: false if the answer is silent, in Arabic, or does not answer the question.
- better: a corrected, natural answer at the student's level, built on what they tried to say (1 to 3 short sentences${D.v?'; answer 1: 3 to 5':''}).${D.v?`
- points: answer 1 (the summary) gets 0 to 5: 0 to 3 for understanding (how many correct ideas from the video) and 0 to 2 for clear, correct language for this level. Every other answer gets 0, 0.5 or 1: 1 = answers the question and uses what the teacher wants in clear, mostly correct sentences; 0.5 = partly; 0 = silent, Arabic or off-topic.`:''}
Then rate the whole test from 0 to 10 (steps of 0.5):
- grammar: correct sentences and verb forms for this level.
- pronunciation: clear, correct words; meaning-changing mistakes count most.
- fluency: smooth speech, few long pauses or restarts, enough words.
- accuracy: right words, answers the question, complete sentences.
- accent: how clear and natural the accent sounds to a listener. A clear Egyptian accent is fine; lower it only when it makes the student hard to understand.
Judge against the test level: a ${code} student who answers every question in correct, clear, simple sentences should get 8 to 10. Silent, Arabic or off-topic answers must lower accuracy and fluency.
level: the student's current speaking level, one of: ${LEVELS_OK.join(', ')}.
level_note_ar: one sentence in simple Egyptian Arabic explaining this level.
strengths_ar: 2 or 3 short things the student did well, in simple Egyptian Arabic.
tips: 3 to 5 practical tips to improve their speaking, each {en, ar}, the ar part in simple Egyptian Arabic.
summary_ar: 2 short encouraging sentences to the student in simple Egyptian Arabic.
Never invent words the student did not say. Answer with JSON only, exactly in this shape:
{"answers":[{"n":1,"transcript":"","relevant":true,"grammar":[{"wrong":"","right":"","ar":"","type":""}],"pron":[{"word":"","heard":"","tip_ar":""}],"better":""${D.v?',"points":0':''}}],"ratings":{"grammar":0,"pronunciation":0,"fluency":0,"accuracy":0,"accent":0},"level":"","level_note_ar":"","strengths_ar":[""],"tips":[{"en":"","ar":""}],"summary_ar":""}`;}

function parse(txt){let t=String(txt||'').trim().replace(/^```(?:json)?/i,'').replace(/```$/,'').trim();try{return JSON.parse(t);}catch(e){const a=t.indexOf('{'),b=t.lastIndexOf('}');if(a>=0&&b>a)return JSON.parse(t.slice(a,b+1));throw e;}}
const num=x=>{x=+x;return isFinite(x)?Math.max(0,Math.min(10,Math.round(x*2)/2)):0;};
const arr=x=>Array.isArray(x)?x:[];
function clean(J,D){const ratings={};RATE.forEach(([k])=>ratings[k]=num(J.ratings&&J.ratings[k]));
  let score=Math.round(RATE.reduce((s,[k])=>s+ratings[k],0)/RATE.length*10)/10;
  const answers=D.qs.map((q,i)=>{const a=arr(J.answers).find(x=>+x.n===i+1)||arr(J.answers)[i]||{};
    const top=q.sum?5:1;return {q:q.q,sum:!!q.sum,pts:D.v?Math.max(0,Math.min(top,Math.round((+a.points||0)*2)/2)):null,top,transcript:String(a.transcript||''),relevant:a.relevant!==false,grammar:arr(a.grammar).filter(g=>g&&g.wrong&&g.right&&g.wrong!==g.right).slice(0,6),pron:arr(a.pron).filter(p=>p&&p.word).slice(0,6),better:String(a.better||'')};});
  if(D.v){if(!arr(J.answers).some(a=>a&&a.points!=null))throw new Error('no points in the answer');score=answers.reduce((s,a)=>s+a.pts,0);}  /* summary /5 + 5 questions /1 */
  let level=String(J.level||'').trim();if(!LEVELS_OK.includes(level))level=LEVELS_OK.find(l=>level.toUpperCase().replace(/\s/g,'')===l.toUpperCase().replace(/\s/g,''))||LV(LVL).code.replace('+','');
  return {score,ratings,level,level_note_ar:String(J.level_note_ar||''),strengths_ar:arr(J.strengths_ar).map(String).filter(Boolean).slice(0,3),tips:arr(J.tips).filter(t=>t&&(t.en||t.ar)).slice(0,5),summary_ar:String(J.summary_ar||''),answers,date:new Date()};}

async function grade(){if(!ST||ST.busy||ST.rec)return;const n=ST.n,D=ST.D;
  if(ST.recs.some(r=>!r)){toast('🎙️ سجّل إجابة كل الأسئلة الأول');return;}
  if(!left(n)){toast('⏳ خلصت محاولات التصحيح النهارده — جرّب بكرة');return;}
  ST.busy=true;paint();setState(n,{pending:true});const res=$('#spkRes');
  res.innerHTML=`<div class="spk-wait"><img src="${PK().ch}" alt=""><div><b>${LV(LVL).chn} is listening to your answers… 🎧</b><div class="ar">بنسمع إجاباتك ونصحّحها، استنى نص دقيقة تقريبًا.</div><div class="dots"><i></i><i></i><i></i></div><div class="ar" id="spkClock" style="font-size:12.5px;opacity:.8;margin-top:4px"></div></div></div>`;
 const T0=Date.now();const clock=setInterval(()=>{const c=$('#spkClock');if(!c)return clearInterval(clock);const s=Math.round((Date.now()-T0)/1000);c.textContent='⏳ '+Math.floor(s/60)+':'+String(s%60).padStart(2,'0')+(s>60?' — لسه بنصحّح، متقفلش الصفحة':'');},1000);
  res.scrollIntoView({behavior:'smooth',block:'center'});
  let out=null,last='other',lastErr=null;const own=ST;
  try{out=await LPMARK.mark({system:brief(D,n),recs:own.recs,models:MODELS(),onStep:s=>{const w=$('#spkRes .spk-wait .ar');if(s==='wait'&&w)w.textContent='في ضغط على التصحيح دلوقتي، هنجرّب تاني لوحدنا كمان شوية. متقفلش الصفحة.';},check:t=>clean(parse(t),D),
      head:m=>`Here are the student's ${D.qs.length} answers, all in the one recording below.\n`+D.qs.map((q,i)=>`Answer ${i+1}: from ${m[i][0]} to ${m[i][1]}. Question: "${q.q}"${q.aim?` (the teacher wants: ${q.aim})`:''}.`).join('\n')});}
  catch(e){lastErr=e;last=LPMARK.why(e);console.warn(e);}
  if(ST!==own){clearInterval(clock);if(out&&LVL===own.lv){addTry(n);keep(n,D,out,own.recs);setState(n,null);clearRecs(n);save(n,out);toast('✅ تقرير السبيكنج بتاع Unit '+n+' جاهز ومتحفظ');}return;} /* the student left the page while marking */
  clearInterval(clock);ST.busy=false;paint();
  if(!out){setState(n,null);const msg={quota:'التصحيح وصل لحده النهارده. إجاباتك محفوظة على موبايلك، افتح الصفحة دي بكرة بعد الضهر ودوس صحّح من غير ما تسجّل تاني.',busy:'في ضغط على التصحيح دلوقتي. إجاباتك محفوظة، استنى دقيقتين ودوس جرّب تاني.',net:'النت فصل. اتأكد من النت ودوس جرّب تاني — إجاباتك لسه محفوظة.', timeout:'التصحيح أخد وقت أطول من العادي ومخلصش. إجاباتك لسه محفوظة، دوس جرّب تاني.',
      setup:isAdmin()?'Gemini لسه مش متفعّل: Firebase Console ← AI Logic ← Get started ← Gemini Developer API.':'التصحيح مش شغال دلوقتي، جرّب بعد شوية.',model:'التصحيح مش شغال دلوقتي، جرّب بعد شوية.',
      appcheck:isAdmin()?'App Check قافل Gemini: Firebase Console ← App Check ← APIs ← Firebase AI Logic ← Unenforce، أو حط مفتاح reCAPTCHA في appCheck في js/config.js.':'التصحيح مش شغال دلوقتي، جرّب بعد شوية.',other:'حصلت مشكلة في التصحيح. دوس جرّب تاني — إجاباتك لسه محفوظة.'}[last];
    res.innerHTML=`<div class="spk-err"><b>⚠️ ${msg}</b>${isAdmin()&&lastErr?`<div class="adm" dir="ltr">${esc(String(lastErr.message||lastErr).slice(0,300))}</div>`:''}<div class="row" style="justify-content:center;margin-top:10px"><button class="btn b-g" onclick="SPK.grade()">↻ Try again · جرّب تاني</button></div></div>`;
    sfx(false);return;}
  addTry(n);const item=keep(n,D,out,own.recs);out._id=item.id;ST.R=out;setState(n,null);clearRecs(n);save(n,out);report(out);}
/* keep the full report (phone + student's account) */
function keep(n,D,R,recs){return REPS.add({kind:'speak',k:RK(n),lv:LVL,n,t:D.title||'',secs:REPS.secs(recs)},R);}

function save(n,R){if(!PROFILE)return;PROFILE.speak=PROFILE.speak||{};const k=key(n),prev=PROFILE.speak[k];
  PROFILE.speak[k]={best:Math.max(R.score,prev&&prev.best||0),last:R.score,ratings:R.ratings,level:R.level,date:Date.now(),tries:(prev&&prev.tries||0)+1};
  if(isAdmin())return; /* the teacher's own tries are not stored */
  if(PROFILE._local)return API.saveProg();
  if(ONLINE&&fdb&&USER)fdb.collection('students').doc(USER.uid).set({speak:PROFILE.speak},{merge:true}).catch(e=>console.warn(e));
  else if(!ONLINE&&USER){L.students[USER.uid]=PROFILE;lsave();}}

/* ---------- report ---------- */
function bars(R){return RATE.map(([k,en,ar,ic])=>`<div class="rrow"><span class="e">${ic}</span><b>${en} <span class="ar" style="color:var(--mut);font-weight:600">· ${ar}</span></b><div class="bar"><i style="width:${R.ratings[k]*10}%"></i></div><span class="s">${f1(R.ratings[k])}/10</span></div>`).join('');}
function report(R,quiet){const n=ST.n;const res=$('#spkRes');if(!res)return;
  res.innerHTML=`<div class="result"><div class="res-top"><img class="ch" src="${PK().ch}" alt=""><div class="pc">${f1(R.score)}<small style="font-size:28px"> / 10</small></div><div class="st">${stars(R.score)}</div>
    <div class="pass y">🎙️ Your speaking level: ${esc(R.level)}</div>${R.level_note_ar?`<div class="ar" style="margin-top:8px;color:#d6f0c6;font-weight:700">${esc(R.level_note_ar)}</div>`:''}</div>
   <div class="res-b">${bars(R)}
    ${R.summary_ar?`<div class="fb"><div class="ar" style="font-weight:700">${esc(R.summary_ar)}</div></div>`:''}
    ${R.strengths_ar.length?`<div class="fb"><h4>👏 What you did well · اللي عملته كويس</h4>${R.strengths_ar.map(s=>`<div class="ar spk-li">✔ ${esc(s)}</div>`).join('')}</div>`:''}
    ${R.tips.length?`<div class="fb"><h4>💡 How to improve · إزاي تتحسن</h4>${R.tips.map(t=>`<div class="spk-li"><b>${esc(t.en||'')}</b><div class="ar">${esc(t.ar||'')}</div></div>`).join('')}</div>`:''}
    <div class="fb"><h4>🔁 Your answers · إجاباتك</h4>${R.answers.map((a,i)=>`<div class="spk-ans"><div class="q"><span class="qn">${R.answers[0].sum?(i||'🎬'):i+1}</span> ${a.sum?'Your summary of the video <span class="ar">· ملخصك للفيديو</span>':esc(a.q)}${a.pts!=null?` <em class="vt-pts">${f1(a.pts)} / ${a.top}</em>`:''}</div>
      <div class="said">🗣️ <i>${esc(a.transcript)||'—'}</i>${a.relevant?'':' <span class="neg ar">(الإجابة مش على السؤال أو مش مسموعة)</span>'}</div>
      ${a.grammar.map(g=>`<div class="fix"><span class="neg">✖ ${esc(g.wrong)}</span> → <span class="hl">✔ ${esc(g.right)}</span> <span class="ar">${esc(g.ar||'')}</span></div>`).join('')}
      ${a.pron.map(p=>`<div class="fix">🔈 <b>${esc(p.word)}</b>${p.heard?` <span class="neg">(${esc(p.heard)})</span>`:''} <button class="mini" data-say="${esc(p.word)}">🔊</button> <span class="ar">${esc(p.tip_ar||'')}</span></div>`).join('')}
      ${a.better?`<div class="better">✨ <b>Better:</b> ${esc(a.better)} <button class="mini" data-say="${esc(a.better)}">🔊</button></div>`:''}</div>`).join('')}</div>
    <div class="ar" style="font-size:12.5px;color:var(--mut);margin-top:6px">🤖 التصحيح تلقائي — ابعت التقرير للمستر ضياء عشان يراجعه.</div>
    <div class="row" style="justify-content:center;margin-top:14px"><button class="btn b-g" id="spkPdf" onclick="SPK.pdf()">📄 Download PDF</button><button class="btn b-lime" id="spkSend" onclick="SPK.send()">💬 Send to Mr. Diaa · ابعته</button>
     ${left(n)?`<button class="btn b-soft" onclick="SPK.retake(${n})">↻ Try again</button>`:''}<a class="btn b-soft" href="#road">🗺️ My road map <span class="ar">· تقدمي</span></a></div><div id="spkHist"></div></div></div>`;
  REPS.hist($('#spkHist'),RK(n),R._id,x=>{ST.R=x;report(x,true);$('#spkRes').scrollIntoView({behavior:'smooth'});},x=>x.score!=null?(Math.round(x.score*10)/10)+' / 10':'');
  if(quiet)return;
  res.scrollIntoView({behavior:'smooth'});speakNow(R.score>=7?'Great speaking! Well done!':'Good try! Keep practicing.');R.score>=7?ui('win',.8):ui('ok',.6);}

function pdfHTML(R){const d=R.date;return `<div class="rep" id="spkRep"><div class="rep-h"><img src="img/chatty.png" alt=""><div class="t"><b>LINGO PLANET</b><small>DIAA MAGDY · English Courses</small></div><div style="margin-inline-start:auto;text-align:end;font-weight:800"><div style="font-family:Fredoka;font-size:20px;color:#0C6115">Speaking Test Report</div>${LV(LVL).code} · Unit ${ST.n} · ${esc(ST.D.title||'')}</div></div>
  <table><tr><th>Student</th><td>${esc(PROFILE.name||'')}</td><th>Date</th><td>${d.toLocaleDateString('en-GB')} ${d.toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'})}</td></tr>
   <tr><th>Email</th><td>${esc(PROFILE.email||'')}</td><th>Score</th><td style="font-weight:900;font-size:18px;color:${R.score>=5?'#17a34a':'#e0384b'}">${f1(R.score)} / 10</td></tr>
   <tr><th>Speaking level</th><td colspan="3"><b>${esc(R.level)}</b> <span class="ar" style="font-size:12.5px">${esc(R.level_note_ar)}</span></td></tr></table>
  <table><tr><th>Skill</th><th style="width:16%">Score</th></tr>${RATE.map(([k,en,ar,ic])=>`<tr><td>${ic} ${en}<span class="ar"> · ${ar}</span></td><td><b>${f1(R.ratings[k])} / 10</b></td></tr>`).join('')}</table>
  ${R.tips.length?`<h3 style="font-family:Fredoka;color:#0C6115;margin:14px 0 4px">How to improve · إزاي تتحسن</h3><table>${R.tips.map(t=>`<tr><td style="width:46%">${esc(t.en||'')}</td><td class="ar" style="font-size:12.5px">${esc(t.ar||'')}</td></tr>`).join('')}</table>`:''}
  <h3 style="font-family:Fredoka;color:#0C6115;margin:14px 0 4px">Answers</h3><table><tr><th style="width:4%">#</th><th style="width:40%">What you said</th><th>Corrections</th></tr>${R.answers.map((a,i)=>`<tr><td>${R.answers[0].sum?(i||'🎬'):i+1}</td><td style="font-size:12.5px"><div style="color:#5d7366">${a.sum?'Video summary':esc(a.q)}${a.pts!=null?` <b>(${f1(a.pts)} / ${a.top})</b>`:''}</div><i>${esc(a.transcript)||'—'}</i></td><td style="font-size:12.5px">${a.grammar.map(g=>`<div><span style="color:#e0384b">✖ ${esc(g.wrong)}</span> → <span style="color:#17a34a">✔ ${esc(g.right)}</span></div>`).join('')}${a.pron.map(p=>`<div>🔈 <b>${esc(p.word)}</b>${p.heard?` <span style="color:#e0384b">(${esc(p.heard)})</span>`:''}</div>`).join('')}${a.better?`<div style="color:#0C6115">✨ ${esc(a.better)}</div>`:''}</td></tr>`).join('')}</table>
  <div style="display:flex;justify-content:space-between;align-items:flex-end;margin-top:22px"><div style="font-size:12px;color:#5d7366">Automatic marking · reviewed by the teacher</div><div style="text-align:center"><div class="sig">Diaa Magdy</div><div style="border-top:2px solid #0A2116;font-weight:800;font-size:13px;padding-top:3px">Teacher & CEO · Diaa Magdy</div></div></div></div>`;}
async function makePdf(){if(!window.html2canvas||!window.jspdf){toast('⏳ لحظة… جرّب تاني');return null;}
  $('#report').innerHTML=pdfHTML(ST.R);const el=$('#spkRep');
  const canvas=await html2canvas(el,{scale:2,backgroundColor:'#ffffff',useCORS:true});const {jsPDF}=window.jspdf;const pdf=new jsPDF({orientation:'portrait',unit:'pt',format:'a4'});
  const pw=pdf.internal.pageSize.getWidth(),ph=pdf.internal.pageSize.getHeight();const ih=canvas.height*pw/canvas.width;const img=canvas.toDataURL('image/jpeg',.9);
  if(ih<=ph)pdf.addImage(img,'JPEG',0,0,pw,ih);else{let y=0;while(y<ih){pdf.addImage(img,'JPEG',0,-y,pw,ih);y+=ph;if(y<ih)pdf.addPage();}}
  return pdf;}
const fname=()=>`LingoPlanet_Speaking_${LV(LVL).code.replace(/\W+/g,'')}_U${ST.n}_${String(PROFILE.name||'student').replace(/\s+/g,'_')}.pdf`;
async function pdf(){if(!ST||!ST.R)return;const b=$('#spkPdf');b.disabled=true;b.textContent='⏳ …';
  try{const p=await makePdf();if(p)await savePDF(p,fname());}catch(e){console.warn(e);toast('⚠️ حصلت مشكلة في الـPDF');}finally{b.disabled=false;b.textContent='📄 Download PDF';}}
async function send(){if(!ST||!ST.R)return;const R=ST.R,b=$('#spkSend');b.disabled=true;
  const txt=`Lingo Planet · ${LV(LVL).code} · Unit ${ST.n} · Speaking Test\nName: ${PROFILE.name}\nScore: ${f1(R.score)} / 10 · Level: ${R.level}\n${RATE.map(([k,en])=>en+': '+f1(R.ratings[k])+'/10').join('\n')}`;
  try{const p=await makePdf();if(p){const file=new File([p.output('blob')],fname(),{type:'application/pdf'});
      if(navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file],title:'Speaking Test Report',text:txt});return;}catch(e){if(e&&e.name==='AbortError')return;}}
      await savePDF(p,fname());toast('📄 الـPDF اتحفظ — ابعته للمستر على واتساب');}
    window.open(`https://wa.me/${C().whatsapp||''}?text=${encodeURIComponent(txt)}`,'_blank','noopener');}
  catch(e){console.warn(e);toast('⚠️ جرّب تاني');}finally{b.disabled=false;}}

addEventListener('hashchange',()=>{if(ST&&ST.rec)stopRec();});
window.SPK={has,best,start,begin,retake:n=>begin(n,{fresh:true}),grade,pdf,send};
})();
