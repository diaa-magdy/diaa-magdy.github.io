/* ================= Lingo Planet · Reels (#reels) =================
   Short cartoon clips (official YouTube Shorts) in a full-screen swipe feed, like TikTok / Instagram:
   · every day each student gets PERDAY reels from the list (js/reels/data.js), in their own shuffled order;
     a reel comes back only after the student has seen the whole list (300 reels × 10 a day ≈ a month);
   · under every reel: the key phrase (🔊), "Say it" (shadowing: record & compare) and a 2-question quiz;
   · ⚠️ report button (the reel is hidden for that student and the report is saved for Mr. Diaa);
   · light ads: one card every few reels, a random Lingo Planet product, with a WhatsApp button to an admin.
   Visibility: owner/admins always (preview); students only after the owner turns on "Publish reels" in the dashboard
   (config/public.reelsOn). The YouTube player is covered by our own layer, so students can't leave to YouTube. */
(function(){
const C=()=>window.LP_CONFIG||{};
const PERDAY=()=>C().reelsPerDay||10;
const ADEVERY=()=>C().reelsAdEvery||4;           /* an ad after about this many reels */
const DATA=()=>(window.REELS_DATA||[]).filter(r=>r&&r.id);
const uid=()=>(USER&&USER.uid)||'x';
const SK=()=>'lp_reels_'+uid();
const today=()=>new Date().toDateString();

/* ---- who sees the page ---- */
const isPreview=()=>typeof isAdmin==='function'&&isAdmin();
const visible=()=>!!(USER&&PROFILE)&&(isPreview()||(SET&&SET.reelsOn&&PROFILE.status==='approved'));

/* ---- the student's order: shuffled once, a new round when everything was seen ---- */
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
function load(){let s;try{s=JSON.parse(localStorage.getItem(SK())||'null');}catch(e){}return s&&s.v===1?s:{v:1,order:[],pos:0,day:'',list:[],hidden:[],done:{},round:1};}
function store(s){try{localStorage.setItem(SK(),JSON.stringify(s));}catch(e){}}
function plan(){const s=load();const ids=DATA().map(r=>r.id).filter(id=>!s.hidden.includes(id));
  /* new reels go into the part of the order not seen yet, at random places */
  const known=new Set(s.order);ids.filter(id=>!known.has(id)).forEach(id=>{const at=s.pos+Math.floor(Math.random()*(s.order.length-s.pos+1));s.order.splice(at,0,id);});
  s.order=s.order.filter(id=>ids.includes(id));if(s.pos>s.order.length)s.pos=s.order.length;
  if(s.day!==today()||!s.list.length){
    let list=[];const n=Math.min(PERDAY(),ids.length);
    while(list.length<n&&ids.length){
      if(s.pos>=s.order.length){const last=new Set(list.concat(s.list));const fresh=shuffle(ids.filter(id=>!last.has(id)));s.order=fresh.concat(shuffle(ids.filter(id=>last.has(id))));s.pos=0;s.round=(s.round||1)+1;}
      const id=s.order[s.pos++];if(!list.includes(id))list.push(id);}
    s.day=today();s.list=list;s.done={};}
  store(s);return s;}
const byId=id=>DATA().find(r=>r.id===id);

/* ---- ads: random products, button to a random admin on WhatsApp ---- */
const ADS=[
 {k:'movies',e:'🍿',t:'اتعلم إنجليزي من الأفلام!',d:'Lingo Planet Movies: مشاهد من أفلام مشهورة، كلمات وسلانج وجرامر من كلام الأبطال نفسهم.',m:'عايز أعرف عن أبليكيشن الأفلام Lingo Planet Movies 🍿',c:'#ff8a3d'},
 {k:'grammar',e:'📘',t:'كورس الجرامر المكثّف',d:'كل الجرامر من الصفر لحد المتقدم، بشرح خفيف واختبار بعد كل درس.',m:'عايز أعرف عن كورس الجرامر المكثّف 📘',c:'#4f7cff'},
 {k:'conv',e:'🗣️',t:'كورس المحادثة',d:'اتكلم إنجليزي بثقة: سيشنز لايف وتصحيح لكلامك.',m:'عايز أعرف عن كورس المحادثة 🗣️',c:'#20b486'},
 {k:'general',e:'📚',t:'الكورس الجنرال من Pre A1 لـ C1',d:'كتب وفيديوهات واختبارات وسبيكنج، ليفل بعد ليفل.',m:'عايز أعرف عن الكورس الجنرال 📚',c:'#a65cff'},
 {k:'renew',e:'🔁',t:'جدّد اشتراكك وكمّل!',d:'ما توقفش في نص الطريق، كلّم الأدمن وجدّد دلوقتي.',m:'عايز أجدّد اشتراكي في Lingo Planet 🔁',c:'#e0384b'}];
function admin(){const P=(SET&&SET.phones||[]).filter(p=>p&&p.phone);return P.length?P[Math.floor(Math.random()*P.length)]:null;}
function adCard(){const a=ADS[Math.floor(Math.random()*ADS.length)];const p=admin();
  return {ad:true,a,p};}

/* ---- the feed ---- */
let FEED=[],YTP=null,ACT=-1,player=null,poll=null,muted=false;
function ytApi(){if(YTP)return YTP;YTP=new Promise(ok=>{if(window.YT&&YT.Player)return ok();const prev=window.onYouTubeIframeAPIReady;window.onYouTubeIframeAPIReady=()=>{prev&&prev();ok();};
  const s=document.createElement('script');s.src='https://www.youtube.com/iframe_api';document.head.appendChild(s);});return YTP;}
function build(s){const items=s.list.map(byId).filter(Boolean);const out=[];let n=0;const every=ADEVERY();
  items.forEach((r,i)=>{out.push(r);n++;if(n>=every&&i<items.length-1&&Math.random()<0.75){out.push(adCard());n=0;}});
  return out;}
function view(){
  if(!visible()){toast('🎬 الريلز هتفتح قريب');location.hash='';return;}
  stopAll&&stopAll();const s=plan();FEED=build(s);ACT=-1;
  const left=s.list.filter(id=>!s.done[id]).length;
  app.innerHTML=`<div class="rl-wrap" id="rlWrap">
    <div class="rl-top"><a class="rl-back" href="#" aria-label="Back">←</a><b>🎬 Reels</b><span class="rl-cnt" id="rlCnt">${s.list.length-left} / ${s.list.length}</span>
      <button class="rl-snd" id="rlSnd" aria-label="Sound">${muted?'🔇':'🔊'}</button></div>
    ${isPreview()&&!(SET&&SET.reelsOn)?`<div class="rl-prev rla">👁️ معاينة ليك بس، الطلاب لسه مش شايفين الصفحة دي</div>`:''}
    <div class="rl-feed" id="rlFeed">${FEED.map((x,i)=>x.ad?adHTML(x,i):reelHTML(x,i,s)).join('')}
      <section class="rl-card rl-end"><div class="rl-endin"><div style="font-size:64px">🎉</div><h2 class="fred">That's all for today!</h2>
        <p class="rla">خلّصت ريلز النهارده. ارجع بكرة هتلاقي ريلز جديدة 🎬</p><a class="btn b-lime" href="#">🏠 Home</a></div></section></div></div>`;
  document.body.classList.add('rl-on');
  $('#rlSnd').onclick=()=>{muted=!muted;$('#rlSnd').textContent=muted?'🔇':'🔊';if(player&&player.mute){muted?player.mute():player.unMute();}};
  const feed=$('#rlFeed');
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&e.intersectionRatio>0.6)activate(+e.target.dataset.i);}),{root:feed,threshold:[0.6]});
  feed.querySelectorAll('.rl-card[data-i]').forEach(c=>io.observe(c));
  feed.addEventListener('click',onClick);
  ytApi();}
