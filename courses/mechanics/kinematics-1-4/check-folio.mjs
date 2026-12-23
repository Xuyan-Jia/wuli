// Run with node courses/mechanics/kinematics-1-4/check-folio.mjs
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
        await page.goto(server.resolvedUrls.local[0]+'courses/mechanics/kinematics-1-4/#/mk-1-4-13');
        const slide=page.locator('#mk-1-4-13.present');
        await slide.locator('.fo-live circle').first().waitFor();
        await page.evaluate(()=>document.fonts.ready);
        const click=sel=>slide.locator(sel+':visible').click();
        for(const n of [0,1,2,3,4,3,2,1,0]){
          const prev=Number(await slide.getAttribute('data-step'));
          if(prev!==n)await page.keyboard.press(prev<n?'ArrowRight':'ArrowLeft');
          await page.waitForSelector('#mk-1-4-13[data-step="'+n+'"]');
          const vector=id=>slide.locator('[data-fo="'+id+'"]');
          const angle=id=>vector(id).evaluate(e=>e.transform.baseVal[1].angle);
          assert.equal(await slide.locator('.fo-story>div:visible').count(),1);
          assert.equal(await slide.locator('.katex-error').count(),0);
          if(n===0){
            await click('[data-sign-test=yes]');
            assert.match(await page.textContent('#fo-hint'),/负方向/);
            await click('[data-sign-test=no]');
            assert.match(await page.textContent('#fo-hint'),/^对/);
          }
          if(n===1){
            const v=await angle('v'),a=await angle('a'),axis=await angle('positive');
            await click('[data-axis=back]');
            assert.equal(await angle('v'),v);
            assert.equal(await angle('a'),a);
            assert.ok(Math.abs(await angle('positive')-axis-180)<0.01);
            assert.match(await page.textContent('#fo-sign'),/vτ < 0.*aτ > 0/);
          }
          if(n===2)assert.match(await slide.locator('.fo-live').textContent(),/钝角/);
          if(n===3){
            assert.match(await slide.locator('.fo-live').textContent(),/锐角/);
            await click('[data-q-test=slow]');
            await click('[data-q-test=fast]');
            assert.match(await page.textContent('#fo-reply'),/^对/);
          }
          if(n===4){
            const slider=slide.locator('input');
            for(const t of [0,0.1,0.25,0.49,0.5,0.65,0.9,1]){
              await slider.fill(String(t));
              const [x,y]=await vector('v').evaluate(e=>[e.transform.baseVal[0].matrix.e-1202,e.transform.baseVal[0].matrix.f-420]);
              const v=await angle('v')*Math.PI/180,a=await angle('a')*Math.PI/180;
              assert.ok(Math.abs((x/240)**2+(y/195)**2-1)<0.00001);
              assert.ok(Math.abs(x*Math.cos(v)/240**2+y*Math.sin(v)/195**2)<1e-7);
              assert.ok(Math.cos(a-Math.atan2(-y,Math.sqrt(240**2-195**2)-x))>0.999999);
              const dot=Math.cos(v-a);
              if(t===0||t===0.5||t===1)assert.ok(Math.abs(dot)<0.00001);
              else assert.equal(dot>0,t>0.5);
            }
            await click('[data-stop=far]');
            assert.match(await page.textContent('#fo-read'),/最小/);
            await click('[data-stop=near]');
            assert.match(await page.textContent('#fo-read'),/最大/);
            await click('#fo-play');
            await page.waitForFunction(()=>Number(document.querySelector('#fo-time').value)>0.01);
            await click('#fo-play');
            const paused=await slider.inputValue();
            await page.waitForTimeout(140);
            assert.equal(await slider.inputValue(),paused);
          }
          assert.ok(await slide.evaluate(el=>el.querySelector('.fo-copy').getBoundingClientRect().bottom<=el.getBoundingClientRect().bottom),String(n));
        }
        await page.keyboard.press('ArrowLeft');
        await page.waitForSelector('#mk-1-4-12.present[data-step="4"]');
        await page.keyboard.press('ArrowRight');
        await slide.waitFor();
        assert.deepEqual(errors,[]);
        await page.close();
        console.log(mode,viewport.width,'§1.4 P13 passed');
      }
    }finally{await server.close()}
  }
}finally{await browser.close()}
