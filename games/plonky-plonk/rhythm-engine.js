/* Studio Snug — exact rhythm engine v1, independent of existing approved scores. */
(function(root){ const api=(function makeEngine(){
  "use strict";
  const gcd=(a,b)=>{a=Math.abs(a);while(b){const t=a%b;a=b;b=t}return a||1};
  function Q(n,d=1){if(Array.isArray(n)){d=n[1];n=n[0]}if(!Number.isSafeInteger(n)||!Number.isSafeInteger(d)||d===0)throw Error("Invalid rational");if(d<0){n=-n;d=-d}const g=gcd(n,d);return Object.freeze([n/g,d/g])}
  const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]), sub=(a,b)=>add(a,Q(-b[0],b[1])), mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]), cmp=(a,b)=>Math.sign(sub(a,b)[0]), num=a=>a[0]/a[1], key=a=>a.join("/");
  function meter(m){if(!Array.isArray(m)||m.length!==2||!Number.isSafeInteger(m[0])||m[0]<1||m[0]>32||![2,4,8,16,32].includes(m[1]))throw Error("Invalid meter");return Q(m[0]*4,m[1])}
  function beats(m,groups){meter(m);const [n,d]=m;const g=groups??(d===8&&n>=6&&n%3===0?Array(n/3).fill(3):Array(n).fill(1));if(!Array.isArray(g)||g.some(x=>!Number.isSafeInteger(x)||x<1)||g.reduce((a,b)=>a+b,0)!==n)throw Error("Invalid beat grouping");return g.map(x=>Q(x*4,d))}
  function compile(chart){
    if(!Array.isArray(chart.bars)||!chart.bars.length||chart.bars.length>4096)throw Error("Invalid bars");
    let pos=Q(0);const cells=[],events=[],marks=[],bars=[],seen=new Set();
    for(const [i,b] of chart.bars.entries()){
      const m=b.meter??chart.meter??[4,4],length=meter(m),end=add(pos,length),group=beats(m,b.groups??chart.groups);let cursor=pos;
      for(const [j,len] of group.entries()){cells.push({bar:i+1,beat:j+1,start:cursor,end:add(cursor,len),skills:new Set(b.skills??[])});cursor=add(cursor,len)}
      bars.push({bar:i+1,meter:m,start:pos,end,groups:group});
      for(const e of b.events??[]){
        const offset=Q(e.at),dur=Q(e.dur??[1,1]),at=add(pos,offset);
        if(cmp(offset,Q(0))<0||cmp(offset,length)>=0||cmp(dur,Q(0))<=0||!["F","J","SPACE"].includes(e.key)||cmp(add(at,dur),end)>0)throw Error("Invalid event in bar "+(i+1));
        const id=key(at)+":"+e.key;if(seen.has(id))throw Error("Duplicate strike "+id);seen.add(id);
        events.push({...e,at,dur,offset,bar:i+1,id});
      }
      for(const m0 of b.marks??[]){const start=add(pos,Q(m0.at)),finish=add(start,Q(m0.span));if(cmp(start,pos)<0||cmp(finish,end)>0||cmp(start,finish)>=0||!m0.skill)throw Error("Invalid skill mark");marks.push({...m0,start,end:finish})}
      pos=end;
    }
    events.sort((a,b)=>cmp(a.at,b.at)||a.key.localeCompare(b.key));
    for(const c of cells){for(const m of marks)if(cmp(m.start,c.end)<0&&cmp(m.end,c.start)>0)c.skills.add(m.skill);c.skills=[...c.skills].sort()}
    return {bars,cells,events,marks,length:pos}
  }
  function tempoMap(changes=[{at:[0,1],bpm:80}]){if(!Array.isArray(changes)||!changes.length)throw Error("Missing tempo");let sec=0,prev;const map=changes.map((c,i)=>{const at=Q(c.at);if(!Number.isFinite(c.bpm)||c.bpm<=0||c.bpm>1000||(!i&&cmp(at,Q(0)))||(i&&cmp(at,prev.at)<=0))throw Error("Invalid tempo map");if(prev)sec+=num(sub(at,prev.at))*60/prev.bpm;return prev={at,bpm:c.bpm,sec}});return {seconds(at){at=Q(at);const p=map.findLast(x=>cmp(x.at,at)<=0)??map[0];return p.sec+num(sub(at,p.at))*60/p.bpm},quarterAt(t){const p=map.findLast(x=>x.sec<=t)??map[0];return num(p.at)+(t-p.sec)*p.bpm/60}}}
  function novelty(c,mastered=[],{min=.01,max=.02}={}){const known=new Set(mastered),unknown=new Set();let novel=0;for(const cell of c.cells){const newSkills=cell.skills.filter(x=>!known.has(x));if(newSkills.length){novel++;newSkills.forEach(x=>unknown.add(x))}}const total=c.cells.length,ratio=novel/total;return {total,novel,ratio,unknown:[...unknown],valid:unknown.size<=1&&(novel===0||ratio>=min&&ratio<=max)}}
  function timedEvents(c,tempo,{cap=.15,fraction=.42}={}){if(!Number.isFinite(cap)||cap<=0||!(fraction>0&&fraction<.5))throw Error("Invalid timing policy");const rows=c.events.map(e=>({...e,time:tempo.seconds(e.at)}));for(const lane of ["F","J","SPACE"]){const r=rows.filter(e=>e.key===lane);r.forEach((e,i)=>{e.early=Math.min(cap,i?(e.time-r[i-1].time)*fraction:cap);e.late=Math.min(cap,i+1<r.length?(r[i+1].time-e.time)*fraction:cap)})}return rows}
  function scorer(rows){const notes=rows.map(x=>({...x,state:"pending"}));let extra=0;return {notes,hit(k,t){if(!Number.isFinite(t))throw Error("Invalid time");const n=notes.filter(n=>n.key===k&&n.state==="pending"&&t>=n.time-n.early&&t<=n.time+n.late).sort((a,b)=>Math.abs(t-a.time)-Math.abs(t-b.time))[0];if(!n){extra++;return {state:"extra"}}n.state="hit";n.error=t-n.time;return n},advance(t){for(const n of notes)if(n.state==="pending"&&t>n.time+n.late)n.state="miss"},summary(){const hit=notes.filter(n=>n.state==="hit"),miss=notes.filter(n=>n.state==="miss").length,done=hit.length+miss+extra;return {hits:hit.length,miss,extra,pending:notes.length-hit.length-miss,reading:done?hit.length/done:0,meanAbsMs:hit.length?hit.reduce((a,n)=>a+Math.abs(n.error)*1000,0)/hit.length:null}}}}
  function tuplet({at=[0,1],span=[1,1],count=3,key:lane="F",rests=[],skill="triplet"}){if(!Number.isSafeInteger(count)||count<2||count>32||!["F","J","SPACE"].includes(lane)||rests.some(i=>!Number.isSafeInteger(i)||i<0||i>=count))throw Error("Invalid tuplet");at=Q(at);span=Q(span);if(cmp(span,Q(0))<=0)throw Error("Invalid span");const dur=mul(span,Q(1,count));return {events:Array.from({length:count},(_,i)=>({at:add(at,mul(dur,Q(i))),dur,key:lane,tuplet:{count,index:i,span},rest:rests.includes(i)})).filter(e=>!e.rest),mark:{at,span,skill},tokens:Array.from({length:count},(_,i)=>({at:add(at,mul(dur,Q(i))),dur,rest:rests.includes(i),count,index:i}))}}
  function legacyChart(level){return {meter:level.timeSignature??[4,4],bars:Array.from({length:level.totalBars},(_,i)=>({events:level.events.filter(n=>n.bar===i+1).map(n=>({at:Q(n.step,4),dur:Q(1,4),key:n.expectedKey,legacy:n}))}))}}
  return Object.freeze({Q,add,sub,mul,cmp,num,key,meter,beats,compile,tempoMap,novelty,timedEvents,scorer,tuplet,legacyChart})
})(); if(typeof module==='object'&&module.exports)module.exports=api; else root.SnugRhythm=api; })(typeof globalThis!=='undefined'?globalThis:this);
