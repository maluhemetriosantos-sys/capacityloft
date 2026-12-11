// Rede de nós luminosos (canvas): pontos que derivam devagar, ligados por linhas finas; os «hubs» irradiam em leque.
(function(){
  const cv=document.querySelector('canvas.plx');if(!cv)return;
  const x=cv.getContext('2d');
  const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const rnd=(function(){let s=7771;return()=>((s=(s*1664525+1013904223)>>>0)/4294967296)})();
  let w=0,h=0,dpr=1,vis=true,raf=0,t=0,P=[];
  const HUBS=4,N=30;
  const init=()=>{P=[];
    for(let i=0;i<N;i++){
      const hub=i<HUBS;
      // mais densidade para a direita e para baixo, como na referência
      const px=.22+.78*Math.sqrt(rnd()),py=hub?.18+.74*rnd():.12+.88*Math.pow(rnd(),.7);
      P.push({x:px,y:py,vx:(rnd()-.5)*.00018,vy:(rnd()-.5)*.00018,hub,ph:rnd()*6.28,r:hub?2.6+rnd()*1.2:1.2+rnd()*.9});
    }};
  const size=()=>{dpr=Math.min(2,devicePixelRatio||1);w=cv.clientWidth;h=cv.clientHeight;cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr)};
  const draw=()=>{
    x.setTransform(dpr,0,0,dpr,0,0);x.clearRect(0,0,w,h);
    const L=Math.min(w,h)*.5,pts=P.map(p=>({X:p.x*w,Y:p.y*h,p}));
    x.lineWidth=1;
    for(let i=0;i<pts.length;i++){
      const a=pts[i];
      for(let j=i+1;j<pts.length;j++){
        const b=pts[j],hub=a.p.hub||b.p.hub,lim=hub?L*1.05:L*.55;
        const dx=a.X-b.X,dy=a.Y-b.Y,d=Math.sqrt(dx*dx+dy*dy);
        if(d>lim)continue;
        const al=Math.pow(1-d/lim,1.5)*(hub?.7:.4);
        x.strokeStyle='rgba(255,255,255,'+al.toFixed(3)+')';
        x.beginPath();x.moveTo(a.X,a.Y);x.lineTo(b.X,b.Y);x.stroke();
      }
    }
    for(const n of pts){
      const p=n.p,pulse=.65+.35*Math.sin(t*.02+p.ph),R=(p.hub?16:7)*pulse;
      const g=x.createRadialGradient(n.X,n.Y,0,n.X,n.Y,R);
      g.addColorStop(0,'rgba(255,255,255,'+(p.hub?.95:.7)+')');g.addColorStop(.25,'rgba(255,255,255,.28)');g.addColorStop(1,'rgba(255,255,255,0)');
      x.fillStyle=g;x.beginPath();x.arc(n.X,n.Y,R,0,6.2832);x.fill();
      x.fillStyle='#fff';x.beginPath();x.arc(n.X,n.Y,p.r*.6,0,6.2832);x.fill();
    }
  };
  const step=()=>{t++;
    for(const p of P){p.x+=p.vx;p.y+=p.vy;if(p.x<.15||p.x>1.02)p.vx*=-1;if(p.y<-.02||p.y>1.02)p.vy*=-1}
    draw();raf=vis?requestAnimationFrame(step):0};
  init();size();draw();
  addEventListener('resize',()=>{size();draw()});
  if(reduce)return;
  if('IntersectionObserver'in window)new IntersectionObserver(es=>es.forEach(e=>{vis=e.isIntersecting;if(vis&&!raf)raf=requestAnimationFrame(step)})).observe(cv);
  else raf=requestAnimationFrame(step);
})();
