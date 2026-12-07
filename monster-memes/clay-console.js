(()=>{"use strict";
const consoleEl=document.querySelector(".charcoal-console");if(!consoleEl)return;
const q=id=>document.getElementById(id);
const caption=q("addCaption"),editor=q("caption-editor");
const ready=()=>{if(!q("random").disabled)caption.disabled=false};
new MutationObserver(ready).observe(q("random"),{attributes:true,attributeFilter:["disabled"]});ready();
for(const id of ["random","share","save","addCaption"]){const b=q(id),img=b.querySelector("img");
if(img){const art=()=>{if(img.naturalWidth)b.classList.add("art-ready")};img.addEventListener("load",art);if(img.complete)art();}
b.addEventListener("click",()=>{b.classList.remove("clay-press");void b.offsetWidth;b.classList.add("clay-press")},{capture:true});b.addEventListener("animationend",e=>{if(e.target===b)b.classList.remove("clay-press")});}
caption.addEventListener("click",()=>{const open=editor.hidden;editor.hidden=!open;caption.setAttribute("aria-expanded",String(open));if(open)q("top").focus()});
q("top").addEventListener("keydown",e=>{if(e.key==="Escape"){editor.hidden=true;caption.setAttribute("aria-expanded","false");caption.focus()}});
})();