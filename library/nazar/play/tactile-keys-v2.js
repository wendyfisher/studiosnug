/* One input path for the illustrated keys and the live answer buttons. */
(function(root){
'use strict';
function bind({choices,keys,canAnswer,getRound,onAnswer,getAudio,isMuted=()=>false,doc=document,win=window}){
 const held=new Set(), pointers=new Map(), pending=new Map(), active=[new Set(),new Set()];
 const all=choices.concat(keys), side=b=>all.indexOf(b)%2, since=[0,0], springs=[null,null];
 function sync(){keys.forEach((b,i)=>b.setAttribute('aria-disabled',String(choices[i].disabled)));}
 function visual(i,down){[choices[i],keys[i]].forEach(b=>b.toggleAttribute('data-tactile-down',down));}
 function sound(i,release){
  let ac;try{ac=getAudio();}catch{return;} if(!ac||isMuted())return;
  function play(){
   if(ac.state!=='running')return;
   try{
    const t=ac.currentTime, len=release?.033:.058, hz=(i===0?155:192)*(release?1.65:1);
    const gain=ac.createGain(), osc=ac.createOscillator();
    osc.type='triangle';osc.frequency.setValueAtTime(hz,t);osc.frequency.exponentialRampToValueAtTime(hz*.62,t+len);
    gain.gain.setValueAtTime(.0001,t);gain.gain.exponentialRampToValueAtTime(release?.035:.095,t+.003);gain.gain.exponentialRampToValueAtTime(.0001,t+len);
    osc.connect(gain);gain.connect(ac.destination);osc.start(t);osc.stop(t+len+.006);
    const n=ac.createBuffer(1,Math.max(1,Math.round(ac.sampleRate*len)),ac.sampleRate),d=n.getChannelData(0);
    let seed=i?2389:1471;for(let j=0;j<d.length;j++){seed=(seed*16807)%2147483647;d[j]=(seed/1073741823.5-1)*Math.exp(-j/(ac.sampleRate*(release?.004:.007)));}
    const src=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();src.buffer=n;f.type='bandpass';f.frequency.value=(release?2600:1750)+(i?310:0);f.Q.value=.85;g.gain.value=release?.08:.18;
    src.connect(f);f.connect(g);g.connect(ac.destination);src.start(t);
   }catch{/* Sound must never block a round. */}
  }
  if(ac.state==='running')play();else if(ac.state==='suspended'||ac.state==='interrupted'){try{Promise.resolve(ac.resume()).then(play).catch(()=>{});}catch{}}
 }
 function press(i,id){if(active[i].has(id))return;const first=!active[i].size;active[i].add(id);if(first){if(springs[i]!=null)win.clearTimeout(springs[i]);since[i]=Date.now();visual(i,true);root.NazarPresence?.press();sound(i,false);}}
 function release(i,id){if(!active[i].delete(id)||active[i].size)return;sound(i,true);const delay=Math.max(0,65-(Date.now()-since[i]));if(springs[i]!=null)win.clearTimeout(springs[i]);springs[i]=win.setTimeout(()=>{springs[i]=null;if(!active[i].size)visual(i,false);},delay);}
 function pulse(i){const id=Symbol();press(i,id);win.setTimeout(()=>release(i,id),85);}
 function clear(){for(const [i,s] of active.entries())for(const id of [...s])release(i,id);held.clear();pointers.clear();pending.clear();}
 function editable(e){return e.target?.closest?.('input,textarea,select,[contenteditable]:not([contenteditable="false"])');}
 function keySide(e){const k=String(e.key||'').toLowerCase();return k==='f'?0:k==='j'?1:-1;}
 doc.addEventListener('keydown',e=>{
  const i=keySide(e);if(i<0||e.ctrlKey||e.altKey||e.metaKey||e.isComposing||editable(e))return;
  if(e.repeat||held.has(i)){if(canAnswer())e.preventDefault();return;}
  held.add(i);if(!canAnswer())return;e.preventDefault();
  press(i,'key');onAnswer(i);sync();
 });
 doc.addEventListener('keyup',e=>{const i=keySide(e);if(i>=0){held.delete(i);release(i,'key');}});
 for(const b of all){
  b.addEventListener('pointerdown',e=>{
   if(e.button!==0||e.isPrimary===false||!canAnswer()||b.disabled||pointers.has(e.pointerId))return;
   const i=side(b),id='pointer:'+e.pointerId;pending.delete(b);pointers.set(e.pointerId,{b,i,id,round:getRound()});press(i,id);
  });
  b.addEventListener('click',e=>{
   const i=side(b),p=pending.get(b);pending.delete(b);
   if(!canAnswer()||b.disabled)return;
   if(e.detail!==0){if(!p||p.cancelled||p.round!==getRound())return;}
   else if(!p||p.cancelled||p.round!==getRound())pulse(i);
   onAnswer(i);sync();
  });
 }
 function finish(e,cancelled){
  const p=pointers.get(e.pointerId);if(!p)return;
  pointers.delete(e.pointerId);release(p.i,p.id);
  if(!cancelled&&doc.elementFromPoint&&Number.isFinite(e.clientX)&&Number.isFinite(e.clientY)){
   const at=doc.elementFromPoint(e.clientX,e.clientY);cancelled=!at||!p.b.contains(at);
  }
  pending.set(p.b,{round:p.round,cancelled});
  win.setTimeout(()=>{const old=pending.get(p.b);if(old?.round===p.round)pending.delete(p.b);},650);
 }
 win.addEventListener('pointerup',e=>finish(e,false));win.addEventListener('pointercancel',e=>finish(e,true));
 win.addEventListener('blur',clear);doc.addEventListener('visibilitychange',()=>{if(doc.hidden)clear();});
 if(typeof MutationObserver==='function'){const observer=new MutationObserver(sync);choices.forEach(b=>observer.observe(b,{attributes:true,attributeFilter:['disabled']}));}
 sync();return {sync,clear};
}
root.NazarTactile={bind};
})(typeof window==='undefined'?globalThis:window);
