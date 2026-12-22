import {useEffect,useRef} from 'react';
import {chooseQuality,type Quality} from '../graphics/math';

const goldenAngle=Math.PI*(3-Math.sqrt(5));
function makeSphere(count:number){
 return Array.from({length:count},(_,i)=>{
  const y=1-2*(i+.5)/count;
  const radial=Math.sqrt(1-y*y);
  const angle=i*goldenAngle;
  return {x:radial*Math.cos(angle),y,z:radial*Math.sin(angle)};
 });
}
const fallback=makeSphere(700);

export default function ContactSphere({motion,quality}:{motion:boolean;quality:Quality}){
 const canvas=useRef<HTMLCanvasElement>(null);
 const pointer=useRef({x:0,y:0,active:false});
 useEffect(()=>{
  const element=canvas.current;
  const ctx=element?.getContext('2d');
  if(!element||!ctx||!motion)return;
  const tier=quality==='auto'?chooseQuality(innerWidth,navigator.hardwareConcurrency||4):quality;
  const points=makeSphere(tier==='low'?850:tier==='medium'?1400:2000);
  let frame=0,last=0,yaw=0,pitch=.18,width=0,height=0,dpr=1,visible=false;
  function resize(){
   const box=element!.getBoundingClientRect();
   width=box.width;height=box.height;dpr=Math.min(devicePixelRatio,1.5);
   element!.width=Math.round(width*dpr);element!.height=Math.round(height*dpr);
   ctx!.setTransform(dpr,0,0,dpr,0,0);
  }
  function draw(now:number){
   if(!visible||document.hidden)return;
   const dt=last?Math.min(.035,(now-last)/1000):.016;last=now;
   const p=pointer.current;
   yaw+=dt*(.18+(p.active?p.x*.63:0));
   pitch+=((.18+(p.active?p.y*.55:0))-pitch)*Math.min(1,dt*4);
   const sy=Math.sin(yaw),cy=Math.cos(yaw),sp=Math.sin(pitch),cp=Math.cos(pitch),radius=Math.min(width,height)*.37;
   ctx!.clearRect(0,0,width,height);
   const glow=ctx!.createRadialGradient(width/2,height/2,0,width/2,height/2,radius*1.35);
   glow.addColorStop(0,'rgba(85,137,206,.085)');glow.addColorStop(1,'rgba(85,137,206,0)');
   ctx!.fillStyle=glow;ctx!.fillRect(0,0,width,height);
   for(const point of points){
    const x=point.x*cy+point.z*sy,z=-point.x*sy+point.z*cy;
    const y=point.y*cp-z*sp,depth=point.y*sp+z*cp;
    const perspective=1+.15*depth;
    const px=x*radius*perspective,py=y*radius*perspective;
    const distance=Math.hypot(px/radius-p.x,py/radius-p.y);
    const highlight=p.active?Math.max(0,1-distance/.65):0;
    const light=(depth+1)*.5;
    const size=.65+light*.85+highlight*.7;
    ctx!.globalAlpha=.12+light*.7+highlight*.14;
    ctx!.fillStyle=highlight>.35?'#93caff':'#d1e4ff';
    ctx!.beginPath();ctx!.arc(width/2+px,height/2+py,size,0,Math.PI*2);ctx!.fill();
   }
   ctx!.globalAlpha=1;
   frame=requestAnimationFrame(draw);
  }
  const schedule=()=>{cancelAnimationFrame(frame);last=0;if(visible&&!document.hidden)frame=requestAnimationFrame(draw)};
  const intersection=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule()},{threshold:.01});
  const observer=new ResizeObserver(resize);observer.observe(element);resize();intersection.observe(element);
  document.addEventListener('visibilitychange',schedule);
  return()=>{cancelAnimationFrame(frame);intersection.disconnect();observer.disconnect();document.removeEventListener('visibilitychange',schedule)};
 },[motion,quality]);
 return <div className="contact-sphere" aria-hidden="true">
  {motion?<canvas ref={canvas} onPointerMove={event=>{
   const box=event.currentTarget.getBoundingClientRect();
   const radius=Math.min(box.width,box.height)*.37;
   pointer.current={x:(event.clientX-box.left-box.width/2)/radius,y:(event.clientY-box.top-box.height/2)/radius,active:true};
  }} onPointerLeave={()=>{pointer.current.active=false}} onPointerUp={event=>{if(event.pointerType!=='mouse')pointer.current.active=false}} onPointerCancel={()=>{pointer.current.active=false}}/>:
  <svg viewBox="0 0 400 400">{fallback.map((p,i)=><circle key={i} cx={200+p.x*148} cy={200+p.y*148} r={.7+(p.z+1)*.45} fill="#c3dcff" opacity={.12+(p.z+1)*.36}/>)}</svg>}
 </div>
}
