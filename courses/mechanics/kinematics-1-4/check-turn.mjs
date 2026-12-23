// Run with node courses/mechanics/kinematics-1-4/check-turn.mjs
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
        await page.goto(server.resolvedUrls.local[0]+'courses/mechanics/kinematics-1-4/#/mk-1-4-02');
        const slide=page.locator('#mk-1-4-02.present');
        await slide.locator('#tn-plot text').first().waitFor();
        await page.evaluate(()=>document.fonts.ready);
        const plot=()=>page.textContent('#tn-plot');
        const click=sel=>slide.locator(sel+':visible').click();
        for(const n of [0,1,2,3,4,3,2,1,0]){
          const prev=Number(await slide.getAttribute('data-step'));
          if(prev!==n)await page.keyboard.press(prev<n?'ArrowRight':'ArrowLeft');
          await page.waitForSelector('#mk-1-4-02[data-step="'+n+'"]');
          assert.equal(await slide.locator('.tn-story>div:visible').count(),1);
          assert.equal(await slide.locator('.katex-error').count(),0);
          if(n<prev)continue;
          if(n===0){
            await click('[data-guess=no]');
            assert.match(await page.textContent('#tn-feedback'),/方向/);
            await click('[data-guess=yes]');
            assert.match(await page.textContent('#tn-feedback'),/^对/);
            const end=await page.innerHTML('#tn-plot');
            await click('#tn-run');
            await page.waitForFunction(x=>document.querySelector('#tn-plot').innerHTML!==x,end);
            await page.waitForFunction(x=>document.querySelector('#tn-plot').innerHTML===x,end);
          }else if(n<3){
            for(const rate of [6,12,18]){
              await click('[data-rate="'+rate+'"]');
              assert.ok((await plot()).includes(rate+' m/s'));
              assert.equal(await slide.locator('#tn-plot path[fill="#ffbb61"]').count(),Number(n===2&&rate!==12));
            }
          }else if(n===3){
            await click('#tn-near');
            await page.waitForFunction(()=>document.querySelector('#tn-slider').value==='100');
            await page.waitForFunction(()=>document.querySelector('#tn-plot').textContent.includes('91.0°'));
            await page.fill('#tn-slider','50');
            assert.match(await plot(),/99\.5°/);
            await click('#tn-reset');
            assert.match(await plot(),/108\.0°/);
          }else{
            for(const [drive,word] of [[1,'前方'],[-1,'后方'],[0,'圆心']]){
              await click('[data-drive="'+drive+'"]');
              assert.ok((await plot()).includes(word));
              const a=slide.locator('#tn-plot path[fill="#ff8797"]');
              if(drive)assert.ok(await a.evaluate((el,sign)=>sign*(el.getCTM().a)>0,drive));
              else assert.equal(await a.count(),0);
            }
          }
          assert.ok(await slide.evaluate(el=>el.querySelector('.tn-copy').getBoundingClientRect().bottom<=el.getBoundingClientRect().bottom),String(n));
        }
        await page.keyboard.press('ArrowLeft');
        await page.waitForSelector('#mk-1-4-01.present[data-step="4"]');
        await page.keyboard.press('ArrowRight');
        await slide.waitFor();
        assert.deepEqual(errors,[]);
        await page.close();
        console.log(mode,viewport.width,'§1.4 P02 passed');
      }
    }finally{await server.close()}
  }
}finally{await browser.close()}
