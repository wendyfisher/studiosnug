(()=>{'use strict';
const b=document.body,r=document.documentElement,stage=document.getElementById('deviceStage'),main=document.querySelector('main');
if(!stage||!main)return;const c=document.createElement('canvas');c.id='player-presence';c.setAttribute('aria-hidden','true');const x=c.getContext('2d');if(!x)return;b.insertBefore(c,main);b.classList.add('presence-ready');
const reduced=matchMedia('(prefers-reduced-motion: reduce)'),forced=matchMedia('(forced-colors: active)'),wide=matchMedia('(min-width:700px)');
const clamp=(v,a,z)=>Math.min(z,Math.max(a,v)),mix=(a,z,t)=>a+(z-a)*t;
let w,h,dpr,frame=0,last=0,lastInput=performance.now(),next=lastInput+10000,gesture=null,perkAt=-1e9,impactAt=-1e9,idle=0,job;
const lights=[[0,.14,3.5,-.10,.90],[8,.14,3,-.16,1.04],[20,.11,4.5,-.08,.82],[35,.20,2.2,-.28,1.22],[45,.17,3,-.22,1.06],[60,.22,1.7,-.19,.78],[64,.14,3.5,-.10,.90]];
function light(m){m=((Number(m)||0)%64+64)%64;const i=lights.findIndex(p=>p[0]>m),a=lights[i-1],z=lights[i],t=(m-a[0])/(z[0]-a[0]);return a.slice(1).map((v,j)=>mix(v,z[j+1],t));}
function note(){lastInput=performance.now();}
function press(){note();if(reduced.matches||forced.matches||document.hidden||!wide.matches)return;impactAt=performance.now();clearTimeout(job);b.removeAttribute('data-table-impact');void b.offsetWidth;b.setAttribute('data-table-impact','');job=setTimeout(()=>b.removeAttribute('data-table-impact'),180);}
function perk(){if(!reduced.matches&&!forced.matches&&!document.hidden)perkAt=performance.now();}
window.NazarPresence={press,perk};
document.addEventListener('pointerdown',note,{passive:true});document.addEventListener('keydown',e=>{if(!e.repeat)note();},{passive:true});
document.addEventListener('click',e=>{const q=e.target.closest?.('#action,#guessingStart,#easier,#musicToggle');if(q&&!q.disabled)press();},true);
function ellipse(a,z,rx,ry){x.beginPath();x.ellipse(a,z,rx,ry,0,0,Math.PI*2);x.fill();}
function fur(a,z,dx,dy){x.beginPath();x.moveTo(a,z);x.quadraticCurveTo(a+dx*.4+1,z+dy*.4,a+dx,z+dy);x.stroke();}
function ear(a,z,rot,s,side){x.save();x.translate(a,z);x.rotate(rot);x.scale(1,s);x.beginPath();x.moveTo(-13,9);x.bezierCurveTo(-23,-28,-18,-99,-5,-116);x.bezierCurveTo(4,-128,17,-116,20,-95);x.bezierCurveTo(24,-60,19,-18,13,9);x.closePath();x.fill();fur(-17,-66,-6,-9);fur(18,-80,7,-12);fur(-8,-115,-4,-8);fur(side*17,-42,side*7,-5);x.restore();}
function clear(){x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,c.width,c.height);}
function render(now,immediate=false){if(!immediate&&now-last<50)return;const dt=last?Math.min(.15,(now-last)/1000):0;last=now;clear();
if(forced.matches||!wide.matches||main.hidden||document.hidden||!w||!h)return;
const still=reduced.matches,rect=stage.getBoundingClientRect(),s=clamp(rect.width/430,.65,2.2),[alpha,blur,offset,len]=light(r.dataset.environmentMinute);
if(!still){idle=mix(idle,clamp((now-lastInput-18000)/22000,0,1),1-Math.exp(-dt*.65));if(now>=next){gesture={start:now,duration:1700+Math.random()*3100,type:Math.floor(Math.random()*5),sign:Math.random()<.5?-1:1};next=now+9000+Math.random()*19000;}}
const g=gesture&&!still?clamp((now-gesture.start)/gesture.duration,0,1):0,p=g>0&&g<1?Math.sin(Math.PI*g)**2:0,type=gesture?.type,sign=gesture?.sign||1,breath=still?0:Math.sin(now/1000*1.15)*.009;
const k=still?0:clamp((now-perkAt)/1000,0,1.8),pe=k>0&&k<1.8?Math.sin(Math.PI*k/1.8)**2:0,t=still?1:clamp((now-impactAt)/165,0,1),j=t<1?Math.sin(t*12)*(1-t)*.65:0;
x.setTransform(dpr,0,0,dpr,0,0);x.save();x.beginPath();x.rect(0,Math.max(h*.52,rect.top+rect.height*.30),w,h);x.clip();x.globalAlpha=alpha;x.filter='blur('+blur+'px)';x.fillStyle=x.strokeStyle='#26170e';x.lineWidth=1.6;x.lineCap='round';
x.translate(rect.left+rect.width*.5+offset*rect.width+(type===3?sign*p*7:0)+j,Math.min(h+40,rect.bottom+55*s)+idle*13*s+(type===4?sign*p*9:0));x.scale(s*(1+breath),s*len*(1+breath+(type===4?p*.035:0)));ellipse(0,12,100,61);
x.save();x.translate(0,-55);x.rotate(type===2?sign*p*.055:0);ellipse(0,0,57,48);fur(-51,-18,-9,-5);fur(52,-16,8,-7);fur(-48,14,-7,3);fur(52,12,8,4);ear(-29,-32,-.22-idle*.13+(type===0?sign*p*.12:0)+pe*.16,1+pe*.07-idle*.035,-1);ear(29,-33,.18+idle*.15+(type===1?sign*p*.13:0)-pe*.13,1+pe*.07-idle*.04,1);x.restore();x.restore();
x.setTransform(dpr,0,0,dpr,0,0);for(const el of [stage.querySelector('.device-screen'),...stage.querySelectorAll('button'),...document.querySelectorAll('.pony-peripheral,.rewind-peripheral,.cassette-player,.practice-actions')]){if(el){const q=el.getBoundingClientRect();x.clearRect(q.left-2,q.top-2,q.width+4,q.height+4);}}
}
function resize(){w=r.clientWidth;h=innerHeight;dpr=Math.min(devicePixelRatio||1,1.5);c.width=Math.max(1,Math.round(w*dpr));c.height=Math.max(1,Math.round(h*dpr));const s=Math.max(w/1672,h/941),pw=clamp(104*s,76,116);r.style.setProperty('--pony-width',pw+'px');r.style.setProperty('--pony-left',clamp((w-1672*s)/2+1340*s-pw/2,0,w-pw-12)+'px');r.style.setProperty('--pony-top',clamp((h-941*s)/2+835*s-pw,0,h-pw-40)+'px');render(performance.now(),true);}
function tick(now){frame=0;if(document.hidden||forced.matches||!wide.matches||reduced.matches)return;render(now);frame=requestAnimationFrame(tick);}
function sync(){if(frame)cancelAnimationFrame(frame);frame=0;resize();if(!document.hidden&&!forced.matches&&wide.matches&&!reduced.matches)frame=requestAnimationFrame(tick);}
window.addEventListener('resize',sync,{passive:true});document.addEventListener('visibilitychange',sync);for(const q of [reduced,forced,wide])q.addEventListener('change',sync);sync();
})();