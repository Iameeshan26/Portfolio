// The illustrations are rendered locally from original SVG geometry.
export const projectAssets = [
 {project:'expenses',path:'images/projects/expenses.svg',source:'Original SVG component',license:'Project source',screenshot:false,conceptual:true,procedural:true},
 {project:'ticketing',path:'images/projects/ticketing.svg',source:'Original SVG component',license:'Project source',screenshot:false,conceptual:true,procedural:true},
 {project:'foodlens',path:'images/projects/foodlens.svg',source:'Original SVG component',license:'Project source',screenshot:false,conceptual:true,procedural:true},
 {project:'vayu',path:'images/projects/vayu.svg',source:'Original SVG component',license:'Project source',screenshot:false,conceptual:true,procedural:true},
 {project:'journal',path:'images/projects/journal.svg',source:'Original SVG component',license:'Project source',screenshot:false,conceptual:true,procedural:true},
] as const;
export function validateProjectAssets(assets:readonly {project:string;path:string}[]){
 const paths=new Set<string>(),ids=new Set<string>();
 for(const item of assets){if(paths.has(item.path)||ids.has(item.project))return false;paths.add(item.path);ids.add(item.project);}return true;
}
