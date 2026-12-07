(()=>{

"use strict";
// Existing generated photographic-style assets only. Board crops are source-pixel rectangles,
// not new poses; generic reaction creatures are not relabeled as named characters.
const ASSETS=[{"id":"button-eye-cat","name":"Button-eyed existential cat","mood":"dorky","src":"/assets/materials/memes/reaction-library/monster-puppets/button-eye-cat.webp","description":"bewildered"},{"id":"horned-cat-gremlin","name":"Horned cat gremlin","mood":"sinister","src":"/assets/materials/memes/reaction-library/monster-puppets/horned-cat-gremlin.webp","description":"feral"},{"id":"two-cat-disaster","name":"Two-cat disaster","mood":"unhinged","src":"/assets/materials/memes/reaction-library/monster-puppets/two-cat-disaster.webp","description":"chaotic joy"},{"id":"box-cat-tragedy","name":"Cardboard box tragedy","mood":"embarrassed","src":"/assets/materials/memes/reaction-library/monster-puppets/box-cat-tragedy.webp","description":"melodramatic sadness"},{"id":"flour-catastrophe","name":"Flour catastrophe","mood":"embarrassed","src":"/assets/materials/memes/reaction-library/monster-puppets/flour-catastrophe.webp","description":"regret"},{"id":"crooked-eye-goblin","name":"Crooked-eyed goblin","mood":"unhinged","src":"/assets/materials/memes/reaction-library/monster-puppets/crooked-eye-goblin.webp","description":"unhinged enthusiasm"},{"id":"toaster-incident","name":"The toaster incident","mood":"unhinged","src":"/assets/materials/memes/reaction-library/monster-puppets/toaster-incident.webp","description":"panic"},{"id":"tea-tower","name":"The tea tower","mood":"dorky","src":"/assets/materials/memes/reaction-library/monster-puppets/tea-tower.webp","description":"overconfidence"},{"id":"cake-scandal","name":"Cake scandal","mood":"embarrassed","src":"/assets/materials/memes/reaction-library/monster-puppets/cake-scandal.webp","description":"guilt"},{"id":"tiny-hat-tragedy","name":"Tiny hat tragedy","mood":"dorky","src":"/assets/materials/memes/reaction-library/monster-puppets/tiny-hat-tragedy.webp","description":"dramatic despair"},{"id":"pumpkin","name":"Pumpkin Sprite · tiny villain","mood":"sinister","src":"/assets/characters/pumpkin-sprite/pumpkin-sprite-style-board-v1.webp","crop":[16,142,449,500],"description":"Fiercely frowning handmade pumpkin"},{"id":"librarian","name":"Librarian Monster · tea time","mood":"cozy","src":"/assets/characters/librarian-monster-display.webp","description":"Smiling Librarian Monster resting a cheek on a paw"},{"id":"jelly","name":"Jelly · fierce little beast","mood":"sinister","src":"/assets/characters/jelly/canon-portrait.webp","description":"Canonical scraggly kitten-like puppet"},{"id":"jam","name":"Jam · floppy delight","mood":"unhinged","src":"/assets/characters/jam/canon-portrait.webp","description":"Tongue-out shaggy hyena-like puppet"},{"id":"preserves","name":"Preserves · button-eyed stare","mood":"dorky","src":"/assets/characters/preserves/canon-portrait.webp","description":"Shaggy puppy puppet with mismatched button eyes"},{"id":"iggy","name":"Iggy · suspiciously observant","mood":"cozy","src":"/assets/characters/letter-i/i-portrait.webp","description":"One-eyed felt letter beside a mug"},{"id":"zephyr","name":"Zephyr · drawn to the light","mood":"cozy","src":"/assets/characters/zephyr/zephyr-master.webp","crop":[0,0,1122,665],"description":"Nonanthropomorphic embroidered moth with open wings"},{"id":"rabbit-carrot","name":"Vampire Rabbit · carrot fixation","mood":"unhinged","src":"/assets/characters/vampire-rabbit-reference-sheet.webp","crop":[1125,650,191,336],"description":"Amber-eyed black vampire rabbit clutching a carrot"},{"id":"rabbit-scheme","name":"Vampire Rabbit · scheming","mood":"sinister","src":"/assets/characters/vampire-rabbit-reference-sheet.webp","crop":[1250,340,136,210],"description":"Amber-eyed black vampire rabbit narrowing his eyes"},{"id":"rabbit-tea","name":"Vampire Rabbit · tea and teeth","mood":"dorky","src":"/assets/characters/vampire-rabbit-reference-sheet.webp","crop":[0,236,436,784],"description":"Tongue-out black vampire rabbit with tea"}];
const URL_CANON="https://studiosnug.wendywisemanfisher.workers.dev/monster-memes/";
const pick=a=>a[Math.floor(Math.random()*a.length)];
const $=id=>document.getElementById(id);
const MOODS=["dorky","unhinged","sinister","embarrassed","cozy"];
// Adapted from VOICE.md (kinetic verbs, concrete nouns, parataxis, fierce hospitality)
// and the existing No Island Alone memeBank (relatable grievances, hyperfixation,
// mundane crises, contrast). No separately named vernacular file was located.
const bank={
 dorky:[
 ["me opening a new tab to remember why i opened the first tab","the brain has left the premises"],
 ["i was given one instruction","i have woven it into a mystery"],
 ["me attempting to be a competent little creature","the evidence suggests otherwise"],
 ["i put it somewhere sensible","it now belongs to the floorboards"],
 ["when i have to explain what i was doing","a long silence. a single button."],
 ["my thoughts have formed a committee","none of them brought minutes"],
 ["i have read the instructions","the instructions have read me back"]
 ],
 unhinged:[
 ["me discovering an entirely new subject at 11:47 pm","fetch the notebooks. all of them."],
 ["i require one small piece of information","the entire archive is now open"],
 ["when the hobby acquires a hobby","the shelves groan beneath my ambition"],
 ["i learned one new chord","summon the orchestra"],
 ["a perfectly reasonable amount of yarn","do not inspect the cupboards"],
 ["me with a new idea and unrestricted access to the internet","the kettle will have to wait"],
 ["i was going to bed","then the rabbit discovered a footnote"]
 ],
 sinister:[
 ["when someone says this will only take five minutes","i have sharpened a paperclip"],
 ["me quietly considering the consequences","of moving the biscuit tin"],
 ["i harbor no ill will","merely an extraordinary collection of grudges against drawers"],
 ["when my tea goes cold for the third time","the hearth demands an explanation"],
 ["the beast has made a decision","the committee was not consulted"],
 ["i have been summoned to a meeting","i shall arrive with teeth and a mug"],
 ["me politely accepting the situation","there will be a small reckoning"]
 ],
 embarrassed:[
 ["when i remember the cake was for someone else","there is no cake. there are witnesses."],
 ["me after confidently volunteering","i have misunderstood the nature of the task"],
 ["i meant to make a little mess","the kitchen has entered a new geological age"],
 ["when the email begins with quick question","i have retreated into the laundry"],
 ["me looking at the project i started yesterday","the glue has acquired constitutional rights"],
 ["i said i would be ready in five minutes","i am wearing one sock"],
 ["a minor inconvenience","has been promoted to a full opera"]
 ],
 cozy:[
 ["me after canceling plans i secretly wanted to cancel","tuck the beast beside the coals"],
 ["when a friend sends me a picture of their cat","there is still goodness in the world"],
 ["i require very little from existence","a mug of tea and no sudden tasks"],
 ["you need not become a more impressive beast","perhaps you need a biscuit"],
 ["my evening plans","sit very near the kettle and be unremarkable"],
 ["when someone remembers a tiny thing i told them","the marrow warms"],
 ["a modest proposal","let us sit on the hearthrug and make things"]
 ]};
const subjects=["the biscuit tin","the last clean mug","a scrap of purple velvet","the missing button","the half-finished quilt","the single surviving sock","the suspicious drawer","a cup of smoky black tea"];
const formulas={
 dorky:[s=>["i have misplaced "+s,"the floorboards refuse to elaborate"],s=>["me attempting to locate "+s,"with one functioning thought"]],
 unhinged:[s=>["i have become fascinated by "+s,"this may require a second bookshelf"],s=>["it began with "+s,"now i require a cabinet and six notebooks"]],
 sinister:[s=>["someone has touched "+s,"the beasts demand an inquiry"],s=>["i have observed "+s,"and made certain private arrangements"]],
 embarrassed:[s=>["i was entrusted with "+s,"there has been an incident"],s=>["me trying to explain what happened to "+s,"the evidence is mostly crumbs"]],
 cozy:[s=>["bring me "+s,"and let the rest of the evening unfold"],s=>["an adequate plan for today",s+" and a stool by the grate"]]
};
let previousCaption="";
function generateVernacularCaption(moodTag){const m=MOODS.includes(moodTag)?moodTag:pick(MOODS);let pair;for(let i=0;i<8;i++){pair=Math.random()<.45?pick(formulas[m])(pick(subjects)):pick(bank[m]);if(pair.join("|")!==previousCaption)break}previousCaption=pair.join("|");return pair.slice()}
const comparisons=[
 ["me at 9 pm: a sensible bedtime","me at 3 am: researching the entire history of yarn","cozy","unhinged"],
 ["expectation: a tidy little craft project","reality: the glue has acquired a parliament","cozy","embarrassed"],
 ["before the tea","after the tea","dorky","unhinged"],
 ["me before reading the instructions","me after reading the instructions","sinister","dorky"],
 ["when the biscuits arrive","when i discover they were not for me","unhinged","embarrassed"],
 ["me in public","me in my own little burrow","cozy","unhinged"],
 ["one tiny hobby","the entire house six hours later","dorky","unhinged"]
];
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
const SCENES=[
{"id":"biscuit","name":"The biscuit theft","mood":"embarrassed","prop":"biscuit","pose":"guilt","jokes":[["When I remember the biscuit was for someone else:","There are crumbs. There are witnesses."],["Me denying any involvement in the biscuit incident:","The evidence is attached to my face."],["I was asked to guard the biscuits.","The investigation is ongoing."]]},
{"id":"yarn","name":"Yarn acquisition incident","mood":"unhinged","prop":"yarn","pose":"ecstatic","jokes":[["Me buying one ball of yarn:","The yarn has acquired relatives."],["When the hobby acquires a hobby:","I shall need another cupboard."],["I have enough yarn.","A statement made under duress."]]},
{"id":"tea","name":"The teacup tower","mood":"dorky","prop":"cups","pose":"wobble","jokes":[["Me making one cup of tea:","The committee has ordered seven."],["I can carry all of these in one trip.","Famous last words."],["When someone asks if I have enough mugs:","The tower speaks for itself."]]},
{"id":"paperclip","name":"A very small grudge","mood":"sinister","prop":"clip","pose":"scheme","jokes":[["When they say this meeting could take another hour:","I have acquired a paperclip."],["My villain origin story:","Someone borrowed my last paperclip."],["Me guarding the stationery cupboard:","The tiny iron treasure is mine."]]},
{"id":"blanket","name":"The blanket burrow","mood":"cozy","prop":"blanket","pose":"sleep","jokes":[["Me after canceling plans I secretly wanted to cancel:","The blanket has claimed me."],["My evening itinerary:","Become a small textile parcel."],["I am unavailable for further developments.","The burrito has sealed itself."]]},
{"id":"books","name":"The midnight footnote","mood":"unhinged","prop":"books","pose":"ecstatic","jokes":[["Me looking up one little fact at midnight:","The bibliography has become a habitat."],["I was going to bed.","Then I discovered a footnote."],["One very casual new interest:","Bring forth the entire archive."]]},
{"id":"toast","name":"Toast emergency","mood":"embarrassed","prop":"toast","pose":"panic","jokes":[["Me attempting a simple breakfast:","The toast has filed a complaint."],["Recipe said two minutes.","The bread has entered its charcoal era."],["I have made toast.","The smoke has made other arrangements."]]},
{"id":"hat","name":"The hat catastrophe","mood":"dorky","prop":"hat","pose":"wobble","jokes":[["Me trying to look like a respectable adult:","The hat is doing its best."],["I ordered a hat online.","The dimensions were spiritual."],["When the outfit looked better in my head:","It is now a very small roof."]]},
{"id":"cake","name":"Cake evidence","mood":"embarrassed","prop":"cake","pose":"guilt","jokes":[["When I remember the cake was for someone else:","There is no cake. There are witnesses."],["I have not touched the cake.","The frosting is a coincidence."],["Me standing near the crime scene:","With absolutely ordinary icing on my paws."]]},
{"id":"lamp","name":"The lamplight vigil","mood":"cozy","prop":"lamp","pose":"sleep","jokes":[["My plans for the evening:","Sit beneath the lamp and be a little beast."],["When the last obligation leaves the building:","Just me and my tiny light."],["A perfectly adequate existence:","One warm lamp. No sudden tasks."]]},
{"id":"jam","name":"The jam catastrophe","mood":"embarrassed","prop":"jam","pose":"guilt","jokes":[["Me opening the jam very carefully:","The jam has achieved freedom."],["I have not been in the preserves cupboard.","The purple evidence is circumstantial."],["When the lid says easy open:","The entire beast is now a condiment."]]},
{"id":"sock","name":"The sock mystery","mood":"dorky","prop":"sock","pose":"wobble","jokes":[["Me after doing all the laundry:","One sock remains. The other has ascended."],["The washing machine has demanded tribute.","I offer one sock."],["I put both socks in the machine.","The machine has chosen to withhold information."]]}
];
const SCENE_PAIRS=[
{"a":"blanket","b":"books","jokes":[["Me at 9 PM: a sensible bedtime.","Me at 3 AM: the entire bibliography."],["The plan: sleep.","The footnote: absolutely not."]]},
{"a":"tea","b":"toast","jokes":[["Expectation: a civilized breakfast.","Reality: charcoal and accusations."],["Me making tea.","Me making toast."]]},
{"a":"blanket","b":"yarn","jokes":[["Me planning a restful evening.","Me acquiring enough yarn to insulate the house."],["One quiet evening.","One new craft obsession."]]},
{"a":"biscuit","b":"cake","jokes":[["When I say I won't have a snack.","When I discover the cake."],["The biscuit investigation.","The subsequent cake investigation."]]},
{"a":"lamp","b":"paperclip","jokes":[["Me when nobody interrupts my evening.","Me when someone schedules a meeting."],["Before the email.","After the email."]]},
{"a":"sock","b":"hat","jokes":[["Me attempting to find matching socks.","Me deciding to wear the hat instead."],["The outfit in my imagination.","The outfit that emerged."]]}
];
const STILL_JOKES={
"button-eye-cat":[["When someone asks what I did all day:","My button eyes have seen things."],["Me receiving instructions:","The eyes are present. The brain is not."]],
"horned-cat-gremlin":[["When the hobby shop has a sale:","Unhand me. I must investigate."],["Me arriving at the group chat:","With both paws and a terrible idea."]],
"two-cat-disaster":[["Us after agreeing to be responsible adults:","A regrettable amount of confidence."],["When you and your friend have the same terrible idea:","The committee is unanimous."]],
"box-cat-tragedy":[["Me when the delivery is not for me:","The box is all I have left."],["When I buy something online and only like the box:","My new home."]],
"flour-catastrophe":[["Recipe said a light dusting of flour.","The kitchen has entered a new geological age."],["Me making one little biscuit:","The flour has achieved atmospheric dispersal."]],
"crooked-eye-goblin":[["Me discovering a new hobby:","I have become a problem for the entire household."],["When somebody asks about my current obsession:","You have opened the wrong door."]],
"toaster-incident":[["Me making a perfectly ordinary breakfast:","The toaster has other plans."],["The recipe said lightly toasted.","The toaster heard a challenge."]],
"tea-tower":[["I can carry all these mugs in one trip.","The evidence suggests otherwise."],["When someone asks how much tea I drink:","The tower is not available for comment."]],
"cake-scandal":[["When I remember the cake was for someone else:","There is no cake. There are witnesses."],["Me saying I haven't touched the cake:","While standing beside the evidence."]],
"tiny-hat-tragedy":[["Me after purchasing the wrong size hat:","The hat is now my entire personality."],["The outfit in my head:","The tiny hat in reality."]],
"pumpkin":[["Me guarding the last biscuit:","Approach at your own peril."],["When somebody suggests taking the decorations down:","The pumpkin has objections."]],
"librarian":[["When somebody asks about the book I am reading:","Drag your stool closer. This may take a while."],["My plans for tonight:","A cup of tea and the entire library."]],
"jelly":[["Me when somebody says just one more task:","The beast declines."],["When the human approaches my favourite spot:","I have teeth and a legal claim."]],
"jam":[["When the group chat gets interesting:","I have arrived with my entire face."],["Me attempting to contain my enthusiasm:","The tongue has escaped."]],
"preserves":[["Me listening very carefully:","Not a single coherent thought behind these buttons."],["When I pretend I know what is happening:","The buttons are doing their best."]],
"iggy":[["Me observing the group chat without participating:","One eye. Infinite judgment."],["My morning routine:","Stare into the mug until the world makes sense."]],
"zephyr":[["Me when the warm little lamp turns on:","I have abandoned all other plans."],["My evening itinerary:","Approach the light. Remain exquisite."]],
"rabbit-carrot":[["When the snack is bigger than expected:","The feast has been secured."],["Me buying a carrot as a responsible adult:","I shall defend it with my life."]],
"rabbit-scheme":[["When somebody says the meeting is optional:","I have already vanished."],["Me contemplating the last biscuit:","A perfectly harmless expression."]],
"rabbit-tea":[["When the first sip of tea reaches the marrow:","The beast has returned."],["Me before my tea has cooled:","No patience. Only teeth."]]
};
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
function clothRect(c,x,y,w,h,col,r=8){c.fillStyle=col;c.beginPath();c.roundRect(x,y,w,h,r);c.fill();c.strokeStyle="#bc9b79";c.lineWidth=2;c.setLineDash([5,6]);c.stroke();c.setLineDash([])}
function cup(c,x,y,s,col="#b78a68"){c.save();c.translate(x,y);c.scale(s,s);c.strokeStyle="#b48a62";c.lineWidth=14;c.beginPath();c.ellipse(53,3,22,28,0,0,Math.PI*2);c.stroke();clothRect(c,-48,-31,99,73,col,13);ellipse(c,0,-28,48,13);c.fillStyle="#39251f";c.fill();c.restore()}
function prop(c,kind,r,front=true){
 const x=690,y=658;c.save();
 if(kind==="cups"){for(let i=0;i<4;i++){c.save();c.translate(x+(i%2?12:-8),y-i*75);c.rotate((i%2?.13:-.10));cup(c,0,0,.9-i*.07,["#ba8965","#786c87","#9a594e","#bdaa7a"][i]);c.restore()}}
 if(kind==="biscuit"||kind==="cake"){c.translate(x,y);c.fillStyle="#76614f";ellipse(c,0,62,130,22);c.fill();if(kind==="biscuit"){for(let i=0;i<3;i++){const xx=i*28-40,yy=i*17-20;ellipse(c,xx,yy,65,34,-.16);c.fillStyle="#b98244";c.fill();for(let j=0;j<10;j++){ellipse(c,xx+(r()-.5)*85,yy+(r()-.5)*40,4+r()*6,3+r()*4);c.fillStyle="#573522";c.fill()}}}else{clothRect(c,-76,-55,154,112,"#a36c48",5);clothRect(c,-76,-58,154,38,"#e8c6ab",6);clothRect(c,-76,-6,154,15,"#e0b99a",3);shape(c,"#302328",null,[[15,-58],[77,-58],[77,57],[41,44],[34,5],[13,-5]])}for(let i=0;i<18;i++){ellipse(c,(r()-.5)*230,65+r()*40,3+r()*5,2+r()*3);c.fillStyle="#d0a16d";c.fill()}}
 if(kind==="yarn"){for(let i=0;i<7;i++){let xx=560+(i%3)*107+r()*15,yy=690-Math.floor(i/3)*87;const co=["#955d74","#c18b45","#696d52","#94758d"][i%4];ellipse(c,xx,yy,52,45);c.fillStyle=co;c.fill();c.strokeStyle="#e2bb91";c.globalAlpha=.45;c.lineWidth=2;for(let k=0;k<19;k++){c.beginPath();c.ellipse(xx,yy,49,41,k*.17,0,Math.PI*2);c.stroke()}c.globalAlpha=1}c.strokeStyle="#b78a62";c.lineWidth=4;c.beginPath();c.moveTo(620,720);c.bezierCurveTo(390,830,815,540,705,780);c.stroke()}
 if(kind==="books"){for(let i=0;i<6;i++){c.save();c.translate(x+(i%2?13:-15),y-i*44);c.rotate((r()-.5)*.17);clothRect(c,-112,-24,224,41,["#73384c","#535c44","#755345","#66556e"][i%4],4);c.fillStyle="#e5c79a";c.fillRect(-96,-16,188,24);c.strokeStyle="#9b7e5b";for(let j=0;j<5;j++){c.beginPath();c.moveTo(-93,-12+j*4);c.lineTo(89,-12+j*4);c.stroke()}c.restore()}}
 if(kind==="clip"){c.save();c.translate(x-40,y-95);c.rotate(.25);c.strokeStyle="#b9b2a0";c.lineWidth=12;c.lineCap="round";c.beginPath();c.roundRect(-25,-70,60,156,28);c.stroke();c.beginPath();c.roundRect(-6,-54,25,105,12);c.stroke();c.restore()}
 if(kind==="blanket"){clothRect(c,100,490,520,245,"#826275",38);c.strokeStyle="#d2aa8a";c.lineWidth=3;for(let i=0;i<8;i++){c.beginPath();c.moveTo(120,510+i*25);c.bezierCurveTo(250,530+i*25,390,490+i*25,600,510+i*25);c.stroke()}}
 if(kind==="toast"){clothRect(c,590,598,205,130,"#77736c",18);c.fillStyle="#282029";c.fillRect(620,594,139,15);clothRect(c,637,521,91,89,"#382926",19);c.strokeStyle="#9a8d86";c.lineWidth=9;c.globalAlpha=.45;for(let i=0;i<3;i++){c.beginPath();c.moveTo(660+i*18,520);c.bezierCurveTo(600+i*25,470,720+i*10,440,650+i*20,390);c.stroke()}c.globalAlpha=1}
 if(kind==="hat"){c.translate(400,158);c.rotate(-.28);clothRect(c,-48,-82,100,94,"#593243",10);ellipse(c,2,12,88,18);c.fillStyle="#412432";c.fill();clothRect(c,-48,-6,100,12,"#c79c62",2)}
 if(kind==="lamp"){c.translate(x,0);c.fillStyle="#a98a61";c.fillRect(-8,421,16,255);ellipse(c,0,680,87,13);c.fill();const g=c.createLinearGradient(-88,0,88,0);g.addColorStop(0,"#a46b39");g.addColorStop(.5,"#f5ce81");g.addColorStop(1,"#9b5c36");shape(c,g,"#c49a62",[[-59,270],[59,270],[104,435],[-104,435]]);for(let i=-4;i<=4;i++){c.strokeStyle="#d6b97e";c.beginPath();c.moveTo(i*13,278);c.lineTo(i*23,428);c.stroke()}}
 if(kind==="jam"){clothRect(c,x-65,y-100,126,132,"#722b4c",22);clothRect(c,x-72,y-110,140,27,"#bf9c77",7);clothRect(c,x-50,y-57,97,58,"#e1c7a5",3);c.fillStyle="#3a2527";c.font="bold 22px Georgia";c.textAlign="center";c.fillText("JAM",x,y-21);c.fillStyle="#7c254e";for(let i=0;i<15;i++){ellipse(c,x-60+r()*130,y+36+r()*30,7+r()*11,4+r()*7);c.fill()}}
 if(kind==="sock"){c.translate(x-15,y-60);c.rotate(-.3);clothRect(c,-31,-101,62,145,"#9b7186",10);clothRect(c,-31,15,116,55,"#9b7186",19);for(let i=0;i<4;i++){c.fillStyle="#cfac82";c.fillRect(-28,-90+i*12,56,4)}}
 c.restore()
}
let anatomyLoad=null;const renderedScenes=new Map();
function ensureAnatomy(){if(window.SnugAnatomy)return Promise.resolve(window.SnugAnatomy);if(!anatomyLoad)anatomyLoad=import("/monster-memes/anatomy-renderer.js?v=photo-r1").then(()=>{if(!window.SnugAnatomy)throw Error("Anatomy compositor did not initialize.");return window.SnugAnatomy}).catch(e=>{anatomyLoad=null;throw e});return anatomyLoad}
function cachedScene(scene,identity,variation){const key=[scene.id,identity,variation].join("|");if(renderedScenes.has(key)){const p=renderedScenes.get(key);renderedScenes.delete(key);renderedScenes.set(key,p);return p}const p=drawProcedural(scene,identity,variation);renderedScenes.set(key,p);p.then(c=>{if(c.dataset.anatomy!=="photographic"&&renderedScenes.get(key)===p)renderedScenes.delete(key)}).catch(()=>{if(renderedScenes.get(key)===p)renderedScenes.delete(key)});while(renderedScenes.size>4)renderedScenes.delete(renderedScenes.keys().next().value);return p}
async function drawProcedural(scene,identity,variation){
 const canvas=document.createElement("canvas");canvas.width=960;canvas.height=800;const c=canvas.getContext("2d"),r=rng(identity),v=rng(variation),color=palettes[Math.floor(r()*palettes.length)],kind=Math.floor(r()*4),headX=365+(v()-.5)*50,headY=340+(v()-.5)*40,rx=165+r()*43,ry=151+r()*40;
 const bg=c.createLinearGradient(0,0,960,800);bg.addColorStop(0,"#241d2b");bg.addColorStop(.4,"#665047");bg.addColorStop(1,"#241b20");c.fillStyle=bg;c.fillRect(0,0,960,800);
 // Papier-mache wall and handmade plank table, with irregular fibres and seams.
 for(let i=0;i<1900;i++){c.fillStyle=i%3?"#b7956b":"#1d141b";c.globalAlpha=.035+v()*.06;c.fillRect(v()*960,v()*660,1+v()*7,1+v()*3)}c.globalAlpha=1;
 c.fillStyle="#47302a";c.fillRect(0,590,960,210);for(let i=0;i<7;i++){c.strokeStyle="#261820";c.lineWidth=4;c.beginPath();c.moveTo(0,600+i*34);c.lineTo(960,595+i*34);c.stroke()}for(let i=0;i<350;i++){c.strokeStyle=i%2?"#76513b":"#35221e";c.lineWidth=.6+v()*1.8;c.beginPath();const xx=v()*960,yy=600+v()*200;c.moveTo(xx,yy);c.lineTo(xx+v()*72,yy+(v()-.5)*3);c.stroke()}
 const light=c.createRadialGradient(700,185,20,700,185,730);light.addColorStop(0,"#e9a34f55");light.addColorStop(.65,"#00000000");light.addColorStop(1,"#12091199");c.fillStyle=light;c.fillRect(0,0,960,800);
 // Render the photographic kit on an independent transparent buffer so a
 // failed load cannot leave partial anatomy in the fallback picture.
 try{const renderer=await ensureAnatomy();const layer=document.createElement("canvas");layer.width=960;layer.height=800;
 if(await renderer.draw(layer.getContext("2d"),scene,identity,variation)){c.drawImage(layer,0,0);prop(c,scene.prop,v);const framed=document.createElement("canvas");framed.width=960;framed.height=800;framed.getContext("2d").drawImage(canvas,85,145,786,655,0,0,960,800);framed.dataset.anatomy="photographic";return framed}}catch(err){console.warn("Photographic anatomy unavailable; using the earlier illustrated renderer.",err)}
 canvas.dataset.anatomy="illustrated";
 c.fillStyle="#170d16aa";ellipse(c,400,740,250,39);c.fill();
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
 prop(c,scene.prop,v);
 const vign=c.createRadialGradient(470,380,200,470,380,640);vign.addColorStop(0,"#00000000");vign.addColorStop(1,"#150a1790");c.fillStyle=vign;c.fillRect(0,0,960,800);
 return canvas;
}
let sceneA="biscuit",sceneB="cake",identitySeed=seed32(),variationSeed=seed32(),variationB=seed32(),currentPair=null;
const uniqueJoke=(scene,previous)=>{const candidates=scene.jokes.filter(j=>j.join("|")!==previous);return pick(candidates.length?candidates:scene.jokes).slice()};
function currentSource(){return $("sourceMode").value==="procedural"}
function pairCandidates(m){return SCENE_PAIRS.filter(p=>m==="all"||sceneBy(p.a).mood===m||sceneBy(p.b).mood===m)}
function setSceneSelection(){ $("scenario").value=sceneA; }
function proceduralRandom(all){const m=$("mood").value,fmt=$("format").value;if(all){identitySeed=seed32();variationSeed=seed32();variationB=seed32();
 if(fmt==="comparison"){const choices=pairCandidates(m);if(choices.length){currentPair=pick(choices);sceneA=currentPair.a;sceneB=currentPair.b}else{currentPair=null;const scenes=SCENES.filter(x=>m==="all"||x.mood===m);sceneA=pick(scenes).id;sceneB=pick(SCENES.filter(x=>x.id!==sceneA)).id}}
 else{const choices=SCENES.filter(x=>(m==="all"||x.mood===m)&&x.id!==sceneA);sceneA=pick(choices.length?choices:SCENES.filter(x=>m==="all"||x.mood===m)).id;currentPair=null}}
 setSceneSelection();const prev=[$("top").value,$("bottom").value].join("|");
 if(fmt==="comparison"){if(currentPair&&currentPair.a===sceneA&&currentPair.b===sceneB){const options=currentPair.jokes.filter(j=>j.join("|")!==prev);applyPair(pick(options.length?options:currentPair.jokes))}else applyPair([uniqueJoke(sceneBy(sceneA),"")[0],uniqueJoke(sceneBy(sceneB),"")[0]])}
 else applyPair(uniqueJoke(sceneBy(sceneA),prev));update()
}
function stillRandom(all){const m=$("mood").value;if(all){$("pose").value=different(m,$("pose").value).id;if($("format").value==="comparison")$("pose2").value=different("all",$("pose").value).id}
 const a=find($("pose").value),b=find($("pose2").value),prev=[$("top").value,$("bottom").value].join("|");const j=uniqueJoke({jokes:STILL_JOKES[a.id]},prev);
 if($("format").value==="comparison")applyPair([j[0],pick(STILL_JOKES[b.id])[0]]);else applyPair(j);update()
}
function proceduralAsset(id){const scene=sceneBy(id);return {id,name:scene.name,description:scene.name+"; a newly assembled wool puppet in the "+scene.pose+" pose",mood:scene.mood}}

function lines(ctx,t,w){const out=[];for(const para of String(t).trim().replace(/\n+/g," ").split(/\n/)){let line="";for(const word of para.split(/\s+/).filter(Boolean)){if(ctx.measureText(word).width>w){if(line){out.push(line);line=""}let part="";for(const ch of word){if(part&&ctx.measureText(part+ch).width>w){out.push(part);part=ch}else part+=ch}line=part;continue}const test=line?line+" "+word:word;if(line&&ctx.measureText(test).width>w){out.push(line);line=word}else line=test}if(line)out.push(line);else if(!para.trim())out.push("")}return out}
function fit(ctx,t,w,h,max,font,weight){for(let sz=max;sz>=14;sz--){ctx.font=weight+" "+sz+"px "+font;const ls=lines(ctx,t,w),lh=sz*1.16;if(ls.length*lh<=h)return{sz,ls,lh}}ctx.font=weight+" 14px "+font;return{sz:14,ls:lines(ctx,t,w),lh:16.24}}
function text(ctx,t,x,y,w,h,o={}){if(!t.trim())return;const font=o.font||"Arial, sans-serif",weight=o.weight||"700";const f=fit(ctx,t,w,h,o.max||54,font,weight);ctx.font=weight+" "+f.sz+"px "+font;ctx.textAlign=o.left?"left":"center";ctx.textBaseline="middle";ctx.fillStyle=o.color||"#111";ctx.strokeStyle="#000";ctx.lineJoin="round";ctx.lineWidth=Math.max(3,f.sz*.11);f.ls.forEach((l,i)=>{const yy=y+(i-(f.ls.length-1)/2)*f.lh;if(o.stroke)ctx.strokeText(l,x,yy,w);ctx.fillText(l,x,yy,w)})}
function crop(ctx,img,a,x,y,w,h,contain=false){let [sx,sy,sw,sh]=a.crop||[0,0,(img.naturalWidth||img.width),(img.naturalHeight||img.height)];sw=Math.min(sw,(img.naturalWidth||img.width)-sx);sh=Math.min(sh,(img.naturalHeight||img.height)-sy);if(sw<1||sh<1)throw Error("Invalid art crop");if(contain){const sc=Math.min(w/sw,h/sh);ctx.fillStyle="#211a20";ctx.fillRect(x,y,w,h);ctx.drawImage(img,sx,sy,sw,sh,x+(w-sw*sc)/2,y+(h-sh*sc)/2,sw*sc,sh*sc);return}const sc=Math.max(w/sw,h/sh),cw=w/sc,ch=h/sc;ctx.drawImage(img,sx+(sw-cw)/2,sy+(sh-ch)/2,cw,ch,x,y,w,h)}
function render(canvas,im,a,im2,b,top,bottom,fmt,theme){
 const W=960,F=34;let H=960;let ctx=canvas.getContext("2d");
 const t=[top,bottom].map(x=>x.trim().replace(/\s+/g," ")).filter(Boolean).join("\n");
 let bar=0;if(fmt==="social"){ctx.font="700 50px Arial";bar=Math.min(400,Math.max(120,lines(ctx,t,W-80).length*58+50));const [,,sw,sh]=a.crop||[0,0,(im.naturalWidth||im.width),(im.naturalHeight||im.height)];H=bar+Math.max(620,Math.min(1150,Math.round(W*sh/sw)))}
 if(fmt==="comparison")H=1080;
 canvas.width=W;canvas.height=H+F;ctx=canvas.getContext("2d");ctx.imageSmoothingQuality="high";const dark=theme==="dark"&&fmt==="social";ctx.fillStyle=dark?"#151515":"#fff";ctx.fillRect(0,0,W,H+F);
 if(fmt==="social"){text(ctx,t,40,bar/2,W-80,bar-36,{left:true,max:50,color:dark?"#fff":"#111"});crop(ctx,im,a,0,bar,W,H-bar,true)}
 else if(fmt==="macro"){crop(ctx,im,a,0,0,W,H);const o={font:"Impact, Arial Black, Arial, sans-serif",weight:"900",stroke:true,color:"#fff",max:80};text(ctx,top,W/2,128,W-50,232,o);text(ctx,bottom,W/2,H-125,W-50,225,o)}
 else{for(const [i,photo,asset,caption] of [[0,im,a,top],[1,im2,b,bottom]]){const y=i*540;crop(ctx,photo,asset,0,y,500,538,true);text(ctx,caption,528,y+270,398,495,{left:true,max:52})}ctx.fillStyle="#111";ctx.fillRect(0,538,W,4)}
 ctx.fillStyle=dark?"#151515":"#fff";ctx.fillRect(0,H,W,F);ctx.font="16px Arial, sans-serif";ctx.textAlign="right";ctx.textBaseline="middle";ctx.fillStyle=dark?"#ccc":"#555";ctx.fillText("studiosnug.wendywisemanfisher.workers.dev/monster-memes/",W-12,H+F/2,W-24);
}
function blobOf(canvas){return new Promise((resolve,reject)=>{try{canvas.toBlob(b=>b?resolve(b):reject(Error("PNG unavailable")),"image/png")}catch(e){reject(e)}})}
let token=0,readyBlob=null,busy=false;
const controls=()=>{for(const id of ["share","copyImage","save"])$(id).disabled=!readyBlob||busy};
function syncUI(){const f=$("format").value,proc=currentSource();$("scenarioRow").hidden=!proc;$("poseRow").hidden=proc;$("secondRow").hidden=proc||f!=="comparison";$("themeRow").hidden=f!=="social";$("topLabel").textContent=f==="comparison"?"First panel":f==="macro"?"Top caption":"Caption";$("bottomLabel").textContent=f==="comparison"?"Second panel":f==="macro"?"Bottom caption":"Second line (optional)"}
async function update(){const n=++token;readyBlob=null;controls();syncUI();$("copyFallback").hidden=true;const proc=currentSource(),a=proc?proceduralAsset(sceneA):find($("pose").value),b=proc?proceduralAsset(sceneB):find($("pose2").value),fmt=$("format").value,top=$("top").value,bottom=$("bottom").value,theme=$("theme").value;status("Preparing PNG…");try{const [im,im2]=proc?await Promise.all([cachedScene(sceneBy(sceneA),identitySeed,variationSeed),fmt==="comparison"?cachedScene(sceneBy(sceneB),identitySeed,variationB):Promise.resolve(null)]):await Promise.all([load(a),fmt==="comparison"?load(b):Promise.resolve(null)]);if(n!==token)return;const off=document.createElement("canvas");render(off,im,a,im2,b,top,bottom,fmt,theme);const preview=$("preview");preview.width=off.width;preview.height=off.height;preview.getContext("2d").drawImage(off,0,0);preview.setAttribute("aria-label",[a.description,top,fmt==="comparison"?b.description:"",bottom].filter(Boolean).join(". "));const blob=await blobOf(off);if(n!==token)return;readyBlob=blob;controls();const starter=document.getElementById("meme-starter");if(starter){starter.hidden=true;preview.hidden=false}status(proc&&(im.dataset.anatomy!=="photographic"||(im2&&im2.dataset.anatomy!=="photographic"))?"Photographic kit unavailable; illustrated fallback ready to share or save.":"Ready to share or save.")}catch(e){if(n!==token)return;readyBlob=null;controls();status(e.message+". Choose another puppet or reload.")}}
function applyPair(pair){$("top").value=pair[0];$("bottom").value=pair[1]}
for(const scene of SCENES){const o=document.createElement("option");o.value=scene.id;o.textContent=scene.name;$("scenario").append(o)}
function randomize(all){if(currentSource())proceduralRandom(all);else stillRandom(all)}
$("random").onclick=()=>randomize(true);$("reroll").onclick=()=>randomize(false);
$("mood").onchange=()=>randomize(true);
$("sourceMode").onchange=()=>randomize(true);
$("scenario").onchange=()=>{sceneA=$("scenario").value;currentPair=null;if($("format").value==="comparison"){const p=SCENE_PAIRS.find(p=>p.a===sceneA);sceneB=p?p.b:pick(SCENES.filter(x=>x.id!==sceneA)).id;currentPair=p||null}variationSeed=seed32();variationB=seed32();randomize(false)};
$("format").onchange=()=>{if(currentSource()&&$("format").value==="comparison"){const p=SCENE_PAIRS.find(p=>p.a===sceneA);currentPair=p||null;sceneB=p?p.b:pick(SCENES.filter(x=>x.id!==sceneA)).id;variationB=seed32();}randomize(false)};
$("theme").onchange=update;
for(const id of ["pose","pose2"])$(id).onchange=()=>stillRandom(false);
for(const id of ["top","bottom"])$(id).oninput=update;
function message(){return [$("top").value,$("bottom").value,URL_CANON].filter(x=>x.trim()).join("\n")}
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
 $("sourceMode").value="library";$("pose").value="cake-scandal";applyPair(STILL_JOKES["cake-scandal"][0]);update();
 let starterMode=true;
 $("random").onclick=()=>{if(starterMode){$("sourceMode").value="procedural";starterMode=false}randomize(true)};
 $("sourceMode").onchange=()=>{starterMode=false;randomize(true)};
}else proceduralRandom(false);

})();
