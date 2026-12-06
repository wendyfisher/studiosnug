/* The Great Biscuit & Chocolate Caper — original photographic cutouts.
 * Deterministic staging and alpha-cropped crumbs; no layout polling or interactive decoration. */
(() => {
  const wrap=document.querySelector('.workbench-home header>.wrap');
  const scene=wrap?.querySelector('.biscuit-theft');
  const glass=wrap?.querySelector('.stuffed-banner-letters');
  const nav=wrap?.querySelector('nav[aria-label="Main navigation"]');
  const main=document.querySelector('.workbench-home main.home-page');
  if(!scene||!glass||!nav||!main)return;
  const svg=scene.querySelector('svg'), biscuit=scene.querySelector('img');
  // The continuous crochet is the entire header, including the side margins.
  const header=wrap.closest('header');header.append(scene);
  const forced=matchMedia('(forced-colors:active)'), compact=matchMedia('(max-width:1049px)');
  const NS='http://www.w3.org/2000/svg', base='/assets/materials/mischief/';
  const uri=base+'biscuit-crumbs.webp?v=7a154f6c';
  const crops=[[183,6,96,65],[101,172,78,74],[239,107,80,54],[155,81,57,55],[42,291,49,42],[216,220,45,44],[281,54,34,32],[5,277,29,25],[120,47,25,20],[131,322,22,22],[233,81,22,21],[80,206,20,21],[117,133,17,20],[200,182,18,19],[172,169,16,16]];
  const props=[
    ['biscuit',391,332,biscuit,29],
    ['warning',419,326,null,23,'emergencies-only'],
    ['wrapper',381,337,null,19,'gold-wrapper'],
    ['truffle',349,335,null,-13,'bitten-truffle'],
    ['note',514,352,null,-9,'hes-doing-it-again']
  ].map(([id,w,h,img,angle,file])=>{
    const node=img||document.createElement('img');
    node.classList.add('caper-prop');node.dataset.prop=id;
    node.alt='';node.setAttribute('aria-hidden','true');node.width=w;node.height=h;node.decoding='async';
    if(!img){node.src=base+file+'.webp';scene.append(node)}
    node.style.setProperty('--caper-angle',angle+'deg');
    return {id,w,h,node,angle};
  });
  const extra=document.createElementNS(NS,'svg');
  extra.classList.add('caper-escaped-crumbs');extra.setAttribute('aria-hidden','true');extra.setAttribute('focusable','false');main.prepend(extra);
  let queued=false,crumbReady=false;
  const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
  function rng(seed){return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}}
  function bounds(el,root){const r=el.getBoundingClientRect();return {x:r.left-root.left,y:r.top-root.top,w:r.width,h:r.height,right:r.right-root.left,bottom:r.bottom-root.top}}
  function near(p,x,y,pad=0){return x>p.x-pad&&x<p.right+pad&&y>p.y-pad&&y<p.bottom+pad}
  // Ratios of the knife's rendered width, not viewport or spare gutter width.
  const ratio={biscuit:3/8,warning:3.5/8,wrapper:2.75/8,truffle:1.5/8,note:4/8};
  const knife=wrap.querySelector('.horizontal-jam-knife img');
  const seam=main.querySelector('.closing-monster-seam');
  const chocolate=main.querySelector('.caper-chocolate'),lower=main.querySelector('.caper-lower');
  if(!chocolate||!lower)return;
  const localLayers=new Map();
  for(const island of [chocolate,lower]){
    const layer=document.createElement('div');layer.className='biscuit-theft caper-local';layer.setAttribute('aria-hidden','true');
    const trail=document.createElementNS(NS,'svg');trail.classList.add('biscuit-theft-trail');layer.append(trail);island.append(layer);localLayers.set(island,{layer,trail});
  }
  for(const p of props){if(p.id==='warning'||p.id==='wrapper'||p.id==='truffle')localLayers.get(chocolate).layer.append(p.node);else if(p.id==='note')localLayers.get(lower).layer.append(p.node);}
  function footprint(p,K){
    const w=K*ratio[p.id],h=w*p.h/p.w,a=p.angle*Math.PI/180;
    return {w,h,hx:(Math.abs(Math.cos(a))*w+Math.abs(Math.sin(a))*h)/2,hy:(Math.abs(Math.sin(a))*w+Math.abs(Math.cos(a))*h)/2};
  }
  function place(id,x,y,K,root){
    const p=props.find(p=>p.id===id),f=footprint(p,K);
    x=clamp(x,f.hx+8,root.width-f.hx-8);
    p.node.style.width=f.w+'px';p.node.style.left=x+'px';p.node.style.top=y+'px';
    return {x:x-f.hx,y:y-f.hy,right:x+f.hx,bottom:y+f.hy,cx:x,cy:y,w:f.w,h:f.h};
  }
  function canvas(el,w,h){el.setAttribute('viewBox','0 0 '+w+' '+h);el.replaceChildren()}
  function crumb(el,x,y,w,r){
    const [cx,cy,cw,ch]=crops[Math.floor(r()*crops.length)];
    const h=w*ch/cw;
    const part=document.createElementNS(NS,'svg');
    part.setAttribute('x',x-w/2);part.setAttribute('y',y-h/2);part.setAttribute('width',w);part.setAttribute('height',h);
    part.setAttribute('viewBox',cx+' '+cy+' '+cw+' '+ch);part.setAttribute('overflow','hidden');
    part.setAttribute('transform','rotate('+Math.round(r()*360)+' '+x+' '+y+')');
    const image=document.createElementNS(NS,'image');image.setAttribute('href',uri);image.setAttribute('width','324');image.setAttribute('height','362');
    part.append(image);el.append(part);
  }
  function cluster(el,r,root,x,y,rx,ry,count,blocked,scale=1){
    let placed=0;
    for(let i=0;i<count*15&&placed<count;i++){
      const a=r()*Math.PI*2, d=Math.sqrt(r());
      const xx=x+Math.cos(a)*rx*d,yy=y+Math.sin(a)*ry*d;
      const w=(2.2+Math.pow(r(),2.6)*10)*scale;
      if(xx<w||yy<w||xx>root.width-w||yy>root.height-w||blocked.some(p=>near(p,xx,yy,w*.6)))continue;
      crumb(el,xx,yy,w,r);placed++;
    }
  }
  // Keep the entire approved banner, menu, and game invitation stationary.
  // Work with rotated bounding boxes, including a breathing-space margin.
  function draw(){
    queued=false;
    if(forced.matches||!glass.complete||!glass.naturalWidth||!crumbReady){scene.hidden=true;extra.style.display='none';chocolate.hidden=true;lower.hidden=true;return}
    const K=knife?.getBoundingClientRect().width||0;
    if(!K)return;
    const root=header.getBoundingClientRect(), g=bounds(glass,root);
    const gap=Math.max(14,Math.min(28,K*.035)), r=rng(81523), crumbScale=K/500;
    const chocolateLayer=localLayers.get(chocolate), lowerLayer=localLayers.get(lower);
    const objects=Object.fromEntries(props.map(p=>[p.id,footprint(p,K)]));
    const visualKnife=header.querySelector('.vertical-jelly-knife');
    const kr=visualKnife?bounds(visualKnife,root):{x:0,right:K*.32,y:0,bottom:K,w:K*.32,h:K};
    const blocked=[...header.querySelectorAll('nav,.explore-library-cta,.stationary-banner-footprint,.stuffed-banner-letters,.floating-educational-title,.upper-vertical-seam,.vertical-jelly-knife,.garland-under-banner')].filter(el=>el.getBoundingClientRect().width>0).map(el=>bounds(el,root));
    const occupied=blocked.slice();
    const placed=[];
    const pending=[];
    const collision=(a,b,pad=gap)=>a.x<b.right+pad&&a.right>b.x-pad&&a.y<b.bottom+pad&&a.bottom>b.y-pad;
    const rectangle=(f,x,y)=>({x:x-f.hx,y:y-f.hy,right:x+f.hx,bottom:y+f.hy,cx:x,cy:y,w:f.w,h:f.h});
    const navBox=bounds(nav,root), topLimit=navBox.bottom+gap;
    const fits=(box,other=occupied)=>box.x>=gap&&box.right<=root.width-gap&&box.y>=topLimit&&box.bottom<=root.height-gap&&!other.some(p=>collision(box,p));
    function candidates(f,x,y,side){
      const list=[];
      const step=Math.max(10,Math.min(24,K*.035));
      const xMin=gap+f.hx,xMax=root.width-gap-f.hx,yMin=topLimit+f.hy,yMax=root.height-gap-f.hy;
      if(xMax<xMin||yMax<yMin)return list;
      const push=(xx,yy)=>{
        const b=rectangle(f,xx,yy);
        if(side==='left'&&xx>root.width*.49)return;
        if(side==='right'&&xx<root.width*.51)return;
        if(fits(b))list.push({b,score:Math.hypot((xx-x)*1.1,yy-y)});
      };
      push(clamp(x,xMin,xMax),clamp(y,yMin,yMax));
      for(let yy=yMin;yy<=yMax;yy+=step)for(let xx=xMin;xx<=xMax;xx+=step)push(xx,yy);
      return list.sort((a,b)=>a.score-b.score);
    }
    function put(id,b,layer=scene){
      const p=props.find(p=>p.id===id);
      if(p.node.parentNode!==layer)layer.append(p.node);
      p.node.style.width=b.w+'px';p.node.style.left=b.cx+'px';p.node.style.top=b.cy+'px';
      if(layer===scene){occupied.push(b);placed.push({...b,id})}
    }
    // Biscuit to the left, close to the jelly end without touching knife or menu.
    const biscuitTarget={x:kr.right+gap+objects.biscuit.hx,y:Math.max(topLimit+objects.biscuit.hy,kr.y+kr.h*.27)};
    const biscuitChoices=candidates(objects.biscuit,biscuitTarget.x,biscuitTarget.y,'left');
    if(biscuitChoices.length)put('biscuit',biscuitChoices[0].b);else pending.push('biscuit');
    // Treat the chocolate, wrapper, and warning as one little story, not three unrelated blocks.
    const w=objects.wrapper,t=objects.truffle,n=objects.warning;
    const dx=w.hx+t.hx+gap, dy=Math.max(w.hy,t.hy)+n.hy+gap;
    const groupW=Math.max(w.hx*2+t.hx*2+gap,n.hx*2),groupH=Math.max(w.hy,t.hy)*2+n.hy*2+gap;
    const group={hx:groupW/2,hy:groupH/2};
    const gx=Math.max(root.width*.68,g.right-group.hx*.4),gy=g.bottom+gap+group.hy;
    const groups=candidates(group,gx,gy,'right').filter(c=>c.b.y>=g.bottom+gap);
    if(groups.length){
      const b=groups[0].b, rowWidth=w.hx*2+t.hx*2+gap;
      const rowX=b.cx-rowWidth/2, rowY=b.y+Math.max(w.hy,t.hy);
      put('wrapper',rectangle(w,rowX+w.hx,rowY));
      put('truffle',rectangle(t,rowX+w.hx+dx,rowY+Math.min(gap*.15,Math.max(0,w.hy-t.hy))));
      put('warning',rectangle(n,b.cx+Math.min(gap*.2,Math.max(0,group.hx-n.hx)),rowY+dy));
    }else pending.push('wrapper','truffle','warning');
    const noteChoices=candidates(objects.note,Math.max(root.width*.26,kr.right+objects.note.hx+gap),g.bottom+gap+objects.note.hy,'left').filter(c=>c.b.y>=g.bottom+gap);
    if(noteChoices.length)put('note',noteChoices[0].b);else pending.push('note');
    scene.hidden=false;extra.style.display='none';
    canvas(svg,root.width,root.height);
    for(const b of placed){
      if(b.id==='warning')continue;
      cluster(svg,r,root,b.cx+b.w*.45,b.cy+b.h*.38,K*.08,K*.05,b.id==='biscuit'?35:12,occupied.filter(p=>p!==b).map(p=>({x:p.x-gap/2,y:p.y-gap/2,right:p.right+gap/2,bottom:p.bottom+gap/2})),crumbScale*.8);
    }
    // If a full-scale cluster cannot fit above, use the nearest open area below.
    // The main fallback never affects the banner or header geometry.
    function fallback(ids,island,layerInfo,side){
      island.hidden=!ids.length;
      island.style.setProperty('--caper-depth','0px');
      if(!ids.length)return;
      const W=island.getBoundingClientRect().width;
      if(!W)return;
      const scaled=ids.map(id=>{
        const f=objects[id],scale=Math.min(1,(W-gap*2)/(2*f.hx));
        return {id,w:f.w*scale,h:f.h*scale,hx:f.hx*scale,hy:f.hy*scale};
      });
      const rows=[];let row=[],used=0;
      for(const f of scaled){
        const need=2*f.hx+(row.length?gap:0);
        if(row.length&&used+need>W-gap*2){rows.push(row);row=[];used=0}
        row.push(f);used+=2*f.hx+(row.length>1?gap:0);
      }
      if(row.length)rows.push(row);
      const heights=rows.map(row=>2*Math.max(...row.map(f=>f.hy))+2*gap);
      island.style.setProperty('--caper-depth',Math.ceil(heights.reduce((s,h)=>s+h,0))+'px');
      const ir=island.getBoundingClientRect();
      canvas(layerInfo.trail,ir.width,ir.height);
      const spots=[];let yy=0;
      rows.forEach((row,i)=>{
        const total=row.reduce((s,f)=>s+2*f.hx,0)+gap*(row.length-1);
        let x=gap+Math.max(0,W-total-2*gap)*(side==='left'?.12:.88);
        for(const f of row){const b=rectangle(f,x+f.hx,yy+heights[i]/2);put(f.id,b,layerInfo.layer);spots.push({...b,id:f.id});x+=2*f.hx+gap;}
        yy+=heights[i];
      });
      for(const b of spots)if(b.id!=='warning')cluster(layerInfo.trail,r,ir,b.cx+b.w*.45,b.cy+b.h*.4,K*.08,K*.05,b.id==='biscuit'?35:12,spots,crumbScale*.8);
    }
    // Set both visibility states before measuring the shared grid columns.
    chocolate.hidden=!pending.some(id=>id!=='note');lower.hidden=!pending.includes('note');
    fallback(pending.filter(id=>id!=='note'),chocolate,chocolateLayer,'right');
    fallback(pending.filter(id=>id==='note'),lower,lowerLayer,'left');
  }
  function schedule(){if(!queued){queued=true;requestAnimationFrame(draw)}}
  const crumbs=new Image();crumbs.onload=()=>{crumbReady=true;schedule()};crumbs.onerror=()=>{scene.hidden=true;extra.style.display='none'};crumbs.src=uri;
  glass.addEventListener('load',schedule);glass.addEventListener('error',()=>{scene.hidden=true});
  props.forEach(p=>{p.node.addEventListener('load',schedule);p.node.addEventListener('error',()=>{p.node.hidden=true})});
  new MutationObserver(schedule).observe(nav,{childList:true,subtree:true,attributes:true,attributeFilter:['class','aria-current']});
  const invitation=header.querySelector('.header-library-invitation');
  if(invitation)new MutationObserver(schedule).observe(invitation,{childList:true,subtree:true});
  for(const el of header.querySelectorAll('.upper-vertical-seam,.vertical-jelly-knife,.floating-educational-title'))new MutationObserver(schedule).observe(el,{attributes:true,attributeFilter:['style']});
  if(typeof ResizeObserver==='function'){const ro=new ResizeObserver(schedule);ro.observe(header);ro.observe(wrap);ro.observe(main);ro.observe(glass);ro.observe(nav);if(knife)ro.observe(knife)}
  window.addEventListener('resize',schedule,{passive:true});window.addEventListener('load',schedule,{once:true});forced.addEventListener('change',schedule);compact.addEventListener('change',schedule);nav.addEventListener('transitionend',schedule);
  schedule();
})();

