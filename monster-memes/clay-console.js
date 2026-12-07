(()=>{"use strict";
const consoleEl=document.querySelector(".charcoal-console");if(!consoleEl)return;
const q=id=>document.getElementById(id);
const art=new Image();art.onload=()=>consoleEl.classList.add("art-ready");art.src="/assets/materials/functional-controls/charcoal-slate-v2-sprite.svg?v=1";
const caption=q("addCaption"),editor=q("caption-editor");
const ready=()=>{if(!q("random").disabled)caption.disabled=false};
new MutationObserver(ready).observe(q("random"),{attributes:true,attributeFilter:["disabled"]});ready();
for(const id of ["random","share","save","addCaption"]){const b=q(id);b.addEventListener("click",()=>{b.classList.remove("clay-press");void b.offsetWidth;b.classList.add("clay-press")},{capture:true});b.addEventListener("animationend",e=>{if(e.target===b)b.classList.remove("clay-press")});}
caption.addEventListener("click",()=>{const open=editor.hidden;editor.hidden=!open;caption.setAttribute("aria-expanded",String(open));if(open)q("top").focus()});
q("top").addEventListener("keydown",e=>{if(e.key==="Escape"){editor.hidden=true;caption.setAttribute("aria-expanded","false");caption.focus()}});
})();