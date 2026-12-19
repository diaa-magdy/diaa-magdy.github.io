/* ===== Lingo Planet · daily reminders (push notifications) =====
   - Shows a small card on the home screens: "فعّل التذكيرات".
   - When the student allows, saves their device token on their account: students/{uid}.push
   - Keeps a tiny note of where the student is, so tomorrow's reminder can name their unit:
     students/{uid}.nx = {t: last visit, lvl, u: unit, ut: unit title, spk: unit has a speaking test}
   The messages themselves are sent once a day by GitHub Actions (tools/reminders). */
(function(){
const SDK='https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js';
const SNOOZE='lp_push_snooze';
const IOS=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const STANDALONE=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const SUP=()=>'serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window&&location.protocol==='https:';
let docOk=null, docFor=null, tokDone=false, tm=null;

const ready=()=>typeof ONLINE!=='undefined'&&ONLINE&&fdb&&USER&&PROFILE&&!(typeof isTeacher==='function'&&isTeacher());
const ref=()=>fdb.collection('students').doc(USER.uid);
async function hasDoc(){ /* the admin can browse without a student record; don't create one just for visits */
  if(docFor!==USER.uid){docFor=USER.uid;docOk=null;tokDone=false;}
  if(docOk===null){try{docOk=(await ref().get()).exists;}catch(e){docOk=false;}}
  return docOk;
}
const plainT=s=>String(s||'').replace(/<[^>]*>/g,'').trim().slice(0,60);

/* ---- where the student is ---- */
async function seen(){
  if(!ready()||(PROFILE.status!=='approved'&&!isAdmin())||!(await hasDoc()))return;
  const prev=PROFILE.nx||{}, now=Date.now(), u=(typeof CUR!=='undefined'&&CUR)||0;
  const nx=u?{t:now,lvl:LVL,u,ut:plainT(UNITS[u]&&UNITS[u].title),spk:!!(window.SPK&&SPK.has&&SPK.has(LVL,u))}
            :{t:now,lvl:prev.lvl||'',u:prev.u||0,ut:prev.ut||'',spk:!!prev.spk};
  const moved=nx.u!==prev.u||nx.lvl!==prev.lvl||nx.spk!==prev.spk;
  const newDay=!prev.t||new Date(prev.t).toDateString()!==new Date(now).toDateString();
  if(!moved&&!newDay&&now-prev.t<20*60e3)return;
  PROFILE.nx=nx;ref().set({nx},{merge:true}).catch(e=>console.warn(e));
}

/* ---- device token ---- */
function loadSdk(){return window.firebase&&firebase.messaging?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement('script');s.src=SDK;s.onload=ok;s.onerror=()=>no(new Error('net'));document.head.appendChild(s);});}
async function token(){
  await loadSdk();
  if(firebase.messaging.isSupported&&!(await firebase.messaging.isSupported()))throw new Error('unsupported');
  const reg=(await navigator.serviceWorker.getRegistration())||(await navigator.serviceWorker.register('sw.js'));
  await navigator.serviceWorker.ready;
  return firebase.messaging().getToken({serviceWorkerRegistration:reg});
}
async function saveToken(t){
  const push={token:t,on:true,at:Date.now(),ios:IOS};
  const extra=(await hasDoc())?{}:{name:PROFILE.name||'Admin',email:USER.email||'',status:'approved',created:Date.now()};
  await ref().set(Object.assign({push},extra),{merge:true});docOk=true;PROFILE.push=push;
}
async function refreshToken(){ /* tokens can change; keep the saved one fresh */
  if(tokDone||!SUP()||Notification.permission!=='granted'||!ready()||!(await hasDoc()))return;tokDone=true;
  try{const t=await token();const p=PROFILE.push||{};if(t&&(t!==p.token||!p.on))await saveToken(t);}catch(e){console.warn('push',e);}
}
async function enable(btn){
  if(btn){btn.disabled=true;btn.textContent='⏳ ...';}
  try{
    const perm=await Notification.requestPermission();
    if(perm!=='granted'){toast('🔕 التذكيرات مقفولة. تقدر تفتحها من إعدادات الموبايل.');card();return;}
    const t=await token();if(!t)throw new Error('no token');
    await saveToken(t);tokDone=true;toast('🔔 تمام! هتوصلك تذكيرات يومية');
  }catch(e){console.warn('push',e);toast('⚠️ مقدرناش نفعّل التذكيرات على الجهاز ده');}
  card();
}
function later(){try{localStorage.setItem(SNOOZE,String(Date.now()+5*864e5));}catch(e){}card();}

/* ---- the card on the home screens ---- */
function card(){
  const old=document.getElementById('pushCard');
  const hero=document.querySelector('#app .hero');
  const snoozed=+(localStorage.getItem(SNOOZE)||0)>Date.now();
  let html='';
  if(ready()&&hero&&!snoozed&&(PROFILE.status==='approved'||isAdmin())){
    if(SUP()&&Notification.permission==='default')
      html=`<b>🔔 عايز تذكير كل يوم يشجعك تذاكر؟</b><span class="ar">هنفكرك كل يوم تذاكر وتعمل Let's Talk وتاسك السبيكنج.</span>
        <div class="row" style="gap:8px;margin-top:8px"><button class="btn b-g" id="pushOn">فعّل التذكيرات</button><button class="btn b-soft" id="pushLater">مش دلوقتي</button></div>`;
    else if(IOS&&!STANDALONE()&&!SUP())
      html=`<b>🔔 عايز تذكير كل يوم يشجعك تذاكر؟</b><span class="ar">على الآيفون: دوس زرار المشاركة ⬆️ واختار Add to Home Screen، وافتح التطبيق من الأيقونة الجديدة.</span>
        <div class="row" style="gap:8px;margin-top:8px"><button class="btn b-soft" id="pushLater">تمام</button></div>`;
  }
  if(!html){if(old)old.remove();return;}
  const el=old||document.createElement('section');
  el.id='pushCard';el.className='card';el.dir='rtl';
  el.style.cssText='padding:14px 16px;margin:14px 0;display:flex;flex-direction:column;gap:4px;border:2px solid var(--g5,#3a9b45);font-family:Cairo,sans-serif';
  el.innerHTML=html;
  if(!old)hero.after(el);
  const on=el.querySelector('#pushOn');if(on)on.onclick=()=>enable(on);
  el.querySelector('#pushLater').onclick=later;
}

function tick(){clearTimeout(tm);tm=setTimeout(()=>{try{card();seen();refreshToken();}catch(e){console.warn(e);}},700);}
const app=document.getElementById('app');
if(app)new MutationObserver(tick).observe(app,{childList:true});
addEventListener('hashchange',tick);
window.LP_PUSH={enable,seen};
})();
