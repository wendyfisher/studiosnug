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
    if(forced.matches||!glass.complete||!glass.naturalWidth||!crumbReady){scene.hidden=true;extra.style.display='none';return}
    const K=knife?.getBoundingClientRect().width||0;
    if(!K)return;
    if(seam)seam.style.setProperty('--knife-seam-width',(K*4.5/8)+'px');
    main.style.setProperty('--knife-portrait-width',(K*2/3)+'px');
    // Two asymmetrical bands of wreckage on the continuous crochet, between
    // the header and game introduction. Reserve space instead of shrinking props.
    const a=footprint(props.find(p=>p.id==='biscuit'),K),b=footprint(props.find(p=>p.id==='warning'),K);
    const c=footprint(props.find(p=>p.id==='wrapper'),K),d=footprint(props.find(p=>p.id==='truffle'),K),e=footprint(props.find(p=>p.id==='note'),K);
    const gap=Math.max(10,K*.035);
    const band1=2*Math.max(a.hy,b.hy)+gap*2;
    const band2=2*Math.max(c.hy,d.hy,e.hy)+gap*2;
    // Third band on very narrow layouts when rotated bounds cannot fit.
    const W=wrap.getBoundingClientRect().width;
    const split=2*(c.hx+d.hx+e.hx)+4*gap>W;
    const depth=Math.ceil(band1+band2+(split?2*e.hy+gap:0)+gap*2);
    const value=depth+'px';
    if(wrap.style.getPropertyValue('--caper-reserve')!==value)wrap.style.setProperty('--caper-reserve',value);
    const root=header.getBoundingClientRect(),g=bounds(glass,root),frame=bounds(wrap,root);
    if(!root.width||!g.h)return;
    scene.hidden=false;extra.style.display='';
    canvas(svg,root.width,root.height);
    const r=rng(81523),left=frame.x;
    const top=g.bottom+gap*2;
    const y1=top+Math.max(a.hy,b.hy);
    const biscuitSpot=place('biscuit',left+W*.25,y1+gap*.22,K,root);
    const warning=place('warning',left+W*.76,y1-gap*.15,K,root);
    const y2=top+band1+Math.max(c.hy,d.hy,e.hy);
    const wrapper=place('wrapper',left+W*.19,y2+gap*.2,K,root);
    const truffle=place('truffle',left+W*(split?.62:.46),y2-gap*.25,K,root);
    const note=place('note',left+W*(split?.57:.77),split?top+band1+band2+e.hy:y2+gap*.18,K,root);
    const links=[...nav.querySelectorAll('a')].map(x=>bounds(x,root));
    const blocked=[g,...links,bounds(knife,root),warning,wrapper,truffle,note];
    const crumbScale=K/500;
    const bx=biscuitSpot.cx,by=biscuitSpot.cy;
    // Dense, irregular photographic fragments at the bite; scattered strays.
    cluster(svg,r,root,bx+a.hx*.65,by+a.hy*.75,K*.12,K*.07,43,blocked,crumbScale);
    cluster(svg,r,root,bx-a.hx*.68,by+a.hy*.5,K*.065,K*.06,19,blocked,crumbScale*.8);
    cluster(svg,r,root,wrapper.cx+c.hx*.8,wrapper.cy+c.hy*.7,K*.065,K*.04,18,[...blocked,biscuitSpot],crumbScale*.75);
    cluster(svg,r,root,truffle.cx+d.hx*.8,truffle.cy+d.hy*.7,K*.045,K*.045,12,[...blocked,biscuitSpot],crumbScale*.7);
    cluster(svg,r,root,left+W*.48,top+band1-gap*.4,K*.14,K*.025,9,[...blocked,biscuitSpot],crumbScale*.6);
    // A few fugitives elsewhere on the homepage: gutters and actual gaps, never over copy or controls.
    const mr=main.getBoundingClientRect();if(!mr.width||!mr.height)return;
    canvas(extra,mr.width,mr.height);
    const protectedAreas=[...main.querySelectorAll('.menagerie-eyebrow,.hero-copy:not(.hero-cta-center),.workshop-story,.family-portrait,.explore-library-cta,.library-charm-divider,.leash-assemblage,.closing-monster-seam')].map(e=>bounds(e,mr));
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
