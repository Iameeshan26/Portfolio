import {useState} from 'react';
import type {Project} from '../data/projects';

export default function RequestLifecycle({project,descriptions}: {project:Project;descriptions?:string[]}){
 const [step,setStep]=useState(0);
 return <div className="lifecycle">
  <div className="lifecycle-heading"><h3>{project.id==='resolvex'?'Explore ticket creation':'Explore the request'}</h3><span>{step+1} / {project.flow.length}</span></div>
  <div className="lifecycle-nodes" aria-label="Request lifecycle">
   {project.flow.map((name,index)=><button key={name} className={step===index?'selected':''} aria-pressed={step===index} onClick={()=>setStep(index)}>
    <span className="lifecycle-number">{String(index+1).padStart(2,'0')}</span><span>{name}</span>
   </button>)}
  </div>
  {project.id==='resolvex'&&<div className="service-ownership" aria-label="Service database ownership">
   <span>Identity → Identity DB</span><span>Ticket → Ticket DB</span><span>Notification → Notification DB</span>
  </div>}
  <p className="flow-status" role="status">{(project.steps??descriptions)?.[step]??project.decisions[Math.min(step,project.decisions.length-1)]}</p>
  <div className="lifecycle-controls">
   <button type="button" onClick={()=>setStep(s=>Math.max(0,s-1))} disabled={step===0}>Previous</button>
   <button type="button" onClick={()=>setStep(s=>Math.min(project.flow.length-1,s+1))} disabled={step===project.flow.length-1}>Next step →</button>
  </div>
 </div>
}
