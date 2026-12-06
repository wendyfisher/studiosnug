/* The Great Biscuit Theft: measure the selected pumpkin plaque and the glass.
 * No polling, random animation, layout changes, or clickable decoration. */
(() => {
  const wrap=document.querySelector('.workbench-home header>.wrap');
  const scene=wrap?.querySelector('.biscuit-theft');
  const glass=wrap?.querySelector('.header-glass-link .flourish-tagline img');
  const nav=wrap?.querySelector('nav[aria-label="Main navigation"]');
  if(!scene||!glass||!nav)return;
  const svg=scene.querySelector('svg'), biscuit=scene.querySelector('img');
  const media=matchMedia('(min-width:1050px) and (forced-colors:none)');
  const uri='/assets/materials/mischief/biscuit-crumbs.webp?v=7a154f6c';
  const NS='http://www.w3.org/2000/svg';
  // Actual photographic crumbs isolated by their alpha-component bounds.
  const crops=[[183,6,96,65],[101,172,78,74],[239,107,80,54],[155,81,57,55],[42,291,49,42],[216,220,45,44],[281,54,34,32],[5,277,29,25],[120,47,25,20],[131,322,22,22],[233,81,22,21],[80,206,20,21],[117,133,17,20],[200,182,18,19],[172,169,16,16]];
  let queued=false,crumbReady=false;
  function draw(){
    queued=false;
    const current=nav.querySelector('a[aria-current="page"].has-pumpkin-nest');
    const nest=current?.querySelector('.pumpkin-nav-nest');
    if(!media.matches||!current||!nest||!glass.complete||!glass.naturalWidth||!biscuit.complete||!biscuit.naturalWidth||!crumbReady){scene.hidden=true;return}
    const root=wrap.getBoundingClientRect(),g=glass.getBoundingClientRect(),n=nest.getBoundingClientRect(),navR=nav.getBoundingClientRect();
    const margin=g.left-root.left;
    if(margin<80||g.height<80||!root.width){scene.hidden=true;return}
    const size=Math.min(82,margin*.63);
    // Start alongside the left half of the glass; approach the base of the occupied plaque.
    const bx=Math.max(size*.64,margin*.55),by=g.top-root.top+g.height*.61;
    const ex=Math.max(16,Math.min(margin-12,n.left-root.left+n.width*.49));
    const ey=Math.max(n.bottom-root.top+5,navR.bottom-root.top-3);
    const sy=by-size*.47;
    if(sy-ey<30){scene.hidden=true;return}
    scene.hidden=false;
    biscuit.style.width=size+'px';biscuit.style.left=bx+'px';biscuit.style.top=by+'px';
    svg.setAttribute('viewBox','0 0 '+root.width+' '+root.height);
    svg.replaceChildren();
    const count=Math.max(5,Math.min(15,Math.round((sy-ey)/13)));
    const jit=[0,6,-4,7,-5,2,-6,4,0,-4,6,-3,2,0,4];
    for(let j=0;j<count;j++){
      const t=(j+1)/(count+1);
      const x=Math.max(9,Math.min(margin-9,bx+(ex-bx)*t-Math.sin(Math.PI*t)*margin*.17+jit[j]));
      const y=sy+(ey-sy)*t;
      const [cx,cy,cw,ch]=crops[(j*7+3)%crops.length];
      const width=[12,6,10,4,8,5,11,4,7,5,9,3,6,4,4][j]*(1-t*.28);
      const height=width*ch/cw;
      const part=document.createElementNS(NS,'svg');
      part.setAttribute('x',x-width/2);part.setAttribute('y',y-height/2);
      part.setAttribute('width',width);part.setAttribute('height',height);
      part.setAttribute('viewBox',cx+' '+cy+' '+cw+' '+ch);
      part.setAttribute('overflow','hidden');
      const image=document.createElementNS(NS,'image');
      image.setAttribute('href',uri);image.setAttribute('width','324');image.setAttribute('height','362');
      part.append(image);svg.append(part);
    }
  }
  function schedule(){if(!queued){queued=true;requestAnimationFrame(draw)}}
  const crumbs=new Image();crumbs.onload=()=>{crumbReady=true;schedule()};crumbs.onerror=()=>{scene.hidden=true};crumbs.src=uri;
  glass.addEventListener('load',schedule);glass.addEventListener('error',()=>{scene.hidden=true});
  biscuit.addEventListener('load',schedule);biscuit.addEventListener('error',()=>{scene.hidden=true});
  new MutationObserver(schedule).observe(nav,{childList:true,subtree:true,attributes:true,attributeFilter:['class','aria-current']});
  if(typeof ResizeObserver==='function')new ResizeObserver(schedule).observe(wrap);
  window.addEventListener('resize',schedule,{passive:true});media.addEventListener('change',schedule);
  nav.addEventListener('transitionend',schedule);
  schedule();
})();
