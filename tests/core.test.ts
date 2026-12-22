import {advance,sample} from '../src/graphics/portrait';
import { describe,it,expect } from 'vitest';
import { chapterProgress,chooseQuality,smooth,seedRandom } from '../src/graphics/math';
import { projects } from '../src/data/projects';
import { chapters,skills,profile } from '../src/data/profile';
describe('coordinated scene state',()=>{
 it('tracks boundaries, direct jumps and reverse scrolling',()=>{expect(chapterProgress(0,[0,100,250])).toBe(0);expect(chapterProgress(175,[0,100,250])).toBe(1.5);expect(chapterProgress(250,[0,100,250])).toBe(2);expect(chapterProgress(50,[0,100,250])).toBe(.5);});
 it('clamps easing and is symmetric',()=>{expect(smooth(-1)).toBe(0);expect(smooth(2)).toBe(1);expect(smooth(.5)).toBe(.5);expect(smooth(.25)+smooth(.75)).toBe(1);});
 it('selects conservative mobile quality',()=>{expect(chooseQuality(390,12)).toBe('low');expect(chooseQuality(1440,2)).toBe('low');expect(chooseQuality(1440,4)).toBe('medium');expect(chooseQuality(1440,8)).toBe('high');});
});
describe('deterministic particle correspondence',()=>{
 it('samples highlights deterministically, rejects black and reforms after a push',()=>{
  const pixels=new Uint8ClampedArray(400);pixels.fill(255,200);
  const particles=sample(pixels,10,10,20);
  expect(particles).toEqual(sample(pixels,10,10,20));
  expect(particles.every(p=>p.oy>=5)).toBe(true);
  const p=particles[0];
  for(let i=0;i<30;i++)advance(p,p.ox-15,p.oy,90,1/60);
  expect(p.x-p.ox).toBeGreaterThan(10);
  for(let i=0;i<80;i++)advance(p,-999,-999,90,1/60);
  expect(Math.abs(p.x-p.ox)).toBeLessThan(.02);
 });
 it('provides repeatable randomness in [0,1)',()=>{const a=seedRandom(42),b=seedRandom(42);for(let i=0;i<100;i++){const n=a();expect(n).toBe(b());expect(n).toBeGreaterThanOrEqual(0);expect(n).toBeLessThan(1);}});
});
describe('verified portfolio data',()=>{
 it('has unique chapters and complete case studies',()=>{expect(new Set(chapters.map(c=>c[0])).size).toBe(6);expect(new Set(projects.map(p=>p.id)).size).toBe(projects.length);for(const p of projects){expect(p.problem.length).toBeGreaterThan(20);expect(p.decisions.length).toBeGreaterThan(1);expect(p.flow.length).toBeGreaterThan(3);}});
 it('contains verified profile links and no fabricated skill scores',()=>{expect(profile.github).toBe('https://github.com/Iameeshan26');expect(profile.email).toContain('@');expect(JSON.stringify(skills)).not.toContain('%');});
});
