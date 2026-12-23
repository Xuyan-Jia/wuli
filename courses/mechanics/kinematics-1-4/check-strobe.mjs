// Run with node courses/mechanics/kinematics-1-4/check-strobe.mjs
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
        await page.goto(server.resolvedUrls.local[0]+'courses/mechanics/kinematics-1-4/#/mk-1-4-12');
        const slide=page.locator('#mk-1-4-12.present');
        await slide.locator('.sb-row').first().waitFor();
        await page.evaluate(()=>document.fonts.ready);
        const click=sel=>slide.locator(sel+':visible').click();
        for(const n of [0,1,2,3,4,3,2,1,0]){
          const prev=Number(await slide.getAttribute('data-step'));
          if(prev!==n)await page.keyboard.press(prev<n?'ArrowRight':'ArrowLeft');
          await page.waitForSelector('#mk-1-4-12[data-step="'+n+'"]');
          assert.equal(await slide.locator('.sb-guide>div:visible').count(),1);
          assert.equal(await slide.locator('.katex-error').count(),0);
          const cell=(r,c)=>slide.locator('[data-row="'+r+'"][data-col="'+c+'"]');
          const answers=[['0','0','0'],['0','≠ 0','≠ 0'],['≠ 0','0','≠ 0'],['≠ 0','≠ 0','≠ 0']];
          for(let r=0;r<4;r++)for(let c=0;c<3;c++)
            assert.equal(await cell(r,c).textContent(),n===4?'·':c<n?answers[r][c]:'?');
          if(n===0){
            assert.equal(await slide.locator('.sb-marker:visible').count(),0);
            await click('#sb-toggle');
            assert.equal(await slide.locator('.sb-marker:visible').count(),4);
            await cell(1,1).click();
            assert.equal(await cell(1,1).textContent(),'≠ 0');
            await cell(1,1).click();
            assert.equal(await cell(1,1).textContent(),'?');
            const slider=slide.locator('input');
            for(const t of [0,0.5,1]){
              await slider.fill(String(t));
              const markers=await slide.locator('.sb-marker').evaluateAll(gs=>gs.map(g=>{
                const {e:x,f:y}=g.transform.baseVal[0].matrix;
                return [x,y,g.transform.baseVal[1].angle,g.firstElementChild.getBBox().width];
              }));
              for(const [i,[x,y,angle,width]] of markers.entries()){
                const s=500*(i<2?t:0.4*t+0.6*t*t);
                assert.ok(Math.abs(width-48*(i<2?1:0.4+1.2*t))<0.01);
                if(i%2){
                  assert.ok(Math.abs(Math.hypot(x-300,y-565)-540)<0.01);
                  assert.ok(Math.abs(angle*Math.PI/180*540+250-s)<0.01);
                }else assert.ok(Math.abs(x-50-s)<0.01&&angle===0);
              }
            }
            await click('#sb-run');
            await page.waitForFunction(()=>Number(document.querySelector('#sb-time').value)<0.5);
            await click('#sb-run');
            const frozen=await slider.inputValue();
            await page.waitForTimeout(120);
            assert.equal(await slider.inputValue(),frozen);
            await click('#sb-reset');
            assert.equal(await slider.inputValue(),'0.5');
          }
          if(n===4){
            await click('[data-kind="3"]');
            assert.match(await page.textContent('#sb-note'),/速率/);
            for(const r of [1,2,3,0]){
              await click('[data-kind="'+r+'"]');
              assert.match(await page.textContent('#sb-note'),/正确/);
              for(let c=0;c<3;c++)assert.equal(await cell(r,c).textContent(),answers[r][c]);
              await click('#sb-next');
            }
          }
          assert.ok(await slide.evaluate(el=>{
            const tools=el.querySelector('.sb-tools').getBoundingClientRect(),box=el.getBoundingClientRect();
            return tools.right<=box.right&&tools.bottom<=box.top+box.height*0.95;
          }),String(n));
        }
        await page.keyboard.press('ArrowLeft');
        await page.waitForSelector('#mk-1-4-11.present[data-step="4"]');
        await page.keyboard.press('ArrowRight');
        await slide.waitFor();
        assert.deepEqual(errors,[]);
        await page.close();
        console.log(mode,viewport.width,'§1.4 P12 passed');
      }
    }finally{await server.close()}
  }
}finally{await browser.close()}
