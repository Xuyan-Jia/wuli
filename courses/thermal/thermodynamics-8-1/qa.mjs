import {build,createServer,preview} from 'vite';
import {launch} from '../../../tools/section-pdf.js';
import assert from 'node:assert/strict';
await build({logLevel:'error'});
const browser=await launch();
async function shot(page,id){
 const data=(await page.screenshot({type:'jpeg',quality:86})).toString('base64');
 for(let i=0;i<data.length;i+=6000)console.log('SHOT'+id+'_'+i+' '+data.slice(i,i+6000));
}
try{for(const mode of ['dev','preview']){
 const dev=mode==='dev',s=dev?await createServer({server:{port:0},logLevel:'error'}):await preview({preview:{port:0},logLevel:'error'});
 if(dev)await s.listen();
 try{for(const width of [1600,1024]){
 const p=await browser.newPage({viewport:{width,height:width===1600?900:768},reducedMotion:width===1600?'no-preference':'reduce'});
 p.setDefaultTimeout(6500);
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.goto('http://127.0.0.1:'+s.httpServer.address().port+'/courses/thermal/thermodynamics/index.html');
 await p.locator('.chapter-sections a').first().click();
 await p.locator('#th-8-1-01.present').waitFor();await p.evaluate(()=>document.fonts.ready);
 const root=p.locator('#th-8-1-02.present');
 const go=async()=>p.locator('[data-action=next]').click();
 for(let i=0;i<4;i++)await go();
 await root.waitFor();await root.locator('img').evaluate(i=>i.decode());
 const range=root.locator('input'),val=async()=>Number(await range.inputValue());
 for(let i=0;i<4;i++){
 if(i)await go();
 await p.locator('#th-8-1-02[data-view="'+i+'"]').waitFor();
 await p.waitForTimeout(400);
 if(width===1600||i===2)await shot(p,(dev?0:10)+(width===1600?0:5)+i);
 if(i>=1)for(const temp of [300,450]){
 await root.locator('[data-temp="'+temp+'"]').click();
 if(dev&&width===1600&&temp===300&&i===2)await shot(p,25);assert.equal(await root.locator('#g-reading').textContent(),temp/3+' kPa');
 assert.equal(await root.locator('#gas-hand').getAttribute('transform'),'rotate('+(temp===300?0:60)+' 221 214)');
 }
 if(i===2){
 if(width===1600)await root.locator('#gas-run').click();
 await range.fill('1200');assert.equal(await val(),1200);
 await root.locator('#gas-run').click();await p.waitForTimeout(280);
 assert(await val()>0&&await val()<1200);
 await root.locator('#gas-rewind').click();assert.equal(await val(),0);
 await range.fill('510');assert.equal(await val(),510);
 await p.locator('[data-action=fullscreen]').click();await p.waitForFunction(()=>!!document.fullscreenElement);
 await p.evaluate(()=>document.exitFullscreen());
 }
 }
 for(let i=2;i>=0;i--){await p.locator('[data-action=prev]').click();await p.locator('#th-8-1-02[data-view="'+i+'"]').waitFor()}
 await p.locator('[data-action=prev]').click();await p.locator('#th-8-1-01.present[data-step="3"]').waitFor();
 assert.deepEqual(errors,[]);console.log('GAS PASS',mode,width);await p.close();
 }}finally{if(dev)await s.close();else await new Promise(r=>s.httpServer.close(r))}
}}finally{await browser.close()}
