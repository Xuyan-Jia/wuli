// Run with node courses/mechanics/kinematics-1-4/check-shell.mjs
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
        await page.goto(server.resolvedUrls.local[0]+'courses/mechanics/kinematics-1-4/#/mk-1-4-14');
        const slide=page.locator('#mk-1-4-14.present');
        await slide.locator('.sh14-dynamic circle').first().waitFor();
        await page.evaluate(()=>document.fonts.ready);
        const click=sel=>slide.locator(sel+':visible').click();
        for(const n of [0,1,2,3,4,3,2,1,0]){
          const prev=Number(await slide.getAttribute('data-step'));
          if(prev!==n)await page.keyboard.press(prev<n?'ArrowRight':'ArrowLeft');
          await page.waitForSelector('#mk-1-4-14[data-step="'+n+'"]');
          assert.equal(await slide.locator('.sh14-story>div:visible').count(),1);
          assert.equal(await slide.locator('.katex-error').count(),0);
          const site=t=>click('[data-site14="'+t+'"]');
          const radius=async()=>Number(await slide.locator('.sh14-circle').getAttribute('r'));
          if(n===0){
            await click('[data-speed14=up]');
            assert.match(await page.textContent('#sh14-hint'),/导数/);
            await click('[data-speed14=same]');
            assert.match(await page.textContent('#sh14-hint'),/^对/);
          }
          if(n===1)assert.equal(await slide.locator('.sh14-dynamic circle').count(),17);
          if(n===2||n===3){
            for(const t of [20,5]){
              await site(t);
              assert.equal(await radius(),21*(1+.4*t));
              if(n===3){
                assert.ok(await slide.locator(".sh14-values").evaluate(p=>p.scrollWidth<=p.clientWidth));
                const width=await slide.locator('[data-sh14=normal]').evaluate(e=>e.getBBox().width);
                assert.equal(width,t===5?120:40);
              }
            }
          }
          if(n===4){
            const slider=slide.locator('input');
            for(const t of [0,1,5,15,20,29.9,30]){
              await slider.fill(String(t));
              assert.ok(Math.abs(await radius()-21*(1+.4*t))<.001);
              const data=await slide.evaluate(el=>{
                const c=el.querySelector('.sh14-circle'),v=el.querySelector('[data-sh14=v]');
                const {e:x,f:y}=v.transform.baseVal[0].matrix;
                const a=v.transform.baseVal[1].angle*Math.PI/180;
                const dx=x-c.cx.baseVal.value,dy=y-c.cy.baseVal.value;
                return [Math.hypot(dx,dy)-c.r.baseVal.value,dx*Math.cos(a)+dy*Math.sin(a)];
              });
              assert.ok(data.every(x=>Math.abs(x)<.001));
            }
            await click('#sh14-play');
            await page.waitForFunction(()=>Number(document.querySelector('#sh14-time').value)<2);
            await click('#sh14-play');
            const paused=await slider.inputValue();
            await page.waitForTimeout(140);
            assert.equal(await slider.inputValue(),paused);
            await site(0);
            assert.equal(await slider.inputValue(),'0');
          }
          assert.ok(await slide.evaluate(el=>el.querySelector('.sh14-copy').getBoundingClientRect().bottom<=el.getBoundingClientRect().bottom),String(n));
        }
        await page.keyboard.press('ArrowLeft');
        await page.waitForSelector('#mk-1-4-13.present[data-step="4"]');
        await page.keyboard.press('ArrowRight');
        await slide.waitFor();
        assert.deepEqual(errors,[]);
        await page.close();
        console.log(mode,viewport.width,'§1.4 P14 passed');
      }
    }finally{await server.close()}
  }
}finally{await browser.close()}
