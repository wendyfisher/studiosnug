import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
const nodes=new Map(), store=new Map();
const make=()=>({style:{setProperty(){}},classList:{toggle(){},add(){}},dataset:{},setAttribute(){},removeAttribute(){},toggleAttribute(){},addEventListener(){},textContent:'',hidden:false,disabled:false,lastElementChild:{},parentNode:{setAttribute(){}},querySelector(){return {textContent:''}},getContext(){return canvasCtx}});
const canvasCtx=new Proxy({canvas:{width:1200,height:510},createLinearGradient:()=>({addColorStop(){}}),createRadialGradient:()=>({addColorStop(){}})},{get(o,k){return k in o?o[k]:()=>{}},set(o,k,v){o[k]=v;return true}});
const get=id=>{if(!nodes.has(id))nodes.set(id,make());return nodes.get(id)};
const document={getElementById:get,querySelector:selector=>get(selector===' .amigurumi-options'.trim()?'amigurumi-options':'canvas'),querySelectorAll:()=>[make(),make()],documentElement:{style:{setProperty(){}}},addEventListener(){}};
const localStorage={getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v)};
let state=123456789;const random=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296);
const math=Object.create(Math);math.random=random;
const context=vm.createContext({console,Math:math,document,localStorage,location:{search:''},URLSearchParams,Path2D:class{},window:{addEventListener(){},setTimeout:()=>0,clearTimeout(){}},navigator:{},performance:{now:()=>0},setTimeout:()=>0,clearTimeout(){}});
const root='library/nazar/play/';
for(const name of ['craft','woodland-chibi','art','graph-steps','curriculum','everyday','progression','discovery','semantic-visuals','tactile-keys-v2','game'])vm.runInContext(readFileSync(root+name+'.js','utf8'),context,{filename:name+'.js'});
const run=src=>vm.runInContext(src,context);
const audit=run(`(()=>{
 const problems=[],seen=new Set(),reached=new Set();
 for(const n of concepts.values()){for(const p of n.parents)if(!concepts.has(p))problems.push('missing parent '+n.id+' '+p);}
 const original=data;
 // Verify every concept is reachable from the two starting seeds.
 const all={bowl:true,milk:true};let changed=true;
 while(changed){changed=false;for(const n of concepts.values())if(!all[n.id]&&n.parents.every(p=>all[p])){all[n.id]=true;changed=true}}
 for(const n of concepts.values())if(!all[n.id])problems.push('unreachable '+n.id);
 for(const n of concepts.values()){
   if(n.icon&&n.studyIndex==null&&n.id!=='combined'){try{craftIcon(n.icon,n.id)}catch(e){problems.push('craft '+n.id+' '+e.message)}}
   if(n.studyIndex==null&&n.id!=='combined'&&!objects.includes(n.id)&&!n.icon)problems.push('missing icon '+n.id);
 }
 for(const id of craftCast){try{actor(id,0,0)}catch(e){problems.push('cast '+id+' '+e.message)}}
 let rounds=0,review=0,correct=0,errors=0,masteredAt=[];
 // A learner making occasional mistakes should still reach the numeric extension.
 for(let i=0;i<16000;i++){
   const r=nextInput(),key=data.discovery.history[r.lesson]||'old:'+r.lesson;
   const labels=r.answers||[sentence(r.side===0?r.target:r.foil,r.item),sentence(r.side===1?r.target:r.foil,r.item)];
   if(!labels.every(x=>typeof x==='string'&&x.trim()&&!/undefined|NaN|null/.test(x))||labels[0]===labels[1])problems.push('invalid choices '+key+' '+JSON.stringify(labels));
   if(r.side!==0&&r.side!==1)problems.push('invalid side '+key);
   if(!r.icon&&!r.study&&(!r.item||!r.tint||!r.q))problems.push('missing visual '+key);
   if(key.startsWith('n:')){reached.add(key);if(reached.size>=12)break;}
   if(r.lesson!==data.path.index)review++;
   const ok=(i%17!==13);
   const before=displayedLevel();data.turn++;scoreInput(r,ok);rounds++;if(ok)correct++;else errors++;
   const after=displayedLevel();if(after<before)problems.push('level regressed');
   if(i%50===0)draw(r);
   seen.add(key);
   if(problems.length>20)break;
 }
 return {problems,rounds,review,correct,errors,levels:displayedLevel(),known:Object.keys(data.discovery.known).length,unique:seen.size,numeric:reached.size,totalConcepts:concepts.size,reachable:Object.keys(all).length};
})()`);
console.log(JSON.stringify(audit,null,2));assert.deepEqual(Array.from(audit.problems),[]);assert.ok(audit.numeric>=12,'Did not reach numeric extension');assert.ok(audit.review>0);assert.ok(audit.errors>0);
const rewind=run(`(()=>{let before=displayedLevel();const known=Object.keys(data.discovery.known).length;const result=goBackFive();return {before,after:displayedLevel(),known,afterKnown:Object.keys(data.discovery.known).length,result}})()`);
assert.equal(rewind.after,rewind.before-5);assert.equal(rewind.known,rewind.afterKnown);assert.ok(rewind.result);
console.log('PASS: long-run discovery, occasional errors, spaced review, all prerequisite nodes, numeric extension, rewind, rendering smoke.');

const semantic=run(`(()=>{const m=new ConceptVisualMapper();return {tiers:STUDIO_VISUAL_EXAMPLES.map(x=>m.map(x).tier),unknown:m.map('the apple fell').tier,urdu:m.map('Yeh laal seb hai.').prop,metaphors:Object.keys(STUDIO_METAPHORS).length,round:m.fromRound({icon:'🥣'}).prop,diagram:m.fromRound({study:'graph:test'})}})()`);
assert.deepEqual(Array.from(semantic.tiers),[1,2,3,4]);assert.equal(semantic.unknown,0);assert.equal(semantic.urdu,'apple');assert.equal(semantic.metaphors,5);assert.equal(semantic.round,'bowl');assert.equal(semantic.diagram,null);console.log('PASS semantic mapper: four tiers, Urdu noun, unknown rejection, live round adapter');
