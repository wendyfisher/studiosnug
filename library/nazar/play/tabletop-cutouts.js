(function(){
'use strict';
const reduce=matchMedia('(prefers-reduced-motion: reduce)'),forced=matchMedia('(forced-colors: active)');
const cv=document.getElementById('ponyCanvas'),holder=document.querySelector('.pony-peripheral');
const image=new Image();
image.onload=()=>{
 const W=cv.width,H=cv.height,ctx=cv.getContext('2d'),base=document.createElement('canvas');base.width=W;base.height=H;
 const b=base.getContext('2d',{willReadFrequently:true});
 b.drawImage(image,70,0,1150,1140,0,0,W,H);
 const src=b.getImageData(0,0,W,H),p=src.data,seen=new Uint8Array(W*H),queue=new Int32Array(W*H);
 let head=0,tail=0;
 const luminance=i=>.2126*p[i*4]+.7152*p[i*4+1]+.0722*p[i*4+2];
 function seed(x,y){if(x<0||y<0||x>=W||y>=H)return;const i=y*W+x;if(seen[i]||luminance(i)<155)return;seen[i]=1;queue[tail++]=i;}
 for(let x=0;x<W;x++){seed(x,0);seed(x,H-1);}
 for(let y=0;y<H;y++){seed(0,y);seed(W-1,y);}
 seed(Math.round(W*.43),Math.round(H*.86));seed(Math.round(W*.73),Math.round(H*.66));
 while(head<tail){const i=queue[head++],x=i%W,y=Math.floor(i/W);seed(x-1,y);seed(x+1,y);seed(x,y-1);seed(x,y+1);}
 for(let i=0;i<seen.length;i++){if(seen[i])p[i*4+3]=0;else{const x=i%W,y=Math.floor(i/W),edge=(x&&seen[i-1])||(x<W-1&&seen[i+1])||(y&&seen[i-W])||(y<H-1&&seen[i+W]);if(edge){const light=luminance(i);p[i*4+3]=Math.round(255*Math.max(.1,Math.min(1,(155-light)/68)));}}}
 b.putImageData(src,0,0);ctx.drawImage(base,0,0);holder.dataset.ponyReady='';
 let last=0;const out=ctx.createImageData(W,H),d=out.data;
 const smooth=(a,b,v)=>{const t=Math.max(0,Math.min(1,(v-a)/(b-a)));return t*t*(3-2*t);};
 const weights=new Float32Array(W*H),mane=new Float32Array(W*H);
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const u=x/W,v=y/H,i=y*W+x;weights[i]=smooth(.72,.84,u)*smooth(.44,.85,v);mane[i]=smooth(.31,.37,u)*(1-smooth(.44,.51,u))*smooth(.33,.72,v)*(1-smooth(.76,.85,v));}
 function frame(now){
  requestAnimationFrame(frame);
  if(document.hidden||holder.closest('[hidden]')||reduce.matches||forced.matches){if(last!==-1){ctx.clearRect(0,0,W,H);ctx.drawImage(base,0,0);last=-1;}return;}
  if(now-last<100)return;last=now;
  const t=now/1000,a=Math.sin(t*1.05)*3.3+Math.sin(t*.57)*1.4,m=Math.sin(t*.92+.7)*2.1;
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x,j=i*4,xx=Math.max(0,Math.min(W-1,x-weights[i]*a-mane[i]*m)),lx=Math.floor(xx),f=xx-lx,k=(y*W+lx)*4,k2=(y*W+Math.min(W-1,lx+1))*4,aa=p[k+3]*(1-f),bb=p[k2+3]*f,alpha=aa+bb;d[j+3]=alpha;if(alpha){for(let c=0;c<3;c++)d[j+c]=(p[k+c]*aa+p[k2+c]*bb)/alpha;}else{d[j]=d[j+1]=d[j+2]=0;}}
  ctx.putImageData(out,0,0);
 }
 requestAnimationFrame(frame);
};
image.src='/assets/materials/nazar-photo/devices/vampire-rabbit-pony/approved-option-1.png';
// Clean the pale remnants along the existing WebP alpha contours.
function cleanAlpha(img,radius){
 if(!img)return;
 function apply(){if(!img.naturalWidth||img.dataset.alphaCleaned)return;try{const c=document.createElement('canvas');c.width=img.naturalWidth;c.height=img.naturalHeight;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(img,0,0);const v=x.getImageData(0,0,c.width,c.height),p=v.data,a=new Uint8Array(c.width*c.height);for(let i=0;i<a.length;i++)a[i]=p[i*4+3];if(!a.some(n=>n===0))return;for(let y=0;y<c.height;y++)for(let z=0;z<c.width;z++){const i=y*c.width+z;let min=a[i];for(let dy=-radius;dy<=radius;dy++)for(let dx=-radius;dx<=radius;dx++){if(dx*dx+dy*dy>radius*radius)continue;const yy=y+dy,xx=z+dx;if(yy>=0&&xx>=0&&yy<c.height&&xx<c.width)min=Math.min(min,a[yy*c.width+xx]);}p[i*4+3]=Math.min(a[i],min);}x.putImageData(v,0,0);img.dataset.alphaCleaned='';img.src=c.toDataURL('image/png');}catch(e){console.warn('Photographic edge fallback',e);}}
 if(img.complete)apply();else img.addEventListener('load',apply,{once:true});
}
cleanAlpha(document.querySelector('#guessingPatch img'),3);
cleanAlpha(document.querySelector('.cassette-photo img'),3);
// Rewind: exact registered original crop, smoothly traced alpha silhouette,
// and replace the printed label face with a blank dark inset matching its plaque.
const rewind=new Image();
rewind.onload=()=>{try{
 const c=document.createElement('canvas');c.width=570;c.height=410;const x=c.getContext('2d');
 x.beginPath();x.moveTo(78,25);x.bezierCurveTo(88,9,110,1,147,3);x.lineTo(496,45);x.bezierCurveTo(520,48,533,60,539,83);x.bezierCurveTo(548,112,560,174,562,221);x.bezierCurveTo(564,257,549,280,531,310);x.lineTo(498,386);x.bezierCurveTo(488,400,473,405,449,403);x.lineTo(49,347);x.bezierCurveTo(16,341,3,329,4,300);x.bezierCurveTo(3,276,12,248,19,224);x.lineTo(78,25);x.closePath();x.clip();
 x.drawImage(rewind,770,505,570,410,0,0,570,410);
 // Paint a blank beveled dark nameplate in the existing plaque's perspective;
 // the original photographic source remains untouched.
 x.save();x.translate(135,29);x.transform(1,.135,-.18,1,0,0);
 const g=x.createLinearGradient(0,0,0,49);g.addColorStop(0,'#60452f');g.addColorStop(.10,'#2c2119');g.addColorStop(.84,'#32241b');g.addColorStop(1,'#6d4a2c');
 x.fillStyle=g;x.beginPath();x.roundRect(0,0,348,49,7);x.fill();
 // A very fine seeded stipple is clipped to the face, matching the aged finish.
 x.save();x.beginPath();x.roundRect(5,5,338,39,4);x.clip();let n=31;for(let i=0;i<1900;i++){n=(n*1664525+1013904223)>>>0;const xx=n%338+5;n=(n*1664525+1013904223)>>>0;const yy=n%39+5;x.fillStyle=i%3?'#b58a5540':'#130d093c';x.fillRect(xx,yy,1,1);}x.restore();x.restore();
 const el=document.querySelector('.rewind-photo');el.style.backgroundImage='url("'+c.toDataURL('image/png')+'")';document.querySelector('.rewind-peripheral').dataset.cutoutReady='';
}catch(e){console.warn('Rewind contour fallback',e);}};
rewind.src='/assets/materials/nazar-photo/devices/rewind-1987/approved-compact-reference.png';
})();
