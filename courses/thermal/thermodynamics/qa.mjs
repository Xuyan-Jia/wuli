import {build,createServer,preview} from 'vite';
import {launch} from '../../../tools/section-pdf.js';
import assert from 'node:assert/strict';
await build({logLevel:'error'});
const browser=await launch();
async function shot(el,id){
 const data=(await el.screenshot({type:'jpeg',quality:86,animations:'disabled'})).toString('base64');
 for(let i=0;i<data.length;i+=6000)console.log('SHOT'+id+'_'+i+' '+data.slice(i,i+6000));
}
try{
for(const mode of ['dev','preview']){
 const server=mode==='dev'?await createServer({server:{port:0},logLevel:'error'}):await preview({preview:{port:0},logLevel:'error'});
 if(mode==='dev')await server.listen();
 try{
 const base='http://127.0.0.1:'+server.httpServer.address().port+'/';
 const page=await browser.newPage({reducedMotion:'reduce'});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 for(const [width,height,id] of [[1600,900,0],[390,844,2],[1024,768,4],[768,1024,6],[320,640,8]]){
 await page.setViewportSize({width,height}); await page.goto(base);
 const box=page.locator('article.feature').filter({hasText:'热力学'});
 await box.scrollIntoViewIfNeeded();await box.locator('img').evaluate(i=>i.decode());
 if(mode==='dev'&&id<=2)await shot(box,id);
 await box.locator('.course-action').click();
 await page.locator('figure img').evaluate(i=>i.decode()); await page.evaluate(()=>document.fonts.ready);
 assert.equal(await page.locator('ol a').count(),11);
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 if(mode==='dev'||!id)await shot(page.locator('main'),mode==='dev'?id+1:10);
 if(!id||id===2){
 for(let i=0;i<11;i++){
 await page.locator('ol a').nth(i).click();
 assert((await page.title()).startsWith('§8.'+(i+1)+' '));
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 if(i===5&&mode==='dev')await shot(page.locator('article'),11+id);
 await page.locator('.back').click();
 }}
 await page.locator('.back').click();
 await box.waitFor();
 console.log('THERMAL PASS',mode,width);
 }
 assert.deepEqual(errors,[]);await page.close();
 }finally{if(mode==='dev')await server.close();else await new Promise(r=>server.httpServer.close(r))}
}
}finally{await browser.close()}