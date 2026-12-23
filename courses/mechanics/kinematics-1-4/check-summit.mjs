// Run with node courses/mechanics/kinematics-1-4/check-summit.mjs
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
        await page.goto(server.resolvedUrls.local[0]+'courses/mechanics/kinematics-1-4/#/mk-1-4-03');
        const slide=page.locator('#mk-1-4-03.present');
        await slide.locator('#sm-front text').first().waitFor();
        await page.evaluate(()=>document.fonts.ready);
        const plot=()=>page.textContent('#sm-front');
        const click=sel=>slide.locator(sel+':visible').click();
        for(const n of [0,1,2,3,4,3,2,1,0]){
          const prev=Number(await slide.getAttribute('data-step'));
          if(prev!==n)await page.keyboard.press(prev<n?'ArrowRight':'ArrowLeft');
          await page.waitForSelector('#mk-1-4-03[data-step="'+n+'"]');
          assert.equal(await slide.locator('.sm-story>div:visible').count(),1);
          assert.equal(await slide.locator('.katex-error').count(),0);
          if(n<prev)continue;
          if(n===0){
            for(const bet of [1,2,4]){
              await click('[data-bet="'+bet+'"]');
              assert.ok((await page.textContent('#sm-hint')).length>8);
            }
            await click('[data-speed="24"]');
            await click('#sm-pause');
            const paused=await page.innerHTML('#sm-front');
            await page.waitForTimeout(140);
            assert.equal(await page.innerHTML('#sm-front'),paused);
            await click('#sm-pause');
            await page.waitForFunction(()=>document.querySelector('#sm-pause').textContent==='重播');
            assert.match(await plot(),/24 m/);
            await click('[data-speed="12"]');
          }else if(n===1){
            for(const a of [12,35,55]){
              await page.fill('.sm-angle',String(a));
              assert.ok((await plot()).includes(a+'.0°'));
              const ratio=await slide.evaluate(el=>[...el.querySelectorAll('#sm-front path[transform]')]
                .filter(p=>['#00665e','#73f1d3'].includes(p.getAttribute('fill')))
                .map(p=>p.getBBox().width));
              assert.ok(Math.abs(ratio[0]/302-ratio[1]/250)<1e-5);
            }
            await page.locator('.sm-angle').blur();
          }else if(n===2){
            await click('#sm-close');
            await page.waitForFunction(()=>document.querySelector('#sm-front').textContent.includes('3.0°'));
            await click('#sm-apart');
            assert.match(await plot(),/55\.0°/);
          }else if(n===3){
            for(const slope of ['0','-1.6','1.6']){
              await click('[data-slope="'+slope+'"]');
              const line=await slide.locator('path[stroke="#ffb55d"][stroke-width="9"]').getAttribute('d');
              const [x,y,u,v]=line.slice(1).split(/[,L]/).map(Number);
              assert.equal((y-v)*8/(u-x),Number(slope));
            }
          }else{
            for(const [speed,brake,normal,total] of [[12,0,'1.2','1.20'],[24,0,'4.8','4.80'],[24,-1.6,'4.8','5.06'],[12,-1.6,'1.2','2.00']]){
              await click('[data-test="'+speed+'"]');
              await click('[data-brake="'+brake+'"]');
              assert.ok((await plot()).includes('法向　'+normal));
              assert.ok((await plot()).includes('合加速度大小　'+total));
            }
          }
          assert.ok(await slide.evaluate(el=>el.querySelector('.sm-copy').getBoundingClientRect().bottom<=el.getBoundingClientRect().bottom));
        }
        await page.keyboard.press('ArrowLeft');
        await page.waitForSelector('#mk-1-4-02.present[data-step="4"]');
        await page.keyboard.press('ArrowRight');
        await slide.waitFor();
        assert.deepEqual(errors,[]);
        await page.close();
        console.log(mode,viewport.width,'§1.4 P03 passed');
      }
    }finally{await server.close()}
  }
}finally{await browser.close()}
