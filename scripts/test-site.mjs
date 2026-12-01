import { chromium } from 'playwright-core';
import assert from 'node:assert/strict';
import { mkdir, readdir, access } from 'node:fs/promises';
import path from 'node:path';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH || undefined});
const context=await browser.newContext({permissions:['clipboard-read','clipboard-write']});
const page=await context.newPage();
const base=process.env.TEST_URL || 'http://127.0.0.1:4322';
const failures=[];
page.on('pageerror',e=>failures.push(String(e)));
await mkdir('screenshots',{recursive:true});
try {
 for(const width of [360,390,768,1024,1280,1440,1920]){
  await page.setViewportSize({width,height:900});
  for(const [name,url] of [['home','/'],['documentation','/docs/quickstart/'],['examples','/examples/'],['community','/community/'],['changelog','/changelog/']]){
   await page.goto(base+url);
   if(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth))failures.push('Overflow '+name+' '+width);
   if(width===1440 || (name==='home' && width===390))await page.screenshot({path:'screenshots/'+name+'-'+width+'.png'});
   if(width===1440 && name==='home')await page.screenshot({path:'screenshots/home-full.png',fullPage:true});
   if(width===390 && name==='home'){await page.locator('.menu').click();assert.equal(await page.locator('#nav').isVisible(),true);}
   if(width===1440){await page.addScriptTag({path:'node_modules/axe-core/axe.min.js'});const issues=await page.evaluate(async()=> (await window.axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21aa','wcag22aa']})).violations.map(v=>v.id));if(issues.length)failures.push(name+' '+issues.join(','));}
  }
 }
 await page.goto(base);await page.locator('.pip button').click();assert.equal(await page.evaluate(()=>navigator.clipboard.readText()),'pip install oribi');
 for(const id of ['orders','measurements','transactions','customers']){
 await page.selectOption('#dataset',id);
 for(const format of ['json','markdown','ai','summary']){
 await page.locator('#'+id+' [data-format="'+format+'"]').click();
 const expected=await (await page.request.get(base+'/exports/'+id+'-'+format+'.txt')).text();
 await page.waitForFunction(([id,expected])=>document.querySelector('#'+id+' .generated code').textContent===expected,[id,expected]);
 }}
 await page.locator('#explorer').screenshot({path:'screenshots/explorer.png'});
 await page.goto(base+'/docs/');await page.locator('input[type=search]').fill('grain');
 for(const file of (await readdir('dist',{recursive:true})).filter(f=>f.endsWith('index.html'))){
 await page.goto(base+'/'+file.replaceAll('\\','/'));
 for(const url of await page.locator('a[href^="/"],img[src^="/"]').evaluateAll(es=>es.map(e=>e.getAttribute('href')||e.getAttribute('src')))){
 const target=path.join('dist',url.split('#')[0]);try{await access(target)}catch{failures.push('Missing '+url)}
 }}
 assert.deepEqual([...new Set(failures)],[]);console.log('Responsive, interaction, accessibility and internal link checks passed.');
}finally{await browser.close();}