/* Independent, out-of-flow seam positioning. Never resize or move any neighboring object. */
(() => {
 const tableau=document.querySelector('.restored-knife-tableau'), seam=tableau?.querySelector('.upper-vertical-seam'), knife=tableau?.querySelector('.horizontal-jam-knife img'), patch=tableau?.querySelector('.educational-title');
 if(!seam||!knife||!patch)return;
 const aspect=1600/533;
 function position(){
   const t=(tableau.querySelector('.tableau-calibration')||tableau).getBoundingClientRect(),k=knife.getBoundingClientRect(),p=patch.getBoundingClientRect();
   if(!t.width||!k.width)return;
   const gap=8, desired=k.width*4.5/8;
   const rightGutter=Math.max(0,t.right-k.right-gap);
   const upperHeight=Math.max(0,k.top-t.top-gap);
   const upperWidth=Math.max(0,t.right-p.right-gap);
   const sideLength=Math.min(desired,rightGutter*aspect,Math.max(0,t.height-gap));
   const aboveLength=Math.min(desired,upperHeight,upperWidth*aspect);
   const useSide=sideLength>=aboveLength;
   const length=Math.max(1,useSide?sideLength:aboveLength);
   seam.style.setProperty('--vertical-seam-length',length+'px');
   seam.style.setProperty('--vertical-seam-thickness',(length/aspect)+'px');
   const h=tableau.closest('header').getBoundingClientRect();
   const a=7*Math.PI/180, thickness=length/aspect;
   const halfW=(thickness*Math.cos(a)+length*Math.sin(a))/2;
   const halfH=(length*Math.cos(a)+thickness*Math.sin(a))/2;
   seam.style.setProperty('--vertical-seam-top',(h.top-t.top+8+halfH-length/2)+'px');
   seam.style.setProperty('--vertical-seam-right',(t.right-h.right+8+halfW-thickness/2)+'px');
 }
 if(typeof ResizeObserver==='function'){const ro=new ResizeObserver(position);[tableau,knife,patch].forEach(e=>ro.observe(e))}
 knife.addEventListener('load',position);window.addEventListener('resize',position,{passive:true});window.addEventListener('load',position,{once:true});position();
})();

