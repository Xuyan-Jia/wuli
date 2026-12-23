// Run with node courses/mechanics/kinematics-1-5/check-reel.mjs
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
        await page.goto(server.resolvedUrls.local[0]+'courses/mechanics/kinematics-1-5/#/mk-1-5-05');
        const slide=page.locator('#mk-1-5-05.present');
        await slide.locator('#rl-meter').waitFor();
        await page.evaluate(()=>document.fonts.ready);
        const click=sel=>slide.locator(sel+':visible').click();
        for(const n of [0,1,2,3,4,3,2,1,0]){
          const prev=Number(await slide.getAttribute('data-step'));
          if(prev!==n)await page.keyboard.press(prev<n?'ArrowRight':'ArrowLeft');
          await page.waitForSelector('#mk-1-5-05[data-step="'+n+'"]');
          const meter=slide.locator('#rl-meter');
          const clock=slide.locator('#rl-time');
          if(n===0){
            for(const k of [1,2,4])await click('[data-turns="'+k+'"]');
            assert.match(await slide.locator('#rl-hint').textContent(),/初始转速/);
          }
          if(n===1){
            await click('#rl-play');
            await page.waitForTimeout(240);
            await click('#rl-play');
            const paused=await clock.inputValue();
            assert.ok(+paused>0);
            await page.waitForTimeout(100);
            assert.equal(await clock.inputValue(),paused);
            await click('#rl-reset');
            assert.equal(await clock.inputValue(),'0');
          }
          if(n===2||n===4){
            for(const k of n===2?[1]:[1,2,4]){
              if(n===4)await click('[data-brake="'+k+'"]');
              const initial=n===2?1:2,stop=4*initial/k;
              assert.equal(+await clock.getAttribute('max'),stop);
              for(const t of [stop/4,stop/2,stop]){
                await clock.fill(String(t));
                await clock.blur();
                const turns=t*(initial-k*t/8);
                assert.ok((await meter.textContent()).endsWith(turns.toFixed(2)));
                assert.equal(await slide.locator('#rl-disc').getAttribute('transform'),'rotate('+(-360*turns)+')');
                const area=await slide.locator('#rl-chart path[fill="url(#rl-area)"]').evaluate(path=>{
                  const [p,q,r,s,y]=Array.from(path.getAttribute('d').matchAll(/[\d.]+/g),m=>Number(m[0]));
                  return (s-p)*(2*q-r-y)/2;
                });
                assert.ok(Math.abs(area/(562*210)*4*initial**2-turns)<1e-6);
              }
              assert.match(await meter.textContent(),/0 rad\/s/);
            }
            if(n===4)assert.match(await slide.locator('#rl-result').textContent(),/达标/);
          }
          await page.evaluate(()=>document.fonts.ready);
          assert.ok(await slide.evaluate(el=>{
            const rect=el.getBoundingClientRect(),copy=el.querySelector('.rl-copy'),bar=el.querySelector('.rl-bar');
            return !el.querySelector('.katex-error') && copy.scrollWidth<=copy.clientWidth+1 &&
              copy.getBoundingClientRect().bottom<(bar.hidden?rect.bottom:bar.getBoundingClientRect().top)-rect.height*.015;
          }),'layout step '+n);
        }
        await page.keyboard.press('ArrowLeft');
        await page.waitForSelector('#mk-1-5-04.present[data-step="4"]');
        await page.keyboard.press('ArrowRight');
        await slide.waitFor();
        assert.deepEqual(errors,[]);
        await page.close();
        console.log(mode,viewport.width,'§1.5 P05 passed');
      }
    }finally{await server.close()}
  }
}finally{await browser.close()}
