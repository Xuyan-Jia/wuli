// Isolated chapter entry regression, leaving the concurrently developed kinematics tests untouched.
import assert from 'node:assert/strict';
import {mkdir} from 'node:fs/promises';
import {build,createServer,preview} from 'vite';
import {chromium} from 'playwright-core';

const chapter='/courses/mechanics/vibrations/index.html';
const titles=['简谐振动','谐振动的合成','阻尼振动和受迫振动简介'];
const views=[{width:1600,height:900},{width:1024,height:768},{width:390,height:844}];
const shots=process.env.SLIDE_SCREENSHOTS;
let dev,prod,browser;
try {
  await build({logLevel:'error'});
  process.env.NODE_ENV='development';
  dev=await createServer({logLevel:'error',server:{host:'127.0.0.1',port:0}});await dev.listen();
  prod=await preview({logLevel:'error',preview:{host:'127.0.0.1',port:0}});
  browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH});
  if(shots)await mkdir(shots,{recursive:true});
  for(const [mode,server] of [['dev',dev],['preview',prod]]){
    const origin=server.resolvedUrls.local[0].replace(/\/$/,'');
    for(const viewport of views){
      const page=await browser.newPage({viewport,reducedMotion:'reduce'});const errors=[];
      page.on('pageerror',e=>errors.push(e.message));
      try{
        await page.goto(origin+'/');
        const launch=page.getByRole('link',{name:/进入第六章/});await launch.waitFor();
        if(shots&&viewport.width===1600)await launch.locator('xpath=ancestor::article').screenshot({path:`${shots}/${mode}-home-card.png`});
        await launch.click();await page.waitForURL('**'+chapter);
        await page.getByRole('heading',{name:'机械振动基础'}).waitFor();
        const img=page.locator('.vib-figure img');await img.evaluate(async el=>{await el.decode();await document.fonts.ready;});
        assert.equal(await img.evaluate(el=>el.naturalWidth),1200);
        assert.equal(await page.locator('.vib-section').count(),3);
        assert.equal(await page.locator('.vib-status').allTextContents().then(x=>x.filter(s=>s.includes('待发布')).length),2);
        const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1);assert.equal(overflow,false);
        if(shots)await page.screenshot({path:`${shots}/${mode}-${viewport.width}-chapter.png`,fullPage:true});
        for(let n=0;n<titles.length;n++){
          await page.locator('.vib-section').nth(n).click();
          assert.ok(new URL(page.url()).pathname.endsWith(`/vibrations-6-${n+1}/index.html`));
          if(n===0){
            await page.locator('#mk-6-1-01.present').waitFor();
            if(viewport.width>=1024)await checkP01(page,mode,viewport);
            await page.getByRole('link',{name:/返回章节/}).click();
          }else{
            await page.getByRole('heading',{name:titles[n],exact:true}).waitFor();
            await page.getByText('这一节的课件尚未发布。').waitFor();
            assert.equal(await page.locator('.reveal').count(),0,'Unpublished sections must not contain slides');
            await page.getByRole('link',{name:/返回分节目录/}).click();
          }

          await page.getByRole('heading',{name:'分节目录'}).waitFor();
        }
        await page.getByRole('link',{name:'课程首页'}).click();
        await page.getByRole('link',{name:/进入第六章/}).waitFor();
        assert.deepEqual(errors,[]);
        console.log(`${mode} ${viewport.width}×${viewport.height}: home entry, chapter artwork, P01, pending sections and back routes passed`);
      }finally{await page.close()}
    }
  }
}finally{await browser?.close();await dev?.close();if(prod)await new Promise(r=>prod.httpServer.close(r))}

