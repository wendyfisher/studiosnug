const assert=require('node:assert/strict');
const {CozyScore,BPM}=require('../library/nazar/play/cozy-stream-evolving.js');
const score=new CozyScore(12345);const hours=38,steps=Math.floor(hours*3600*BPM/30);const heard=new Map();let max=0;
for(let i=0;i<steps;i++){const frame=score.next();max=Math.max(max,frame.repertoire);if(frame.slot===0&&frame.bar%4===1&&frame.themeId!==null)heard.set(frame.themeId,(heard.get(frame.themeId)||0)+1);for(const e of frame.events){assert.ok(e.velocity>=.25&&e.velocity<=.55);assert.ok(e.notes.every(Number.isFinite));if(e.voice==='keys')assert.ok(e.notes.every(n=>[0,2,4,7,9].includes(n%12)));}}
assert.ok(max<=14);assert.ok(score.totalBorn>100);assert.ok(heard.get(0)>1&&heard.get(1)>1);assert.ok([...heard].filter(([id,count])=>id>=2&&count>=2).length>100);console.log({hours,steps,maxRepertoire:max,born:score.totalBorn,retired:score.totalRetired,repeatedGenerated:[...heard].filter(([id,count])=>id>=2&&count>=2).length});
