/* Midnight Hearth — stable native Web Audio renderer. Long-form melodic memory; approved native renderer retained. */
(function(root){'use strict';
const BPM=69, BEAT=60/BPM, STEP=BEAT/2;
const NOTES=['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'];
const midiName=m=>NOTES[m%12]+(Math.floor(m/12)-1);
const hz=m=>440*2**((m-69)/12);
const scale=[60,62,64,67,69,72,74,76,79,81];
const chords={
 C:{name:'C6/9',bass:36,pad:[55,60,64,69,74],tones:[0,2,4,7,9]},
 A:{name:'Am7',bass:33,pad:[55,60,64,69,72],tones:[0,4,7,9]},
 F:{name:'Fmaj9',bass:41,pad:[53,60,64,67,69],tones:[0,4,7,9]},
 G:{name:'G6sus4',bass:43,pad:[55,60,62,67,69],tones:[0,2,7,9]},
 D:{name:'Dm7',bass:38,pad:[53,57,60,65,69],tones:[0,2,5,9]},
};
// Two original 4-bar themes, given as [eighth-note position, MIDI pitch, beats, velocity].
const themes=[
 {name:'The lamp in the window',bars:[[[0,67,1,.46],[2,69,.75,.39],[4,72,1.5,.48],[7,69,.5,.34]],[[0,67,1.5,.43],[3,64,.5,.36],[4,69,1.5,.43]],[[0,72,1,.45],[2,69,.75,.39],[4,67,1.5,.41]],[[0,62,1,.37],[2,67,1,.44],[4,72,1.5,.48]]]},
 {name:'A little constellation',bars:[[[0,72,1.5,.43],[3,76,.5,.37],[4,74,1,.44],[6,72,.8,.38]],[[0,69,1,.43],[2,67,1,.4],[4,64,1.5,.36]],[[0,67,.8,.39],[2,69,.8,.43],[4,72,1.5,.48]],[[0,74,1,.42],[2,72,.75,.38],[4,67,1.5,.43]]]},
];
const progressions=[['C','A','F','G'],['C','F','A','G'],['A','F','C','G'],['F','C','A','G']];
function makeRandom(seed){let n=seed>>>0;return ()=>{n=(Math.imul(n,1664525)+1013904223)>>>0;return n/4294967296;}}
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
// A bounded repertoire: original anchors, new themes, restatement, rest and renewal.
const moods=[
 {name:'Lamplight',density:.48,velocity:1,pad:1,bass:1,register:67},
 {name:'A room of sleeping books',density:.38,velocity:.91,pad:1.03,bass:.9,register:65},
 {name:'Quietly glorious',density:.54,velocity:1.04,pad:1.06,bass:1,register:70},
 {name:'Velvet twilight',density:.43,velocity:.95,pad:.95,bass:.92,register:67},
 {name:'The first light',density:.51,velocity:1.01,pad:1.02,bass:.98,register:69}
];
const adjectives=['Little','Amber','Velvet','Silver','Sleepy','Quiet','Golden','Threadbare','Starlit','Tender','Mossy','Candlelit'];
const nounsForTheme=['Lantern','Window','Teacup','Moon','Hearth','Moth','Bookshop','Garden','Cloud','Ribbon','Wren','Star','Library','Courtyard'];
const patterns=[[0,2,4],[0,3,4],[0,2,5],[0,4,6],[0,2,4,6],[0,3,6]];
const choose=(r,a)=>a[Math.floor(r()*a.length)];
const weighted=(r,a,w)=>{let t=r()*w.reduce((s,n)=>s+n,0);for(let i=0;i<a.length-1;i++){t-=w[i];if(t<=0)return a[i]}return a[a.length-1]};
const signature=bars=>bars.map(b=>b.map(([s,n])=>s+':'+n).join(',')).join('|');
const phraseSeconds=4*4*BEAT;
class CozyScore{
 constructor(seed=(Math.random()*0xffffffff)>>>0){this.random=makeRandom(seed);this.seed=seed;this.step=0;this.last=67;this.progression=progressions[0];this.repertoire=themes.map((t,i)=>({...t,id:i,original:true,born:-1,last:-100,due:i===0?0:4,plays:0,progression:progressions[0]}));this.serial=2;this.birthDue=8;this.current=null;this.mode='original';this.mood=moods[0];this.fromMood=this.mood;this.toMood=this.mood;this.moodStart=0;this.moodDue=14;this.maxRepertoire=14;this.phrase=-1;this.recent=[];this.totalBorn=0;this.totalRetired=0;}
 // Notes follow a small interval contour, with a related rhythmic answer and a cadential target.
 makeTheme(p){const r=this.random;const progression=choose(r,progressions).slice();let bars;let key;
  for(let attempt=0;attempt<40;attempt++){
   const pat=choose(r,patterns);const answer=choose(r,patterns);const start=choose(r,[64,67,69,72]);const direction=r()<.5?1:-1;
   const base=scale.indexOf(start);const contour=[0,direction,direction*2,direction];let last=start;
   bars=[];
   for(let i=0;i<4;i++){
    const slots=i===0||i===2?pat:i===1?answer:[0,2,4];const c=chords[progression[i]];const notes=[];
    for(let j=0;j<slots.length;j++){
     const s=slots[j];let ideal=scale[clamp(base+contour[j]+(i===1?-direction:i===2?1:0),1,7)];
     if(i===3&&j===slots.length-1)ideal=choose(r,[67,72]);
     let candidates=scale.filter(n=>n>=62&&n<=76&&Math.abs(n-last)<=7);
     if(i===3&&j===slots.length-1)candidates=candidates.filter(n=>n%12===0||n%12===7);
     if(!candidates.length)candidates=[67];
     const n=weighted(r,candidates,candidates.map(n=>{let w=1/(1+Math.abs(n-ideal)*.9);if(c.tones.includes(n%12)||(i===3&&n%12===0))w*=s%2===0?4:2;else w*=.28;if(n===last)w*=.65;return w}));
     const span=((slots[j+1]??8)-s)/2;notes.push([s,n,Math.min(span*.9,j===slots.length-1?1.5:.8+r()*.55),.34+r()*.12]);last=n;
    }bars.push(notes);
   }
   key=signature(bars);if(!this.repertoire.some(t=>signature(t.bars)===key))break;
  }
  const id=this.serial++;const name=adjectives[(id-2)%adjectives.length]+' '+nounsForTheme[Math.floor((id-2)/adjectives.length+(id-2)*3)%nounsForTheme.length]+' · '+(id-1);
  return {id,name,bars,original:false,born:p,last:-100,due:p,plays:0,progression};
 }
 beginPhrase(p){const r=this.random;this.phrase=p;this.current=null;this.mode='wandering';this.shadow=null;
  if(p>=this.moodDue){this.fromMood=this.toMood;this.toMood=choose(r,moods.filter(m=>m!==this.toMood));this.moodStart=p;this.moodDue=p+12+Math.floor(r()*11);}
  // Keep the original anchors, but retire older guest themes so the repertoire can evolve forever.
  if(this.repertoire.length>=this.maxRepertoire){const guests=this.repertoire.filter(t=>!t.original&&t.plays>=2&&p-t.last>6);if(guests.length){guests.sort((a,b)=>a.last-b.last);this.repertoire.splice(this.repertoire.indexOf(guests[0]),1);this.totalRetired++;}}
  const due=this.repertoire.filter(t=>t.due<=p&&p-t.last>=3).sort((a,b)=>(a.due-b.due)||(a.original?-1:1));
  let t=null;
  if(p===0)t=this.repertoire[0];else if(p===4)t=this.repertoire[1];
  else if(p>=this.birthDue&&this.repertoire.length<this.maxRepertoire&&(!due.length||p-this.birthDue>=3)&&p-(this.recent.at(-1)??-10)>=2){t=this.makeTheme(p);this.repertoire.push(t);this.totalBorn++;this.birthDue=p+8+Math.floor(r()*7);}
  else if(due.length&&p-(this.recent.at(-1)??-10)>=2)t=due[0];
  if(t){this.current=t;this.mode=t.plays===0?(t.original?'original':'new theme'):t.plays===1?'return':r()<.28?'variation':'return';t.last=p;t.plays++;t.due=p+(t.plays===1&&!t.original?4+Math.floor(r()*4):t.original?18+Math.floor(r()*10):9+Math.floor(r()*13));this.recent.push(p);if(this.recent.length>8)this.recent.shift();this.progression=t.progression;}
  else {this.progression=choose(r,progressions);const eligible=this.repertoire.filter(t=>t.plays>=2&&p-t.last>=2&&p-t.last<=10);if(eligible.length&&r()<.23){this.shadow=choose(r,eligible);this.progression=this.shadow.progression;this.mode='echo';}}
 }
 next(){const r=this.random,step=this.step++,bar=Math.floor(step/8),slot=step%8,phrase=bar%4,p=Math.floor(bar/4);
  if(slot===0&&phrase===0)this.beginPhrase(p);
  const blend=clamp((p-this.moodStart+(phrase+slot/8)/4)/5,0,1);const smooth=blend*blend*(3-2*blend);const m={};for(const k of ['density','velocity','pad','bass','register'])m[k]=this.fromMood[k]+(this.toMood[k]-this.fromMood[k])*smooth;
  const chord=chords[this.progression[phrase]],events=[];
  if(slot===0){events.push({voice:'pad',notes:chord.pad.slice(),beats:3.9,velocity:clamp((.30+r()*.045)*m.pad,.25,.55)});events.push({voice:'bass',notes:[chord.bass],beats:3.25,velocity:clamp((.36+r()*.06)*m.bass,.25,.55)});}
  const add=(n,beats,velocity)=>{events.push({voice:'keys',notes:[n],beats,velocity:clamp(velocity*m.velocity,.25,.55)});this.last=n};
  if(this.current){const notes=this.current.bars[phrase];for(let j=0;j<notes.length;j++){const [s,n,beats,v]=notes[j];if(s!==slot)continue;
    // A rare rest or lengthening keeps the exact pitch contour recognizable. First two appearances are intact.
    if(this.mode==='variation'&&phrase===1&&j===1&&r()<.65)continue;
    add(n,beats*(this.mode==='variation'?.9:1),v);}}
  else if(this.shadow&&phrase===0){for(const [s,n,beats,v] of this.shadow.bars[0])if(s===slot)add(n,beats,v*.85);}
  else if(r()<clamp(m.density+((slot===0||slot===4)?.08:-.035),.30,.62)){
   const weights=scale.map(n=>{let d=Math.abs(n-this.last),w=d===0?.38:d<=2?4.5:d<=5?2.1:d<=7?.75:.14;if(chord.tones.includes(n%12))w*=slot%2===0?2.8:1.65;else w*=slot%2===0?.13:.4;if(n>=79)w*=.35;if(n===64&&chord.name==='Fmaj9')w*=.65;w*=1/(1+Math.abs(n-m.register)*.045);return w});
   add(weighted(r,scale,weights),slot===7?.42:choose(r,[.48,.7,1.05,1.4]),.28+r()*.19);
  }
  return {step,bar:bar+1,slot,phrase:p+1,theme:this.current?.name||(this.shadow?'An echo of '+this.shadow.name:'Wandering variations'),themeId:this.current?.id??null,mode:this.mode,mood:this.toMood.name,morph:smooth,repertoire:this.repertoire.length,born:this.totalBorn,retired:this.totalRetired,chord:chord.name,events};
 }
}
const instrumentSettings={keys:{attack:.04,decay:1.2,sustain:.2,release:2.5},pad:{attack:3,decay:4,sustain:.8,release:5},bass:{attack:.12,decay:.5,sustain:.85,release:1.5}};
class NativeMusicGraph{
 constructor(ctx){this.ctx=ctx;this.kind='Smooth native audio';this.active=new Set();this.nodes=[];this.masterLevel=.72;const node=n=>{this.nodes.push(n);return n};this.make=node;
  this.master=node(ctx.createGain());this.master.gain.value=0;
  // Avoid the expensive oversampled waveshaper and long noise convolution.
  // Linear headroom followed by a transparent safety compressor.
  const trim=node(ctx.createGain());trim.gain.value=1.42;
  const limiter=node(ctx.createDynamicsCompressor());limiter.threshold.value=-5;limiter.knee.value=0;limiter.ratio.value=20;limiter.attack.value=.003;limiter.release.value=.22;
  this.master.connect(trim).connect(limiter).connect(ctx.destination);
  this.mix=node(ctx.createGain());this.mix.gain.value=1;const dry=node(ctx.createGain());dry.gain.value=.64;this.mix.connect(dry).connect(this.master);
  // Short diffuse impulse, followed by fixed feed-forward late reflections.
  // No feedback cycles in the reverb, no oversampling, no long expensive kernel.
  const pre=node(ctx.createDelay(.1));pre.delayTime.value=.04;this.mix.connect(pre);
  const diffuse=node(ctx.createBiquadFilter());diffuse.type='lowpass';diffuse.frequency.value=2900;diffuse.Q.value=.35;pre.connect(diffuse);
  const rev=node(ctx.createConvolver());const n=Math.floor(ctx.sampleRate*1.45),ir=ctx.createBuffer(2,n,ctx.sampleRate),rng=makeRandom(981723);
  for(let ch=0;ch<2;ch++){let prev=0;const data=ir.getChannelData(ch);for(let i=0;i<n;i++){const t=i/ctx.sampleRate;prev=.72*prev+.28*(rng()*2-1);data[i]=prev*Math.min(1,t/.018)*Math.exp(-3.6*t)*Math.min(1,(1.45-t)/.15);}}
  rev.buffer=ir;diffuse.connect(rev);const wet=node(ctx.createGain());wet.gain.value=.38;rev.connect(wet).connect(this.master);
  // Diminishing, irregular reflections extend the sense of space without a long convolution.
  for(const [seconds,amp,pan] of [[.23,.16,-.55],[.47,.12,.52],[.83,.080,-.32],[1.31,.052,.34],[1.97,.027,-.20],[2.78,.011,.18],[3.96,.003,0]]){
    const d=node(ctx.createDelay(4.1));d.delayTime.value=seconds;const g=node(ctx.createGain());g.gain.value=amp;
    const spread=node(ctx.createStereoPanner());spread.pan.value=pan;rev.connect(d).connect(g).connect(spread).connect(wet);
  }
  this.bus={};for(const [v,gain] of Object.entries({keys:.22,pad:.060,bass:.14})){this.bus[v]=node(ctx.createGain());this.bus[v].gain.value=gain;}
  const filter=(type,freq)=>{const f=node(ctx.createBiquadFilter());f.type=type;f.frequency.value=freq;f.Q.value=.25;return f};
  const keysLP=filter('lowpass',1400);this.bus.keys.connect(keysLP);const keyDry=node(ctx.createGain());keyDry.gain.value=.7;keysLP.connect(keyDry).connect(this.mix);
  // Dotted-eighth stereo echoes, finite feed-forward taps matching the former .35 feedback.
  for(let i=1;i<=6;i++){const d=node(ctx.createDelay(4.1));d.delayTime.value=i*.75*BEAT;const g=node(ctx.createGain());g.gain.value=.30*Math.pow(.35,i-1);const pan=node(ctx.createStereoPanner());pan.pan.value=i%2?-.7:.7;keysLP.connect(d).connect(g).connect(pan).connect(this.mix);}
  const padLP=filter('lowpass',600);this.bus.pad.connect(padLP).connect(this.mix);const lfo=node(ctx.createOscillator()),lfoGain=node(ctx.createGain());lfo.frequency.value=.03;lfoGain.gain.value=300;lfo.connect(lfoGain).connect(padLP.frequency);lfo.start();this.lfo=lfo;
  const bassLP=filter('lowpass',185);this.bus.bass.connect(bassLP).connect(this.mix);
  // One harmonic oscillator recreates the original 70% triangle / 30% sine keys.
  const real=new Float32Array(16),imag=new Float32Array(16);
  for(let n=1;n<16;n+=2)imag[n]=.70*8/(Math.PI*Math.PI)*((n%4===1)?1:-1)/(n*n)+(n===1?.30:0);
  this.keyWave=ctx.createPeriodicWave(real,imag,{disableNormalization:true});
  this.defaults={keys:.22,pad:.060,bass:.14};
 }
 setMaster(v){this.masterLevel=v;this.master.gain.setTargetAtTime(v,this.ctx.currentTime,.13);}
 setVoice(v,amount){this.bus[v].gain.setTargetAtTime(this.defaults[v]*amount,this.ctx.currentTime,.18);}
 note(event,t){const c=this.ctx;t=Math.max(t,c.currentTime+.015);const s=instrumentSettings[event.voice],dur=event.beats*BEAT;for(const m of event.notes){const g=c.createGain();g.gain.setValueAtTime(0,t);const peak=event.velocity;let attack=Math.min(s.attack,dur*.95),decayEnd=Math.min(dur,attack+s.decay),end=decayEnd===dur?peak*(1-(1-s.sustain)*(dur-attack)/s.decay):peak*s.sustain;
    g.gain.linearRampToValueAtTime(peak,t+attack);g.gain.linearRampToValueAtTime(end,t+decayEnd);g.gain.setValueAtTime(end,t+dur);g.gain.exponentialRampToValueAtTime(.00005,t+dur+s.release);g.connect(this.bus[event.voice]);
    const voices=event.voice==='pad'?[['sine',-4,.55],['triangle',5,.45]]:event.voice==='keys'?[['custom',0,1]]:[['sine',0,1]];let pending=voices.length;
    for(const [type,detune,amp] of voices){const o=c.createOscillator(),a=c.createGain();if(type==='custom')o.setPeriodicWave(this.keyWave);else o.type=type;o.frequency.value=hz(m);o.detune.value=detune;a.gain.value=amp;o.connect(a).connect(g);this.active.add(o);o.onended=()=>{o.disconnect();a.disconnect();this.active.delete(o);if(--pending===0)g.disconnect()};o.start(t);o.stop(t+dur+s.release+.02);}
  }}
 dispose(){for(const o of this.active){try{o.stop()}catch{}}this.active.clear();try{this.lfo.stop()}catch{}for(const n of this.nodes)try{n.disconnect()}catch{}this.nodes=[];}
}
class CozyStream{
 constructor({onStep=()=>{},preferTone=true,seed}={}){this.onStep=onStep;this.preferTone=preferTone;this.score=new CozyScore(seed);this.volume=.72;this.levels={keys:1,pad:1,bass:1};this.running=false;this.busy=false;this.generation=0;this.graph=null;this.uiTimers=new Set();}
 async init(){if(this.graph)return;const Context=root.AudioContext||root.webkitAudioContext;
  if(!Context)throw new Error('This browser does not support Web Audio.');
  this.ctx=new Context({latencyHint:'playback'});await this.ctx.resume();this.graph=new NativeMusicGraph(this.ctx);
 }
 async start(){if(this.running||this.busy)return;this.busy=true;const id=++this.generation;
  try{await this.init();if(id!==this.generation)return;await this.ctx.resume();if(id!==this.generation)return;
   clearTimeout(this.suspendTimer);this.running=true;this.graph.setMaster(this.volume);for(const v of Object.keys(this.levels))this.graph.setVoice(v,this.levels[v]);
   // Keep audio automation well ahead of the JS event loop, never scheduling notes in the past.
   this.nextTime=Math.max(this.nextTime||0,this.ctx.currentTime+.20);this.lateRecoveries=0;
   const pump=()=>{if(!this.running||id!==this.generation)return;const now=this.ctx.currentTime;
    if(this.nextTime<now+.025){this.nextTime=now+.12;this.lateRecoveries++;}
    while(this.nextTime<now+1.25){const t=this.nextTime,frame=this.score.next();for(const e of frame.events)this.graph.note(e,t);
     const timer=setTimeout(()=>{this.uiTimers.delete(timer);if(this.running&&id===this.generation)this.onStep(frame)},Math.max(0,(t-this.ctx.currentTime)*1000));this.uiTimers.add(timer);this.nextTime+=STEP;}
    this.timer=setTimeout(pump,100);
   };pump();
  }finally{this.busy=false;}}
 pause(){++this.generation;this.running=false;clearTimeout(this.timer);for(const t of this.uiTimers)clearTimeout(t);this.uiTimers.clear();this.graph?.setMaster(0);clearTimeout(this.suspendTimer);const context=this.ctx,id=this.generation;this.suspendTimer=setTimeout(()=>{if(!this.running&&id===this.generation&&context?.state==='running')context.suspend().catch(()=>{});},800);}
 setVolume(v){this.volume=clamp(Number(v)||0,0,1);if(this.running)this.graph?.setMaster(this.volume);}
 setInstrument(name,v){if(!(name in this.levels))return;this.levels[name]=clamp(Number(v)||0,0,1.5);this.graph?.setVoice(name,this.levels[name]);}
 async reset(seed){this.pause();clearTimeout(this.suspendTimer);this.graph?.dispose();this.graph=null;if(this.ctx){await this.ctx.close();this.ctx=null;}this.T=null;this.nextTime=0;this.score=new CozyScore(seed);}
 async dispose(){await this.reset();}
}
Object.assign(root,{CozyStream,CozyScore,NativeMusicGraph,COZY_BPM:BPM,COZY_THEMES:themes});
if(typeof module==='object'&&module.exports)module.exports={CozyStream,CozyScore,NativeMusicGraph,BPM,BEAT,STEP,themes,chords};
})(typeof window==='object'?window:globalThis);
