/* ===== Lingo Planet · notifications from Mr. Diaa (📢) =====
   Dashboard (owner only): write a title + message (+ optional link, e.g. a WhatsApp number), choose all students or one level,
   press send → Firestore announce/{id} {title, body, link, btn, lv, at, by, status:'pending'}.
   GitHub Actions (tools/reminders/broadcast.mjs) sends it to the students' phones within a few minutes and writes back
   status:'sent', sent (phones), failed, total.
   In the app: the newest message (last 7 days) shows as a banner on the home screens. When a student sees the banner or opens
   the notification, the app writes announce/{id}/seen/{uid} — the dashboard counts these ("شافها"). */
(function(){
const DAY=864e5, KEEP=7*DAY;
const ready=()=>typeof ONLINE!=='undefined'&&ONLINE&&fdb&&USER&&PROFILE;
const ls=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem(k)||'[]')||[];localStorage.setItem(k,JSON.stringify(v.slice(-60)));}catch(e){return [];}};
const DKEY=()=>'lp_ann_x_'+USER.uid, SKEY=()=>'lp_ann_seen_'+USER.uid;
let CACHE=null, CT=0, tm=null;
const opened=new URLSearchParams(location.search).get('ann');   /* came from tapping the notification */

function forMe(a,now){if(!a||!a.title)return false;const lv=a.lv||'all';if(lv==='all')return true;
  const L=(PROFILE&&PROFILE.levels)||{},e=L[lv];if(e&&e.on&&(!e.until||e.until>now))return true;
  return lv==='preA1'&&!Object.keys(L).length;}
async function recent(){if(CACHE&&Date.now()-CT<10*60e3)return CACHE;
  try{const q=await fdb.collection('announce').where('at','>',Date.now()-KEEP).orderBy('at','desc').limit(5).get();CACHE=q.docs.map(d=>Object.assign({id:d.id},d.data()));CT=Date.now();}
  catch(e){console.warn('announce',e);CACHE=CACHE||[];CT=Date.now();}
  return CACHE;}
function markSeen(id){if(!id||!ready()||(typeof isAdmin==='function'&&isAdmin()))return;
  const s=ls(SKEY());if(s.includes(id))return;s.push(id);ls(SKEY(),s);
  fdb.collection('announce').doc(id).collection('seen').doc(USER.uid).set({at:Date.now(),name:PROFILE.name||''}).catch(e=>{console.warn('seen',e);ls(SKEY(),ls(SKEY()).filter(x=>x!==id));});}
const isWa=u=>/wa\.me|whatsapp/i.test(u||'');
function linkBtn(a){if(!a.link)return '';const lab=a.btn||(isWa(a.link)?'💬 كلّمنا على واتساب':'افتح ←');
  return `<a class="btn ${isWa(a.link)?'b-g':'b-or'}" href="${esc(a.link)}" target="_blank" rel="noopener">${esc(lab)}</a>`;}

/* ---- banner on the home screens ---- */
async function card(){
  const hero=document.querySelector('#app .hero');const old=document.getElementById('annCard');
  if(!ready()||!hero||(PROFILE.status!=='approved'&&!(typeof isAdmin==='function'&&isAdmin()))){if(old)old.remove();return;}
  const now=Date.now(),gone=ls(DKEY());
  const L=await recent();const a=L.find(x=>forMe(x,now)&&(x.id===opened||!gone.includes(x.id)));
  if(!document.body.contains(hero))return;
  if(!a){if(old)old.remove();return;}
  if(old&&old.dataset.id===a.id)return;
  const el=old||document.createElement('section');el.id='annCard';el.className='ann-card';el.dataset.id=a.id;
  el.innerHTML=`<button class="x" title="إخفاء" aria-label="إخفاء">✕</button><b>📢 ${esc(a.title)}</b>${a.body?`<p>${esc(a.body)}</p>`:''}${linkBtn(a)}`;
  if(!old)hero.after(el);
  el.querySelector('.x').onclick=()=>{const g=ls(DKEY());g.push(a.id);ls(DKEY(),g);el.remove();};
  const l=el.querySelector('a.btn');if(l)l.onclick=()=>markSeen(a.id);
  markSeen(a.id);}
function tick(){clearTimeout(tm);tm=setTimeout(()=>{if(opened&&ready())markSeen(opened);card().catch(e=>console.warn(e));},900);}
const app=document.getElementById('app');
if(app)new MutationObserver(tick).observe(app,{childList:true});
addEventListener('hashchange',tick);

