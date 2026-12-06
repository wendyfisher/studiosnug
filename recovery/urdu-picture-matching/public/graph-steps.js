// Each new expression appears in both alternatives. Only the pictured referent changes.
const graphSteps=[
 ['line','Yeh lakeer hai.','Yeh cup hai.'],
 ['label','Yeh A hai.','Yeh B hai.'],
 ['high','A oopar hai.','B oopar hai.'],
 ['low','A neeche hai.','B neeche hai.'],
 ['rise','A oopar gaya.','B oopar gaya.'],
 ['fall','A neeche gaya.','B neeche gaya.'],
 ['endHigh','Ab A oopar hai.','Ab B oopar hai.'],
 ['endLow','Ab A neeche hai.','Ab B neeche hai.'],
 ['crossHigh','Ab A oopar hai.','Ab B oopar hai.'],
 ['crossLow','Ab A neeche hai.','Ab B neeche hai.'],
 ['stop','A ruka.','B ruka.'],
 ['stopEnd','Ab A ruka.','Ab B ruka.'],
 ['firstStop','Pehle A ruka.','Pehle B ruka.'],
 ['turn','Ab A neeche gaya.','Ab B neeche gaya.']
];
function graphPicture(r){
 const c=ctx,k=r.study.slice(5),yes=r.yes;
 if(k==='line'&&!yes){picture('cup','green',1,r.seed%3);return}
 c.save();c.fillStyle='#f6efdc';c.fillRect(0,0,1200,510);
 function label(s,x,y){c.fillStyle='#173e35';c.font='bold 44px system-ui';c.textAlign='center';c.fillText(s,x,y)}
 function line(x,y,u,v,color,width=8){
   c.strokeStyle=color;c.lineWidth=width;c.lineCap='round';c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke();
 }
 const ink='#285e50',rust='#a24930',dy=r.seed%51-25;
 if(k==='line'){line(385,305+dy,790,195+dy,ink)}
 else if(k==='label'){label(yes?'A':'B',600,270+dy)}
 else if(['high','low'].includes(k)){
   const top=(k==='high')===yes?'A':'B';label(top,600,175+dy);label(top==='A'?'B':'A',600,360+dy);
 }else{
   const emphasizeEnd=['endHigh','endLow','crossHigh','crossLow','stopEnd','turn'].includes(k);
   const crossing=k==='crossHigh'||k==='crossLow';
   let a,b;
   if(crossing){a=[325,240,155];b=[155,240,325]}
   else if(k==='endHigh'||k==='endLow'){a=[195,175,145];b=[290,300,330]}
   else if(k==='turn'){a=[250,145,220];b=[320,375,285]}
   else if(k==='rise'||k==='fall'){a=[260,200,140];b=[285,335,385]}
   else if(k==='firstStop'){a=[170,170,115];b=[330,270,270]}
   else{a=k==='stop'?[175,175,175]:[245,175,175];b=[385,325,265]}
   const invert=['fall','endLow','crossLow'].includes(k);
   const aFirst=yes!==invert;
   for(const [ys,name,color] of [[a,aFirst?'A':'B',ink],[b,aFirst?'B':'A',rust]]){
     for(let i=1;i<3;i++)line(365+(i-1)*225,ys[i-1]+dy,365+i*225,ys[i]+dy,color,i===2&&emphasizeEnd?12:7);
     label(name,875,ys[2]+dy+12);
   }
   line(360,445,845,445,'#829285',3);line(845,445,826,434,'#829285',3);line(845,445,826,456,'#829285',3);
 }
 c.restore();
}
