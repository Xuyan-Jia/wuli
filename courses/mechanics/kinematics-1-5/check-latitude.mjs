// Run with node courses/mechanics/kinematics-1-5/check-latitude.mjs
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
        await page.goto(server.resolvedUrls.local[0]+'courses/mechanics/kinematics-1-5/#/mk-1-5-04');
        const slide=page.locator('#mk-1-5-04.present');
        await slide.locator('#lt-dynamic').waitFor();
        await page.evaluate(()=>document.fonts.ready);
        const click=sel=>slide.locator(sel+':visible').click();
        for(const n of [0,1,2,3,4,3,2,1,0]){
          const prev=Number(await slide.getAttribute('data-step'));
          if(prev!==n)await page.keyboard.press(prev<n?'ArrowRight':'ArrowLeft');
          await page.waitForSelector('#mk-1-5-04[data-step="'+n+'"]');
          if(n===0){
            for(const key of ['same','40','31','23'])await click('[data-city="'+key+'"]');
            assert.match(await slide.locator('#lt-reply').textContent(),/广州/);
          }
          if(n===4){
            const read=slide.locator('#lt-dynamic');
            for(const [lat,v,a] of [[0,463,'0.0337'],[23,426,'0.0310'],[31,397,'0.0289'],
              [40,355,'0.0258'],[60,232,'0.0168'],[90,0,'0.0000']]){
              await slide.locator('#lt-lat').fill(String(lat));
              const values=await read.textContent();
              assert.ok(values.includes('v = '+v+' m/s')&&values.includes('aₙ = '+a+' m/s²'),values);
            }
            await click('[data-lat="60"]');
            assert.match(await slide.locator('#lt-note').textContent(),/减半/);
            await click('#lt-play');
            await page.waitForFunction(()=>Number(document.querySelector('#lt-dynamic circle')?.getAttribute('cx'))>10);
            await click('#lt-play');
            const x=await read.locator('circle').getAttribute('cx');
            await page.waitForTimeout(100);
            assert.equal(await read.locator('circle').getAttribute('cx'),x);
            await click('#lt-home');
            assert.equal(await slide.locator('#lt-lat').inputValue(),'0');
          }
          await page.evaluate(()=>document.fonts.ready);
          assert.ok(await slide.evaluate(el=>{
            const rect=el.getBoundingClientRect(),copy=el.querySelector('.lt-copy');
            return !el.querySelector('.katex-error') && copy.scrollWidth<=copy.clientWidth+1 &&
              copy.getBoundingClientRect().bottom<rect.bottom-rect.height*.025;
          }),'layout step '+n);
        }
        await page.keyboard.press('ArrowLeft');
        await page.waitForSelector('#mk-1-5-03.present[data-step="4"]');
        await page.keyboard.press('ArrowRight');
        await slide.waitFor();
        assert.deepEqual(errors,[]);
        await page.close();
        console.log(mode,viewport.width,'§1.5 P04 passed');
      }
    }finally{await server.close()}
  }
}finally{await browser.close()}