function reelHTML(r,i,s){return `<section class="rl-card" data-i="${i}" data-id="${r.id}">
  <div class="rl-vid"><div class="rl-yt" id="rlYt${i}"><div class="rl-thumb" style="background-image:url(https://i.ytimg.com/vi/${r.id}/hq720.jpg),url(https://i.ytimg.com/vi/${r.id}/hqdefault.jpg)"></div></div>
    <div class="rl-tap" data-act="tap"><span class="rl-play">▶</span></div></div>
  <div class="rl-side">
    <button data-act="say"><span>🎙️</span><small>Say it</small></button>
    <button data-act="quiz"><span>✅</span><small>Quiz</small></button>
    <button data-act="report"><span>⚠️</span><small>بلّغ</small></button></div>
  <div class="rl-info"><div class="rl-t">${esc(r.t)}${s.done[r.id]?' <em>✓</em>':''}</div>
    <button class="rl-ph" data-act="hear" data-say="${esc(r.say||r.ph)}">🔑 <b>${esc(r.ph)}</b> <span class="rla">· ${esc(r.ar)}</span> 🔊</button></div>
  <div class="rl-sheet" id="rlSh${i}"></div></section>`;}
function adHTML(x,i){const a=x.a,p=x.p;
  return `<section class="rl-card rl-ad" data-i="${i}" data-ad="1" style="--adc:${a.c}"><div class="rl-adin">
   <div class="rl-adtag">Lingo Planet ✨</div><div class="rl-ade">${a.e}</div><h2 class="rla">${esc(a.t)}</h2><p class="rla">${esc(a.d)}</p>
   ${p?`<a class="btn rl-wa" href="${waLink(p.phone,a.m)}" target="_blank" rel="noopener">💬 كلّم ${esc(p.name||'الأدمن')} على واتساب</a>`:'<div class="rla" style="opacity:.8">(ضيف أرقام الأدمنز من الداشبورد عشان يظهر زرار الواتساب)</div>'}
   <div class="rl-swipe rla">اسحب لفوق للريل اللي بعده ⬆️</div></div></section>`;}

