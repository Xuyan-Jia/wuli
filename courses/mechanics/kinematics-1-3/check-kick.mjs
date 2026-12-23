// Run from the repository root with node courses/mechanics/kinematics-1-3/check-kick.mjs
import {position} from "./kick.js";
import assert from 'node:assert/strict';
import {createServer} from 'vite';
import {chromium} from 'playwright-core';

const server=await createServer({server:{port:0}});
let browser;
try{
  await server.listen();
  browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH});
  for(const viewport of [{width:1600,height:900},{width:1024,height:768}]){
    const page=await browser.newPage({viewport,reducedMotion:'reduce'});
    const errors=[];
    page.on('pageerror',error=>errors.push(error.message));
    page.setDefaultTimeout(12000);
    await page.goto(server.resolvedUrls.local[0]+'courses/mechanics/kinematics-1-3/#/mk-1-3-18');
    const slide=page.locator('#mk-1-3-18.present');
    await slide.waitFor();
    await page.locator('.we-entry').waitFor();
    const get=id=>slide.locator('#kk-'+id);
    for(const n of [0,1,2,3,4,5,4,3,2,1,0]){
      const prev=Number(await slide.getAttribute('data-step'));
      if(n!==prev)await page.keyboard.press(n>prev?'ArrowRight':'ArrowLeft');
      await page.waitForSelector('#mk-1-3-18[data-step="'+n+'"]');
      assert.equal(await slide.locator('.katex-error').count(),0);
      if(n===0){
        for(const k of ['1','2','3','all'])await slide.locator('[data-ball="'+k+'"]').click();
        assert.match(await get('hint').innerText(),/竖直运动完全相同/);
      }
      if(n===2){
        const slider=slide.locator('input:visible');
        await get('play').click();
        await page.waitForFunction(()=>Number(document.querySelector('.kk-story input').value)>.1);
        await get('play').click();
        await get('apex').click();
        assert.equal(await slider.inputValue(),'2');
        for(const t of [2,3,4]){
          await slider.fill(String(t));
          await slider.blur();
          const coords=await slide.locator('.kk-player').evaluateAll(nodes=>nodes.map(node=>[
            node.transform.baseVal.getItem(0).matrix.e,
            node.lastElementChild.transform.baseVal.getItem(0).matrix.f
          ]));
          assert.deepEqual(coords,[6,12,20].map(v=>[155+16*v*t,719-16*(20*t-5*t*t)]));
        }
      }
      if(n===4){
        await get('answer').click();
        assert.ok(await get('speed').isVisible());
      }
      if(n===5){
        const slider=slide.locator('input:visible');
        for(const v of [14,21]){
          await slider.fill(String(v));
          await slider.blur();
          assert.ok((await get('foot').innerText()).includes(4*v+' m'));
        }
        await get('fire').click();
        await page.waitForFunction(()=>document.querySelector('#kk-fire').textContent==='暂停');
        await page.waitForFunction(()=>document.querySelector('#kk-fire').textContent==='试踢');
      }
      const panel=await slide.boundingBox(),story=await slide.locator('.kk-story').boundingBox();
      assert.ok(story.y+story.height<panel.y+panel.height*.43);
    }
    await page.keyboard.press('ArrowLeft');
    await page.locator('#mk-1-3-17.present').waitFor();
    assert.deepEqual(errors,[]);
    console.log('§1.3 P18',viewport.width,'passed');
    await page.close();
  }
}finally{
  await browser?.close();
  await server.close();
}
for(let vx=14;vx<=21;vx+=.5){
  assert.deepEqual(position(vx,2),{x:2*vx,y:20});
  assert.deepEqual(position(vx,4),{x:4*vx,y:0});
}
