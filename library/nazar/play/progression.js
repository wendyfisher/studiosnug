// Each entry is introduced as one picture contrast; the first pair is the starting anchor.
const basics=[
 ['cup','book'],['bottle'],['key'],['ball'],['bowl'],['red','blue'],['one','two'],
 ['green'],['three'],['yellow'],['four'],['black'],['white']
];
const paraphrases=Object.entries(researchClaims).map(([id,phrases])=>[id,...phrases]);
const everydayStart=basics.length+1;
const studyStart=everydayStart+everyday.length;
const alternateStart=studyStart+lessons.length;
const pairedStart=alternateStart+paraphrases.length;
const numericStart=pairedStart+paraphrases.length;
const smallNumbers='sifr ek do teen chaar paanch chhe saat aath nau das gyaarah baarah terah chaudah pandrah solah satrah athaarah unnees bees ikkees baaees taees chaubees pachchees chhabbees sattaees athaaees untees tees ikattees battees taintees chauntees paintees chhattees saintees artees untaalees chaalees iktaalees bayaalees taintaalees chavaalees paintaalees chhiyaalees saintaalees artaalees unchaas pachaas ikyaavan baavan tirpan chauvan pachpan chhappan sattaavan athaavan unsath saath iksath baasath tirsath chaunsath painsath chhiyaasath sarsath arsath unhattar sattar ikhattar bahattar tihattar chauhattar pachhattar chhihattar satahattar athhattar unaasi assi ikyaasi bayaasi tiraasi chauraasi pachaasi chhiyaasi sataasi athaasi navaasi navve ikyaanve baanve tiraanve chauraanve pachaanve chhiyaanve sattaanve athaanve ninyaanve'.split(' ');
function numberWords(n){
 if(n<100)return smallNumbers[n];
 for(const [size,word] of [[10000000,'karor'],[100000,'laakh'],[1000,'hazaar'],[100,'sau']]){
   if(n>=size)return numberWords(Math.floor(n/size))+' '+word+(n%size?' '+numberWords(n%size):'');
 }
}
function lessonRound(index){
 if(index<basics.length){
   const target=pick(basics[index]),family=group(target);
   const foils=basics.slice(0,index+1).flat().filter(x=>x!==target&&group(x)===family);
   return design(target,pick(foils));
 }
 if(index===basics.length){
   const tint=pick(colors),q=1+Math.floor(Math.random()*4),side=Math.random()<.5?0:1,answers=[];
   answers[side]=combinedSentence(tint,q);
   answers[1-side]=combinedSentence(pick(colors.filter(x=>x!==tint)),q);
   return {answers,side,tint,q,item:'cup',v:data.turn%3};
 }
 if(index<studyStart)return everydayRound(index-everydayStart);
 if(index<alternateStart)return studyRound(lessons[index-studyStart],data.turn);
 if(index<numericStart)return studyRound(paraphrases[(index-alternateStart)%paraphrases.length],data.turn,index>=pairedStart);
 const value=index-numericStart+5,word=numberWords(value),yes=Math.random()<.5,side=Math.random()<.5?0:1,answers=[];
 const form=pick(['inside','above','below']);
 const claims={
   inside:['Waqfe mein '+word+' shaamil hai.','Waqfe mein '+word+' shaamil nahin hai.'],
   above:['Poora waqfa '+word+' se oopar hai.','Waqfe ka kuch hissa '+word+' se neeche hai.'],
   below:['Poora waqfa '+word+' se neeche hai.','Waqfe ka kuch hissa '+word+' se oopar hai.']
 }[form];
 answers[side]=claims[yes?0:1];answers[1-side]=claims[yes?1:0];
 return {study:'threshold',value,form,yes,side,answers,seed:Math.floor(Math.random()*1e8)};
}
function updatePacing(){
 const p=data.path;
 if(p.pacing===2)return;
 if(p.index>=everydayStart){
   // Established advanced runs retain their lesson. Early runs resume at the first new picture word.
   const needsBridge=data.turn<320;
   const reviews={};
   for(const [key,value] of Object.entries(p.reviews)){
     const i=Number(key);
     if(i<everydayStart)reviews[i]=value;
     else if(!needsBridge)reviews[i+everyday.length]=value;
   }
   p.reviews=reviews;
   if(needsBridge){
     p.levelOffset=p.index+1-everydayStart;p.index=everydayStart;p.scores=[];p.lastReview=data.turn;
   }else{
     p.index+=everyday.length;p.levelOffset=-everyday.length;
   }
 }
 p.pacing=2;save();
}
function importProgress(){
 if(data.path){updatePacing();return}
 let index=0;
 if(data.practiceLevel>0)index=everydayStart+data.practiceLevel-1;
 else if(units.every(learned))index=basics.length;
 else{
   for(let i=0;i<basics.length;i++)if(basics[i].some(x=>data.seen[x]))index=i;
 }
 const scores=[];
 if(index<basics.length){
   const hits=Math.min(3,...basics[index].map(x=>stats(x).hits));
   for(let i=0;i<hits;i++)scores.push(true);
 }else if(data.matches)scores.push(...data.matches.slice(0,3).map(()=>true));
 const reviews={};
 for(let i=0;i<Math.min(index,numericStart);i++)reviews[i]={due:data.turn+i%4,interval:4};
 data.path={index,scores,reviews,lastReview:data.turn};
 updatePacing();
}
// Estimate the spacing of new teaching targets from successfully recognized earlier sentences.
// This measures exposure in play, not a percentage of a person's language knowledge.
const anchorWordGoal=60;
function evidence(p){
 const correct=p.scores.filter(x=>x===true).length;
 const hasBoth=p.outcomes.some(x=>x.ok&&x.variant===0)&&p.outcomes.some(x=>x.ok&&x.variant===1);
 const mastery=Math.min(correct/5,hasBoth?1:.8);
 const spacing=p.index===0?1:Math.min(1,p.anchorWords/anchorWordGoal);
 const seeds=data.discovery?.history[p.index]==='seeds'?
   Math.min(...(data.discovery.seedScores||[[],[]]).map(history=>history.filter(Boolean).length/5)):1;
 return Math.min(mastery,spacing,seeds,p.repair==null?1:.94);
}
function resetEvidence(p){
 p.scores=[];p.outcomes=[];p.anchorWords=0;p.repair=null;
}
function upgradeEvidence(){
 const p=data.path;
 if(p.inputVersion===1)return;
 const start=studyStart+4;
 const old=p.index;
 if(old>=start){
   // Learners already encountering diagrams start with the new vocabulary checks.
   p.index=start;p.levelOffset=(p.levelOffset||0)+old-start;
   for(const key of Object.keys(p.reviews))if(Number(key)>=start)delete p.reviews[key];
 }
 if(p.index>0 && !Object.keys(p.reviews).length)p.reviews[0]={due:data.turn,interval:3};
 resetEvidence(p);p.inputVersion=1;p.lastReview=data.turn;save();
}
function nextInput(){
 const p=data.path;
 let index=p.index;
 if(evidence(p)>=1){
   registerMastery(index);
   p.reviews[index]={due:data.turn+3,interval:3};
   index=++p.index;resetEvidence(p);
   if(!data.discovery.history[index])data.discovery.history[index]=nextDiscovery();
 }else if(p.index>0&&p.scores.length&&data.turn>p.lastReview){
   const needsAnchors=p.anchorWords<anchorWordGoal;
   const keys=Object.keys(p.reviews).map(Number).filter(i=>i<p.index);
   const due=keys.filter(i=>p.reviews[i].due<=data.turn);
   if(p.repair!=null&&data.turn-p.lastReview>=2)index=p.repair;
   else if(keys.length&&(needsAnchors||due.length)&&(data.turn-p.lastReview>=2||p.scores.filter(Boolean).length>=5&&needsAnchors)){
     const pool=due.length?due:keys;
     index=pool.reduce((a,b)=>p.reviews[a].due<=p.reviews[b].due?a:b);
   }
   if(index!==p.index)p.lastReview=data.turn;
 }
 const key=data.discovery.history[index]||'old:'+index;
 const r=discoveryRound(key);r.lesson=index;return r;
}
function scoreInput(r,ok){
 const p=data.path;
 if(r.lesson===p.index){
   if(data.discovery.history[p.index]==='seeds'){
     data.discovery.seedScores||=[[],[]];
     const side=Number(r.yes),history=data.discovery.seedScores[side];
     history.push(ok);data.discovery.seedScores[side]=history.slice(-6);
   }
   p.scores.push(ok);p.scores=p.scores.slice(-6);
   const variant=typeof r.yes==='boolean'?Number(r.yes):r.side;
   p.outcomes.push({ok,variant});p.outcomes=p.outcomes.slice(-6);
 }else{
   const rep=p.reviews[r.lesson];
   rep.interval=ok?Math.min(4096,rep.interval*2):3;
   rep.due=data.turn+rep.interval;
   if(ok){
     const caption=r.answers?r.answers[r.side]:sentence(r.target,r.item);
     p.anchorWords=Math.min(anchorWordGoal,p.anchorWords+caption.trim().split(/\s+/).length);
     if(p.repair===r.lesson)p.repair=null;
   }else if(p.repair==null)p.repair=r.lesson;
 }
}

function displayedLevel(){
 return data.path.index+1+(data.path.levelOffset||0);
}
function goBackFive(){
 const p=data.path;
 const target=Math.max(1,displayedLevel()-5);
 const steps=displayedLevel()-target;
 if(!steps)return false;
 p.index=target===1?0:Math.max(0,p.index-steps);
 p.levelOffset=target-1-p.index;
 resetEvidence(p);
 p.lastReview=data.turn;
 for(const key of Object.keys(p.reviews)){
   if(Number(key)>=p.index)delete p.reviews[key];
 }
 return true;
}