/* only the reel on screen has a player */
function activate(i){if(i===ACT)return;ACT=i;stopPlayer();closeSheets();
  const x=FEED[i];if(!x||x.ad)return;
  ytApi().then(()=>{if(ACT!==i)return;const host=$('#rlYt'+i);if(!host)return;const box=document.createElement('div');host.appendChild(box);
    player=new YT.Player(box,{videoId:x.id,width:'100%',height:'100%',
      playerVars:{autoplay:1,controls:0,rel:0,playsinline:1,modestbranding:1,fs:0,iv_load_policy:3,disablekb:1,cc_load_policy:0,loop:1,playlist:x.id},
      events:{onReady:e=>{if(muted)e.target.mute();else e.target.unMute();e.target.playVideo();
          poll=setInterval(()=>{try{const d=e.target.getDuration(),t=e.target.getCurrentTime();if(d&&t>d-0.6){e.target.seekTo(0,true);}if(d&&t>Math.min(d*0.8,d-1))seen(x.id);}catch(_){}},250);},
        onStateChange:e=>{const c=$(`.rl-card[data-i="${i}"]`);if(c)c.classList.toggle('paused',e.data===2||e.data===5||e.data===-1);if(e.data===1&&c)c.classList.add('playing');},
        onError:()=>{const c=$(`.rl-card[data-i="${i}"]`);if(c){c.querySelector('.rl-vid').innerHTML='<div class="rl-gone rla">😕 الريل ده مش متاح. اسحب للي بعده</div>';}hide(x.id,true);}}});});}
function stopPlayer(){clearInterval(poll);poll=null;if(player){try{player.destroy();}catch(e){}player=null;}
  document.querySelectorAll('.rl-yt iframe,.rl-yt > div:not(.rl-thumb)').forEach(n=>n.remove());document.querySelectorAll('.rl-card.playing').forEach(c=>c.classList.remove('playing','paused'));}
function seen(id){const s=load();if(s.done[id])return;s.done[id]=Date.now();store(s);const left=s.list.filter(x=>!s.done[x]).length;const c=$('#rlCnt');if(c)c.textContent=(s.list.length-left)+' / '+s.list.length;}
function hide(id,silent){const s=load();if(!s.hidden.includes(id))s.hidden.push(id);store(s);if(!silent)toast('✅ شكرًا، الريل ده اتشال عندك ووصل بلاغك');}

/* ---- buttons ---- */
function onClick(ev){const b=ev.target.closest('[data-act]');if(!b)return;const card=b.closest('.rl-card');const i=+card.dataset.i;const r=FEED[i];const act=b.dataset.act;
  if(act==='tap'){if(!player||!player.getPlayerState)return;const st=player.getPlayerState();st===1?player.pauseVideo():player.playVideo();return;}
  if(act==='hear'){if(player&&player.pauseVideo)player.pauseVideo();speakNow(b.dataset.say);return;}
  if(act==='close'){closeSheets();return;}
  if(act==='say')return sayIt(i,r);
  if(act==='quiz')return quiz(i,r);
  if(act==='report')return report(i,r);
  if(act==='ans')return answer(i,r,b);
  if(act==='rec')return rec(i,r,b);}
function sheet(i,html){closeSheets();const s=$('#rlSh'+i);if(!s)return null;if(player&&player.pauseVideo)player.pauseVideo();
  s.innerHTML=`<button class="rl-x" data-act="close" aria-label="Close">✕</button>${html}`;s.classList.add('on');return s;}
function closeSheets(){document.querySelectorAll('.rl-sheet.on').forEach(s=>{s.classList.remove('on');s.innerHTML='';});stopRec();}

/* Say it: hear the sentence, record yourself, compare */
let MR=null,MRT=null;
function sayIt(i,r){sheet(i,`<h3>🎙️ Say it · قولها زيه</h3>
  <div class="rl-line" dir="ltr">${esc(r.say||r.ph)}</div><div class="rla rl-sub">${esc(r.ar)}</div>
  <div class="rl-row"><button class="btn b-g" data-act="hear" data-say="${esc(r.say||r.ph)}">🔊 Listen</button><button class="btn b-red" data-act="rec">⏺ Record</button></div>
  <div class="rl-mine" id="rlMine${i}"></div><div class="rla rl-sub">اسمع الجملة، سجّلها بصوتك، وقارن صوتك بالأصلي. كرّرها لحد ما تحس إنها طالعة زيه.</div>`);}
