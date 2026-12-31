/* ===== Lingo Planet · app usage tracking =====
   Saved on the student's own account (Firestore rules already let a student update only his own doc):
   students/{uid}.act = {first, last, n: sessions, sec: active seconds, days: {'YYYY-MM-DD': active seconds}, lvl, u}
   - a "session" starts when the app is opened after 30+ minutes away
   - active time counts only while the page is visible and the student touched/typed/scrolled in the last 2 minutes (or a video/audio is playing)
   - written once when a session starts, then at most every 4 minutes, and when the app goes to the background
   - only the last 90 days are kept in days. Admins/teachers are not tracked. */
(function(){
const GAP=30*60e3, FLUSH=4*60e3, TICK=15e3, IDLE=2*60e3, KEEP=90;
let acc=0, tick=0, lastIn=Date.now(), lastFlush=0, sid=null, busy=false;
const dk=t=>{const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');};
const me=()=>{try{return USER&&PROFILE&&PROFILE.uid===USER.uid&&!isAdmin()&&!isTeacher()?PROFILE:null;}catch(e){return null;}};
/* a YouTube player lives in a frame we can't look into: after the student taps it, count up to 10 minutes while it keeps the focus */
let frameAt=0;addEventListener('blur',()=>setTimeout(()=>{const a=document.activeElement;if(a&&a.tagName==='IFRAME')frameAt=Date.now();},0));
const inFrame=()=>{const a=document.activeElement;return !!a&&a.tagName==='IFRAME'&&Date.now()-frameAt<10*60e3;};
const playing=()=>inFrame()||[...document.querySelectorAll('video,audio')].some(m=>!m.paused&&!m.ended);
['pointerdown','keydown','scroll','touchstart','wheel'].forEach(ev=>addEventListener(ev,()=>{lastIn=Date.now();},{passive:true,capture:true}));
function write(a){
  if(ONLINE&&fdb&&USER) return fdb.collection('students').doc(USER.uid).update({act:a}).catch(e=>console.warn('track',e));
  if(L.students[USER.uid]){L.students[USER.uid].act=a;lsave();}
  return Promise.resolve();
}
function flush(force){
  const P=me();if(!P||busy)return;const now=Date.now();
  const a=Object.assign({},P.act||{});a.days=Object.assign({},a.days||{});
  const newSession=sid!==USER.uid||!a.last||now-a.last>GAP;
  if(!newSession&&!force&&acc<1000)return;
  if(newSession){a.n=(a.n||0)+1;sid=USER.uid;}
  const s=Math.round(acc/1000);acc=0;
  a.first=a.first||now;a.last=now;a.sec=(a.sec||0)+s;
  const d=dk(now);a.days[d]=(a.days[d]||0)+s;
  const ks=Object.keys(a.days).sort();ks.slice(0,Math.max(0,ks.length-KEEP)).forEach(k=>delete a.days[k]);
  try{a.lvl=typeof LVL!=='undefined'?LVL:'';a.u=typeof CUR!=='undefined'&&CUR||0;}catch(e){}
  P.act=a;lastFlush=now;busy=true;Promise.resolve(write(a)).finally(()=>{busy=false;});
}
function step(){
  const now=Date.now(),dt=Math.min(now-(tick||now),TICK*2);tick=now;
  const P=me();if(!P){sid=null;return;}
  if(sid!==USER.uid||(P.act&&now-(P.act.last||0)>GAP)){acc=0;return flush(true);}   /* new session */
  if(document.visibilityState==='visible'&&(now-lastIn<IDLE||playing()))acc+=dt;
  if(now-lastFlush>=FLUSH)flush();
}
setInterval(step,TICK);setTimeout(step,3000);
addEventListener('hashchange',()=>setTimeout(step,500));
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'){step();flush(true);}else{tick=Date.now();lastIn=Date.now();step();}});
addEventListener('pagehide',()=>{step();flush(true);});
window.LP_TRACK={flush:()=>flush(true),step,dk};
})();
