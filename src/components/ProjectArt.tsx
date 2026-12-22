import {projects,type Project} from '../data/projects';
import {asset} from '../data/profile';
import {projectIllustrationPath} from '../data/projectAssets';

export default function ProjectArt({id}:{kind:Project['kind'];id:string}){
 const project=projects.find(p=>p.id===id.replace(/^dialog-/,''))!;
 return <img className="project-visual evidence-image" src={asset(projectIllustrationPath(project.id))} alt={id.startsWith('dialog-')?project.title+' conceptual illustration':''} loading="lazy" decoding="async"/>;
}
