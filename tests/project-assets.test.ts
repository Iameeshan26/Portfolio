import {describe,it,expect} from 'vitest';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {projectAssets,validateProjectAssets} from '../src/data/projectAssets';
import {projects} from '../src/data/projects';
describe('project illustrations',()=>{
 it('has a unique cover for every verified project',()=>{expect(validateProjectAssets(projectAssets)).toBe(true);expect(projectAssets.map(a=>a.project).sort()).toEqual(projects.map(p=>p.id).sort());});
 it('ships distinct cover content',()=>{const hashes=projectAssets.map(a=>createHash('sha256').update(readFileSync(`public/${a.path}`)).digest('hex'));expect(new Set(hashes).size).toBe(hashes.length);});
 it('uses pictorial illustrations at fresh URLs for the previously cached project covers',()=>{
  for(const id of ['expenses','journal','ticketing']){
   const art=projectAssets.find(a=>a.project===id)!;
   expect(art.path).toContain('-illustration.svg');
   expect(readFileSync(`public/${art.path}`,'utf-8')).not.toMatch(/IMPLEMENTATION EVIDENCE|<text|GET \/|POST \/|PUT \/|Request \+ scope/);
  }
 });
 it('rejects duplicate cover paths and identifiers',()=>{expect(validateProjectAssets([{project:'a',path:'x'},{project:'b',path:'x'}])).toBe(false);expect(validateProjectAssets([{project:'a',path:'x'},{project:'a',path:'y'}])).toBe(false);});
});
