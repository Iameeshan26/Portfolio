import {projects} from './projects';

export const projectAssets = projects.map(project=>({
 project:project.id,
 path:`images/projects/${project.id+'.svg'}`,
 source:project.evidence,
 screenshot:false,
 conceptual:true,
}));
export function validateProjectAssets(assets:readonly {project:string;path:string}[]){
 const paths=new Set<string>(),ids=new Set<string>();
 for(const item of assets){
  if(paths.has(item.path)||ids.has(item.project))return false;
  paths.add(item.path);ids.add(item.project);
 }
 return true;
}
