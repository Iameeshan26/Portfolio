export type Quality = 'auto'|'low'|'medium'|'high';
export const presets = {low:{count:16000,dpr:1},medium:{count:22000,dpr:1.4},high:{count:60000,dpr:1.8}};
export const clamp = (n:number,min=0,max=1) => Math.max(min,Math.min(max,n));
export const smooth = (n:number) => {const t=clamp(n);return t*t*(3-2*t);};
export function seedRandom(seed=26){return () => {seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};}
export function chooseQuality(width:number,cores:number):Exclude<Quality,'auto'>{return width<768||cores<4?'low':cores>=8?'high':'medium';}
export function chapterProgress(scroll:number,offsets:number[]){let i=0;while(i<offsets.length-1&&scroll>=offsets[i+1])i++;return i+clamp((scroll-offsets[i])/Math.max(1,(offsets[i+1]??offsets[i]+1000)-offsets[i]));}
