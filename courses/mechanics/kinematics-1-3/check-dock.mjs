// Run from the repository root with node courses/mechanics/kinematics-1-3/check-dock.mjs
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
    page.setDefaultTimeout(6000);
    await page.goto(server.resolvedUrls.local[0]+'courses/mechanics/kinematics-1-3/#/mk-1-3-13');
    const slide=page.locator('#mk-1-3-13.present');
    await slide.waitFor();
    await page.locator('.we-entry').waitFor();
    for(const n of [0,1,2,3,4,5,4,3,2,1,0]){
      const prev=Number(await slide.getAttribute('data-step'));
      if(n!==prev)await page.keyboard.press(n>prev?'ArrowRight':'ArrowLeft');
      await page.waitForSelector('#mk-1-3-13[data-step="'+n+'"]');
      assert.equal(await slide.locator('.katex-error').count(),0);
      if(n===0){
        for(const [option,hint] of [['slow','越陡'],['same','斜绳'],['fast','证明']]){
          await slide.locator('[data-trend="'+option+'"]').click();
          assert.ok((await slide.locator('#dk-hint').innerText()).includes(hint));
        }
      }
      if(n===5){
        const play=slide.locator('#dk-play'), slider=slide.locator('input');
        const values=slide.locator('#dk-readings');
        await slide.locator('[data-distance="4"]').click();
        assert.match(await values.innerText(),/1\.25 m\/s.*0\.141 m/);
        await slide.locator('[data-distance="2"]').click();
        assert.match(await values.innerText(),/1\.80 m\/s.*1\.125 m/);
        await slide.locator('#dk-answer').click();
        assert.ok(await slide.locator('#dk-reason').isVisible());
        await slider.fill('6');
        await slider.blur();
        await play.click();
        await page.waitForFunction(()=>Number(document.querySelector('#dk-controls input').value)<5.9);
        await play.click();
        assert.equal(await play.innerText(),'收绳');
        await play.click();
        await slide.getByRole('button',{name:'重播'}).waitFor();
        assert.equal(await slider.inputValue(),'1.5');
        assert.match(await values.innerText(),/2\.24 m\/s.*2\.667 m/);
        await play.click();
      }
    }
    await page.keyboard.press('ArrowLeft');
    await page.locator('#mk-1-3-12.present').waitFor();
    assert.deepEqual(errors,[]);
    console.log('§1.3 P13',viewport.width,'passed');
    await page.close();
  }
}finally{
  await browser?.close();
  await server.close();
}
