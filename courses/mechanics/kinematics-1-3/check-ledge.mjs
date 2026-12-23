// Run from the repository root with node courses/mechanics/kinematics-1-3/check-ledge.mjs
import {flight} from "./ledge.js";
import assert from 'node:assert/strict';
import {createServer} from 'vite';
import {chromium} from 'playwright-core';

const server=await createServer({server:{port:0}});
let browser;
try{
  await server.listen();
  browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH});
  for(const viewport of [{width:1600,height:900},{width:1024,height:768}]){
    const page=await browser.newPage({viewport,reducedMotion:'reduce'});
    const errors=[];
    page.on('pageerror',error=>errors.push(error.message));
    page.setDefaultTimeout(12000);
    await page.goto(server.resolvedUrls.local[0]+'courses/mechanics/kinematics-1-3/#/mk-1-3-16');
    const slide=page.locator('#mk-1-3-16.present');
    await slide.waitFor();
    await page.locator('.we-entry').waitFor();
    const metrics=slide.locator('.ld-metric');
    for(const n of [0,1,2,3,4,5,4,3,2,1,0]){
      const prev=Number(await slide.getAttribute('data-step'));
      if(n!==prev)await page.keyboard.press(n>prev?'ArrowRight':'ArrowLeft');
      await page.waitForSelector('#mk-1-3-16[data-step="'+n+'"]');
      assert.equal(await slide.locator('.katex-error').count(),0);
      if(n===0){
        for(const key of ['equal','high','low'])await slide.locator('[data-rank="'+key+'"]').click();
        assert.match(await slide.locator('#ld-hint').textContent(),/正确/);
      }
      if(n===1&&prev===0){
        await slide.locator('#ld-run').click();
        await page.waitForFunction(()=>[...document.querySelectorAll('.ld-metric')].every(e=>e.textContent==='已落地'));
      }
      if(n===3)assert.deepEqual(await metrics.allTextContents(),['20.22 m/s','17.00 m/s','13.00 m/s']);
      if(n===4){
        const slider=slide.locator('input');
        let previous;
        for(const angle of [60,76]){
          await slider.fill(String(angle));
          await slider.blur();
          const values=await metrics.allTextContents();
          assert.deepEqual(values.map(v=>v.split('   ')[1]),['20.22 m/s','17.00 m/s','13.00 m/s']);
          if(previous)assert.notDeepEqual(values,previous);
          previous=values;
        }
        await slide.locator('#ld-fire').click();
        await page.waitForFunction(()=>document.querySelector('#ld-fire').textContent==='重抛');
      }
      if(n===5){
        await slide.locator('#ld-reveal').click();
        assert.ok(await slide.locator('#ld-result').isVisible());
      }
      for(const selector of ['.ld-title','.ld-story']){
        const box=await slide.locator(selector).boundingBox(),panel=await slide.boundingBox();
        assert.ok(box.y+box.height<panel.y+panel.height*0.45,JSON.stringify({n,selector,box,panel}));
      }
    }
    await page.keyboard.press('ArrowLeft');
    await page.locator('#mk-1-3-15.present').waitFor();
    assert.deepEqual(errors,[]);
    console.log('§1.3 P16',viewport.width,'passed');
    await page.close();
  }
}finally{
  await browser?.close();
  await server.close();
}
for(let angle=60;angle<=76;angle++){
  for(const height of [-6,0,6]){
    const {T,vx,at}=flight(angle,height);
    const end=at(T);
    assert.ok(Math.abs(end.y-(605-height*14))<1e-8);
    assert.ok(Math.abs(vx*vx+end.vertical**2-(289-20*height))<1e-8);
    assert.ok(end.x<480&&end.vertical<0);
    if(height===6)assert.ok(at((180-55)/(14*vx)).y<521&&end.x>180);
  }
}
