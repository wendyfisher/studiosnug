/* Dependency-free regression suite. Run node test.js. */
'use strict';
const assert=require('node:assert/strict');
const S=require('./catalog.js'),C=require('./composer.js');
let checks=0;
function test(name,fn){try{fn();checks++;}catch(e){console.error('FAIL',name);throw e;}}
const catalog=S.describe();
for(const c of catalog.concepts){
 for(let n=0;n<64;n++)test(`${c.key}/${n}`,()=>{const a=S.compose(c.key,n),b=S.compose(c.key,n);assert.equal(a.ok,true,JSON.stringify(a.validation||a));assert.deepEqual(a,b);assert.equal(S.validate(a.scene).ok,true);assert.equal(a.scene.concept,c.key);});
 if(c.contrast)test(`contrast ${c.key}`,()=>{const x=S.contrast(c.key,'same');assert.equal(x.ok,true);assert.equal(x.left.scene.seed,x.right.scene.seed);assert.notDeepEqual(x.left.scene.facts,x.right.scene.facts);});
}
for(const o of catalog.objects){test(`object ${o.key}`,()=>assert.equal(C.compose({kind:'noun',object:o.key},'object').ok,true));for(let n=1;n<=12;n++)test(`${o.key} x${n}`,()=>{const a=C.compose({kind:'quantity',object:o.key,count:n});assert.equal(a.ok,true,JSON.stringify(a));assert.equal(a.scene.panels[0].entities.length,n);assert.equal(a.scene.facts.count,n);});}
for(const kind of C.capabilities().relations)if(!['inside','outside'].includes(kind))for(const a of ['apple','chair','tree','cat','house','umbrella'])for(const b of ['bowl','table','door'])test(`relation ${a}/${kind}/${b}`,()=>assert.equal(C.compose({kind:'relation',object:a,other:b,relation:kind}).ok,true));
for(const a of C.capabilities().portable)for(const action of ['hold','give','lift'])test(`action ${a}/${action}`,()=>assert.equal(C.compose({kind:'action',action,object:a}).ok,true));
for(const a of C.capabilities().edible)test(`eat ${a}`,()=>assert.equal(C.compose({kind:'action',action:'eat',object:a}).ok,true));
for(const [k,v] of Object.entries(C.capabilities().states))for(const state of v)test(`state ${k}/${state}`,()=>assert.equal(C.compose({kind:'attribute',object:k,attribute:'state',value:state}).ok,true));
for(const q of [null,[],{}, {kind:'noun',object:'missing'},{kind:'noun',object:'constructor'},{kind:'quantity',object:'apple',count:0},{kind:'quantity',object:'apple',count:13},{kind:'attribute',object:'apple',attribute:'weight',value:'heavy'},{kind:'action',action:'understand',object:'book'},{kind:'action',action:'eat',object:'chair'},{kind:'relation',relation:'inside',object:'house',other:'apple'},{kind:'action',action:'hold',object:'cup',manner:'quickly'},{kind:'noun',object:'chair',material:'cork'},{kind:'noun',object:'apple',color:'notacolor'}])test('reject invalid '+JSON.stringify(q),()=>assert.equal(C.compose(q).ok,false));
const base=S.compose('apple','test').scene;
for(const mutate of [s=>s.panels=[],s=>s.version=2,s=>s.presentation='x',s=>s.panels[0].entities[0].type='missing',s=>s.panels[0].entities[0].x=0,s=>s.panels[0].entities[0].scale=100,s=>s.panels[0].entities[0].color='javascript:',s=>s.panels[0].entities.push({...s.panels[0].entities[0]}),s=>s.panels[0].background='missing'])test('reject malformed scene',()=>{const s=structuredClone(base);mutate(s);assert.equal(S.validate(s).ok,false);});
test('unknown concept fails explicitly',()=>assert.equal(S.compose('unregistered').code,'UNSUPPORTED_CONCEPT'));
test('recent scene diversity',()=>{const h=new S.RecentScenes(64),seen=new Set();for(let i=0;i<32;i++){let r=h.next('apple','seed'+i);assert(r.ok);assert(!r.repeated);seen.add(r.fingerprint);}assert.equal(seen.size,32);});
test('sequence input not mutated',()=>{const q={kind:'sequence',meaning:'custom',panels:[{background:'table',entities:[S.entity('apple',360,365)]},{background:'table',entities:[S.entity('pear',360,365)]}]};const copy=structuredClone(q);assert(C.compose(q).ok);assert.deepEqual(q,copy);});
test('late extension visible to composer',()=>{S.registerObject('test_extension',{label:'Test extension',material:'felt',bounds:[-20,-50,20,0],draw(){}});assert(C.compose({kind:'noun',object:'test_extension'}).ok);assert.throws(()=>S.registerObject('test_extension',{material:'felt',bounds:[-20,-50,20,0],draw(){}}));});
console.log(`${checks} regression checks passed; ${catalog.objects.length} objects, ${catalog.concepts.length} concepts. Structural tests only.`);
