// Each pair describes opposite, visibly distinguishable states of one diagram.
const lessons=[
 ['place','Cup baayen hai.','Kitaab baayen hai.'],
 ['size','Cup bara hai.','Pyaala bara hai.'],
 ['amount','A mein cup hain.','B mein cup hain.'],
 ['change','A mein zyada hain.','B mein zyada hain.'],
 ...graphSteps.map(([id,...choices])=>['step-'+id,...choices]),
 ['dispersion','A zyada phaila hai.','B zyada phaila hai.'],
 ['median','A ka beech aage hai.','B ka beech aage hai.'],
 ['association','Y oopar gaya.','Y neeche gaya.'],
 ['precision','A tang hai.','B tang hai.'],
 ['null','A mein sifr hai.','B mein sifr hai.'],
 ['overlap','Waqfe milte hain.','Waqfe alag hain.'],
 ['interaction','Farq badla.','Farq nahin badla.'],
 ['indirect','Raasta Z se hai.','Raasta seedha hai.'],
 ['fork','Z sabab hai.','Z nateeja hai.'],
 ['stratify','Rujhaan ulat hai.','Rujhaan ek jaisa hai.'],
 ['bound','Waqfa andar hai.','Waqfa baahar hai.'],
 ['resid','Kham hai.','Kham nahin hai.'],
 ['variance','Phailaao barha.','Phailaao ghata.']
];
const researchClaims={
 precision:['A ka takhmeena zyada daqeeq hai.','B ka takhmeena zyada daqeeq hai.'],
 null:['A ke liye sifr waqfe se baahar nahin hai.','B ke liye sifr waqfe se baahar nahin hai.'],
 interaction:['Giroh badalne par asar ki shiddat badalti hai.','Giroh badalne par asar ki shiddat barqaraar rehti hai.'],
 fork:['Z se X aur Y tak alag raaste jaate hain.','X aur Y ke raaste Z par milte hain.'],
 stratify:['Giroh alag karne par taalluq ki simt palat jaati hai.','Giroh alag karne par taalluq ki simt barqaraar rehti hai.'],
 bound:['Hudood ke andar hone ki shart poori hoti hai.','Hudood ke andar hone ki shart poori nahin hoti.'],
 variance:['Baray X par baaqiyaat zyada muntashir hain.','Chhotay X par baaqiyaat zyada muntashir hain.']
};
function studyRound(lesson,turn,paired=false){
 const [id,...phrasing]=lesson;
 const yes=Math.random()<.5;
 const side=Math.random()<.5?0:1;
 const answers=[];answers[side]=phrasing[yes?0:1];answers[1-side]=phrasing[yes?1:0];
 const seed=Math.floor(Math.random()*1000000000);
 if(paired){
   // Identify which of two independent studies supports the same claim.
   const claim=phrasing[Math.random()<.5?0:1];
   const first=claim===phrasing[yes?0:1];
   answers[side]=(first?'I':'II')+' — '+claim;
   answers[1-side]=(first?'II':'I')+' — '+claim;
   return {study:id,yes,seed,side,answers,paired:true,credit:id+':'+turn+':'+Number(yes)};
 }
 return {study:id,yes,seed,side,answers,credit:id+':'+turn+':'+Number(yes)};
}
function studyPicture(r){
 if(r.study.startsWith('step-')){graphPicture(r);return}
 if(r.study==='threshold'){
   const c=ctx;
   c.fillStyle='#f6efdc';c.fillRect(0,0,1200,510);
   const mark=570+r.seed%100,width=180+r.seed%64;
   let left=mark-width*.55;
   if(r.form==='above'&&r.yes||r.form==='inside'&&!r.yes)left=mark+36;
   if(r.form==='below'&&r.yes)left=mark-width-36;
   const right=left+width;
   c.fillStyle='#245847';c.fillRect(180,340,840,4);c.fillRect(mark,135,4,207);
   c.fillStyle='#ac5438';c.fillRect(left,232,right-left,12);
   for(const x of [left,right])c.fillRect(x,210,7,54);
   c.fillStyle='#245847';c.font='bold 40px Georgia';c.textAlign='center';c.fillText(String(r.value),mark,398);
   return;
 }
 if(r.paired){
   ctx.fillStyle='#f6efdc';ctx.fillRect(0,0,1200,510);
   for(let i=0;i<2;i++){
     ctx.save();ctx.translate(i*600,100);ctx.scale(.5,.65);
     studyPicture({...r,paired:false,yes:i?!r.yes:r.yes,seed:r.seed+i*999});
     ctx.restore();ctx.fillStyle='#244f45';ctx.font='bold 35px Georgia';ctx.textAlign='center';ctx.fillText(i?'II':'I',300+i*600,115);
   }
   return;
 }
 let seed=r.seed;const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
 const a=r.yes,k=r.study;
 if(k==='place'||k==='size'){
   const other=k==='place'?'book':'bowl';
   picture('cup',pickSeedColor(),1,0,{other,swap:k==='place'?!a:random()<.5,large:k==='size'?(a?1:-1):0});
   return;
 }
 function pickSeedColor(){return ['red','blue','green'][Math.floor(random()*3)]}
 const canvas=ctx.canvas;
 const c=ctx; c.save();c.fillStyle='#f6efdc';c.fillRect(0,0,canvas.width,canvas.height);
 // Logical plotting area excludes the overlaid round and timer.
 c.translate(150,72);c.scale(.9,.82);
 const ink='#244f45',gold='#a74728',gray='#8d998c';
 function line(x,y,u,v,color=ink,w=5){c.strokeStyle=color;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke()}
 function dot(x,y,color=ink,r=7){c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()}
 function label(s,x,y,size=30){c.font='bold '+size+'px system-ui';c.fillStyle=ink;c.textAlign='center';c.fillText(s,x,y)}
 function series(pts,color){for(let i=1;i<pts.length;i++)line(...pts[i-1],...pts[i],color,7);for(const p of pts)dot(...p,color)}
 function axes(){line(130,35,130,420,gray,3);line(130,420,890,420,gray,3);label('X',922,430);label('Y',100,50)}
 function arrow(x,y,u,v){line(x,y,u,v);let angle=Math.atan2(v-y,u-x);for(let s of [-1,1])line(u,v,u-20*Math.cos(angle+s*.48),v-20*Math.sin(angle+s*.48))}
 function cup(x,y){c.fillStyle=ink;c.fillRect(x-23,y-22,46,40);c.strokeStyle=ink;c.lineWidth=6;c.beginPath();c.arc(x+24,y-5,12,-Math.PI/2,Math.PI/2);c.stroke()}
 const shift=(random()-.5)*48;
 if(k==='amount'||k==='change'){
   const low=k==='amount'?0:1+Math.floor(random()*2),high=low+1+Math.floor(random()*2);
   let first=a;
   [first?high:low,first?low:high].forEach((n,i)=>{for(let j=0;j<n;j++)cup(265+455*i+(j-(n-1)/2)*66,240);label(i?'B':'A',265+455*i,340)});

 }else if(['trend','gap','cross','flat','peak','interaction'].includes(k)){
   axes();let lines;
   if(k==='trend')lines=[a?[325,210,90]:[90,210,325]];
   if(k==='gap')lines=[a?[235,160,80]:[80,160,235],a?[270,290,320]:[320,290,270]];
   if(k==='cross')lines=a?[[320,220,90],[80,210,300]]:[[80,210,300],[320,220,90]];
   if(k==='flat')lines=[a?[320,120,120]:[320,320,120]];
   if(k==='peak')lines=[a?[310,85,300]:[85,310,95]];
   if(k==='interaction')lines=[[340,260,180],a?[265,170,75]:[245,165,85]];
   lines.forEach((ys,i)=>{const p=ys.map((y,j)=>[200+j*300,y+shift]);series(p,i?gold:ink);if(lines.length>1)label(i?'B':'A',847,p[2][1]+8)});
 }else if(k==='dispersion'||k==='median'){
   for(let i=0;i<2;i++){const target=(i===0)===a,mid=k==='median'?(target?650:390):520,w=k==='dispersion'?(target?64:19):30;
     let y=145+i*145;label(i?'B':'A',110,y+8);line(170,y+22,900,y+22,gray,3);for(let j=-4;j<=4;j++)dot(mid+shift+j*w,y,i?gold:ink,8)}
   arrow(200,399,845,399);
 }else if(['precision','null','overlap','bound'].includes(k)){
   const zero=500;line(130,387,880,387,gray,3);line(zero,75,zero,385,gray,2);label('0',zero,430);label('95%',865,56);
   if(k==='bound'){c.fillStyle='#d4e5c9';c.fillRect(325,115,350,225);for(const x of [325,675])line(x,102,x,358,ink,3)}
   const n=k==='bound'?1:2;
   for(let i=0;i<n;i++){const target=(i===0)===a,y=n===1?225:145+i*145;let mid=500+shift,half=95;
     if(k==='precision')half=target?55:185;
     if(k==='null'){mid=target?520:710;half=85}
     if(k==='overlap'){mid=(i?(a?570:745):415)+shift;half=105}
     if(k==='bound'){mid=a?500+shift:655+shift;half=95}
     let col=i?gold:ink;label(i?'B':'A',105,y+10);line(mid-half,y,mid+half,y,col);for(const x of [mid-half,mid+half])line(x,y-20,x,y+20,col);dot(mid,y,col,10)}
 }else if(k==='fork'||k==='indirect'){
   const node=(s,x,y)=>{dot(x,y,'#e2d7b3',43);label(s,x,y+12,36)};
   const dx=shift;node('X',240,320);node('Y',760,320);
   if(k==='indirect'&&!a){arrow(290,320,709,320)}
   else{node('Z',500+dx,102);if(k==='indirect'){arrow(280,286,457+dx,138);arrow(542+dx,136,721,286)}
   else if(a){arrow(460+dx,136,279,286);arrow(540+dx,136,721,286)}
   else{arrow(279,286,460+dx,136);arrow(721,286,540+dx,136)}}
 }else if(k==='stratify'){
   axes();
   // Equal-sized clusters with opposite between-cluster offsets can reverse the pooled slope.
   const points=[];
   for(let g=0;g<2;g++){
     const x0=215+330*g,y0=(a?150+195*g:330-190*g)+shift,col=g?gold:ink;
     for(let j=0;j<8;j++){const x=x0+25*j,y=y0-8*j+(random()-.5)*6;points.push([x,y]);dot(x,y,col)}
     line(x0,y0,x0+175,y0-56,col,4);label(g?'B':'A',x0-30,y0+10);
   }
   const avg=i=>points.reduce((sum,p)=>sum+p[i],0)/points.length;
   const mx=avg(0),my=avg(1);
   const slope=points.reduce((s,[x,y])=>s+(x-mx)*(y-my),0)/points.reduce((s,[x])=>s+(x-mx)**2,0);
   c.setLineDash([14,10]);line(195,my+slope*(195-mx),755,my+slope*(755-mx),gray,5);c.setLineDash([]);
   label('A + B',830,my+slope*(755-mx)+8);

 }else{
   axes();const residual=k!=='association';if(residual){line(140,223,865,223,gray,2);label('0',110,232)}
   for(let j=0;j<70;j++){let t=(j+.5)/70,x=175+665*t;let y;
    if(k==='association')y=(a?340-223*t:105+223*t)+shift+(random()-.5)*65;
    else if(k==='resid')y=223+(a?100*(4*(t-.5)**2-.35):0)+(random()-.5)*(a?28:95);
    else y=223+(random()-.5)*(34+260*(a?t:1-t));
    dot(x,y,ink,6)}
 }
 c.restore();
}
