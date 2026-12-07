/* Studio Snug: low-excellence hyperfixation, static felt appliqué compositor.
   Semantic geometry is authored; seeded fiber marks never alter identity.
   No frame loop, network requests or runtime generative services. */
const craftPaths=new Map();
// Workshop material atlas: small reusable neutral relief tiles. Actual archived
// material photos augment the fallback tiles, not the instructional colours.
// No new image is requested per round, and no frame loop is used.
const workshopTiles=new Map(),workshopPatterns=new WeakMap();
let workshopSurface='felt',workshopBackdrop=null;
const workshopSoft=new Set(['felt','cloth','fur']);
const workshopKinds={
 clay:new Set(['cup','bowl','porridge','potato','egg','plant','juice']),
 wood:new Set(['chair','door','window','spoon','wood','guitar','violin','drum','path']),
 metal:new Set(['key','fork','knife','lock','metal','glasses','mirror','clock']),
 paper:new Set(['book','milk','kite','sky','moon','sun','seed']),
 cloth:new Set(['sock','shoe','glove','hat','umbrella','pair','ball','swatch']),
 fur:new Set(['cat','dog','rabbit','elephant','turtle','coconut']),
 glass:new Set(['glass','bottle','water'])
};
function workshopKind(id){for(const k of Object.keys(workshopKinds))if(workshopKinds[k].has(id))return k;return 'felt'}
function workshopTile(kind){
 if(workshopTiles.has(kind))return workshopTiles.get(kind);
 if(typeof document.createElement!=='function')return null;
 const tile=document.createElement('canvas');tile.width=tile.height=96;
 const t=tile.getContext('2d');if(!t)return null;
 let seed=5317+kind.length*917;const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 const stroke=(x,y,x2,y2,a,w)=>{t.strokeStyle=a;t.lineWidth=w;t.beginPath();t.moveTo(x,y);t.lineTo(x2,y2);t.stroke()};
 if(kind==='wood'||kind==='metal'){
   for(let i=0;i<125;i++){const y=rand()*96,x=rand()*96,len=10+rand()*75;t.strokeStyle=i%3?'#fff5e44d':'#1c11164d';t.lineWidth=.35+rand()*1.2;t.beginPath();t.moveTo(x-len/2,y);t.quadraticCurveTo(x,y+(rand()-.5)*(kind==='wood'?8:1),x+len/2,y+(rand()-.5)*3);t.stroke()}
 }else if(kind==='cloth'){
   for(let x=0;x<96;x+=4){stroke(x,0,x,96,'#fff9e54a',1.3);stroke(x+1.6,0,x+1.6,96,'#281c2140',.8)}
   for(let y=0;y<96;y+=4){stroke(0,y,96,y,'#fff9e54a',1.3);stroke(0,y+1.6,96,y+1.6,'#281c2140',.8)}
 }else if(kind==='glass'){
   for(let i=0;i<26;i++){let x=rand()*96,y=rand()*96;stroke(x,y,x-2,y+12+rand()*36,'#fff9e53b',.65)}
 }else{
   const soft=workshopSoft.has(kind),n=kind==='fur'?1250:soft?1100:650;
   for(let i=0;i<n;i++){let x=rand()*96,y=rand()*96,l=soft?(kind==='fur'?3+rand()*8:1+rand()*4):.6+rand()*2.6,a=rand()*6.283;stroke(x,y,x+Math.cos(a)*l,y+Math.sin(a)*l,i%3?'#fff7e34d':'#22151d4a',.45+rand()*.8)}
 }
 workshopTiles.set(kind,tile);return tile;
}
function workshopPattern(c,kind){
 const tile=workshopTile(kind);if(!tile||typeof c.createPattern!=='function')return null;
 let cache=workshopPatterns.get(c);if(!cache){cache=new Map();workshopPatterns.set(c,cache)}
 const old=cache.get(kind);if(old?.tile===tile)return old.pattern;
 const pattern=c.createPattern(tile,'repeat');cache.set(kind,{tile,pattern});return pattern;
}
function workshopTexture(c,p,kind,alpha=.8){
 const pattern=workshopPattern(c,kind);if(!pattern)return;
 c.save();c.globalAlpha*=alpha;c.fillStyle=pattern;if(p)c.fill(p);else c.fill();c.restore();
}
function workshopRelief(c,p,kind,x=-110,y=-115,w=220,h=230){
 const g=c.createLinearGradient?.(x,y,x+w*.8,y+h);if(!g?.addColorStop)return;
 const glossy=kind==='metal'||kind==='glass'||kind==='clay';
 g.addColorStop(0,glossy?'#fff4da68':'#fff1cf43');g.addColorStop(.36,'#fff5dd0d');g.addColorStop(.58,'#32201e00');g.addColorStop(1,glossy?'#2f1d245f':'#2b1a2144');
 c.save();c.fillStyle=g;if(p)c.fill(p);else c.fill();c.restore();
}
function workshopPaper(c,w=1200,h=510){
 c.save();c.fillStyle='#f6e9ce';c.fillRect(0,0,w,h);
 const pattern=workshopPattern(c,'paper');if(pattern){c.globalAlpha=.36;c.fillStyle=pattern;c.fillRect(0,0,w,h)}
 c.restore();
}
// Fetch three small, existing first-party references once. Convert luminance
// to neutral relief, keeping red/blue/green lesson targets exactly coloured.
// A failed fetch or unavailable canvas leaves the procedural tiles in place.
if(typeof Image==='function'&&typeof document.createElement==='function'){
 const refs=[['felt','/assets/materials/puppet-workbench/oatmeal-felt.webp'],['fur','/assets/materials/photo/puppet-fur.webp'],['paper','/assets/materials/hearth/cardboard-surface.webp']];
 for(const [kind,url] of refs){
  const im=new Image();im.decoding='async';im.onload=()=>{try{
   const tile=document.createElement('canvas');tile.width=tile.height=96;const c=tile.getContext('2d',{willReadFrequently:true});
   const pad=kind==='felt'?Math.floor(Math.min(im.width,im.height)*.18):0;
   c.drawImage(im,pad,pad,im.width-pad*2,im.height-pad*2,0,0,96,96);
   const data=c.getImageData(0,0,96,96),a=data.data;let mean=0;
   for(let i=0;i<a.length;i+=4)mean+=.2126*a[i]+.7152*a[i+1]+.0722*a[i+2];mean/=a.length/4;
   for(let i=0;i<a.length;i+=4){const d=.2126*a[i]+.7152*a[i+1]+.0722*a[i+2]-mean;const v=d>=0?255:0;a[i]=a[i+1]=a[i+2]=v;a[i+3]=Math.min(105,Math.abs(d)*2.1)}
   c.putImageData(data,0,0);workshopTiles.set(kind,tile);if(kind==='paper')workshopBackdrop=null;
  }catch{/* fall back to the original tile */}};im.src=url;
 }
}
function cut(d,fill,edge='#463029',stitch='#e0b98b',w=3){
 if(typeof woodlandMode!=='undefined'&&woodlandMode){wwP(d,fill,edge?WW.ink:null,Math.max(3.4,w),true);return;}
 let p=craftPaths.get(d);if(!p){p=new Path2D(d);if(craftPaths.size>=256)craftPaths.delete(craftPaths.keys().next().value);craftPaths.set(d,p)}
 ctx.save();ctx.lineJoin='round';ctx.lineCap='round';ctx.shadowColor='#35201855';ctx.shadowBlur=3;ctx.shadowOffsetY=4;ctx.fillStyle=fill;ctx.fill(p);ctx.shadowColor='transparent';
 if(stitch){workshopTexture(ctx,p,workshopSurface);workshopRelief(ctx,p,workshopSurface)}
 if(edge){ctx.strokeStyle=edge;ctx.lineWidth=w;ctx.stroke(p)}
 if(stitch&&workshopSoft.has(workshopSurface)){ctx.strokeStyle='#35201f66';ctx.lineWidth=2.7;ctx.setLineDash([4,7]);ctx.stroke(p);ctx.strokeStyle=stitch;ctx.lineWidth=1.5;ctx.stroke(p);ctx.setLineDash([])}
 ctx.restore();
}
function disc(x,y,rx,ry,col,edge='#463029',stitch=null){
 if(typeof woodlandMode!=='undefined'&&woodlandMode){wwE(x,y,rx,ry,col,edge?WW.ink:null,3.4,rx>12&&ry>12);return;}
 ctx.save();ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);ctx.fillStyle=col;ctx.fill();if(rx>=15&&ry>=12){if(stitch||workshopSurface==='fur')workshopTexture(ctx,null,workshopSurface,.75);workshopRelief(ctx,null,workshopSurface,x-rx,y-ry,rx*2,ry*2)}if(edge){ctx.strokeStyle=edge;ctx.lineWidth=3;ctx.stroke()}if(stitch&&workshopSoft.has(workshopSurface)){ctx.setLineDash([4,6]);ctx.strokeStyle='#35201f66';ctx.lineWidth=2.6;ctx.stroke();ctx.strokeStyle=stitch;ctx.lineWidth=1.4;ctx.stroke()}ctx.restore();
}
function thread(d,color='#573b31',w=5,dash=[]){ctx.save();ctx.strokeStyle=color;ctx.lineWidth=w;ctx.lineCap='round';ctx.lineJoin='round';ctx.setLineDash(dash);ctx.stroke(new Path2D(d));ctx.restore()}
function tack(x,y){disc(x,y,8,8,'#b98841','#6f492a');disc(x-2,y-3,3,2,'#ffe4a1',null)}
function paintWorkshopBackdrop(c){
 c.save();c.fillStyle='#c1996e';c.fillRect(0,0,1200,510);
 const grain=workshopPattern(c,'paper');if(grain){c.fillStyle=grain;c.fillRect(0,0,1200,510)}
 // Thick, hand-cut layers of card and cotton; imperfections stay in the margin.
 c.fillStyle='#9b714a';c.fillRect(24,29,1155,466);
 c.fillStyle='#e3c9a2';c.fillRect(31,24,1143,458);
 c.fillStyle='#d3b78c';c.fillRect(35,34,1132,450);
 c.save();c.beginPath();c.rect(41,38,1118,436);c.clip();c.translate(41,38);workshopPaper(c,1118,436);c.restore();
 c.strokeStyle='#a17d59';c.lineWidth=2.1;c.setLineDash([7,9]);c.strokeRect(49,46,1102,420);c.setLineDash([]);
 // Short tape repairs over the edges, never over a learning object or label.
 for(const [x,y,a] of [[32,81,-.13],[1130,416,.13]]){
  c.save();c.translate(x,y);c.rotate(a);c.fillStyle='#edd29b9a';c.fillRect(-13,-15,42,54);c.strokeStyle='#b68f6455';c.strokeRect(-13,-15,42,54);c.restore();
 }
 // Edge corrugation, staggered nail holes and dried glue marks.
 for(let i=0;i<95;i++){let x=26+i*12.1;c.fillStyle=i%2?'#68492850':'#ffdfa050';c.fillRect(x,487+(i%3),5,5)}
 for(const [x,y] of [[17,25],[1182,23],[19,486],[1181,484]]){c.fillStyle='#684726';c.beginPath();c.arc(x,y,3,0,Math.PI*2);c.fill();c.fillStyle='#f1d398';c.beginPath();c.arc(x-1,y-1,1,0,Math.PI*2);c.fill()}
 c.restore();
}
function craftBackdrop(){
 if(typeof woodlandMode!=='undefined'&&woodlandMode){wwBackdrop(ctx);return;}
 if(!workshopBackdrop&&typeof document.createElement==='function'){
   const tile=document.createElement('canvas');tile.width=1200;tile.height=510;
   const c=tile.getContext('2d');if(c){paintWorkshopBackdrop(c);workshopBackdrop=tile}
 }
 if(workshopBackdrop&&typeof ctx.drawImage==='function')ctx.drawImage(workshopBackdrop,0,0);
 else paintWorkshopBackdrop(ctx);
}
function craftObject(id,tint='#ab4d40'){
 if(typeof woodlandMode!=='undefined'&&woodlandMode&&wwProp(id,tint))return;
 const previousMaterial=workshopSurface;workshopSurface=workshopKind(id);try{
 const cream='#f3dfb3',dark='#49312b',green='#507447',leaf='#6f8c52',rust='#ab4e35',blue='#456f91',gold='#d6a34a',plum='#794e70';
 const P=(d,c,e=dark,s=cream,w=3)=>cut(d,c,e,s,w);
 const E=(x,y,rx,ry,c,e=dark,s=null)=>disc(x,y,rx,ry,c,e,s);
 const L=(d,c=dark,w=5)=>thread(d,c,w);
 const obj={
 cup:()=>{P('M49 -55Q115 -70 107 -15Q99 25 51 12L51 -6Q87 3 85 -28Q85 -43 53 -35Z',tint);P('M-65 -70Q-61 45 -34 63Q3 78 42 61Q66 39 67 -69Z',tint);E(1,-69,65,15,cream);E(1,-69,52,9,'#68412e',null);L('M-44 12Q0 27 45 11',cream,4)},
 bowl:()=>{P('M-84 -40Q-76 66 -28 68L28 66Q77 58 85 -42Z',tint);E(0,-42,85,17,cream);E(0,-42,69,10,tint,null);L('M-59 25Q0 47 58 25',cream,3)},
 milk:()=>{P('M-51 -66L-31 -100L35 -99L52 -67L48 76L-51 75Z','#fbf4e2');P('M-51 -66L1 -67L3 74L-51 75Z','#e5dfcd');P('M-51 -66L-31 -100L35 -99L1 -67Z',blue);P('M-45 -11L46 -11L46 37L-45 37Z','#6389a7');E(0,12,14,18,'#fff7de',null)},
 book:()=>{P('M-80 -67L-8 -78L76 -56L74 74L-11 58L-80 72Z',cream);P('M-80 -81L-9 -66L-8 58L-80 72Z',tint);P('M-9 -66L76 -82L74 54L-8 58Z',tint);L('M-9 -64L-8 56',dark,5);L('M-57 -47L-28 -41M14 -45L53 -53',cream,3)},
 bottle:()=>{P('M-23 -101L24 -101L25 -58Q58 -44 58 -16L55 75Q-2 88 -55 75L-57 -16Q-54 -47 -23 -60Z',tint);P('M-27 -110L28 -108L26 -88L-26 -89Z',gold);P('M-52 -12L53 -14L53 33L-51 33Z',cream);E(-2,9,12,12,tint)},
 key:()=>{P('M-48 -18L84 -18L85 2L67 2L66 22L46 22L46 2L-48 2Z',gold);E(-57,-10,37,36,gold);E(-57,-10,15,15,'#f9e9c9')},
 ball:()=>{E(0,0,78,78,tint,dark,cream);L('M-71 -29Q-3 -72 73 30M-35 69Q-54 -15 28 -73',cream,7)},
 porridge:()=>{obj.bowl();E(0,-43,69,12,'#d0ac72');for(let i=0;i<12;i++)E(-55+(i%6)*22,-49+Math.floor(i/6)*12,4,3,'#f3dfad',null)},
 apple:()=>{P('M-3 -53Q-82 -105 -82 -3Q-75 72 -24 75Q0 64 20 76Q79 71 82 -7Q83 -91 15 -56Z','#bf4b3b');L('M0 -52Q-3 -74 11 -92',dark,8);P('M8 -78Q31 -111 58 -85Q37 -63 8 -78Z',green)},
 banana:()=>{P('M-74 -73Q-80 46 46 58Q86 55 92 19Q39 46 5 5Q-23 -25 -24 -71Z','#e1bc47');P('M-75 -74L-25 -73L-29 -89L-70 -91Z','#82603a')},
 grapes:()=>{L('M0 -85Q20 -105 36 -89',green,7);for(const [x,y] of [[-35,-43],[4,-48],[40,-36],[-48,-7],[-11,-4],[29,0],[8,35],[-14,61]])E(x,y,26,25,plum,dark,cream)},
 mango:()=>{P('M24 -91Q95 -80 78 -4Q48 79 -25 79Q-87 68 -73 -3Q-62 -66 24 -91Z','#e7a749');P('M23 -83Q41 -110 78 -91Q64 -68 23 -83Z',green)},
 carrot:()=>{P('M-42 -51Q0 -66 42 -51L-10 103Q-19 98 -42 -51Z','#dd8039');L('M-14 -54L-37 -94M0 -57L3 -111M14 -57L42 -91',green,12);L('M-33 -21L-4 -16M-22 21L2 26',dark,3)},
 potato:()=>{P('M-80 -18Q-72 -80 2 -72Q69 -74 80 -18Q97 48 30 74Q-45 92 -77 36Z','#b58b54');for(const [x,y] of [[-38,-24],[25,-35],[43,18],[-18,43]])E(x,y,5,4,'#795635',null)},
 onion:()=>{P('M-5 -83Q-10 -43 -55 -26Q-98 11 -62 56Q-24 95 28 79Q88 64 73 10Q61 -26 12 -53Z','#bd8097');L('M-8 -66Q-60 -7 -28 62M10 -64Q54 -11 28 64',cream,4);L('M-18 81L-26 97M5 82L5 100M24 80L36 96',dark,3)},
 garlic:()=>{P('M0 -76Q-17 -23 -53 -26Q-84 -9 -70 47Q-47 92 0 71Q52 95 71 42Q84 -1 48 -22Q20 -35 0 -76Z','#eee4d1');L('M0 -53Q-24 -9 -15 69M6 -51Q29 -4 18 69','#9a8070',4)},
 tomato:()=>{E(0,8,78,69,'#bd443b',dark,cream);P('M0 -70L13 -38L52 -44L26 -12L-3 -27L-38 -15L-25 -44L-53 -50L-12 -49Z',green)},
 cucumber:()=>{ctx.save();ctx.rotate(-.35);P('M-95 -30Q-121 0 -92 28L86 32Q118 9 94 -29Z',green);L('M-81 -13L80 -10M-80 12L80 15',leaf,5);ctx.restore()},
 pepper:()=>{P('M-37 -61Q-81 -10 -25 56Q11 83 75 68Q22 54 7 -5Q8 -59 -37 -61Z','#c34232');L('M-30 -55Q-34 -81 -7 -88',green,10)},
 corn:()=>{P('M-35 -74Q0 -103 35 -73L45 53Q0 87 -45 53Z','#d9b34a');for(let y=-60;y<53;y+=21)for(let x=-25;x<=25;x+=16)E(x,y,7,9,'#f3cd61','#a47d38');P('M-53 -31Q-49 31 0 79L-31 72Q-81 39 -53 -31Z',green);P('M53 -31Q49 31 0 79L31 72Q81 39 53 -31Z',green)},
 lemon:()=>{P('M-88 0L-71 -14Q-48 -77 0 -68Q51 -72 74 -12L88 0L72 12Q50 72 0 69Q-50 76 -72 13Z','#e5c748')},
 watermelon:()=>{P('M-91 -34Q-76 90 0 91Q77 91 91 -34Z',green);P('M-78 -29Q-61 68 0 69Q61 68 78 -29Z','#d95c56');for(const [x,y] of [[-43,-9],[-20,24],[11,-5],[38,15],[2,49]])E(x,y,3,8,dark,null)},
 coconut:()=>{E(0,0,78,78,'#855b3b',dark,cream);for(const x of [-19,0,19])E(x,-27,7,7,dark,null);L('M-61 -32L-45 49M45 -40L57 24','#b28c61',4)},
 pineapple:()=>{P('M-50 -47Q0 -76 50 -47L63 50Q0 102 -63 50Z',gold);for(let i=-50;i<50;i+=25){L('M'+i+' -43L'+(i+55)+' 57','#93672e',3);L('M'+(-i)+' -43L'+(-i-55)+' 57','#93672e',3)}P('M-40 -45L-61 -105L-18 -76L0 -122L17 -76L51 -105L38 -45Z',green)},
 spoon:()=>{E(0,-60,34,43,'#c4a578',dark,cream);P('M-9 -30L9 -30L12 91L-12 91Z','#bb9360')},
 fork:()=>{P('M-36 -87L-25 -87L-25 -37L-12 -37L-12 -87L0 -87L0 -37L13 -37L13 -87L25 -87L25 -37L37 -87L40 -30L12 7L12 90L-12 90L-12 7L-40 -30Z','#d3c2a7')},
 knife:()=>{P('M-17 10L-21 -93Q44 -82 32 -12L11 13Z','#d7d2c5');P('M-20 9L16 9L19 91L-22 91Z','#805639');E(-1,64,4,4,gold)},
 egg:()=>{P('M0 -87Q-52 -87 -69 9Q-79 85 0 87Q78 85 69 9Q52 -87 0 -87Z','#f4e3c7')},
 chair:()=>{P('M-55 -87L53 -85L52 10L-55 10Z','#a67848');P('M-65 5L63 5L63 28L-65 29Z','#d0a36c');P('M-54 27L-35 27L-38 90L-57 90ZM36 27L55 27L59 90L39 90Z','#9a6f44')},
 door:()=>{P('M-70 -100L72 -98L70 96L-69 96Z','#9d714e');P('M-52 -81L53 -82L50 85L-51 85Z','#a96242');E(34,8,8,8,gold)},
 window:()=>{P('M-83 -80L82 -79L81 80L-82 81Z','#ae8155');P('M-70 -66L69 -66L68 67L-70 67Z','#8fb8bc');L('M0 -66L0 67M-70 0L68 0','#ae8155',12)},
 mirror:()=>{E(0,0,69,92,gold,dark,cream);E(0,0,56,77,'#b4cbca');L('M-37 -40L7 -68M-32 -17L30 -57','#eff6e8',5)},
 clock:()=>{E(0,0,82,82,'#b38b58',dark,cream);E(0,0,67,67,cream);for(let i=0;i<12;i++){let t=i*Math.PI/6;E(Math.cos(t)*53,Math.sin(t)*53,3,3,dark,null)}L('M0 -43L0 0L30 22',dark,6)},
 umbrella:()=>{P('M-96 -7Q-81 -83 0 -89Q78 -85 96 -7Q64 -25 33 -7Q0 -25 -33 -7Q-65 -25 -96 -7Z',plum);L('M0 -89L0 72Q20 98 37 73',dark,7);L('M0 -80Q-40 -62 -33 -7M0 -80Q40 -62 33 -7',cream,3)},
 glasses:()=>{E(-45,0,43,36,'#d2e0d5');E(45,0,43,36,'#d2e0d5');L('M-5 -5Q0 -16 5 -5M-85 -8L-108 -23M85 -8L108 -23',dark,7)},
 lock:()=>{L('M-32 -17L-32 -47Q-32 -91 0 -91Q35 -91 35 -47L35 -17',dark,17);P('M-61 -22L59 -21L57 73L-61 75Z',gold);E(0,10,9,9,dark);L('M0 16L0 36',dark,6)},
 shoe:()=>{P('M-79 -55L-24 -61Q-12 -10 17 -6Q71 -12 93 35L93 54L-87 55Z','#78553f');P('M-89 51L95 51L94 69L-89 70Z',cream);L('M-38 -30L-6 -24M-34 -16L3 -10',cream,4)},
 sock:()=>{P('M-49 -91L17 -91L15 20Q54 12 75 42Q85 75 41 80L-44 80Z',plum);L('M-44 -68L14 -68M-44 -55L14 -55',cream,4)},
 glove:()=>{P('M-43 82L-50 14Q-91 -14 -72 -27Q-54 -39 -36 -13L-39 -71Q-28 -96 -16 -72L-12 -30L-7 -87Q9 -104 20 -83L23 -29L34 -75Q50 -86 57 -66L55 -18L69 -47Q87 -54 91 -33L75 38L50 82Z',plum)},
 hat:()=>{P('M-67 24L-50 -62Q0 -97 50 -62L67 24Z',plum);P('M-98 24Q0 7 98 24L90 48Q0 66 -90 48Z',dark);L('M-56 6L55 6',gold,12)},
 kite:()=>{P('M0 -98L81 -10L0 74L-78 -10Z','#bd5951');P('M0 -98L0 74L-78 -10Z',gold);L('M0 -98L0 74Q39 91 2 115',dark,4);L('M-78 -10L81 -10',cream,3)},
 drum:()=>{P('M-69 -47L-55 65Q0 87 55 65L69 -47Z','#9f5944');E(0,-47,69,22,cream);L('M-58 -31L-37 63L-13 -24L12 71L36 -28L56 62',cream,4)},
 guitar:()=>{P('M-14 -25Q-61 -46 -64 7Q-93 26 -61 72Q-21 108 21 68Q50 32 19 2Q27 -43 -14 -25Z',gold);P('M-9 -16L-9 -109L14 -112L15 -12Z','#825a3e');E(0,29,15,15,dark);for(let x=-5;x<=5;x+=5)L('M'+x+' -108L'+x+' 56',cream,1.5)},
 violin:()=>{P('M-25 -28Q-64 -29 -42 9Q-78 32 -38 77Q0 93 37 77Q71 35 42 9Q61 -30 24 -28L11 -18L11 -105L-11 -105L-11 -18Z','#a9653a');L('M-5 -102L-5 67M5 -102L5 67',cream,2);L('M60 -93L81 80',dark,5)},
 cat:()=>animal('cat'),dog:()=>animal('dog'),rabbit:()=>animal('rabbit'),fish:()=>{P('M-68 0Q-17 -72 54 -30L94 -63L89 64L54 30Q-17 72 -68 0Z',blue);E(-37,-9,9,9,cream);E(-39,-9,4,4,dark,null);L('M11 -31Q-5 0 11 31',cream,4)},
 butterfly:()=>{P('M-8 -5Q-91 -101 -100 -30Q-95 20 -24 16Q-98 74 -37 79Q-6 64 0 15Z',plum);P('M8 -5Q91 -101 100 -30Q95 20 24 16Q98 74 37 79Q6 64 0 15Z',gold);E(0,0,10,54,dark);L('M-2 -50L-21 -78M2 -50L21 -78',dark,4)},
 ant:()=>{for(let x=-46;x<=46;x+=46)E(x,0,27,24,'#734b36');for(let x=-45;x<=45;x+=45)L('M'+x+' -10l-20 -28M'+x+' 10l-20 28',dark,4);L('M-65 -10L-85 -30M-65 10L-85 30',dark,3)},
 turtle:()=>{E(0,0,75,50,green,dark,cream);E(85,3,25,22,leaf);for(const [x,y] of [[-47,-39],[47,-39],[-47,39],[47,39]])E(x,y,22,13,leaf);L('M-40 -35L-20 32M40 -35L20 32M-65 0L65 0',cream,4);E(91,-3,3,3,dark,null)},
 elephant:()=>{E(-12,6,71,58,'#85878b',dark,cream);E(50,-15,39,42,'#929195');E(35,-17,28,37,'#b09196');P('M71 -5Q105 20 89 69Q70 86 57 66L69 51Q77 36 57 12Z','#85878b');for(const x of [-49,-3])P('M'+(x-15)+' 40h30v43h-30Z','#85878b');E(69,-30,4,4,dark,null)},
 tree:()=>{P('M-18 -6L16 -7L29 90L-27 90Z','#8b633e');E(-36,-25,54,56,green);E(34,-27,55,60,leaf);E(-1,-55,57,53,green,dark,cream)},
 flower:()=>{L('M0 10L0 95',green,9);P('M0 68Q-62 29 -63 58Q-42 88 0 68Z',green);for(let i=0;i<6;i++){const t=i*Math.PI/3;E(Math.cos(t)*36,Math.sin(t)*36-25,28,28,'#b75d86',dark,cream)}E(0,-25,25,25,gold)},
 moon:()=>{P('M30 -83Q-56 -72 -73 -2Q-87 67 -17 84Q40 100 76 45Q3 60 -14 -5Q-26 -57 30 -83Z','#e4be63')},
 sun:()=>{for(let i=0;i<12;i++){const t=i*Math.PI/6;L('M'+Math.cos(t)*68+' '+Math.sin(t)*68+'L'+Math.cos(t)*98+' '+Math.sin(t)*98,gold,12)}E(0,0,60,60,'#e5b94b',dark,cream)},
 rain:()=>{obj.cloud();for(const x of [-48,0,48])L('M'+x+' 32l-12 40',blue,9)},
 cloud:()=>{E(-49,-8,47,30,'#eee9df');E(-9,-28,47,44,'#eee9df');E(45,-11,46,32,'#eee9df')},
 sky:()=>{P('M-92 -75L91 -77L89 77L-91 78Z','#547f9e');ctx.save();ctx.scale(.55,.55);obj.cloud();ctx.restore()},
 water:()=>{P('M0 -94Q-14 -60 -58 -6Q-91 54 -36 81Q0 98 37 81Q91 54 58 -6Q14 -60 0 -94Z',blue);L('M-37 16Q-52 49 -22 65','#d9e9e6',5)},
 seed:()=>{P('M-45 35Q-64 -30 51 -68Q68 28 -10 73Z','#986b43');L('M-30 43L36 -48',cream,4)},
 plant:()=>{P('M-57 27L58 27L44 87L-41 87Z',rust);L('M0 27L0 -76',green,8);P('M-1 -23Q-73 -71 -70 -23Q-51 10 -1 -23Z',green);P('M0 -50Q60 -104 76 -65Q55 -23 0 -50Z',leaf)},
 wood:()=>{P('M-84 -35L55 -67L86 -34L77 41L-66 68Z','#997044');E(69,3,27,39,'#c69b64');E(69,3,16,24,'#d7b681');L('M-65 -18L38 -41M-59 16L38 -6',cream,3)},
 glass:()=>{P('M-57 -74L57 -74L45 73L-44 74Z','#b5d2d1');L('M-38 -57L-31 49','#fff8dc',5)},
 metal:()=>{P('M-70 -56L20 -56L53 -23L52 46L18 70L-70 70L-90 30L-88 -18Z','#94989a');E(-17,6,29,28,'#f9e9c9')},
 path:()=>{P('M-80 91L-12 -91L27 -91L85 91Z','#ad916d');L('M-1 88L6 -87',cream,4)},
 juice:()=>{P('M-48 -62L46 -65L40 75L-45 75Z','#d99643');L('M12 -64L18 -105L48 -111',plum,7);P('M-40 -23L39 -23L37 31L-38 31Z',cream);E(0,3,18,18,'#dc9145')},
 foam:()=>{for(const [x,y,r] of [[-55,18,32],[-17,-25,37],[34,-44,30],[57,14,38],[5,36,43]])E(x,y,r,r,'#f7f2e0','#b8c6bc')},
 pair:()=>{ctx.save();ctx.translate(-48,0);ctx.scale(.7,.7);obj.sock();ctx.translate(135,0);obj.sock();ctx.restore()},
 stir:()=>{obj.milk();ctx.save();ctx.translate(52,-45);ctx.rotate(.5);ctx.scale(.7,.7);obj.spoon();ctx.restore();L('M-65 -84Q-92 -114 -117 -82Q-115 -50 -86 -54',rust,5);P('M-91 -62L-79 -53L-100 -47Z',rust)},
 pour:()=>{ctx.save();ctx.translate(-58,-46);ctx.rotate(1.05);ctx.scale(.65,.65);obj.bottle();ctx.restore();L('M-5 -58Q25 -40 27 9',blue,10);ctx.save();ctx.translate(45,48);ctx.scale(.65,.65);obj.cup();ctx.restore()},
 read:()=>{actor('librarian',0,-30,.75);ctx.save();ctx.translate(4,55);ctx.scale(.65,.65);obj.book();ctx.restore()},
 peel:()=>{obj.banana();P('M-20 -17Q-54 44 -88 70L-72 89Q-17 59 9 0Z','#e6be49');L('M-72 74L-13 -10',cream,3)},
 cut:()=>{ctx.save();ctx.translate(-43,20);ctx.scale(.65,.65);obj.apple();ctx.translate(125,-40);ctx.rotate(.65);obj.knife();ctx.restore();L('M-44 -18L-44 67',cream,5)},
 grow:()=>{ctx.save();ctx.translate(-53,25);ctx.scale(.55,.55);obj.seed();ctx.translate(185,-35);obj.plant();ctx.restore();L('M-12 0L28 0',green,6);P('M29 -10L45 0L29 10Z',green)},
 unlock:()=>{L('M-32 -17L-32 -49Q-32 -94 4 -94Q37 -94 37 -57',dark,17);P('M-61 -22L59 -21L57 73L-61 75Z',gold);E(0,10,9,9,dark);L('M0 16L0 36',dark,6);ctx.save();ctx.translate(80,-32);ctx.rotate(-.5);ctx.scale(.55,.55);obj.key();ctx.restore()},
 walk:()=>{actor('jam',0,-5,.9);L('M-78 69L-108 76M-82 40L-112 43',rust,5);L('M-48 94L-10 65M22 70L72 91',dark,13)}
 };
 function animal(type){E(0,40,48,42,type==='cat'?'#b88b59':type==='dog'?'#976c4d':'#b4a29a',dark,cream);
 if(type==='rabbit'){E(-22,-69,16,43,'#b4a29a',dark,cream);E(23,-70,16,47,'#b4a29a',dark,cream);E(-22,-72,7,31,'#c58c9a',null);E(23,-72,7,34,'#c58c9a',null)}
 if(type==='cat'){P('M-52 -20L-50 -72L-12 -41Z','#b88b59');P('M52 -20L50 -72L12 -41Z','#b88b59')}
 if(type==='dog'){E(-47,-20,20,38,'#704b35');E(47,-20,20,38,'#704b35')}
 E(0,-16,48,41,type==='cat'?'#b88b59':type==='dog'?'#976c4d':'#b4a29a',dark,cream);E(-19,-21,6,6,dark,null);E(19,-21,6,6,dark,null);E(0,-5,8,5,'#85546a');L('M-16 5Q0 17 16 5',dark,3);
 if(type==='cat')L('M-44 41Q-97 14 -78 -20','#b88b59',13);
 }
 if(obj[id])obj[id]();else if(/^[1-4]$/.test(id)){ctx.font='bold 144px Georgia';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=dark;ctx.fillText(id,0,8)}else if(id==='swatch'){E(0,0,75,75,tint,dark,cream)}else throw Error('No authored craft geometry: '+id);
 }finally{workshopSurface=previousMaterial}
}
const craftIcons={
 '🥄':'spoon','🍴':'fork','🔪':'knife','🥚':'egg','🍎':'apple','🍌':'banana','🍇':'grapes','🥭':'mango','🥕':'carrot','🥔':'potato','🧅':'onion','🧄':'garlic','🍅':'tomato','🥒':'cucumber','🌶️':'pepper','🌽':'corn','🍋':'lemon','🍉':'watermelon','🥥':'coconut','🍍':'pineapple','🪑':'chair','🚪':'door','🪟':'window','🪞':'mirror','⌚':'clock','☂️':'umbrella','👓':'glasses','🔒':'lock','👞':'shoe','🧦':'sock','🧤':'glove','🧢':'hat','🪁':'kite','🥁':'drum','🎸':'guitar','🎻':'violin','🐈':'cat','🐕':'dog','🐇':'rabbit','🐟':'fish','🦋':'butterfly','🐜':'ant','🐢':'turtle','🐘':'elephant','🌳':'tree','🌷':'flower','🌙':'moon','☀️':'sun',
 '☕':'cup','📕':'book','🥣':'bowl','🥛':'milk','🥣🌾':'porridge','🥛🥄🌀':'stir','🫧':'foam','🍼':'bottle','💧':'water','🌱':'seed','🪴':'plant','🧃':'juice','🌧️':'rain','☁️':'cloud','🌌':'sky','🌃':'moon','🪵':'wood','🔩':'metal','🔑':'key','⚽':'ball','🚶':'walk','🛤️':'path','🧦🧦':'pair','1':'1','2':'2','3':'3','4':'4','🫗':'pour','🧑📖':'read','🍌🔪':'peel','🔪🍎':'cut','🔓':'unlock','🔴🔴':'pair'
};
const swatches={'🔴':'#c44239','🟢':'#387c4b','🟡':'#e9c336','⚪':'#faf5e6','🔵':'#315f98','⚫':'#27262a'};
const craftTints={red:'#c44239',blue:'#315f98',green:'#387c4b',yellow:'#e9c336',black:'#27262a',white:'#faf5e6'};
function craftIcon(icon,semantic){
 craftBackdrop();ctx.save();ctx.translate(600,259);ctx.scale(1.93,1.93);
 if(swatches[icon])craftObject('swatch',swatches[icon]);else if(semantic==='glass')craftObject('glass');else if(semantic==='grow')craftObject('grow');else if(semantic==='night'){cut('M-92 -75L92 -75L92 75L-92 75Z','#34334b');craftObject('moon')}else if(semantic==='combined'){ctx.translate(-43,0);ctx.scale(.65,.65);craftObject('swatch',craftTints.red);ctx.translate(135,0);craftObject('swatch',craftTints.red)}else craftObject(craftIcons[icon]||icon);
 ctx.restore();
}
function craftStillLife(item,color,quantity,variant,comparison){
 craftBackdrop();
 const draw=(id,x,scale)=>{ctx.save();ctx.translate(x,263);ctx.scale(scale,scale);craftObject(id,craftTints[color]||'#a85c43');ctx.restore()};
 if(comparison){draw(item,comparison.swap?780:420,comparison.large===1?1.85:comparison.large===-1?.9:1.45);draw(comparison.other,comparison.swap?420:780,comparison.large===-1?1.85:comparison.large===1?.9:1.45)}
 else{const scale=quantity===1?1.93:quantity===2?1.55:quantity===3?1.24:1.05;const step=quantity<=2?300:245;for(let i=0;i<quantity;i++)draw(item,600+(i-(quantity-1)/2)*step,scale)}
}
// Canon-derived puppet silhouettes; stage host is independent of the current answer.
function actor(id,x,y,s=1){
 if(typeof woodlandMode!=='undefined'&&woodlandMode){wwActor(id,x,y,s,{pose:id==='jam'?'walk':'still'});return;}
 const previousMaterial=workshopSurface;workshopSurface='fur';
 ctx.save();ctx.translate(x,y);ctx.scale(s,s);
 const D=(x,y,a,b,col,e='#33232b',st=null)=>disc(x,y,a,b,col,e,st);
 const P=(d,col,e='#33232b',st='#c4a079')=>cut(d,col,e,st);
 const L=(d,col,w=5)=>thread(d,col,w);
 const eye=(x,y,r,col='#f6e2bf',p=4)=>{D(x,y,r,r,col);D(x+1,y-1,p,p,'#211820',null);D(x-2,y-3,2,2,'#fff4d4',null)};
 const fang=(x,y,col='#f8e6c2')=>P('M'+x+' '+y+'l12 0 -5 19Z',col,null,null);
 const fur=(color,count=36)=>{for(let i=0;i<count;i++){const t=i*2.399,x=Math.cos(t)*(48+(i%4)*3),y=Math.sin(t)*(47+(i%5)*2);L('M'+x+' '+y+'l'+Math.cos(t)*12+' '+Math.sin(t)*12,color,2)}};
 if(id==='iggy'){P('M-28 -1L28 0L35 90L-35 90Z','#77536b','#38252b','#d9a54c');for(let i=0;i<4;i++){let y=12+i*22;L('M-8 '+(y-7)+'l16 14M8 '+(y-7)+'l-16 14','#e3a542',5)}P('M-33 -54Q-50 -73 -37 -98Q-25 -65 -12 -61Z','#712e43');P('M33 -54Q50 -73 37 -98Q25 -65 12 -61Z','#712e43');D(0,-42,38,38,'#b58a48');eye(0,-42,29,'#e8b457',12)}
 else if(id==='zephyr'){for(const sign of [-1,1]){ctx.save();ctx.scale(sign,1);P('M9 -11Q111 -108 117 -36Q110 9 30 16Q101 20 77 75Q37 83 8 28Z','#614553','#38232c','#d0a34c');P('M17 -8Q81 -67 99 -37Q79 -7 17 3Z','#30252c',null,'#b78d45');D(77,-29,13,13,'#d79831');L('M20 0L76 -30M35 -8l5 -20M48 -17l20 3','#d9a344',3);P('M13 28Q55 68 63 65L58 79Q23 75 13 28Z','#e6cba0',null,null);ctx.restore()}D(0,16,14,49,'#693243');D(0,-35,22,19,'#2f252c');L('M-10 -46Q-55 -94 -63 -58M10 -46Q55 -94 63 -58','#2f252c',7);D(0,-4,13,11,'#b98a3e');D(0,0,6,9,'#e5a83d');D(0,69,7,10,'#e5a83d')}
 else if(id==='pumpkin'){L('M-44 19Q-86 35 -81 11M44 19Q86 35 81 11M-22 48L-28 75M21 48L29 75','#34262b',7);D(-29,80,21,11,'#c76d32');D(29,80,21,11,'#c76d32');D(0,0,63,58,'#b95726');for(const x of [-40,-20,3,27,43])D(x,0,22,55,'#d77a30','#8b3d2b','#c55c31');fur('#d89752');L('M0 -55Q5 -86 26 -89','#a8865b',10);P('M-4 -53Q-56 -87 -59 -54Q-31 -39 -4 -53Z','#637342');L('M22 -57Q60 -94 66 -58','#859054',5);eye(-19,-7,23,'#f0d8b8',8);eye(25,-11,18,'#f0d8b8',6);L('M-47 -34L-5 -13M7 -14L45 -39','#2d2226',9);fang(-19,19);fang(26,16)}
 else if(id==='librarian'){P('M-38 18L38 18L65 92L-66 92Z','#322b29');P('M-43 19L-69 66L-8 47L0 32L11 47L69 67L42 18Z','#792e45');for(const [x,y] of [[-19,61],[17,70],[37,83],[-35,83]])D(x,y,6,6,'#c68b4d',null);D(-26,94,21,9,'#694a38');D(25,94,21,9,'#694a38');P('M-38 32Q-87 5 -67 -56Q-43 -91 12 -65Q68 -86 73 -14L48 51Z','#673823');L('M-43 -52Q-82 -88 -45 -91M44 -52Q77 -88 42 -94','#8c613c',13);P('M-50 -26L-79 -39L-64 -5Z','#dca276');P('M50 -26L79 -39L64 -5Z','#dca276');D(0,-11,48,43,'#e6a36f');L('M-58 -43Q-24 -76 8 -50M-61 -33Q-78 0 -60 36','#9c5835',10);eye(-18,-18,12,'#fff0d5',6);eye(18,-18,12,'#fff0d5',6);L('M-33 -30h29v24h-29zM4 -30h29v24h-29zM-4 -18h8','#d9c7a0',2.8);L('M-33 -15l-7 39M33 -15l7 39','#d9c7a0',2);D(0,-4,9,6,'#bf7660');D(-28,5,8,5,'#c77c68',null);D(28,5,8,5,'#c77c68',null);L('M-21 13Q0 30 21 13','#71352d',6);L('M-20 31Q0 48 20 31','#281f20',4);L('M-7 44Q-14 34 -2 38L8 47Q17 39 8 36L-7 44','#d7c6a6',2.7)}
 else {const rabbit=id==='rabbit',jelly=id==='jelly',jam=id==='jam',pres=id==='preserves';const base=rabbit?'#242127':'#807079',purple=rabbit?'#772c43':'#754867';if(rabbit){P('M-43 5L-91 61L-60 93L65 93L88 62L44 5Z','#6e263e');P('M-34 24L34 24L44 91L-44 91Z','#322c2b');P('M-36 14L0 29L36 14L18 44L0 34L-18 44Z','#e6d0a8');D(0,35,8,9,'#b64532')}
 else{D(0,48,jam?34:43,jam?58:42,base);D(-32,84,20,15,purple);D(32,84,20,15,purple);if(jelly||pres)L('M44 42Q92 20 68 -5',purple,12)}
 if(jelly){P('M-48 -18L-60 -93L-12 -51Z',purple);P('M49 -19L59 -94L14 -52Z',purple)}
 else {P('M-29 -43Q-86 -117 -82 -58Q-76 -10 -52 11L-32 -10Z',base);P('M27 -43Q80 -113 84 -55Q82 -11 52 11L32 -10Z',base);P('M-38 -44Q-70 -88 -69 -58L-54 -5Z',purple);P('M38 -44Q70 -87 69 -55L54 -5Z',purple)}
 D(0,-7,53,44,base);fur(rabbit?'#393039':'#a29792');for(let i=0;i<8;i++)L('M'+(-32+i*9)+' -39l'+(i%2?10:-8)+' -19',purple,3);
 if(pres){D(-20,-13,17,17,'#e2c9a6');D(20,-9,16,16,purple);for(const x of [-20,20]){L('M'+(x-5)+' -17l10 10M'+(x+5)+' -17l-10 10','#33252d',3)}}
 else{eye(-20,-12,rabbit?15:jam?17:14,rabbit?'#ffbf39':'#eadbc2',rabbit?4:5);eye(22,-17,rabbit?13:jam?16:13,rabbit?'#ffbf39':'#eadbc2',4);if(jelly)L('M-41 -32L-7 -17M7 -20L40 -39','#42333c',7)}
 D(0,2,10,7,purple);if(jam||pres||rabbit){D(0,20,jam?30:22,jam?24:15,'#2b2029');if(jam)D(10,37,12,27,'#be8296');if(rabbit)D(5,28,9,9,'#aa4a4c')}fang(-17,12,rabbit?'#ffbf39':'#f5e7c8');fang(13,12,rabbit?'#ffbf39':'#f5e7c8');}
 ctx.restore();workshopSurface=previousMaterial;
}
const craftCast=['pumpkin','librarian','jelly','jam','preserves','zephyr','rabbit','iggy'];
const craftCastNames=['Pumpkin Sprite','Librarian Monster','Jelly','Jam','Preserves','Zephyr','Vampire Rabbit','Iggy'];
let lastHost=-1;
function craftHost(level){let i=(level-1)%craftCast.length;if(i===lastHost)return;const canvas=document.getElementById('host');if(!canvas||!canvas.getContext)return;const previous=ctx;ctx=canvas.getContext('2d');try{ctx.clearRect(0,0,240,240);actor(craftCast[i],120,120,.98);canvas.setAttribute('aria-label',craftCastNames[i]);lastHost=i}finally{ctx=previous}}
