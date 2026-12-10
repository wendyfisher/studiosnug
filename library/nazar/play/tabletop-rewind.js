/* Presentation only; the existing native button still owns the real rewind. */
(()=>{'use strict';
 const button=document.getElementById('easier'),digits=document.getElementById('rewindDigits'),level=document.getElementById('lvl');
 if(!button||!digits||!level)return;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let revision=0,running=false,timer;
 const current=()=>Number(level.textContent.match(/\d+/)?.[0])||1;
 const image=new Image();image.onerror=()=>button.closest('.rewind-peripheral').setAttribute('data-image-failed','');image.src='/assets/materials/nazar-photo/devices/rewind-1987/approved-compact-reference.png';
 const show=(n,tick=false)=>{digits.textContent=String(n);digits.style.fontSize=String(n).length>3?'0.75em':'';digits.removeAttribute('data-tick');if(tick){void digits.offsetWidth;digits.setAttribute('data-tick','')}};
 function clack(i){try{if(data.mute||!audio||audio.state!=='running')return;const t=audio.currentTime,o=audio.createOscillator(),g=audio.createGain();o.type='triangle';o.frequency.setValueAtTime(180-i*9,t);o.frequency.exponentialRampToValueAtTime(65,t+.035);g.gain.setValueAtTime(.045,t);g.gain.exponentialRampToValueAtTime(.0001,t+.045);o.connect(g);g.connect(audio.destination);o.start(t);o.stop(t+.05)}catch{}}
 function animate(from,to){const token=++revision;clearTimeout(timer);running=true;button.setAttribute('data-rewinding','');show(from);let n=from;const next=()=>{if(token!==revision)return;n--;show(n,!reduced.matches);clack(from-n);if(n>to){timer=setTimeout(next,115)}else{timer=setTimeout(()=>{if(token!==revision)return;running=false;button.removeAttribute('data-rewinding');show(current())},150)}};if(reduced.matches){show(to);clack(1);running=false;button.removeAttribute('data-rewinding');return}timer=setTimeout(next,65)}
 button.addEventListener('click',()=>{const from=current();queueMicrotask(()=>{const to=current();if(to<from)animate(from,to)})},true);
 new MutationObserver(()=>{if(!running)show(current())}).observe(level,{childList:true,characterData:true,subtree:true});
 show(current());
})();
