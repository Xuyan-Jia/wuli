// Run with node courses/mechanics/kinematics-1-4/check-swift.mjs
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
        await page.goto(server.resolvedUrls.local[0]+'courses/mechanics/kinematics-1-4/#/mk-1-4-07');
        const slide=page.locator('#mk-1-4-07.present');
        await slide.locator('#sw-plot text').first().waitFor();
        await page.evaluate(()=>document.fonts.ready);
        const plot=()=>page.textContent('#sw-plot');
        const click=sel=>slide.locator(sel+':visible').click();
        for(const n of [0,1,2,3,4,3,2,1,0]){
          const prev=Number(await slide.getAttribute('data-step'));
          if(prev!==n)await page.keyboard.press(prev<n?'ArrowRight':'ArrowLeft');
          await page.waitForSelector('#mk-1-4-07[data-step="'+n+'"]');
          assert.equal(await slide.locator('.sw-story>div:visible').count(),1);
          assert.equal(await slide.locator('.katex-error').count(),0);
          if(n<prev)continue;
          if(n===0){
            for(const letter of 'ABCD'){
              await click('[data-bird="'+letter+'"]');
              assert.equal((await page.textContent('#sw-hint')).startsWith('对'),letter==='C');
            }
            const dots=await slide.locator('#sw-plot circle').evaluateAll(nodes=>nodes.map(e=>e.cx.baseVal.value));
            assert.equal(dots.length,36);
            for(let i=0;i<36;i++){
              const t=(i%9)/2,x=(dots[i]-1190)/65;
              const distance=i<18?x+3:3+(x*Math.hypot(1,.3*x)+Math.asinh(.3*x)/.3)/2;
              assert.ok(Math.abs(distance-(Math.floor(i/9)%2?t+.25*t*t:2*t))<.00001);
            }
          }else if(n<=3){
            const time=page.locator('#sw-time');
            if(n===1){
              assert.match(await plot(),/切向　0\.00.*法向　0\.00/);
              await click('[data-route=B]');
              assert.match(await plot(),/切向　0\.50.*法向　0\.00/);
            }
            for(const t of [0,1.5,2,4]){
              await time.fill(String(t));
              const vectors=await slide.locator('#sw-plot path[transform]').evaluateAll(paths=>paths.map(path=>{
                const m=path.transform.baseVal.consolidate().matrix;
                const l=path.getBBox().width;
                return [m.a*l,m.b*l];
              }));
              const velocity=vectors[0],speed=n===2?2:1+t*.5;
              assert.ok(Math.abs(Math.hypot(...velocity)-70*speed)<.001);
              const arrowBounds=await slide.locator('#sw-plot path[transform]').evaluateAll(paths=>paths.every(path=>{
                const box=path.getBoundingClientRect(),outer=path.closest('svg').getBoundingClientRect();
                return box.left>=outer.left && box.right<=outer.right && box.top>=outer.top && box.bottom<=outer.bottom;
              }));
              assert.ok(arrowBounds);
              if(n>1){
                const normal=vectors[n===2?1:2];
                assert.ok(Math.abs(velocity[0]*normal[0]+velocity[1]*normal[1])<.01);
                if(n===3){
                  for(const i of [0,1])assert.ok(Math.abs(vectors[1][i]+normal[i]-vectors[3][i])<.001);
                  if(t===2)assert.ok(Math.abs(Math.hypot(...normal)-96)<.001);
                }
              }
            }
            await click('#sw-play');
            await page.waitForFunction(()=>+document.querySelector('#sw-time').value<3);
            await click('#sw-play');
            const pause=await time.inputValue();
            await page.waitForTimeout(180);
            assert.equal(await time.inputValue(),pause);
            await click('#sw-home');
            assert.equal(await time.inputValue(),'0');
            await click('#sw-play');
          }else{
            await click('[data-den=total]');
            assert.ok(await page.locator('#sw-result').isHidden());
            await click('[data-den=normal]');
            assert.ok(await page.locator('#sw-result').isVisible());
            assert.match(await plot(),/法向　1\.20/);
          }
          assert.ok(await slide.evaluate(el=>el.querySelector('.sw-copy').getBoundingClientRect().bottom<=el.getBoundingClientRect().bottom),String(n));
        }
        await page.keyboard.press('ArrowLeft');
        await page.waitForSelector('#mk-1-4-06.present[data-step="4"]');
        await page.keyboard.press('ArrowRight');
        await slide.waitFor();
        assert.deepEqual(errors,[]);
        await page.close();
        console.log(mode,viewport.width,'§1.4 P07 passed');
      }
    }finally{await server.close()}
  }
}finally{await browser.close()}
