import {useEffect,useRef} from 'react';
import {profile} from '../data/profile';
import {chooseQuality,presets,type Quality} from '../graphics/math';
import {advance,sample,type Particle} from '../graphics/portrait';

export default function Portrait({motion,quality}:{motion:boolean;quality:Quality}){
 const image=useRef<HTMLImageElement>(null),canvas=useRef<HTMLCanvasElement>(null);
 useEffect(()=>{
  const img=image.current,el=canvas.current,ctx=el?.getContext('2d');
  if(!img||!el||!ctx)return;
  const host=el.parentElement!;
  let points:Particle[]=[],width=0,height=0,radius=90,x=-999,y=-999;
  let tapTimer=0,restTimer=0,visible=false,frame=0,last=0,release=0,slow=0,limit=1,idle=0;
  function resize(){
   if(!img!.naturalWidth)return;
   width=host.clientWidth;height=host.clientHeight;
   if(!width||!height)return;
   const preset=presets[quality==='auto'?chooseQuality(innerWidth,navigator.hardwareConcurrency||4):quality];
   const dpr=Math.min(devicePixelRatio,preset.dpr*limit);
   el!.width=width*dpr;el!.height=height*dpr;ctx!.setTransform(dpr,0,0,dpr,0,0);
   radius=Math.min(98,width*.139,height*.14);
   const source=document.createElement('canvas');
   source.width=width;source.height=height;
   const c=source.getContext('2d',{willReadFrequently:true});
   if(!c)return;
   const scale=Math.max(width/img!.naturalWidth,height/img!.naturalHeight);
   const w=img!.naturalWidth*scale,h=img!.naturalHeight*scale;
   const alignment=parseFloat(getComputedStyle(img!).objectPosition)/100;
   c.drawImage(img!,(width-w)*alignment,(height-h)*.5,w,h);
   points=sample(c.getImageData(0,0,width,height).data,width,height,Math.round(preset.count*limit));
   if(import.meta.env.DEV)el!.dataset.count=String(points.length);
  }
  function tick(now:number){
   frame=0;
   if(!visible||document.hidden)return;
   const active=x!==-999||now-release<1000;
   if(!active&&now-idle<85){
    restTimer=window.setTimeout(()=>{frame=requestAnimationFrame(tick)},80);
    return
   }
   const elapsed=now-last;
   if(active&&elapsed>36&&elapsed<95&&quality==='auto'&&limit===1&&++slow>20){limit=.72;resize()}
   last=now;
   const dt=Math.min(.032,elapsed/1000);
   const c=ctx!;
   c.clearRect(0,0,width,height);
   if(!active)idle=now;
   // At rest only a small, stable subset of highlights catches light.
   if(active)for(let i=0;i<points.length;i++){
    const p=points[i];
    const dx=p.ox-x,dy=p.oy-y;
    if((dx*dx+dy*dy<radius*radius||Math.abs(p.x-p.ox)+Math.abs(p.y-p.oy)+Math.abs(p.vx)+Math.abs(p.vy)>.025)){
     advance(p,x,y,radius,dt);
     const displacement=Math.hypot(p.x-p.ox,p.y-p.oy);
     const amount=Math.min(1,displacement/10);
     // Remove light at each source pixel before drawing its displaced sample.
     c.globalAlpha=amount*.32;c.fillStyle='#010205';
     c.fillRect(p.ox-1.1,p.oy-1.1,2.2,2.2);
    }
   }
   c.globalCompositeOperation='lighter';
   for(let i=0;i<points.length;i+=active?1:31){
    const p=points[i];
    const displacement=active?Math.abs(p.x-p.ox)+Math.abs(p.y-p.oy):0;
    if(displacement>.03){
     c.globalAlpha=Math.min(.72,displacement*.045);
     c.fillStyle=p.color;c.fillRect(p.x,p.y,p.size*.84,p.size*.84);
    }else if(i%31===0&&p.light>.38){
     c.globalAlpha=.26*Math.pow(Math.max(0,Math.sin(now*.0016+p.seed+(p.oy>height*.72?p.ox*.018:0))),8);
     c.fillStyle='#eff6ff';c.fillRect(p.ox,p.oy,p.size*.7,p.size*.7);
    }
   }
   c.globalAlpha=1;c.globalCompositeOperation='source-over';
   frame=requestAnimationFrame(tick);
  }
  const leave=()=>{if(x!==-999){x=y=-999;release=performance.now()}};
  const move=(e:PointerEvent)=>{
   clearTimeout(tapTimer);
   const rect=host.getBoundingClientRect();
   if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom||
    (e.target as Element)?.closest('a,button,select,header,dialog')){leave();return}
   if(x===-999){clearTimeout(restTimer);cancelAnimationFrame(frame);frame=requestAnimationFrame(tick)}
   x=e.clientX-rect.left;y=e.clientY-rect.top;
  };
  const up=(e:PointerEvent)=>{if(e.pointerType!=='mouse')tapTimer=window.setTimeout(leave,175)};
  const schedule=()=>{clearTimeout(restTimer);cancelAnimationFrame(frame);leave();
   if(!visible||document.hidden)for(const p of points){p.x=p.ox;p.y=p.oy;p.vx=p.vy=0}
   if(visible&&!document.hidden)frame=requestAnimationFrame(tick)};
  const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule()});
  const size=new ResizeObserver(resize);size.observe(host);observer.observe(host);
  img.addEventListener('load',resize);
  document.addEventListener('visibilitychange',schedule);
  const events={pointermove:move,pointerdown:move,pointercancel:leave,pointerup:up,blur:leave,scroll:leave};
  for(const [key,fn] of Object.entries(events))window.addEventListener(key,fn as EventListener,{passive:true});
  const exit=(e:PointerEvent)=>{if(e.pointerType==='mouse')leave()};
  document.documentElement.addEventListener('pointerleave',exit);
  return()=>{clearTimeout(restTimer);clearTimeout(tapTimer);cancelAnimationFrame(frame);observer.disconnect();size.disconnect();img.removeEventListener('load',resize);
   document.removeEventListener('visibilitychange',schedule);document.documentElement.removeEventListener('pointerleave',exit);
   for(const [key,fn] of Object.entries(events))window.removeEventListener(key,fn as EventListener)};
 },[motion,quality]);
 return <div className="portrait-wrap"><img ref={image} className="portrait" src={profile.portrait} fetchPriority="high" alt={`Silver particle portrait of ${profile.fullName}`}/>{motion&&<canvas ref={canvas} aria-hidden="true"/>}</div>
}
