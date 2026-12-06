let ctx=document.querySelector('canvas').getContext('2d');
function picture(item,color,quantity,variant,comparison){
 const c=ctx;
 function path(d,fill,stroke,w=3){let p=new Path2D(d);if(fill){c.fillStyle=fill;c.fill(p)}if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke(p)}}
 function rect(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
 function oval(x,y,a,b,col){c.beginPath();c.ellipse(x,y,a,b,0,0,Math.PI*2);c.fillStyle=col;c.fill()}
 let rng=189;function rand(){rng=rng*16807%2147483647;return rng/2147483647}
 rect(0,0,1200,510,'#e8c191');rect(0,353,1200,157,'#c99465');
 // Recessed scalloped window and distant Margalla foothills.
 const windowPath='M75 353V153Q73 112 116 110Q113 65 161 65Q190 20 227 12Q267 24 287 65Q340 65 336 110Q380 114 379 155V353Z';
 path(windowPath,'#a9694a','#c99265',19);c.save();let p=new Path2D(windowPath);c.clip(p);rect(70,0,320,355,'#e4d8a6');oval(277,89,33,33,'#f8e9bc');
 path('M55 221Q119 165 160 177Q231 110 277 146Q324 130 391 108V355H55Z','#8da393');path('M50 255Q152 182 208 210Q267 170 390 181V360H50Z','#577f70');
 for(let i=0;i<28;i++){let x=65+rand()*320,y=234+rand()*87;rect(x,y,30,50,'#d4ad7f');rect(x-2,y,35,3,'#b38a64');rect(x+7,y+8,6,10,'#777e66')}
 c.restore();rect(62,338,330,14,'#ad7958');rect(54,351,347,10,'#e0ab77');
 // A woven runner with block-printed diamond borders.
 path('M386 352H785L1064 510H222Z','#b65f42');
 for(let i=0;i<34;i++){let y=353+i*5,l=386-(y-352)*1.04,r=785+(y-352)*1.77;
 path('M'+(l+13)+' '+y+'l5 -3 5 3 -5 3Z','#ebbd88');path('M'+(r-25)+' '+y+'l5 -3 5 3 -5 3Z','#ebbd88')}
 for(let i=0;i<220;i++){let x=rand()*1200,y=361+rand()*148;rect(x,y,rand()*25,1,'#ad7a5440')}
 // Botanical block print on the plaster wall.
 c.save();c.translate(1148,354);for(let i=0;i<6;i++){c.save();c.rotate(-1+i*.29);let h=170+i*14;path('M0 0Q-13 -80 0 -'+h,null,'#8e916b',3);for(let j=1;j<7;j++){let y=-j*h/7;path('M-5 '+y+'q-34 -4 -29 -26q26 3 29 26M-4 '+(y-7)+'q29 -4 25 -29q-22 4 -25 29','#939670')}c.restore()}c.restore();
 let tint={red:'#c74935',blue:'#315f88',green:'#488773',yellow:'#edd144',black:'#333837',white:'#fffaf0'}[color];
 function object(x,scale,itemType=item){
 c.save();c.translate(x,398);c.scale(scale,scale);oval(14,1,108,14,'#714b3b55');let ink='#374f45';
 if(itemType==='cup'){
 path('M78 -119C174 -148 160 -25 80 -34L83 -53C127 -56 133 -111 89 -98Z',tint,ink,4);
 path('M-94 -135Q-91 -43 -65 -17Q-51 2 0 2Q56 2 71 -22Q89 -59 94 -135Z',tint,ink,4);oval(0,-135,94,19,'#e8d0a2');oval(0,-134,83,13,'#51392b');oval(-6,-132,68,6,'#795039');
 path('M-84 -98Q0 -71 85 -99M-82 -89Q0 -62 83 -90',null,'#e8d7af',4);for(let j=-2;j<=2;j++){let xx=j*26,yy=-56-(j*j)*2;path('M'+xx+' '+yy+'l7 8 -7 8 -7 -8Z','#e7d5a9')}
 }else if(itemType==='book'){
 path('M-118 -45L-22 -144 116 -106 29 -2Z',tint,ink,4);path('M-117 -48L28 -10 114 -107V-91L29 13 -117 -25Z','#e6d5ac',ink,3);path('M-119 -52L-24 -155 119 -116 28 -13Z',tint,ink,4);path('M-95 -54L-19 -136 96 -106 22 -26Z',null,'#e9d2a2',3);path('M-28 -84l32 -14 20 20 -32 14Z','#dec18c')
 }else if(itemType==='bottle'){
 path('M-29 -192H29V-145Q30 -129 52 -111Q61 -104 60 -81V-11Q60 2 43 3H-43Q-60 2 -60 -11V-84Q-60 -103 -50 -115Q-29 -132 -29 -146Z',tint,ink,4);rect(-31,-205,62,18,'#bd9967');rect(-52,-84,104,48,'#e7d9ad');oval(0,-60,13,15,tint);path('M-38 -112Q-48 -102 -47 -92',null,'#ffffff77',5)
 }else if(itemType==='key'){
 path('M-53 -76L104 -23 98 -6 73 -15 68 -3 53 -8 58 -21 -61 -60Z','#cda344',ink,4);oval(-71,-77,40,36,'#85683e');oval(-73,-82,40,34,'#d8b562');oval(-77,-83,19,16,'#b55f42')
 }else if(itemType==='ball'){
 oval(0,-72,73,73,tint);path('M-56 -117Q7 -94 53 -22M-65 -41Q-8 -54 53 -120',null,'#efe0ad',7);oval(-26,-108,11,6,'#ffffff66')
 }else{
 path('M-85 -100Q-73 -1 -25 0H25Q74 -5 85 -100Z',tint,ink,4);oval(0,-101,85,15,'#ead6ac');oval(0,-102,74,9,tint);path('M-75 -66Q0 -42 75 -66',null,'#e9d8ab',5)
 }
 c.restore()}
 if(comparison){
   const left=comparison.swap?725:485,right=comparison.swap?485:725;
   object(left,comparison.large===1?1.12:comparison.large===-1?.56:.85);
   object(right,comparison.large===-1?1.12:comparison.large===1?.56:.85,comparison.other);
 }else if(quantity>=3){
   const scale=quantity===3?.66:.51;
   const step=quantity===3?158:124;
   for(let i=0;i<quantity;i++)object(600+(i-(quantity-1)/2)*step,scale);
 }else if(quantity===2){object(535,.85);object(728,.85)}else object(619+(variant%3-1)*18,1.12);
 for(let i=0;i<12500;i++){let x=rand()*1200,y=rand()*510;c.fillStyle=i%2?'#58381c12':'#ffefce33';c.fillRect(x,y,1+rand()*2,1)}
}
