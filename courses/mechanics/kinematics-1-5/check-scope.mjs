// Run with node courses/mechanics/kinematics-1-5/check-scope.mjs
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
        await page.goto(server.resolvedUrls.local[0]+'courses/mechanics/kinematics-1-5/#/mk-1-5-02');
        const slide=page.locator('#mk-1-5-02.present');
        await slide.locator('#sc-read').waitFor();
        await page.evaluate(()=>document.fonts.ready);
        const click=sel=>slide.locator(sel+':visible').click();
        for(const n of [0,1,2,3,4,3,2,1,0]){
          const prev=Number(await slide.getAttribute('data-step'));
          if(prev!==n)await page.keyboard.press(prev<n?'ArrowRight':'ArrowLeft');
          await page.waitForSelector('#mk-1-5-02[data-step="'+n+'"]');
          if(!n){
            await click('[data-still=yes]');
            assert.match(await slide.locator('#sc-read').textContent(),/瞬时静止/);
          }
          if(n===1){
            for(const dt of [1,0.5,0.1]){
              await click('[data-dt="'+dt+'"]');
              assert.equal(await slide.locator('#sc-avg').textContent(),(2-dt)+' rad/s');
            }
          }
          if(n===4){
            await click('#sc-play');
            await page.waitForTimeout(200);
            await click('#sc-play');
            assert.match(await slide.locator('#sc-read').textContent(),/顺时针/);
            await click('#sc-reset');
            assert.equal(await slide.locator('#sc-time').inputValue(),'0');
            await click('#sc-turn');
            assert.equal(await slide.locator('#sc-time').inputValue(),'2');
          }
          assert.ok(await slide.evaluate(el=>{
            const rect=s=>el.querySelector(s).getBoundingClientRect();
            return !el.querySelector('.katex-error') && rect('.sc-copy').bottom<=
              (el.querySelector('.sc-bar').hidden?el.getBoundingClientRect().bottom:rect('.sc-bar').top);
          }),'bounds at step '+n);
        }
        await page.keyboard.press('ArrowLeft');
        await page.waitForSelector('#mk-1-5-01.present[data-step="4"]');
        await page.keyboard.press('ArrowRight');
        await slide.waitFor();
        assert.deepEqual(errors,[]);
        await page.close();
        console.log(mode,viewport.width,'§1.5 P02 passed');
      }
    }finally{await server.close()}
  }
}finally{await browser.close()}
