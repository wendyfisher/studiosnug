const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const E = require("./rhythm-engine.js");
const eq = assert.deepEqual;
eq(E.add(E.Q(1,3),E.Q(2,3)),[1,1]);
eq(E.mul(E.Q(1,7),E.Q(7)),[1,1]);
for (const [span,count] of [[[1,1],3],[[2,1],3],[[1,2],3],[[1,1],5],[[1,1],7]]) {
 const t=E.tuplet({span,count});
 eq(E.add(t.events.at(-1).at,t.events.at(-1).dur),span);
 assert.equal(t.events.length,count);
 for(let i=1;i<count;i++)eq(E.sub(t.events[i].at,t.events[i-1].at),t.events[i].dur);
}
const t=E.tuplet({at:[1,1],rests:[1]});
eq(t.events.map(e=>e.at),[[1,1],[5,3]]);
assert.equal(t.tokens[1].rest,true);
const bars=Array.from({length:16},(_,i)=>({events:[{at:[0,1],key:"F"}],marks:i===7?[{at:[1,1],span:[1,1],skill:"triplet"}]:[]}));
bars[7].events.push(...E.tuplet({at:[1,1]}).events);
const c=E.compile({bars});
eq(E.novelty(c),{total:64,novel:1,ratio:1/64,unknown:["triplet"],valid:true});
assert.equal(E.novelty(c,["triplet"]).novel,0);
const mixed=E.compile({bars:[{meter:[5,8],groups:[2,3]},{meter:[6,8]},{meter:[3,4]}]});
eq(mixed.length,[17,2]);assert.equal(mixed.cells.length,7);
const tempo=E.tempoMap([{at:[0,1],bpm:120},{at:[2,1],bpm:60}]);
assert.equal(tempo.seconds([3,1]),2);assert.equal(tempo.quarterAt(2),3);
for(const bpm of [60,80,120,174]){
 const timed=E.timedEvents(c,E.tempoMap([{at:[0,1],bpm}]));
 const trip=timed.filter(n=>n.tuplet);
 assert.ok(Math.abs(trip[1].time-trip[0].time-20/bpm)<1e-9);
 assert.ok(trip[0].late+trip[1].early<trip[1].time-trip[0].time);
 const score=E.scorer(timed);for(const n of timed)score.hit(n.key,n.time);
 assert.equal(score.summary().reading,1);
 assert.equal(score.summary().pending,0);
 const missed=E.scorer(timed);missed.advance(1e5);assert.equal(missed.summary().miss,timed.length);
}
assert.throws(()=>E.compile({bars:[{events:[{at:[0,1],key:"F"},{at:[0,1],key:"F"}]}]}),/Duplicate/);
assert.throws(()=>E.compile({bars:[{events:[{at:[4,1],key:"F"}]}]}),/Invalid event/);
assert.throws(()=>E.beats([5,8],[2,2]),/grouping/);
const html=fs.readFileSync(path.join(__dirname,"index.html"),"utf8");
const source=html.split("<script>")[1].split("let audio,master,noise,run=null")[0];
const levels=new Function(source+"\nreturn levels.map(l=>({...l,totalBars:songBars(l),events:l.fullEvents}));")();
let events=0;for(const l of levels){const chart=E.compile(E.legacyChart(l));assert.equal(chart.events.length,l.events.length);for(const n of chart.events){assert.equal(E.num(n.offset),n.legacy.step/4);assert.equal(n.key,n.legacy.expectedKey);assert.equal(n.bar,n.legacy.bar)}events+=chart.events.length}
console.log("PASS: rational timing, tuplets and rests, mixed meters, tempo, novelty, scoring, validation; "+levels.length+" legacy songs, "+events+" preserved strikes.");
