import {createServer} from 'vite';
import {createElement} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {mkdir,writeFile} from 'node:fs/promises';
const server=await createServer({server:{middlewareMode:true,hmr:false,ws:false},optimizeDeps:{noDiscovery:true,include:[]}, appType:'custom'});
try{
 const {default:ProjectArt}=await server.ssrLoadModule('/src/components/ProjectArt.tsx');
 const {projects}=await server.ssrLoadModule('/src/data/projects.ts');
 await mkdir('public/images/projects',{recursive:true});
 for(const project of projects.filter(p=>!p.cover&&!["foodlens","vayu"].includes(p.id)))await writeFile(`public/images/projects/${project.id}.svg`,renderToStaticMarkup(createElement(ProjectArt,{kind:project.kind,id:project.id,renderDiagram:true})));
}finally{await server.close();}
