// Run from the repository root with node courses/mechanics/kinematics-1-3/check-radar.mjs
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
    await page.goto(server.resolvedUrls.local[0]+'courses/mechanics/kinematics-1-3/#/mk-1-3-15');
    const slide=page.locator('#mk-1-3-15.present');
    await slide.waitFor();
    await page.locator('.we-entry').waitFor();
    const item=id=>slide.locator('#rg-'+id);
    for(const n of [0,1,2,3,4,5,4,3,2,1,0]){
      const prev=Number(await slide.getAttribute('data-step'));
      if(n!==prev)await page.keyboard.press(n>prev?'ArrowRight':'ArrowLeft');
      await page.waitForSelector('#mk-1-3-15[data-step="'+n+'"]');
      assert.equal(await slide.locator('.katex-error').count(),0);
      const display=slide.locator('#rg-display');
      if(n===0){
        for(const rate of [0,4,2])await slide.locator('[data-rate="'+rate+'"]').click();
        assert.match(await display.innerText(),/径向速度 0.00.*速率 2.00/);
      }
      if(n===2){
        await slide.locator('[data-time="1"]').click();
        assert.match(await display.innerText(),/径向速度 4.17.*速率 4.47/);
        await slide.locator('[data-time="0"]').click();
      }
      if(n===4){
        const slider=slide.locator('input'), play=slide.locator('#rg-play');
        await play.click();
        await page.waitForFunction(()=>Number(document.querySelector('.rg-controls input').value)>.1);
        await play.click();
        await slide.locator('#rg-reset').click();
        const box=await slider.boundingBox();
        await page.mouse.move(box.x+5,box.y+box.height/2);
        await page.mouse.down();
        await page.mouse.move(box.x+box.width-2,box.y+box.height/2,{steps:12});
        await page.mouse.up();
        assert.match(await display.innerText(),/径向速度 8.21.*速率 8.25/);
        assert.equal(await slider.evaluate(e=>e===document.activeElement),false);
      }
      if(n===5)assert.match(await display.innerText(),/径向速度 0.04.*速率 3.26/);
      const panel=await slide.boundingBox(),story=await slide.locator('.rg-story').boundingBox();
      assert.ok(story.y+story.height<panel.y+panel.height);
    }
    await page.keyboard.press('ArrowLeft');
    await page.locator('#mk-1-3-14.present').waitFor();
    assert.deepEqual(errors,[]);
    console.log('§1.3 P15',viewport.width,'passed');
    await page.close();
  }
}finally{
  await browser?.close();
  await server.close();
}
