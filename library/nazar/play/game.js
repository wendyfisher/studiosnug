'use strict';
const roundDurationMs=5000;
let untimed=false;
const $=id=>document.getElementById(id),choices=[...document.querySelectorAll('.choice')];
const nouns={cup:'cup',book:'kitaab',bottle:'botal',key:'chaabi',ball:'gend',bowl:'pyaala'};
const units=[...Object.keys(nouns),'red','blue','one','two','green','three','yellow','four','black','white'];
const bands=[['cup','book','bottle'],['key','ball','bowl'],['red','blue'],['one','two'],['green'],['three'],['yellow'],['four'],['black'],['white']];
const colors=['red','blue','green','yellow','black','white'],numbers=['one','two','three','four'],objects=Object.keys(nouns);
const group=x=>objects.includes(x)?objects:colors.includes(x)?colors:numbers;
const runId=new URLSearchParams(location.search).get('run');
const saveKey=runId && /^[a-z0-9-]{1,64}$/.test(runId)
 ? 'nazar-practice-v1:'+runId : 'nazar-practice-v1';
let data={turn:0,seen:{},record:{},mute:false};
function validSave(p){
 const obj=v=>v!==null&&typeof v==='object'&&!Array.isArray(v);
 if(!obj(p)||!Number.isSafeInteger(p.turn)||p.turn<0||!obj(p.seen)||!obj(p.record))return false;
 if(p.path!==undefined){
   const q=p.path;if(!obj(q)||!Number.isSafeInteger(q.index)||q.index<0||!Array.isArray(q.scores)||!obj(q.reviews))return false;
   if(q.inputVersion===1&&(!Array.isArray(q.outcomes)||!Number.isFinite(q.anchorWords)))return false;
   if(Object.values(q.reviews).some(r=>!obj(r)||!Number.isFinite(r.due)||!Number.isFinite(r.interval)||r.interval<=0))return false;
 }
 if(p.discovery!==undefined&&(!obj(p.discovery)||!obj(p.discovery.known)||!obj(p.discovery.history)||!Number.isSafeInteger(p.discovery.nextNumber)||p.discovery.nextNumber<5||Object.values(p.discovery.history).some(v=>typeof v!=='string')))return false;
 return true;
}
try{const raw=localStorage.getItem(saveKey);if(raw!==null){let candidate;try{candidate=JSON.parse(raw)}catch{}if(validSave(candidate))data=candidate;else try{localStorage.setItem(saveKey+':invalid-backup',raw)}catch{}}}catch{}
let storageAvailable=true;
const save=()=>{try{localStorage.setItem(saveKey,JSON.stringify(data));storageAvailable=true}catch{storageAvailable=false}const warning=$('saveWarning');if(warning)warning.hidden=storageAvailable;};
function stats(x){return data.record[x]||{hits:0,last:-100,errors:0,views:[]}}
function learned(x){let s=stats(x);return s.hits>=3&&s.views.length>=2}
const countWords=['Ek','Do','Teen','Chaar'];
const colorWords={red:'laal',blue:'neela',green:'hara',yellow:'peela',black:'kaala',white:'safed'};
// Restore the timed default once for older saves. Subsequent explicit choices persist.
if(data.timerPreferenceVersion!==1){data.untimed=false;data.timerPreferenceVersion=1;}
untimed=data.untimed===true;
data.practiceLevel ||= 0;
data.matches ||= [];
data.weak ||= {};
function combinedSentence(color,quantity){
 const word=colorWords[color];
 const adjective=quantity===1?word:word.replace(/a$/,'e');
 return countWords[quantity-1]+' '+adjective+' cup '+(quantity===1?'hai.':'hain.');
}
function progress(){
 const percent=100*evidence(data.path);
 const level=displayedLevel();
 const hue=((level-1)*137.508+294)%360;
 document.documentElement.style.setProperty('--room-wash','hsl('+hue+' 25% 25%)');
 document.documentElement.style.setProperty('--room-edge','hsl('+hue+' 32% 12%)');
 craftHost(level);
 document.documentElement.style.setProperty('--room-angle',(100+(level%9)*8)+'deg');
 $('wordCount').textContent=Object.keys(data.discovery.known).length+' words learned';
 $('lvl').textContent='Level '+displayedLevel();
 $('easier').disabled=displayedLevel()<=1;
 $('fill').style.width=percent+'%';
 $('fill').parentNode.setAttribute('aria-valuenow',String(Math.round(percent)));
}
const pick=a=>a[Math.floor(Math.random()*a.length)];
let round,mode='idle',deadline,timer,audio,feedbackJob,armed=false;
function audioReady(){try{audio ||=new (window.AudioContext||window.webkitAudioContext)();if(audio.state==='suspended')audio.resume().catch(()=>{})}catch{}}
function tone(ok){if(data.mute)return;if(!ok&&navigator.vibrate)navigator.vibrate([35,35,45]);if(!audio)return;
 const notes=ok?[[660,0,.24],[880,.09,.36]]:[[112,0,.09],[88,.105,.12]];
 for(const [hz,delay,length] of notes){let o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime+delay;o.type=ok?'sine':'triangle';o.frequency.setValueAtTime(hz,t);if(!ok)o.frequency.exponentialRampToValueAtTime(hz*.74,t+length);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.12,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+length);o.connect(g);g.connect(audio.destination);o.start(t);o.stop(t+length+.01)}}
