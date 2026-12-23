// Run with node courses/mechanics/kinematics-1-4/check-bearing.mjs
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
        await page.goto(server.resolvedUrls.local[0]+'courses/mechanics/kinematics-1-4/#/mk-1-4-15');
        const slide=page.locator('#mk-1-4-15.present');
        await slide.locator('[data-bg15=v]').first().waitFor();
        await page.evaluate(()=>document.fonts.ready);
        const click=sel=>slide.locator(sel+':visible').click();
        for(const n of [0,1,2,3,4,3,2,1,0]){
          const prev=Number(await slide.getAttribute('data-step'));
          if(prev!==n)await page.keyboard.press(prev<n?'ArrowRight':'ArrowLeft');
          await page.waitForSelector('#mk-1-4-15[data-step="'+n+'"]');
          const vec=id=>slide.locator('[data-bg15="'+id+'"]');
          assert.equal(await slide.locator('.bg15-story>div:visible').count(),1);
          assert.equal(await slide.locator('.katex-error').count(),0);
          if(n<4){
            assert.equal(await vec('v').count(),3);
            const rotations=id=>vec(id).evaluateAll(es=>es.map(e=>e.transform.baseVal[1].angle));
            assert.deepEqual(await rotations('v'),[-90,-90,-90]);
            assert.deepEqual(await rotations('a'),[0,-55,55]);
          }
          if(n===0){
            await click('[data-pick15=a]');
            assert.match(await page.textContent('#bg15-hint'),/为零/);
            await click('[data-pick15=b]');
            assert.match(await page.textContent('#bg15-hint'),/^对/);
          }
          if(n===1)assert.equal(await vec('tangent').count(),2);
          if(n===2){
            assert.equal(await vec('normal').count(),0);
            await click('[data-turn15=two]');
            assert.equal(await vec('normal').count(),3);
            await click('[data-turn15=all]');
            assert.match(await page.textContent('#bg15-turn'),/^对/);
          }
          if(n===4){
            const slider=slide.locator('input');
            for(const a of [0,1,35,89,90,91,145,179,180]){
              if(a%90)await slider.fill(String(a));
              else await click('[data-angle15="'+a+'"]');
              const result=await page.textContent('#bg15-result');
              assert.ok(result.includes(a===90?'为零':a<90?'增大':'减小'));
              assert.ok(result.includes(a===0||a===180?'不转向':'向右'));
              for(const [id,value] of [['normal',Math.sin(a*Math.PI/180)],['tangent',Math.cos(a*Math.PI/180)]]){
                const len=Math.abs(value)*104;
                if(len<.001)assert.equal(await vec(id).count(),0);
                else assert.ok(Math.abs(await vec(id).evaluate(e=>e.getBBox().width)-len)<.001);
              }
            }
            await click('#bg15-sweep');
            await page.waitForFunction(()=>Number(document.querySelector('#bg15-angle').value)<20);
            await click('#bg15-sweep');
            const paused=await slider.inputValue();
            await page.waitForTimeout(150);
            assert.equal(await slider.inputValue(),paused);
          }
          assert.ok(await slide.evaluate(el=>el.querySelector('.bg15-story').getBoundingClientRect().bottom<=el.getBoundingClientRect().bottom),String(n));
        }
        await page.keyboard.press('ArrowLeft');
        await page.waitForSelector('#mk-1-4-14.present[data-step="4"]');
        await page.keyboard.press('ArrowRight');
        await slide.waitFor();
        assert.deepEqual(errors,[]);
        await page.close();
        console.log(mode,viewport.width,'§1.4 P15 passed');
      }
    }finally{await server.close()}
  }
}finally{await browser.close()}
