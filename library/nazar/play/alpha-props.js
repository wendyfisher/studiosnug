/* Exact generated alpha atlas; no chroma key or heuristic background masking. */
(()=>{'use strict';
const root=document.documentElement,atlas=new Image();
const cv=document.getElementById('ponyCanvas'),holder=document.querySelector('.pony-peripheral');
const patch=document.querySelector('#guessingPatch img'),cassette=document.querySelector('.cassette-photo img'),rewind=document.querySelector('.rewind-photo');
if(!cv||!holder||!patch||!cassette||!rewind)return;
const reduce=matchMedia('(prefers-reduced-motion: reduce)'),forced=matchMedia('(forced-colors: active)');
const crop=(x,y,w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(atlas,x,y,w,h,0,0,w,h);const d=g.getImageData(0,0,w,h);for(let i=3;i<d.data.length;i+=4)if(d.data[i]>=248)d.data[i]=255;g.putImageData(d,0,0);return c;};
const url=c=>'url("'+c.toDataURL('image/png')+'")';
const set=(k,v)=>root.style.setProperty(k,v);
// One-time photographic color grade: preserve embroidery detail and every alpha value.
// Worn oatmeal felt, brick red, mustard, and olive-teal echo the approved tablet.
function agePatch(c){
 const g=c.getContext('2d',{willReadFrequently:true}),im=g.getImageData(0,0,c.width,c.height),d=im.data;
 const marks=[[.15,.49,.07,.13,.15],[.78,.36,.09,.15,.11],[.22,.86,.16,.07,.20],[.73,.92,.13,.055,.21],[.53,.08,.16,.065,.10],[.91,.66,.045,.13,.15]];
 for(let y=0;y<c.height;y++)for(let x=0;x<c.width;x++){
  const i=(y*c.width+x)*4;if(!d[i+3])continue;
  const r=d[i],b=d[i+2],v=d[i+1],l=.299*r+.587*v+.114*b;
  const u=x/c.width,w=y/c.height;
  let grime=0;for(const [mx,my,sx,sy,a] of marks){const dx=(u-mx)/sx,dy=(w-my)/sy;grime+=a*Math.exp(-.5*(dx*dx+dy*dy));}
  // Stain intensity varies with existing thread grain; no new opaque pixels.
  grime*=.78+.22*(.5+.5*Math.sin(x*.17+y*.31)*Math.cos(y*.23-x*.12));
  const sat=.64,shade=1-Math.min(.28,grime);
  d[i]=(l+(r-l)*sat)*.97*shade+5;
  d[i+1]=(l+(v-l)*sat)*.93*shade+2;
  d[i+2]=(l+(b-l)*sat)*.84*shade;
 }
 g.putImageData(im,0,0);
}
function pony(c){
 const W=cv.width,H=cv.height,ctx=cv.getContext('2d'),b=document.createElement('canvas');b.width=W;b.height=H;
 const bx=b.getContext('2d',{willReadFrequently:true});bx.drawImage(c,0,0,W,H);
 const p=bx.getImageData(0,0,W,H).data,out=ctx.createImageData(W,H),d=out.data;
 ctx.drawImage(b,0,0);holder.dataset.ponyReady='';holder.dataset.ponyApproved='';
 const smooth=(a,z,v)=>{const t=Math.max(0,Math.min(1,(v-a)/(z-a)));return t*t*(3-2*t);};
 const tail=new Float32Array(W*H),mane=new Float32Array(W*H);
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){let u=x/W,v=y/H,i=y*W+x;tail[i]=(1-smooth(.20,.33,u))*smooth(.40,.46,v)*(1-smooth(.61,.67,v));mane[i]=smooth(.29,.39,u)*(1-smooth(.54,.65,u))*smooth(.26,.33,v)*(1-smooth(.51,.59,v));}
 let last=0,job=0,still=false;
 function frame(now){job=0;if(document.hidden||reduce.matches||forced.matches||holder.closest('[hidden]')){if(!still){ctx.clearRect(0,0,W,H);ctx.drawImage(b,0,0);still=true;}return;}still=false;job=requestAnimationFrame(frame);if(now-last<100)return;last=now;
 const t=now/1000,a=Math.sin(t*1.03)*1.5+Math.sin(t*.51)*.5,m=Math.sin(t*.86+.7)*1.1;
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x,j=i*4,xx=Math.max(0,Math.min(W-1,x-tail[i]*a-mane[i]*m)),lx=Math.floor(xx),f=xx-lx,k=(y*W+lx)*4,k2=(y*W+Math.min(W-1,lx+1))*4,aa=p[k+3]*(1-f),bb=p[k2+3]*f,alpha=aa+bb;d[j+3]=alpha;if(alpha){for(let ch=0;ch<3;ch++)d[j+ch]=(p[k+ch]*aa+p[k2+ch]*bb)/alpha;}else d[j]=d[j+1]=d[j+2]=0;}
 ctx.putImageData(out,0,0);
 }
 function sync(){if(job)cancelAnimationFrame(job);job=0;frame(performance.now());}
 document.addEventListener('visibilitychange',sync);reduce.addEventListener('change',sync);forced.addEventListener('change',sync);new MutationObserver(sync).observe(document.querySelector('main'),{attributes:true,attributeFilter:['hidden']});sync();
}
const approvedPony=new Image();
approvedPony.onload=()=>{try{if(approvedPony.naturalWidth!==438||approvedPony.naturalHeight!==661)throw Error('Unexpected approved pony dimensions');pony(approvedPony);}catch(e){console.warn('Approved pony unavailable',e);}};
approvedPony.onerror=()=>{console.warn('Approved pony unavailable; native share button remains');};
approvedPony.src='/assets/materials/nazar-photo/devices/vampire-rabbit-pony/approved-layout-a.png';
atlas.onload=()=>{try{
 if(atlas.naturalWidth!==1536||atlas.naturalHeight!==1024)throw Error('Unexpected prop atlas dimensions');
 const a=crop(125,7,530,500),b=crop(790,25,700,476),d=crop(805,589,685,410);
 // The live slider replaces the fixed photographed thumb. Sample the adjacent dark slot; retain the case and printed scale.
 const bg=b.getContext('2d');bg.drawImage(atlas,1326,374,54,36,420,349,106,36);
 agePatch(a);
 const patchSrc=a.toDataURL('image/png'),cassetteSrc=b.toDataURL('image/png'),rewindSrc=url(d);
 const reelA=url(crop(1044,183,79,74)),reelB=url(crop(1226,183,79,74)),thumb=url(crop(1209,370,107,43)),sw=url(crop(892,346,64,76));
 set('--new-reel-a',reelA);set('--new-reel-b',reelB);set('--new-thumb',thumb);set('--new-switch',sw);set('--new-rewind-photo',rewindSrc);
 patch.src=patchSrc; cassette.src=cassetteSrc;rewind.style.backgroundImage=rewindSrc;
 document.querySelector('.rewind-peripheral').dataset.cutoutReady='';
 root.dataset.alphaProps='ready';
}catch(e){console.warn('Transparent prop atlas unavailable',e);root.dataset.alphaProps='failed';}};
atlas.onerror=()=>{root.dataset.alphaProps='failed';};
atlas.src='/assets/materials/nazar-photo/devices/tabletop-alpha-remake-20261209.png';
})();