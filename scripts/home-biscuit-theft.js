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
  const forced=matchMedia('(forced-colors:active)'), compact=matchMedia('(max-width:1049px)');
  const NS='http://www.w3.org/2000/svg', base='/assets/materials/mischief/';
  const uri=base+'biscuit-crumbs.webp?v=7a154f6c';
  const crops=[[183,6,96,65],[101,172,78,74],[239,107,80,54],[155,81,57,55],[42,291,49,42],[216,220,45,44],[281,54,34,32],[5,277,29,25],[120,47,25,20],[131,322,22,22],[233,81,22,21],[80,206,20,21],[117,133,17,20],[200,182,18,19],[172,169,16,16]];
  const props=[
    ['biscuit',391,332,biscuit,-17],
    ['coffee',463,371,null,9,'nearly-empty-coffee'],
    ['knife',426,374,null,-24,'jam-knife'],
    ['warning',419,326,null,11,'emergencies-only'],
    ['wrapper',381,337,null,19,'gold-wrapper'],
    ['truffle',349,335,null,-13,'bitten-truffle'],
    ['note',514,352,null,-9,'hes-doing-it-again']
  ].map(([id,w,h,img,angle,file])=>{
    const node=img||document.createElement('img');
    node.classList.add('caper-prop');node.dataset.prop=id;
    node.alt='';node.setAttribute('aria-hidden','true');node.width=w;node.height=h;node.decoding='async';
    if(!img){node.src=base+file+'.webp';scene.append(node)}
    node.style.setProperty('--caper-angle',angle+'deg');
    return {id,w,h,node};
  });
  const extra=document.createElementNS(NS,'svg');
  extra.classList.add('caper-escaped-crumbs');extra.setAttribute('aria-hidden','true');extra.setAttribute('focusable','false');main.prepend(extra);
  let queued=false,crumbReady=false;
  const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
  function rng(seed){return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}}
  function bounds(el,root){const r=el.getBoundingClientRect();return {x:r.left-root.left,y:r.top-root.top,w:r.width,h:r.height,right:r.right-root.left,bottom:r.bottom-root.top}}
  function near(p,x,y,pad=0){return x>p.x-pad&&x<p.right+pad&&y>p.y-pad&&y<p.bottom+pad}
  function put(id,x,y,w,root){
    const p=props.find(p=>p.id===id);w=Math.max(24,w);
    const h=w*p.h/p.w;
    x=clamp(x,w*.58,root.width-w*.58);y=clamp(y,h*.60,root.height-h*.60);
    p.node.style.width=w+'px';p.node.style.left=x+'px';p.node.style.top=y+'px';
    return {x:x-w*.53,y:y-h*.53,right:x+w*.53,bottom:y+h*.53,cx:x,cy:y,w,h};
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
    if(forced.matches||!glass.complete||!glass.naturalWidth||!crumbReady){scene.hidden=true;extra.style.display='none';return}
    const root=wrap.getBoundingClientRect(),g=bounds(glass,root);
    if(!root.width||!g.h)return;
    scene.hidden=false;extra.style.display='';
    canvas(svg,root.width,root.height);
    const r=rng(81523), placed=[];
    const links=[...nav.querySelectorAll('a')].map(a=>bounds(a,root));
    const title=wrap.querySelector('.stuffed-banner-letters');
    const brand=title?bounds(title,root):bounds(wrap.querySelector('.brand'),root);
    const blocked=[g,brand,...links];
    if(compact.matches){
      // A short, reserved crochet strip directly beneath the glass keeps every prop visible on phones.
      const y=g.bottom+11, W=root.width;
      const narrow=W<470;
      if(narrow){
        const row1=y+33,row2=y+96;
        [['biscuit',.11,.17],['coffee',.33,.22],['warning',.60,.23],['wrapper',.85,.20]].forEach(([id,x,w])=>placed.push(put(id,W*x,row1,Math.min(92,W*w),root)));
        [['knife',.18,.28],['truffle',.51,.17],['note',.79,.29]].forEach(([id,x,w])=>placed.push(put(id,W*x,row2,Math.min(112,W*w),root)));
      }else{
        const xs=[.07,.21,.36,.52,.66,.78,.91];
        ['biscuit','coffee','knife','warning','wrapper','truffle','note'].forEach((id,i)=>placed.push(put(id,W*xs[i],y+56+(i%3-1)*14,Math.min(i===2||i===6?110:92,W*(i===2||i===6?.145:.12)),root)));
      }
      cluster(svg,r,root,W*.48,y+60,W*.48,65,60,[...blocked,...placed],.83);
      links.forEach((p,i)=>{if(i%2===0)cluster(svg,r,root,p.x+p.w*.5,p.bottom+7,p.w*.68,18,5,[...blocked,...placed],.68)});
    }else{
      const L=g.x,R=root.width-g.right,S=Math.min(1.12,root.width/1120);
      const lx=L*.52,rx=g.right+R*.50;
      const y=g.y,h=g.h;
      // Biscuit and coffee at the start of the trail; a long sticky knife points back toward the feast.
      placed.push(put('biscuit',lx*.92,y+h*.08,Math.min(L*.65,87*S),root));
      placed.push(put('coffee',lx*1.06,y+h*.43,Math.min(L*.82,139*S),root));
      placed.push(put('knife',lx*.95,y+h*.83,Math.min(L*.87,151*S),root));
      // Forbidden chocolate, discarded gold, and the evidence left by the witnesses.
      placed.push(put('warning',rx,y+h*.05,Math.min(R*.83,140*S),root));
      placed.push(put('wrapper',rx-R*.09,y+h*.39,Math.min(R*.78,126*S),root));
      placed.push(put('truffle',rx+R*.18,y+h*.56,Math.min(R*.43,65*S),root));
      placed.push(put('note',rx,y+h*.89,Math.min(R*.9,154*S),root));
      const obstacles=[...blocked,...placed];
      // Heavy concentrations around the bitten biscuit, coffee and wrapper, then the escape trail.
      cluster(svg,r,root,lx,y+h*.18,L*.62,h*.25,37,obstacles);
      cluster(svg,r,root,rx,y+h*.48,R*.65,h*.34,36,obstacles);
      cluster(svg,r,root,lx,y+h*.79,L*.58,h*.25,24,obstacles);
      cluster(svg,r,root,rx,y+h*.87,R*.62,h*.22,19,obstacles);
      const first=links[0];if(first){
        const x0=lx,y0=y+h*.04,x1=first.x+first.w*.5,y1=first.bottom+8;
        for(let k=0;k<10;k++){const t=k/9;cluster(svg,r,root,x0+(x1-x0)*t-18*Math.sin(Math.PI*t),y0+(y1-y0)*t,18,13,4,obstacles,.85)}
      }
      links.forEach((p,i)=>{if(i%2===0)cluster(svg,r,root,p.x+p.w*.5,p.bottom+8,p.w*.75,25,9,obstacles,.83)});
      cluster(svg,r,root,brand.x+brand.w*.08,brand.bottom+7,70,27,12,obstacles,.82);
      cluster(svg,r,root,brand.x+brand.w*.91,brand.bottom+7,66,25,9,obstacles,.8);
    }
    // A few fugitives elsewhere on the homepage: gutters and actual gaps, never over copy or controls.
    const mr=main.getBoundingClientRect();if(!mr.width||!mr.height)return;
    canvas(extra,mr.width,mr.height);
    const protectedAreas=[...main.querySelectorAll('.menagerie-eyebrow,.hero-copy:not(.hero-cta-center),.family-portrait,.explore-library-cta,.library-charm-divider,.leash-assemblage,.closing-monster-seam')].map(e=>bounds(e,mr));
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
  if(typeof ResizeObserver==='function'){const ro=new ResizeObserver(schedule);ro.observe(wrap);ro.observe(main);ro.observe(glass);ro.observe(nav)}
  window.addEventListener('resize',schedule,{passive:true});window.addEventListener('load',schedule,{once:true});forced.addEventListener('change',schedule);compact.addEventListener('change',schedule);nav.addEventListener('transitionend',schedule);
  schedule();
})();
