/* Dependency-free unit test of production input controller. */
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
class Target{
 constructor(){this.handlers={};this.attrs=new Map();this.disabled=false;}
 addEventListener(k,f){(this.handlers[k]??=[]).push(f);}
 emit(k,e={}){for(const f of this.handlers[k]??[])f({target:this,preventDefault(){},...e});}
 toggleAttribute(k,v){if(v)this.attrs.set(k,'');else this.attrs.delete(k);}
 setAttribute(k,v){this.attrs.set(k,v);}
 contains(t){return t===this;}
}
const doc=new Target(),win=new Target(),choices=[new Target(),new Target()],keys=[new Target(),new Target()];
const timers=new Map();let seq=0;win.setTimeout=f=>{timers.set(++seq,f);return seq;};win.clearTimeout=id=>timers.delete(id);
function drain(){for(const [id,f] of [...timers]){timers.delete(id);f();}}
let running=true,round={},hits=[],pitches=[],sources=0,muted=false,point=keys[0];
doc.elementFromPoint=()=>point;
const param=()=>({setValueAtTime(v){},exponentialRampToValueAtTime(){}});
const ac={state:'running',sampleRate:48000,currentTime:0,destination:{},createGain:()=>({gain:param(),connect(){}}),createOscillator:()=>({frequency:{setValueAtTime(v){pitches.push(v);},exponentialRampToValueAtTime(){}},connect(){},start(){},stop(){}}),createBuffer:(_c,n)=>({getChannelData:()=>new Float32Array(n)}),createBufferSource:()=>({connect(){},start(){sources++;}}),createBiquadFilter:()=>({frequency:{},Q:{},connect(){}})};
const context=vm.createContext({window:win,document:doc,Symbol,Set,Map,Date,Math,Promise,Number,String});
vm.runInContext(readFileSync('library/nazar/play/tactile-keys-v2.js','utf8'),context);
win.NazarTactile.bind({doc,win,choices,keys,canAnswer:()=>running,getRound:()=>round,onAnswer:i=>{hits.push(i);running=false;},getAudio:()=>ac,isMuted:()=>muted});
const next=()=>{running=true;round={};};
const evt=(key,extra={})=>({key,...extra});
doc.emit('keydown',evt('f'));assert.deepEqual(hits,[0]);assert(keys[0].attrs.has('data-tactile-down'));assert(choices[0].attrs.has('data-tactile-down'));
next();doc.emit('keydown',evt('f',{repeat:true}));doc.emit('keydown',evt('f'));assert.deepEqual(hits,[0]);
doc.emit('keyup',evt('f'));drain();assert(!keys[0].attrs.has('data-tactile-down'));assert.equal(pitches.length,2);
point=keys[1];keys[1].emit('pointerdown',{button:0,pointerId:1});assert(keys[1].attrs.has('data-tactile-down'));
win.emit('pointerup',{pointerId:1,clientX:1,clientY:1});keys[1].emit('click',{detail:1});drain();assert.deepEqual(hits,[0,1]);assert(!keys[1].attrs.has('data-tactile-down'));assert.equal(pitches.length,4);assert(pitches[0]!==pitches[2]);assert.equal(sources,4);
next();point=keys[0];keys[0].emit('pointerdown',{button:0,pointerId:2});win.emit('pointercancel',{pointerId:2});keys[0].emit('click',{detail:1});assert.deepEqual(hits,[0,1]);
keys[0].emit('pointerdown',{button:0,pointerId:3});next();win.emit('pointerup',{pointerId:3,clientX:1,clientY:1});keys[0].emit('click',{detail:1});assert.deepEqual(hits,[0,1]);
next();muted=true;const prior=sources;choices[1].emit('click',{detail:0});drain();assert.deepEqual(hits,[0,1,1]);assert.equal(sources,prior);
next();muted=false;point=keys[0];keys[0].emit('pointerdown',{button:0,pointerId:4});win.emit('blur');drain();assert(!keys[0].attrs.has('data-tactile-down'));assert.deepEqual(hits,[0,1,1]);
console.log('PASS tactile controller: press/release, repeat across rounds, pointer/tap, cancellation, stale round, native activation, mute, blur, distinct synthesized pitches.');
