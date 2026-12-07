/* Woodland Witch Gothic Chibi v1 — authored vector primitives.
   Deliberately no textures, noise, filters, raster dependencies or per-frame work.
   All coordinates are local to a 220x220-ish actor/prop design space. */
let woodlandMode=false;
const WOODLAND_VERSION='woodland-chibi-v2';
const WW=Object.freeze({ink:'#281b21',cream:'#fff1d7',moss:'#607a39',leaf:'#9bc34e',ruby:'#d94734',plum:'#74405f',gold:'#edab39',bark:'#79472e',amber:'#ffcd65',black:'#27232e'});
const wwPaths=new Map();
function wwPath(d){let p=wwPaths.get(d);if(!p){p=new Path2D(d);if(wwPaths.size>=320)wwPaths.delete(wwPaths.keys().next().value);wwPaths.set(d,p);}return p;}
function wwShade(color,amount){if(typeof color!=='string'||!/^#[0-9a-f]{6}$/i.test(color))return color;return '#'+[1,3,5].map(i=>{const n=parseInt(color.slice(i,i+2),16);return Math.round(amount>=0?n+(255-n)*amount:n*(1+amount)).toString(16).padStart(2,'0')}).join('');}
function wwFill(color,x1=-80,y1=-90,x2=80,y2=90){const g=ctx.createLinearGradient(x1,y1,x2,y2);g.addColorStop(0,wwShade(color,.35));g.addColorStop(.43,color);g.addColorStop(1,wwShade(color,-.33));return g;}
function wwP(d,color,edge=WW.ink,width=3.8,shade=true){const c=ctx,p=wwPath(d);c.save();c.lineJoin='round';c.lineCap='round';if(color){c.fillStyle=shade?wwFill(color):color;c.fill(p);}if(edge){c.strokeStyle=edge;c.lineWidth=width*1.18;c.stroke(p);}c.restore();}
function wwE(x,y,rx,ry,color,edge=WW.ink,width=3.8,shade=true){const c=ctx;c.save();c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=shade?wwFill(color,x-rx,y-ry,x+rx,y+ry):color;c.fill();if(edge){c.strokeStyle=edge;c.lineWidth=width*1.18;c.stroke();}c.restore();}
function wwL(d,color=WW.ink,w=4){wwP(d,null,color,w,false);}
function wwLeaf(x,y,scale=1,angle=0,color=WW.leaf){ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.scale(scale,scale);wwP('M0 0Q-19 -29 2 -45Q24 -27 0 0Z',color,WW.ink,2.5);wwL('M0 0L2 -34',wwShade(color,-.35),2.4);ctx.restore();}
function wwBackdrop(c=ctx,mode='study',frame=true){
 const palettes={study:['#fff8e6','#e9c994'],storm:['#f5dfc0','#b8acd3'],night:['#e5eaf7','#aaa2c5'],tender:['#fff1df','#e9b8b6'],strain:['#fff3d9','#d8c69e']};
 const [a,b]=palettes[mode]||palettes.study;const g=c.createRadialGradient(600,215,40,600,240,730);g.addColorStop(0,a);g.addColorStop(.7,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(0,0,1200,510);
 if(!frame)return;const prev=ctx;ctx=c;
 try{
 // Intentionally illustrated, not photographic: a strong thin ink border,
 // curved vines, ruby berries and golden-green leaves at the far edges.
 wwP('M36 14H1164Q1186 14 1186 36V474Q1186 496 1164 496H36Q14 496 14 474V36Q14 14 36 14Z',null,'#5d4533',5,false);
 for(const x of [0,1200])for(const y of [0,510]){
 c.save();c.translate(x,y);c.scale(x? -1:1,y?-1:1);
 wwL('M29 129Q32 49 110 31Q152 22 205 25','#586f38',7);
 wwLeaf(54,73,1.05,-.72,'#7b9b3c');wwLeaf(87,45,.92,1.42,'#b3b74c');wwLeaf(134,30,.92,.82,'#799d44');wwLeaf(29,112,.76,-.96,'#b5be59');
 wwE(70,94,9,9,'#bf392f');wwE(85,89,8,8,'#d65438');wwE(78,106,8,8,'#a42b30');
 c.restore();
 }
 }finally{ctx=prev;}
}
function wwOrnament(x,y,s=1,color='#fff1d7'){
 ctx.save();ctx.translate(x,y);ctx.scale(s,s);
 // One small botanical crest, never a second vocabulary object.
 wwL('M0 22Q-2 0 0 -24',color,2.8);
 for(const [dx,dy,angle] of [[-2,13,-.9],[2,3,.9],[-2,-7,-.75]]){ctx.save();ctx.translate(dx,dy);ctx.rotate(angle);wwP('M0 0Q-12 -10 0 -21Q13 -10 0 0Z',color,null,0,false);ctx.restore();}
 wwE(0,-26,4,4,color,null,0,false);ctx.restore();
}
const wwDefault={apple:'#dc4737',cup:'#8fba64',bowl:'#d97d40',book:'#805077',milk:'#f9f3df',ball:'#ca5d76',bottle:'#5897a0',key:'#dda83b',swatch:'#c44239',flower:'#cc6484',rabbit:'#d1bda0'};
function wwProp(id,tint){const c=ctx,p=WW,base=tint||wwDefault[id]||'#ba774a';
 switch(id){
 case 'apple':
  wwP('M0 -49C-30 -80 -83 -65 -86 -8C-89 42 -58 84 -23 80Q0 71 23 80C58 84 88 40 86 -9C83 -64 30 -80 0 -49Z',base);
  wwP('M0 -52Q-7 -77 11 -97L21 -92Q7 -76 9 -51Z',p.bark);wwLeaf(12,-81,1.12,1.22,p.leaf);wwP('M-63 -30Q-57 -51 -34 -54Q-20 -52 -28 -42Q-44 -38 -47 -21Q-53 -12 -63 -30Z','#fff1cd',null,0,false);return true;
 case 'cup':{
  // Distinct curled handle, rounded pottery silhouette and large enamel highlights.
  wwP('M60 -38C124 -77 144 -9 106 25Q88 41 59 23L64 4Q88 18 100 -4Q111 -28 65 -16Z',base,p.ink,5.5);
  wwP('M-79 -59Q-83 16 -61 55Q-44 78 0 79Q46 78 62 55Q81 15 79 -59Z',base,p.ink,5.5);
  wwE(0,-58,79,24,wwShade(base,.47),p.ink,5);
  wwE(0,-57,66,14,'#63382c',p.ink,3);
  wwL('M-60 -32Q-61 2 -49 26',wwShade(base,.66),9);
  wwL('M-46 51Q-1 76 48 51',wwShade(base,-.30),4);
  wwOrnament(12,14,1.12,wwShade(base,.83));return true;}
 case 'bowl':{
  // Wide, shallow, footed silhouette; visibly distinct from the handled cup.
  wwP('M-36 59Q0 69 36 59L42 74Q0 85 -42 74Z',base,p.ink,5);
  wwP('M-103 -27Q-90 43 -52 60Q0 78 52 60Q90 43 103 -27Z',base,p.ink,5.5);
  wwE(0,-28,103,30,wwShade(base,.35),p.ink,5.5);
  wwE(0,-27,88,20,wwShade(base,-.27),p.ink,3);
  wwL('M-77 3Q-62 26 -46 35',wwShade(base,.65),9);
  wwL('M-49 43Q0 62 49 43',wwShade(base,-.32),4);
  wwOrnament(12,34,.65,wwShade(base,.82));return true;}
 case 'book':
  wwP('M-89 -69Q-43 -87 0 -65Q46 -87 89 -68L89 72Q46 59 0 82Q-43 59 -89 74Z',base);wwP('M-80 -73Q-37 -86 0 -61Q37 -86 80 -73L80 58Q39 52 0 74Q-39 52 -80 59Z',p.cream);wwL('M0 -61V74',p.ink,4);for(let y=-36;y<=35;y+=23){wwL('M-65 '+y+'Q-37 '+(y-9)+' -16 '+(y+6),'#b29b79',2.5);wwL('M16 '+(y+6)+'Q38 '+(y-9)+' 65 '+y,'#b29b79',2.5);}return true;
 case 'milk':
  wwP('M-62 -61L-28 -108H36L67 -63L62 89H-62Z','#fff6e4',p.ink,5);
  wwP('M-62 -61L-28 -108H36L-5 -61Z','#72b2c9',p.ink,4);
  wwP('M-62 -61H-5V89H-62Z','#d3e6e2',p.ink,4);
  wwP('M-62 -18H62V54H-62Z','#397aa4',p.ink,4);
  wwP('M25 -9Q-6 26 25 43Q56 26 25 -9Z','#fff8e9',p.ink,2.5);
  wwL('M-50 -47V-27','#ffffff',7);
  wwL('M-22 -101H28','#deeff0',5);return true;
 case 'key':
  wwP('M-34 -10L93 -10L93 8L76 8V24H56V8H-34Z','#e8ad40',p.ink,5);
  wwE(-53,-4,43,43,'#e8ad40',p.ink,5);wwE(-53,-4,19,19,'#fff2d5',p.ink,4,false);
  wwL('M-76 -30Q-64 -39 -49 -36','#ffe8a1',7);return true;
 case 'ball':
  wwE(0,0,88,88,base,p.ink,5);
  wwP('M-75 -45Q-35 -77 10 -87Q-26 -38 -7 9Q14 52 53 69Q32 85 4 87Q-30 55 -39 13Q-49 -26 -75 -45Z',wwShade(base,.37),p.ink,4);
  wwL('M-48 -49Q-35 -66 -17 -69',wwShade(base,.77),8);return true;
 case 'rabbit':case 'cat':case 'dog':
  wwAnimal(id);return true;
 default:return false;
 }}
function wwAnimal(id){const p=WW,fur=id==='rabbit'?'#c9b394':id==='cat'?'#bd8253':'#b48a64';
 wwE(0,47,58,42,fur);wwE(-36,77,22,15,fur);wwE(36,77,22,15,fur);
 if(id==='rabbit'){for(const k of [-1,1]){ctx.save();ctx.scale(k,1);wwP('M17 -38Q13 -112 43 -116Q70 -109 54 -33Z',fur);wwP('M28 -47Q27 -104 43 -102Q57 -96 45 -46Z','#e4a19d',null);ctx.restore();}}
 else if(id==='cat'){wwP('M-58 -35L-57 -90L-12 -54Z',fur);wwP('M58 -35L57 -90L12 -54Z',fur);wwL('M51 55Q113 49 83 1',fur,18);}
 else{wwE(-53,-29,22,46,'#79543e');wwE(53,-29,22,46,'#79543e');}
 wwE(0,-12,62,49,fur);wwFace({gaze:0,expression:'happy',small:true,fang:false});}
function wwFace({gaze=0,expression='happy',small=false,fang=true}={}){
 const p=WW,ey=-13,ex=small?25:31,rx=small?20:27,ry=small?24:31;
 for(const sign of [-1,1]){const x=ex*sign;wwE(x,ey,rx,ry,p.cream,p.ink,3.4,false);const gx=expression==='overwhelmed'?sign*7:gaze*8;const gy=expression==='tired'?5:0;wwE(x+gx,ey+gy,rx*.67,ry*.72,'#362622',null,0);wwE(x+gx-5,ey+gy-9,rx*.23,ry*.19,'#fff8e9',null,0,false);wwE(x+gx+5,ey+gy+8,rx*.09,ry*.08,'#fff8e9',null,0,false);if(expression==='tired')wwL('M'+(x-rx)+' '+(ey-4)+'Q'+x+' '+(ey+4)+' '+(x+rx)+' '+(ey-4),p.ink,4);}
 if(expression==='worried'||expression==='overwhelmed'){wwL('M-51 -50Q-35 -65 -15 -51M15 -51Q35 -65 51 -50',p.ink,4);}
 else if(expression==='determined'){wwL('M-53 -48L-13 -40M13 -40L53 -48',p.ink,5);}
 else{wwL('M-47 -49Q-35 -57 -24 -51M24 -51Q35 -57 47 -49',p.ink,3);}
 wwE(-45,17,10,5,'#db7969',null,0,false);wwE(45,17,10,5,'#db7969',null,0,false);wwE(0,12,5,3,'#a75b4d',null,0);
 if(expression==='worried'||expression==='tired'||expression==='overwhelmed'){wwP('M-18 32Q-8 16 0 24Q10 16 18 32Q0 40 -18 32Z','#60322d',p.ink,2.5);}
 else{wwP('M-22 24Q0 32 22 24Q18 49 0 48Q-17 47 -22 24Z','#49232a',p.ink,2.6);wwE(0,42,9,5,'#d77c83',null,0,false);if(fang){wwP('M-15 27L-5 29L-10 38Z',p.cream,null,0,false);wwP('M15 27L5 29L10 38Z',p.cream,null,0,false);}}
}
const WW_CAST=Object.freeze({librarian:{head:'#f4be82',hair:'#a5422f',cloak:'#60783c',hat:true},rabbit:{head:'#302a38',hair:'#2d2430',cloak:'#852d49',ears:'rabbit'},jelly:{head:'#a66f99',hair:'#6a3f65',cloak:'#526d40',ears:'cat'},jam:{head:'#81a34b',hair:'#547435',cloak:'#9d4437',mushroom:true},preserves:{head:'#bc7c96',hair:'#77445e',cloak:'#6c7e38',mushroom:true},pumpkin:{head:'#e98838',hair:'#b54d25',cloak:'#55733d',pumpkin:true},iggy:{head:'#dba63c',hair:'#9a6730',cloak:'#753e60',cyclops:true},zephyr:{head:'#a6a0c8',hair:'#6b5c8c',cloak:'#633f65',wings:true}});
function wwActor(id,x=0,y=0,s=1,{pose='still',expression='happy',gaze=0}={}){
 const c=ctx,p=WW,a=WW_CAST[id]||WW_CAST.jam; c.save();c.translate(x,y);c.scale(s,s);
 // Articulated limbs: pose is geometric, not a full image swap.
 const poses={still:[[-45,50,-61,76],[45,50,61,76],[-22,82,-24,101],[22,82,24,101]],leap:[[-45,43,-80,17],[45,43,84,17],[-22,80,-61,69],[22,80,72,62]],offer:[[-43,49,-62,71],[43,49,82,54],[-22,82,-24,101],[22,82,24,101]],balance:[[-43,42,-86,13],[43,42,86,13],[-22,82,-39,102],[22,82,45,80]],push:[[-43,48,15,39],[43,48,89,30],[-22,82,-40,101],[22,82,52,96]],tiptoe:[[-45,43,-88,32],[45,43,88,32],[-22,82,-25,104],[22,82,58,72]],slumped:[[-45,48,-62,17],[45,50,63,78],[-22,82,-24,101],[22,82,24,101]],secretive:[[-45,48,-76,66],[45,48,72,42],[-22,82,-24,101],[22,82,24,101]],walk:[[-45,45,-72,60],[45,45,66,26],[-22,82,-62,100],[22,82,61,87]]};
 const limbs=poses[pose]||poses.still;
 if(a.wings){for(const k of [-1,1]){c.save();c.scale(k,1);wwP('M26 30Q90 -35 105 5Q120 55 42 73Z','#98659c');wwL('M40 35L88 9','#e2b6d6',3);c.restore();}}
 for(const [sx,sy,ex,ey] of limbs.slice(2)){wwL('M'+sx+' '+sy+'Q'+sx+' '+ey+' '+ex+' '+ey,p.ink,19);wwL('M'+sx+' '+sy+'Q'+sx+' '+ey+' '+ex+' '+ey,a.cloak,12);wwE(ex,ey,15,9,p.bark);}
 wwP('M-33 28Q-55 45 -54 83Q0 104 54 83Q55 45 33 28Z',a.cloak);wwP('M-40 29L0 53L40 29L30 55L0 66L-30 55Z',wwShade(a.cloak,.22));wwE(0,52,7,7,p.gold);
 for(const [sx,sy,ex,ey] of limbs.slice(0,2)){const d='M'+sx+' '+sy+'Q'+((sx+ex)/2)+' '+(sy+8)+' '+ex+' '+ey;wwL(d,p.ink,19);wwL(d,a.cloak,12);wwE(ex,ey,10,11,a.head);}
 if(a.ears==='rabbit'){for(const k of [-1,1]){c.save();c.scale(k,1);wwP('M14 -39Q10 -113 38 -119Q67 -115 55 -36Z',a.head);wwP('M25 -48Q24 -108 39 -104Q51 -98 43 -47Z','#ad5270',null);c.restore();}}
 if(a.ears==='cat'){wwP('M-62 -34L-66 -89L-15 -54Z',a.hair);wwP('M62 -34L66 -89L15 -54Z',a.hair);}
 if(a.hat){wwP('M-53 -28Q-92 17 -67 58L-37 40Q-17 57 1 40Q46 65 69 30L66 -37Z',a.hair);}
 wwE(0,-9,66,55,a.head);
 if(a.pumpkin){wwL('M-25 -61Q-39 -10 -25 39M25 -61Q39 -10 25 39','#bf692f',3);wwP('M-9 -58Q-9 -82 15 -86L25 -73L10 -58Z',p.moss);}
 if(a.hat){wwP('M-65 -27Q-68 -77 5 -74Q44 -77 64 -39L40 -29Q25 -39 18 -54Q8 -26 -7 -29Q-17 -39 -18 -53Q-35 -24 -65 -27Z',a.hair);wwP('M-57 -57Q-39 -109 -4 -122Q22 -128 41 -99L49 -61Z',p.moss);wwP('M-87 -55Q-8 -82 84 -53Q95 -39 66 -34Q-3 -44 -77 -35Q-102 -36 -87 -55Z',p.moss);wwP('M-45 -73L48 -72L51 -60L-49 -60Z',p.bark);wwP('M-7 -78H15V-58H-7Z',p.gold);wwLeaf(42,-65,.6,.9,p.leaf);}
 if(a.mushroom){wwP('M-84 -48Q-86 -103 -12 -111Q65 -117 86 -49Q42 -34 0 -42Q-46 -32 -84 -48Z',id==='jam'?p.ruby:p.plum);for(const [u,v,r] of [[-43,-65,11],[-8,-91,12],[39,-71,13],[9,-53,7]])wwE(u,v,r,r*.74,p.cream,null,0,false);}
 if(a.cyclops){wwE(0,-12,37,38,p.cream);wwE(gaze*7,-12,21,24,'#372621',null);wwE(gaze*7-7,-21,7,7,p.cream,null);wwL('M-17 37Q0 50 17 37',p.ink,4);}
 else wwFace({gaze,expression,fang:true});
 if(id==='librarian'){wwL('M-56 -17Q-55 17 -31 17Q-7 17 -7 -17M7 -17Q7 17 31 17Q55 17 56 -17M-7 -17Q0 -23 7 -17','#966c3d',2.5);}
 c.restore();
}
