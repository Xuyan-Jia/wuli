import {createServer} from 'vite';
import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
const s=await createServer();await s.listen();const b=await chromium.launch();
try{
const p=await b.newPage({viewport:{width:1600,height:900},reducedMotion:'no-preference'});
p.on('pageerror',e=>console.log(e.message));p.setDefaultTimeout(5500);
await p.goto(s.resolvedUrls.local[0]+'courses/mechanics/kinematics/');
await p.locator('.chapter-sections a[href="../kinematics-1-6/index.html"]').click();
const slide=p.locator('#mk-1-6-01');
await slide.waitFor();await p.waitForTimeout(900);
async function shot(i){
 await p.waitForTimeout(270);
 const data=await p.evaluate(async base=>{let img=new Image();img.src='data:image/jpeg;base64,'+base;await img.decode();const c=document.createElement('canvas');c.width=800;c.height=450;c.getContext('2d').drawImage(img,0,0,800,450);return c.toDataURL('image/jpeg',.77).split(',')[1]},(await p.screenshot({type:'jpeg'})).toString('base64'));
 for(let j=0;j<data.length;j+=5800)console.log('SHOT'+i+' '+data.slice(j,j+5800));
}
for(let i=0;i<5;i++){
 await p.locator('#mk-1-6-01[data-step="'+i+'"]').waitFor();
 await shot(i);
 if(i===0)await slide.getByText('正好落回',{exact:true}).click();
 if(i===1||i===2){let btn=slide.locator('.sm-play');await btn.click();await p.waitForTimeout(1150);await btn.click();await shot(4+i);assert.match(await slide.locator('output').innerText(),/^0\./)}
 if(i===3){await slide.getByText('站台看',{exact:true}).click();await shot(7);assert.match(await slide.locator('.sm-speed').innerText(),/4 m/);assert.equal(await slide.locator('output').innerText(),'0.50 s')}
 if(i===4){await slide.locator('input').fill('49');await shot(8);await slide.locator('input').fill('100');await shot(9);await slide.locator('input').blur();continue}
 if(i<4)await p.keyboard.press('ArrowRight');
}
await p.keyboard.press('ArrowLeft');await p.locator('#mk-1-6-01[data-step="3"]').waitFor();
}finally{await b.close();await s.close()}