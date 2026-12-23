// Run with node courses/mechanics/kinematics-1-5/check-vinyl.mjs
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
        await page.goto(server.resolvedUrls.local[0]+'courses/mechanics/kinematics/');
        await page.getByRole('link',{name:/§1[.]5.*打开课件/}).click();
        const slide=page.locator('#mk-1-5-01.present');
        await slide.locator('#vinyl-live circle').first().waitFor();
        if(mode==='dev')await page.locator('.we-entry').waitFor();
        await page.evaluate(()=>document.fonts.ready);
        const click=sel=>slide.locator(sel+':visible').click();
        async function geometry(deg){
          const positions=await slide.locator('#vinyl-live g').evaluateAll(gs=>gs.map(g=>{
            const {e,f}=g.transform.baseVal[0].matrix;
            return [e,f];
          }));
          assert.equal(positions.length,2);
          for(const [i,[x,y]] of positions.entries()){
            const r=96*(i+1),a=deg*Math.PI/180;
            assert.ok(Math.hypot(x-r*Math.cos(a),y+r*Math.sin(a))<.001);
          }
        }
        const scrub=slide.locator('#vn-progress');
        for(const n of [0,1,2,3,4,3,2,1,0]){
          const prev=Number(await slide.getAttribute('data-step'));
          if(prev!==n)await page.keyboard.press(prev<n?'ArrowRight':'ArrowLeft');
          await page.waitForSelector('#mk-1-5-01[data-step="'+n+'"]');
          assert.equal(await slide.locator('.vn-story>div:visible').count(),1);
          assert.equal(await slide.locator('.katex-error').count(),0);
          if(n===0){
            await click('[data-vote=more]');
            await click('[data-vote=equal]');
            assert.match(await page.textContent('#vn-hint'),/^对/);
            await geometry(90);
          }
          if(n===1){
            const lengths=await slide.locator('#vinyl-live path[stroke-width="8"]').evaluateAll(ps=>ps.map(p=>p.getTotalLength()));
            assert.ok(Math.abs(lengths[1]/lengths[0]-2)<.001);
          }
          if(n===2){
            for(const x of [-180,-90,0,90,180]){
              await slide.locator('#vn-angle').fill(String(x));
              await geometry(x);
            }
            await click('[data-pos="0"]');
          }
          if(n===3){
            await geometry(350);
            await scrub.fill('500');
            await geometry(360);
            await click('[data-cross=bad]');
            assert.equal(await slide.locator('#vn-proof').isVisible(),false);
            await click('[data-cross=ok]');
            await geometry(370);
            assert.match(await page.textContent('#vn-meter'),/370/);
            assert.ok(await slide.locator('#vn-proof').isVisible());
          }
          if(n===4){
            for(const p of [2,4]){
              await click('[data-period="'+p+'"]');
              await page.waitForFunction(()=>+document.querySelector('#vn-progress').value>10);
              await click('#vn-play');
              const paused=await scrub.inputValue();
              await page.waitForTimeout(100);
              assert.equal(await scrub.inputValue(),paused);
              assert.ok((await page.textContent('#vn-omega')).includes(p===2?'π rad/s':'π/2 rad/s'));
              await scrub.fill('1000');
              await geometry(360);
              await click('#vn-home');
              await geometry(0);
            }
          }
          assert.ok(await slide.evaluate(el=>el.querySelector('.vn-copy').getBoundingClientRect().bottom<=el.getBoundingClientRect().bottom),String(n));
        }
        if(mode==='dev'){
          await page.locator('.we-entry').click();
          await page.locator('[data-we=save]').waitFor();
          await page.locator('[data-we=exit]').click();
        }
        await page.getByRole('link',{name:/返回章节/}).click();
        await page.locator('.chapter-sections').waitFor();
        assert.deepEqual(errors,[]);
        await page.close();
        console.log(mode,viewport.width,'§1.5 P01 passed');
      }
    }finally{await server.close()}
  }
}finally{await browser.close()}