/* The vertical knife is independently positioned; the original measurement
   image is deliberately retained so the rest of the composition is unchanged. */
(() => {
 const header=document.querySelector('.workbench-home header'), nav=header?.querySelector('nav'), ref=header?.querySelector('.knife-layout-reference img'), knife=header?.querySelector('.vertical-jelly-knife');
 if(!header||!nav||!ref||!knife)return;
 function position(){
  const h=header.getBoundingClientRect(), n=nav.getBoundingClientRect(), r=ref.getBoundingClientRect();
  if(!r.width)return;
  const length=r.width, thickness=length*693/2169;
  const a=4*Math.PI/180;
  const halfW=(thickness*Math.cos(a)+length*Math.sin(a))/2;
  const halfH=(length*Math.cos(a)+thickness*Math.sin(a))/2;
  knife.style.setProperty('--vertical-knife-length',length+'px');
  knife.style.setProperty('--vertical-knife-center-x',(halfW+3)+'px');
  knife.style.setProperty('--vertical-knife-center-y',(halfH+5)+'px');
  // Keep the visible edge knife entirely inside the header; this does not move its children.
  header.style.setProperty('--workbench-edge-depth',Math.ceil(halfH*2+15)+'px');
 }
 if(typeof ResizeObserver==='function'){const ro=new ResizeObserver(position);[header,nav,ref].forEach(e=>ro.observe(e))}
 ref.addEventListener('load',position);window.addEventListener('resize',position,{passive:true});window.addEventListener('load',position,{once:true});position();
})();

