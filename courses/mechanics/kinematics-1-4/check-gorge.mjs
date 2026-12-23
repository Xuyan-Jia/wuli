// Run with node courses/mechanics/kinematics-1-4/check-gorge.mjs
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
        await page.goto(server.resolvedUrls.local[0]+'courses/mechanics/kinematics-1-4/#/mk-1-4-04');
        const slide=page.locator('#mk-1-4-04.present');
        await slide.locator('#kg-meter text').first().waitFor();
        await page.evaluate(()=>document.fonts.ready);
        const plot=()=>page.textContent('#kg-meter');
        const click=sel=>slide.locator(sel+':visible').click();
        for(const n of [0,1,2,3,4,3,2,1,0]){
          const prev=Number(await slide.getAttribute('data-step'));
          if(prev!==n)await page.keyboard.press(prev<n?'ArrowRight':'ArrowLeft');
          await page.waitForSelector('#mk-1-4-04[data-step="'+n+'"]');
          assert.equal(await slide.locator('.kg-story>div:visible').count(),1);
          assert.equal(await slide.locator('.katex-error').count(),0);
          if(n<prev)continue;
          if(n===0){
            for(const vote of ['up','even','down']){
              await click('[data-vote="'+vote+'"]');
              assert.ok((await page.textContent('#kg-feedback')).length>10);
            }
          }else if(n===1){
            for(const [t,angle] of [[1.6,'36.9'],[0,'90.0'],[-1.6,'143.1']]){
              await click('[data-mode="'+t+'"]');
              assert.ok((await plot()).includes(angle+'°'));
            }
          }else if(n===2){
            for(const r of [60,180,120]){
              await click('[data-fit="'+r+'"]');
              const circle=slide.locator('#kg-plot circle').first();
              assert.ok(Math.abs(+await circle.getAttribute('r')/1.42-r)<1e-6);
              assert.equal(+await circle.getAttribute('cy')+Number(await circle.getAttribute('r')),570);
              assert.ok((await page.textContent('#kg-match')).length>5);
            }
          }else if(n===3){
            for(const s of [-100,-50,0,50,100]){
              await page.fill('#kg-pos',String(s));
              const [circle,c,p]=await slide.locator('#kg-plot circle').evaluateAll(els=>els.map(e=>({
                x:e.cx.baseVal.value,y:e.cy.baseVal.value,r:e.r.baseVal.value
              })));
              const u=s/100,rho=120*Math.pow(1+u*u,1.5);
              assert.ok(Math.abs(circle.r-1.42*rho)<0.001);
              assert.ok(Math.abs(Math.hypot(p.x-c.x,p.y-c.y)-circle.r)<0.001);
              assert.ok(Math.abs((p.x-c.x)-u*(p.y-c.y))<0.001);
              assert.ok((await plot()).includes((144/rho).toFixed(2)));
            }
            await click('[data-place="0"]');
            assert.ok((await plot()).includes('120.0 m'));
          }else{
            assert.ok((await plot()).includes('0.95 m'));
            await click('[data-limit="0"]');
            assert.ok((await plot()).includes('2.70 m'));
            await click('#kg-solve');
            assert.match(await page.textContent('#kg-answer'),/12 m\/s/);
          }
          assert.ok(await slide.evaluate(el=>el.querySelector('.kg-copy').getBoundingClientRect().bottom<=el.getBoundingClientRect().bottom),String(n));
        }
        await page.keyboard.press('ArrowLeft');
        await page.waitForSelector('#mk-1-4-03.present[data-step="4"]');
        await page.keyboard.press('ArrowRight');
        await slide.waitFor();
        assert.deepEqual(errors,[]);
        await page.close();
        console.log(mode,viewport.width,'§1.4 P04 passed');
      }
    }finally{await server.close()}
  }
}finally{await browser.close()}
