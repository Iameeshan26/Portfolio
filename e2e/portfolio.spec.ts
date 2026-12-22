import { test,expect } from '@playwright/test';
test('navigation, accessible case studies, resume, motion and quality',async({page})=>{
 const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));await page.goto('./');
 await expect(page.getByRole('heading',{level:1})).toHaveText('Engineeringthe Invisible.');
 await page.getByRole('link',{name:/Explore my work/}).click();await expect(page).toHaveURL(/#creation/);
 await page.getByRole('button',{name:'Open Expense Tracker case study'}).click();await expect(page.getByRole('dialog')).toBeVisible();await expect(page.getByRole('heading',{name:'The implementation'})).toBeVisible();await page.keyboard.press('Escape');await expect(page.getByRole('dialog')).not.toBeVisible();
 const resume=await page.request.get('./resume/Eeshan_Karteek_Resume.pdf');expect(resume.ok()).toBe(true);expect(resume.headers()['content-type']).toContain('pdf');
 await page.getByRole('button',{name:'Pause motion'}).click();await expect(page.getByRole('button',{name:'Enable motion'})).toBeVisible();await page.getByLabel('Graphics quality').selectOption('off');await expect(page.locator('canvas')).toHaveCount(0);
 expect(errors).toEqual([]);
});
test('direct links, reduced motion, mobile menu and no horizontal overflow',async({page,isMobile})=>{
 await page.emulateMedia({reducedMotion:'reduce'});await page.goto('./#journey');await expect(page.getByRole('button',{name:'Enable motion'})).toBeVisible();await expect(page.locator('#journey')).toBeInViewport();
 if(isMobile){await page.goto('./');await page.getByRole('button',{name:'Open navigation'}).click();await page.getByRole('navigation',{name:'Main navigation'}).getByRole('link',{name:'Work',exact:true}).click();await expect(page).toHaveURL(/#creation/);await expect(page.getByRole('button',{name:'Open navigation'})).toBeVisible();}
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth)).toBe(true);
});
test('WebGL unavailable retains essential content',async({page})=>{await page.addInitScript(()=>{HTMLCanvasElement.prototype.getContext=(()=>null) as typeof HTMLCanvasElement.prototype.getContext;});await page.goto('./');await expect(page.getByRole('heading',{level:1})).toBeVisible();await page.getByRole('link',{name:/Explore my work/}).click();await page.getByRole('button',{name:'Open FoodLens case study'}).click();await expect(page.getByRole('dialog')).toBeVisible();});
test('expertise radar and controls expose matching explanations',async({page})=>{await page.goto('./#knowledge');await page.getByRole('button',{name:/Applied intelligence From input/}).click();await expect(page.locator('#skill-2')).toBeVisible();await expect(page.locator('#skill-0')).toBeHidden();await page.getByRole('button',{name:/Select Data & persistence/}).click();await expect(page.locator('#skill-1')).toBeVisible();const node=page.getByRole('button',{name:/Select Frontend engineering/});await node.focus();await page.keyboard.press('Enter');await expect(node).toHaveAttribute('aria-pressed','true');await expect(page.locator('#skill-3')).toBeVisible();await expect(page.locator('#architecture')).toHaveCount(0);});
test('all case studies are reachable by keyboard and restore focus',async({page})=>{await page.goto('./#creation');for(const name of ['ResolveX','Last-Mile Logistics Optimizer','FoodLens','Vayu','Locus','Bone Fracture Classification','Expense Tracker','Multi-Tenant Ticketing','Journal API']){const trigger=page.getByRole('button',{name:`Open ${name} case study`,exact:true});await trigger.focus();await page.keyboard.press('Enter');await expect(page.getByRole('dialog')).toBeVisible();await expect(page.getByRole('dialog').getByRole('heading',{name,exact:true})).toBeVisible();await page.keyboard.press('Escape');await expect(trigger).toBeFocused();}});
test('static portrait remains available with reduced motion and no model request',async({page})=>{
 const models:string[]=[];
 page.on('request',r=>{if(/\.(glb|obj)/.test(r.url()))models.push(r.url())});
 await page.emulateMedia({reducedMotion:'reduce'});await page.goto('./');
 await expect(page.locator('.portrait')).toBeVisible();
 await expect(page.locator('.portrait-wrap canvas')).toHaveCount(0);
 expect(models).toEqual([]);
 await expect(page.locator('.timeline article').filter({hasText:'Zdotapps'})).toContainText('2026 — 2027');
});
test('portrait displaces and recovers while radar stays separate',async({page,isMobile})=>{
 await page.goto('./');
 const canvas=page.locator('.portrait-wrap canvas');
 await expect.poll(()=>canvas.evaluate(el=>(el as HTMLCanvasElement).width)).toBeGreaterThan(300);
 const strength=()=>canvas.evaluate(el=>{
  const c=el as HTMLCanvasElement;
  const pixels=c.getContext('2d')!.getImageData(0,0,c.width,c.height).data;
  let max=0;for(let i=3;i<pixels.length;i+=4)max=Math.max(max,pixels[i]);return max;
 });
 const x=isMobile?230:1080,y=isMobile?250:410;
 if(isMobile)await page.touchscreen.tap(x,y);else await page.mouse.move(x,y);
 await expect.poll(strength).toBeGreaterThan(85);
 await page.mouse.move(5,5);
 await expect.poll(strength).toBeLessThan(85);
 await page.goto('./#knowledge');await expect(page.locator('.radar-plot canvas')).toBeInViewport();
 await page.goto('./#identity');await expect(page.locator('.portrait')).toBeInViewport();
});

