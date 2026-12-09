(function(){
'use strict';
const photo=document.getElementById('devicePhoto'),stage=document.getElementById('deviceStage');
function ready(){if(photo.naturalWidth)stage.classList.add('photo-ready');}
photo.addEventListener('load',ready);if(photo.complete)ready();
document.getElementById('shareGame').addEventListener('click',async()=>{
 const url=document.querySelector('link[rel=canonical]').href,status=document.getElementById('shareStatus');
 try{if(navigator.share){await navigator.share({title:'Urdu Picture Matching Game',url});return;}if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(url);status.textContent='Game link copied.';return;}}catch(e){if(e?.name==='AbortError')return;}
 status.replaceChildren();const input=document.createElement('input');input.value=url;input.readOnly=true;input.setAttribute('aria-label','Game link to copy');status.append(input);input.select();input.focus();
});
})();