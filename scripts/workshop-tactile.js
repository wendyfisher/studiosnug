/* Pointer-only reactions for decorative artwork without changing its hit testing.
   Native links continue to receive pointer and keyboard input normally. */
(() => {
 const page=document.querySelector('body.workbench-home');
 if(!page)return;
 const enabled=matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference) and (forced-colors:none)');
 const selector='.vertical-jelly-knife,.floating-educational-title,.garland-under-banner,.caper-prop,.footer-maker,.fortune-cookie-scatter img,.biscuit-theft-trail>svg';
 let active=null,rest=null,queued=false,point=null;
 const clear=()=>{if(active)active.classList.remove('snug-reacting');active=null;rest=null;};
 const contains=(r,x,y)=>x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom;
 function update(){
   queued=false;
   if(!enabled.matches||!point){clear();return;}
   const {x,y}=point;
   // Prioritize real links. Never make a decoration intercept the menu.
   if(document.elementFromPoint(x,y)?.closest('a,button,input')){clear();return;}
   if(active&&active.isConnected&&rest&&contains(rest,x,y))return;
   clear();
   let best=null,area=Infinity,rect=null;
   for(const el of page.querySelectorAll(selector)){
     if(el.closest('[hidden],.tableau-calibration')||!el.getClientRects().length)continue;
     const b=el.getBoundingClientRect(),a=b.width*b.height;
     if(a>0&&a<area&&contains(b,x,y)){best=el;area=a;rect=b;}
   }
   if(best){active=best;rest=rect;best.classList.add('snug-reacting');}
 }
 function schedule(){if(!queued){queued=true;requestAnimationFrame(update)}}
 page.addEventListener('pointermove',e=>{if(e.pointerType==='touch'||!enabled.matches)return;point={x:e.clientX,y:e.clientY};schedule();},{passive:true});
 page.addEventListener('pointerleave',()=>{point=null;clear();},{passive:true});
 window.addEventListener('scroll',()=>{point=null;clear();},{passive:true});
 enabled.addEventListener('change',clear);
})();
