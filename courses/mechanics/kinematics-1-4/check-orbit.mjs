// Run with node courses/mechanics/kinematics-1-4/check-orbit.mjs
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
        await page.goto(server.resolvedUrls.local[0]+'courses/mechanics/kinematics-1-4/#/mk-1-4-09');
        const slide=page.locator('#mk-1-4-09.present');
        await slide.locator('.ob-dynamic text').first().waitFor();
        await page.evaluate(()=>document.fonts.ready);
        const click=sel=>slide.locator(sel+':visible').click();
        for(const n of [0,1,2,3,4,3,2,1,0]){
          const prev=Number(await slide.getAttribute('data-step'));
          if(prev!==n)await page.keyboard.press(prev<n?'ArrowRight':'ArrowLeft');
          await page.waitForSelector('#mk-1-4-09[data-step="'+n+'"]');
          const arrow=id=>slide.locator('[data-vector="'+id+'"]');
          const angle=id=>arrow(id).evaluate(e=>e.transform.baseVal.getItem(1).angle);
          assert.equal(await slide.locator('.ob-story>div:visible').count(),1);
          assert.equal(await slide.locator('.katex-error').count(),0);
          if(n===0){
            await click('[data-spin=cw]');
            assert.match(await page.textContent('#ob-feedback'),/向上/);
            await click('[data-spin=ccw]');
            assert.match(await page.textContent('#ob-feedback'),/^对/);
          }
          if(n===2){
            for(const pos of ['right','top']){
              await click('[data-place='+pos+']');
              assert.ok(await slide.locator('#ob-'+pos).isVisible());
              assert.equal(await slide.locator('.ob-hand').evaluate(e=>e.style.transform),pos==='top'?'rotate(270deg)':'rotate(360deg)');
            }
          }
          if(n===3){
            await click('[data-brake=along]');
            assert.equal(await arrow('total').count(),0);
            await click('[data-brake=against]');
            assert.equal(Math.abs(await angle('total')),180);
          }
          if(n===4){
            for(const q of [-1,-0.5,0,0.5,1]){
              await slide.locator('input').fill(String(q));
              assert.equal(await angle('normal'),135);
              assert.equal(await angle('v'),45);
              assert.equal(await arrow('tangent').count(),Number(q!==0));
              assert.ok(Math.abs(Math.abs(await angle('total'))-(135-Math.atan(q)*180/Math.PI))<0.001);
            }
            await slide.locator('input').blur();
          }
          assert.ok(await slide.evaluate(el=>el.querySelector('.ob-copy').getBoundingClientRect().bottom<=el.getBoundingClientRect().bottom),String(n));
        }
        await page.keyboard.press('ArrowLeft');
        await page.waitForSelector('#mk-1-4-08.present[data-step="4"]');
        await page.keyboard.press('ArrowRight');
        await slide.waitFor();
        assert.deepEqual(errors,[]);
        await page.close();
        console.log(mode,viewport.width,'§1.4 P09 passed');
      }
    }finally{await server.close()}
  }
}finally{await browser.close()}
