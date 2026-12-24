import {build,createServer,preview} from 'vite';
import {launch} from '../../../tools/section-pdf.js';
import assert from 'node:assert/strict';
await build({logLevel:'error'});
const b=await launch();
async function shot(page,id){
 const data=(await page.screenshot({type:'jpeg',quality:87})).toString('base64');
 for(let i=0;i<data.length;i+=6000)console.log('SHOT'+id+'_'+i+' '+data.slice(i,i+6000));
}
try{for(const mode of ['dev','preview']){
 const dev=mode==='dev',s=dev?await createServer({server:{port:0},logLevel:'error'}):await preview({preview:{port:0},logLevel:'error'});
 if(dev)await s.listen();
 try{for(const width of [1600,1024]){
 const p=await b.newPage({viewport:{width,height:width===1600?900:768},reducedMotion:width===1600?'no-preference':'reduce'});
 p.setDefaultTimeout(6500);
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.goto('http://127.0.0.1:'+s.httpServer.address().port+'/courses/thermal/thermodynamics/index.html');
 await p.locator('.chapter-sections a').first().click();
 const root=p.locator('#th-8-1-01.present');
 await root.waitFor();await root.locator('img').evaluateAll(images=>Promise.all(images.map(i=>i.decode())));await p.evaluate(()=>document.fonts.ready);
 const range=root.locator('input'),val=async()=>Number(await range.inputValue());
 for(let i=0;i<4;i++){
 if(i)await p.keyboard.press('ArrowRight');
 await p.locator('#th-8-1-01[data-step="'+i+'"]').waitFor();
 await p.waitForTimeout(400);
 if(i===1){if(dev&&width===1600)await shot(p,30);
 if(width===1600){await root.locator('#th81-play').click();assert(await val()>0)}
 else assert.equal(await val(),0);
 await range.fill('240');assert.equal(await val(),240);
 await root.locator('#th81-play').click();await p.waitForTimeout(350);
 assert(await val()>0&&await val()<240);
 await root.locator('#th81-reset').click();assert.equal(await val(),0);
 await range.fill('107');assert.equal(await val(),107);
 await p.evaluate(()=>document.activeElement.blur());
 }
 if(width===1600||i===1)await shot(p,(dev?0:10)+(width===1600?0:5)+i);
 }
 for(let i=2;i>=0;i--){await p.keyboard.press('ArrowLeft');await p.locator('#th-8-1-01[data-step="'+i+'"]').waitFor()}
 await p.locator('[data-action=fullscreen]').click();await p.waitForFunction(()=>!!document.fullscreenElement);
 await p.evaluate(()=>document.exitFullscreen());
 assert.deepEqual(errors,[]);console.log('WATER PASS',mode,width);await p.close();
 }}finally{if(dev)await s.close();else await new Promise(r=>s.httpServer.close(r))}
}}finally{await b.close()}