test('subpath assets, internal links and external contact references',async({page})=>{
 const failed:string[]=[];
 page.on('pageerror',error=>failed.push(error.message));
 page.on('requestfailed',request=>failed.push(request.url()));
 page.on('response',response=>{if(response.status()>=400)failed.push(response.url())});
 await page.goto('./');
 await page.evaluate(()=>document.fonts.ready);
 await expect(page.locator('.portrait')).toBeVisible();
 expect(await page.locator('.portrait').evaluate(el=>(el as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
 const invalid=await page.evaluate(()=>Array.from(document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')).map(a=>a.hash).filter(hash=>!document.getElementById(hash.slice(1))));
 expect(invalid).toEqual([]);
 for(const name of ['GitHub','LinkedIn','Résumé']) await expect(page.getByRole('link',{name,exact:true})).toHaveAttribute('href',/^(https:\/\/|.*\.pdf$)/);
 for(const path of ['favicon.svg','images/portrait.webp','images/social-preview.jpg','images/projects/expenses-illustration.svg','images/projects/ticketing-illustration.svg','images/projects/foodlens-illustration.svg','images/projects/vayu-illustration.svg','images/projects/journal-illustration.svg','images/projects/resolvex-illustration.svg','images/projects/logistics-illustration.svg','images/projects/locus-illustration.svg','images/projects/fracture-illustration.svg','resume/Eeshan_Karteek_Resume.pdf']){
  const response=await page.request.get('./'+path);
  expect(response.ok(),path).toBeTruthy();
  expect(response.headers()['content-type'],path).not.toContain('text/html');
 }
 const resources=await page.evaluate(()=>performance.getEntriesByType('resource').map(r=>r.name));
 const local=resources.filter(url=>new URL(url).origin===new URL(page.url()).origin);
 const prefix=new URL('.',page.url()).pathname;
 expect(local.filter(url=>!new URL(url).pathname.startsWith(prefix))).toEqual([]);
 expect(failed).toEqual([]);
});

test('shareable flagship case study and representative request lifecycle',async({page})=>{
 await page.goto('./#project-resolvex');
 const dialog=page.getByRole('dialog');
 await expect(dialog).toBeVisible();
 await expect(dialog.getByRole('heading',{name:'ResolveX',exact:true})).toBeVisible();
 await dialog.getByRole('button',{name:/Ticket DB \+ outbox/}).click();
 await expect(dialog.getByRole('status').filter({hasText:'commit atomically'})).toBeVisible();
 await dialog.getByRole('button',{name:'Next step →'}).click();
 await expect(dialog.getByRole('status').filter({hasText:'Background publisher'})).toBeVisible();
 await page.keyboard.press('Escape');
 await expect(dialog).not.toBeVisible();
 await expect(page).toHaveURL(/#creation/);
});

test('all project artwork decodes in cards and the two repaired case studies', async ({page})=>{
 await page.goto('./#creation');
 const images=page.locator('.project-card .project-art img');
 await expect(images).toHaveCount(9);
 for(const img of await images.all()){
  await img.scrollIntoViewIfNeeded();
  await expect.poll(()=>img.evaluate(el=>el instanceof HTMLImageElement&&el.complete&&el.naturalWidth>0)).toBe(true);
 }
 for(const name of ['FoodLens','Vayu']){
  await page.getByRole('button',{name:`Open ${name} case study`,exact:true}).click();
  const image=page.getByRole('dialog').locator('img.project-visual');
  await expect.poll(()=>image.evaluate(el=>el instanceof HTMLImageElement&&el.complete&&el.naturalWidth>0)).toBe(true);
  await page.keyboard.press('Escape');
 }
});

test('journey milestone selection and contact sphere respect motion settings',async({page,isMobile})=>{
 await page.goto('./#journey');
 await page.getByRole('button',{name:'FOUNDATIONS',exact:true}).click();
 await expect(page.locator('.journey-map-detail')).toContainText('B.Tech');
 await expect(page.locator('.timeline article.journey-active')).toContainText('B.Tech');
 await page.getByRole('button',{name:'FULL STACK',exact:true}).click();
 await expect(page.locator('.journey-map-detail')).toContainText('Zdotapps');
 await page.goto('./#connection');
 const sphere=page.locator('.contact-sphere canvas');
 await expect(sphere).toBeInViewport();
 await expect.poll(()=>sphere.evaluate(el=>{const c=el as HTMLCanvasElement;return c.getContext('2d')!.getImageData(0,0,c.width,c.height).data.some(v=>v>0)})).toBe(true);
 if(!isMobile)await sphere.hover({position:{x:100,y:60}});
 await page.emulateMedia({reducedMotion:'reduce'});
 await expect(page.locator('.contact-sphere canvas')).toHaveCount(0);
 await expect(page.locator('.contact-sphere svg')).toBeVisible();
});

test('all three previously cached covers use their new pictorial URLs',async({page})=>{
 await page.goto('./#creation');
 for(const id of ['expenses','journal','ticketing']){
  const cover=page.locator('#project-'+id+' .project-art img');
  await cover.scrollIntoViewIfNeeded();
  await expect(cover).toHaveAttribute('src',new RegExp(id+'-illustration\\.svg$'));
  await expect.poll(()=>cover.evaluate(el=>(el as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  const src=await cover.getAttribute('src');
  const svg=await (await page.request.get(src!)).text();
  expect(svg).not.toMatch(/IMPLEMENTATION EVIDENCE|<text|GET \/|POST \/|PUT \/|Request \+ scope/);
 }
});
