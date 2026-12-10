/* Mug steam: continuous advected vapor density, no particle strokes. */
(() => {
 'use strict';
 const canvas=document.getElementById('mug-steam');
 if(!canvas||!canvas.getContext||!window.matchMedia)return;
 const ctx=canvas.getContext('2d');if(!ctx)return;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)'),forced=matchMedia('(forced-colors: active)');
 const W=1672,H=941,box={x:214,y:227,w:198,h:234},rim={x:313,y:455};
 const rand=(a,b)=>a+(b-a)*Math.random(),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
 let frame=0,last=0,scale=1,dpr=1,visible=false;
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
 // Advected continuous density field, not discrete moving strokes.
 const fog=document.createElement('canvas');fog.width=100;fog.height=118;
 const fc=fog.getContext('2d');const pixels=fc.createImageData(fog.width,fog.height);
 let time=0;
 const smooth=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)};
 function draw(dt){
   clear();if(!visible)return;time+=dt;
   const w=fog.width,h=fog.height,d=pixels.data;
   for(let j=0;j<h;j++){
     const y=(h-1-j)/(h-1),a=time-y*6.7;
     const envelope=smooth(0,.09,y)*(1-smooth(.35,1,y));
     const bend=y*(.18*Math.sin(a*.8+y*4)+.11*Math.sin(a*1.3-y*7));
     const width=.055+.24*y;
     for(let i=0;i<w;i++){
       const x=i/(w-1)-.5;
       const u=(x-bend)/width;
       const warp=.24*Math.sin(u*4+y*21-a*1.3)+.13*Math.sin(u*9-y*33+a*.9);
       const core=Math.exp(-2.4*(u+warp)*(u+warp));
       const veil=Math.exp(-.8*(u-.27*Math.sin(a+y*9))**2);
       const turbulence=.56+.23*Math.sin(u*5+y*16-a*.6)+.14*Math.sin(u*11-y*28+a*1.2);
       const alpha=envelope*(core*.16+veil*.045)*Math.max(.1,turbulence);
       const k=(j*w+i)*4;d[k]=247;d[k+1]=237;d[k+2]=220;d[k+3]=Math.round(255*alpha);
     }
   }
   fc.putImageData(pixels,0,0);
   ctx.setTransform(scale*dpr,0,0,scale*dpr,0,0);
   ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
   ctx.drawImage(fog,0,0,box.w,rim.y-box.y);
 }
 const allowed=()=>!document.hidden&&!reduced.matches&&!forced.matches;
 function tick(now){if(!allowed()){frame=0;return;}if(!last||now-last>=32){draw(last?Math.min(.08,(now-last)/1000):0);last=now;}frame=requestAnimationFrame(tick);}
 function sync(){
   if(frame)cancelAnimationFrame(frame);frame=0;last=0;
   if(!allowed()){clear();return;}
   resize();
   draw(0);frame=requestAnimationFrame(tick);
 }
 window.addEventListener('resize',sync,{passive:true});
 document.addEventListener('visibilitychange',sync);
 for(const q of [reduced,forced]){if(q.addEventListener)q.addEventListener('change',sync);else if(q.addListener)q.addListener(sync);}
 sync();
})();
