// Run with node courses/mechanics/kinematics-1-4/check-coast.mjs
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
        await page.goto(server.resolvedUrls.local[0]+'courses/mechanics/kinematics-1-4/#/mk-1-4-05');
        const slide=page.locator('#mk-1-4-05.present');
        await slide.locator('#cc-meter text').first().waitFor();
        await page.evaluate(()=>document.fonts.ready);
        const plot=()=>page.textContent('#cc-meter');
        const click=sel=>slide.locator(sel+':visible').click();
        for(const n of [0,1,2,3,4,3,2,1,0]){
          const prev=Number(await slide.getAttribute('data-step'));
          if(prev!==n)await page.keyboard.press(prev<n?'ArrowRight':'ArrowLeft');
          await page.waitForSelector('#mk-1-4-05[data-step="'+n+'"]');
          assert.equal(await slide.locator('.cc-story>div:visible').count(),1);
          assert.equal(await slide.locator('.katex-error').count(),0);
          if(n<prev)continue;
          if(n===0){
            await click('[data-pick="tangent"]');
            assert.match(await page.textContent('#cc-hint'),/^对/);
            await click('[data-pick="total"]');
            assert.match(await page.textContent('#cc-hint'),/转弯/);
          }else if(n===1){
            assert.match(await plot(),/19\.6 m\/s.*−0\.4 m/);
          }else if(n===2){
            assert.match(await plot(),/1\.9208 m/);
            await click('[data-lean="front"]');
            assert.match(await page.textContent('#cc-why'),/车后/);
            await click('[data-lean="back"]');
            assert.match(await page.textContent('#cc-why'),/^对/);
          }else if(n===3){
            assert.match(await plot(),/1\.96 m/);
          }else{
            const time=page.locator('#cc-time');
            for(const t of [0,1,5.3,10]){
              await time.fill(String(t));
              const v=20-.4*t,an=v*v/200;
              assert.ok((await plot()).includes(v.toFixed(1)+' m/s'));
              assert.ok((await plot()).includes(Math.hypot(an,.4).toFixed(2)+' m/s²'));
              const vectors=await slide.locator('#cc-plot path[transform]').evaluateAll(paths=>paths.map(path=>{
                const m=path.transform.baseVal.consolidate().matrix;
                const l=path.getBBox().width;
                return [m.a*l,m.b*l,m.e,m.f];
              }));
              const [velocity,tangential,normal,result]=vectors;
              const [x,y,cx,cy]=velocity;
              assert.ok(Math.abs(Math.hypot(cx-1200,cy-106)-462)<.001);
              assert.ok(Math.abs(x*(cx-1200)+y*(cy-106))<.1);
              assert.ok(Math.abs(Math.atan2(y,x)-(.5-(20*t-.2*t*t)/200))<1e-5);
              for(const i of [0,1])assert.ok(Math.abs(tangential[i]+normal[i]-result[i])<.001);
            }
            await click('#cc-play');
            await page.waitForFunction(()=>+document.querySelector('#cc-time').value>0.2&&+document.querySelector('#cc-time').value<10);
            await click('#cc-play');
            const paused=await time.inputValue();
            await page.waitForTimeout(220);
            assert.equal(await time.inputValue(),paused);
            await click('[data-sec="1"]');
            assert.equal(await time.inputValue(),'1');
            await click('[data-sec="10"]');
            assert.match(await plot(),/1\.34 m/);
            await click('#cc-play');
          }
          assert.ok(await slide.evaluate(el=>el.querySelector('.cc-copy').getBoundingClientRect().bottom<=el.getBoundingClientRect().bottom),String(n));
        }
        await page.keyboard.press('ArrowLeft');
        await page.waitForSelector('#mk-1-4-04.present[data-step="4"]');
        await page.keyboard.press('ArrowRight');
        await slide.waitFor();
        assert.deepEqual(errors,[]);
        await page.close();
        console.log(mode,viewport.width,'§1.4 P05 passed');
      }
    }finally{await server.close()}
  }
}finally{await browser.close()}
