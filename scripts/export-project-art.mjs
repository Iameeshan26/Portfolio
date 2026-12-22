// Project illustrations are individually authored SVG files.
import { URL } from "node:url";
import {readFile} from 'node:fs/promises';
const projects=['resolvex','logistics','foodlens','vayu','locus','fracture','expenses','journal','ticketing'];
for(const id of projects){
 const svg=await readFile(new URL(`../public/images/projects/${id}-illustration.svg`,import.meta.url),'utf8');
 if(!svg.includes('xmlns="http://www.w3.org/2000/svg"'))throw Error(`Invalid illustration: ${id}`);
}
