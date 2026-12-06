// Edges describe a shared use, ingredient, property or operation. The first two cards are anchors.
const concepts=new Map();
const icons=Object.fromEntries(everyday);
function addConcept(id,label,icon,parents,kind='noun',studyIndex=null){
 concepts.set(id,{id,label,icon,parents,kind,studyIndex});
}
addConcept('bowl','pyaala','🥣',[]);
addConcept('milk','doodh','🥛',[]);
const recipes=[
 ['porridge','daliya','🥣🌾','bowl milk'],['chammach','','','porridge bowl'],['stir','hilaana','🥛🥄🌀','chammach milk'],
 ['foam','jhaag','🫧','stir milk'],['cup','cup','☕','milk bowl'],['bottle','botal','🍼','cup milk'],
 ['water','paani','💧','bottle cup'],['seed','beej','🌱','porridge water'],['plant','pauda','🪴','seed water'],
 ['darakht','','','plant water'],['phool','','','plant seed'],['seb','','','darakht phool'],['juice','ras','🧃','seb cup'],
 ['aam','','','darakht juice'],['kela','','','plant juice'],['angoor','','','plant juice'],['nimbu','','','phool juice'],
 ['tarbooz','','','seed water'],['naariyal','','','darakht milk'],['anaanaas','','','plant juice'],
 ['makai','','','seed porridge'],['gaajar','','','seed plant'],['aaloo','','','plant seed'],['pyaaz','','','plant bowl'],
 ['lahsun','','','pyaaz plant'],['tamatar','','','plant juice'],['mirch','','','tamatar plant'],['kheera','','','plant water'],
 ['chaaku','','','seb chammach'],['kaanta','','','chaaku chammach'],['anda','','','bowl kaanta'],
 ['red','laal','🔴','seb tamatar'],['green','hara','🟢','plant kheera'],['yellow','peela','🟡','kela nimbu'],
 ['white','safed','⚪','milk lahsun'],['rain','baarish','🌧️','water plant'],['cloud','baadal','☁️','rain water'],['sky','aasmaan','🌌','cloud rain'],['blue','neela','🔵','sky water'],
 ['sooraj','','','sky plant'],['chaand','','','sky sooraj'],['night','raat','🌃','sky chaand'],['black','kaala','⚫','night sky'],
 ['wood','lakri','🪵','darakht chaaku'],['kursi','','','wood chaaku'],['darwaaza','','','wood kursi'],
 ['khirki','','','darwaaza sky'],['glass','sheesha','🪟','khirki bottle'],['aaina','','','glass water'],
 ['chashma','','','glass aaina'],['book','kitaab','📕','wood plant'],['metal','dhaat','🔩','chaaku chammach'],['taala','','','darwaaza metal'],
 ['key','chaabi','🔑','taala darwaaza'],['ball','gend','⚽','tarbooz black'],['patang','','','sky book'],
 ['chhatri','','','sky water'],['topi','','','sooraj chhatri'],['walk','chalna','🚶','darwaaza raah'],['raah','raah','🛤️','darwaaza darakht'],['joota','','','walk raah'],
 ['juraab','','','joota topi'],['dastaana','','','juraab topi'],['ghari','','','sooraj chaand'],
 ['dhol','','','wood bowl'],['gitaar','','','wood dhol'],['violin','','','gitaar wood'],
 ['billi','','','milk machhli'],['machhli','','','water anda'],['kutta','','','billi ball'],['khargosh','','','gaajar plant'],
 ['titli','','','phool anda'],['cheenti','','','seed porridge'],['kachhua','','','anda water'],['haathi','','','water darakht'],
 ['pair','jora','🧦🧦','joota juraab'],['one','ek','1','pair joota'],['two','do','2','one juraab'],['three','teen','3','two one'],['four','chaar','4','three one'],
 ['pour','undelna','🫗','bottle cup'],['read','parhna','🧑📖','book chashma'],
 ['peel','chheelna','🍌🔪','kela chaaku'],['cut','kaatna','🔪🍎','seb chaaku'],
 ['grow','ugna','🌱','seed plant'],['unlock','kholna','🔓','key taala'],
 ['combined','rang aur tadaad','🔴🔴','red two']
];
for(const [id,name,icon,pair] of recipes)addConcept(id,name||id,icon||icons[id],pair.split(' '));
const diagrams=[
 ['baayen','cup book'],['bara','cup bowl'],['mein','bowl cup'],['zyada','one two'],
 ['lakeer','patang wood'],['nishaan','book lakeer'],['oopar','sky nishaan'],['neeche','oopar darakht'],
 ['oopar gaya','oopar patang'],['neeche gaya','neeche patang'],['ab oopar','oopar ghari'],['ab neeche','neeche ghari'],
 ['oopar nikla','ab_oopar oopar_gaya'],['neeche nikla','ab_neeche neeche_gaya'],['ruka','ghari oopar_gaya'],
 ['ab ruka','ruka ab_oopar'],['pehle','ghari ruka'],['mura','oopar_gaya neeche_gaya'],
 ['phailaao','lakeer zyada'],['beech','lakeer two'],['taalluq','oopar_gaya neeche_gaya'],['tang','phailaao beech'],
 ['sifr','one neeche'],['waqfa','lakeer tang'],['farq','two zyada'],['raasta','lakeer mura'],
 ['sabab','raasta taalluq'],['rujhaan','taalluq farq'],['hudood','waqfa tang'],['kham','lakeer mura'],['tabdeeli','phailaao farq']
];
for(const [i,[name,pair]] of diagrams.entries())addConcept(name.replaceAll(' ','_'),name,'',pair.split(' '),'diagram',studyStart+i);
const formal=['daqeeq takhmeena','sifr ka imkaan','asar ki shiddat','mushtarka sabab','taalluq ki simt','muqarrara hudood','muntashir baaqiyaat'];
const formalPairs=['waqfa tang','sifr waqfa','taalluq farq','sabab raasta','rujhaan taalluq','hudood waqfa','phailaao tabdeeli'];
for(let i=0;i<formal.length;i++){
 addConcept('formal'+i,formal[i],'',formalPairs[i].split(' '),'diagram',alternateStart+i);
 addConcept('paired'+i,'do mutaale: '+formal[i],'',['formal'+i,'two'],'diagram',pairedStart+i);
}
function concept(id){
 if(concepts.has(id))return concepts.get(id);
 if(typeof id!=='string'||!/^n:[1-9][0-9]*$/.test(id))throw Error('Unknown discovery concept: '+String(id));
 const value=Number(id.slice(2));
 if(!Number.isSafeInteger(value)||value<5)throw Error('Invalid numeric concept: '+id);
 return {id,label:numberWords(value),icon:'',kind:'number',value,parents:[value===5?'four':'n:'+String(value-1),'one'],studyIndex:numericStart+value-5};
}
function oldConcepts(i){
 if(i<basics.length)return basics[i];
 if(i===basics.length)return ['combined'];
 if(i<studyStart)return [everyday[i-everydayStart][0]];
 if(i<alternateStart)return [diagrams[i-studyStart][0].replaceAll(' ','_')];
 if(i<pairedStart)return ['formal'+(i-alternateStart)];
 if(i<numericStart)return ['paired'+(i-pairedStart)];
 return ['n:'+String(i-numericStart+5)];
}
function introduceDiscovery(){
 if(data.discovery)return;
 const p=data.path,known={},history={};
 for(const k of Object.keys(p.reviews)){
   for(const id of oldConcepts(Number(k)))known[id]=true;
   history[k]='old:'+k;
 }
 const fresh=p.index===0&&data.turn===0;
 history[p.index]=fresh?'seeds':'old:'+p.index;
 data.discovery={known,history,nextNumber:5};
 save();
}
function idsFor(key){return key==='seeds'?['bowl','milk']:key.startsWith('old:')?oldConcepts(Number(key.slice(4))):[key]}
function registerMastery(index){
 const d=data.discovery;
 for(const id of idsFor(d.history[index]||'old:'+index))d.known[id]=true;
}
function nextDiscovery(){
 const d=data.discovery;
 if(!d.known.bowl||!d.known.milk)return 'seeds';
 for(const n of concepts.values()){
   if(!d.known[n.id]&&n.parents.every(p=>d.known[p]))return n.id;
 }
 while(d.known['n:'+d.nextNumber])d.nextNumber++;
 return 'n:'+d.nextNumber;
}
function objectVisual(id){
 if(objects.includes(id))return {item:id,tint:pick(colors),q:1,v:data.turn%3};
 return {icon:concept(id).icon,semantic:id};
}
function nounCaption(id){return id==='angoor'?'Yeh angoor hain.':'Yeh '+concept(id).label+' hai.'}
function discoveryRound(key){
 if(key.startsWith('old:'))return lessonRound(Number(key.slice(4)));
 const d=data.discovery;
 if(key!=='seeds'){
   const n=concept(key);
   if(n.studyIndex!=null)return lessonRound(n.studyIndex);
   if(key==='combined')return lessonRound(basics.length);
   if(colors.includes(key)||numbers.includes(key)){
     const isColor=colors.includes(key),shown=pick(['cup','bowl']),other=shown==='cup'?'bowl':'cup',side=pick([0,1]),answers=[];
     const q=isColor?1:numbers.indexOf(key)+1;
     function caption(id){return isColor?sentence(key,id):countWords[q-1]+' '+(q>1&&id==='bowl'?'pyaale':nouns[id])+(q===1?' hai.':' hain.')}
     answers[side]=caption(shown);answers[1-side]=caption(other);
     // Once another value is familiar, the choices distinguish the property itself.
     const peers=(isColor?colors:numbers).filter(x=>x!==key&&d.known[x]);
     if(peers.length){
       const foil=pick(peers),yes=Math.random()<.5,target=yes?key:foil,alternative=yes?foil:key;
       const r=design(target,alternative);r.yes=yes;return r;
     }
     // First value in a family: do not award mastery for choosing between two
     // sentences that both contain the new word. Contrast a property-only card
     // against a known, visually distinct noun. Subsequent values use same-family foils.
     const anchor=isColor?'cup':'pair';
     const yes=Math.random()<.5;
     const targetCaption=isColor?'Yeh '+colorWords[key]+' rang hai.':'Yeh '+concept(key).label+' hai.';
     const anchorCaption=nounCaption(anchor);
     answers[side]=yes?targetCaption:anchorCaption;
     answers[1-side]=yes?anchorCaption:targetCaption;
     return {...(yes?{icon:concept(key).icon}:objectVisual(anchor)),side,answers,yes};
   }
 }
 const target=key==='seeds'?'bowl':key;
 const parents=key==='seeds'?['milk']:concept(key).parents.filter(id=>concept(id).icon&&!colors.includes(id)&&!numbers.includes(id));
 const actionFoils={porridge:'milk',stir:'bowl',walk:'bowl',pour:'bowl',read:'cup',peel:'cup',cut:'cup',grow:'cup',unlock:'cup'};
 const foil=actionFoils[target]||(parents.length?pick(parents):'bowl');
 let yes=Math.random()<.5;
 if(key==='seeds'&&data.discovery.history[data.path.index]==='seeds'){
   const [milk,bowl]=data.discovery.seedScores||[[],[]];
   const a=milk.filter(Boolean).length,b=bowl.filter(Boolean).length;
   if(a!==b)yes=b<a;
 }
 const shown=yes?target:foil,side=pick([0,1]),answers=[];
 const actionCaptions={stir:'Doodh hil raha hai.',walk:'Woh chal raha hai.',pour:'Woh undel raha hai.',read:'Woh parh raha hai.',peel:'Woh chheel raha hai.',cut:'Woh kaat raha hai.',grow:'Pauda ug raha hai.',unlock:'Taala khul raha hai.'};
 const caption=id=>actionCaptions[id]||nounCaption(id);
 answers[side]=caption(shown);answers[1-side]=caption(yes?foil:target);
 return {...objectVisual(shown),side,answers,yes};
}
