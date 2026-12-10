/* Mug steam: continuously renewed procedural strands, no prerecorded loop. */
(() => {
 'use strict';
 const canvas=document.getElementById('mug-steam');
 if(!canvas||!canvas.getContext||!window.matchMedia)return;
 const ctx=canvas.getContext('2d');if(!ctx)return;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)'),forced=matchMedia('(forced-colors: active)');
 const W=1672,H=941,box={x:214,y:227,w:198,h:234},rim={x:313,y:455};
 const rand=(a,b)=>a+(b-a)*Math.random(),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
 let strands=[],frame=0,last=0,scale=1,dpr=1,spawnIn=0,visible=false;
 function make(age=0){return {age,life:rand(4.7,8.2),x:rand(-31,29),rise:rand(20,29),drift:rand(-6,7),curl:rand(5,15),phase:rand(0,Math.PI*2),rate:rand(.55,1.25),width:rand(1.7,3.6),alpha:rand(.14,.28),length:rand(.9,1.65)};}
 function resize(){
   const vw=document.documentElement.clientWidth,vh=window.innerHeight;
   scale=Math.max(vw/W,vh/H);dpr=Math.min(window.devicePixelRatio||1,1.5);
   const left=(vw-W*scale)/2+box.x*scale,top=(vh-H*scale)/2+box.y*scale;
   const rw=box.w*scale,rh=box.h*scale;
   canvas.style.left=left+'px';canvas.style.top=top+'px';canvas.style.width=rw+'px';canvas.style.height=rh+'px';
   canvas.width=Math.max(1,Math.round(rw*dpr));canvas.height=Math.max(1,Math.round(rh*dpr));
   const x=left+(rim.x-box.x)*scale;
   visible=x>5&&x<vw-5&&top+rh>0&&top<vh;
 }
 function clear(){ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,canvas.width,canvas.height);}
 function point(p,t){
   const q=Math.max(0,t),bend=Math.min(1,q/2.7);
   return [rim.x-box.x+p.x+p.drift*q+bend*p.curl*(Math.sin(p.phase+q*p.rate)+.33*Math.sin(p.phase*.71+q*1.97)),rim.y-box.y-q*p.rise];
 }
 function draw(dt){
   clear();if(!visible)return;
   spawnIn-=dt;
   if(spawnIn<=0){if(strands.length<14)strands.push(make());spawnIn=rand(.42,.87);}
   ctx.setTransform(scale*dpr,0,0,scale*dpr,0,0);
   ctx.lineCap='round';ctx.lineJoin='round';
   for(const p of strands){
     p.age+=dt;const age=p.age;
     const fade=Math.min(1,age/.45)*Math.pow(Math.max(0,1-age/p.life),1.35);
     const tail=Math.max(0,age-p.length),len=age-tail;
     if(len<=.02||fade<=0)continue;
     // Segmented tapered curves approximate the softness and uneven density
     // of condensation. A diffuse halo and finer warm-lit core share a path.
     const segments=20;
     for(let i=0;i<segments;i++){
       const u=i/segments,v=(i+1)/segments;
       const a=point(p,tail+len*u),b=point(p,tail+len*v);
       const envelope=Math.pow(Math.sin(Math.PI*(u+v)/2),.8);
       const alpha=p.alpha*fade*envelope;
       const width=p.width*(.65+age*.19)*(.65+u*.6);
       ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);
       ctx.lineWidth=width*2.6;ctx.strokeStyle='rgba(234,196,150,'+(alpha*.19)+')';ctx.stroke();
       ctx.lineWidth=width;ctx.strokeStyle='rgba(255,235,204,'+(alpha*.76)+')';ctx.stroke();
     }
   }
   strands=strands.filter(p=>p.age<p.life);
 }
 const allowed=()=>!document.hidden&&!reduced.matches&&!forced.matches;
 function tick(now){if(!allowed()){frame=0;return;}if(!last||now-last>=32){draw(last?Math.min(.08,(now-last)/1000):0);last=now;}frame=requestAnimationFrame(tick);}
 function sync(){
   if(frame)cancelAnimationFrame(frame);frame=0;last=0;
   if(!allowed()){clear();return;}
   resize();
   if(!strands.length){strands=Array.from({length:8},()=>make(rand(.35,4.2)));}
   draw(0);frame=requestAnimationFrame(tick);
 }
 window.addEventListener('resize',sync,{passive:true});
 document.addEventListener('visibilitychange',sync);
 for(const q of [reduced,forced]){if(q.addEventListener)q.addEventListener('change',sync);else if(q.addListener)q.addListener(sync);}
 sync();
})();