/* Place the real educational heading using the actual banner rectangle. */
(() => {
 const h=document.querySelector('.workbench-home header'), title=h?.querySelector('.floating-educational-title'), banner=h?.querySelector('.stuffed-banner-letters'), spacer=h?.querySelector('.educational-position-spacer');
 if(!h||!title||!banner||!spacer)return;
 function position(){
  const root=h.getBoundingClientRect(), b=banner.getBoundingClientRect(), s=spacer.getBoundingClientRect();
  if(!b.width||!s.width)return;
  const width=spacer.offsetWidth, angle=12*Math.PI/180, height=width*535/1440;
  const halfW=(width*Math.cos(angle)+height*Math.sin(angle))/2, halfH=(height*Math.cos(angle)+width*Math.sin(angle))/2;
  const x=Math.max(halfW+6,Math.min(root.width-halfW-8,b.right-root.left-width*.25));
  title.style.setProperty('--floating-education-width',width+'px');
  title.style.setProperty('--floating-education-left',(x-width/2)+'px');
  title.style.setProperty('--floating-education-top',(Math.max(0,b.top-root.top-halfH-height/2-8))+'px');
 }
 if(typeof ResizeObserver==='function'){const ro=new ResizeObserver(position);[h,banner,spacer].forEach(e=>ro.observe(e))}
 banner.addEventListener('load',position);window.addEventListener('resize',position,{passive:true});window.addEventListener('load',position,{once:true});position();
})();
