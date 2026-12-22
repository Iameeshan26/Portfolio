import {projects,type Project} from '../data/projects';
import {asset} from '../data/profile';

export default function ProjectArt({id}:{kind:Project['kind'];id:string}){
 const project=projects.find(p=>p.id===id.replace(/^dialog-/,''))!;
 return <img className="project-visual evidence-image" src={asset('images/projects/'+project.id+'.svg')} alt={id.startsWith('dialog-')?project.title+' conceptual illustration':''} loading="lazy" decoding="async"/>;
}
