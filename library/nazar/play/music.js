/* Independent soundtrack controller. Never changes game progress or round timing. */
(() => {
 'use strict';
 const toggle=document.getElementById('musicToggle'), slider=document.getElementById('musicVolume'), percent=document.getElementById('musicPercent');
 const key='studio-snug:urdu-music:v1';
 const clamp=v=>Math.max(0,Math.min(1,v));
 let preferences={enabled:true,volume:.55};
 try{const p=JSON.parse(localStorage.getItem(key));if(p&&typeof p.enabled==='boolean'&&Number.isFinite(p.volume))preferences={enabled:p.enabled,volume:clamp(p.volume)}}catch{}
 let stream=null, engaged=false, pending=null, fault=false, pageAway=false;
 const wanted=()=>engaged&&preferences.enabled&&!document.hidden&&!pageAway;
 const save=()=>{try{localStorage.setItem(key,JSON.stringify(preferences))}catch{}};
 function render(){
   toggle.querySelector('.rabbit-toggle-text').textContent=preferences.enabled?'Music on':'Music off';
   const panel=toggle.closest('.rabbit-apparatus');panel.dataset.music=preferences.enabled?'on':'off';panel.dataset.playing=String(Boolean(stream?.running&&wanted()));
   toggle.setAttribute('aria-pressed',String(preferences.enabled));
   slider.value=String(Math.round(preferences.volume*100));percent.textContent=slider.value+'%';
   toggle.setAttribute('aria-label',preferences.enabled?'Turn music off':'Turn music on');
   toggle.title=preferences.enabled?'Turn music off':'Turn music on';
   slider.setAttribute('aria-valuetext',slider.value+'%');
 }
 // A single asynchronous start at a time. If the desired state changes during
 // unlock, reconcile again on completion rather than leaking another context.
 function reconcile(){
   render();
   if(!wanted()){
     if(stream?.running)stream.pause();
     render();return;
   }
   if(pending||stream?.running)return;
   if(typeof window.CozyStream!=='function'){fault=true;render();return}
   try{
     if(!stream)stream=new window.CozyStream();
     stream.setVolume(preferences.volume);
     pending=stream.start().then(()=>{
       fault=!stream.running&&wanted();
       if(!wanted()&&stream.running)stream.pause();
     }).catch(err=>{fault=true;console.warn('Optional soundtrack unavailable',err)}).finally(()=>{
       pending=null;render();
       // A rapid off/on during an in-flight start may cancel its generation.
       // Retry only a cancelled start, not a platform error.
       if(wanted()&&!fault&&!stream.running)reconcile();
     });
   }catch(err){fault=true;render();console.warn('Optional soundtrack unavailable',err)}
 }
 function engage(){engaged=true;fault=false;reconcile()}
 // Start only from trusted user gestures; the existing round logic runs independently.
 document.getElementById('action').addEventListener('click',()=>{if(!engaged||fault)engage()});
 document.getElementById('easier').addEventListener('click',()=>{if(!engaged||fault)engage()});
 toggle.addEventListener('click',()=>{
   if(fault&&preferences.enabled){engage();return}
   preferences.enabled=!preferences.enabled;engaged=true;fault=false;save();reconcile();
 });
 slider.addEventListener('input',()=>{preferences.volume=clamp(Number(slider.value)/100);stream?.setVolume(preferences.volume);save();render()});
 document.addEventListener('visibilitychange',reconcile);
 window.addEventListener('pagehide',()=>{pageAway=true;reconcile()});
 window.addEventListener('pageshow',()=>{pageAway=false;reconcile()});
 // Minimal diagnostics for integration tests; no access to learning data.
 window.urduMusic={get stream(){return stream},get enabled(){return preferences.enabled},get volume(){return preferences.volume},get engaged(){return engaged},get fault(){return fault}};
 render();
})();
