import {createServer} from 'vite';
import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
const s=await createServer();await s.listen();const b=await chromium.launch();
try{
const p=await b.newPage({viewport:{width:1600,height:900},reducedMotion:'no-preference'});
p.on('pageerror',e=>console.log(e.message));p.setDefaultTimeout(5500);
await p.goto(s.resolvedUrls.local[0]+'courses/mechanics/kinematics/');
await p.locator('.chapter-sections a[href="../kinematics-1-6/index.html"]').click();
await p.waitForTimeout(1000);await p.keyboard.press('End');await p.waitForTimeout(600);await p.goto(s.resolvedUrls.local[0]+'courses/mechanics/kinematics-1-6/#/mk-1-6-02');await p.reload();
const slide=p.locator('#mk-1-6-02');
await slide.waitFor();await p.waitForTimeout(900);
async function shot(i){
 await p.waitForTimeout(270);
 const data=await p.evaluate(async base=>{let img=new Image();img.src='data:image/jpeg;base64,'+base;await img.decode();const c=document.createElement('canvas');c.width=800;c.height=450;c.getContext('2d').drawImage(img,0,0,800,450);return c.toDataURL('image/jpeg',.77).split(',')[1]},(await p.screenshot({type:'jpeg'})).toString('base64'));
 for(let j=0;j<data.length;j+=5800)console.log('SHOT'+i+' '+data.slice(j,j+5800));
}
for(let i=0;i<5;i++){
 await p.locator('#mk-1-6-02[data-step="'+i+'"]').waitFor();
 if(i===4)await slide.getByRole('button',{name:'−1 m',exact:true}).click();
 await shot(i);if(i===4)assert.ok(await slide.locator('.rm-proof').isVisible());
 if(!i)await slide.getByText('都可能',{exact:true}).click();
 if(i===2){await p.mouse.move(344,543);await p.mouse.down();await p.mouse.move(645,543,{steps:10});await p.mouse.up();await shot(5);assert.match(await slide.locator('.rm-read').innerText(),/−1.00/);await slide.locator('.rm-control button').click();assert.match(await slide.locator('.rm-read').innerText(),/0.75/)}
 if(i===3){for(let t of [25,75]){await slide.locator('input').fill(String(t));await shot(t===25?6:7);assert.match(await slide.locator('.rm-read span').last().innerText(),/0.00/)}await slide.locator('input').blur()}
 if(i<4)await p.keyboard.press('ArrowRight');
}
await p.keyboard.press('ArrowLeft');await p.locator('#mk-1-6-02[data-step="3"]').waitFor();
}finally{await b.close();await s.close()}