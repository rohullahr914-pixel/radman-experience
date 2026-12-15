import {chromium} from 'playwright';
import {preview} from 'vite';
import assert from 'node:assert/strict';
import {projects,credentials,resumes,socialItems,projectDestination} from '../src/radman-data.js';
import {existsSync} from 'node:fs';
const colorProjectIds=['auto-top','radmio','hesabko','soul-x','darsai','emroz'];
for(const project of projects){
 const hasColor=colorProjectIds.includes(project.id);
 const front=`/media/cards/${project.id}-radman-v2.webp`;
 const painted=hasColor?`/media/cards/${project.id}-color-v1.webp`:front;
 const studioFront=`/media/monitors/${project.id}-radman-v2.webp`;
 const studioPainted=hasColor?`/media/monitors/${project.id}-color-v1.webp`:studioFront;
 if(hasColor){
  assert.match(painted,/color-v1\.webp$/);assert.match(studioPainted,/color-v1\.webp$/);
  for(const path of [front,painted,studioFront,studioPainted]) assert(existsSync('dist'+path),path+' texture exists');
 }else{assert.equal(painted,front);assert.equal(studioPainted,studioFront);}
}
const server=await preview({preview:{port:5175,strictPort:true}});
const browser=await chromium.launch({channel:'msedge',headless:true,args:['--enable-unsafe-swiftshader']});
const errors=[];
try{
for(const device of [{name:'desktop',viewport:{width:1440,height:900}},{name:'mobile',viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:3}]){
 const context=await browser.newContext(device);const page=await context.newPage();page.setDefaultTimeout(45000);
 page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.url().startsWith('http://localhost:5175')&&r.status()>=400)errors.push(r.url());});
 console.log(device.name+': loading');await page.goto('http://localhost:5175/about');await page.locator('#sr-main-nav').waitFor({state:'attached'});await page.waitForTimeout(2500);
 // Deep links still preserve the entrance interaction.
 await page.locator('canvas').first().click({position:{x:device.viewport.width*.46,y:device.viewport.height*.56}});
 console.log(device.name+': entrance clicked');await page.getByRole('button',{name:'Biography',exact:true}).waitFor({timeout:45000});console.log(device.name+': entered');
 await page.getByRole('button',{name:'Biography',exact:true}).click();await page.getByRole('dialog',{name:'Biography',exact:true}).waitFor();
 assert(await page.getByText('Technical practice').isVisible());await page.screenshot({path:'tmp/'+device.name+'-biography.png'});
 await page.getByRole('button',{name:'Close notebook',exact:true}).click();
 await page.getByRole('button',{name:'Journey',exact:true}).click();await page.getByText('2026–present · Radman Labs',{exact:true}).waitFor();
 await page.getByRole('button',{name:'Close notebook',exact:true}).click();
 await page.getByRole('button',{name:'Credentials',exact:true}).click();
 await page.getByRole('dialog',{name:'Credentials',exact:true}).waitFor();
 for(const c of resumes)assert(await page.getByText(c.name,{exact:true}).count());
 await page.getByRole('button',{name:'View fullscreen',exact:true}).first().click();
 await page.getByRole('dialog',{name:'NeuroFive Solutions',exact:true}).waitFor();
 await page.getByRole('button',{name:'Zoom in',exact:true}).click();assert.equal(await page.getByRole('button',{name:'Fit width',exact:true}).getAttribute('aria-pressed'),'true');
 await page.getByRole('button',{name:'Fit width',exact:true}).click();
 await page.screenshot({path:'tmp/'+device.name+'-document.png'});
 const downloadPromise=page.waitForEvent('download');await page.getByRole('link',{name:'Download original',exact:true}).click();const download=await downloadPromise;assert(download.suggestedFilename().endsWith('.pdf'));
 await page.getByRole('button',{name:'Close document',exact:true}).click();

 await page.getByRole('button',{name:'View fullscreen',exact:true}).nth(4).click();
 await page.getByRole('dialog',{name:'Professional CV',exact:true}).waitFor();
 assert.equal(await page.locator('.document-pages img').count(),3);
 await page.getByRole('button',{name:'Close document',exact:true}).click();
 for(const c of [...credentials.filter(c=>c.document),...resumes]){const response=await page.request.get('http://localhost:5175'+c.document);assert.equal(response.status(),200);for(const image of c.pages){assert.equal((await page.request.get('http://localhost:5175'+image)).status(),200);}}
 await page.getByRole('button',{name:'Close notebook',exact:true}).click();
 await page.getByRole('button',{name:'Toggle menu',exact:true}).click();await page.getByRole('button',{name:'Teleport to Studio room',exact:true}).click();
 await page.getByRole('button',{name:'Explore Studio',exact:true}).click();
 assert.equal(await page.getByRole('heading',{name:'RHLX: Alpine Drive',exact:true}).count(),0);
 for(const s of socialItems)assert.equal(await page.getByRole('link',{name:'Open '+s.title+' ↗',exact:true}).getAttribute('href'),s.url);
 for(const p of projects){
  assert.notEqual(projectDestination(p),undefined,p.id+' has a verified repository destination');
  assert.equal(await page.getByRole('heading',{name:p.name,exact:true}).count(),1,p.id+' has one Studio title');
  if(p.poster||p.images?.[0]){const art=page.getByRole('img',{name:p.name,exact:true}).first();assert.equal(await art.getAttribute('src'),p.poster || p.images?.[0]);}
  if(p.poster){const metrics=await page.request.get('http://localhost:5175'+p.poster);assert.equal(metrics.status(),200,p.id+' poster request');}
 }
 await page.screenshot({path:'tmp/'+device.name+'-studio-index.png'});
 if(device.name==='desktop'){
  await page.getByRole('button',{name:'Close notebook',exact:true}).click();
  for(const room of ['Gallery','Studio']){
   await page.getByRole('button',{name:'Toggle menu',exact:true}).click();await page.getByRole('button',{name:'Teleport to '+room+' room',exact:true}).click();await page.waitForTimeout(4000);await page.screenshot({path:'tmp/desktop-'+room.toLowerCase()+'-posters.png'});
   if(room==='Gallery'){
    const canvas=page.locator('canvas').first();await canvas.click({position:{x:device.viewport.width*.51,y:device.viewport.height*.50}});await page.waitForTimeout(1800);await page.screenshot({path:'tmp/desktop-gallery-open-poster.png'});
   }else{
    const canvas=page.locator('canvas').first();await canvas.click({position:{x:device.viewport.width*.48,y:device.viewport.height*.51}});await page.waitForTimeout(2200);await page.screenshot({path:'tmp/desktop-studio-open-poster.png'});
   }
  }
  await page.getByRole('button',{name:'Explore Studio',exact:true}).click();await page.getByRole('dialog',{name:'Studio index',exact:true}).waitFor();
 }
 const bounds=await page.getByRole('dialog',{name:'Studio index',exact:true}).boundingBox();assert(bounds.x>=0 && bounds.x+bounds.width<=device.viewport.width+1);
 if(device.name==='mobile'){await page.setViewportSize({width:844,height:390});const box=await page.getByRole('dialog',{name:'Studio index',exact:true}).boundingBox();assert(box.height<=390);}
 await context.close();console.log(device.name+': biography, journey, credentials, fullscreen, download, Studio links PASS');
}
for(const p of projects){for(const f of [p.poster,...p.images].filter(Boolean))assert(existsSync('dist'+f),f);}
assert.deepEqual(errors,[]);console.log('No application errors; every local project image and document exists.');
}finally{await browser.close();server.httpServer.close();}