function stopRec(){clearTimeout(MRT);if(MR&&MR.state==='recording'){try{MR.stop();}catch(e){}}}
async function rec(i,r,b){if(MR&&MR.state==='recording'){stopRec();return;}
  try{const st=await navigator.mediaDevices.getUserMedia({audio:true});const ch=[];MR=new MediaRecorder(st);
    MR.ondataavailable=e=>e.data.size&&ch.push(e.data);
    MR.onstop=()=>{st.getTracks().forEach(t=>t.stop());b.textContent='⏺ Record again';b.classList.remove('on');const u=URL.createObjectURL(new Blob(ch,{type:MR.mimeType||'audio/webm'}));
      const m=$('#rlMine'+i);if(m)m.innerHTML=`<div class="rla rl-sub">🎧 صوتك:</div><audio controls src="${u}"></audio>`;ui&&ui('ok',.5);};
    MR.start();b.textContent='■ Stop';b.classList.add('on');MRT=setTimeout(stopRec,12000);}
  catch(e){toast('🎙️ لازم تسمح للمايك');}}

/* Quiz: 2 questions */
function quiz(i,r){const Q=r.q||[];if(!Q.length){toast('مفيش أسئلة للريل ده');return;}
  sheet(i,`<h3>✅ Quiz</h3>${Q.map((q,k)=>{const o=shuffle(q.o.map((t,j)=>({t,ok:j===q.a})));
    return `<div class="rl-q"><b dir="auto">${k+1}. ${esc(q.q)}</b><div class="rl-opts">${o.map(x=>`<button data-act="ans" data-ok="${x.ok?1:0}" data-k="${k}" dir="auto">${esc(x.t)}</button>`).join('')}</div></div>`;}).join('')}
    <div class="rl-score rla" id="rlSc${i}"></div>`);}
function answer(i,r,b){const box=b.parentElement;if(box.dataset.done)return;box.dataset.done=1;const ok=b.dataset.ok==='1';box.dataset.right=ok?1:0;
  b.classList.add(ok?'ok':'no');if(!ok)box.querySelector('[data-ok="1"]').classList.add('ok');ui&&ui(ok?'ok':'no',.6);
  const sh=$('#rlSh'+i);const all=sh.querySelectorAll('.rl-opts');const done=[...all].filter(x=>x.dataset.done).length;
  if(done===all.length){const good=[...all].filter(x=>x.dataset.right==='1').length;
    $('#rlSc'+i).textContent=good===all.length?'🌟 ممتاز! '+good+' / '+all.length:'👍 '+good+' / '+all.length+' — اتفرج على الريل تاني وجرّب';}}

/* Report */
function report(i,r){sheet(i,`<h3>⚠️ بلّغ عن الريل ده</h3><div class="rla rl-sub">لو فيه حاجة مش مناسبة، بلّغنا وهنشيله. الريل هيختفي عندك على طول.</div>
  <div class="rl-row rl-rep">${['مشهد مش مناسب','كلام مش مناسب','مش شغال','سبب تاني'].map(t=>`<button class="btn b-soft" data-rep="${t}">${t}</button>`).join('')}</div>`);
  $$('#rlSh'+i+' [data-rep]').forEach(b=>b.onclick=()=>{const why=b.dataset.rep;hide(r.id);closeSheets();
    if(typeof ONLINE!=='undefined'&&ONLINE&&fdb&&USER)fdb.collection('reelReports').add({id:r.id,t:r.t||'',why,uid:USER.uid,name:PROFILE&&PROFILE.name||'',at:Date.now()}).catch(e=>console.warn('report',e));
    const c=$(`.rl-card[data-i="${i}"]`);if(c)c.querySelector('.rl-vid').innerHTML='<div class="rl-gone rla">✅ اتشال. اسحب للي بعده</div>';stopPlayer();});}

/* leaving the page */
addEventListener('hashchange',()=>{if(!/^#reels/.test(location.hash)){stopPlayer();stopRec();document.body.classList.remove('rl-on');}});

/* ---- entry card (levels page) ---- */
function card(){if(!visible())return '';const s=load();const n=s.day===today()?s.list.filter(id=>!s.done[id]).length:Math.min(PERDAY(),DATA().length);
  return `<a class="rl-entry" href="#reels"><span class="rl-ee">🎬</span><div><b>Reels</b> <span class="rla">· ريلز إنجليزي</span><div class="rla">${n?`${n} ريلز جديدة النهارده: اتفرج واتعلم عبارة من كل ريل`:'✅ خلّصت ريلز النهارده، ارجع بكرة'}</div></div><span class="rl-go">▶</span>${isPreview()&&!(SET&&SET.reelsOn)?'<em class="rla">معاينة</em>':''}</a>`;}
window.REELS={view,card,visible};
})();
