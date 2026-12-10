/* Shared ambient clock: 60 active minutes from dawn to night, four to dawn. */
(()=>{'use strict';
 const root=document.documentElement,key='studio-snug:urdu-environment-clock:v1';
 const reduced=matchMedia('(prefers-reduced-motion: reduce)'),forced=matchMedia('(forced-colors: active)');
 const light=document.createElement('div');light.id='scene-window-light';light.setAttribute('aria-hidden','true');document.body.prepend(light);
 let elapsed=0,last=performance.now(),active=false;try{elapsed=Math.max(0,Number(localStorage.getItem(key))||0)%3840}catch{}
 const stops=[[0,.85,.85,.52,150,175,210,.18,.88],[480,1.15,.83,.62,235,198,164,.23,1.06],[1200,1.35,.78,.65,200,224,232,.27,1.1],[2100,1.15,.92,.63,240,197,129,.18,1.02],[2700,.85,1,.53,145,140,190,.12,.94],[3600,.48,.85,.56,47,61,98,.03,.79],[3840,.85,.85,.52,150,175,210,.18,.88]];
 const save=()=>{try{localStorage.setItem(key,String(elapsed))}catch{}};
 const isActive=()=>!document.hidden&&document.getElementById('action')?.textContent.trim()==='Pause'&&!document.querySelector('main')?.hidden;
 function size(){const w=document.documentElement.clientWidth,h=innerHeight,s=Math.max(w/1672,h/941);Object.assign(light.style,{width:1672*s+'px',height:941*s+'px',left:(w-1672*s)/2+'px',top:(h-941*s)/2+'px'});}
 function render(){const end=stops.findIndex(s=>s[0]>elapsed),b=stops[end<1?1:end],a=stops[end<1?0:end-1],f=(elapsed-a[0])/(b[0]-a[0]),v=i=>a[i]+(b[i]-a[i])*f;
 const set=(k,x)=>root.style.setProperty(k,String(x));set('--room-brightness',v(1));set('--room-saturation',v(2));set('--room-opacity',v(3));set('--window-tint','rgb('+[4,5,6].map(i=>Math.round(v(i))).join(',')+')');set('--window-opacity',forced.matches?0:v(7));set('--cassette-light',forced.matches?1:v(8));set('--glass-reflect',elapsed>2600?'#ffc98b':'#c3d9ef');set('--glass-strength',.07+.09*(1-v(7)));root.dataset.environmentMinute=(elapsed/60).toFixed(2);}
 function tick(){const now=performance.now();if(active&&isActive())elapsed=(elapsed+Math.min(2,(now-last)/1000))%3840;last=now;active=isActive();if(!reduced.matches)render();}
 size();render();setInterval(tick,250);setInterval(save,10000);window.addEventListener('resize',size,{passive:true});window.addEventListener('pagehide',save);document.addEventListener('visibilitychange',()=>{last=performance.now();active=isActive();save()});})();