function levelChime(){
 if(!audio||data.mute)return;
 const start=audio.currentTime;
 [523.25,659.25,783.99,1046.5].forEach((frequency,i)=>{
   const bell=audio.createOscillator(),gain=audio.createGain(),when=start+i*.095;
   bell.type='sine';bell.frequency.value=frequency;
   gain.gain.setValueAtTime(.0001,when);gain.gain.exponentialRampToValueAtTime(.075,when+.015);
   gain.gain.exponentialRampToValueAtTime(.0001,when+.65);
   bell.connect(gain);gain.connect(audio.destination);bell.start(when);bell.stop(when+.67);
 });
}
function sentence(x,item){if(objects.includes(x))return 'Yeh '+nouns[x]+' hai.';let name=nouns[item];if(numbers.includes(x))return countWords[numbers.indexOf(x)]+' cup '+(x==='one'?'hai.':'hain.');return name[0].toUpperCase()+name.slice(1)+' '+colorWords[x]+' hai.'}
function design(target,foil){let family=group(target),item=family===objects?target:family===numbers?'cup':pick(['cup','bowl']);let tint=family===colors?target:pick(colors),q=family===numbers?numbers.indexOf(target)+1:1,v=Math.floor(Math.random()*3);return {target,foil,item,tint,q,v,side:Math.random()<.5?0:1,context:family===colors?item+v:family===numbers?tint+v:tint+v}}
let cardEntrance;
let semanticCardRenderer=null;
function renderSemanticRound(r){
 if(typeof ConceptVisualMapper!=='function'||typeof CardCompositor!=='function'||typeof document.createElement!=='function')return false;
 const bp=new ConceptVisualMapper().fromRound(r);if(!bp)return false;
 try{semanticCardRenderer ||= new CardCompositor($('canvas'),{cacheSize:12});return semanticCardRenderer.render(bp);}catch(error){console.warn('Semantic renderer fallback',error);return false;}
}
function draw(r){
 $('canvas').classList.toggle('diagram',Boolean(r.study));$('canvas').dataset.artStyle=r.study?'diagram':WOODLAND_VERSION;
 if(r.study)studyPicture(r);else if(!renderSemanticRound(r)){const prior=woodlandMode;woodlandMode=true;try{if(r.icon)everydayPicture(r.icon,r.semantic);else picture(r.item,r.tint,r.q,r.v);}finally{woodlandMode=prior;}}document.querySelector('.amigurumi-options').removeAttribute('data-pressed');choices.forEach((b,i)=>{b.lastElementChild.textContent=r.answers?r.answers[i]:sentence(i===r.side?r.target:r.foil,r.item);b.className='choice';b.disabled=true});$('art').className='art';const visual=$('canvas');if(visual.animate&&typeof matchMedia==='function'&&!matchMedia('(prefers-reduced-motion: reduce)').matches){cardEntrance?.cancel();cardEntrance=visual.animate([{transform:'translateY(-5px)',opacity:.83},{transform:'none',opacity:1}],{duration:120,easing:'ease-out'});} $('bar').style.transform='scaleX(1)';$('clock').textContent=untimed?'Untimed':'◷　'+roundDurationMs/1000+' s'}
