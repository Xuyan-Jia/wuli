// Run with node courses/mechanics/kinematics-1-4/check-pass.mjs
import assert from 'node:assert/strict';
import {build,createServer,preview} from 'vite';
import {chromium} from 'playwright-core';

const browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH});
try{
  for(const mode of ['dev','preview']){
    if(mode==='preview')await build({logLevel:'error'});
    const server=mode==='dev'?await createServer({server:{port:0}}):await preview({preview:{port:0}});
    if(mode==='dev')await server.listen();
    try{
      for(const viewport of [{width:1600,height:900},{width:1024,height:768}]){
        const page=await browser.newPage({viewport,reducedMotion:'reduce'});
        const errors=[];
        page.on('pageerror',e=>errors.push(e.message));
        page.setDefaultTimeout(12000);
        await page.goto(server.resolvedUrls.local[0]+'courses/mechanics/kinematics-1-4/#/mk-1-4-10');
        const slide=page.locator('#mk-1-4-10.present');
        await slide.locator('.ps-car').first().waitFor();
        await page.evaluate(()=>document.fonts.ready);
        const click=sel=>slide.locator(sel+':visible').click();
        for(const n of [0,1,2,3,4,3,2,1,0]){
          const prev=Number(await slide.getAttribute('data-step'));
          if(prev!==n)await page.keyboard.press(prev<n?'ArrowRight':'ArrowLeft');
          await page.waitForSelector('#mk-1-4-10[data-step="'+n+'"]');
          assert.equal(await slide.locator('.ps-story>div:visible').count(),1);
          assert.equal(await slide.locator('.katex-error').count(),0);
          const pos=()=>slide.locator('.ps-car').getAttribute('transform');
          const dir=()=>slide.locator('[data-dir=v]').getAttribute('transform');
          const at=t=>click('[data-time="'+t+'"]');
          if(n===0){
            await click('[data-guess=down]');
            assert.match(await page.textContent('#ps-hint'),/负/);
            await click('[data-guess=up]');
            assert.match(await page.textContent('#ps-hint'),/^对/);
          }
          if(n===2){
            await at(49);
            assert.match(await dir(),/scale\(1 /);
            await at(50);
            assert.equal(await slide.locator('[data-dir=v]').count(),0);
            assert.equal(await slide.locator('[data-dir=a]').count(),1);
            await at(51);
            assert.match(await dir(),/scale\(-1 /);
          }
          if(n===3){
            const p=await pos();
            assert.match(await dir(),/scale\(-1 /);
            await at(30);
            assert.equal(await pos(),p);
            assert.match(await dir(),/scale\(1 /);
          }
          if(n===4){
            const input=slide.locator('input');
            for(const t of [20,50,79.9,80]){
              await input.fill(String(t));
              assert.equal(await slide.locator('.ps-live circle').count(),t>50?3:2);
              assert.ok(await slide.evaluate(el=>el.querySelector('.ps-copy').getBoundingClientRect().bottom<=el.getBoundingClientRect().bottom));
            }
            await click('#ps-play');
            await page.waitForFunction(()=>Number(document.querySelector('#ps-clock').value)<50);
            await click('#ps-play');
            const paused=await input.inputValue();
            await page.waitForTimeout(140);
            assert.equal(await input.inputValue(),paused);
            await at(50);
            assert.equal(await input.inputValue(),'50');
          }
          assert.ok(await slide.evaluate(el=>el.querySelector('.ps-copy').getBoundingClientRect().bottom<=el.getBoundingClientRect().bottom),String(n));
        }
        await page.keyboard.press('ArrowLeft');
        await page.waitForSelector('#mk-1-4-09.present[data-step="4"]');
        await page.keyboard.press('ArrowRight');
        await slide.waitFor();
        assert.deepEqual(errors,[]);
        await page.close();
        console.log(mode,viewport.width,'§1.4 P10 passed');
      }
    }finally{await server.close()}
  }
}finally{await browser.close()}
