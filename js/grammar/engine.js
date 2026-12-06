/* ===== Lingo Planet · Intensive Grammar Course engine (route: #grammar) ===== */
(function(){
const GU=window.GRAMMAR_UNITS||{};
const UNIT_INFO=[
 [1,'Building Blocks','حجر الأساس','🧱'],[2,'Be, Have & There','Be و Have و There','🏠'],[3,'Paint with Words','ارسم بالكلمات','🎨'],[4,'The Present World','عالم المضارع','⏰'],
 [5,'Back in Time','رجوع للماضي','⏳'],[6,'Future & Modals','المستقبل والأفعال الناقصة','🔮'],[7,'What If…?','ماذا لو…؟','💭'],[8,'Grammar Masters','أبطال الجرامر','🏆']];
const TOOLS=[['🔤','Irregular Verbs','الأفعال الشاذة بتصريفاتها الـ ٣'],['🧲','Adjectives + Prepositions','الصفات وحروف الجر الثابتة'],['🔗','Verbs + Prepositions','الأفعال وحروف الجر الثابتة'],
 ['🏃','Verbs + -ing','أفعال بعدها ing'],['🎯','Verbs + to','أفعال بعدها to + المصدر'],['🔀','Verbs + both','أفعال بتاخد الاتنين']];
const STATIONS=[['story','📖','Story','القصة'],['learn','💡','Learn It','افهم القاعدة'],['play','🎮','Try It','جرّب بإيدك'],['form','🔍','Form & Uses','التكوين والاستخدام'],
 ['tricks','⭐','Tricks','تكات الجرامر'],['oops','😅','Fix Jack','صلّح لجاك'],['talk','💬','Let\'s Talk','محادثة'],['check','🏆','Lesson Check','تحدي الدرس']];
const TAGC={noun:'#2B7A96',pronoun:'#6550A0',verb:'#E2574C',adjective:'#1F7A43',adverb:'#D18E2F',preposition:'#A04B78',conjunction:'#3E62A8',article:'#7B6340'};
const SPK={L:['Linda','f'],J:['Jack','m'],B:['Boy','m2']};

/* ---------- helpers ---------- */
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const nrm=s=>String(s).toLowerCase().replace(/[’‘]/g,"'").replace(/[.,!?;:"]/g,'').replace(/\s+/g,' ').trim();
const tx=s=>T(String(s).replace(/\[([^\]]+)\]/g,'*$1*')).replace(/_{3,}/g,'<span class="gr-blank">&nbsp;</span>');
const sp=(s,g)=>{try{stopAll();say(String(s).replace(/\[|\]/g,''),{g:g||'f'});}catch(e){}};
const spk=(s,g)=>`<button class="gr-spk" data-say="${esc(String(s).replace(/\*/g,''))}" data-g="${g||'f'}" aria-label="Listen">🔊</button>`;
function gp(){PROFILE.prog=PROFILE.prog||{};return PROFILE.prog.gram=PROFILE.prog.gram||{};}
function save(){try{API.saveProg();}catch(e){}}
function lp(id){const g=gp();return g[id]=g[id]||{st:{}};}
function mark(id,st){const p=lp(id);if(!p.st[st]){p.st[st]=1;save();}refreshTiles();}
function lessonPct(id){const p=(gp()[id]||{st:{}}).st;return Math.round(STATIONS.filter(s=>p[s[0]]).length/STATIONS.length*100);}
function uState(n){return gp()['u'+n]=gp()['u'+n]||{};}
function unitOpen(n){if(!GU[n])return false;if(n===1||(typeof isAdmin==='function'&&isAdmin()))return true;const t=(gp()['u'+(n-1)]||{}).test;return t!=null&&t>=((GU[n-1]||{}).test||{pass:70}).pass;}
function unitPct(n){const u=GU[n];if(!u)return 0;const ps=u.lessons.map(l=>lessonPct(l.id));const s=uState(n);return Math.round((ps.reduce((a,b)=>a+b,0)+(s.fun?100:0)+(s.test!=null?100:0))/(ps.length+2));}
const stars=p=>p>=90?3:p>=70?2:p>0?1:0;
const starStr=n=>'★★★'.slice(0,n)+'☆☆☆'.slice(0,3-n);
function page(html,cls){app.innerHTML=topBar()+`<main class="gr ${cls||''}">${html}</main>`;window.scrollTo(0,0);}
const back=(to,label)=>`<button class="gr-back" onclick="go('${to}')">→ ${label}</button>`;

/* ---------- global taps: speakers ---------- */
document.addEventListener('click',e=>{const b=e.target.closest('.gr [data-say]');if(b){e.preventDefault();e.stopPropagation();sp(b.dataset.say,b.dataset.g);}},true);

/* ================= COURSE HOME ================= */
function vCourse(){
  const nb=(gp().nb||[]).length;
  page(`<section class="gr-hero"><div class="tx"><span class="gr-kick">Grammar Course · From Zero to Hero</span><h1>Grammar <span>Made Fun!</span></h1>
     <p class="ar">كورس الجرامر المكثف: من التأسيس للاحتراف — ٨ وحدات و٣٩ درس، شرح إنجليزي وعربي، ألعاب واختبارات.</p></div>
     <img src="img/chatty.png" alt="Chatty"></section>
   <h2 class="gr-h">🗺️ Units <small class="ar">· الوحدات</small></h2>
   <div class="gr-units">${UNIT_INFO.map(([n,t,ar,ic])=>{const ready=!!GU[n],op=unitOpen(n),p=ready?unitPct(n):0,tb=(gp()['u'+n]||{}).test;
     return `<a class="gr-ucard c${n} ${ready&&op?'on':'off'}" ${ready?`href="#grammar/u${n}"`:''} data-n="${n}"><span class="num">${n}</span><span class="ic">${ic}</span><b>${t}</b><small class="ar">${ar}</small>
      ${ready?(op?`<div class="gr-bar"><i style="width:${p}%"></i></div><small class="pc">${p}%${tb!=null?` · 📝 ${tb}%`:''}</small>`:`<span class="gr-badge">🔒 انجح في اختبار الوحدة اللي قبلها</span>`):`<span class="gr-badge soon">⏳ قريبًا</span>`}</a>`;}).join('')}</div>
   <h2 class="gr-h">🧰 Grammar Toolbox <small class="ar">· صندوق الأدوات</small></h2>
   <div class="gr-tools">${TOOLS.map(t=>`<div class="gr-tool off"><span class="ic">${t[0]}</span><b>${t[1]}</b><small class="ar">${t[2]}</small><span class="gr-badge soon">⏳ قريبًا</span></div>`).join('')}</div>
   <div class="gr-nbrow"><button class="btn b-g" onclick="GRAMMAR.notebook()">📒 كشكول التكات (${nb})</button></div>`);
  $$('.gr-ucard.off[data-n]').forEach(c=>c.onclick=()=>toast(GU[+c.dataset.n]?'🔒 لازم تنجح في اختبار الوحدة اللي قبلها الأول':'⏳ الوحدة دي هتنزل قريب جدًا'));
}

/* ================= UNIT PAGE ================= */
function vUnit(n){
  const u=GU[n];if(!u)return vCourse();
  if(!unitOpen(n)){toast('🔒 لازم تنجح في اختبار الوحدة اللي قبلها الأول');return vCourse();}
  const s=uState(n);
  page(`${back('grammar','كل الوحدات')}
   <section class="gr-uhero c${n}"><span class="num">UNIT ${n}</span><h1>${u.icon} ${u.title}</h1><p class="ar">${u.ar}</p><p class="hk">${esc(u.hook[0])}<br><span class="ar">${u.hook[1]}</span></p>
    <div class="gr-bar w"><i style="width:${unitPct(n)}%"></i></div></section>
   <div class="gr-goals"><b class="ar">🎯 في آخر الوحدة هتقدر:</b><ul class="ar">${u.goals.map(g=>`<li>${g}</li>`).join('')}</ul></div>
   <div class="gr-lessons">${u.lessons.map(l=>{const p=lessonPct(l.id),b=(gp()[l.id]||{}).best;
     return `<a class="gr-lcard" href="#grammar/u${n}/${l.id}"><span class="lid">${l.id}</span><span class="ic">${l.icon}</span><div class="tt"><b>${l.title}</b><small class="ar">${l.ar}</small><div class="gr-bar"><i style="width:${p}%"></i></div></div>
      <div class="st">${b!=null?`<span class="gr-stars">${starStr(stars(b))}</span><small>${b}%</small>`:`<small>${p}%</small>`}</div></a>`;}).join('')}
    <a class="gr-lcard fun" href="#grammar/u${n}/fun"><span class="lid">🎉</span><span class="ic">🎲</span><div class="tt"><b>Fun Zone: ${u.fun.title}</b><small class="ar">لعبة الوحدة</small></div><div class="st">${s.fun?'✅':''}</div></a>
    <a class="gr-lcard test" href="#grammar/u${n}/test"><span class="lid">📝</span><span class="ic">🏁</span><div class="tt"><b>Unit ${n} Review Test</b><small class="ar">اختبار الوحدة — النجاح من ${u.test.pass}% ويفتحلك الوحدة اللي بعدها</small></div><div class="st">${s.test!=null?`<span class="gr-stars">${starStr(stars(s.test))}</span><small>${s.test}%</small>`:''}</div></a>
   </div>`);
}

/* ================= LESSON ================= */
let L=null,LN=0,ST='story';
function vLesson(n,id,st){
  const u=GU[n];const l=u&&u.lessons.find(x=>x.id===id);if(!l)return vUnit(n);
  if(!unitOpen(n))return vCourse();
  L=l;LN=n;ST=st&&STATIONS.some(s=>s[0]===st)?st:(STATIONS.find(s=>!lp(id).st[s[0]])||STATIONS[0])[0];
  page(`${back('grammar/u'+n,'Unit '+n)}
   <section class="gr-lhero c${n}"><span class="lid">${l.id}</span><div><h1>${l.title}</h1><p class="ar">${l.ar}</p></div></section>
   <div class="gr-chatty"><img src="img/chatty.png" alt=""><div class="bub"><b>${T(l.hook[0])}</b>${spk(l.hook[0])}<span class="ar">${l.hook[1]}</span></div></div>
   <nav class="gr-tiles" id="grTiles"></nav><section id="gst" class="gr-st"></section>`);
  refreshTiles();showSt(ST,true);
}
function refreshTiles(){const el=$('#grTiles');if(!el||!L)return;const p=lp(L.id).st;
  el.innerHTML=STATIONS.map(([k,ic,en,ar],i)=>`<button class="gr-tile ${k===ST?'cur':''} ${p[k]?'done':''}" data-st="${k}"><span class="ic">${ic}</span><b>${en}</b><small class="ar">${ar}</small>${p[k]?'<i>✓</i>':''}</button>`).join('');
  el.querySelectorAll('.gr-tile').forEach(b=>b.onclick=()=>showSt(b.dataset.st));}
function nextBtn(k){const i=STATIONS.findIndex(s=>s[0]===k);const nx=STATIONS[i+1];
  return nx?`<div class="gr-next"><button class="btn b-g" data-next="${nx[0]}">التالي: ${nx[1]} ${nx[3]} ←</button></div>`:`<div class="gr-next"><button class="btn b-g" onclick="go('grammar/u${LN}')">رجوع للوحدة ←</button></div>`;}
function showSt(k,first){
  ST=k;refreshTiles();try{stopAll();}catch(e){}
  const box=$('#gst');const s=STATIONS.find(x=>x[0]===k);
  box.innerHTML=`<h2 class="gr-sth"><span>${s[1]}</span> ${s[2]} <small class="ar">· ${s[3]}</small></h2><div id="gbody"></div>`;
  ({story:stStory,learn:stLearn,play:stPlay,form:stForm,tricks:stTricks,oops:stOops,talk:stTalk,check:stCheck})[k]($('#gbody'));
  box.querySelectorAll('[data-next]').forEach(b=>b.onclick=()=>{if(['learn','form'].includes(k))mark(L.id,k);showSt(b.dataset.next);});
  if(!first)box.scrollIntoView({behavior:'smooth',block:'start'});
}
function bindNext(box){box.querySelectorAll('[data-next]').forEach(b=>b.onclick=()=>{if(['learn','form'].includes(ST))mark(L.id,ST);showSt(b.dataset.next);});}

/* ---- 1 story ---- */
function stStory(b){const s=L.story;
  b.innerHTML=`<div class="gr-card gr-story"><div class="hd"><b>${esc(s.title)}</b>${spk(s.text.replace(/\*/g,''))}</div><p class="en">${tx(s.text)}</p><p class="ar note">💡 ${s.ar}</p></div>
   <h3 class="gr-h3 ar">🤔 فهمت القصة؟</h3><div id="sq"></div>`;
  miniQuiz($('#sq'),s.qs,()=>{mark(L.id,'story');$('#sq').insertAdjacentHTML('beforeend',nextBtn('story'));bindNext(b);});}

/* ---- 2 learn ---- */
function stLearn(b){const g=L.learn;
  b.innerHTML=g.cards.map((c,i)=>`<div class="gr-card gr-rule"><span class="n">${i+1}</span><p class="en">${tx(c[0])} ${spk(c[0])}</p><p class="ar">${c[1]}</p></div>`).join('')+
   (g.table?`<div class="gr-tbl"><table><thead><tr>${g.table.h.map(h=>`<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${g.table.r.map(r=>`<tr>${r.map(c=>`<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`:'')+nextBtn('learn');}

/* ---- 3 play (widgets) ---- */
function stPlay(b){const w=L.play;
  b.innerHTML=`<div class="gr-card gr-play"><div class="hd"><b>${w.title}</b></div><p class="ar note">${w.ar}</p><div id="gw"></div></div><div id="gwn"></div>`;
  const done=()=>{mark(L.id,'play');$('#gwn').innerHTML=nextBtn('play');bindNext(b);};
  ({tag:wTag,train:wTrain,sort:wSort,switch:wSwitch})[w.type]($('#gw'),w,done);}
function wTag(el,w,done){let i=0,j=0;
  const draw=()=>{const it=w.items[i];const toks=it.s.split(' ');const ask=it.ask[j];
    el.innerHTML=`<div class="gr-prog"><i style="width:${i/w.items.length*100}%"></i></div>
     <div class="gr-ask">${ask?`🔎 Find the <b style="color:${TAGC[ask]}">${w.tags[ask].toUpperCase()}</b>`:'✅ Great! كل كلمة ووظيفتها:'}</div>
     <div class="gr-toks">${toks.map((t,k)=>{const g=it.g[k];const shown=!ask||(el._found||[]).includes(k);return `<button class="gr-tok ${shown&&g?'tg':''}" data-k="${k}" ${shown&&g?`style="--c:${TAGC[g]}"`:''} ${!g?'disabled':''}>${esc(t)}${shown&&g?`<small>${w.tags[g]}</small>`:''}</button>`;}).join('')}</div>
     ${ask?'':`<div class="gr-next"><button class="btn b-lime" id="tgn">${i<w.items.length-1?'الجملة اللي بعدها ←':'خلصت! ✅'}</button></div>`}`;
    el.querySelectorAll('.gr-tok').forEach(btn=>btn.onclick=()=>{if(!ask){sp(toks[+btn.dataset.k]);return;}const k=+btn.dataset.k;
      if(it.g[k]===ask){sfx(true);el._found=(el._found||[]).concat(k);j++;if(j>=it.ask.length){el._found=null;sp(it.s.replace(/ \./,'.'));}draw();}
      else{sfx(false);btn.classList.add('shake');setTimeout(()=>btn.classList.remove('shake'),400);}});
    const n=$('#tgn');if(n)n.onclick=()=>{i++;j=0;el._found=null;if(i<w.items.length)draw();else{el.innerHTML='<div class="gr-win">🕵️ Super detective! خلصت كل الجمل.</div>';done();}};};
  el._found=null;draw();}
function wTrain(el,w,done){let i=0;
  const draw=()=>{const it=w.items[i];let pos=0;const chips=shuf(it.map((c,k)=>k));
    el.innerHTML=`<div class="gr-prog"><i style="width:${i/w.items.length*100}%"></i></div>
     <div class="gr-train">${w.cars.map((c,k)=>`<div class="car" data-c="${k}"><span class="lb">${c}</span><span class="v"></span></div>`).join('')}<span class="eng">🚂</span></div>
     <div class="gr-chips">${chips.map(k=>`<button class="gr-chip" data-k="${k}">${esc(it[k][0])}</button>`).join('')}</div><div id="trm"></div>`;
    el.querySelectorAll('.gr-chip').forEach(btn=>btn.onclick=()=>{const k=+btn.dataset.k;
      if(it[k][1]===w.cars[pos]){sfx(true);const car=el.querySelector(`.car[data-c="${pos}"]`);car.classList.add('in');car.querySelector('.v').textContent=it[k][0];btn.remove();pos++;
        if(pos===w.cars.length){const sen=it.map(c=>c[0]).join(' ')+'.';sp(sen);$('#trm').innerHTML=`<div class="gr-win">${T(sen)} ${spk(sen)}</div><div class="gr-next"><button class="btn b-lime" id="trn">${i<w.items.length-1?'القطر اللي بعده ←':'خلصت! ✅'}</button></div>`;
          $('#trn').onclick=()=>{i++;if(i<w.items.length)draw();else{el.innerHTML='<div class="gr-win">🚂 All aboard! كل القطورات مشيت صح.</div>';done();}};}}
      else{sfx(false);btn.classList.add('shake');setTimeout(()=>btn.classList.remove('shake'),400);toast('الجزء ده مش مكانه دلوقتي — دوّر على الـ '+w.cars[pos]);}});};
  draw();}
function wSort(el,w,done){const items=shuf(w.items);let i=0;const got={};w.bins.forEach(b=>got[b[0]]=[]);
  const draw=()=>{const it=items[i];
    el.innerHTML=`<div class="gr-prog"><i style="width:${i/items.length*100}%"></i></div>
     ${it?`<div class="gr-sortw"><button class="gr-word" data-say="${esc(it[0])}" data-g="f">${esc(it[0])} 🔊</button></div>`:'<div class="gr-win">🎉 Perfect sorting!</div>'}
     <div class="gr-bins">${w.bins.map(b=>`<button class="gr-bin" data-b="${b[0]}" ${it?'':'disabled'}><b>${b[1]}</b><small class="ar">${b[2]}</small><div class="ws">${got[b[0]].map(x=>`<span>${esc(x)}</span>`).join('')}</div></button>`).join('')}</div>`;
    if(it)sp(it[0]);
    el.querySelectorAll('.gr-bin').forEach(btn=>btn.onclick=()=>{if(btn.dataset.b===it[1]){sfx(true);got[it[1]].push(it[0]);i++;draw();if(i>=items.length)done();}
      else{sfx(false);btn.classList.add('shake');setTimeout(()=>btn.classList.remove('shake'),400);}});};
  draw();}
function wSwitch(el,w,done){const seen=new Set();
  const draw=r=>{el.innerHTML=`<div class="gr-chips">${w.rows.map((x,k)=>`<button class="gr-chip ${k===r?'on':''}" data-r="${k}">${x[0]}</button>`).join('')}</div>
    ${r==null?'<p class="ar note" style="text-align:center">👆 اختار ضمير</p>':`<div class="gr-forms">${w.cols.map((c,k)=>`<div class="f f${k}"><small>${c}</small><b>${w.rows[r][k]}</b></div>`).join('')}</div>
     <div class="gr-card gr-rule"><p class="en">${T(w.rows[r][5])} ${spk(w.rows[r][5])}</p></div>`}`;
    el.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{const k=+b.dataset.r;seen.add(k);draw(k);sp(w.rows[k][5]);if(seen.size===4)done();});};
  draw(null);}

/* ---- 4 form & uses ---- */
function stForm(b){
  b.innerHTML=`<h3 class="gr-h3">🧩 Form in Detail <small class="ar">· التكوين بالتفصيل</small></h3>${L.form.map(f=>`<div class="gr-card gr-rule"><p class="en">${tx(f[0])}</p><p class="ar">${f[1]}</p></div>`).join('')}
   <h3 class="gr-h3">📌 Uses <small class="ar">· الاستخدامات</small></h3><div class="gr-uses">${L.uses.map((u,i)=>`<div class="gr-use"><span class="n">${i+1}</span><b>${esc(u.t)}</b><p class="ar">${u.ar}</p>${u.ex.map(e=>`<div class="ex">• ${T(e)} ${spk(e)}</div>`).join('')}</div>`).join('')}</div>
   <h3 class="gr-h3">💬 Examples <small class="ar">· أمثلة</small></h3><div class="gr-card">${L.examples.map(e=>`<div class="gr-exr"><div class="en">${T(e[0])} ${spk(e[0])}</div><div class="ar">${e[1]}</div></div>`).join('')}</div>
   <h3 class="gr-h3">⚠️ Don't Confuse! <small class="ar">· متلخبطش بين</small></h3>${L.confuse.map(c=>`<div class="gr-vs"><div>${T(c[0])}</div><span>VS</span><div>${T(c[1])}</div><p class="ar">${c[2]}</p></div>`).join('')}
   <details class="gr-more"><summary>🚀 Going Further (B2+) <small class="ar">· للمستوى المتقدم</small></summary>${L.further.map(f=>`<div class="gr-rule"><p class="en">${tx(f[0])}</p><p class="ar">${f[1]}</p></div>`).join('')}</details>`+nextBtn('form');}

/* ---- 5 tricks ---- */
function stTricks(b){const flipped=new Set();
  b.innerHTML=`<p class="ar note">👆 دوس على الكارت عشان تقلبه — والتكة بتتحفظ أوتوماتيك في 📒 كشكول التكات بتاعك.</p>
   <div class="gr-flips">${L.tricks.map((t,i)=>`<button class="gr-flip" data-i="${i}"><div class="fr"><span>⭐</span><p>${tx(t[0])}</p><small class="ar">اقلب الكارت ↻</small></div><div class="bk ar"><span>💡</span><p>${t[1]}</p></div></button>`).join('')}</div><div id="tkn"></div>`;
  b.querySelectorAll('.gr-flip').forEach(c=>c.onclick=()=>{c.classList.toggle('on');const i=+c.dataset.i;if(!flipped.has(i)){flipped.add(i);sfx(true);
    const g=gp();g.nb=g.nb||[];const key=L.id+':'+i;if(!g.nb.includes(key)){g.nb.push(key);save();}
    if(flipped.size===L.tricks.length){mark(L.id,'tricks');$('#tkn').innerHTML=`<div class="gr-win">📒 اتحفظوا في الكشكول!</div>`+nextBtn('tricks');bindNext(b);}}});}

/* ---- 6 oops ---- */
function stOops(b){let i=0;
  const draw=()=>{const o=L.oops[i];
    b.innerHTML=`<div class="gr-prog"><i style="width:${i/L.oops.length*100}%"></i></div>
     <div class="gr-chat"><div class="msg J"><span class="who">Jack 🤪</span><p class="wrong">${esc(o.w)}</p>${spk(o.w,'m')}</div></div>
     <p class="ar note">جاك غلط! اختار الجملة الصح عشان تصلّحله:</p><div class="gr-opts" id="oo"></div><div id="ores"></div>`;
    sp(o.w,'m');
    const opts=shuf(o.o.map((x,k)=>k));$('#oo').innerHTML=opts.map(k=>`<button class="gr-opt" data-k="${k}">${esc(o.o[k])}</button>`).join('');
    b.querySelectorAll('.gr-opt').forEach(btn=>btn.onclick=()=>{const k=+btn.dataset.k;if(k===o.a){sfx(true);btn.classList.add('ok');b.querySelectorAll('.gr-opt').forEach(x=>x.disabled=true);
        $('#ores').innerHTML=`<div class="gr-chat"><div class="msg L"><span class="who">Linda 👩‍🏫</span><p>✓ ${esc(o.o[o.a])}</p>${spk(o.o[o.a],'f')}<small class="ar">${o.ar}</small></div></div>
         <div class="gr-next"><button class="btn b-lime" id="on">${i<L.oops.length-1?'غلطة جاك اللي بعدها ←':'خلصت! ✅'}</button></div>`;sp(o.o[o.a],'f');
        $('#on').onclick=()=>{i++;if(i<L.oops.length)draw();else{mark(L.id,'oops');b.innerHTML='<div class="gr-win">😅 Thanks! جاك اتعلم منك النهارده.</div>'+nextBtn('oops');bindNext(b);}};}
      else{sfx(false);btn.classList.add('bad');btn.disabled=true;}});};
  draw();}

/* ---- 7 talk ---- */
function stTalk(b){const t=L.talk;
  b.innerHTML=`<div class="gr-card"><div class="hd"><b>${esc(t.title)}</b><button class="btn b-g sm" id="tplay">▶ شغّل المحادثة</button></div>
   <div class="gr-chat">${t.lines.map((l,i)=>`<div class="msg ${l[0]}" data-i="${i}"><span class="who">${SPK[l[0]][0]}</span><p>${tx(l[1])}</p>${spk(l[1].replace(/\[|\]/g,''),SPK[l[0]][1])}</div>`).join('')}</div>
   <p class="ar note">💡 ركّز على الكلمات الملوّنة — فيها جرامر الدرس.</p></div>
   <div class="gr-card gr-role"><div class="hd"><b>🎭 Your turn: You are Jack!</b></div><p class="ar note">دلوقتي انت جاك — كمّل كلامه بالكلمة الصح.</p><div id="rp"></div></div><div id="tkn2"></div>`;
  $('#tplay').onclick=()=>{let i=0;const run=()=>{$$('.gr-chat .msg').forEach(m=>m.classList.remove('now'));if(i>=t.lines.length)return;const m=b.querySelector(`.msg[data-i="${i}"]`);m.classList.add('now');
    try{stopAll();say(t.lines[i][1].replace(/\[|\]/g,''),{g:SPK[t.lines[i][0]][1],onend:()=>{i++;setTimeout(run,250);}});}catch(e){}};run();};
  const pool=[...new Set(t.lines.flatMap(l=>[...l[1].matchAll(/\[([^\]]+)\]/g)].map(m=>m[1])))];
  const gaps=[];t.lines.forEach((l,i)=>{if(l[0]==='J'){[...l[1].matchAll(/\[([^\]]+)\]/g)].forEach(m=>gaps.push([i,m[1]]));}});
  let g=0;const rp=$('#rp');
  const draw=()=>{if(g>=gaps.length){mark(L.id,'talk');rp.innerHTML='<div class="gr-win">🎭 Great acting! انت جاك أحسن من جاك 😄</div>';$('#tkn2').innerHTML=nextBtn('talk');bindNext(b);return;}
    const [li,ans]=gaps[g];const line=t.lines[li][1];const occ=gaps.slice(0,g).filter(x=>x[0]===li).length;let c=0;
    const shown=esc(line).replace(/\[([^\]]+)\]/g,(m,w)=>{const k=c++;return k<occ?`<b class="hl">${w}</b>`:k===occ?'<span class="gr-blank">?</span>':'<span class="gr-blank">…</span>';});
    const prev=li>0?t.lines[li-1]:null;
    const opts=shuf([ans,...shuf(pool.filter(x=>x!==ans)).slice(0,2)]);
    rp.innerHTML=`${prev?`<div class="gr-chat"><div class="msg ${prev[0]}"><span class="who">${SPK[prev[0]][0]}</span><p>${tx(prev[1])}</p></div></div>`:''}
     <div class="gr-chat"><div class="msg J me"><span class="who">You (Jack)</span><p>${shown}</p></div></div><div class="gr-opts">${opts.map(o=>`<button class="gr-opt" data-o="${esc(o)}">${esc(o)}</button>`).join('')}</div>`;
    rp.querySelectorAll('.gr-opt').forEach(btn=>btn.onclick=()=>{if(btn.dataset.o===ans){sfx(true);sp(line.replace(/\[|\]/g,''),'m');g++;setTimeout(draw,900);}else{sfx(false);btn.classList.add('bad');btn.disabled=true;}});};
  draw();}

/* ---- 8 lesson check ---- */
function pickCheck(q,n){const by={};q.forEach(x=>(by[x.k||'_']=by[x.k||'_']||[]).push(x));const ks=Object.keys(by);let out=[];
  ks.forEach(k=>out.push(...shuf(by[k]).slice(0,2)));const rest=shuf(q.filter(x=>!out.includes(x)));out=out.concat(rest.slice(0,Math.max(0,n-out.length)));return shuf(out).slice(0,n);}
function stCheck(b){const best=lp(L.id).best;
  b.innerHTML=`<div class="gr-start"><div class="big">🏆</div><h3>Lesson ${L.id} Check</h3><p class="ar">١٢ سؤال متنوعين من تدريبات الكتاب — كل مرة أسئلة مختلفة. النجاح من ٧٠٪.</p>${best!=null?`<p>أحسن نتيجة: <b>${best}%</b> <span class="gr-stars">${starStr(stars(best))}</span></p>`:''}<button class="btn b-g" id="cgo">ابدأ التحدي 🚀</button></div>`;
  $('#cgo').onclick=()=>runQuiz(b,pickCheck(L.quiz,12),(sc,tot)=>{const p=Math.round(sc/tot*100);const lpx=lp(L.id);if(lpx.best==null||p>lpx.best)lpx.best=p;if(p>=70)mark(L.id,'check');else save();
    const e=L.end;
    b.innerHTML=resultBox(p,tot,sc,70)+`<div class="gr-card gr-speak"><div class="hd"><b>🗣️ Speaking Challenge <small class="ar">· تحدي الكلام</small></b></div>${L.speak.map(s=>`<p class="en">• ${T(s)} ${spk(s)}</p>`).join('')}<p class="ar note">قولها بصوت عالي لنفسك أو مع صاحبك.</p></div>
     <div class="gr-card gr-end"><b>${e[0]}</b><p class="en">${T(e[1])}</p><p class="ar">${e[2]}</p>${e[3]?`<details><summary class="ar">اعرف الإجابة 👀</summary><b>${esc(e[3])}</b></details>`:''}</div>
     <div class="gr-next"><button class="btn b-soft" id="cagain">🔄 جرّب أسئلة تانية</button><button class="btn b-g" onclick="go('grammar/u${LN}')">رجوع للوحدة ←</button></div>`;
    $('#cagain').onclick=()=>stCheck(b);});}
function resultBox(p,tot,sc,pass){const ok=p>=pass;return `<div class="gr-result ${ok?'ok':'no'}"><div class="gr-stars big">${starStr(stars(p))}</div><b>${p}%</b><span>${sc} / ${tot}</span><p class="ar">${ok?'🎉 برافو! نجحت.':'💪 قربت! راجع الدرس وجرّب تاني — النجاح من '+pass+'٪.'}</p></div>`;}

/* ================= QUIZ RUNNER ================= */
function miniQuiz(el,qs,onDone){let i=0;
  const draw=()=>{if(i>=qs.length){onDone();return;}const host=document.createElement('div');el.appendChild(host);
    renderQ(host,qs[i],ok=>{i++;draw();},true);};
  draw();}
function runQuiz(el,qs,onDone){let i=0,sc=0;
  const draw=()=>{if(i>=qs.length){onDone(sc,qs.length);return;}
    el.innerHTML=`<div class="gr-qtop"><span>${i+1} / ${qs.length}</span><div class="gr-prog"><i style="width:${i/qs.length*100}%"></i></div><span>✅ ${sc}</span></div><div id="qh"></div>`;
    renderQ($('#qh'),qs[i],ok=>{if(ok)sc++;i++;draw();});};
  draw();}
const KLAB={A:'أكمل',B:'رتّب الكلمات',C:'طلّع الغلطة',D:'أعد الكتابة',E:'اختار الإجابة الصح'};
function renderQ(h,q,next,mini){
  const lab=q.t==='fix'?'😅 طلّع الغلطة واختار الجملة الصح':q.t==='order'?'🧩 رتّب الكلمات وكوّن جملة':q.t==='gap'?'✍️ اكتب الإجابة':q.t==='bank'?'👆 اختار الكلمة الصح':(KLAB[q.k]||'اختار الإجابة الصح');
  h.innerHTML=`<div class="gr-q ${mini?'mini':''}"><small class="lab ar">${lab}</small><div class="qq ${q.t==='fix'?'wrong':''}">${tx(q.q||'')}</div><div class="qa"></div><div class="qf"></div></div>`;
  const qa=h.querySelector('.qa'),qf=h.querySelector('.qf');let answered=false;
  const finish=(ok,right)=>{if(answered)return;answered=true;sfx(ok);
    qf.innerHTML=`<div class="gr-fb ${ok?'ok':'no'}"><b>${ok?'✓ صح!':'✗ الإجابة الصح:'}</b>${ok?'':` <span class="en">${esc(right)}</span>`}${q.why?`<p class="ar">${q.why}</p>`:''}</div><div class="gr-next"><button class="btn ${mini?'b-soft':'b-g'}">${mini?'السؤال اللي بعده ←':'التالي ←'}</button></div>`;
    const nb=qf.querySelector('button');nb.onclick=()=>{if(mini){nb.parentNode.remove();}next(ok);};
    if(!mini)nb.focus({preventScroll:true});};
  if(q.t==='mcq'||q.t==='fix'){const ord=shuf(q.o.map((x,k)=>k));
    qa.innerHTML=`<div class="gr-opts">${ord.map(k=>`<button class="gr-opt" data-k="${k}">${esc(q.o[k])}</button>`).join('')}</div>`;
    qa.querySelectorAll('.gr-opt').forEach(b=>b.onclick=()=>{if(answered)return;const k=+b.dataset.k;const ok=k===q.a;b.classList.add(ok?'ok':'bad');if(!ok)qa.querySelector(`[data-k="${q.a}"]`).classList.add('ok');qa.querySelectorAll('.gr-opt').forEach(x=>x.disabled=true);finish(ok,q.o[q.a]);});}
  else if(q.t==='bank'){
    qa.innerHTML=`<div class="gr-chips">${q.bank.map(w=>`<button class="gr-chip" data-w="${esc(w)}">${esc(w)}</button>`).join('')}</div>`;
    qa.querySelectorAll('.gr-chip').forEach(b=>b.onclick=()=>{if(answered)return;const ok=nrm(b.dataset.w)===nrm(q.a);b.classList.add(ok?'ok':'bad');if(!ok)qa.querySelectorAll('.gr-chip').forEach(x=>{if(nrm(x.dataset.w)===nrm(q.a))x.classList.add('ok');});qa.querySelectorAll('.gr-chip').forEach(x=>x.disabled=true);finish(ok,q.a);});}
  else if(q.t==='gap'){
    qa.innerHTML=`<form class="gr-gap"><input class="inp" dir="ltr" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Type here…"><button class="btn b-g">Check ✓</button></form>`;
    const f=qa.querySelector('form'),inp=f.querySelector('input');setTimeout(()=>{try{inp.focus({preventScroll:true});}catch(e){}},50);
    f.onsubmit=e=>{e.preventDefault();if(answered||!inp.value.trim())return;const ok=q.a.some(a=>nrm(a)===nrm(inp.value));inp.classList.add(ok?'ok':'bad');inp.disabled=true;finish(ok,q.a[0]);};}
  else if(q.t==='order'){const words=q.w.split(' / ');const pick=[];const pool=shuf(words.map((w,k)=>k));
    const draw=()=>{qa.innerHTML=`<div class="gr-line">${pick.map((k,p)=>`<button class="gr-chip on" data-p="${p}">${esc(words[k])}</button>`).join('')||'<span class="ph ar">دوس على الكلمات بالترتيب…</span>'}</div>
      <div class="gr-chips">${pool.filter(k=>!pick.includes(k)).map(k=>`<button class="gr-chip" data-k="${k}">${esc(words[k])}</button>`).join('')}</div>
      ${pick.length===words.length?`<div class="gr-next"><button class="btn b-g" id="ochk">Check ✓</button></div>`:''}`;
      if(answered)return;
      qa.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{pick.push(+b.dataset.k);draw();});
      qa.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{pick.splice(+b.dataset.p,1);draw();});
      const c=qa.querySelector('#ochk');if(c)c.onclick=()=>{const s=pick.map(k=>words[k]).join(' ');const ok=nrm(s)===nrm(q.a);answered=false;
        qa.querySelector('.gr-line').classList.add(ok?'ok':'bad');c.remove();qa.querySelectorAll('button').forEach(x=>x.disabled=true);finish(ok,q.a);if(ok)sp(q.a);};};
    draw();}
}

/* ================= FUN ZONE: BINGO ================= */
function vFun(n){const u=GU[n];if(!u||!unitOpen(n))return vCourse();const f=u.fun;
  const marked=new Set([15]);let queue=shuf(f.words),cur=null,taps=0,won=false;
  page(`${back('grammar/u'+n,'Unit '+n)}<section class="gr-lhero c${n}"><span class="lid">🎲</span><div><h1>Fun Zone: ${f.title}</h1><p class="ar">${f.ar}</p></div></section>
   <div class="gr-bcall"><span class="ar">الكلمة:</span><button class="gr-word" id="bw">…</button><button class="btn b-soft sm" id="bskip">تخطّي ⏭</button></div>
   <div class="gr-bingo" id="bg"></div><div id="bres"></div>`);
  const lines=[[0,1,2,3],[4,5,6,7],[8,9,10,11],[12,13,14,15],[0,4,8,12],[1,5,9,13],[2,6,10,14],[3,7,11,15],[0,5,10,15],[3,6,9,12]];
  const draw=()=>{$('#bg').innerHTML=f.cells.map((c,k)=>`<button class="cell ${marked.has(k)?'on':''}" data-k="${k}">${esc(c)}</button>`).join('');
    $$('#bg .cell').forEach(b=>b.onclick=()=>{if(won||!cur)return;const k=+b.dataset.k;taps++;
      if(!marked.has(k)&&cur[1].includes(f.cells[k])){marked.add(k);sfx(true);burstAt(b,'✨');draw();
        if(lines.some(l=>l.every(x=>marked.has(x)))){won=true;uState(n).fun=1;save();
          $('#bres').innerHTML=`<div class="gr-result ok"><div class="big">🎉</div><b>BINGO!</b><p class="ar">برافو! كمّلت خط كامل في ${taps} محاولة.</p></div><div class="gr-next"><button class="btn b-soft" onclick="GRAMMAR.view('u${n}/fun')">🔄 العب تاني</button><button class="btn b-g" onclick="go('grammar/u${n}')">رجوع للوحدة ←</button></div>`;sp('Bingo!');return;}
        call();}
      else{sfx(false);b.classList.add('shake');setTimeout(()=>b.classList.remove('shake'),400);}});};
  const call=()=>{if(!queue.length)queue=shuf(f.words);
    let tries=0;do{cur=queue.shift();if(!queue.length)queue=shuf(f.words);tries++;}while(cur[1].every(c=>marked.has(f.cells.indexOf(c)))&&tries<60);
    $('#bw').textContent=cur[0]+' 🔊';sp(cur[0]);};
  $('#bw').onclick=()=>cur&&sp(cur[0]);$('#bskip').onclick=()=>{if(!won)call();};
  draw();call();}

/* ================= UNIT TEST ================= */
function vTest(n){const u=GU[n];if(!u||!unitOpen(n))return vCourse();const s=uState(n);
  const pool=u.lessons.flatMap(l=>l.quiz);const qs=shuf(u.test.qs.concat(pickCheck(pool,u.test.extra||10)));
  page(`${back('grammar/u'+n,'Unit '+n)}<section class="gr-lhero c${n}"><span class="lid">📝</span><div><h1>Unit ${n} Review Test</h1><p class="ar">اختبار الوحدة</p></div></section><section class="gr-st" id="tb"></section>`);
  const b=$('#tb');
  b.innerHTML=`<div class="gr-start"><div class="big">🏁</div><h3>${qs.length} Questions</h3><p class="ar">أسئلة من كل دروس الوحدة. النجاح من ${u.test.pass}٪ — ولما تنجح الوحدة اللي بعدها تتفتحلك.</p>${s.test!=null?`<p>أحسن نتيجة: <b>${s.test}%</b> <span class="gr-stars">${starStr(stars(s.test))}</span></p>`:''}<button class="btn b-g" id="tgo">ابدأ الاختبار 🚀</button></div>`;
  $('#tgo').onclick=()=>runQuiz(b,qs,(sc,tot)=>{const p=Math.round(sc/tot*100);if(s.test==null||p>s.test)s.test=p;save();
    try{API.addScore('gram-u'+n,p);}catch(e){}
    b.innerHTML=resultBox(p,tot,sc,u.test.pass)+(p>=u.test.pass?`<p class="ar" style="text-align:center;font-weight:800">${GU[n+1]?'🔓 الوحدة '+(n+1)+' اتفتحتلك!':'🔓 الوحدة '+(n+1)+' هتتفتحلك أول ما تنزل.'}</p>`:'')+
     `<div class="gr-next"><button class="btn b-soft" onclick="GRAMMAR.view('u${n}/test')">🔄 اختبار جديد</button><button class="btn b-g" onclick="go('grammar/u${n}')">رجوع للوحدة ←</button></div>`;});}

/* ================= NOTEBOOK ================= */
function notebook(){const nb=gp().nb||[];
  const items=nb.map(k=>{const [id,i]=k.split(':');for(const n in GU){const l=GU[n].lessons.find(x=>x.id===id);if(l&&l.tricks[+i])return [id,l.tricks[+i]];}return null;}).filter(Boolean);
  openModal(`<h2 class="fred" style="margin:0 0 6px;color:var(--g7)">📒 كشكول التكات</h2><p class="ar" style="color:var(--mut);margin:0 0 10px">كل التكات اللي قلبتها في الدروس — راجعها كل يوم ٥ دقايق.</p>
   ${items.length?items.map(([id,t])=>`<div class="gr-nb"><span>${id}</span><p>${tx(t[0])}</p><p class="ar">${t[1]}</p></div>`).join(''):'<p class="ar" style="text-align:center;color:var(--mut)">لسه فاضي — افتح محطة ⭐ Tricks في أي درس.</p>'}`);}

/* ================= ROUTER ================= */
function view(path){path=path||'';const m=path.match(/^u(\d+)(?:\/(.+))?$/);
  if(!m)return vCourse();const n=+m[1],r=m[2]||'';
  if(!r)return vUnit(n);if(r==='fun')return vFun(n);if(r==='test')return vTest(n);
  const lm=r.match(/^([\d.]+)(?:\/(\w+))?$/);if(lm)return vLesson(n,lm[1],lm[2]);return vUnit(n);}
window.GRAMMAR={view,notebook,UNIT_INFO};
})();
