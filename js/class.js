/* Class activities for teachers (never shown to students): Warm up, Speaking time, Speaking games.
   The activities live in class/ and open full screen over the app. */
window.CLASS=(()=>{
  const ALL=[1,2,3,4,5,6,7],UNITS_ON={a1p:ALL,a2:ALL,a2p:ALL,b1:ALL,b1p:ALL,b2:ALL,b2p:ALL,c1:ALL};
  const MODES={twarm:'warm',ttalk:'talk',tgames:'games'};
  const CONV={a1p:4,a2:4,a2p:4,b1:4,b1p:4,b2:4,b2p:4,c1:4}; // conversation session: level -> the unit it comes after
  let back='';
  const el=()=>document.getElementById('classFrame');
  return {
    has:(lv,n)=>(UNITS_ON[lv]||[]).includes(n),
    is:m=>!!MODES[m],
    nav(N){ // Warm up first; Speaking time and Speaking games in the place of the old Speaking icon
      const i=N.findIndex(x=>x[0]==='talk');
      N.splice(i<0?N.length:i,i<0?0:1,['ttalk','Speaking time','وقت الكلام','speech_balloon',1],['tgames','Speaking games','ألعاب الكلام','game_die',1]);
      N.unshift(['twarm','Warm up','تسخين','sunrise',1]);
    },
    conv:lv=>CONV[lv]||0,
    card:(lv,href)=>`<a class="ucard open uconv" href="${href}"><div class="ucov"><svg viewBox="0 0 100 100" aria-hidden="true">${Array.from({length:8},(_,i)=>{const a=i*Math.PI/4,b=a+Math.PI/4,p=t=>(50+44*Math.sin(t)).toFixed(1)+' '+(50-44*Math.cos(t)).toFixed(1);return `<path d="M50 50L${p(a)}A44 44 0 0 1 ${p(b)}Z" fill="${['#1D940D','#FBA204','#0C6115','#A1DC03'][i%4]}" stroke="#fff" stroke-width="2"/>`;}).join('')}<circle cx="50" cy="50" r="13" fill="#fff"/></svg></div><em class="utch">Teacher</em><div class="num">AFTER UNIT ${CONV[lv]}</div><h3>Conversation session</h3><div class="ar">سيشن المحادثة</div><div class="pc">60 min</div></a>`,
    view(unit,mode,to){back=to;this.off();
      const f=document.createElement('iframe');f.id='classFrame';f.title='Class activities';f.allow='autoplay; fullscreen';f.allowFullscreen=true;
      f.style.cssText='position:fixed;inset:0;width:100%;height:100%;border:0;z-index:900;background:#f3f9ec';
      f.src='class/index.html?u='+unit+(mode?'&m='+MODES[mode]:'');
      document.body.append(f);document.documentElement.style.overflow='hidden';f.onload=()=>f.contentWindow&&f.contentWindow.focus();},
    off(){const f=el();if(f)f.remove();document.documentElement.style.overflow='';},
    close(){location.hash=back;}
  };
})();
