/* ===== Lingo Planet · student tracking dashboard (#tracking) =====
   Admins only. The page is hidden from students, and Firestore rules (firestore.rules) already make sure
   only the owner/backup owners/assistant admins can read other students' docs.
   Reads from students/{uid}: levels, prog, tests, final/finals, speak (speaking tests), talk (Let's Talk), act (usage, js/track.js), nx (reminders). */
(function(){
let DS=null, DT=0;                                        /* cached student list (refreshed after 2 minutes or on 🔄) */
const D={lv:'preA1',q:'',sort:'last',f:'all'};
const DAY=864e5;
const dk=t=>{const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');};
const lastSeen=s=>Math.max((s.act&&s.act.last)||0,(s.nx&&s.nx.t)||0,(s.talk&&s.talk.last)||0)||null;
function daysIn(s,n){const d=(s.act&&s.act.days)||{};let c=0;for(let i=0;i<n;i++)if(dk(Date.now()-i*DAY) in d)c++;return c;}
function minsIn(s,n){const d=(s.act&&s.act.days)||{};let c=0;for(let i=0;i<n;i++)c+=d[dk(Date.now()-i*DAY)]||0;return Math.round(c/60);}
const fmtMin=m=>m<60?m+' د':(Math.floor(m/60)+' س'+(m%60?' و'+m%60+' د':''));
function ago(t){if(!t)return 'لسه مدخلش';const d0=new Date();d0.setHours(0,0,0,0);const tm=new Date(t).toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'});
  if(t>=d0.getTime()){const m=Math.round((Date.now()-t)/6e4);return m<2?'دلوقتي':m<60?'من '+m+' دقيقة':'النهارده '+tm;}
  const days=Math.ceil((d0.getTime()-t)/DAY);if(days===1)return 'امبارح '+tm;if(days<7)return 'من '+days+' أيام';if(days<14)return 'من أسبوع';if(days<31)return 'من '+Math.floor(days/7)+' أسابيع';return 'من '+Math.floor(days/30)+' شهر';}
const awayDays=s=>{const t=lastSeen(s);return t?Math.floor((Date.now()-t)/DAY):9999;};
const inLevel=(s,id)=>{const st=lvState(s,id);return st.on||st.expired;};
/* Let's Talk (js/talk/engine.js): talk[level].d = {<day>: ms first finished} */
function talkDays(s,id){const t=s.talk,x=t&&t[id];const d=x&&typeof x==='object'&&(x.d||x.days);return d?Object.keys(d).length:null;}
const spkHas=n=>!!(window.SPK&&SPK.has&&SPK.has(LVL,n));
/* one level's numbers for one student (call inside withLevel) */
function lvStats(s){const P=PACKS[LVL];const units=UNIT_LIST.map(n=>{const k=KP()+'u'+n;const t=(s.tests||{})[k]||null,sp=(s.speak||{})[k]||null,pass=UNITS[n].test.pass;
    return {n,pct:pctOf(s,n),t,sp,pass,ok:!!(t&&t.best>=pass),spk:spkHas(n)};});
  const all=Math.round(units.reduce((a,u)=>a+u.pct,0)/(units.length||1));
  return {units,all,passed:units.filter(u=>u.ok).length,tests:units.filter(u=>u.t).length,spkDone:units.filter(u=>u.sp).length,spkAll:Math.max(units.filter(u=>u.spk).length,units.filter(u=>u.sp).length),fin:getFinal(s),finPass:(P.final||{}).pass||FINAL.pass};}
/* the sections of one unit, done/total (call inside withLevel) */
const SECS=[['videos','🎬','Videos','الفيديوهات'],['voc','📚','Words','الكلمات'],['talk','💬','Speaking','المحادثة'],['gram','📘','Grammar','القواعد'],['ex','✍️','Practice','التمارين'],['num','🔢','Numbers','الأرقام'],['rq','📖','Reading','القراءة'],['sq','🔤','Sounds','الأصوات'],['iq','💡','Idioms','تعبيرات'],['pq','🧩','Phrasal verbs','أفعال مركبة'],['sl','😎','Slang','سلانج'],['st','📜','Story','القصة'],['ch','🎤','Challenge','تحدي الكلام'],['game','🎮','Games','الألعاب'],['test','📝','Unit test','اختبار الوحدة']];
function secsOf(s,n){const u=UNITS[n],p=(s.prog||{})[KP()+'u'+n]||{},vid=new Set();(u.videos||[]).forEach(v=>{vid.add(v.id);vid.add(v.id+'q');vid.add(v.id+'f');});vid.add('yw');
  const grp=a=>vid.has(a)?'videos':/^ex\d+$/.test(a)?'ex':a;const G={};unitActs(n).forEach(a=>{const g=grp(a);G[g]=G[g]||[0,0];G[g][1]++;if(p[a])G[g][0]++;});
  return SECS.filter(x=>G[x[0]]).map(x=>({ic:x[1],en:x[2],ar:x[3],done:G[x[0]][0],total:G[x[0]][1]}));}
const RT={grammar:'القواعد',pronunciation:'النطق',fluency:'الطلاقة',accuracy:'الدقة',accent:'الأكسنت'};
const unitCls=u=>u.ok?'ok':u.t?'bad':u.pct>0?'mid':'';
const spkTxt=sp=>sp?(Math.round(sp.best*10)/10)+'/10':'—';
function strip(s,n){const d=(s.act&&s.act.days)||{};let h='';for(let i=n-1;i>=0;i--){const k=dk(Date.now()-i*DAY),v=k in d?d[k]:-1;const c=v<0?'':v<300?'l1':v<1200?'l2':v<2700?'l3':'l4';
  h+=`<i class="${c}" title="${k}${v>=0?' · '+fmtMin(Math.round(v/60)):''}"></i>`;}return `<div class="dstrip">${h}</div>`;}
async function load(fresh){if(!fresh&&DS&&Date.now()-DT<120000)return DS;DS=(await API.students()).filter(s=>(s.email||'').toLowerCase()!==ADMIN);DT=Date.now();return DS;}

async function vDash(sub){
  if(!isAdmin())return go('home');
  app.innerHTML=topBar('admin')+`<main class="adm dsh"><div class="pad" style="text-align:center">⏳ Loading…</div></main>`;
  let S=[];try{S=await load(sub==='fresh');}catch(e){$('.dsh').innerHTML=`<div class="card pad ar">⚠️ مش قادر أقرا بيانات الطلاب: ${esc(e.message||e)}</div>`;return;}
  if(sub&&sub!=='fresh'){const s=S.find(x=>x.uid===sub);if(s)return vStudent(s);}
  const ids=LVLS().map(l=>l.id).filter(id=>PACKS[id]);if(!ids.includes(D.lv))D.lv=ids[0];
  const per=id=>S.filter(s=>inLevel(s,id));
  const old=LVL;useLevel(D.lv);
  try{
  let rows=per(D.lv).map(s=>Object.assign({s,away:awayDays(s),d30:daysIn(s,30),m7:minsIn(s,7),m30:minsIn(s,30),talk:talkDays(s,D.lv),exp:lvState(s,D.lv).expired},lvStats(s)));
  const q=D.q.trim().toLowerCase();
  const all=rows.length,today=rows.filter(r=>r.away<1).length,week=rows.filter(r=>r.away<7).length,away=rows.filter(r=>r.away>=3&&r.away<9999).length,never=rows.filter(r=>r.away===9999).length;
  const avg=all?Math.round(rows.reduce((a,r)=>a+r.all,0)/all):0;
  const F={all:()=>true,today:r=>r.away<1,week:r=>r.away<7,away:r=>r.away>=3&&r.away<9999,never:r=>r.away===9999,exp:r=>r.exp};
  rows=rows.filter(F[D.f]||F.all).filter(r=>!q||(r.s.name||'').toLowerCase().includes(q)||(r.s.email||'').toLowerCase().includes(q));
  const SO={last:(a,b)=>a.away-b.away||b.m7-a.m7,lazy:(a,b)=>b.away-a.away,prog:(a,b)=>b.all-a.all||b.passed-a.passed,time:(a,b)=>b.m30-a.m30,name:(a,b)=>(a.s.name||'').localeCompare(b.s.name||'')};
  rows.sort(SO[D.sort]||SO.last);
  const L1=LV(D.lv);
  $('.dsh').innerHTML=`<div class="hero" style="min-height:0;padding:22px"><div class="tx" style="max-width:72%"><span class="lv">📊 Student Tracking</span><h1 style="font-size:28px">متابعة الطلاب</h1>
     <p class="ar">كل طالب: عمل إيه في كل يونت، درجات اختبار اليونت واختبار السبيكنج، وبيدخل التطبيق قد إيه.</p>
     <div class="stats3"><div class="stat"><b>${all}</b><small>Students</small></div><div class="stat"><b>${today}</b><small>Today</small></div><div class="stat"><b>${week}</b><small>This week</small></div><div class="stat"><b>${avg}%</b><small>Avg progress</small></div></div></div><img class="ch" src="${L1.ch}" alt="" style="width:140px"></div>
   <div class="dlv">${ids.map(id=>`<button class="${id===D.lv?'on':''}" data-dlv="${id}">${LV(id).code} <small>${per(id).length}</small></button>`).join('')}</div>
   <div class="drow"><input class="inp" id="dq" placeholder="🔎 ابحث بالاسم أو الجيميل…" value="${esc(D.q)}">
     <select class="inp" id="dsort">${[['last','آخر دخول'],['lazy','الأقل دخول'],['prog','الأعلى تقدم'],['time','الأكتر وقت (30 يوم)'],['name','الاسم']].map(o=>`<option value="${o[0]}" ${D.sort===o[0]?'selected':''}>ترتيب: ${o[1]}</option>`).join('')}</select></div>
   <div class="tabsx dfl">${[['all','الكل',all],['today','دخلوا النهارده',today],['week','الأسبوع ده',week],['away','غايبين 3+ أيام',away],['never','لسه مدخلوش',never],['exp','اشتراك منتهي',per(D.lv).filter(s=>lvState(s,D.lv).expired).length]].map(t=>`<button class="${D.f===t[0]?'on':''}" data-df="${t[0]}">${t[1]} (${t[2]})</button>`).join('')}</div>
   <div class="dlist">${rows.length?rows.map(r=>{const s=r.s;return `<div class="dstu card"><button class="dhit" data-dst="${esc(s.uid)}">
      <div class="dtop"><span class="avatar">${esc((s.name||'?').trim().charAt(0).toUpperCase())}</span><div class="dnm"><b>${esc(s.name||'(بدون اسم)')}</b><small dir="ltr">${esc(s.email||'')}</small></div>
       <span class="dlast ${r.away<1?'g':r.away<3?'':r.away<9999?'r':'n'}">🕒 ${ago(lastSeen(s))}</span></div>
      <div class="dbar"><i style="width:${r.all}%"></i><b>${r.all}%</b></div>
      <div class="dunits">${r.units.map(u=>`<span class="du ${unitCls(u)}" title="Unit ${u.n}: ${u.pct}%">U${u.n}<small>${u.t?u.t.best+'%':u.pct+'%'}</small>${u.sp?'<em>🎙️'+spkTxt(u.sp)+'</em>':''}</span>`).join('')}</div>
      <div class="dmeta ar"><span>✅ ${r.passed}/${r.units.length} يونت</span><span>🎙️ ${r.spkDone}${r.spkAll?'/'+r.spkAll:''} سبيكنج</span><span>📅 ${r.d30}/30 يوم</span><span>⏱️ ${fmtMin(r.m30)} (30 يوم)</span>${r.talk!=null?`<span>🗣️ Let's Talk ${r.talk}/30</span>`:''}${r.fin?`<span>🎓 ${r.fin.best}%</span>`:''}${r.exp?'<span class="r">⌛ الاشتراك خلص</span>':''}</div></button>${lvPills(s)}</div>`;}).join('')
     :`<div class="card pad ar" style="color:var(--mut);text-align:center">مفيش طلاب هنا.</div>`}</div>
   <div class="row" style="justify-content:center;margin:16px 0;gap:8px;flex-wrap:wrap"><button class="btn b-soft" id="dre">🔄 تحديث</button><button class="btn b-soft" id="dcsv">⬇️ Excel (CSV)</button><a class="btn b-soft" href="#admin">👨‍🏫 الطلاب والاشتراكات</a></div>
   <div class="ar dnote">الألوان: <span class="du ok">U</span> نجح في اختبار اليونت · <span class="du bad">U</span> امتحن ومنجحش · <span class="du mid">U</span> شغال فيها · <span class="du">U</span> لسه مبدأش. الوقت بيتحسب بس وهو فاتح التطبيق وبيستخدمه.</div>`;
  const csvRows=rows.map(r=>[r.s.name||'',r.s.email||'',L1.code,lastSeen(r.s)?new Date(lastSeen(r.s)).toLocaleString('en-GB'):'',r.d30,r.m30,r.all+'%',r.passed+'/'+r.units.length,...r.units.map(u=>u.t?u.t.best+'%':''),...r.units.map(u=>u.sp?u.sp.best:''),r.talk==null?'':r.talk,r.fin?r.fin.best+'%':'']);
  $('#dcsv').onclick=()=>{const head=['Name','Email','Level','Last active','Days active (30)','Minutes (30 days)','Progress','Units passed',...UNIT_LIST.map(n=>'U'+n+' test'),...UNIT_LIST.map(n=>'U'+n+' speaking /10'),"Let's Talk days",'Final test'];
    const c=v=>{v=String(v);if(/^[=+\-@\t\r]/.test(v))v="'"+v;return '"'+v.replace(/"/g,'""')+'"';};
    const blob=new Blob(['\ufeff'+[head,...csvRows].map(r=>r.map(c).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'});
    const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='lingo-planet-'+L1.code.replace(/\W+/g,'')+'-'+dk(Date.now())+'.csv';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},1000);};
  }finally{useLevel(old);}
  $$('[data-dlv]').forEach(b=>b.onclick=()=>{D.lv=b.dataset.dlv;vDash();});
  $$('[data-df]').forEach(b=>b.onclick=()=>{D.f=b.dataset.df;vDash();});
  $('#dsort').onchange=e=>{D.sort=e.target.value;vDash();};
  const qi=$('#dq');qi.oninput=()=>{D.q=qi.value;clearTimeout(qi._t);qi._t=setTimeout(()=>{const pos=qi.selectionStart;vDash().then(()=>{const n=$('#dq');if(n){n.focus();n.setSelectionRange(pos,pos);}});},300);};
  $$('[data-dst]').forEach(b=>b.onclick=()=>go('tracking/'+b.dataset.dst));
  $$('[data-op]').forEach(b=>b.onclick=()=>{const s=S.find(x=>x.uid===b.dataset.op);if(s)lvSheet(s,async()=>{const y=scrollY;await vDash();scrollTo(0,y);});});
  $('#dre').onclick=()=>vDash('fresh');
}

function vStudent(s){
  const ids=LVLS().map(l=>l.id).filter(id=>PACKS[id]&&inLevel(s,id));
  const lv=ids.includes(D.lv)?D.lv:(ids[0]||D.lv);
  const a=s.act||{};const t=lastSeen(s);
  let body='';
  withLevel(lv,()=>{const r=lvStats(s),L1=LV(lv),st=lvState(s,lv),tk=talkDays(s,lv);
    body=`<div class="dlv">${ids.map(id=>`<button class="${id===lv?'on':''}" data-slv="${id}">${LV(id).code}</button>`).join('')}</div>
    <div class="card pad"><div class="sub">${L1.ic} ${L1.code} · ${L1.ar} <small>${st.expired?'⌛ الاشتراك خلص':st.until?'لحد '+fmtD(st.until):st.legacy?'قديم':'مفتوح'}</small></div>
     <div class="dbar big"><i style="width:${r.all}%"></i><b>${r.all}%</b></div>
     <div class="dmeta ar"><span>✅ نجح في ${r.passed} من ${r.units.length} يونت</span><span>📝 امتحن ${r.tests} اختبار يونت</span><span>🎙️ ${r.spkDone}${r.spkAll?' من '+r.spkAll:''} اختبار سبيكنج</span>${tk!=null?`<span>🗣️ Let's Talk: ${tk} من 30 يوم</span>`:''}<span>🎓 الاختبار النهائي: ${r.fin?r.fin.best+'% (آخر مرة '+r.fin.last+'%)':'لسه'}</span></div></div>
    <div class="dunitc">${r.units.map(u=>{const secs=secsOf(s,u.n);return `<div class="card du2 ${unitCls(u)}"><div class="duh"><b>Unit ${u.n}</b><small>${esc((UNITS[u.n].title||'').replace(/<[^>]*>/g,''))}</small><span>${u.pct}%</span></div>
      <div class="dtest"><div><small>📝 اختبار اليونت</small>${u.t?`<b class="${u.ok?'g':'r'}">${u.t.best}%</b><em>آخر مرة ${u.t.last}% · ${fmtD(u.t.date)} · النجاح ${u.pass}%</em>`:'<b class="n">لسه</b>'}</div>
       <div><small>🎙️ اختبار السبيكنج</small>${u.sp?`<b>${spkTxt(u.sp)}</b><em>آخر مرة ${Math.round(u.sp.last*10)/10} · ${esc(u.sp.level||'')} · ${u.sp.tries||1} محاولة · ${fmtD(u.sp.date)}</em>${u.sp.ratings?`<em>${Object.keys(u.sp.ratings).map(k=>esc(RT[k]||k)+' '+esc(u.sp.ratings[k])).join(' · ')}</em>`:''}`:`<b class="n">${u.spk?'لسه':'مش متاح لسه'}</b>`}</div></div>
      <div class="dsecs">${secs.map(x=>`<span class="${x.done===x.total?'ok':x.done?'mid':''}" title="${x.en}">${x.ic} ${x.ar} <small>${x.done}/${x.total}</small></span>`).join('')}</div></div>`;}).join('')}</div>
    ${lvState(s,'grammar').on&&window.GRAMMAR?`<div class="card pad"><div class="sub">📘 كورس الجرامر</div>${GRAMMAR.adminRow(s)}</div>`:''}
    ${window.ACCENT&&ACCENT.any(s)?`<div class="card pad"><div class="sub">🎙️ كورس الأكسنت</div>${ACCENT.adminRow(s)}</div>`:''}`;});
  $('.dsh').innerHTML=`<div class="card pad dhead"><span class="avatar">${esc((s.name||'?').trim().charAt(0).toUpperCase())}</span><div style="flex:1;min-width:0"><h2 class="fred" style="margin:0">${esc(s.name||'(بدون اسم)')}</h2><small dir="ltr">${esc(s.email||'')}${s.gmail&&s.gmail!==s.email?' · '+esc(s.gmail):''}</small>
      <div class="ar" style="font-size:13px;color:var(--mut)">اتسجل ${s.created?fmtD(s.created):'—'}${s.status==='rejected'?' · ⛔ موقوف':''}</div></div><button class="btn b-soft" onclick="go('tracking')">← رجوع</button></div>
    <div class="card pad"><div class="sub">🔑 الليفلز والكورسات المفتوحة له</div>${lvPills(s)}</div>
    <div class="card pad"><div class="sub">📱 استخدام التطبيق</div>
     <div class="dkpi"><div><b>${ago(t)}</b><small>آخر دخول</small></div><div><b>${daysIn(s,7)}/7</b><small>أيام الأسبوع ده</small></div><div><b>${daysIn(s,30)}/30</b><small>أيام آخر شهر</small></div><div><b>${fmtMin(minsIn(s,7))}</b><small>وقت آخر 7 أيام</small></div><div><b>${fmtMin(Math.round((a.sec||0)/60))}</b><small>الوقت كله</small></div><div><b>${a.n||0}</b><small>مرات الدخول</small></div></div>
     <div class="ar" style="font-size:13px;color:var(--mut);margin:8px 0 4px">آخر 30 يوم (كل مربع يوم، الأغمق = وقت أكتر):</div>${strip(s,30)}
     ${a.first?`<div class="ar" style="font-size:13px;color:var(--mut);margin-top:6px">أول مرة اتحسب فيها دخوله: ${fmtD(a.first)}${a.lvl&&LV(a.lvl)?' · آخر حاجة كان فيها: '+LV(a.lvl).code+(a.u?' Unit '+a.u:''):''}</div>`:`<div class="ar" style="font-size:13px;color:var(--mut);margin-top:6px">لسه مفيش استخدام متسجل. حساب وقت الاستخدام بدأ يوم 17/12/2026، فاللي قبل كده مش محسوب.</div>`}</div>
    ${ids.length?body:'<div class="card pad ar" style="color:var(--mut)">الطالب ده مفيش له ليفل مفتوح.</div>'}`;
  $('.dsh [data-op]').onclick=()=>lvSheet(s,()=>vStudent(s));
  $$('[data-slv]').forEach(b=>b.onclick=()=>{D.lv=b.dataset.slv;vStudent(s);});
  scrollTo(0,0);
}
window.vDash=vDash;window.dashStu=uid=>(DS||[]).find(x=>x.uid===uid);
})();
