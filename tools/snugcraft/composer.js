/* Declarative compositional scene API. Unsupported or ambiguous requests fail explicitly. */
(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory(require('./catalog.js'));else root.SnugcraftComposer=factory(root.Snugcraft);})(globalThis,function(S){'use strict';
const {entity:E,panel:P,scene:SC}=S;
let objects=new Map(S.describe().objects.map(x=>[x.key,x]));
function refreshObjects(){objects=new Map(S.describe().objects.map(x=>[x.key,x]));}
const flexible=new Set(['apple','pear','orange','banana','carrot','bread','egg','ball','heart']);
const colors={red:'#b94438',green:'#68854d',yellow:'#d9ae49',orange:'#d88338',blue:'#537c92',purple:'#796087',pink:'#b76c79',brown:'#98734f',white:'#ede3cb',black:'#39312c'};
const portable=new Set(['apple','pear','orange','banana','carrot','bread','egg','milk','bowl','cup','spoon','book','box','ball','flower','coin','key','gift','umbrella','heart','toy','basket']);
const edible=new Set(['apple','pear','orange','banana','carrot','bread','egg']);
const kinds=['noun','attribute','quantity','relation','action','sequence'];
const actions=['hold','eat','drink','give','lift','walk','run','read','wave'];
const relations=['left','right','above','below','inside','outside','beside'];
const attributes=['color','size','state'];
const stateOptions={bowl:['empty','full','cereal'],door:['open','closed'],book:['open','closed'],box:['open','closed'],cup:['tea','milk','empty']};
const supportedSettings=S.describe().backgrounds;
const safeObj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x), safeColor=x=>typeof x==='string'&&/^#[a-f0-9]{6}$/i.test(x);
function cap(key,w,h){const b=objects.get(key).bounds;return Math.min(w/(b[2]-b[0]),h/(b[3]-b[1]),2.8);}
function pos(type,x,y,w,h,opts={}){return E(type,x,y,{scale:cap(type,w,h),...opts});}
function error(code,message,details={}){return {ok:false,code,message,...details};}
function compose(request,seed='0'){
if(!safeObj(request))return error('INVALID_REQUEST','Provide a JSON object.');
refreshObjects();const q=request, kind=q.kind;if(!kinds.includes(kind))return error('UNSUPPORTED_KIND',`Supported kinds: ${kinds.join(', ')}. Use sequence for narratives.`,{requested:kind});
seed=String(seed).slice(0,128);const r=S.rng(seed),pick=a=>S.pick(r,a);let background=q.setting??pick(['table','plain','workshop']);if(!supportedSettings.includes(background))return error('UNSUPPORTED_SETTING','Choose a registered setting.',{available:supportedSettings});
let key=q.object,panels=[],presentation='still',duration=0,facts={},label='';
function get(k){return typeof k==='string'&&objects.has(k);}
function opt(){let o={};if(q.material!==undefined){if(!Object.hasOwn(S.MAT,q.material))throw Error('Unknown material');if(!flexible.has(key)&&objects.get(key)?.material!==q.material)throw Error('This object has fixed structural materials; choose its authored material.');o.material=q.material;}if(q.color!==undefined){let c=colors[q.color]||q.color;if(!safeColor(c))throw Error('Color must be a registered color name or six-digit hex');o.color=c;}return o;}
function actor(x,y,id,options={}){return E('doll',x,y,{id,scale:1.15,color:pick(S.palette),skin:pick(['#be9270','#a87350','#d0a683','#81583f']),hair:pick(['#4d382d','#322e2a','#654839']),...options});}
try{
if(kind==='sequence'){if(!Array.isArray(q.panels)||q.panels.length<2||q.panels.length>4)return error('INVALID_SEQUENCE','Supply 2–4 explicit panels with registered entities.');panels=JSON.parse(JSON.stringify(q.panels));presentation='sequence';facts={narrative:q.meaning??'custom',unreviewed:true};label=String(q.meaning??'Custom story').slice(0,100);}
else if(kind==='noun'||kind==='attribute'||kind==='quantity'){
if(!get(key))return error('UNKNOWN_OBJECT','Object has no authored geometry. Register an object family.',{object:key});const o=opt();
if(kind==='noun'){panels=[P([pos(key,360,382,400,305,o)],background)];facts={type:key};label=objects.get(key).label;}
if(kind==='attribute'){if(!attributes.includes(q.attribute))return error('UNSUPPORTED_ATTRIBUTE','Use color, size or a declared object state.',{attribute:q.attribute});let w=360,h=290;if(q.attribute==='color'){let c=colors[q.value]||q.value;if(!safeColor(c))return error('INVALID_COLOR','Use a named color or hex.');o.color=c;}if(q.attribute==='size'){if(!['small','large'].includes(q.value))return error('INVALID_SIZE','Choose small or large.');w=q.value==='small'?100:330;h=q.value==='small'?100:265;}if(q.attribute==='state'){if(!stateOptions[key]?.includes(q.value))return error('UNSUPPORTED_STATE','No reviewed visual state for this object.',{available:stateOptions[key]||[]});o.state=q.value;}panels=[P([pos(key,360,370,w,h,o),...(q.attribute==='size'?[pos('coin',95,380,45,45,{id:'reference'})]:[])],background)];facts={type:key,attribute:q.attribute,value:q.value};label=`${q.value} ${key}`;}
if(kind==='quantity'){const n=q.count;if(!Number.isInteger(n)||n<1||n>12)return error('INVALID_COUNT','Use a whole number between 1 and 12.');const cols=Math.min(n,6),rows=Math.ceil(n/cols),step=600/cols,es=Array.from({length:n},(_,i)=>pos(key,60+step*(i%cols+.5),rows===1?365:225+145*Math.floor(i/cols),step*.75,rows===1?190:115,{...o,id:'item_'+i}));panels=[P(es,background)];facts={type:key,count:n};label=`${n} × ${key}`;}
}else if(kind==='relation'){
if(!get(key)||!get(q.other))return error('UNKNOWN_OBJECT','Both objects must have authored geometry.',{object:key,other:q.other});if(!relations.includes(q.relation))return error('UNSUPPORTED_RELATION','Choose a supported relation.',{available:relations});const o=opt(),rel=q.relation,other=q.other;let a,b;
if(rel==='inside'||rel==='outside'){if(other!=='bowl'||!edible.has(key))return error('UNSUPPORTED_CONTAINER','Current reliable containment recipe is a food object in/outside a bowl. Other container affordances need authoring.');b=pos(other,350,365,340,140,{id:'container'});a=pos(key,rel==='inside'?350:570,rel==='inside'?310:370,82,85,{...o,id:'subject',shadow:rel==='outside',z:1});}
else if(rel==='above'||rel==='below'){b=pos(other,360,rel==='above'?390:240,240,135,{id:'reference',shadow:rel==='above'});a=pos(key,360,rel==='above'?207:390,200,135,{...o,id:'subject',shadow:rel==='below'});}
else{b=pos(other,rel==='right'?230:490,375,235,215,{id:'reference'});a=pos(key,rel==='right'?490:230,375,215,205,{...o,id:'subject'});}
panels=[P([b,a,...(rel==='inside'?[{...b,id:'container_front',state:'front',z:2,shadow:false}]:[])],background)];facts={subject:key,relation:rel,object:other};label=`${key} ${rel} ${other}`;
}else if(kind==='action'){
if(!actions.includes(q.action))return error('UNSUPPORTED_ACTION','Add an authored action/pose with contact anchors.',{available:actions});let a=q.action,es=[],manner=q.manner??'normally';if(!['slowly','normally','quickly'].includes(manner))return error('UNSUPPORTED_MANNER','Currently speed may be slowly, normally or quickly. Other adverbs need separate narrative recipes.');if(['hold','give','lift'].includes(a)&&!portable.has(key))return error('UNSUPPORTED_AFFORDANCE','Choose a portable prop for this action.');if(a==='eat'&&!edible.has(key))return error('UNSUPPORTED_AFFORDANCE','Choose an edible prop.');if(a==='drink'&&key!=='cup')return error('UNSUPPORTED_AFFORDANCE','Drinking currently requires a cup.');if(a==='read'&&key!=='book')return error('UNSUPPORTED_AFFORDANCE','Reading currently requires a book.');const o=opt();
if(['walk','run'].includes(a)){let d=actor(140,392,'actor',{scale:1.05,pose:a,phase:0});d.keyframes=[{at:0,x:140,phase:0},{at:.25,x:250,phase:6.28},{at:.5,x:360,phase:0},{at:.75,x:470,phase:6.28},{at:1,x:580,phase:0}];es=[d];presentation='animated';duration=manner==='slowly'?5200:manner==='quickly'?1500:a==='run'?1900:3200;}
else if(a==='give'){let d=actor(250,392,'giver',{pose:'give',scale:1.0}),b=actor(470,392,'receiver',{pose:'receive',scale:1.0,flip:true}),prop=pos(key,315,315,64,66,{...o,id:'prop',z:2,shadow:false});d.keyframes=[{at:0,x:250},{at:.5,x:285},{at:1,x:250}];b.keyframes=[{at:0,x:470},{at:.5,x:435},{at:1,x:470}];prop.keyframes=[{at:0,x:315},{at:.5,x:360},{at:1,x:409}];es=[d,b,prop];presentation='animated';duration=manner==='slowly'?4500:manner==='quickly'?1000:2600;}
else if(a==='lift'){let d=actor(360,392,'actor',{pose:'strain'}),prop=pos(key,360,320,100,90,{...o,id:'prop',z:2,shadow:false});d.keyframes=[{at:0,pose:'strain'},{at:.5,pose:'hold'},{at:1,pose:'lift'}];prop.keyframes=[{at:0,y:320},{at:.5,y:280},{at:1,y:205}];es=[d,prop];presentation='animated';duration=manner==='slowly'?4500:manner==='quickly'?1000:2600;}
else{let pose=a==='read'?'hold':a,d=actor(360,392,'actor',{pose});es=[d];if(a!=='wave'){const y=a==='eat'||a==='drink'?221:300;es.push(pos(key,360,y,a==='read'?105:67,a==='read'?85:65,{...o,id:'prop',z:2,shadow:false,...(a==='read'?{state:'open'}:a==='drink'?{state:'tea'}:{})}));}if(manner!=='normally')return error('UNSUPPORTED_MANNER','This static pose cannot show speed; choose walk/run/give/lift or a reviewed timed recipe.');}
panels=[P(es,background)];facts={action:a,object:key??null,manner};label=`${a}${key?' '+key:''}${manner!=='normally'?' '+manner:''}`;
}
const backgroundSeed=Math.floor(r()*1000000);for(const p of panels)if(p&&typeof p==='object'&&p.backgroundSeed===undefined)p.backgroundSeed=backgroundSeed;const result=SC(panels,{concept:'custom',seed,presentation,duration,facts,label,category:'Composed'});const check=S.validate(result);return check.ok?{ok:true,scene:result,validation:check,fingerprint:S.fingerprint(result),review:'structural only'}:error('INVALID_COMPOSITION','Scene failed structural checks.',{validation:check});
}catch(e){return error('INVALID_REQUEST',String(e.message||e));}}
function capabilities(){refreshObjects();return {kinds:[...kinds],objects:[...objects.values()],colors:Object.keys(colors),attributes:[...attributes],states:stateOptions,relations:[...relations],actions:[...actions],portable:[...portable],edible:[...edible],settings:[...supportedSettings],unsupportedPolicy:'Report missing capability; no visual guess masquerading as a valid concept.'};}
return Object.freeze({compose,capabilities});});