function plan(){
 const previousLevel=displayedLevel();
 round=nextInput();save();progress();
 if(displayedLevel()>previousLevel)levelChime();
 const key=data.discovery.history[round.lesson]||'old:'+round.lesson;
 const parents=key==='seeds'||key.startsWith('old:')?[]:concept(key).parents;
 $('ingredients').textContent=parents.map(id=>concept(id).label).join(' + ');
 $('ingredients').hidden=!parents.length;
 draw(round);const entry=$('guessingOverlay');if(entry)entry.hidden=true;mode='play';armed=true;$('action').textContent='Pause';$('status').textContent='';choices.forEach(b=>b.disabled=false);deadline=untimed?Infinity:performance.now()+roundDurationMs;tick()
}
function tick(){
 clearTimeout(timer);timer=undefined;
 if(mode!=='play'||!armed)return;
 if(untimed){$('clock').textContent='Untimed';$('bar').style.transform='scaleX(1)';return;}
 const ms=Math.max(0,Math.min(roundDurationMs,deadline-performance.now()));
 $('clock').textContent='◷　'+Math.ceil(ms/1000)+' s';
 $('bar').style.transform='scaleX('+ms/roundDurationMs+')';
 if(ms<=0){answer(-1);return;}
 timer=setTimeout(tick,Math.min(50,ms));
}
function answer(i){if(mode!=='play'||!armed)return;armed=false;clearTimeout(timer);if(performance.now()>=deadline)i=-1;mode='result';let ok=i===round.side;data.turn++;
 scoreInput(round,ok);
 save();progress();choices.forEach(b=>b.disabled=true);if(i>=0){choices[i].classList.add(ok?'good':'bad','sibling-pressed');document.querySelector('.amigurumi-options').dataset.pressed=i===0?'f':'j';}if(!ok)choices[round.side].classList.add('good');$('art').classList.add(ok?'good':'bad');$('status').textContent=ok?(round.lesson===data.path.index?'✓ Correct':'✓ Remembered from an earlier level'):i<0?'Time up · See the highlighted sentence.':'See the highlighted sentence.';if(i<0){$('clock').textContent='◷　0 s';$('bar').style.transform='scaleX(0)'}tone(ok);deadline=performance.now()+1000;feedbackJob=setTimeout(plan,1000)}
