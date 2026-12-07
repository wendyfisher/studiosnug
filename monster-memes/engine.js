(()=>{

"use strict";
// Existing generated photographic-style assets only. Board crops are source-pixel rectangles,
// not new poses; generic reaction creatures are not relabeled as named characters.
const ASSETS=[{"id":"button-eye-cat","name":"Button-eyed existential cat","mood":"dorky","src":"/assets/materials/memes/reaction-library/monster-puppets/button-eye-cat.webp","description":"bewildered"},{"id":"horned-cat-gremlin","name":"Horned cat gremlin","mood":"sinister","src":"/assets/materials/memes/reaction-library/monster-puppets/horned-cat-gremlin.webp","description":"feral"},{"id":"two-cat-disaster","name":"Two-cat disaster","mood":"unhinged","src":"/assets/materials/memes/reaction-library/monster-puppets/two-cat-disaster.webp","description":"chaotic joy"},{"id":"box-cat-tragedy","name":"Cardboard box tragedy","mood":"embarrassed","src":"/assets/materials/memes/reaction-library/monster-puppets/box-cat-tragedy.webp","description":"melodramatic sadness"},{"id":"flour-catastrophe","name":"Flour catastrophe","mood":"embarrassed","src":"/assets/materials/memes/reaction-library/monster-puppets/flour-catastrophe.webp","description":"regret"},{"id":"crooked-eye-goblin","name":"Crooked-eyed goblin","mood":"unhinged","src":"/assets/materials/memes/reaction-library/monster-puppets/crooked-eye-goblin.webp","description":"unhinged enthusiasm"},{"id":"toaster-incident","name":"The toaster incident","mood":"unhinged","src":"/assets/materials/memes/reaction-library/monster-puppets/toaster-incident.webp","description":"panic"},{"id":"tea-tower","name":"The tea tower","mood":"dorky","src":"/assets/materials/memes/reaction-library/monster-puppets/tea-tower.webp","description":"overconfidence"},{"id":"cake-scandal","name":"Cake scandal","mood":"embarrassed","src":"/assets/materials/memes/reaction-library/monster-puppets/cake-scandal.webp","description":"guilt"},{"id":"tiny-hat-tragedy","name":"Tiny hat tragedy","mood":"dorky","src":"/assets/materials/memes/reaction-library/monster-puppets/tiny-hat-tragedy.webp","description":"dramatic despair"},{"id":"pumpkin","name":"Pumpkin Sprite · tiny villain","mood":"sinister","src":"/assets/characters/pumpkin-sprite/pumpkin-sprite-style-board-v1.webp","crop":[16,142,449,500],"description":"Fiercely frowning handmade pumpkin"},{"id":"librarian","name":"Librarian Monster · tea time","mood":"cozy","src":"/assets/characters/librarian-monster-display.webp","description":"Smiling Librarian Monster resting a cheek on a paw"},{"id":"jelly","name":"Jelly · fierce little beast","mood":"sinister","src":"/assets/characters/jelly/canon-portrait.webp","description":"Canonical scraggly kitten-like puppet"},{"id":"jam","name":"Jam · floppy delight","mood":"unhinged","src":"/assets/characters/jam/canon-portrait.webp","description":"Tongue-out shaggy hyena-like puppet"},{"id":"preserves","name":"Preserves · button-eyed stare","mood":"dorky","src":"/assets/characters/preserves/canon-portrait.webp","description":"Shaggy puppy puppet with mismatched button eyes"},{"id":"iggy","name":"Iggy · suspiciously observant","mood":"cozy","src":"/assets/characters/letter-i/i-portrait.webp","description":"One-eyed felt letter beside a mug"},{"id":"zephyr","name":"Zephyr · drawn to the light","mood":"cozy","src":"/assets/characters/zephyr/zephyr-master.webp","crop":[0,0,1122,665],"description":"Nonanthropomorphic embroidered moth with open wings"},{"id":"rabbit-carrot","name":"Vampire Rabbit · carrot fixation","mood":"unhinged","src":"/assets/characters/vampire-rabbit-reference-sheet.webp","crop":[1125,650,191,336],"description":"Amber-eyed black vampire rabbit clutching a carrot"},{"id":"rabbit-scheme","name":"Vampire Rabbit · scheming","mood":"sinister","src":"/assets/characters/vampire-rabbit-reference-sheet.webp","crop":[1250,340,136,210],"description":"Amber-eyed black vampire rabbit narrowing his eyes"},{"id":"rabbit-tea","name":"Vampire Rabbit · tea and teeth","mood":"dorky","src":"/assets/characters/vampire-rabbit-reference-sheet.webp","crop":[0,236,436,784],"description":"Tongue-out black vampire rabbit with tea"}];
const URL_CANON="https://studiosnug.wendywisemanfisher.workers.dev/monster-memes/";
const pick=a=>a[Math.floor(Math.random()*a.length)];
const $=id=>document.getElementById(id);
const MOODS=["dorky","unhinged","sinister","embarrassed","cozy"];

/* Relatable Menagerie caption dialect. One caption, familiar grammar, occasional
   grabby-mitts and kerfluffle. The expression supplies the punchline. */
const CAPTION_PACKS={"social":["I type “{msg}”, erase it, and type it {n} times.","I send “{msg}” and then reread it {n} times.","I spend {m} minutes deciding whether “{msg}” sounds too enthusiastic.","I wait {m} minutes to reply so nobody knows I had my phone in my grabby-mitts the whole time.","I check my sent email {n} times to see if “{msg}” sounds rude.","I spend {m} minutes writing an email that contains {small} words.","I wave at someone who meant to wave at the person behind me and consider moving to another town.","I rehearse my phone call {n} times and forget my own name.","I hear the doorbell and freeze with {snack} in my grabby-mitts.","I say goodbye to someone and then walk in the same direction for {m} minutes."],"domestic":["I open the refrigerator {n} times and expect different snacks.","I tap “Remind me tomorrow” for the {ord} time.","I eat {snack} over the sink at {time} so I don't have to wash a plate.","I write “{task}” on {small} to-do lists instead of doing it.","I spend {m} minutes looking for the phone in my grabby-mitts.","I enter the kitchen {n} times and forget why.","I spend {m} minutes organizing my to-do list and then need a nap.","I empty the dishwasher and reward myself with {m} minutes on the sofa."],"biscuit":["I open a packet of biscuits to eat one and discover {small} crumbs in my lap.","I buy biscuits for guests who won't arrive for {small} days.","I hide the biscuits from myself and find them {m} minutes later.","I count the biscuits before offering anyone one.","I eat {small} biscuits while deciding what to have for dinner."],"cake":["I cut a tiny slice of cake {n} times.","I eat cake over the sink at {time} so I don't have to wash a plate.","I trim the edge of the cake until I have eaten {small} slices.","I buy a cake for tomorrow and inspect it with my grabby-mitts at {time}.","I open the cake box {n} times just to check on it."],"yarn":["I spend {cash} on {craft} supplies for a project I will abandon by {day}.","I buy {n} skeins of yarn for a project that requires one.","I watch {n} tutorials on {craft} before I have finished my tea.","I buy another {craft} kit while the first {small} kits watch from the cupboard.","I start a {craft} project at {time} and convince myself I can finish before bed.","My grabby-mitts buy {cash} worth of {craft} supplies while my cupboard has no vacancies."],"tea":["I reheat the same cup of tea {n} times.","I brew a cup of tea and discover {small} forgotten mugs on my desk.","I carry {small} mugs to the kitchen in one trip instead of making two trips.","I forget the tea in my grabby-mitts for {m} minutes.","I drink {small} cups of tea while trying to remember what I sat down to do."],"paperclip":["I hear “{phrase}” and grip my mug with both grabby-mitts.","I survive {small} meetings about the meeting we need to schedule.","I click Submit and discover a kerfluffle involving {small} missing fields.","I receive a {n}-page form that asks me to attach the form I just submitted.","I spend {m} minutes looking for the document named “final” among {n} documents named “final”.","I open a spreadsheet, stare at it for {m} minutes, and close it."],"blanket":["I cancel plans and spend {m} minutes arranging my blankets.","I get out of bed to fetch a blanket for the sofa.","I wrap myself in a blanket at {time} and discover I left my phone across the room.","I spend {m} minutes finding the corner of the duvet.","I plan to sit down for five minutes and resurface {m} minutes later."],"books":["I open one article about {topic} at {time} and discover {n} browser tabs at sunrise.","I find a {small}-hour documentary about {topic} at {time}.","I learn one fact about {topic} and spend {cash} on books before breakfast.","I read the same paragraph {n} times and retain the page number.","I open {n} articles for my {doc} and write one sentence.","I spend {m} minutes choosing a font for my {doc} instead of writing it.","I stare at the cursor on line one of my {doc} for {m} minutes."],"toast":["I check the toast {n} times and burn it the moment I turn away.","I forget breakfast until {time} and burn the toast.","I scrape the burnt bits off {small} slices of toast instead of starting again.","I spend {m} minutes cleaning up after making one slice of toast."],"hat":["I try on {n} outfits and wear the first one.","I spend {m} minutes getting my hair right and then put on a hat.","I buy a hat online and discover it fits my mug.","I dress for a five-minute errand and spend {m} minutes finding matching socks."],"lamp":["I switch on the lamp to read for five minutes and emerge at {time}.","I dim the lights at {time} and remember {small} emails I forgot to answer.","I arrange my reading nook for {m} minutes and then fall asleep.","I sit down with a cup of tea and remember {small} things I left upstairs."],"jam":["I open a jar of jam and spend {m} minutes cleaning my grabby-mitts.","I use a clean spoon for the jam {small} times and somehow dirty every spoon in the drawer.","I attempt to spread jam without touching it and cause a kerfluffle involving {small} napkins.","I tighten the jam lid and then ask somebody else to open it {m} minutes later."],"sock":["I wash {n} socks and recover {small}.","I transfer the laundry from the chair to the bed and back for {small} days.","I fold {n} shirts and reward my grabby-mitts with a {m}-minute break.","I spend {m} minutes searching for the sock I am holding.","I buy {small} pairs of identical socks and still cannot find a matching pair."],"work":["I hear “{phrase}” and grip my mug with both grabby-mitts.","I spend {m} minutes reading an email that asks me to attend another meeting.","I stare at the cursor on line one of my {doc} for {m} minutes.","I click Submit and discover a kerfluffle involving {small} missing fields.","I spend {m} minutes finding the file named “final” among {n} files named “final”.","I press Reply All and count {n} recipients."]};
const CAPTION_SLOTS={"msg":["Thanks!","Sounds good!","No worries!","See you soon!","Perfect!","Thank you!","Of course!","Absolutely!"],"n":[7,9,11,13,17,23,31,41,58,73,94],"m":[3,5,7,11,14,18,22,27,36,45,60,90],"small":[2,3,4,5,6,7],"ord":["7th","11th","17th","23rd","31st","41st","58th","73rd"],"snack":["shredded cheese","a cheese sandwich","crackers","a handful of cereal","a biscuit"],"time":["11:52 PM","12:47 AM","1:15 AM","2:06 AM","2:41 AM","3:18 AM"],"task":["call the dentist","wash the dishes","pay the bill","return the library book","answer the email","fold the laundry","water the plants"],"cash":["$24","$37","$48","$65","$80","$92","$110","$135"],"craft":["felting","crochet","embroidery","quilting","bookbinding","miniature painting","rug hooking","beadwork"],"day":["Tuesday","Wednesday","Thursday","Friday","the weekend"],"phrase":["let’s circle back","let’s take this offline","quick question","just a reminder","touch base","a brief meeting","one small change","per my last email"],"topic":["medieval brick kilns","Victorian mourning jewelry","the history of buttons","moss reproduction","bookbinding","medieval soup recipes","the tuning of bagpipes","the history of spoons","the evolution of moth wings","the construction of dollhouses","the origin of the alphabet","ancient bread ovens"],"doc":["thesis","essay","report","research paper","dissertation","presentation"]};
const CAPTION_ASSET_MAP={"button-eye-cat":"social","horned-cat-gremlin":"yarn","two-cat-disaster":"social","box-cat-tragedy":"domestic","flour-catastrophe":"toast","crooked-eye-goblin":"books","toaster-incident":"toast","tea-tower":"tea","cake-scandal":"cake","tiny-hat-tragedy":"hat","pumpkin":"biscuit","librarian":"books","jelly":"work","jam":"social","preserves":"domestic","iggy":"tea","zephyr":"lamp","rabbit-carrot":"domestic","rabbit-scheme":"work","rabbit-tea":"tea"};
const CAPTION_MOOD_PACKS={dorky:["social","domestic"],unhinged:["books","yarn"],sinister:["work","social"],embarrassed:["social","domestic"],cozy:["blanket","lamp","tea"]};
const usedCaptions=new Set(),captionPools=new Map();
function expandTemplate(t){const keys=[...new Set([...t.matchAll(/\{(\w+)\}/g)].map(m=>m[1]))];let out=[t];for(const key of keys){if(!CAPTION_SLOTS[key])throw Error("Missing caption slot "+key);out=out.flatMap(str=>CAPTION_SLOTS[key].map(v=>str.replaceAll("{"+key+"}",String(v))))}return out}
function poolForCaption(key){if(!captionPools.has(key))captionPools.set(key,[...new Set((CAPTION_PACKS[key]||[]).flatMap(expandTemplate))]);return captionPools.get(key)}
function relatableCaption(key,mood,comparison=false){
 const primary=poolForCaption(key),extras=[...new Set((CAPTION_MOOD_PACKS[mood]||["social","domestic"]).flatMap(poolForCaption))];
 let choices=(comparison?extras:primary).filter(t=>!usedCaptions.has(t));
 // Keep props relevant; broaden to mood-compatible situations when a scene pool runs low.
 if(!comparison&&choices.length&&Math.random()<.2){const alternative=extras.filter(t=>!usedCaptions.has(t));if(alternative.length)choices=alternative}
 if(!choices.length)choices=extras.filter(t=>!usedCaptions.has(t));
 if(!choices.length)choices=Object.keys(CAPTION_PACKS).flatMap(poolForCaption).filter(t=>!usedCaptions.has(t));
 if(!choices.length){usedCaptions.clear();choices=primary.length?primary:extras}
 const caption=pick(choices);usedCaptions.add(caption);return caption;
}
const pool=m=>ASSETS.filter(a=>m==="all"||a.mood===m);
const find=id=>ASSETS.find(a=>a.id===id)||ASSETS[0];
const opt=(sel,a)=>{let o=document.createElement("option");o.value=a.id;o.textContent=a.name;sel.append(o)};
for(const a of ASSETS){opt($("pose"),a);opt($("pose2"),a)}
function different(m,id){const p=pool(m).filter(a=>a.id!==id);return pick(p.length?p:ASSETS.filter(a=>a.id!==id))}
function status(t){$("status").textContent=t}
const cache=new Map();
function load(a){if(cache.has(a.src))return cache.get(a.src);const p=new Promise((res,rej)=>{const im=new Image();im.onload=()=>res(im);im.onerror=()=>rej(Error("Could not load "+a.name));im.src=a.src});cache.set(a.src,p);p.catch(()=>cache.delete(a.src));return p}

// Scenario-first comedy. The visible prop and the caption share a semantic anchor.
// Randomness is confined to visual details and compatible joke variants.
const SCENES=[{"id":"biscuit","name":"The biscuit theft","mood":"embarrassed","prop":"biscuit","pose":"guilt"},{"id":"yarn","name":"Yarn acquisition incident","mood":"unhinged","prop":"yarn","pose":"ecstatic"},{"id":"tea","name":"The teacup tower","mood":"dorky","prop":"cups","pose":"wobble"},{"id":"paperclip","name":"A very small grudge","mood":"sinister","prop":"clip","pose":"scheme"},{"id":"blanket","name":"The blanket burrow","mood":"cozy","prop":"blanket","pose":"sleep"},{"id":"books","name":"The midnight footnote","mood":"unhinged","prop":"books","pose":"ecstatic"},{"id":"toast","name":"Toast emergency","mood":"embarrassed","prop":"toast","pose":"panic"},{"id":"hat","name":"The hat catastrophe","mood":"dorky","prop":"hat","pose":"wobble"},{"id":"cake","name":"Cake evidence","mood":"embarrassed","prop":"cake","pose":"guilt"},{"id":"lamp","name":"The lamplight vigil","mood":"cozy","prop":"lamp","pose":"sleep"},{"id":"jam","name":"The jam catastrophe","mood":"embarrassed","prop":"jam","pose":"guilt"},{"id":"sock","name":"The sock mystery","mood":"dorky","prop":"sock","pose":"wobble"}];
const SCENE_PAIRS=[{"a":"blanket","b":"books"},{"a":"tea","b":"toast"},{"a":"blanket","b":"yarn"},{"a":"biscuit","b":"cake"},{"a":"lamp","b":"paperclip"},{"a":"sock","b":"hat"}];
const sceneBy=id=>SCENES.find(s=>s.id===id)||SCENES[0];
function seed32(){return (Math.random()*4294967296)>>>0}
function rng(seed){return ()=>{seed=(seed+0x6D2B79F5)|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296}}
const palettes=[["#54424d","#a29a9d","#d0bdac"],["#413639","#777079","#b8a7af"],["#7a402a","#cc8849","#e9bd80"],["#403332","#927463","#d3ac8c"],["#35363b","#74777a","#b1a8b2"],["#584354","#ac7899","#dec0c8"],["#3c4434","#86916e","#c1c4a4"]];
function ellipse(c,x,y,rx,ry,rot=0){c.beginPath();c.ellipse(x,y,rx,ry,rot,0,Math.PI*2)}
function wool(c,x,y,rx,ry,color,seed,tilt=0,fibres=650){
 const r=rng(seed);c.save();c.translate(x,y);c.rotate(tilt);ellipse(c,0,0,rx,ry);const g=c.createRadialGradient(-rx*.35,-ry*.45,rx*.06,0,0,Math.max(rx,ry)*1.2);g.addColorStop(0,color[1]);g.addColorStop(.65,color[0]);g.addColorStop(1,"#1a111a");c.fillStyle=g;c.fill();
 // Fibres are generated individually, following the radial nap; they extend
 // beyond the silhouette, with dark roots and warm rim-light highlights.
 c.lineCap="round";
 for(let i=0;i<fibres;i++){const a=r()*Math.PI*2,d=Math.sqrt(r())*1.02,px=Math.cos(a)*rx*d,py=Math.sin(a)*ry*d,L=(4+r()*25)*(rx/170+.38),aa=a+(r()-.5)*2.3;c.beginPath();c.moveTo(px,py);c.quadraticCurveTo(px+Math.cos(aa+.5)*L*.65,py+Math.sin(aa+.5)*L*.65,px+Math.cos(aa)*L,py+Math.sin(aa)*L);c.strokeStyle=color[r()<.22?2:r()<.5?1:0];c.globalAlpha=.26+r()*.55;c.lineWidth=.6+r()*1.8;c.stroke()}
 c.globalAlpha=1;c.restore();
}
function stitched(c,x,y,rx,ry){c.save();c.strokeStyle="#c1a37c";c.lineWidth=2.5;c.setLineDash([5,7]);ellipse(c,x,y,rx,ry);c.stroke();c.restore()}
function eye(c,x,y,rx,ry,pupil,lookX,lookY,button=false){
 c.save();ellipse(c,x,y,rx+4,ry+4);c.fillStyle="#33232a";c.fill();const g=c.createRadialGradient(x-rx*.3,y-ry*.4,2,x,y,Math.max(rx,ry)*1.05);g.addColorStop(0,"#fff7d7");g.addColorStop(.7,button?"#ac807f":"#d7c5a2");g.addColorStop(1,"#70584b");ellipse(c,x,y,rx,ry);c.fillStyle=g;c.fill();
 if(button){c.fillStyle="#2f1c26";for(const dx of [-8,8])for(const dy of [-8,8]){ellipse(c,x+dx,y+dy,4,4);c.fill()}c.strokeStyle="#ddc6a3";c.lineWidth=3;c.beginPath();c.moveTo(x-8,y-8);c.lineTo(x+8,y+8);c.moveTo(x+8,y-8);c.lineTo(x-8,y+8);c.stroke()}
 else{ellipse(c,x+lookX,y+lookY,pupil,pupil*1.08);c.fillStyle="#19131b";c.fill();ellipse(c,x+lookX-pupil*.32,y+lookY-pupil*.38,pupil*.24,pupil*.24);c.fillStyle="#fff6df";c.fill()}c.restore();
}
function shape(c,fill,stroke,points){c.beginPath();c.moveTo(...points[0]);for(const p of points.slice(1))c.lineTo(...p);c.closePath();c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=3;c.stroke()}}

/* Tactile set renderer v2. Native Canvas 2D, deterministic, no external set images.
 * Key light, material gradients, contact shadows and cast shadows share one scene rig.
 * Every prop is rendered at its actual support plane; contact marks remain behind it.
 */
function setRig(scene,seed){
 const moon=scene.prop==="books"||scene.prop==="blanket";
 return {moon,x:scene.prop==="lamp"?690:moon?210:770,y:scene.prop==="lamp"?355:moon?135:170,dx:moon?1:-1,
   key:moon?"#bfd5ee":"#ffcf8d",fill:moon?"#c0b6ad":"#cf9f79",
   dark:"#24191d",seed};
}
function tint(hex,other,t){
 const a=parseInt(hex.slice(1),16),b=parseInt(other.slice(1),16),k=Math.max(0,Math.min(1,t));
 return "rgb("+[16,8,0].map(i=>Math.round(((a>>i)&255)*(1-k)+((b>>i)&255)*k)).join(",")+")";
}
function material(c,rig,x,y,w,h,col,type="clay"){
 const warm=rig.dx<0?1:0;
 const g=c.createLinearGradient(x+(warm?w:0),y,x+(warm?0:w),y+h*.72);
 const shine=type==="metal"?.68:type==="glaze"?.48:.26;
 g.addColorStop(0,tint(col,rig.key,shine));
 g.addColorStop(.17,tint(col,rig.key,shine*.55));
 g.addColorStop(.37,col);
 if(type==="metal"){g.addColorStop(.48,tint(col,"#24191d",.50));g.addColorStop(.62,tint(col,rig.key,.36))}
 g.addColorStop(.80,tint(col,rig.dark,.27));g.addColorStop(1,tint(col,rig.dark,.62));
 return g;
}
function oval(c,x,y,rx,ry,fill,rot=0){ellipse(c,x,y,rx,ry,rot);c.fillStyle=fill;c.fill()}
function rounded(c,x,y,w,h,r){c.beginPath();c.roundRect(x,y,w,h,r)}
function shadow(c,rig,x,y,rx,ry,height=70){
 c.save();
 // Directional penumbra, progressively longer and softer with object height.
 const spread= Math.min(31,6+height*.085),offset=Math.min(120,12+height*.33);
 c.shadowColor="rgba(15,10,8,.43)";c.shadowBlur=spread;c.shadowOffsetX=rig.dx*offset;c.shadowOffsetY=8+height*.035;
 oval(c,x,y,rx*.88,Math.max(2,ry*.7),"rgba(15,10,8,.24)",rig.dx*.08);
 c.shadowBlur=0;c.shadowOffsetX=0;c.shadowOffsetY=0;
 // Narrow occlusion pinch, independent from the directional penumbra.
 c.shadowColor="rgba(15,10,8,.75)";c.shadowBlur=1.6;
 oval(c,x,y,rx*.76,Math.max(1.5,ry*.29),"rgba(15,10,8,.75)");
 c.restore();
}
function dust(c,r,x,y,w,h,n,mode="clay"){
 c.save();c.lineCap="round";
 for(let i=0;i<n;i++){
  const xx=x+r()*w,yy=y+r()*h;
  c.globalAlpha=.035+r()*.13;c.fillStyle=i%3?"#261913":"#ffe7c3";
  if(mode==="wood"||mode==="paper"||mode==="cloth"){
   c.strokeStyle=c.fillStyle;c.lineWidth=.4+r()*1.5;c.beginPath();c.moveTo(xx,yy);
   c.lineTo(xx+(mode==="wood"?4+r()*36:1+r()*5),yy+(r()-.5)*(mode==="cloth"?8:2));c.stroke();
  }else{oval(c,xx,yy,.35+r()*1.9,.3+r()*1.3,c.fillStyle,r()*3)}
 }
 c.restore();
}
function solid(c,rig,r,x,y,w,h,col,rad=10,type="clay",depth=6){
 c.save();
 rounded(c,x,y+depth,w,h,rad);c.fillStyle=tint(col,rig.dark,.62);c.fill();
 rounded(c,x,y,w,h,rad);c.fillStyle=material(c,rig,x,y,w,h,col,type);c.fill();
 c.save();c.clip();dust(c,r,x,y,w,h,Math.min(230,Math.ceil(w*h/150)),type);c.restore();
 rounded(c,x,y,w,h,rad);c.strokeStyle=tint(col,rig.dark,.36);c.lineWidth=1.2;c.stroke();
 c.strokeStyle=tint(col,rig.key,.58);c.lineWidth=1.65;c.beginPath();
 c.moveTo(x+rad,y+2);c.quadraticCurveTo(x+w*.48,y-1,x+w-rad,y+2);c.stroke();
 c.restore();
}
function glazedCup(c,rig,r,x,y,s,col,angle=0){
 c.save();c.translate(x,y);c.rotate(angle);c.scale(s,s);
 // Handle is a separate curved ceramic tube, not a flat outline.
 c.lineCap="round";c.lineWidth=15;c.strokeStyle=tint(col,rig.dark,.50);
 c.beginPath();c.ellipse(48,-1,26,29,0,-1.48,1.48);c.stroke();
 c.lineWidth=9;c.strokeStyle=material(c,rig,50,-30,28,60,col,"glaze");c.stroke();
 c.lineWidth=2;c.strokeStyle=tint(col,rig.key,.70);c.stroke();
 oval(c,0,39,39,9,tint(col,rig.dark,.50));
 c.beginPath();c.moveTo(-49,-28);c.bezierCurveTo(-48,-2,-44,29,-35,39);
 c.quadraticCurveTo(0,49,35,39);c.bezierCurveTo(45,28,48,-2,49,-28);c.closePath();
 c.fillStyle=material(c,rig,-49,-28,98,75,col,"glaze");c.fill();
 c.save();c.clip();dust(c,r,-50,-30,100,75,95);c.restore();
 oval(c,0,-28,49,13,tint(col,rig.key,.62));oval(c,0,-27,43,9,tint(col,rig.dark,.57));
 const tea=c.createLinearGradient(-39,-31,39,-19);tea.addColorStop(0,"#39221b");tea.addColorStop(.65,"#6c3823");tea.addColorStop(1,"#a16a36");
 oval(c,0,-25,40,6,tea);c.strokeStyle="#f8c98a88";c.lineWidth=1.5;c.beginPath();c.ellipse(0,-26,35,4,0,3.8,5.6);c.stroke();
 // A dull glaze scuff and a narrow specular rim from the same key.
 c.strokeStyle=tint(col,rig.key,.75);c.lineWidth=3;c.beginPath();
 const side=-rig.dx*32;c.moveTo(side,-13);c.quadraticCurveTo(side+3,3,side*.85,19);c.stroke();
 c.restore();
}
function plate(c,rig,r,x,y,rx,ry){
 shadow(c,rig,x,y+3,rx,ry,12);oval(c,x,y,rx,ry,tint("#a9a28d",rig.dark,.44));
 oval(c,x,y-4,rx,ry,material(c,rig,x-rx,y-ry,rx*2,ry*2,"#c1b89f","glaze"));
 oval(c,x,y-4,rx*.79,ry*.66,tint("#b9b39c",rig.dark,.12));
 c.strokeStyle=tint("#c1b89f",rig.key,.65);c.lineWidth=2;ellipse(c,x,y-4,rx*.94,ry*.83);c.stroke();
}
function cookie(c,rig,r,x,y,rx,ry){
 oval(c,x,y+6,rx,ry,tint("#9e6335",rig.dark,.45),-.12);
 c.beginPath();for(let j=0;j<=26;j++){const a=j/26*Math.PI*2,k=.91+r()*.13,xx=x+Math.cos(a)*rx*k,yy=y+Math.sin(a)*ry*k;j?c.lineTo(xx,yy):c.moveTo(xx,yy)}c.closePath();
 c.fillStyle=material(c,rig,x-rx,y-ry,rx*2,ry*2,"#b87b3d");c.fill();
 c.save();c.clip();dust(c,r,x-rx,y-ry,rx*2,ry*2,145);for(let j=0;j<16;j++){
 const a=r()*Math.PI*2,d=Math.sqrt(r())*.76,xx=x+Math.cos(a)*rx*d,yy=y+Math.sin(a)*ry*d,rr=2+r()*5;
 oval(c,xx,yy+1,rr,rr*.65,"#553322");oval(c,xx-1,yy-1,rr*.7,rr*.4,"#825235");
 }c.restore();
}
function yarnBall(c,rig,r,x,y,rx,ry,col){
 oval(c,x,y,rx,ry,material(c,rig,x-rx,y-ry,rx*2,ry*2,col,"cloth"));
 c.save();ellipse(c,x,y,rx,ry);c.clip();c.lineCap="round";
 for(let j=0;j<30;j++){
 const a=-.9+(j%3)*.78,off=(j%10-4.5)*7;
 c.save();c.translate(x,y);c.rotate(a);c.beginPath();c.moveTo(-rx-8,off);
 c.quadraticCurveTo(0,off-18-r()*8,rx+8,off+3);c.strokeStyle=tint(col,rig.dark,.47);c.lineWidth=6;c.stroke();
 c.strokeStyle=tint(col,rig.key,.24);c.lineWidth=2.4;c.translate(0,-1);c.stroke();c.restore()
 }
 dust(c,r,x-rx,y-ry,rx*2,ry*2,160,"cloth");c.restore();
}
function fabric(c,rig,r,x,y,w,h,col,folds=8){
 c.save();c.beginPath();c.moveTo(x+8,y+8);c.quadraticCurveTo(x+w*.45,y-15,x+w-10,y+8);c.quadraticCurveTo(x+w+12,y+h*.5,x+w-7,y+h-8);c.quadraticCurveTo(x+w*.5,y+h+18,x+10,y+h-3);c.quadraticCurveTo(x-8,y+h*.5,x+8,y+8);c.closePath();
 c.fillStyle=material(c,rig,x,y,w,h,col,"cloth");c.fill();c.clip();
 for(let j=0;j<folds;j++){const xx=x+j*w/(folds-1),fw=w/folds*.68,g=c.createLinearGradient(xx-fw,y,xx+fw,y);g.addColorStop(0,"#0000");g.addColorStop(.43,"#24131d77");g.addColorStop(.63,"#ffdda544");g.addColorStop(1,"#0000");c.fillStyle=g;c.fillRect(xx-fw,y,fw*2,h)}
 dust(c,r,x,y,w,h,470,"cloth");c.restore();
}
function setBackground(c,scene,rig,r){
 const g=c.createLinearGradient(0,0,0,600);g.addColorStop(0,rig.moon?"#282d3a":"#30242b");g.addColorStop(.64,rig.moon?"#4b5057":"#70564a");g.addColorStop(1,"#322329");c.fillStyle=g;c.fillRect(0,0,960,800);
 // Plaster relief: small fibers, pits and overlapping trowel marks.
 dust(c,r,0,0,960,590,1900,"paper");
 for(let i=0;i<64;i++){const x=r()*960,y=r()*580;c.strokeStyle=i%2?"#d9b18b12":"#21171d19";c.lineWidth=1+r()*4;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+14,y-3,x+25+r()*45,y+r()*8);c.stroke()}
 const halo=c.createRadialGradient(rig.x,rig.y,14,rig.x,rig.y,620);halo.addColorStop(0,rig.moon?"#acc9ee63":"#ffcb8269");halo.addColorStop(.5,rig.moon?"#91abc323":"#ffc07625");halo.addColorStop(1,"#0000");c.fillStyle=halo;c.fillRect(0,0,960,590);
 // Back edge of the table: dark join, raised bevel, perspective-spaced planks.
 const table=c.createLinearGradient(0,590,0,800);table.addColorStop(0,"#4a3026");table.addColorStop(.22,"#76513a");table.addColorStop(1,"#3f2926");c.fillStyle=table;c.fillRect(0,590,960,210);
 c.fillStyle="#1b1319";c.fillRect(0,587,960,5);c.fillStyle=rig.moon?"#938a83":"#b78a56";c.fillRect(0,592,960,2);
 const breaks=[608,630,663,711,778];
 for(const y of breaks){c.fillStyle="#23171b";c.fillRect(0,y,960,3);c.fillStyle="#d4a37337";c.fillRect(0,y+3,960,1.5)}
 dust(c,r,0,598,960,202,850,"wood");
 for(let k=0;k<9;k++){const x=r()*960,y=602+r()*190,rx=8+r()*23,ry=2+r()*5;for(let j=0;j<3;j++){c.strokeStyle="#24161948";c.lineWidth=.9;ellipse(c,x,y,rx+j*5,ry+j*1.4,-.03);c.stroke()}}
 const pool=c.createRadialGradient(rig.x,630,12,rig.x,630,460);pool.addColorStop(0,rig.moon?"#bbd5ee39":"#ffc47c55");pool.addColorStop(1,"#0000");c.fillStyle=pool;c.fillRect(0,590,960,210);
}
function prop(c,kind,r,rig){
 const x=690,y=658;c.save();
 if(kind==="cups"){
  shadow(c,rig,x,708,68,15,265);
  for(let i=0;i<4;i++){const s=.95-i*.065,xx=x+(i%2?10:-9),yy=669-i*61;
   if(i)shadow(c,rig,xx,yy+35*s,37*s,7,13);
   glazedCup(c,rig,r,xx,yy,s,["#aa785a","#786c87","#9a594e","#bdaa7a"][i],i%2?.075:-.065)}
 }
 if(kind==="biscuit"||kind==="cake"){
  plate(c,rig,r,x,727,124,25);
  if(kind==="biscuit"){for(let i=0;i<3;i++){const xx=x-39+i*31,yy=690-i*13;shadow(c,rig,xx,yy+15,52,8,14);cookie(c,rig,r,xx,yy,60,27)}}
  else{
   shadow(c,rig,x,712,78,12,120);
   solid(c,rig,r,x-77,603,154,107,"#a16d4d",8,"clay",7);
   solid(c,rig,r,x-77,601,154,30,"#e6c0a2",10,"glaze",3);
   solid(c,rig,r,x-75,654,150,13,"#e0b69c",3,"glaze",2);
   // A deep, torn wedge, with a lit exposed crumb face.
   shape(c,tint("#795039",rig.dark,.53),null,[[x+20,602],[x+78,603],[x+78,709],[x+48,691],[x+39,645],[x+18,634]]);
   c.save();c.clip();dust(c,r,x+20,603,59,108,95);c.restore();
   for(let i=0;i<7;i++){const xx=x-63+i*17,yy=621+r()*8;oval(c,xx,yy,6,2.7,"#8c4c3d")}
  }
  for(let i=0;i<18;i++){const xx=x-117+r()*224,yy=738+r()*27,rx=1.7+r()*4;shadow(c,rig,xx,yy+1,rx,2,2);oval(c,xx,yy,rx,1+r()*2,tint("#bc8652",rig.key,.22))}
 }
 if(kind==="yarn"){
  for(let row=2;row>=0;row--)for(let i=0;i<(row===2?1:3);i++){
   const xx=563+i*105+(row===2?100:0)+r()*9,yy=685-row*73,rx=49,ry=43;
   shadow(c,rig,xx,yy+ry-2,rx,11,row?22:80);yarnBall(c,rig,r,xx,yy,rx,ry,["#955d74","#c18b45","#696d52","#94758d"][(i+row)%4])
  }
  c.lineCap="round";c.beginPath();c.moveTo(620,723);c.bezierCurveTo(520,778,816,747,705,778);c.strokeStyle="#35241e88";c.lineWidth=6;c.stroke();c.strokeStyle=rig.moon?"#b3aba0":"#c6a27a";c.lineWidth=3;c.stroke()
 }
 if(kind==="books"){
  shadow(c,rig,x,721,112,16,270);
  for(let i=0;i<6;i++){c.save();c.translate(x+(i%2?12:-9),696-i*42);c.rotate((r()-.5)*.12);
   const co=["#73384c","#535c44","#755345","#66556e"][i%4];if(i)shadow(c,rig,0,20,100,5,12);
   solid(c,rig,r,-111,-23,222,38,co,5,"cloth",6);
   solid(c,rig,r,-89,-15,190,25,"#d8b78a",2,"paper",2);
   c.strokeStyle="#6f523c6b";c.lineWidth=.8;for(let j=0;j<10;j++){c.beginPath();c.moveTo(-86,-13+j*2.2);c.lineTo(97,-13+j*2.2+(r()-.5)*1.8);c.stroke()}
   solid(c,rig,r,-113,-24,226,7,co,2,"cloth",2);solid(c,rig,r,-113,12,226,6,co,2,"cloth",2);c.restore()
  }
 }
 if(kind==="clip"){
  shadow(c,rig,x-34,724,37,7,86);c.save();c.translate(x-40,650);c.rotate(.28);
  c.beginPath();c.moveTo(-5,64);c.lineTo(-5,-42);c.quadraticCurveTo(-5,-68,18,-68);c.quadraticCurveTo(43,-68,43,-42);c.lineTo(43,47);c.quadraticCurveTo(43,75,17,75);c.quadraticCurveTo(-10,75,-10,47);c.lineTo(-10,-27);
  c.lineCap="round";c.lineJoin="round";c.strokeStyle="#3e302c";c.lineWidth=14;c.stroke();c.strokeStyle=material(c,rig,-15,-70,65,145,"#9e9c8c","metal");c.lineWidth=10;c.stroke();c.strokeStyle=tint("#b9b2a0",rig.key,.62);c.lineWidth=1.8;c.stroke();c.restore()
 }
 if(kind==="blanket"){shadow(c,rig,365,735,235,28,60);fabric(c,rig,r,100,520,520,220,"#826275",9);c.strokeStyle="#d2aa8a";c.lineWidth=1.6;c.setLineDash([4,6]);c.beginPath();c.moveTo(120,715);c.quadraticCurveTo(320,746,600,716);c.stroke();c.setLineDash([])}
 if(kind==="toast"){
  shadow(c,rig,x,729,102,19,150);solid(c,rig,r,590,600,205,117,"#8c8377",22,"metal",12);
  solid(c,rig,r,604,589,176,24,"#a5a091",9,"metal",3);oval(c,691,600,66,7,"#21191a");
  // Lumpy scorched bread, with pores and a caramelized rim.
  solid(c,rig,r,637,518,91,91,"#67412a",21,"clay",6);solid(c,rig,r,645,527,75,69,"#302823",14,"clay",1);
  for(let i=0;i<3;i++){const xx=653+i*24; c.beginPath();c.moveTo(xx,526);c.bezierCurveTo(xx-43,478,xx+32,456,xx-6,391);c.strokeStyle="#b9a79a35";c.lineWidth=10+i*3;c.stroke()}
  solid(c,rig,r,758,636,20,13,"#785045",4,"metal",2);
 }
 if(kind==="hat"){
  // The hat rests on the head, not on the table. Its pinch follows the brim.
  shadow(c,rig,365,253,80,12,15);c.translate(365,239);c.rotate(-.17);
  solid(c,rig,r,-50,-82,102,92,"#593243",14,"cloth",4);
  oval(c,1,17,87,18,tint("#593243",rig.dark,.6));
  oval(c,1,13,87,17,material(c,rig,-86,-4,174,34,"#593243","cloth"));
  solid(c,rig,r,-50,-7,102,12,"#b78e59",3,"cloth",2);
 }
 if(kind==="lamp"){
  shadow(c,rig,x,716,82,15,300);oval(c,x,711,82,16,tint("#9d8159",rig.dark,.5));
  oval(c,x,704,80,14,material(c,rig,x-80,690,160,28,"#a98a61","metal"));
  solid(c,rig,r,x-9,413,18,291,"#a98a61",6,"metal",3);
  c.beginPath();c.moveTo(x-56,278);c.quadraticCurveTo(x,267,x+56,278);c.lineTo(x+103,432);c.quadraticCurveTo(x,450,x-103,432);c.closePath();
  const g=c.createLinearGradient(x-103,0,x+103,0);g.addColorStop(0,"#845b39");g.addColorStop(.38,"#e2af61");g.addColorStop(.59,"#ffe1a0");g.addColorStop(1,"#aa7142");c.fillStyle=g;c.fill();c.save();c.clip();dust(c,r,x-104,270,208,172,190,"paper");c.restore();
  for(let i=-4;i<=4;i++){c.strokeStyle="#74502f66";c.lineWidth=2;c.beginPath();c.moveTo(x+i*13,279);c.lineTo(x+i*23,434);c.stroke()}
  oval(c,x,434,101,9,"#e8b86f");oval(c,x,435,85,5,"#fce3a0");
 }
 if(kind==="jam"){
  for(let i=0;i<13;i++){const xx=x-65+r()*136,yy=718+r()*28;oval(c,xx,yy,5+r()*10,3+r()*5,"#58253e");oval(c,xx-1,yy-1,2+r()*4,1.2,"#bc6a7955")}
  shadow(c,rig,x,710,62,12,145);
  solid(c,rig,r,x-63,574,126,130,"#722b4c",24,"glaze",6);
  solid(c,rig,r,x-69,566,138,27,"#b99a74",8,"metal",4);
  for(let i=0;i<20;i++){c.fillStyle="#63473155";c.fillRect(x-62+i*6.3,570,1,16)}
  solid(c,rig,r,x-51,621,102,54,"#e1c7a5",3,"paper",1);c.fillStyle="#3a2527";c.font="bold 22px Georgia";c.textAlign="center";c.fillText("JAM",x,655);
  c.strokeStyle="#fbd6b969";c.lineWidth=3;c.beginPath();c.moveTo(x-rig.dx*48,600);c.lineTo(x-rig.dx*45,614);c.stroke()
 }
 if(kind==="sock"){shadow(c,rig,x-9,721,62,14,40);c.save();c.translate(x-15,650);c.rotate(-.27);fabric(c,rig,r,-31,-95,62,130,"#9b7186",5);fabric(c,rig,r,-31,15,116,55,"#9b7186",5);for(let i=0;i<4;i++){c.fillStyle="#d4b08a";c.fillRect(-27,-87+i*12,54,3)}c.restore()}
 c.restore()
}
let anatomyLoad=null;const renderedScenes=new Map();
function ensureAnatomy(){if(window.SnugAnatomy)return Promise.resolve(window.SnugAnatomy);if(!anatomyLoad)anatomyLoad=import("/monster-memes/anatomy-renderer.js?v=photo-r1").then(()=>{if(!window.SnugAnatomy)throw Error("Anatomy compositor did not initialize.");return window.SnugAnatomy}).catch(e=>{anatomyLoad=null;throw e});return anatomyLoad}
function cachedScene(scene,identity,variation){const key=[scene.id,identity,variation].join("|");if(renderedScenes.has(key)){const p=renderedScenes.get(key);renderedScenes.delete(key);renderedScenes.set(key,p);return p}const p=drawProcedural(scene,identity,variation);renderedScenes.set(key,p);p.then(c=>{if(c.dataset.anatomy!=="photographic"&&renderedScenes.get(key)===p)renderedScenes.delete(key)}).catch(()=>{if(renderedScenes.get(key)===p)renderedScenes.delete(key)});while(renderedScenes.size>4)renderedScenes.delete(renderedScenes.keys().next().value);return p}
async function drawProcedural(scene,identity,variation){
 const canvas=document.createElement("canvas");canvas.width=960;canvas.height=800;const c=canvas.getContext("2d"),r=rng(identity),v=rng(variation),color=palettes[Math.floor(r()*palettes.length)],kind=Math.floor(r()*4),headX=365+(v()-.5)*50,headY=340+(v()-.5)*40,rx=165+r()*43,ry=151+r()*40;
 const rig=setRig(scene,variation),setRandom=rng((variation^0x79a81b3d)>>>0),propRandom=()=>rng((variation^0xb47c92e1)>>>0);setBackground(c,scene,rig,setRandom);
 // Render the photographic kit on an independent transparent buffer so a
 // failed load cannot leave partial anatomy in the fallback picture.
 try{const renderer=await ensureAnatomy();const layer=document.createElement("canvas");layer.width=960;layer.height=800;
 if(await renderer.draw(layer.getContext("2d"),scene,identity,variation)){shadow(c,rig,scene.pose==="scheme"?190:365,746,128,21,120);c.drawImage(layer,0,0);prop(c,scene.prop,propRandom(),rig);const framed=document.createElement("canvas");framed.width=960;framed.height=800;framed.getContext("2d").drawImage(canvas,85,145,786,655,0,0,960,800);framed.dataset.anatomy="photographic";return framed}}catch(err){console.warn("Photographic anatomy unavailable; using the earlier illustrated renderer.",err)}
 canvas.dataset.anatomy="illustrated";
 shadow(c,rig,365,750,190,23,150);
 const tilt=scene.pose==="wobble"?(v()<.5?-.22:.22):scene.pose==="scheme"?-.1:scene.pose==="sleep"?.14:(v()-.5)*.18;
 const seeds=Array.from({length:9},()=>Math.floor(r()*4294967296));
 wool(c,365,575,190,190,color,seeds[0],tilt,850);
 if(kind===0||kind===1){wool(c,headX-rx*.77,headY-ry*.83,53,117,color,seeds[1],-.42,420);wool(c,headX+rx*.8,headY-ry*.8,57,105,color,seeds[2],.48,430)}
 else{wool(c,headX-rx*.87,headY-ry*.68,60,91,color,seeds[1],-.65,450);wool(c,headX+rx*.87,headY-ry*.62,61,89,color,seeds[2],.62,430)}
 wool(c,headX,headY,rx,ry,color,seeds[3],tilt,1500);
 const raised=["ecstatic","panic","wobble"].includes(scene.pose);wool(c,175,raised?385:606,63,96,color,seeds[4],raised?-.6:-.25,400);wool(c,555,raised?410:590,65,97,color,seeds[5],raised?.7:.2,420);
 wool(c,270,719,80,39,color,seeds[6],-.12,300);wool(c,464,719,83,40,color,seeds[7],.15,300);stitched(c,365,599,38,52);
 c.save();c.translate(headX,headY);c.rotate(tilt);
 const ex=rx*.48,ey=-ry*.17,sz=43+r()*15,look=scene.pose==="scheme"?12:scene.pose==="guilt"?14:scene.pose==="wobble"?-8:0;
 eye(c,-ex,ey,sz,sz*(scene.pose==="sleep"?.43:1.05),14+r()*9,look,scene.pose==="guilt"?9:0,kind===3);eye(c,ex,ey-7,sz*.86,sz*(scene.pose==="sleep"?.43:.94),13+r()*8,look+(kind===1?9:-4),scene.pose==="guilt"?8:0,false);
 c.strokeStyle="#2b1926";c.lineWidth=12;c.lineCap="round";for(const side of [-1,1]){c.beginPath();c.moveTo(side*ex-35,ey-60+(scene.pose==="scheme"?side*13:0));c.lineTo(side*ex+35,ey-57+(scene.pose==="scheme"?-side*13:scene.pose==="panic"?-14:0));c.stroke()}
 const open=scene.pose==="ecstatic"||scene.pose==="panic";const mouthH=open?61:scene.pose==="sleep"?12:26;
 ellipse(c,4,ry*.41,open?85:62,mouthH,0);c.fillStyle="#28171d";c.fill();
 if(open){ellipse(c,13,ry*.48,43,23,.2);c.fillStyle="#a46677";c.fill()}
 if(scene.pose!=="sleep"){for(const xx of [-38,36])shape(c,"#e5cfaa","#8c785f",[[xx-12,ry*.41-mouthH+9],[xx+11,ry*.41-mouthH+9],[xx,ry*.41-mouthH+37]])}
 ellipse(c,0,ry*.06,25,18);c.fillStyle="#785268";c.fill();c.restore();
 if(scene.prop==="biscuit"||scene.prop==="cake"||scene.prop==="jam"){c.fillStyle=scene.prop==="jam"?"#8d345b":scene.prop==="cake"?"#edc8b5":"#c18a4e";for(let i=0;i<11;i++){ellipse(c,headX+(v()-.5)*105,headY+75+v()*75,3+v()*9,3+v()*5);c.fill()}}
 prop(c,scene.prop,propRandom(),rig);
 const vign=c.createRadialGradient(470,380,200,470,380,640);vign.addColorStop(0,"#00000000");vign.addColorStop(1,"#150a1790");c.fillStyle=vign;c.fillRect(0,0,960,800);
 return canvas;
}
let sceneA="biscuit",sceneB="cake",identitySeed=seed32(),variationSeed=seed32(),variationB=seed32(),currentPair=null;
function currentSource(){return $("sourceMode").value==="procedural"}
function pairCandidates(m){return SCENE_PAIRS.filter(p=>m==="all"||sceneBy(p.a).mood===m||sceneBy(p.b).mood===m)}
function setSceneSelection(){ $("scenario").value=sceneA; }
function proceduralRandom(all){const m=$("mood").value,fmt=$("format").value;if(all){identitySeed=seed32();variationSeed=seed32();variationB=seed32();
 if(fmt==="comparison"){const choices=pairCandidates(m);if(choices.length){currentPair=pick(choices);sceneA=currentPair.a;sceneB=currentPair.b}else{currentPair=null;const scenes=SCENES.filter(x=>m==="all"||x.mood===m);sceneA=pick(scenes).id;sceneB=pick(SCENES.filter(x=>x.id!==sceneA)).id}}
 else{const choices=SCENES.filter(x=>(m==="all"||x.mood===m)&&x.id!==sceneA);sceneA=pick(choices.length?choices:SCENES.filter(x=>m==="all"||x.mood===m)).id;currentPair=null}}
 setSceneSelection();applyCaption(relatableCaption(sceneA,sceneBy(sceneA).mood,fmt==="comparison"));update()
}
function stillRandom(all){const m=$("mood").value;if(all){$("pose").value=different(m,$("pose").value).id;if($("format").value==="comparison")$("pose2").value=different("all",$("pose").value).id}
 const a=find($("pose").value);applyCaption(relatableCaption(CAPTION_ASSET_MAP[a.id]||"social",a.mood,$("format").value==="comparison"));update()
}
function proceduralAsset(id){const scene=sceneBy(id);return {id,name:scene.name,description:scene.name+"; a newly assembled wool puppet in the "+scene.pose+" pose",mood:scene.mood}}

