let collectionPage=0;
const pageSize=24;
function drawCard(canvas,n){
 const previous=ctx,prior=woodlandMode;
 ctx=canvas.getContext('2d');woodlandMode=n.studyIndex==null;
 try{
   ctx.scale(canvas.width/1200,canvas.height/510);
   if(n.studyIndex!=null){
     if(n.kind==='number')studyPicture({study:'threshold',form:'inside',value:n.value,seed:18,yes:true});
     else {
       const index=n.studyIndex;
       const study=index<alternateStart?lessons[index-studyStart][0]:paraphrases[(index-alternateStart)%paraphrases.length][0];
       // Diagram routines read the physical canvas dimensions to clear the backdrop.
       workshopPaper(ctx);
       studyPicture({study,yes:true,seed:18,paired:index>=pairedStart});
     }
   }else if(objects.includes(n.id))picture(n.id,'green',1,1);
   else if(colors.includes(n.id))picture('cup',n.id,1,1);
   else if(numbers.includes(n.id))picture('cup','blue',numbers.indexOf(n.id)+1,1);
   else everydayPicture(n.icon,n.id);
 }finally{ctx=previous;woodlandMode=prior;}
}
function renderCollection(){
 const known=Object.keys(data.discovery.known),size=known.length;
 $('collectionCount').textContent=size+' words learned'+(size?'':' · Your first pictures will appear here as you master them.');
 const cards=$('cards');cards.replaceChildren();
 for(const id of known.slice(collectionPage*pageSize,(collectionPage+1)*pageSize)){
   const n=concept(id),card=document.createElement('figure'),canvas=document.createElement('canvas'),label=document.createElement('figcaption');
   canvas.width=300;canvas.height=128;canvas.setAttribute('aria-hidden','true');
   label.lang='ur-Latn';label.textContent=n.label;card.append(canvas,label);
   if(n.parents.length){const recipe=document.createElement('small');recipe.lang='ur-Latn';recipe.textContent=n.parents.map(id=>concept(id).label).join(' + ');card.append(recipe)}
   cards.append(card);drawCard(canvas,n);
 }
 $('prev').disabled=collectionPage===0;$('next').disabled=(collectionPage+1)*pageSize>=size;
 $('pages').hidden=size<=pageSize;
}
function collectionRoute(){
 const open=location.hash==='#words';
 if(open){pausePractice();collectionPage=0;renderCollection()}
 document.querySelector('main').hidden=open;$('collection').hidden=!open;
 if(open)$('collectionTitle').focus();
 else if(mode==='paused')$('action').focus();
}
$('prev').onclick=()=>{if(collectionPage>0){collectionPage--;renderCollection()}};
$('next').onclick=()=>{if((collectionPage+1)*pageSize<Object.keys(data.discovery.known).length){collectionPage++;renderCollection()}};
window.addEventListener('hashchange',collectionRoute);collectionRoute();
