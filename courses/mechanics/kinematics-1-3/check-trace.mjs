// Run from the repository root with node courses/mechanics/kinematics-1-3/check-trace.mjs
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
    await page.goto(server.resolvedUrls.local[0]+'courses/mechanics/kinematics-1-3/#/mk-1-3-14');
    const slide=page.locator('#mk-1-3-14.present');
    await slide.waitFor();
    await page.locator('.we-entry').waitFor();
    const item=id=>slide.locator('#xt-'+id);
    for(const n of [0,1,2,3,4,5,4,3,2,1,0]){
      const prev=Number(await slide.getAttribute('data-step'));
      if(n!==prev)await page.keyboard.press(n>prev?'ArrowRight':'ArrowLeft');
      await page.waitForSelector('#mk-1-3-14[data-step="'+n+'"]');
      assert.equal(await slide.locator('.katex-error').count(),0);
      if(n===0){
        for(const ratio of ['2','1','half']){
          await slide.locator('[data-ratio="'+ratio+'"]').click();
          assert.match(await item('hint').innerText(),ratio==='half'?/面积不变/:/纵向速度/);
        }
      }
      if(n===2||n===4){
        const angle=async id=>item(id).evaluate(e=>e.transform.baseVal.getItem(1).angle);
        assert.ok(await angle('speed')>0);
        assert.ok(await angle('acc')<0);
        if(n===4){
          await item('proof').click();
          assert.ok(await item('corner').isVisible());
          assert.equal(await angle('speed')-await angle('acc'),90);
        }
      }
      if(n===5){
        for(const t of [0,.3,1,1.65,2]){
          if(Number.isInteger(t))await slide.locator('[data-at="'+t+'"]').click();
          else await slide.locator('input').fill(String(t));
          const [w,h]=await item('pattern').evaluate(e=>[e.width.baseVal.value,e.height.baseVal.value]);
          assert.ok(Math.abs(w/120-2**t)<1e-5);
          assert.ok(Math.abs(w*h/14400-4)<1e-5);
        }
        await item('play').click();
        await page.waitForFunction(()=>Number(document.querySelector('.xt-controls input').value)<1);
        await item('play').click();
        assert.equal(await item('play').innerText(),'播放');
        await item('play').click();
        await slide.getByRole('button',{name:'重播'}).waitFor();
        assert.match(await item('readout').textContent(),/4.00 m.*1.00 m/);
      }
      const panel=await slide.boundingBox(),story=await slide.locator('.xt-story').boundingBox();
      assert.ok(story.y+story.height<panel.y+panel.height);
    }
    await page.keyboard.press('ArrowLeft');
    await page.locator('#mk-1-3-13.present').waitFor();
    assert.deepEqual(errors,[]);
    console.log('§1.3 P14',viewport.width,'passed');
    await page.close();
  }
}finally{
  await browser?.close();
  await server.close();
}
