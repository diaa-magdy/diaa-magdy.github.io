/* ================= Lingo Planet · shared speaking tools =================
   Used by the unit Speaking Test (js/speak/engine.js) and Let's Talk (js/talk/engine.js).

   LPMARK — faster marking with Gemini (Firebase AI Logic, free tier):
     · every answer is turned into a small MP3 (16 kHz mono, 32 kbps) in the background right after it is recorded,
       so pressing "Finish" sends ~1–2 MB instead of a 10–20 MB WAV;
     · the AI module and App Check are loaded while the student is still recording;
     · "thinking" is turned down (faster answers for this kind of marking);
     · if the first model hasn't answered after HEDGE seconds, the next model starts too and the first answer wins.

   REPS — every report is kept:
     · on the phone (localStorage, newest 120) and, for students, on their account in Firestore:
       students/{uid}/reports/{id} = {uid, kind:'speak'|'talk', k, lv, n, t, at, score, fixes, model, secs (recording time, since 31 Dec 2026), R}
     · k = 'speak|<level>|u<n>'  or  'talk|<level>|d<day>' */
(function(){
const FBV='13.5.1';
const C=()=>window.LP_CONFIG||{};
const HEDGE=()=>(C().speakHedgeSec||30)*1000;   /* start the next model if no answer after this long */
const BUDGET=150000;                             /* give up after this long in total */
const RATE=16000, KBPS=32, GAP=1.2;

/* ---------- small helpers ---------- */
const limit=(p,ms,what)=>{let t;return Promise.race([p,new Promise((_,no)=>{t=setTimeout(()=>no(new Error('TIMEOUT '+what+' after '+Math.round(ms/1000)+'s')),ms);})]).finally(()=>clearTimeout(t));};
const errStr=e=>String((e&&(e.code||''))+' '+(e&&e.message||e)+' '+(e&&e.customErrorData&&JSON.stringify(e.customErrorData)||''));
function why(e){const s=errStr(e);
  if(/TIMEOUT|timed? ?out|deadline|aborted/i.test(s))return 'timeout';
  if(/app.?check|UNAUTHENTICATED|\b401\b/i.test(s))return 'appcheck';
  if(/429|quota|RESOURCE_EXHAUSTED|rate.?limit/i.test(s))return /per.?day/i.test(s)?'quota':'busy';   /* daily limit finished · or only too many students this minute */
  if(/\b50[023]\b|overloaded|UNAVAILABLE|high demand/i.test(s))return 'busy';
  if(/api.?not.?enabled|SERVICE_DISABLED|has not been used|PERMISSION_DENIED|403|API key|billing/i.test(s))return 'setup';
  if(/404|not.?found|not supported|is not available|unsupported/i.test(s))return 'model';
  if(/Failed to fetch|NetworkError|network|offline|ERR_/i.test(s))return 'net';return 'other';}
const mmss=t=>{const m=Math.floor(t/60),s=t-m*60;return m+':'+(s<10?'0':'')+s.toFixed(1);};
const b64=blob=>new Promise((ok,no)=>{const fr=new FileReader();fr.onload=()=>ok(String(fr.result).split(',')[1]||'');fr.onerror=()=>no(fr.error);fr.readAsDataURL(blob);});

/* ---------- AI module + App Check (loaded once, early) ---------- */
let AIP=null;
function ready(){if(AIP)return AIP;
  AIP=(async()=>{const [A,M]=await Promise.all([import(`https://www.gstatic.com/firebasejs/${FBV}/firebase-app.js`),import(`https://www.gstatic.com/firebasejs/${FBV}/firebase-ai.js`)]);
    const app=A.getApps().find(a=>a.name==='lp-ai')||A.initializeApp(C().firebase,'lp-ai');
    const ac=C().appCheck||{};
    if(ac.siteKey&&!app._lpAC){ /* App Check is enforced on Firebase AI Logic */
      const K=await import(`https://www.gstatic.com/firebasejs/${FBV}/firebase-app-check.js`);
      const Prov=ac.provider==='recaptcha-v3'?K.ReCaptchaV3Provider:K.ReCaptchaEnterpriseProvider;
      try{app._lpACI=K.initializeAppCheck(app,{provider:new Prov(ac.siteKey),isTokenAutoRefreshEnabled:true});app._lpK=K;}catch(e){console.warn('app check',e);}
      app._lpAC=true;}
    if(app._lpACI&&app._lpK&&app._lpK.getToken){try{await limit(app._lpK.getToken(app._lpACI,false),25000,'App Check');}catch(e){console.warn('app check token',e);}}
    return {M,app,ai:M.getAI(app,{backend:new M.GoogleAIBackend()})};})();
  AIP.catch(()=>{AIP=null;});return AIP;}
const warm=()=>{ready().catch(()=>{});lame().catch(()=>{});};

/* ---------- MP3 (lamejs in a background worker) ---------- */
let LP=null;
function lame(){if(LP)return LP;
  LP=new Promise((ok,no)=>{if(window.lamejs&&lamejs.Mp3Encoder)return ok();const s=document.createElement('script');s.src='js/vendor/lame.min.js';s.onload=()=>ok();s.onerror=()=>no(new Error('mp3 encoder'));document.head.appendChild(s);});
  LP.catch(()=>{LP=null;});return LP;}
let WK=null,WID=0;const WJ={};
function worker(){if(WK!==null)return WK;
  try{const src=`importScripts(${JSON.stringify(new URL('js/vendor/lame.min.js',location.href).href)});
onmessage=e=>{const {id,pcm,rate,kbps}=e.data;try{const enc=new lamejs.Mp3Encoder(1,rate,kbps);const n=pcm.length,s=new Int16Array(n);
for(let i=0;i<n;i++){const x=Math.max(-1,Math.min(1,pcm[i]));s[i]=x<0?x*0x8000:x*0x7fff;}
const out=[];let len=0;for(let i=0;i<n;i+=1152){const b=enc.encodeBuffer(s.subarray(i,i+1152));if(b.length){out.push(b);len+=b.length;}}const f=enc.flush();if(f.length){out.push(f);len+=f.length;}
const u=new Uint8Array(len);let p=0;for(const b of out){u.set(b,p);p+=b.length;}postMessage({id,mp3:u},[u.buffer]);}catch(err){postMessage({id,err:String(err&&err.message||err)});}};`;
    WK=new Worker(URL.createObjectURL(new Blob([src],{type:'text/javascript'})));
    WK.onmessage=e=>{const j=WJ[e.data.id];if(!j)return;delete WJ[e.data.id];e.data.err?j.no(new Error(e.data.err)):j.ok(e.data.mp3);};
    WK.onerror=e=>{console.warn('mp3 worker',e);Object.keys(WJ).forEach(k=>{WJ[k].no(new Error('worker'));delete WJ[k];});WK=false;};
  }catch(e){console.warn('mp3 worker',e);WK=false;}
  return WK;}
async function encodeMain(pcm){await lame();const enc=new lamejs.Mp3Encoder(1,RATE,KBPS);const n=pcm.length,out=[];let len=0;
  for(let i=0;i<n;i+=1152){const c=pcm.subarray(i,i+1152),s=new Int16Array(c.length);for(let j=0;j<c.length;j++){const x=Math.max(-1,Math.min(1,c[j]));s[j]=x<0?x*0x8000:x*0x7fff;}
    const b=enc.encodeBuffer(s);if(b.length){out.push(b);len+=b.length;}if(i%(1152*60)===0)await new Promise(r=>setTimeout(r,0));}
  const f=enc.flush();if(f.length){out.push(f);len+=f.length;}const u=new Uint8Array(len);let p=0;for(const b of out){u.set(b,p);p+=b.length;}return u;}
function encode(pcm){const w=worker();
  if(!w)return encodeMain(pcm);
  return new Promise((ok,no)=>{const id=++WID;WJ[id]={ok,no};w.postMessage({id,pcm,rate:RATE,kbps:KBPS},[pcm.buffer]);}).catch(e=>{console.warn('mp3 worker failed, main thread',e);return null;});}
/* one recording → mono 16 kHz samples */
async function pcmOf(blob,ctx){const ab=await blob.arrayBuffer();
  const b=await new Promise((ok,no)=>{const p=ctx.decodeAudioData(ab,ok,no);if(p&&p.then)p.then(ok,no);});
  const n=Math.max(1,Math.ceil(b.duration*RATE));const oc=new OfflineAudioContext(1,n,RATE);const src=oc.createBufferSource();src.buffer=b;src.connect(oc.destination);src.start();
  return (await oc.startRendering()).getChannelData(0);}
let ACX=null;const actx=()=>{if(!ACX||ACX.state==='closed'){const AC=window.AudioContext||window.webkitAudioContext;ACX=new AC();}return ACX;};
/* turn one answer into MP3 (cached on the answer object as r.mp3) */
function prep(r){if(!r||!r.blob)return Promise.resolve(null);if(r.mp3)return Promise.resolve(r.mp3);if(r._mp3P)return r._mp3P;
  r._mp3P=(async()=>{const pcm=await pcmOf(r.blob,actx());let u=await encode(pcm.slice());if(!u)u=await encodeMain(pcm);r.mp3=u;return u;})()
    .catch(e=>{console.warn('mp3',e);r._mp3P=null;return null;});
  return r._mp3P;}
let SIL=null;function silence(){if(!SIL)SIL=encodeMain(new Float32Array(Math.round(GAP*RATE))).catch(()=>null);return SIL;}
const secsOf=u=>u.length/(KBPS*125);   /* constant bit rate: bytes → seconds */

/* old way, if MP3 isn't possible on this phone: one WAV */
async function wav(recs){const ctx=actx();const parts=[];for(const r of recs)parts.push(await pcmOf(r.blob,ctx));
  const R2=parts.reduce((t,p)=>t+p.length,0)/RATE>360?8000:RATE;const step=RATE/R2;const gap=Math.round(GAP*R2);
  const lens=parts.map(p=>Math.floor(p.length/step));const N=lens.reduce((a,b)=>a+b,0)+gap*(parts.length-1);
  const buf=new ArrayBuffer(44+N*2),v=new DataView(buf),w=(o,t)=>{for(let i=0;i<t.length;i++)v.setUint8(o+i,t.charCodeAt(i));};
  w(0,'RIFF');v.setUint32(4,36+N*2,true);w(8,'WAVE');w(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);
  v.setUint32(24,R2,true);v.setUint32(28,R2*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);w(36,'data');v.setUint32(40,N*2,true);
  const marks=[];let pos=0;parts.forEach((p,i)=>{marks.push([pos/R2,(pos+lens[i])/R2]);for(let j=0;j<lens[i];j++){const x=Math.max(-1,Math.min(1,p[Math.floor(j*step)]));v.setInt16(44+(pos+j)*2,x<0?x*0x8000:x*0x7fff,true);}pos+=lens[i]+gap;});
  return {blob:new Blob([buf],{type:'audio/wav'}),mime:'audio/wav',marks};}

/* all answers → one file + where each answer starts and ends */
async function build(recs){
  try{const mp=await Promise.all(recs.map(prep));const gap=await silence();
    if(gap&&mp.every(Boolean)){const marks=[],chunks=[];let t=0;const g=secsOf(gap);
      mp.forEach((u,i)=>{if(i){chunks.push(gap);t+=g;}const d=secsOf(u);marks.push([t,t+d]);chunks.push(u);t+=d;});
      return {blob:new Blob(chunks,{type:'audio/mpeg'}),mime:'audio/mpeg',marks};}}
  catch(e){console.warn('mp3 build',e);}
  return wav(recs);}

/* ---------- ask Gemini ---------- */
const THINK=[{thinkingLevel:'minimal'},{thinkingLevel:'low'},{thinkingBudget:0},null];
const thinkKey=m=>'lp_think_'+m;
const thinkIdx=m=>{try{const v=localStorage.getItem(thinkKey(m));return v===null?0:Math.min(THINK.length-1,+v||0);}catch(e){return 0;}};
const setThink=(m,v)=>{try{localStorage.setItem(thinkKey(m),String(v));}catch(e){}};
const badThink=e=>/thinking|INVALID_ARGUMENT|\b400\b|Bad Request/i.test(errStr(e));

/* free limits are per model for the whole app: a model whose DAILY limit is finished is skipped on this phone until it resets (midnight Pacific) */
const pday=()=>{try{return new Date().toLocaleDateString('en-CA',{timeZone:'America/Los_Angeles'});}catch(e){return new Date().toISOString().slice(0,10);}};
const dayOut=m=>{try{return localStorage.getItem('lp_qday_'+m)===pday();}catch(e){return false;}};
const setDayOut=m=>{try{localStorage.setItem('lp_qday_'+m,pday());}catch(e){}};
/* how long to wait before asking again: what Google says, or 20 s, plus a little so students don't all come back together */
const waitMs=e=>{const m=errStr(e).match(/retry(?:Delay"?:\s*"?| in )(\d+(?:\.\d+)?)s/i);return Math.min(65,Math.max(8,m?+m[1]:20))*1000+Math.random()*6000;};

/* system: the marking instructions · head: the text before the audio (gets the answer times) · recs: the answers
   check(text) must return the cleaned report or throw (bad JSON counts as a failed try) */
async function mark({system,head,recs,models,check,onStep}){
  const T0=Date.now();
  const [{M,ai},J]=await Promise.all([limit(window.LPMARK&&LPMARK._ai?Promise.resolve(LPMARK._ai):ready(),40000,'loading the marker'),build(recs)]);  /* _ai: test hook */
  onStep&&onStep('send');
  const parts=[{text:head(J.marks.map(([a,b])=>[mmss(a),mmss(b)]))},{inlineData:{mimeType:J.mime,data:await b64(J.blob)}}];
  console.log('speaking: audio',J.mime,Math.round(J.blob.size/1024)+' KB, ready in',Math.round((Date.now()-T0)/1000)+'s');
  const END=T0+BUDGET;
  const all=models;models=all.filter(m=>!dayOut(m));if(!models.length)models=all.slice();
  return new Promise((ok,no)=>{let idx=0,live=0,over=false,lastErr=null,hedgeT=null,again=[],busyErr=null,wait=0,round=0;
    const allT=setTimeout(()=>finish(lastErr&&why(lastErr)!=='timeout'?lastErr:new Error('TIMEOUT marking')),Math.max(1000,END-Date.now()));
    /* every model has been tried: if some were only busy, wait and ask them again; otherwise give up */
    function done(e){if(over||live||idx<models.length)return;
      if(again.length&&round<4&&Date.now()+wait+15000<END){round++;models=again;again=[];idx=0;const w=wait;wait=0;clearTimeout(hedgeT);onStep&&onStep('wait');console.log('speaking: busy, asking again in',Math.round(w/1000)+'s');hedgeT=setTimeout(next,w);return;}
      finish(again.length?busyErr:e);}
    function finish(err,val){if(over)return;over=true;clearTimeout(hedgeT);clearTimeout(allT);err?no(err):ok(val);}
    async function attempt(name){live++;let v=thinkIdx(name);
      while(!over){const room=END-Date.now();if(room<8000)break;
        const gc={responseMimeType:'application/json',temperature:0.2};if(THINK[v])gc.thinkingConfig=THINK[v];
        const t1=Date.now();
        try{const m=M.getGenerativeModel(ai,{model:name,systemInstruction:system,generationConfig:gc},{timeout:Math.min(100000,room)});
          const r=await limit(m.generateContent(parts),Math.min(105000,room),name);
          const out=check(r.response.text());setThink(name,v);live--;
          console.log('speaking:',name,'answered in',Math.round((Date.now()-t1)/1000)+'s','(total',Math.round((Date.now()-T0)/1000)+'s)');
          out.model=name;return finish(null,out);}
        catch(e){if(over){live--;return;}lastErr=e;console.warn('speaking',name,THINK[v],e);
          if(THINK[v]&&v<THINK.length-1&&badThink(e)){v++;continue;}   /* this model doesn't take that setting: same model, next setting */
          live--;const k=why(e);
          if(k==='setup'||k==='appcheck'||k==='net'){if(!live)finish(e);return;}
          if(k==='quota')setDayOut(name);
          if(k==='busy'){again.push(name);busyErr=e;const w=waitMs(e);wait=wait?Math.min(wait,w):w;}
          next();done(e);return;}}
      live--;done(lastErr||new Error('TIMEOUT marking'));}
    function next(){if(over||idx>=models.length)return;const name=models[idx++];clearTimeout(hedgeT);hedgeT=setTimeout(next,HEDGE());attempt(name);}
    next();});}

/* ================= saved reports ================= */
const uid=()=>(window.USER&&USER.uid)||(typeof USER!=='undefined'&&USER&&USER.uid)||'x';
const LK=()=>'lp_reps_'+uid();
const MAXLOCAL=120;
function local(){try{return JSON.parse(localStorage.getItem(LK())||'[]')||[];}catch(e){return [];}}
function putLocal(list){list.sort((a,b)=>b.at-a.at);while(list.length){try{localStorage.setItem(LK(),JSON.stringify(list.slice(0,MAXLOCAL)));return;}catch(e){list=list.slice(0,Math.floor(list.length*0.7));if(list.length<5)return;}}}
const online=()=>typeof ONLINE!=='undefined'&&ONLINE&&typeof fdb!=='undefined'&&fdb&&typeof USER!=='undefined'&&USER&&typeof PROFILE!=='undefined'&&PROFILE&&!PROFILE._local;
const mayUpload=()=>online()&&!(typeof isAdmin==='function'&&isAdmin())&&!(typeof isTeacher==='function'&&isTeacher())&&PROFILE.status==='approved';
const col=()=>fdb.collection('students').doc(USER.uid).collection('reports');
const REM={};   /* k → Promise of the reports saved online (read once per visit) */

function add(meta,R){const at=Date.now();
  const item=Object.assign({id:'r'+at.toString(36)+Math.random().toString(36).slice(2,6),uid:uid(),at,model:R.model||''},meta,{R:JSON.parse(JSON.stringify(R))});
  if(R.score!=null)item.score=R.score;if(R.fixes!=null)item.fixes=R.fixes;
  const L=local();L.unshift(item);putLocal(L);
  if(REM[meta.k])REM[meta.k]=REM[meta.k].then(a=>[item].concat(a));
  if(mayUpload()){const up=Object.assign({},item);col().doc(item.id).set(up).catch(e=>console.warn('report not saved online',e));}
  return item;}
function list(k){const mine=local().filter(x=>x.k===k);
  if(!online())return Promise.resolve(mine);
  if(!REM[k])REM[k]=col().where('k','==',k).get().then(q=>q.docs.map(d=>d.data())).catch(e=>{console.warn('reports',e);delete REM[k];return [];});
  return REM[k].then(rem=>{const by={};rem.concat(mine).forEach(x=>{if(x&&x.id)by[x.id]=x;});return Object.values(by).sort((a,b)=>b.at-a.at);});}
function revive(item){const R=JSON.parse(JSON.stringify(item.R||{}));R.date=new Date(item.at);R._id=item.id;return R;}
const when=t=>{const d=new Date(t);return d.toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'})+' · '+d.toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'});};
/* the list of saved reports under a report: el = container, k = key, cur = id shown now, open(R) */
async function hist(el,k,cur,open,label){if(!el)return;const L=await list(k);if(!el.isConnected)return;
  if(!L.length){el.innerHTML='';return;}
  el.innerHTML=`<details class="spk-hist" ${L.length<=6?'open':''}><summary><b>📂 My reports · تقاريري</b> <span class="ar">(${L.length})</span></summary>
    <div class="ar" style="font-size:12.5px;color:var(--mut);margin:4px 0 6px">كل تقرير عملته محفوظ هنا. دوس على أي واحد تفتحه وتنزّله PDF.</div>
    ${L.map((x,i)=>`<button class="spk-hrow${x.id===cur?' on':''}" data-rep="${i}"><span>📅 ${when(x.at)}</span><b>${label(x)}</b>${x.id===cur?'<em class="ar">مفتوح</em>':''}</button>`).join('')}</details>`;
  el.querySelectorAll('[data-rep]').forEach(b=>b.onclick=()=>open(revive(L[+b.dataset.rep])));}

