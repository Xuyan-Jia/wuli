// Run from the repository root with node courses/mechanics/kinematics-1-4/check-natural.mjs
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
    await page.goto(server.resolvedUrls.local[0]+'courses/mechanics/kinematics-1-4/#/mk-1-4-01');
    const slide=page.locator('#mk-1-4-01.present');
    await slide.waitFor();
    await page.locator('.we-entry').waitFor();
    const response=await page.request.get(server.resolvedUrls.local[0]+'__wuli-layout/kinematics-1-4');
    assert.ok(response.ok());
    assert.ok((await response.json()).revision);
    const meter=()=>page.textContent('#cv-meter');
    for(const n of [0,1,2,3,4,3,2,1,0]){
      const prev=Number(await slide.getAttribute('data-step'));
      if(n!==prev)await page.keyboard.press(n>prev?'ArrowRight':'ArrowLeft');
      await page.waitForSelector('#mk-1-4-01[data-step="'+n+'"]');
      assert.equal(await slide.locator('.katex-error').count(),0);
      assert.equal(await slide.locator('.cv-story>div:visible').count(),1);
      if(n<prev)continue;
      if(n===0){
        await page.click('[data-choice="radius"]');
        assert.match(await page.textContent('#cv-hint'),/无法/);
        await page.click('[data-choice="arc"]');
        assert.match(await page.textContent('#cv-hint'),/^对/);
      }else if(n===1){
        for(const s of [-60,0,360]){
          await page.fill('#cv-position',String(s));
          assert.equal(await page.textContent('#cv-s'),'s = '+s+' m');
        }
        await page.locator('#cv-position').blur();
      }else if(n===2){
        assert.match(await meter(),/251\.3 m.*207\.8 m/);
        const end=await page.locator('#cv-ink use').first().getAttribute('transform');
        await page.click('#cv-run');
        await page.waitForFunction(e=>document.querySelector('#cv-ink use').getAttribute('transform')!==e,end);
        await page.waitForFunction(e=>document.querySelector('#cv-ink use').getAttribute('transform')===e,end);
      }else if(n===3){
        await page.click('#cv-close');
        await page.waitForFunction(()=>document.querySelector('#cv-angle').value==='3');
        assert.match(await meter(),/6\.2832 m.*6\.2825 m/);
        assert.match(await meter(),/0\.9999/);
        await page.click('#cv-wide');
        assert.match(await meter(),/0\.8270/);
      }else{
        for(const sign of [-1,1]){
          await page.click('[data-dir="'+sign+'"]');
          assert.ok((await meter()).includes(sign<0?'−10':'+10'));
        }
      }
      assert.ok(await slide.evaluate(el=>['.cv-copy','#cv-meter'].every(sel=>{
        const r=el.querySelector(sel).getBoundingClientRect(),b=el.getBoundingClientRect();
        return r.bottom<=b.bottom && r.right<=b.right;
      })));
    }
    assert.deepEqual(errors,[]);
    console.log('Passed §1.4 P01',viewport);
    await page.close();
  }
}finally{
  await browser?.close();
  await server.close();
}
