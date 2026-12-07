/* Studio Snug: controlled semantic grammar + bounded, client-side canvas composition.
   Reuses craft.js prop geometry, cast, tactile relief and cached paths. */
(function(root){
'use strict';
const aliases={apple:'apple',seb:'apple',cup:'cup',teacup:'cup',chai:'cup',bowl:'bowl',pyaala:'bowl',milk:'milk',doodh:'milk',book:'book',kitaab:'book',bottle:'bottle',botal:'bottle',key:'key',chaabi:'key',ball:'ball',gend:'ball',rabbit:'rabbit',khargosh:'rabbit',cat:'cat',billi:'cat',dog:'dog',kutta:'dog',chair:'chair',kursi:'chair',flower:'flower',phool:'flower',tree:'tree',darakht:'tree',water:'water',paani:'water',spoon:'spoon',chammach:'spoon',egg:'egg',anda:'egg'};
const colors={red:'red',laal:'red',blue:'blue',neela:'blue',neeli:'blue',green:'green',hara:'green',hari:'green',yellow:'yellow',peela:'yellow',black:'black',kaala:'black',white:'white',safed:'white'};
const moods={study:['#fff0cf','#cdb58c','#49363b'],storm:['#e6d7ed','#9990a5','#342c40'],night:['#d3dce8','#838ca6','#323644'],tender:['#fff0d9','#ce9f9f','#49303a'],strain:['#f5e6c8','#b2a28f','#413139']};
const metaphors=Object.freeze({
 overload:{actor:'librarian',pose:'balance',eyes:'divergent',prop:'cup',lighting:'strain',action:'balance-seven'},
 betrayal:{actor:'jelly',pose:'secretive',eyes:'sideways',prop:'yarn',lighting:'night',action:'cut-seam'},
 bittersweet:{actor:'librarian',pose:'still',eyes:'soft',prop:'amber-tear',lighting:'tender',action:'smile-tear'},
 perseverance:{actor:'pumpkin',pose:'push',eyes:'determined',prop:'brass-tack',lighting:'study',action:'push-ramp'},
 eggshells:{actor:'jam',pose:'tiptoe',eyes:'worried',prop:'eggshell',lighting:'strain',action:'tiptoe-shells'}
});
const examples=Object.freeze(['The red apple.','The rabbit jumps over the teacup.','She was working late while the storm raged outside.','Cognitive overload.']);
const norm=x=>String(x??'').toLowerCase().normalize('NFKC').replace(/[^\p{L}\p{N}\s-]/gu,' ').replace(/\s+/g,' ').trim();
const bp=(tier,concept,fields)=>Object.freeze({tier,concept,...fields});
class ConceptVisualMapper{
 map(input){
  if(input&&typeof input==='object'){
   const concept=norm(input.concept);if(Object.hasOwn(metaphors,concept))return bp(4,concept,metaphors[concept]);
   return this.map([input.subject,input.action,input.concept,input.object,input.context].filter(Boolean).join(' '));
  }
  const s=norm(input);
  const m=[['overload',/\b(cognitive overload|overwhelmed|overload|zehni bojh)\b/],['betrayal',/\b(betrayal|betrayed|dhoka)\b/],['bittersweet',/\b(bittersweet|meethi karwi yaad)\b/],['perseverance',/\b(perseverance|steadfast|sabit qadmi)\b/],['eggshells',/\bwalking on eggshells\b/]].find(x=>x[1].test(s));
  if(m)return bp(4,m[0],metaphors[m[0]]);
  if(/\b(work(?:ing|ed)?|kaam)\b/.test(s)&&/\b(storm|toofaan|toofan)\b/.test(s)&&/\b(late|night|raat)\b/.test(s))return bp(3,'late-work-storm',{actor:'librarian',pose:'slumped',eyes:'tired',prop:'desk',lighting:'storm',action:'work-storm'});
  if(/\b(rabbit|khargosh)\b/.test(s)&&/\b(jump(?:s|ed|ing)?|chhalaang)\b/.test(s)&&/\b(cup|teacup|chai)\b/.test(s)&&/\b(over|oopar)\b/.test(s))return bp(2,'jump-over',{actor:'rabbit',pose:'leap',eyes:'focused',prop:'cup',lighting:'study',action:'jump-over'});
  if(/\b(share|sharing|baant)\b/.test(s)&&/\b(chai|tea)\b/.test(s)&&/\b(two|do|monsters)\b/.test(s))return bp(2,'sharing',{actor:'jam',pose:'offer',eyes:'friendly',prop:'cup',lighting:'tender',action:'share'});
  const words=s.split(' '),nouns=words.filter(w=>Object.hasOwn(aliases,w)),allowed=new Set(['a','an','the','this','is','are','yeh','hai','hain','ek','one','do','two','teen','three','chaar','four',...Object.keys(aliases),...Object.keys(colors)]);
  if(nouns.length===1&&words.every(w=>allowed.has(w)))return bp(1,aliases[nouns[0]],{prop:aliases[nouns[0]],quantity:words.some(w=>['do','two'].includes(w))?2:words.some(w=>['teen','three'].includes(w))?3:words.some(w=>['chaar','four'].includes(w))?4:1,color:words.map(w=>colors[w]).find(Boolean)||null,lighting:'study',action:'object'});
  return bp(0,'unsupported',{reason:'No reviewed visual mapping for this expression.'});
 }
 fromRound(r){
  if(!r||r.study||['combined','night','glass','grow'].includes(r.semantic))return null;
  if(r.icon){const tint=swatches[r.icon],prop=craftIcons[r.icon];if(tint)return bp(1,'colour',{prop:'swatch',tint,quantity:1,lighting:'study',action:'object'});if(!prop)return null;return bp(['stir','pour','read','peel','cut','unlock','walk'].includes(prop)?2:1,prop,{prop,quantity:1,lighting:'study',action:'object'});}
  if(r.item&&Number.isInteger(r.q)&&r.q>=1&&r.q<=4)return bp(1,r.item,{prop:r.item,quantity:r.q,color:r.tint,lighting:'study',action:'object'});
  return null;
 }
}
class CardCompositor{
 constructor(canvas,{cacheSize=12}={}){this.canvas=canvas;this.c=canvas.getContext('2d');this.cache=new Map();this.limit=Math.max(0,Math.min(24,cacheSize|0));this.metrics={ms:0,cached:false};this.style=WOODLAND_VERSION;}
 render(blueprint,{cache=true,grayscale=false}={}){
  if(!blueprint?.tier)return false;
  const start=performance.now(),c=this.c,w=this.canvas.width,h=this.canvas.height,key=JSON.stringify([w,h,blueprint,grayscale]);
  const stamp=typeof WOODLAND_VERSION!=='undefined'?WOODLAND_VERSION:(typeof workshopTile==='function'?workshopTile('paper'):null);if(stamp!==this.stamp){this.cache.clear();this.stamp=stamp;}
  const hit=cache&&this.cache.get(key);
  if(hit){c.clearRect(0,0,w,h);c.drawImage(hit,0,0);this.cache.delete(key);this.cache.set(key,hit);this.metrics={ms:performance.now()-start,cached:true};this.canvas.dataset.artStyle=this.style;return true;}
  const tile=cache&&this.limit?document.createElement('canvas'):null;if(tile){tile.width=w;tile.height=h;}
  const target=tile?tile.getContext('2d'):c,previous=ctx,previousMode=typeof woodlandMode!=='undefined'?woodlandMode:false;ctx=target;target.save();
  try{if(typeof woodlandMode!=='undefined')woodlandMode=true;target.setTransform(w/1200,0,0,h/510,0,0);this.paint(blueprint);}finally{target.restore();ctx=previous;if(typeof woodlandMode!=='undefined')woodlandMode=previousMode;}
  if(grayscale){const im=target.getImageData(0,0,w,h),a=im.data;for(let i=0;i<a.length;i+=4){const v=Math.round(.2126*a[i]+.7152*a[i+1]+.0722*a[i+2]);a[i]=a[i+1]=a[i+2]=v;}target.putImageData(im,0,0);}
  if(tile){c.clearRect(0,0,w,h);c.drawImage(tile,0,0);this.cache.set(key,tile);while(this.cache.size>this.limit)this.cache.delete(this.cache.keys().next().value);}
  this.metrics={ms:performance.now()-start,cached:false};this.canvas.dataset.artStyle=this.style;return true;
 }
 paint(b){
  const c=ctx,p=moods[b.lighting]||moods.study,ink=p[2],accent='#be343f';
  wwBackdrop(c,b.lighting,true);
  const path=(d,fill,stroke=ink,width=5)=>{const v=new Path2D(d);if(fill){c.fillStyle=fill;c.fill(v);}if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.lineCap='round';c.lineJoin='round';c.stroke(v);}};
  const oval=(x,y,rx,ry,fill)=>{c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=fill;c.fill();};
  const shadow=(x,y,r)=>{c.save();c.translate(x,y);c.scale(1,.14);const g=c.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,'#39252c55');g.addColorStop(1,'#39252c00');oval(0,0,r,r,g);c.restore();};
  const prop=(id,x,y,s=1,a=0,tint=wwDefault[id]||'#a75a46')=>{c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);craftObject(id,tint);c.restore();};
  const actorAt=(id,x,y,s=1,a=0,opts={})=>{c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);const expression={divergent:'overwhelmed',tired:'tired',worried:'worried',determined:'determined',focused:'determined',soft:'happy',sideways:'worried'}[b.eyes]||'happy';wwActor(id,0,0,1,{pose:b.pose,expression,gaze:b.eyes==='sideways'?-1:1,...opts});c.restore();};
  const line=(d,col=ink,w=8)=>path(d,null,col,w),arm=d=>line(d,ink,16);
  const eye=(x,y,dir)=>{oval(x,y,12,10,'#f9e9d1');oval(x+dir*5,y,5,6,ink);};
  if(b.action==='object'){
   const n=b.quantity||1,s=n===1?(['apple','cup','bowl','book','ball','swatch','milk','key'].includes(b.prop)?2.05:1.85):n===2?1.55:n===3?1.24:1.05,step=n===2?310:245;
   for(let i=0;i<n;i++){const x=600+(i-(n-1)/2)*step;shadow(x,434,110*s);prop(b.prop,x,260,s,0,b.tint||craftTints[b.color]||wwDefault[b.prop]||'#a85c43');}
  }else if(b.action==='jump-over'){
   shadow(600,434,300);prop('cup',600,370,1.10,0,accent);actorAt(b.actor,600,180,1.19,-.23);line('M345 320Q430 75 550 75 M650 75Q780 78 855 305','#996c55');line('M827 278L855 305L863 264');
  }else if(b.action==='share'){
   shadow(600,430,320);actorAt('jam',430,258,1.6,.07,{gaze:1});actorAt('jelly',770,258,1.6,-.07,{gaze:-1});arm('M490 300Q540 280 573 310M710 300Q660 280 627 310');prop('cup',600,322,.8,0,accent);
  }else if(b.action==='work-storm'){
   c.fillStyle='#56546c';c.fillRect(860,46,225,220);c.strokeStyle=ink;c.lineWidth=13;c.strokeRect(860,46,225,220);line('M972 46V266M860 156H1085');
   for(let j=0;j<8;j++){const x=880+(j%4)*53,y=67+Math.floor(j/4)*100;line('M'+x+' '+y+'l-25 65','#eee5ef',5);}
   line('M1000 57l-48 51h28l-29 43','#ffdd85',7);shadow(545,443,300);actorAt(b.actor,520,239,1.75,.12);
   path('M300 339H810V365H300Z M325 365H348V472H325Z M765 365H788V472H765Z','#795840');path('M492 328L630 316L682 338L533 347Z','#f3e4c2');arm('M563 289Q609 291 626 328');line('M622 330L651 288',accent);
   line('M336 337V226L376 199M339 337H393');path('M357 170L405 168L430 224L334 224Z','#d7aa58');
  }else if(b.action==='balance-seven'){
   shadow(600,465,200);actorAt(b.actor,600,371,1.12);for(let i=0;i<7;i++)prop('cup',600+(i%2?24:-18)+(i-3)*3,236-i*31,.31,(i%2?1:-1)*(.12+i*.025),i===6?accent:'#927f9c');
   line('M490 151l-31 -15M718 151l31 -15M495 100l-24 -26M704 98l23 -25','#996c55',6);
  }else if(b.action==='cut-seam'){
   shadow(600,430,310);actorAt('jam',433,269,1.64,-.06);actorAt(b.actor,750,269,1.64,.08);line('M489 306Q544 282 585 312M626 313Q665 332 705 303',accent,10);line('M582 326L630 285M582 285L630 326');oval(578,327,14,11,'#b89a67');oval(578,284,14,11,'#b89a67');
  }else if(b.action==='smile-tear'){
   shadow(600,454,220);actorAt(b.actor,600,283,1.75);path('M659 276Q687 315 659 334Q631 316 659 276Z','#e4a23f');oval(652,303,5,11,'#fff0bd');
  }else if(b.action==='push-ramp'){
   path('M282 453H920L920 204Z','#b38b63');actorAt(b.actor,530,327,1,.25);arm('M575 340L648 305');c.save();c.translate(710,250);c.rotate(-.38);path('M-67 -34Q0 -68 67 -34L67 -12Q0 12 -67 -12Z','#b88b44');path('M-12 -12H12L0 110Z','#e4b363');c.restore();
  }else if(b.action==='tiptoe-shells'){
   shadow(600,446,320);actorAt(b.actor,600,253,1.65,-.08);for(let i=0;i<5;i++){const x=390+i*104;path('M'+(x-34)+' 390l12 -28 15 18 14 -21 17 23 10 41q-35 23 -68 0Z','#f9ead2');}line('M517 405q-18 10 -22 24');
  }
 }
}
Object.assign(root,{ConceptVisualMapper,CardCompositor,STUDIO_VISUAL_EXAMPLES:examples,STUDIO_METAPHORS:metaphors});
})(globalThis);