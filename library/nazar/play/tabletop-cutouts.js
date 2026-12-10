(function(){
'use strict';
// Approved pony has its own independent loader in alpha-props.js. No older lookalike fallback.
// Registered silhouettes, cut inside stray source backdrop without touching the original bytes.
function trace(img,path){if(!img)return;function apply(){if(document.documentElement.dataset.alphaProps==="ready")return;if(!img.naturalWidth||img.dataset.alphaCleaned)return;try{const c=document.createElement('canvas');c.width=img.naturalWidth;c.height=img.naturalHeight;const x=c.getContext('2d');x.drawImage(img,0,0);const m=document.createElement('canvas');m.width=c.width;m.height=c.height;const z=m.getContext('2d');z.fill(new Path2D(path));x.globalCompositeOperation='destination-in';x.drawImage(m,0,0);img.dataset.alphaCleaned='';img.src=c.toDataURL('image/png');}catch(e){console.warn('Cutout fallback',e);}}if(img.complete)apply();else img.addEventListener('load',apply,{once:true});}
trace(document.querySelector('#guessingPatch img'),'M 77 148 Q 99 114 159 91 Q 239 36 303 21 Q 345 10 411 16 Q 518 15 575 62 Q 628 111 650 191 Q 672 263 657 329 Q 676 402 626 451 Q 575 481 445 478 Q 350 493 229 476 Q 133 470 91 440 Q 76 416 91 371 L 103 327 Q 61 293 62 232 Q 54 186 77 148 Z');
trace(document.querySelector('.cassette-photo img'),'M 16 96 Q 24 68 51 66 L 605 9 Q 639 6 663 24 L 856 237 Q 892 271 894 315 Q 895 377 855 414 Q 826 440 779 447 L 164 529 Q 121 536 96 506 Q 71 467 54 411 L 10 162 Q 3 124 16 96 Z');
// Rewind: preserve the original printed lettering and photograph within the traced alpha silhouette.
const rewind=new Image();
rewind.onload=()=>{if(document.documentElement.dataset.alphaProps==="ready")return;try{
 const c=document.createElement('canvas');c.width=570;c.height=410;const x=c.getContext('2d');
 x.beginPath();x.moveTo(78,25);x.bezierCurveTo(88,9,110,1,147,3);x.lineTo(496,45);x.bezierCurveTo(520,48,533,60,539,83);x.bezierCurveTo(548,112,560,174,562,221);x.bezierCurveTo(564,257,549,280,531,310);x.lineTo(498,386);x.bezierCurveTo(488,400,473,405,449,403);x.lineTo(49,347);x.bezierCurveTo(16,341,3,329,4,300);x.bezierCurveTo(3,276,12,248,19,224);x.lineTo(78,25);x.closePath();x.clip();
 x.drawImage(rewind,770,505,570,410,0,0,570,410);
 const el=document.querySelector('.rewind-photo');el.style.backgroundImage='url("'+c.toDataURL('image/png')+'")';document.querySelector('.rewind-peripheral').dataset.cutoutReady='';
}catch(e){console.warn('Rewind contour fallback',e);}};
rewind.src='/assets/materials/nazar-photo/devices/rewind-1987/approved-compact-reference.png';
})();