function lines(ctx,t,w){const out=[];for(const para of String(t).trim().replace(/\n+/g," ").split(/\n/)){let line="";for(const word of para.split(/\s+/).filter(Boolean)){if(ctx.measureText(word).width>w){if(line){out.push(line);line=""}let part="";for(const ch of word){if(part&&ctx.measureText(part+ch).width>w){out.push(part);part=ch}else part+=ch}line=part;continue}const test=line?line+" "+word:word;if(line&&ctx.measureText(test).width>w){out.push(line);line=word}else line=test}if(line)out.push(line);else if(!para.trim())out.push("")}return out}
function fit(ctx,t,w,h,max,font,weight){for(let sz=max;sz>=14;sz--){ctx.font=weight+" "+sz+"px "+font;const ls=lines(ctx,t,w),lh=sz*1.16;if(ls.length*lh<=h)return{sz,ls,lh}}ctx.font=weight+" 14px "+font;return{sz:14,ls:lines(ctx,t,w),lh:16.24}}
function text(ctx,t,x,y,w,h,o={}){if(!t.trim())return;const font=o.font||"Arial, sans-serif",weight=o.weight||"700";const f=fit(ctx,t,w,h,o.max||54,font,weight);ctx.font=weight+" "+f.sz+"px "+font;ctx.textAlign=o.left?"left":"center";ctx.textBaseline="middle";ctx.fillStyle=o.color||"#111";ctx.strokeStyle="#000";ctx.lineJoin="round";ctx.lineWidth=Math.max(3,f.sz*.11);f.ls.forEach((l,i)=>{const yy=y+(i-(f.ls.length-1)/2)*f.lh;if(o.stroke)ctx.strokeText(l,x,yy,w);ctx.fillText(l,x,yy,w)})}
function crop(ctx,img,a,x,y,w,h,contain=false){let [sx,sy,sw,sh]=a.crop||[0,0,(img.naturalWidth||img.width),(img.naturalHeight||img.height)];sw=Math.min(sw,(img.naturalWidth||img.width)-sx);sh=Math.min(sh,(img.naturalHeight||img.height)-sy);if(sw<1||sh<1)throw Error("Invalid art crop");if(contain){const sc=Math.min(w/sw,h/sh);ctx.fillStyle="#211a20";ctx.fillRect(x,y,w,h);ctx.drawImage(img,sx,sy,sw,sh,x+(w-sw*sc)/2,y+(h-sh*sc)/2,sw*sc,sh*sc);return}const sc=Math.max(w/sw,h/sh),cw=w/sc,ch=h/sc;ctx.drawImage(img,sx+(sw-cw)/2,sy+(sh-ch)/2,cw,ch,x,y,w,h)}
function render(canvas,im,a,im2,b,top,fmt,theme){
 const W=960,F=34;let H=960;let ctx=canvas.getContext("2d");
 const t=top.trim().replace(/\s+/g," ");
 let bar=0;if(fmt==="social"){ctx.font="700 50px Arial";bar=Math.min(400,Math.max(120,lines(ctx,t,W-80).length*58+50));const [,,sw,sh]=a.crop||[0,0,(im.naturalWidth||im.width),(im.naturalHeight||im.height)];H=bar+Math.max(620,Math.min(1150,Math.round(W*sh/sw)))}
 if(fmt==="comparison"){ctx.font="700 50px Arial";bar=Math.min(400,Math.max(120,lines(ctx,t,W-80).length*58+50));H=bar+640;}
 canvas.width=W;canvas.height=H+F;ctx=canvas.getContext("2d");ctx.imageSmoothingQuality="high";const dark=theme==="dark"&&fmt==="social";ctx.fillStyle=dark?"#151515":"#fff";ctx.fillRect(0,0,W,H+F);
 if(fmt==="social"){text(ctx,t,40,bar/2,W-80,bar-36,{left:true,max:50,color:dark?"#fff":"#111"});crop(ctx,im,a,0,bar,W,H-bar,true)}
 else if(fmt==="macro"){crop(ctx,im,a,0,0,W,H);const o={font:"Impact, Arial Black, Arial, sans-serif",weight:"900",stroke:true,color:"#fff",max:80};text(ctx,t,W/2,128,W-50,232,o)}
 else{text(ctx,t,40,bar/2,W-80,bar-36,{left:true,max:50});crop(ctx,im,a,0,bar,478,640,true);crop(ctx,im2,b,482,bar,478,640,true);ctx.fillStyle="#111";ctx.fillRect(478,bar,4,640)}
 ctx.fillStyle=dark?"#151515":"#fff";ctx.fillRect(0,H,W,F);ctx.font="16px Arial, sans-serif";ctx.textAlign="right";ctx.textBaseline="middle";ctx.fillStyle=dark?"#ccc":"#555";ctx.fillText("studiosnug.wendywisemanfisher.workers.dev/monster-memes/",W-12,H+F/2,W-24);
}
function blobOf(canvas){return new Promise((resolve,reject)=>{try{canvas.toBlob(b=>b?resolve(b):reject(Error("PNG unavailable")),"image/png")}catch(e){reject(e)}})}
let token=0,readyBlob=null,busy=false;
const controls=()=>{for(const id of ["share","copyImage","save"])$(id).disabled=!readyBlob||busy};
function syncUI(){const f=$("format").value,proc=currentSource();$("scenarioRow").hidden=!proc;$("poseRow").hidden=proc;$("secondRow").hidden=proc||f!=="comparison";$("themeRow").hidden=f!=="social";$("topLabel").textContent="Caption"}
async function update(){const n=++token;readyBlob=null;controls();syncUI();$("copyFallback").hidden=true;const proc=currentSource(),a=proc?proceduralAsset(sceneA):find($("pose").value),b=proc?proceduralAsset(sceneB):find($("pose2").value),fmt=$("format").value,top=$("top").value,theme=$("theme").value;status("Preparing PNG…");try{const [im,im2]=proc?await Promise.all([cachedScene(sceneBy(sceneA),identitySeed,variationSeed),fmt==="comparison"?cachedScene(sceneBy(sceneB),identitySeed,variationB):Promise.resolve(null)]):await Promise.all([load(a),fmt==="comparison"?load(b):Promise.resolve(null)]);if(n!==token)return;const off=document.createElement("canvas");render(off,im,a,im2,b,top,fmt,theme);const preview=$("preview");preview.width=off.width;preview.height=off.height;preview.getContext("2d").drawImage(off,0,0);preview.setAttribute("aria-label",[a.description,top,fmt==="comparison"?b.description:""].filter(Boolean).join(". "));const blob=await blobOf(off);if(n!==token)return;readyBlob=blob;controls();const starter=document.getElementById("meme-starter");if(starter){starter.hidden=true;preview.hidden=false}status(proc&&(im.dataset.anatomy!=="photographic"||(im2&&im2.dataset.anatomy!=="photographic"))?"Photographic kit unavailable; illustrated fallback ready to share or save.":"Ready to share or save.")}catch(e){if(n!==token)return;readyBlob=null;controls();status(e.message+". Choose another puppet or reload.")}}
function applyCaption(caption){$("top").value=caption}
for(const scene of SCENES){const o=document.createElement("option");o.value=scene.id;o.textContent=scene.name;$("scenario").append(o)}
function randomize(all){if(currentSource())proceduralRandom(all);else stillRandom(all)}
$("random").onclick=()=>randomize(true);$("reroll").onclick=()=>randomize(false);
$("mood").onchange=()=>randomize(true);
$("sourceMode").onchange=()=>randomize(true);
$("scenario").onchange=()=>{sceneA=$("scenario").value;currentPair=null;if($("format").value==="comparison"){const p=SCENE_PAIRS.find(p=>p.a===sceneA);sceneB=p?p.b:pick(SCENES.filter(x=>x.id!==sceneA)).id;currentPair=p||null}variationSeed=seed32();variationB=seed32();randomize(false)};
$("format").onchange=()=>{if(currentSource()&&$("format").value==="comparison"){const p=SCENE_PAIRS.find(p=>p.a===sceneA);currentPair=p||null;sceneB=p?p.b:pick(SCENES.filter(x=>x.id!==sceneA)).id;variationB=seed32();}randomize(false)};
$("theme").onchange=update;
for(const id of ["pose","pose2"])$(id).onchange=()=>stillRandom(false);
$("top").oninput=update;
function message(){return [$("top").value,URL_CANON].filter(x=>x.trim()).join("\n")}
function download(blob){const u=URL.createObjectURL(blob),a=document.createElement("a");a.href=u;a.download="studio-snug-monster-meme.png";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),30000);status("PNG download requested.")}
function imageCopy(blob){if(!navigator.clipboard?.write||typeof ClipboardItem==="undefined")return Promise.reject(Error("Image clipboard unavailable"));return navigator.clipboard.write([new ClipboardItem({"image/png":blob})])}
$("save").onclick=()=>{if(readyBlob)download(readyBlob)};
$("copyImage").onclick=()=>{const b=readyBlob;if(!b)return;try{imageCopy(b).then(()=>status("Meme image copied. Paste it into your chat.")).catch(()=>status("Image clipboard unavailable. Use Save PNG."))}catch{status("Image clipboard unavailable. Use Save PNG.")}};
$("share").onclick=()=>{const blob=readyBlob;if(!blob||busy)return;const file=new File([blob],"studio-snug-monster-meme.png",{type:"image/png"});const payload={files:[file],title:"Monster Meme Generator",text:URL_CANON};let native=false;try{native=!!(navigator.share&&navigator.canShare?.(payload))}catch{}if(native){busy=true;controls();let p;try{p=navigator.share(payload)}catch(e){busy=false;controls();status("Native sharing unavailable. Use Copy image or Save PNG.");return}Promise.resolve(p).then(()=>status("Share handoff complete.")).catch(e=>status(e.name==="AbortError"?"Share canceled.":"Native sharing unavailable. Use Copy image or Save PNG.")).finally(()=>{busy=false;controls()});return}
 // Pre-rendered blob: clipboard.write is invoked directly within this click, preserving activation.
 try{imageCopy(blob).then(()=>status("Meme image copied. Paste it into your chat.")).catch(()=>{download(blob);status("Image clipboard unavailable; PNG download requested.")})}catch{download(blob)}};
$("copyText").onclick=()=>{const msg=message();const fallback=()=>{const f=$("copyFallback");f.hidden=false;f.value=msg;f.focus();f.select();status("Select and copy the caption and link manually.")};try{if(!navigator.clipboard?.writeText){fallback();return}navigator.clipboard.writeText(msg).then(()=>status("Caption and link copied.")).catch(fallback)}catch{fallback()}};
$("pose").value="crooked-eye-goblin";$("pose2").value="librarian";$("scenario").value=sceneA;
if(document.querySelector("[data-meme-home]")){
 $("sourceMode").value="library";$("pose").value="cake-scandal";applyCaption("I cut a tiny slice of cake 11 times.");usedCaptions.add($("top").value);update();
 let starterMode=true;
 $("random").onclick=()=>{if(starterMode){$("sourceMode").value="procedural";starterMode=false}randomize(true)};
 $("sourceMode").onchange=()=>{starterMode=false;randomize(true)};
}else proceduralRandom(false);

})();
