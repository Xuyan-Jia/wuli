// Run from the repository root with node courses/mechanics/kinematics-1-3/check-norm.mjs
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
    await page.goto(server.resolvedUrls.local[0]+'courses/mechanics/kinematics-1-3/#/mk-1-3-17');
    const slide=page.locator('#mk-1-3-17.present');
    await slide.waitFor();
    await page.locator('.we-entry').waitFor();
    const get=id=>slide.locator('#nd-'+id);
    for(const n of [0,1,2,3,4,3,2,1,0]){
      const prev=Number(await slide.getAttribute('data-step'));
      if(n!==prev)await page.keyboard.press(n>prev?'ArrowRight':'ArrowLeft');
      await page.waitForSelector('#mk-1-3-17[data-step="'+n+'"]');
      assert.equal(await slide.locator('.katex-error').count(),0);
      if(n===0){
        for(const k of ['a','ab','all'])await slide.locator('[data-pick="'+k+'"]').click();
        assert.match(await get('hint').innerText(),/长度相同/);
      }
      if(n===1){
        for(const [axis,key] of [['x','b'],['y','d'],['x','c'],['y','a']]){
          await slide.locator('[data-flip="'+axis+'"]').click();
          assert.equal((await get('components').innerText())[0],key);
        }
      }
      if(n===2){
        const lengths=await get('arrows').locator('path').evaluateAll(paths=>paths.map(p=>p.getBBox().width));
        assert.equal(lengths.length,4);
        assert.ok(lengths.every(v=>Math.abs(v-3.8*Math.sqrt(5300))<.01));
      }
      if(n===3){
        const slider=slide.locator('input');
        for(const angle of [0,45,90,180,270,360]){
          await slider.fill(String(angle));
          await slider.blur();
          const values=await get('values').innerText();
          assert.match(values,/72\.8 m\/s/);
          assert.ok(!values.includes('-0.0'));
          assert.ok(values.includes((Math.sqrt(5300)*Math.cos(angle*Math.PI/180)).toFixed(1).replace('-0.0','0.0')));
        }
        await slide.locator('[data-angle="90"]').click();
        await get('play').click();
        await page.waitForFunction(()=>Number(document.querySelector('.nd-controls input').value)>90);
        await get('play').click();
        assert.equal(await get('play').innerText(),'旋转');
        await get('play').click();
      }
      if(n===4){
        await slide.locator('[data-test="f"]').click();
        assert.match(await get('check').innerText(),/5200/);
        await slide.locator('[data-test="e"]').click();
        assert.ok(await get('next').isVisible());
      }
      const panel=await slide.boundingBox(),story=await slide.locator('.nd-story').boundingBox();
      assert.ok(story.y+story.height<panel.y+panel.height);
    }
    await page.keyboard.press('ArrowLeft');
    await page.locator('#mk-1-3-16.present').waitFor();
    assert.deepEqual(errors,[]);
    console.log('§1.3 P17',viewport.width,'passed');
    await page.close();
  }
}finally{
  await browser?.close();
  await server.close();
}