/* ================= dashboard (owner only) ================= */
const when=t=>t?new Date(t).toLocaleString('en-GB',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}):'';
const lvName=lv=>!lv||lv==='all'?'كل الطلاب':(typeof LV==='function'&&LV(lv)?LV(lv).code:lv);
function adminCard(){
  const phones=(typeof SET!=='undefined'&&SET.phones)||[];
  return `<div class="card pad" style="margin-top:16px" id="annAdm"><div class="sub">📢 ابعت notification للطلاب <small>بتظهر على موبايلات الطلاب اللي مفعّلين التنبيهات خلال ٥–١٥ دقيقة، وكبانر جوه الأبليكيشن على طول</small></div>
    <label class="fld"><span>العنوان</span><input class="inp" id="annT" maxlength="70" placeholder="مثلًا: 🔥 خصم ٣٠٪ على ليفل A2"></label>
    <label class="fld"><span>الرسالة</span><textarea class="inp" id="annB" maxlength="230" rows="3" placeholder="مثلًا: الخصم لحد يوم الخميس بس. كلّم الأدمن دلوقتي واحجز مكانك 👇"></textarea></label>
    <div class="row" style="gap:8px;margin-top:6px"><label class="fld" style="flex:1;min-width:150px"><span>مين يوصله؟</span><select class="inp" id="annLv"><option value="all">👥 كل الطلاب المشتركين</option>${(typeof LVLS==='function'?LVLS():[]).map(l=>`<option value="${l.id}">📚 طلاب ${l.code} بس</option>`).join('')}</select></label>
      <label class="fld" style="flex:1;min-width:150px"><span>زرار في الرسالة (اختياري)</span><select class="inp" id="annL"><option value="">من غير زرار</option>${phones.map((p,i)=>`<option value="wa:${i}">💬 واتساب ${esc(p.name||'')}</option>`).join('')}<option value="url">🔗 لينك تاني…</option></select></label></div>
    <div id="annWa" style="display:none"><label class="fld"><span>الرسالة اللي هتتكتب للطالب في الواتساب (اختياري)</span><input class="inp" id="annWt" placeholder="مثلًا: عايز أستفيد من الخصم"></label></div>
    <div id="annU" style="display:none"><label class="fld"><span>اللينك</span><input class="inp" id="annUrl" dir="ltr" placeholder="https://…"></label><label class="fld"><span>كلام الزرار</span><input class="inp" id="annBt" maxlength="30" placeholder="افتح ←"></label></div>
    <div class="row" style="justify-content:flex-end;margin-top:10px"><button class="btn b-or" id="annGo">📢 ابعت</button></div>
    <div class="sub" style="margin-top:18px">📬 اللي اتبعت <small>"شافها" = الطلاب اللي فتحوا الـ notification أو شافوها في الأبليكيشن</small></div>
    <div id="annList"><div class="ar" style="color:var(--mut)">⏳ …</div></div></div>`;}
async function seenCount(id){try{const q=await fdb.collection('announce').doc(id).collection('seen').get();return q.size;}catch(e){console.warn(e);return null;}}
async function list(){const box=$('#annList');if(!box)return;
  let L=[];try{const q=await fdb.collection('announce').orderBy('at','desc').limit(10).get();L=q.docs.map(d=>Object.assign({id:d.id},d.data()));}catch(e){box.innerHTML=`<div class="ar" style="color:#e0384b">⚠️ ${esc(e.message)}</div>`;return;}
  if(!L.length){box.innerHTML='<div class="ar" style="color:var(--mut)">لسه مبعتّش حاجة.</div>';return;}
  box.innerHTML=L.map(a=>`<div class="ann-row"><b>${esc(a.title)}</b><div class="ar" style="font-size:13.5px">${esc(a.body||'')}</div>
    <div class="m ar"><span>🕒 ${when(a.at)}</span><span>👥 ${esc(lvName(a.lv))}</span>
      <span>${a.status==='sent'?`✅ وصلت لـ <b>${a.sent||0}</b> موبايل${a.failed?` (${a.failed} موبايل مقفول عنده التنبيهات)`:''}`:a.status==='sending'?'📤 بتتبعت دلوقتي…':'⏳ مستنية الإرسال (٥–١٥ دقيقة)'}</span>
      <span>👀 شافها: <b data-seen="${a.id}">…</b> طالب</span>${a.link?`<span>🔗 ${isWa(a.link)?'واتساب':'لينك'}</span>`:''}
      <button class="mini" data-annx="${a.id}" title="امسحها">🗑</button></div></div>`).join('');
  L.forEach(a=>seenCount(a.id).then(n=>{const e=box.querySelector(`[data-seen="${a.id}"]`);if(e)e.textContent=n==null?'—':n;}));
  box.querySelectorAll('[data-annx]').forEach(b=>b.onclick=async()=>{if(!confirm('تمسح الرسالة دي؟ هتختفي من الأبليكيشن (اللي وصل على الموبايلات مش هيتمسح).'))return;
    b.disabled=true;try{await fdb.collection('announce').doc(b.dataset.annx).delete();CACHE=null;list();}catch(e){b.disabled=false;toast('⚠️ '+e.message);}});}
function adminBind(){const el=$('#annAdm');if(!el)return;
  const sel=$('#annL');sel.onchange=()=>{$('#annU').style.display=sel.value==='url'?'':'none';$('#annWa').style.display=sel.value.startsWith('wa:')?'':'none';};
  $('#annGo').onclick=async()=>{const title=$('#annT').value.trim(),body=$('#annB').value.trim(),lv=$('#annLv').value;
    if(!title){toast('اكتب عنوان الرسالة');return;}
    let link='',btn='';const v=sel.value;
    if(v.startsWith('wa:')){const p=SET.phones[+v.slice(3)];if(p){link=waLink(p.phone,$('#annWt').value.trim()||'');btn='💬 كلّم '+(p.name||'الأدمن')+' على واتساب';}}
    else if(v==='url'){link=$('#annUrl').value.trim();btn=$('#annBt').value.trim();if(!/^https?:\/\/\S+$/i.test(link)){toast('اكتب لينك صحيح يبدأ بـ https://');return;}}
    if(!confirm(`هتتبعت الرسالة دي لـ ${lvName(lv)}:\n\n${title}\n${body}\n\nأبعت؟`))return;
    const b=$('#annGo');b.disabled=true;
    try{await fdb.collection('announce').add({title,body,link,btn,lv,at:Date.now(),by:USER.email||'',status:'pending'});
      toast('✅ اتحطت في الطابور — هتوصل الموبايلات خلال ٥–١٥ دقيقة');$('#annT').value='';$('#annB').value='';CACHE=null;list();}
    catch(e){toast('⚠️ '+e.message);}finally{b.disabled=false;}};
  list();}
window.ANN={adminCard,adminBind};
})();