/* ================= video tasks (js/video/<level>.js) =================
   Watch a YouTube video, tell it in your own words (up to 2 minutes), then answer the questions (1 minute each). One report for all. */
const VIDEO={
  on:lv=>{const s=(C().videoTasks||{})[lv];return s==='all'||(s==='admin'&&isAdmin());},
  /* the summary is recorded and marked as answer 1 */
  make:D=>D._v||(D._v=Object.assign({},D,{qs:[{q:'What is the video about? Tell it in your own words.',ar:'الفيديو بيتكلم عن إيه؟ احكيه بأسلوبك إنت، من غير ما تقرا.',hint:D.v.sum,sum:true}].concat(D.qs)})),
  talk:lv=>{const Q=(window.TALK_Q||{})[lv]||[],S=(window.TALK_V||{})[lv];return S&&VIDEO.on(lv)?Q.map((d,i)=>S[i+1]?VIDEO.make(S[i+1]):d):Q;},
  speak:(lv,n)=>{const S=(window.SPEAK_V||{})[lv];return S&&S[n]&&VIDEO.on(lv)?VIDEO.make(S[n]):((window.SPEAK_Q||{})[lv]||{})[n];},
  max:(D,i,normal)=>D.v?(D.qs[i].sum?120:60):normal,
  box:D=>D.v?`<div class="vt-step"><span>1</span><b>Watch the video</b><em class="ar">اسمع الفيديو مرتين. ولو محتاج، شغّل الترجمة الإنجليزي (CC).</em></div>
    <div class="ytbox vt-box" data-yt="${D.v.yt}"><img src="https://i.ytimg.com/vi/${D.v.yt}/hqdefault.jpg" alt=""><button class="ytplay" aria-label="Play">▶</button><span class="ytsrc">YouTube · ${D.v.by} · ${D.v.len}</span></div>
    <a class="vt-out ar" target="_blank" rel="noopener" href="https://www.youtube.com/watch?v=${D.v.yt}">الفيديو مش شغال؟ افتحه على يوتيوب</a>`:'',
  /* headings between the cards */
  head:(D,i)=>!D.v?'':i===0?`<div class="vt-step"><span>2</span><b>Summarize the video</b><em class="ar">لخّص اللي سمعته، لحد دقيقتين. اتدرّب مرة قبل ما تسجّل.</em></div>`:i===1?`<div class="vt-step"><span>3</span><b>Answer the questions</b><em class="ar">دقيقة بالكتير لكل سؤال.</em></div>`:'',
  bind:el=>{const b=el.querySelector('.vt-box');if(b)b.onclick=()=>{if(b.querySelector('iframe'))return;stopAll();b.innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${b.dataset.yt}?autoplay=1&rel=0&playsinline=1&enablejsapi=1" title="YouTube video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;};},
  /* the video must not play into the recording */
  pause:()=>{document.querySelectorAll('.vt-box iframe').forEach(f=>{try{f.contentWindow.postMessage('{"event":"command","func":"pauseVideo","args":""}','*');}catch(e){}});},
  brief:D=>D.v?`
Before recording, the student watched a short English video (title: "${D.t||D.title}"). Answer 1 is their summary of that video in their own words; the other answers are about the same topic.
What the speaker in the video says (teacher's notes, may be incomplete): ${D.v.about}
For answer 1: relevant is true if it is about this video. A short summary in simple words with 3 or more correct ideas is very good for this level; the student does not need every detail. Do not call an idea wrong only because it is not in the notes. In "better", give a clear model summary of 3 to 5 short sentences at the student's level, built on what they said. If something they said is clearly the opposite of the notes, mention it kindly in summary_ar.`:''};
window.VIDEO=VIDEO;

window.LPMARK={ready,warm,prep,build,mark,why,limit};
window.REPS={add,list,revive,hist,when,local,online,col,secs:recs=>Math.round((recs||[]).reduce((s,r)=>s+(r&&r.secs||0),0))};
})();
