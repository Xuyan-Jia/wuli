// Run with node courses/mechanics/kinematics-1-4/check-brass.mjs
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
        await page.goto(server.resolvedUrls.local[0]+'courses/mechanics/kinematics-1-4/#/mk-1-4-08');
        const slide=page.locator('#mk-1-4-08.present');
        await slide.locator('#bs-moving text').first().waitFor();
        await page.evaluate(()=>document.fonts.ready);
        const plot=()=>page.textContent('#bs-moving');
        const click=sel=>slide.locator(sel+':visible').click();
        for(const n of [0,1,2,3,4,3,2,1,0]){
          const prev=Number(await slide.getAttribute('data-step'));
          if(prev!==n)await page.keyboard.press(prev<n?'ArrowRight':'ArrowLeft');
          await page.waitForSelector('#mk-1-4-08[data-step="'+n+'"]');
          assert.equal(await slide.locator('.bs-story>div:visible').count(),1);
          assert.equal(await slide.locator('.katex-error').count(),0);
          if(n<prev)continue;
          const point=()=>slide.locator('#bs-moving circle').nth(1).evaluate(e=>[e.cx.baseVal.value,e.cy.baseVal.value]);
          if(n===0){
            await click('[data-equal="no"]');
            assert.match(await page.textContent('#bs-hint'),/极限/);
            await click('[data-equal="yes"]');
            assert.match(await page.textContent('#bs-hint'),/^对/);
          }else if(n===1){
            const p=await point();
            assert.match(await plot(),/−2\.00.*速率　2\.00/);
            await click('[data-sign="1"]');
            assert.ok(!(await plot()).includes('−'));
            assert.deepEqual(await point(),p);
          }else if(n===2){
            assert.match(await plot(),/−1\.00/);
            await click('[data-at="2"]');
            assert.match(await plot(),/4\.00/);
            assert.deepEqual(await point(),[1443,364]);
          }else if(n===3){
            for(const [side,word] of [[-1,'顺时针'],[1,'逆时针'],[0,'速度为零']]){
              await click('[data-side="'+side+'"]');
              assert.ok((await page.textContent('#bs-side')).includes(word));
              assert.equal(await slide.locator('#bs-moving path[transform]').count(),Number(side!==0));
            }
          }else{
            const p=await point();
            assert.match(await plot(),/顺时针/);
            await click('[data-same="late"]');
            assert.deepEqual(await point(),p);
            assert.match(await plot(),/逆时针/);
            assert.match(await page.textContent('#bs-read'),/1\.382/);
            await click('#bs-zero');
            assert.match(await plot(),/瞬时静止/);
            const time=page.locator('#bs-time');
            for(const t of [0,.5,1,1.6,2]){
              await time.fill(String(t));
              const [x,y]=await point();
              const s=t*t*(t-2);
              assert.ok(Math.abs(Math.atan2(231-y,x-1195)-s)<.00001);
              const tangent=await slide.locator('#bs-moving path[stroke-width="7"]').getAttribute('d');
              const [x1,y1,x2,y2]=tangent.slice(1).split(/[,L]/).map(Number);
              assert.ok(Math.abs((y1-y2)*249/154/(x2-x1)-t*(3*t-4))<.00001);
            }
            await click('#bs-play');
            await page.waitForFunction(()=>+document.querySelector('#bs-time').value<1);
            await click('#bs-play');
            const paused=await time.inputValue();
            await page.waitForTimeout(150);
            assert.equal(await time.inputValue(),paused);
            await click('#bs-play');
          }
          assert.ok(await slide.evaluate(el=>el.querySelector('.bs-copy').getBoundingClientRect().bottom<=el.getBoundingClientRect().bottom),String(n));
        }
        await page.keyboard.press('ArrowLeft');
        await page.waitForSelector('#mk-1-4-07.present[data-step="4"]');
        await page.keyboard.press('ArrowRight');
        await slide.waitFor();
        assert.deepEqual(errors,[]);
        await page.close();
        console.log(mode,viewport.width,'§1.4 P08 passed');
      }
    }finally{await server.close()}
  }
}finally{await browser.close()}
