import {createServer} from 'vite';
import {launch} from './section-pdf.js';
import assert from 'node:assert/strict';
const server=await createServer({server:{host:'127.0.0.1',port:0},logLevel:'error'});
await server.listen();
const browser=await launch();
try{
for(const mobile of [false,true]){
const tab=await browser.newPage({viewport:mobile?{width:844,height:390}:{width:1600,height:900},isMobile:mobile,hasTouch:mobile,reducedMotion:'reduce'});
const errors=[];tab.on('pageerror',e=>errors.push(e.message));
await tab.addInitScript(()=>{window.tones=[];const start=OscillatorNode.prototype.start;OscillatorNode.prototype.start=function(...a){tones.push(this.frequency.value);return start.apply(this,a)}});
await tab.goto('http://127.0.0.1:'+server.httpServer.address().port+'/courses/mechanics/mechanical-waves-7-7/index.html');
await tab.waitForFunction(()=>!document.documentElement.hasAttribute('data-wuli-startup'));
await tab.evaluate(()=>document.fonts.ready);
const next=tab.locator('[data-action=next]').first();
const s=tab.locator('#mw-7-7-05');
for(let n=0;n<16;n++)await next.evaluate(b=>b.click());
for(let i=0;i<4;i++){
await s.waitFor({state:'visible',timeout:4000});
await s.locator('img').evaluate(el=>el.decode());
await tab.waitForTimeout(400);
assert.equal(await s.getAttribute('data-step'),String(i));
assert.equal(await s.locator('.katex-error').count(),0);
const data=(await tab.screenshot({type:'png'})).toString('base64');
for(let j=0;j<data.length;j+=6000)console.log('ROAD',i+(mobile?10:0),j,data.slice(j,j+6000));
for(let k=0;k<3;k++)await s.locator('button').nth(k).click({timeout:3000});
const vals=await tab.evaluate(()=>tones.slice(-3));
console.log('tones',vals);
assert(vals.every((v,k)=>Math.abs(v-(i===3?[400,400,400*400/340]:[400,400*340/300,480])[k])<.001));
if(i<3)await next.evaluate(b=>b.click());
}
for(let i=2;i>=0;i--){
await tab.keyboard.press('ArrowLeft');await tab.waitForTimeout(400);
assert.equal(await s.getAttribute('data-step'),String(i));
assert.equal(await s.locator('.playing').count(),0);
}
assert.deepEqual(errors,[]);await tab.close();
}
}finally{await browser.close();await server.close()}