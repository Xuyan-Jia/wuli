// Run with node courses/mechanics/kinematics-1-5/check-pace.mjs
import assert from 'node:assert/strict';
import {build,createServer,preview} from 'vite';
import {chromium} from 'playwright-core';

async function capture(page,id) {
  const jpg = await page.screenshot({type:'jpeg',quality:80});
  const data = jpg.toString('base64');
  for (let i=0; i<data.length; i+=6000)
    console.log('SHOT'+id+'_'+i+' '+data.slice(i,i+6000));
}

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
        await page.goto(server.resolvedUrls.local[0]+'courses/mechanics/kinematics-1-5/#/mk-1-5-06');
        const slide=page.locator('#mk-1-5-06.present');
        await slide.locator('#pc-time-label').waitFor();
        await page.evaluate(()=>document.fonts.ready);
        const click=sel=>slide.locator(sel+':visible').click();
        const seen=new Set(); for(const n of [0,1,2,3,4,3,2,1,0]){
          const prev=Number(await slide.getAttribute('data-step'));
          if(prev!==n)await page.keyboard.press(prev<n?'ArrowRight':'ArrowLeft');
          await page.waitForSelector('#mk-1-5-06[data-step="'+n+'"]');
          if(viewport.width===1600&&mode==='dev'&&!seen.has(n)){
seen.add(n);
if(n===1||n===2)await slide.locator('#pc-time').fill('1');
await page.waitForTimeout(350);
await capture(page,n);
}
const clock=slide.locator('#pc-time');
          if(n===0){
            await click('[data-predict=yes]');
            await click('[data-predict=no]');
            assert.match(await slide.locator('#pc-hint').textContent(),/中途/);
          }
          if(n===1||n===2){
            for(const t of [0,.5,1,1.5,2]){
              await clock.fill(String(t));
              await clock.blur();
              for(const i of [0,1]){
                const angle=await slide.locator('#pc-car'+i).getAttribute('transform');
                const travelled=-parseFloat(angle.slice(7))*Math.PI/180;
                assert.ok(Math.abs(travelled-(i?t+t**3/6:t+t*t/2))<1e-7);
                const info=await slide.locator('#pc-info'+i).textContent();
                assert.equal(info,(i?1+t*t/2:1+t).toFixed(2)+'m/s');
                const dot=slide.locator('#pc-cursor circle').nth(i);
                assert.equal(Number(await dot.getAttribute('cx')),123+290*t);
                assert.equal(Number(await dot.getAttribute('cy')),790-76*(i?1+t*t/2:1+t));
                if(n===2)assert.equal(await slide.locator('#pc-arrow'+i+' path').count(),i&&t===0?0:1);
              }
            }
            await click('#pc-run');
            await page.waitForTimeout(200);
            await click('#pc-run');
            const paused=await clock.inputValue();
            assert.ok(+paused>0&&+paused<2);
            await page.waitForTimeout(80);
            assert.equal(await clock.inputValue(),paused);
            await click('#pc-start');
            assert.equal(await clock.inputValue(),'0');
          }
          if(n>=3){
            assert.equal(await slide.locator('#pc-info0').textContent(),'4.00m');
            assert.equal(await slide.locator('#pc-info1').textContent(),'3.33m');
            await slide.locator('path[fill="url(#pc-extra)"]').waitFor();
          }
          await page.evaluate(()=>document.fonts.ready);
          assert.ok(await slide.evaluate(el=>{
            const rect=el.getBoundingClientRect(),copy=el.querySelector('.pc-copy'),bar=el.querySelector('.pc-bar');
            return !el.querySelector('.katex-error') && copy.scrollWidth<=copy.clientWidth+1 &&
              copy.getBoundingClientRect().bottom<(bar.hidden?rect.bottom:bar.getBoundingClientRect().top)-rect.height*.02;
          }),'layout step '+n);
        }
        await page.keyboard.press('ArrowLeft');
        await page.waitForSelector('#mk-1-5-05.present[data-step="4"]');
        await page.keyboard.press('ArrowRight');
        await slide.waitFor();
        assert.deepEqual(errors,[]);
        await page.close();
        console.log(mode,viewport.width,'§1.5 P06 passed');
      }
    }finally{await server.close()}
  }
}finally{await browser.close()}
