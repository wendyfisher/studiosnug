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
    ['coffee',463,371,null,9,'nearly-empty-coffee'],
    ['knife',426,374,null,-34,'jam-knife'],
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
  function put(id,x,y,w,root){
    const p=props.find(p=>p.id===id);w=Math.max(24,w);
    const h=w*p.h/p.w;
    x=clamp(x,w*.58,root.width-w*.58);y=clamp(y,h*.60,root.height-h*.60);
    p.node.style.width=w+'px';p.node.style.left=x+'px';p.node.style.top=y+'px';
    return {x:x-w*.53,y:y-h*.53,right:x+w*.53,bottom:y+h*.53,cx:x,cy:y,w,h};
  }
  // Keep the three framing props completely inside the crocheted header even when tilted.
  // Their rotated footprints are used for crumb avoidance, rather than forcing them into a row.
  function putFraming(id,x,y,w,root){
    const p=props.find(p=>p.id===id), angle=p.angle*Math.PI/180;
    w=Math.max(24,w);
    const h=w*p.h/p.w;
    const halfX=(Math.abs(Math.cos(angle))*w+Math.abs(Math.sin(angle))*h)/2;
    const halfY=(Math.abs(Math.sin(angle))*w+Math.abs(Math.cos(angle))*h)/2;
    x=clamp(x,halfX+5,root.width-halfX-5);
    y=clamp(y,halfY+5,root.height-halfY-5);
    p.node.style.width=w+'px';p.node.style.left=x+'px';p.node.style.top=y+'px';
    return {x:x-halfX,y:y-halfY,right:x+halfX,bottom:y+halfY,cx:x,cy:y,w,h};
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
    const root=header.getBoundingClientRect(),g=bounds(glass,root),frame=bounds(wrap,root);
    if(!root.width||!g.h)return;
    scene.hidden=false;extra.style.display='';
    canvas(svg,root.width,root.height);
    const r=rng(81523), placed=[];
    const links=[...nav.querySelectorAll('a')].map(a=>bounds(a,root));
    const title=wrap.querySelector('.stuffed-banner-letters');
    const brand=title?bounds(title,root):bounds(wrap.querySelector('.brand'),root);
    const blocked=[g,brand,...links];
    const left=frame.x,right=frame.right,W=frame.w;
    const topY=Math.max(24,brand.y*.48);
    // Irregular crumb islands, not rows, arcs or equally spaced breadcrumb paths.
    // A soft Gaussian falloff creates clumps and isolated outliers, without a hard elliptical edge.
    function messy(x,y,sx,sy,count,obstacles,scale=1){
      const normal=()=>Math.sqrt(-2*Math.log(Math.max(.00001,r())))*Math.cos(2*Math.PI*r());
      let done=0;
      for(let k=0;k<count*12&&done<count;k++){
        const xx=x+normal()*sx, yy=y+normal()*sy;
        const w=(1.6+Math.pow(r(),3)*11)*scale;
        if(xx<w||yy<w||xx>root.width-w||yy>root.height-w||obstacles.some(p=>near(p,xx,yy,w*.5)))continue;
        crumb(svg,xx,yy,w,r);done++;
      }
    }
    if(compact.matches){
      const y=g.bottom+11, narrow=W<470;
      // Mobile: a low diagonal knife, a high biscuit and a crooked note at the other edge.
      const upperKnife=putFraming('knife',left+W*.055,brand.y*.78,Math.min(106,W*.23),root);
      const upperNote=putFraming('warning',right-W*.035,brand.y*.57,Math.min(92,W*.21),root);
      const biscuitSpot=putFraming('biscuit',left+W*.57,brand.y*.24,Math.min(69,W*.15),root);
      placed.push(upperKnife,upperNote,biscuitSpot);
      placed.push(put('coffee',left+W*.45,y+47,Math.min(106,W*.25),root));
      placed.push(put('wrapper',left+W*.84,y+35,Math.min(97,W*.23),root));
      placed.push(put('truffle',left+W*.69,y+(narrow?95:83),Math.min(55,W*.13),root));
      placed.push(put('note',left+W*.34,y+(narrow?110:91),Math.min(118,W*.29),root));
      const obstacles=[...blocked,...placed];
      // Let photographic crumbs tuck beneath the biscuit's irregular silhouette.
      const aroundBiscuit=[...blocked,...placed.filter(p=>p!==biscuitSpot)];
      messy(biscuitSpot.cx+12,biscuitSpot.cy+13,15,9,31,aroundBiscuit,.85);
      messy(biscuitSpot.cx-18,biscuitSpot.cy-9,12,12,12,aroundBiscuit,.8);
      messy(upperKnife.cx+upperKnife.w*.40,upperKnife.cy+8,18,13,13,obstacles,.75);
      messy(left+W*.87,y+72,19,19,27,obstacles,.8);
      messy(left+W*.42,topY+6,W*.11,10,14,obstacles,.7);
    }else{
      const S=Math.min(1.12,W/1120);
      const L=Math.max(70,g.x-left),R=Math.max(70,right-g.right);
      // Accidentally frame the lettering: a low left knife, high off-centre biscuit and mid-height
      // right note. Use the actual outer crochet gutters where available; never align their centres.
      const knifeWidth=Math.min(151*S,brand.y*1.16);
      const noteWidth=Math.min(128*S,brand.y*1.16);
      const leftGutter=brand.x, rightGutter=root.width-brand.right;
      const knifeY=leftGutter>knifeWidth*1.15?brand.y+brand.h*.22:brand.y*.88;
      const noteY=rightGutter>noteWidth*1.18?brand.y+brand.h*.06:brand.y*.59;
      const knife=putFraming('knife',Math.min(left+W*.045,brand.x*.62),knifeY,knifeWidth,root);
      const biscuitSpot=putFraming('biscuit',left+W*.59,brand.y*.19,Math.min(88*S,brand.y*.85),root);
      const warning=putFraming('warning',Math.max(right-W*.025,brand.right+rightGutter*.46),noteY,noteWidth,root);
      const coffee=put('coffee',left+L*.43,g.y+g.h*.38,Math.min(L*.81,137*S),root);
      const wrapper=put('wrapper',g.right+R*.52,g.y+g.h*.32,Math.min(R*.78,124*S),root);
      const truffle=put('truffle',g.right+R*.68,g.y+g.h*.63,Math.min(R*.42,65*S),root);
      const note=put('note',g.right+R*.45,g.y+g.h*.88,Math.min(R*.84,145*S),root);
      placed.push(knife,biscuitSpot,warning,coffee,wrapper,truffle,note);
      const obstacles=[...blocked,...placed];
      const aroundBiscuit=[...blocked,...placed.filter(p=>p!==biscuitSpot)];
      const bx=biscuitSpot.cx,by=biscuitSpot.cy;
      // One dense messy spill at the bite, a smaller clump opposite, and distant individual fragments.
      // There is no circular border, spline, or series of evenly spaced dots around the cookie.
      messy(bx+19*S,by+13*S,15*S,10*S,41,aroundBiscuit);
      messy(bx-23*S,by+19*S,10*S,16*S,18,aroundBiscuit,.86);
      messy(bx+48*S,by-14*S,21*S,12*S,12,aroundBiscuit,.74);
      messy(bx-61*S,by+25*S,17*S,13*S,7,aroundBiscuit,.71);
      messy(knife.cx+knife.w*.39,knife.cy+13,19*S,14*S,12,obstacles,.85);
      messy(wrapper.cx-16,wrapper.cy+22,22*S,25*S,30,obstacles);
      messy(truffle.cx+12,truffle.cy+17,16*S,16*S,14,obstacles,.83);
      messy(coffee.cx-15,coffee.cy+22,26*S,21*S,19,obstacles,.81);
      messy(bx-86*S,by+19*S,32*S,18*S,13,obstacles,.75);
      // Stray crumbs on the edges of the blanket; avoid mirror symmetry and navigation labels.
      messy(left+6,brand.y+brand.h*.32,24,55,14,obstacles,.8);
      messy(right-8,brand.y+brand.h*.71,23,44,11,obstacles,.72);
      messy(left+W*.23,brand.bottom+8,44,16,9,obstacles,.72);
      messy(left+W*.73,brand.bottom+5,38,13,6,obstacles,.65);
      links.forEach((p,i)=>{if([0,3,6].includes(i))messy(p.x+p.w*(.25+r()*.5),p.bottom+8,23,11,4+i%3,obstacles,.72)});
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
  if(typeof ResizeObserver==='function'){const ro=new ResizeObserver(schedule);ro.observe(header);ro.observe(wrap);ro.observe(main);ro.observe(glass);ro.observe(nav)}
  window.addEventListener('resize',schedule,{passive:true});window.addEventListener('load',schedule,{once:true});forced.addEventListener('change',schedule);compact.addEventListener('change',schedule);nav.addEventListener('transitionend',schedule);
  schedule();
})();
