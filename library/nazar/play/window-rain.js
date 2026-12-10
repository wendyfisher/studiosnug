/* Dad's kitchen: atmospheric rain only. All positions in master-photo pixels. */
(() => {
  'use strict';
  const canvas = document.getElementById('window-rain');
  if (!canvas || !canvas.getContext || !window.matchMedia) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const forced = matchMedia('(forced-colors: active)');
  const W = 1672, H = 941;
  // Inset from wooden mullions. Cut around foreground faucet and soap pump.
  const panes = [
    {x:963,y:0,w:209,h:291,points:[[963,0],[1172,0],[1171,289],[1148,289],[1138,280],[1118,280],[1101,289],[963,291]]},
    {x:1212,y:0,w:264,h:285,points:[[1212,0],[1476,0],[1474,282],[1300,285],[1300,278],[1292,278],[1292,256],[1271,254],[1271,263],[1279,265],[1278,278],[1267,285],[1212,285]]}
  ];
  const between = (a,b) => a+Math.random()*(b-a);
  const rain = panes.map(p => ({
    p,
    distant:Array.from({length:25},()=>({x:between(p.x,p.x+p.w),y:between(-25,p.h),v:between(78,166),len:between(7,19),alpha:between(.025,.105)})),
    drops:Array.from({length:19},()=>({x:between(p.x+3,p.x+p.w-3),y:between(0,p.h),r:between(.65,1.7),v:between(5,19),wait:between(0,7),phase:between(0,6.28),trail:between(8,28)}))
  }));
  let frame=0,last=0,scale=1,offsetX=0,offsetY=0,dpr=1,viewW=0,viewH=0;
  function resize(){
    const box=canvas.getBoundingClientRect();
    viewW=box.width;viewH=box.height;
    if(!viewW||!viewH)return;
    dpr=Math.min(window.devicePixelRatio||1,1.5);
    canvas.width=Math.round(viewW*dpr);canvas.height=Math.round(viewH*dpr);
    scale=Math.max(viewW/W,viewH/H);
    offsetX=(viewW-W*scale)/2;offsetY=(viewH-H*scale)/2;
  }
  function draw(dt){
    ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,canvas.width,canvas.height);
    if(!viewW||!viewH)return;
    ctx.setTransform(scale*dpr,0,0,scale*dpr,offsetX*dpr,offsetY*dpr);
    for(const {p,distant,drops} of rain){
      ctx.save();ctx.beginPath();
      p.points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));
      ctx.closePath();ctx.clip();
      for(const a of distant){
        a.y+=a.v*dt;a.x-=a.v*.09*dt;
        if(a.y>p.h+20||a.x<p.x-20){a.y=between(-55,-5);a.x=between(p.x,p.x+p.w+15);}
        ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(a.x+a.len*.09,a.y-a.len);
        ctx.lineWidth=.65;ctx.strokeStyle='rgba(177,207,247,'+a.alpha+')';ctx.stroke();
      }
      for(const a of drops){
        if(a.wait>0)a.wait-=dt;
        else{
          a.phase+=dt*1.8;a.y+=a.v*dt*(1+.25*Math.sin(a.phase));a.x+=Math.sin(a.phase)*dt*.85;
          if(a.y>p.h+3){a.x=between(p.x+3,p.x+p.w-3);a.y=between(-8,12);a.wait=between(1,7);a.v=between(5,19);}
          // Occasionally merge nearby flowing beads into a larger, faster one.
          for(const b of drops){
            if(b===a||b.wait>0||b.r>=a.r)continue;
            if(Math.abs(a.x-b.x)<1.5&&Math.abs(a.y-b.y)<2){
              a.r=Math.min(2.4,Math.sqrt(a.r*a.r+b.r*b.r));a.v=Math.min(29,a.v+2);
              b.y=between(-7,5);b.x=between(p.x+3,p.x+p.w-3);b.wait=between(2,8);
            }
          }
          const g=ctx.createLinearGradient(a.x,a.y-a.trail,a.x,a.y);
          g.addColorStop(0,'rgba(146,186,230,0)');g.addColorStop(1,'rgba(146,186,230,.24)');
          ctx.beginPath();ctx.moveTo(a.x+Math.sin(a.phase)*1.2,a.y-a.trail);ctx.quadraticCurveTo(a.x-.7,a.y-8,a.x,a.y);
          ctx.lineWidth=a.r*.65;ctx.strokeStyle=g;ctx.stroke();
        }
        // Dark refractive edge and tiny cool highlight, rather than white dots.
        ctx.beginPath();ctx.ellipse(a.x+.25,a.y+.6,a.r,a.r*1.4,0,0,Math.PI*2);
        ctx.fillStyle='rgba(7,21,42,.27)';ctx.fill();
        ctx.beginPath();ctx.ellipse(a.x-.35,a.y-.25,a.r*.56,a.r*.75,0,0,Math.PI*2);
        ctx.fillStyle='rgba(188,216,250,.39)';ctx.fill();
      }
      ctx.restore();
    }
  }
  const allowed=()=>!document.hidden&&!reduced.matches&&!forced.matches;
  function tick(now){
    if(!allowed()){frame=0;return;}
    if(!last||now-last>=32){
      draw(last?Math.min(.075,(now-last)/1000):0);last=now;
    }
    frame=requestAnimationFrame(tick);
  }
  function sync(){
    if(frame)cancelAnimationFrame(frame);frame=0;last=0;
    if(allowed()){resize();frame=requestAnimationFrame(tick);}
    else {ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,canvas.width,canvas.height);}
  }
  window.addEventListener('resize',sync,{passive:true});
  document.addEventListener('visibilitychange',sync);
  for(const q of [reduced,forced]){
    if(q.addEventListener)q.addEventListener('change',sync);else if(q.addListener)q.addListener(sync);
  }
  sync();
})();
