import {useEffect,useRef,useState} from 'react';
import {seedRandom,smooth,type Quality} from '../graphics/math';
import {skills} from '../data/profile';

// Levels reflect the type of evidence in the portfolio, not measured proficiency.
export const competency = [
 {label:'JAVA / SPRING',level:3,projects:['resolvex','expenses','ticketing','journal']},
 {label:'DATA',level:3,projects:['resolvex','vayu','locus','expenses','ticketing','journal']},
 {label:'APPLIED AI',level:3,projects:['foodlens','vayu','fracture','logistics']},
 {label:'FRONTEND',level:3,projects:['resolvex','logistics','vayu','locus']},
 {label:'TOOLS',level:2,projects:['resolvex','logistics','locus','journal']},
 {label:'CORE CS',level:2,projects:['resolvex','logistics','fracture','ticketing','expenses']},
];
const size=480, center={x:240,y:240},radius=155;
const point=(index:number,scale=1)=>({x:center.x+Math.sin(index*Math.PI/3)*radius*scale,y:center.y-Math.cos(index*Math.PI/3)*radius*scale});
const vertices=competency.map((c,i)=>point(i,c.level/3));
const polygon=(points:{x:number;y:number}[])=>points.map(p=>p.x+','+p.y).join(' ');
const paths=vertices.flatMap((v,i)=>[
 {a:center,b:v,axis:i,neighbor:i},
 {a:v,b:vertices[(i+1)%6],axis:i,neighbor:(i+1)%6},
]);
type Props={focus:number;selected:number;onPreview:(i:number|null)=>void;onSelect:(i:number)=>void;motion:boolean;quality:Quality};
export default function Network({focus,selected,onPreview,onSelect,motion,quality}:Props){
 const host=useRef<HTMLDivElement>(null),canvas=useRef<HTMLCanvasElement>(null);
 const cursor=useRef({x:-1000,y:-1000}),active=useRef(focus);
 const [entered,setEntered]=useState(false);
 useEffect(()=>{active.current=focus},[focus]);
 useEffect(()=>{
  const element=host.current!, surface=canvas.current;
  const ctx=surface?.getContext('2d');
  let frame=0,visible=false,start=0,last=0,elapsed=0,slow=0;
  let limit=quality==='low'||(quality==='auto'&&innerWidth<768)?110:quality==='high'?220:170;
  const random=seedRandom(27);
  const particles=Array.from({length:220},(_,i)=>({path:paths[i%paths.length],phase:random(),speed:.07+random()*.14,seed:random(),dx:0,dy:0}));
  const resize=()=>{
   if(!surface||!ctx)return;
   const width=surface.clientWidth;
   surface.width=surface.height=Math.round(width*Math.min(devicePixelRatio,1.5));
   ctx.setTransform(surface.width/size,0,0,surface.height/size,0,0);
  };
  const tick=(now:number)=>{
   if(!visible||document.hidden||!ctx)return;
   if(!start)start=now;
   const dt=last?Math.min(.05,(now-last)/1000):.016;
   if(last&&now-last>35&&++slow>30&&quality==='auto'){limit=Math.max(100,limit-20);slow=0}
   last=now;elapsed+=dt;
   ctx.clearRect(0,0,size,size);
   const assembled=smooth((now-start)/950);
   for(let i=0;i<limit;i++){
    const p=particles[i],path=p.path,lit=path.axis===active.current||path.neighbor===active.current;
    p.phase=(p.phase+dt*p.speed*(lit?1.75:1))%1;
    const t=p.phase,x=path.a.x+(path.b.x-path.a.x)*t,y=path.a.y+(path.b.y-path.a.y)*t;
    const dx=x-cursor.current.x,dy=y-cursor.current.y,d=Math.hypot(dx,dy);
    const force=17*smooth(1-d/72)/Math.max(1,d);
    const easing=1-Math.exp(-dt*9);
    p.dx+=(dx*force-p.dx)*easing;p.dy+=(dy*force-p.dy)*easing;
    const scatter=(1-assembled)*38;
    ctx.globalAlpha=assembled*(lit?.78:.33)*(.65+.35*Math.sin(t*Math.PI));
    ctx.fillStyle=lit?'#8ebaff':'#e0e7f0';
    ctx.beginPath();ctx.arc(x+p.dx+Math.cos(p.seed*6.28)*scatter,y+p.dy+Math.sin(p.seed*6.28)*scatter,lit?1.15:.78,0,Math.PI*2);ctx.fill();
   }
   const pulse=vertices[active.current], phase=(elapsed*.7)%1;
   ctx.globalAlpha=.65*Math.sin(phase*Math.PI);ctx.fillStyle='#b7d6ff';
   ctx.beginPath();ctx.arc(pulse.x+(center.x-pulse.x)*phase,pulse.y+(center.y-pulse.y)*phase,2,0,Math.PI*2);ctx.fill();
   ctx.globalAlpha=1;
   frame=requestAnimationFrame(tick);
  };
  const schedule=()=>{cancelAnimationFrame(frame);last=0;if(visible&&!document.hidden&&motion&&ctx)frame=requestAnimationFrame(tick)};
  const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(visible)setEntered(true);schedule()},{threshold:.1});
  observer.observe(element);const resizeObserver=new ResizeObserver(resize);resizeObserver.observe(element);resize();
  document.addEventListener('visibilitychange',schedule);
  return ()=>{cancelAnimationFrame(frame);observer.disconnect();resizeObserver.disconnect();document.removeEventListener('visibilitychange',schedule)};
 },[motion,quality]);
 return <div ref={host} className="radar">
  <h3>Computer Science Competency Radar</h3>
  <div className={`radar-plot ${entered||!motion?'entered':''}`} onPointerMove={e=>{
   const bounds=e.currentTarget.getBoundingClientRect();
   const x=(e.clientX-bounds.left)*size/bounds.width,y=(e.clientY-bounds.top)*size/bounds.height;
   cursor.current={x,y};
   if(e.pointerType==='mouse'){
    const distances=vertices.map(v=>Math.hypot(v.x-x,v.y-y));
    const nearest=Math.min(...distances);
    onPreview(nearest<68?distances.indexOf(nearest):null);
   }
  }} onPointerLeave={()=>{cursor.current={x:-1000,y:-1000};onPreview(null)}} onPointerUp={e=>{if(e.pointerType!=='mouse')cursor.current={x:-1000,y:-1000}}} onPointerCancel={()=>{cursor.current={x:-1000,y:-1000};onPreview(null)}}>
   <svg viewBox="0 0 480 480" aria-label="Six-axis competency radar" className="radar-svg">
    <g className="radar-grid">
     {[1,2,3].map(level=><polygon key={level} points={polygon(competency.map((_,i)=>point(i,level/3)))}/>)}
     {competency.map((_,i)=>{const p=point(i);return <line key={i} x1={240} y1={240} x2={p.x} y2={p.y} className={i===focus?'lit':''}/>})}
    </g>
    <polygon className="radar-area" points={polygon(vertices)}/>
    {vertices.map((p,i)=>{const next=vertices[(i+1)%6];return <line key={i} className={`radar-edge ${i===focus||(i+1)%6===focus?'lit':''}`} x1={p.x} y1={p.y} x2={next.x} y2={next.y}/>})}
    {competency.map((c,i)=>{const p=vertices[i],label=point(i,1.18);return <g key={c.label} className={`radar-node ${focus===i?'lit':''}`} role="button" tabIndex={0} aria-label={`Select ${skills[i].name}, ${c.label}, level ${c.level} of 3`} aria-pressed={selected===i} onClick={()=>{onSelect(i);onPreview(null)}} onFocus={()=>onPreview(i)} onBlur={()=>onPreview(null)} onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();onSelect(i);onPreview(null)}}}>
     <line x1={p.x} y1={p.y} x2={label.x} y2={label.y} stroke="transparent" strokeWidth="28"/><circle cx={p.x} cy={p.y} r="18" fill="transparent"/><circle className="node-ring" cx={p.x} cy={p.y} r="7"/><circle className="node-core" cx={p.x} cy={p.y} r="3"/>
     <text x={label.x} y={label.y} textAnchor="middle" dominantBaseline="middle">{c.label}</text>
    </g>})}
   </svg>
   {motion&&<canvas ref={canvas} aria-hidden="true"/>}
  </div>
  <p className="radar-scale">1 · Learning &nbsp; 2 · Practiced &nbsp; 3 · Project-applied</p>
  <p className="radar-note">Illustrative levels based on portfolio evidence.</p>
 </div>
}
