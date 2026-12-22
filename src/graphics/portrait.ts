import {seedRandom,smooth} from './math';

export function sample(data:Uint8ClampedArray,w:number,h:number,budget:number){
 const random=seedRandom(17);
 const luminance=(i:number)=>(.2126*data[i]+.7152*data[i+1]+.0722*data[i+2])/255;
 const particles=[];
 // Uniform candidates followed by contrast-weighted rejection preserve fine edges.
 for(let n=0;n<budget*14 && particles.length<budget;n++){
  const x=random()*w,y=random()*h,i=4*(Math.floor(y)*w+Math.floor(x));
  const light=luminance(i);
  if(light<.048)continue;
  const contrast=Math.abs(light-luminance(Math.max(0,i-4)))+Math.abs(light-luminance(Math.max(0,i-w*4)));
  if(random()>.19+light*1.5+contrast*2)continue;
  particles.push({ox:x,oy:y,x,y,vx:0,vy:0,light,size:.7+light*1.2+random()*.6,
   color:'rgb('+data[i]+','+data[i+1]+','+data[i+2]+')',seed:random()*Math.PI*2});
 }
 return particles;
}
export type Particle=ReturnType<typeof sample>[number];
export function advance(p:Particle,x:number,y:number,r:number,dt:number){
 const dx=p.ox-x,dy=p.oy-y,d=Math.sqrt(dx*dx+dy*dy);
 const push=r*.29*smooth(1-d/r)*(.82+.18*Math.sin(p.seed))/Math.max(1,d);
 const damping=Math.exp(-15*dt);
 p.vx=(p.vx+(p.ox-p.x+dx*push)*178*dt)*damping;
 p.vy=(p.vy+(p.oy-p.y+dy*push)*178*dt)*damping;
 p.x+=p.vx*dt;p.y+=p.vy*dt;
}
