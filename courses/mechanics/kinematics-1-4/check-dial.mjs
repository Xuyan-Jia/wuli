// Run with node courses/mechanics/kinematics-1-4/check-dial.mjs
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
        await page.goto(server.resolvedUrls.local[0]+'courses/mechanics/kinematics-1-4/#/mk-1-4-06');
        const slide=page.locator('#mk-1-4-06.present');
        await slide.locator('#dl-plot text').first().waitFor();
        await page.evaluate(()=>document.fonts.ready);
        const plot=()=>page.textContent('#dl-plot');
        const click=sel=>slide.locator(sel+':visible').click();
        for(const n of [0,1,2,3,4,3,2,1,0]){
          const prev=Number(await slide.getAttribute('data-step'));
          if(prev!==n)await page.keyboard.press(prev<n?'ArrowRight':'ArrowLeft');
          await page.waitForSelector('#mk-1-4-06[data-step="'+n+'"]');
          assert.equal(await slide.locator('.dl-story>div:visible').count(),1);
          assert.equal(await slide.locator('.katex-error').count(),0);
          if(n<prev)continue;
          if(n===0){
            await click('[data-constant="yes"]');
            assert.match(await page.textContent('#dl-hint'),/法向分量/);
            await click('[data-constant="no"]');
            assert.match(await page.textContent('#dl-hint'),/^对/);
          }else if(n===1){
            await click('#dl-first');
            await page.waitForFunction(()=>+document.querySelector('#dl-time').value>=.4);
            await click('#dl-first');
            const paused=await plot();
            await page.waitForTimeout(180);
            assert.equal(await plot(),paused);
            await click('#dl-first');
            await page.waitForFunction(()=>document.querySelector('#dl-first').textContent==='演示第 1 秒');
            assert.match(await plot(),/1\.00 s/);
          }else if(n===2){
            assert.match(await plot(),/4\.24 m/);
            const [normal,tangent,total]=await slide.locator('#dl-plot path[transform]').evaluateAll(paths=>paths.map(path=>{
              const m=path.transform.baseVal.consolidate().matrix,l=path.getBBox().width;
              return [m.a*l,m.b*l];
            }));
            assert.ok(Math.abs(Math.hypot(...normal)-Math.hypot(...tangent))<.001);
            assert.ok(Math.abs(normal[0]*tangent[0]+normal[1]*tangent[1])<.01);
            for(const i of [0,1])assert.ok(Math.abs(normal[i]+tangent[i]-total[i])<.001);
          }else if(n===3){
            for(const span of ['all','second']){
              await click('[data-span="'+span+'"]');
              assert.ok((await page.textContent('#dl-note')).length>8);
              assert.equal(await slide.locator('#dl-plot polygon').first().getAttribute('fill'),span==='all'?'#75eddd':'#45506c');
            }
          }else{
            const time=page.locator('#dl-time');
            for(const t of [0,.5,1,1.5,2]){
              await time.fill(String(t));
              const [x,y]=await slide.locator('#dl-plot circle').last().evaluate(el=>[el.cx.baseVal.value,el.cy.baseVal.value]);
              assert.ok(Math.abs(Math.atan2(246-y,x-1210)-t*t/2)<.00001);
              const area=await slide.locator('#dl-plot polygon').evaluateAll(polys=>polys.reduce((sum,poly)=>{
                const points=Array.from(poly.points);
                return sum+Math.abs(points.reduce((s,{x,y},i)=>{
                  const next=points[(i+1)%points.length];
                  return s+x*next.y-y*next.x;
                },0))/2;
              },0)/(222*34));
              assert.ok(Math.abs(area-1.5*t*t)<.001);
              assert.ok((await page.textContent('#dl-distance')).includes(Math.max(0,1.5*(t*t-1)).toFixed(2)));
            }
            await click('#dl-play');
            await page.waitForFunction(()=>+document.querySelector('#dl-time').value<1);
            await click('[data-moment="1"]');
            assert.equal(await time.inputValue(),'1');
            await click('[data-moment="2"]');
            assert.match(await page.textContent('#dl-distance'),/4\.50 m/);
            await click('#dl-play');
          }
          assert.ok(await slide.evaluate(el=>el.querySelector('.dl-copy').getBoundingClientRect().bottom<=el.getBoundingClientRect().bottom),String(n));
        }
        await page.keyboard.press('ArrowLeft');
        await page.waitForSelector('#mk-1-4-05.present[data-step="4"]');
        await page.keyboard.press('ArrowRight');
        await slide.waitFor();
        assert.deepEqual(errors,[]);
        await page.close();
        console.log(mode,viewport.width,'§1.4 P06 passed');
      }
    }finally{await server.close()}
  }
}finally{await browser.close()}