const tactile=window.NazarTactile.bind({choices,keys:[...document.querySelectorAll('.device-key')],canAnswer:()=>mode==='play'&&armed,getRound:()=>round,onAnswer:answer,getAudio:()=>{audioReady();return audio},isMuted:()=>data.mute===true});
let paused;
function pausePractice(){
 if(mode!=='play'&&mode!=='result')return;
 paused={phase:mode,remaining:Math.max(0,deadline-performance.now()),status:$('status').textContent,clock:$('clock').textContent};
 clearTimeout(timer);clearTimeout(feedbackJob);
 mode='paused';armed=false;
 choices.forEach(button=>button.disabled=true);
 $('action').textContent='Play';$('clock').textContent='Paused';$('status').textContent='Practice paused.';
}
function resumePractice(){
 mode=paused.phase;deadline=performance.now()+paused.remaining;
 $('action').textContent='Pause';$('status').textContent=paused.status;$('clock').textContent=paused.clock;
 if(mode==='play'){
   armed=true;choices.forEach(button=>button.disabled=false);tick();
 }else feedbackJob=setTimeout(plan,paused.remaining);
 paused=null;
}
function timerLabel(){const b=$('timerMode');b.textContent=untimed?'Timer OFF · Untimed':'Timer ON · 5 seconds';b.setAttribute('aria-pressed',String(!untimed));b.setAttribute('title',untimed?'Enable the five-second countdown':'Disable the countdown for untimed practice');}
$('timerMode').onclick=()=>{
 untimed=!untimed;data.untimed=untimed;timerLabel();save();
 if(mode==='play'){clearTimeout(timer);deadline=untimed?Infinity:performance.now()+roundDurationMs;tick()}
 if(mode==='paused'&&paused.phase==='play'){paused.remaining=untimed?Infinity:roundDurationMs;paused.clock=untimed?'Untimed':'◷　5 s';$('bar').style.transform='scaleX(1)';}
 if(mode==='idle')$('clock').textContent=untimed?'Untimed':'◷　5 s';
};
$('action').onclick=()=>{
 if(mode==='idle'){audioReady();$('intro').hidden=true;plan()}
 else if(mode==='paused'){audioReady();resumePractice()}
 else pausePractice();
};
const guessingStart=$('guessingStart');
if(guessingStart){const patch=$('guessingPatch');const img=patch&&patch.querySelector('img');if(img&&typeof img.addEventListener==='function'){const fail=()=>patch.setAttribute('data-failed','');img.addEventListener('error',fail);if(img.complete&&!img.naturalWidth)fail();}}
if(guessingStart)guessingStart.addEventListener('click',()=>{
 if(mode!=='idle'||guessingStart.disabled)return;
 guessingStart.disabled=true;
 audioReady();
 if(audio&&!data.mute){
  const playClunk=()=>{try{
   if(audio.state!=='running')return;
   const t=audio.currentTime,osc=audio.createOscillator(),gain=audio.createGain();
   osc.type='triangle';osc.frequency.setValueAtTime(165,t);osc.frequency.exponentialRampToValueAtTime(66,t+.10);
   gain.gain.setValueAtTime(.0001,t);gain.gain.exponentialRampToValueAtTime(.14,t+.004);gain.gain.exponentialRampToValueAtTime(.0001,t+.12);
   osc.connect(gain);gain.connect(audio.destination);osc.start(t);osc.stop(t+.13);
   const n=audio.createBuffer(1,Math.ceil(audio.sampleRate*.045),audio.sampleRate),d=n.getChannelData(0);
   for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.exp(-i/(audio.sampleRate*.006));
   const src=audio.createBufferSource(),filter=audio.createBiquadFilter(),g=audio.createGain();src.buffer=n;filter.type='bandpass';filter.frequency.value=1400;g.gain.value=.16;src.connect(filter);filter.connect(g);g.connect(audio.destination);src.start(t);
  }catch{}};
  if(audio.state==='running')playClunk();else audio.resume().then(playClunk).catch(()=>{});
 }
 const patch=$('guessingPatch');
 const finish=()=>{if(mode==='idle'){$('action').click();$('action').focus({preventScroll:true});}};
 if(patch&&typeof patch.animate==='function'&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
   const motion=patch.animate([{transform:'scale(1)'},{transform:'translateY(3px) scale(.97)',offset:.14},{transform:'translate(-12%,-10%) rotate(-11deg) scale(.98)',offset:.36},{transform:'translate(-145%,-95%) rotate(-30deg) scale(.76)',opacity:0}],{duration:480,easing:'cubic-bezier(.4,.1,.7,1)',fill:'forwards'});
   motion.finished.then(finish,finish);setTimeout(finish,600);
 }else finish();
});
document.addEventListener('visibilitychange',()=>{if(document.hidden)pausePractice()});
$('easier').onclick=()=>{
 if(!goBackFive())return;
 paused=null;
 clearTimeout(timer);clearTimeout(feedbackJob);
 armed=false;audioReady();$('intro').hidden=true;
 plan();
};
$('restart').onclick=()=>{
 const url=new URL(location.href);
 url.searchParams.set('run',crypto.randomUUID());
 clearTimeout(timer);
 clearTimeout(feedbackJob);
 location.assign(url.href);
};
importProgress();upgradeEvidence();introduceDiscovery();timerLabel();save();
draw({target:'cup',foil:'book',item:'cup',tint:'green',q:1,v:1,side:0});progress();
if(data.discovery.history[data.path.index]==='seeds')draw({item:'bowl',tint:'green',q:1,v:1,side:0,answers:['Yeh pyaala hai.','Yeh doodh hai.']});
