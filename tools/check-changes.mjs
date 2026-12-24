import {createServer} from 'vite';
import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
const s=await createServer();await s.listen();const b=await chromium.launch();
try{
const p=await b.newPage({viewport:{width:1600,height:900},reducedMotion:'reduce'});
p.on('pageerror',e=>console.log(e.message));p.setDefaultTimeout(4500);
await p.goto(s.resolvedUrls.local[0]+'courses/mechanics/kinematics-1-5/#/mk-1-5-09');
const slide=p.locator('#mk-1-5-09');
await slide.waitFor();await p.waitForTimeout(900);
async function shot(i){
 await p.waitForTimeout(270);
 const data=await p.evaluate(async base=>{let img=new Image();img.src='data:image/jpeg;base64,'+base;await img.decode();const c=document.createElement('canvas');c.width=800;c.height=450;c.getContext('2d').drawImage(img,0,0,800,450);return c.toDataURL('image/jpeg',.79).split(',')[1]},(await p.screenshot({type:'jpeg'})).toString('base64'));
 for(let j=0;j<data.length;j+=5800)console.log('SHOT'+i+' '+data.slice(j,j+5800));
}
let err=slide.locator('.t9-data output').last();
for(let i=0;i<5;i++){
 await p.locator('#mk-1-5-09[data-step="'+i+'"]').waitFor();
 if(i===4){for(let k of [2,8,4])await slide.locator('.t9-rod input').fill(String(k));await slide.locator('.t9-answer').click()}
 await shot(i);
 if(i===0){await p.mouse.move(156,445);await p.mouse.down();await p.mouse.move(505,450,{steps:4});await p.mouse.up();assert.match(await slide.locator('.t9-key output').innerText(),/180°/);await slide.getByText('曲柄竖直时',{exact:true}).click();assert.match(await err.innerText(),/0.1716/)}
 if(i===1){await slide.locator('.t9-run').click();await p.waitForTimeout(350);await slide.locator('.t9-run').click();assert.doesNotMatch(await slide.locator('.t9-key output').innerText(),/90°/)}
 if(i===3){assert.match(await err.innerText(),/0.0049/);await slide.locator('.t9-switch').click();assert.match(await err.innerText(),/0.1716/)}
 if(i===4)assert.match(await err.innerText(),/0.0020/);
 if(i<4)await p.keyboard.press('ArrowRight');
}
await p.keyboard.press('ArrowLeft');await p.locator('#mk-1-5-09[data-step="3"]').waitFor();
}finally{await b.close();await s.close()}