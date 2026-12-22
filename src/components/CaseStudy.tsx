import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import type { Project } from '../data/projects';
import RequestLifecycle from './RequestLifecycle';
import ProjectArt from './ProjectArt';
const steps:Record<string,string[]>={
 expenses:['Request an expense by its ID.','Authenticate the account with Spring Security.','Check that this expense belongs to the signed-in user.','Apply the requested change to the authorized record.','Save the expense with its user relationship.'],
 ticketing:['Read the organization from the session.','Check access to the protected resource.','Verify that the role permits this action.','Restrict the ticket query to this organization.','Return the matching records through JDBC.'],
 foodlens:['Select a meal photo.','Prepare the image for analysis in Django.','Identify food in the image using Gemini.','Review the proposed meal and correct any details.','Store the reviewed meal for later retrieval.'],
 vayu:['Ask about a drone specification.','Find relevant passages from the indexed documents.','Retrieve the matching context from the vector store.','Call a calculation tool if the question needs it.','Use the retrieved context to form the answer.'],
 journal:['Submit a journal entry.','Route the entry request to a Spring controller.','Use MongoRepository to save the document.','Store the entry and its association with the user.']
};
export default function CaseStudy({project,onClose}:{project:Project|null;onClose:()=>void}){
 const ref=useRef<HTMLDialogElement>(null);
 const [shareStatus,setShareStatus]=useState("");
 useEffect(()=>setShareStatus(""),[project]);
 const share=async()=>{try{await navigator.clipboard.writeText(location.href);setShareStatus("Link copied")}catch{setShareStatus("Copy the address from your browser")}};
 useEffect(()=>{if(project){ref.current?.showModal();const prev=document.body.style.overflow;document.body.style.overflow='hidden';return()=>{document.body.style.overflow=prev;ref.current?.close();};}},[project]);
 return <dialog ref={ref} className="case-dialog" aria-labelledby="case-title" onCancel={onClose} onClick={e=>{if(e.target===ref.current)onClose();}}>{project&&<div className="case-content"><button className="icon-button close" onClick={onClose} aria-label="Close case study"><X size={22}/></button><p className="eyebrow">{project.category}</p><h2 id="case-title">{project.title}</h2><p className="case-lead">{project.summary}</p><div className="tags">{project.stack.map(s=><span key={s}>{s}</span>)}</div><ProjectArt kind={project.kind} id={`dialog-${project.id}`}/><p className="caption">{project.evidence}</p><h3>The problem</h3><p>{project.problem}</p><h3>The implementation</h3><p>{project.solution}</p><RequestLifecycle key={project.id} project={project} descriptions={steps[project.id]}/><h3>Engineering decisions</h3><ul>{project.decisions.map(d=><li key={d}>{d}</li>)}</ul><h3>Documented outcome</h3><p>{project.outcome}</p>{project.challenge&&<><h3>Engineering challenge</h3><p>{project.challenge}</p></>}{project.security&&<><h3>Security considerations</h3><p>{project.security}</p></>}<h3>Validation and limitations</h3><p>{project.validation}</p>{!project.repository&&<p className="caption">No verified public repository link is available for this implementation.</p>}<div className="project-actions"><button className="button secondary" onClick={share}>Copy case study link</button><span role="status">{shareStatus}</span>{project.repository&&<a className="button secondary" href={project.repository} target="_blank" rel="noreferrer">View repository</a>}{project.demo&&<a className="button secondary" href={project.demo} target="_blank" rel="noreferrer">Recorded demo</a>}</div></div>}</dialog>;
}
