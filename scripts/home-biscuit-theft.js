/* The Great Biscuit & Chocolate Caper — original photographic cutouts.
 * Deterministic staging and alpha-cropped crumbs; no layout polling or interactive decoration. */
(() => {
  const wrap=document.querySelector('.workbench-home header>.wrap');
  const scene=wrap?.querySelector('.biscuit-theft');
  const glass=wrap?.querySelector('.header-glass-link .flourish-tagline img');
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
  function draw(){
    queued=false;
    if(forced.matches||!glass.complete||!glass.naturalWidth||!crumbReady){scene.hidden=true;extra.style.display='none';chocolate.hidden=true;lower.hidden=true;return}
    const K=knife?.getBoundingClientRect().width||0;
    if(!K)return;
    if(seam)seam.style.setProperty('--knife-seam-width',(K*4.5/8)+'px');
    main.style.setProperty('--knife-portrait-width',(K*2/3)+'px');
    // Keep the header short: tuck the biscuit beside the glass only if its
    // full rotated footprint fits. Otherwise give it a small after-hero island.
    const a=footprint(props.find(p=>p.id==='biscuit'),K),b=footprint(props.find(p=>p.id==='warning'),K);
    const c=footprint(props.find(p=>p.id==='wrapper'),K),d=footprint(props.find(p=>p.id==='truffle'),K),e=footprint(props.find(p=>p.id==='note'),K);
    const gap=Math.max(12,K*.035),r=rng(81523),crumbScale=K/500;
    chocolate.hidden=false;lower.hidden=false;
    wrap.style.removeProperty('--caper-reserve');
    const root=header.getBoundingClientRect(),g=bounds(glass,root);
    const biscuitGutter=g.x>=2*a.hx+gap*2&&root.height-g.y>=2*a.hy+gap;
    const upper=biscuitGutter;
    const chocolateLayer=localLayers.get(chocolate),lowerLayer=localLayers.get(lower);
    // Avoid an empty giant header before the game action. On narrow screens
    // the biscuit joins the chocolate evidence after the hero.
    const biscuitLayer=upper?scene:chocolateLayer.layer;if(biscuit.parentNode!==biscuitLayer)biscuitLayer.append(biscuit);
    const widths=()=>chocolate.getBoundingClientRect().width;
    const W=widths();
    const items=upper?[b,c,d]:[a,b,c,d];
    const rows=[];let row=[],used=0;
    for(const f of items){const needed=2*f.hx+(row.length?gap:0);if(row.length&&used+needed>W-2*gap){rows.push(row);row=[];used=0}row.push(f);used+=2*f.hx+(row.length>1?gap:0)}
    if(row.length)rows.push(row);
    const rowHeights=rows.map(row=>2*Math.max(...row.map(f=>f.hy))+2*gap);
    const height=Math.ceil(rowHeights.reduce((sum,h)=>sum+h,0));
    chocolate.style.setProperty('--caper-depth',height+'px');
    lower.style.setProperty('--caper-depth',Math.ceil(2*e.hy+2*gap)+'px');
    scene.hidden=false;extra.style.display='';
    canvas(svg,root.width,root.height);
    if(upper){
      const spot=place('biscuit',g.x*.48,g.y+a.hy+gap,K,root);
      cluster(svg,r,root,spot.cx+a.hx*.65,spot.cy+a.hy*.7,K*.10,K*.055,35,[g],crumbScale);
    }
    const cr=chocolate.getBoundingClientRect(),lr=lower.getBoundingClientRect();
    canvas(chocolateLayer.trail,cr.width,cr.height);canvas(lowerLayer.trail,lr.width,lr.height);
    const ids=new Map([[a,'biscuit'],[b,'warning'],[c,'wrapper'],[d,'truffle']]);
    let offset=0;const placed=[];
    rows.forEach((row,i)=>{
      const total=row.reduce((s,f)=>s+2*f.hx,0)+gap*(row.length-1);
      let x=(cr.width-total)*(i%2?.62:.38);
      row.forEach((f,j)=>{
        const y=offset+rowHeights[i]/2+(j%2?-gap*.25:gap*.18);
        const spot=place(ids.get(f),x+f.hx,y,K,cr);
        placed.push({...spot,id:ids.get(f)});
        x+=2*f.hx+gap;
      });offset+=rowHeights[i];
    });
    for(const spot of placed){
      if(spot.id==='warning')continue;
      cluster(chocolateLayer.trail,r,cr,spot.cx+spot.w*.45,spot.cy+spot.h*.4,K*.085,K*.055,spot.id==='biscuit'?39:14,placed.filter(p=>p!==spot),crumbScale*.8);
    }
    const last=place('note',lr.width*.66,lr.height*.48,K,lr);
    cluster(lowerLayer.trail,r,lr,last.x-gap*1.6,last.cy+gap,K*.09,K*.045,13,[last],crumbScale*.65);
    // A few fugitives elsewhere on the homepage: gutters and actual gaps, never over copy or controls.
    const mr=main.getBoundingClientRect();if(!mr.width||!mr.height)return;
    canvas(extra,mr.width,mr.height);
    const protectedAreas=[...main.querySelectorAll('.menagerie-eyebrow,.hero-copy:not(.hero-cta-center),.workshop-story,.caper-island,.family-portrait,.explore-library-cta,.library-charm-divider,.leash-assemblage,.closing-monster-seam')].map(e=>bounds(e,mr));
    const r2=rng(52619), mobile=compact.matches;
    const edge=mobile?12:Math.min(48,mr.width*.055);
    [.06,.19,.35,.48,.67,.82,.95].forEach((t,i)=>{
      const x=i%2?mr.width-edge:edge;
      cluster(extra,r2,mr,x,mr.height*t,edge*.85,Math.min(78,mr.height*.042),mobile?5:9,protectedAreas,.76);
    });
  }
  function schedule(){if(!queued){queued=true;requestAnimationFrame(draw)}}
  const crumbs=new Image();crumbs.onload=()=>{crumbReady=true;schedule()};crumbs.onerror=()=>{scene.hidden=true;extra.style.display='none'};crumbs.src=uri;
  glass.addEventListener('load',schedule);glass.addEventListener('error',()=>{scene.hidden=true});
  props.forEach(p=>{p.node.addEventListener('load',schedule);p.node.addEventListener('error',()=>{p.node.hidden=true})});
  new MutationObserver(schedule).observe(nav,{childList:true,subtree:true,attributes:true,attributeFilter:['class','aria-current']});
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
   const t=tableau.getBoundingClientRect(),k=knife.getBoundingClientRect(),p=patch.getBoundingClientRect();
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
  const a=18*Math.PI/180;
  const halfW=(thickness*Math.cos(a)+length*Math.sin(a))/2;
  const halfH=(length*Math.cos(a)+thickness*Math.sin(a))/2;
  knife.style.setProperty('--vertical-knife-length',length+'px');
  knife.style.setProperty('--vertical-knife-center-x',(halfW+3)+'px');
  knife.style.setProperty('--vertical-knife-center-y',(halfH+5)+'px');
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