async function checkP01(page,mode,viewport){
  await page.evaluate(()=>document.fonts.ready);
  const slide=page.locator('#mk-6-1-01.present');
  await slide.locator('#sp-mass[data-model-x]').waitFor();
  const state=async()=>await slide.evaluate(el=>Object.fromEntries(['u','x','velocity','force'].map(k=>[k,Number(el.dataset[k])])));
  const verify=async(t)=>{
    const s=await state();assert.ok(Math.abs(s.u-t)<1e-5);
    assert.ok(Math.abs(s.x-Math.cos(2*Math.PI*t))<1e-5);
    assert.ok(Math.abs(s.velocity+Math.sin(2*Math.PI*t))<1e-5);
    assert.ok(Math.abs(s.force+s.x)<1e-5);
    const pos=Number(await slide.locator('#sp-mass').getAttribute('data-model-x'));
    assert.ok(Math.abs(pos-(466+220*s.x))<1e-3,'mass position');
    const graph=await slide.locator('#sp-graph-dot').evaluate(el=>[Number(el.getAttribute('cx')),Number(el.getAttribute('cy'))]);
    assert.ok(Math.abs(graph[0]-(110+713*t))<1e-3,'graph time');
    assert.ok(Math.abs(graph[1]-(497-88*s.x))<1e-3,'graph position');
    for(const [key,v] of [['force',s.force],['velocity',s.velocity]]){
      const line=slide.locator('#sp-'+key);const [from,to]=await line.evaluate(el=>[Number(el.getAttribute('x1')),Number(el.getAttribute('x2'))]);
      assert.ok(Math.abs(from-pos)<1e-3);assert.ok(Math.abs((to-from)-145*v)<1e-3);
    }
  };
  const gotoStep=async n=>{await page.keyboard.press(n>Number(await slide.getAttribute('data-step'))?'ArrowRight':'ArrowLeft');await page.locator(`#mk-6-1-01.present[data-step="${n}"]`).waitFor();};
  const capture=async n=>{
    const layout=await slide.evaluate(el=>{const story=el.querySelector('.sp-story'),foot=el.querySelector('.sp-foot'),head=story.querySelector('div:not([hidden]) h2'),scale=el.getBoundingClientRect().width/1600;
      return {gap:(foot.getBoundingClientRect().top-story.getBoundingClientRect().bottom)/scale,headSize:parseFloat(getComputedStyle(head).fontSize),headColor:getComputedStyle(head).color};});
    assert.ok(layout.gap>=8,`${mode} ${viewport.width} P01 step ${n} copy-footer gap ${layout.gap}`);
    assert.equal(layout.headSize,43);assert.equal(layout.headColor,'rgb(247, 199, 143)');
    if(shots)await slide.screenshot({path:`${shots}/${mode}-${viewport.width}-p01-${n}.png`});
  };
  const slider=slide.locator('#sp-scrub');const seek=async t=>{await slider.evaluate((el,value)=>{el.value=value;el.dispatchEvent(new Event('input',{bubbles:true}))},String(t*1000));await verify(t)};
  assert.equal(await page.locator('.reveal .slides>section').count(),1);
  assert.equal(await slide.locator('#sp-vectors').isVisible(),false);await verify(0);await capture(0);
  await slide.getByRole('button',{name:'会停下'}).click();assert.equal(await slide.getByRole('button',{name:'会停下'}).getAttribute('aria-pressed'),'true');assert.match(await slide.locator('#sp-feedback').textContent(),/记下判断/);await capture('vote');
  await slide.locator('#sp-play').click();await page.waitForFunction(()=>Number(document.getElementById('mk-6-1-01').dataset.u)>.025);await slide.locator('#sp-play').click();const paused=(await state()).u;await page.waitForTimeout(120);assert.equal((await state()).u,paused);
  await slide.locator('#sp-reset').click();await verify(0);
  await gotoStep(1);await verify(.25);assert.equal(await slide.locator('#sp-force').getAttribute('visibility'),'hidden');assert.equal(await slide.locator('#sp-velocity').getAttribute('visibility'),'visible');await capture(1);
  await gotoStep(2);await verify(.375);await capture(2);await seek(.5);assert.equal(await slide.locator('#sp-velocity').getAttribute('visibility'),'hidden');assert.equal(await slide.locator('#sp-force').getAttribute('visibility'),'visible');
  await gotoStep(3);await verify(1);assert.equal(await slide.locator('#sp-samples circle').count(),9);await capture(3);
  await seek(.75);assert.ok((await state()).velocity>0);await seek(.125);assert.ok((await state()).force<0);
  for(const n of [2,1,0]){await gotoStep(n);await verify([0,.25,.375,1][n]);}
  assert.equal(await slide.locator('#sp-vectors').isVisible(),false);
  assert.equal(await slide.locator('.katex-error').count(),0);
  if(mode==='dev'){await page.getByRole('button',{name:'编辑模式'}).waitFor();const response=await page.request.get(new URL('/__wuli-layout/vibrations-6-1',page.url()).href);assert.equal(response.ok(),true);const data=await response.json();assert.equal(data.layout.version,1);assert.match(data.revision,/^[a-f0-9]{64}$/);}
  // No required Chinese text is compressed to fit; the designed stage is 1600×900.
  assert.ok(await slide.locator('.sp-story p:visible').evaluateAll(els=>els.every(el=>parseFloat(getComputedStyle(el).fontSize)>=40)));
  console.log(`${mode} ${viewport.width} P01: model/graph/force/velocity, quiz, replay, scrub, four reveals and reverse passed`);
}
