// Isolated chapter entry regression, leaving the concurrently developed kinematics tests untouched.
import {catalog} from './catalog.js';
import assert from 'node:assert/strict';
import {mkdir} from 'node:fs/promises';
import {build,createServer,preview} from 'vite';
import {chromium} from 'playwright-core';

const chapter='/courses/mechanics/vibrations/index.html';
const sections=catalog().lessons.filter(l=>l.chapter===6 && l.status!=='draft');
const titles=sections.map(l=>l.title);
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
  const selectedMode=process.env.VIBRATIONS_TEST_MODE;
  if(selectedMode&&!['dev','preview'].includes(selectedMode))throw new Error('Unknown VIBRATIONS_TEST_MODE: '+selectedMode);
  for(const [mode,server] of [['dev',dev],['preview',prod]].filter(([m])=>!selectedMode||m===selectedMode)){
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
        assert.equal(await page.locator('.vib-section').count(),sections.length);
        assert.equal(await page.locator('.vib-status').allTextContents().then(x=>x.filter(s=>s.includes('待发布')).length),sections.filter(l=>l.status==='pending').length);
        const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1);assert.equal(overflow,false);
        if(shots)await page.screenshot({path:`${shots}/${mode}-${viewport.width}-chapter.png`,fullPage:true});
        for(let n=0;n<titles.length;n++){
          await page.locator('.vib-section').nth(n).click();
          assert.ok(new URL(page.url()).pathname.endsWith(`/${sections[n].path}`));
          if(n===0){
            await page.locator('#mk-6-1-01.present').waitFor();
            if(viewport.width>=1024){await checkP01(page,mode,viewport);await checkP02(page,mode,viewport);await checkP03(page,mode,viewport);await checkP04(page,mode,viewport);await checkP05(page,mode,viewport);await checkP06(page,mode,viewport);await checkP07(page,mode,viewport);await checkP08(page,mode,viewport);await checkP09(page,mode,viewport);await checkP10(page,mode,viewport);await checkP11(page,mode,viewport);await checkP12(page,mode,viewport);await checkP13(page,mode,viewport);await checkP14(page,mode,viewport);await checkP15(page,mode,viewport);await checkP16(page,mode,viewport);await checkP17(page,mode,viewport);await checkP18(page,mode,viewport);await checkP19(page,mode,viewport);await checkP20(page,mode,viewport);await checkP21(page,mode,viewport);await checkP22(page,mode,viewport);await checkP23(page,mode,viewport);await checkP24(page,mode,viewport);await checkP25(page,mode,viewport);await checkP26(page,mode,viewport);await checkP27(page,mode,viewport);await checkP28(page,mode,viewport);await checkP29(page,mode,viewport);await checkP30(page,mode,viewport);await checkP31(page,mode,viewport);await checkP32(page,mode,viewport);}
            await page.getByRole('link',{name:/返回章节/}).click();
          }else if(n===1){
            await page.locator('#mk-6-2-01.present').waitFor();
            if(viewport.width>=1024)await checkSuperpositionP01(page,mode,viewport);
            await page.getByRole('link',{name:/返回章节/}).click();
          }else if(sections[n].status==='published'){
            await page.locator('.slides > section.present').waitFor();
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
        console.log(`${mode} ${viewport.width}×${viewport.height}: home entry, chapter artwork, §6.1 P01–P32, §6.2 P01, pending section and back routes passed`);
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
  assert.equal(await page.locator('.reveal .slides>section').count(),32);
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

async function checkP02(page,mode,viewport){
  // Actual continuous teacher navigation, not a detached mock.
  for(let n=1;n<=3;n++){await page.keyboard.press('ArrowRight');await page.locator(`#mk-6-1-01.present[data-step="${n}"]`).waitFor()}
  await page.keyboard.press('ArrowRight');const slide=page.locator('#mk-6-1-02.present');await slide.waitFor();await page.evaluate(()=>document.fonts.ready);
  const get=id=>slide.locator('#hl-'+id);
  const verify=async(x,k,m,t=0)=>{
    const s=await slide.evaluate(el=>Object.fromEntries(['x','force','k','m','omega','t'].map(key=>[key,Number(el.dataset[key])])));
    assert.ok(Math.abs(s.x-x)<1e-5);assert.ok(Math.abs(s.force+k*x)<1e-5);assert.equal(s.k,k);assert.equal(s.m,m);assert.ok(Math.abs(s.omega-Math.sqrt(k/m))<1e-5);assert.ok(Math.abs(s.t-t)<1e-3);
    const center=Number(await get('block').getAttribute('data-model-x'));assert.ok(Math.abs(center-(452+1100*x))<1e-3);
    const arrow=await get('force-arrow').evaluate(el=>[Number(el.getAttribute('x1')),Number(el.getAttribute('x2'))]);assert.ok(Math.abs(arrow[0]-center)<1e-3);assert.ok(Math.abs(arrow[1]-center+16*k*x)<1e-3);
    const step=Number(await slide.getAttribute('data-step'));
    const dot=await get(step===3?'time-dot':'force-dot').evaluate(el=>[Number(el.getAttribute('cx')),Number(el.getAttribute('cy'))]);
    assert.ok(Math.abs(dot[0]-(step===3?130+650*t/4:130+650*(x+.2)/.4))<1e-3);assert.ok(Math.abs(dot[1]-(step===3?342-600*x:342+15*k*x))<1e-3);
  };
  const seek=async v=>{await get('probe').evaluate((e,v)=>{e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}))},String(v));};
  const step=async n=>{await page.keyboard.press(n>Number(await slide.getAttribute('data-step'))?'ArrowRight':'ArrowLeft');await page.locator(`#mk-6-1-02.present[data-step="${n}"]`).waitFor()};
  const capture=async n=>{
    const bounds=await slide.evaluate(el=>{const scale=el.getBoundingClientRect().width/1600, story=el.querySelector('.hl-story'),foot=el.querySelector('.hl-foot'),head=story.querySelector('div:not([hidden]) h2'),lab=el.querySelector('.hl-lab'),note=el.querySelector('.hl-note');return {gap:(foot.getBoundingClientRect().top-story.getBoundingClientRect().bottom)/scale,head:parseFloat(getComputedStyle(head).fontSize),headColor:getComputedStyle(head).color,overflow:(note.getBoundingClientRect().bottom-el.getBoundingClientRect().bottom)/scale,paragraphs:[...story.querySelectorAll('div:not([hidden]) p')].filter(x=>x.getClientRects().length).map(x=>parseFloat(getComputedStyle(x).fontSize))};});
    assert.ok(bounds.gap>=8,`${mode} ${viewport.width} P02 step ${n}: copy/footer gap ${bounds.gap}`);assert.equal(bounds.head,44);assert.equal(bounds.headColor,'rgb(154, 70, 39)');assert.ok(bounds.overflow< -15,`lab overflow ${bounds.overflow}`);assert.ok(bounds.paragraphs.every(v=>v>=40));
    assert.equal(await slide.locator('.katex-error').count(),0);if(shots)await slide.screenshot({path:`${shots}/${mode}-${viewport.width}-p02-${n}.png`});
  };
  await get('block').waitFor();await verify(.1,20,1);assert.ok(await get('k').isDisabled());assert.equal(await get('law-line').getAttribute('visibility'),'hidden');await capture(0);
  await seek(-.2);await verify(-.2,20,1);await seek(0);await verify(0,20,1);assert.equal(await get('force-arrow').getAttribute('visibility'),'hidden');await seek(.2);await verify(.2,20,1);assert.ok(await get('samples').locator('circle').count()>=4);await capture('probe');
  await step(1);await verify(-.1,20,1);assert.equal(await get('law-line').getAttribute('visibility'),'visible');await capture(1);
  await step(2);await verify(.1,20,1);await capture(2);await get('k').selectOption('40');await verify(.1,40,1);await seek(-.2);await verify(-.2,40,1);await get('m').selectOption('4');await verify(-.2,40,4);await capture('params');
  await step(3);await verify(.2,40,4,0);assert.equal(await get('force-plot').isVisible(),false);assert.equal(await get('time-plot').isVisible(),true);await capture(3);await seek(1.23);await verify(.2*Math.cos(Math.sqrt(10)*1.23),40,4,1.23);await get('k').selectOption('10');await verify(.2*Math.cos(Math.sqrt(2.5)*1.23),10,4,1.23);await get('m').selectOption('1');await verify(.2*Math.cos(Math.sqrt(10)*1.23),10,1,1.23);await seek(4);await verify(.2*Math.cos(Math.sqrt(10)*4),10,1,4);await capture('time');
  await step(2);await verify(.1,10,1);await step(1);await verify(-.1,20,1);await step(0);await verify(.1,20,1);
  await page.keyboard.press('ArrowLeft');await page.locator('#mk-6-1-01.present').waitFor();assert.equal(await page.locator('#mk-6-1-02.present').count(),0);
  console.log(`${mode} ${viewport.width} P02: force probe, law slope, k/m, omega, time curve, all four reveals and prior-slide navigation passed`);
}

async function checkP03(page,mode,viewport){
  const previous=Number(await page.locator("#mk-6-1-01.present").getAttribute("data-step"));
  for(let n=previous+1;n<=3;n++){await page.keyboard.press('ArrowRight');await page.locator(`#mk-6-1-01.present[data-step="${n}"]`).waitFor()}
  await page.keyboard.press('ArrowRight');await page.locator('#mk-6-1-02.present').waitFor();
  for(let n=1;n<=3;n++){await page.keyboard.press('ArrowRight');await page.locator(`#mk-6-1-02.present[data-step="${n}"]`).waitFor()}
  await page.keyboard.press('ArrowRight');const slide=page.locator('#mk-6-1-03.present');await slide.waitFor();await page.evaluate(()=>document.fonts.ready);
  const get=id=>slide.locator('#vk-'+id);
  const state=()=>page.locator('#mk-6-1-03').evaluate(el=>Object.fromEntries(['u','x','v','a'].map(k=>[k,Number(el.dataset[k])])));
  const verify=async(u)=>{
    const s=await state();assert.ok(Math.abs(s.u-u)<1e-5);assert.ok(Math.abs(s.x-Math.cos(2*Math.PI*u))<1e-5);assert.ok(Math.abs(s.v+Math.sin(2*Math.PI*u))<1e-5);assert.ok(Math.abs(s.a+s.x)<1e-5);
    const cursor=Number(await get('cursor').getAttribute('x1'));assert.ok(Math.abs(cursor-130-670*u)<1e-3);
    for(const [i,k] of ['x','v','a'].entries()){
      const marker=await get('dot-'+i).evaluate(el=>[Number(el.getAttribute('cx')),Number(el.getAttribute('cy'))]);assert.ok(Math.abs(marker[0]-cursor)<1e-3);assert.ok(Math.abs(marker[1]-(101+185*i-61*s[k]))<1e-3);
      if(i<2){const [x1,y1,x2,y2]=await get('tangent-'+i).evaluate(el=>['x1','y1','x2','y2'].map(k=>Number(el.getAttribute(k))));assert.ok(Math.abs((y2-y1)/(x2-x1)+61/670*2*Math.PI*s[['v','a'][i]])<1e-5);}
    }
    return s;
  };
  const gotoStep=async n=>{await page.keyboard.press(n>Number(await slide.getAttribute('data-step'))?'ArrowRight':'ArrowLeft');await page.locator(`#mk-6-1-03.present[data-step="${n}"]`).waitFor()};
  const capture=async n=>{
    const bounds=await slide.evaluate(el=>{const rect=el.getBoundingClientRect(),scale=rect.width/1600,story=el.querySelector('.vk-story'),foot=el.querySelector('.vk-foot'),lab=el.querySelector('.vk-lab'),head=story.querySelector('div:not([hidden]) h2');return {gap:(foot.getBoundingClientRect().top-story.getBoundingClientRect().bottom)/scale,overflow:(lab.getBoundingClientRect().bottom-rect.bottom)/scale,formula:[...story.querySelectorAll('.katex')].filter(x=>x.getClientRects().length).map(x=>(x.getBoundingClientRect().right-story.getBoundingClientRect().right)/scale),head:parseFloat(getComputedStyle(head).fontSize),paragraphs:[...story.querySelectorAll('p')].filter(x=>x.getClientRects().length).map(x=>parseFloat(getComputedStyle(x).fontSize))}});
    assert.ok(bounds.gap>=8,`${mode} ${viewport.width} P03 ${n} story/footer gap ${bounds.gap}`);assert.ok(bounds.overflow<-12,`P03 lab bottom overflow ${bounds.overflow}`);assert.ok(bounds.formula.every(x=>x<=1),`P03 formula overflow ${bounds.formula}`);assert.equal(bounds.head,44);assert.ok(bounds.paragraphs.every(x=>x>=40));assert.equal(await slide.locator('.katex-error').count(),0);
    if(shots)await slide.screenshot({path:`${shots}/${mode}-${viewport.width}-p03-${n}.png`});
  };
  const seek=async t=>{await get('scrub').evaluate((el,t)=>{el.value=String(t*1000);el.dispatchEvent(new Event('input',{bubbles:true}))},t);await verify(t)};
  await verify(.125);assert.equal(await get('trace-1').getAttribute('visibility'),'hidden');assert.equal(await get('v').isVisible(),false);await capture(0);
  await seek(0);await seek(.25);await seek(.5);await get('play').click();await page.waitForFunction(()=>Number(document.getElementById('mk-6-1-03').dataset.u)>.52);await get('play').click();const paused=(await state()).u;await page.waitForTimeout(100);assert.equal((await state()).u,paused);await get('reset').click();await verify(0);
  await gotoStep(1);await verify(.25);assert.equal(await get('trace-1').getAttribute('visibility'),'visible');assert.equal(await get('trace-2').getAttribute('visibility'),'hidden');await capture(1);await seek(.75);
  await gotoStep(2);await verify(.375);assert.equal(await get('trace-2').getAttribute('visibility'),'visible');await capture(2);await seek(1);
  await gotoStep(3);const a=await verify(.375);assert.ok(a.x<0&&a.v<0&&a.a>0);assert.equal(await get('pairs').getAttribute('visibility'),'visible');await capture(3);
  await get('B').click();assert.equal(await get('B').getAttribute('aria-pressed'),'true');assert.equal(await get('A').getAttribute('aria-pressed'),'false');const b=await verify(.625);assert.equal(a.x,b.x);assert.equal(a.a,b.a);assert.equal(a.v,-b.v);assert.ok(b.v>0);await get('check').click();assert.equal(await get('answers').isVisible(),true);await capture('answer');await get('A').click();await verify(.375);await get('check').click();assert.equal(await get('answers').isVisible(),false);
  for(const n of [2,1,0]){await gotoStep(n);await verify([.125,.25,.375][n])}
  await get('play').click();await page.waitForFunction(()=>Number(document.getElementById('mk-6-1-03').dataset.u)>.14);await page.keyboard.press('ArrowLeft');await page.locator('#mk-6-1-02.present').waitFor();const stopped=await state();await page.waitForTimeout(100);assert.deepEqual(await state(),stopped);
  console.log(`${mode} ${viewport.width} P03: synchronized x/v/a, exact tangents, teaching quiz, playback and reverse passed`);
}

async function checkP04(page,mode,viewport){
  for(const pageNo of ['02','03']){
    const old=page.locator('#mk-6-1-'+pageNo+'.present');await old.waitFor();
    const prev=Number(await old.getAttribute('data-step'));
    for(let n=prev+1;n<=3;n++){await page.keyboard.press('ArrowRight');await page.locator(`#mk-6-1-${pageNo}.present[data-step="${n}"]`).waitFor()}
    await page.keyboard.press('ArrowRight');
  }
  const slide=page.locator('#mk-6-1-04.present');await slide.waitFor();await page.evaluate(()=>document.fonts.ready);
  const get=id=>slide.locator('#vd-'+id),card=n=>slide.locator(`[data-law="${n}"]`),choice=(p,n)=>slide.locator(`[data-plot="${p}"][data-choice="${n}"]`);
  const state=()=>page.locator('#mk-6-1-04').evaluate(el=>Object.fromEntries(['u','x','v','a'].map(k=>[k,Number(el.dataset[k])])));
  const verify=async u=>{
    const s=await state();assert.ok(Math.abs(s.u-u)<1e-5);assert.ok(Math.abs(s.x-Math.cos(2*Math.PI*u))<1e-5);assert.ok(Math.abs(s.v+Math.sin(2*Math.PI*u))<1e-5);assert.ok(Math.abs(s.a+s.x)<1e-5);assert.ok(Math.abs(s.x*s.x+s.v*s.v-1)<2e-6);
    for(let i=0;i<2;i++){
      const dot=await get('dot-'+i).evaluate(el=>[Number(el.getAttribute('cx')),Number(el.getAttribute('cy'))]);assert.ok(Math.abs(dot[0]-[215,651][i]-154*s.x)<1e-3);assert.ok(Math.abs(dot[1]-(254-130*(i===0?s.a:s.v)))<1e-3);
    }
    return s;
  };
  const gotoStep=async n=>{await page.keyboard.press(n>Number(await slide.getAttribute('data-step'))?'ArrowRight':'ArrowLeft');await page.locator(`#mk-6-1-04.present[data-step="${n}"]`).waitFor()};
  const capture=async n=>{
    const layout=await slide.evaluate(el=>{const r=el.getBoundingClientRect(),scale=r.width/1600,story=el.querySelector('.vd-story'),foot=el.querySelector('.vd-foot'),lab=el.querySelector('.vd-lab'),head=story.querySelector('div:not([hidden]) h2');return {gap:(foot.getBoundingClientRect().top-story.getBoundingClientRect().bottom)/scale,bottom:(lab.getBoundingClientRect().bottom-r.bottom)/scale,head:parseFloat(getComputedStyle(head).fontSize),paragraphs:[...story.querySelectorAll('p')].filter(x=>x.getClientRects().length).map(x=>parseFloat(getComputedStyle(x).fontSize)),formulas:[...story.querySelectorAll('.katex')].filter(x=>x.getClientRects().length).map(x=>(x.getBoundingClientRect().right-story.getBoundingClientRect().right)/scale),cards:[...el.querySelectorAll('.vd-card')].filter(x=>x.getClientRects().length).map(b=>{const math=b.querySelector('.katex').getBoundingClientRect(),svg=b.querySelector('svg').getBoundingClientRect();return (svg.left-math.right)/scale;})}});
    assert.ok(layout.gap>=8,`${mode} ${viewport.width} P04 ${n} story/footer gap ${layout.gap}`);assert.ok(layout.bottom<-15,`P04 lab bottom ${layout.bottom}`);assert.equal(layout.head,44);assert.ok(layout.paragraphs.every(x=>x>=40));assert.ok(layout.formulas.every(x=>x<=1),`P04 formula overflow ${layout.formulas}`);assert.ok(layout.cards.every(x=>x>=2),`P04 card formula/graph gap ${layout.cards}`);assert.equal(await slide.locator('.katex-error').count(),0);
    if(shots)await slide.screenshot({path:`${shots}/${mode}-${viewport.width}-p04-${n}.png`});
  };
  assert.equal(await slide.locator('.vd-card').count(),8);assert.equal(await slide.locator('.vd-badge:visible').count(),0);await capture(0);
  // Verify the law miniatures represent the sign and power of their equations.
  for(const [n,first,center,last] of [[1,11,46,81],[2,81,46,81],[3,81,46,11],[4,11,46,11],[5,81,46,11],[6,81,46,81],[7,11,46,81],[8,11,46,11]]){
    const d=await card(n).locator('svg path').last().getAttribute('d'),points=d.slice(1).split(' L').map(pair=>pair.split(' ').map(Number));assert.equal(points[0][1],first);assert.equal(points[32][1],center);assert.equal(points[64][1],last);
  }
  await card(1).click();await card(4).click();assert.equal(await get('count').textContent(),'已选 2 项');await capture('vote');await card(4).click();assert.equal(await get('count').textContent(),'已选 1 项');await get('clear').click();assert.equal(await get('count').textContent(),'已选 0 项');await card(7).click();
  await gotoStep(1);assert.equal(await slide.locator('[data-law][data-result="yes"]').count(),2);assert.equal(await card(1).getAttribute('data-result'),'yes');assert.equal(await card(7).getAttribute('data-result'),'yes');assert.equal(await card(7).isDisabled(),true);assert.equal(await slide.locator('.vd-badge:visible').count(),8);await capture(1);
  await gotoStep(2);assert.equal(await get('law-panel').isVisible(),false);assert.equal(await get('graph-panel').isVisible(),true);assert.equal(await get('probe').isVisible(),false);await capture(2);
  await choice('a',2).click();await choice('v',3).click();assert.equal(await choice('a',2).getAttribute('aria-pressed'),'true');await choice('a',1).click();assert.equal(await choice('a',2).getAttribute('aria-pressed'),'false');await choice('v',1).click();await capture('choices');
  await gotoStep(3);assert.equal(await choice('a',1).getAttribute('data-result'),'yes');assert.equal(await choice('v',3).getAttribute('data-result'),'yes');assert.equal(await choice('v',1).getAttribute('data-result'),'no');assert.ok(await choice('v',3).isDisabled());assert.equal(await get('dot-0').getAttribute('visibility'),'visible');assert.equal(await slide.locator('.vd-ghost').count(),4);await verify(.125);await capture(3);
  const seek=async t=>{await get('scrub').evaluate((el,t)=>{el.value=String(t*1000);el.dispatchEvent(new Event('input',{bubbles:true}))},t);return await verify(t)};
  const first=await seek(.375),second=await seek(.625);assert.equal(first.x,second.x);assert.equal(first.a,second.a);assert.equal(first.v,-second.v);assert.ok(first.v<0&&second.v>0);await capture('paired');await seek(1);await get('reset').click();await verify(0);
  await get('play').click();await page.waitForFunction(()=>Number(document.getElementById('mk-6-1-04').dataset.u)>.025);await get('play').click();const paused=await state();await page.waitForTimeout(100);assert.deepEqual(await state(),paused);
  await gotoStep(2);assert.equal(await get('probe').isVisible(),false);assert.equal(await get('dot-0').getAttribute('visibility'),'hidden');assert.equal(await slide.locator('.vd-ghost').count(),0);await gotoStep(1);assert.equal(await get('law-panel').isVisible(),true);await gotoStep(0);assert.equal(await card(7).isEnabled(),true);
  await page.keyboard.press('ArrowLeft');await page.locator('#mk-6-1-03.present').waitFor();
  console.log(`${mode} ${viewport.width} P04: eight-law diagnosis, phase-plane choices, exact normalized state, playback, reverse passed`);
}

async function checkP05(page,mode,viewport){
  for(const pageNo of ['03','04']){
    const old=page.locator('#mk-6-1-'+pageNo+'.present');await old.waitFor();const prev=Number(await old.getAttribute('data-step'));
    for(let n=prev+1;n<=3;n++){await page.keyboard.press('ArrowRight');await page.locator(`#mk-6-1-${pageNo}.present[data-step="${n}"]`).waitFor()}
    await page.keyboard.press('ArrowRight');
  }
  const slide=page.locator('#mk-6-1-05.present');await slide.waitFor();await page.evaluate(()=>document.fonts.ready);
  const get=id=>slide.locator('#vr-'+id);
  const state=()=>page.locator('#mk-6-1-05').evaluate(el=>Object.fromEntries(['amplitude','k','m','time','omega','period','nu','x','v','baseX'].map(k=>[k,Number(el.dataset[k])])));
  const verify=async(t,A,k,m)=>{
    const s=await state(),omega=Math.sqrt(k/m),T=2*Math.PI/omega,x=A*Math.cos(omega*t),v=-A*omega*Math.sin(omega*t),b=.2*Math.cos(Math.sqrt(20)*t);
    for(const [key,val] of Object.entries({amplitude:A,k,m,time:t,omega,period:T,nu:1/T,x,v,baseX:b}))assert.ok(Math.abs(s[key]-val)<1e-5,`P05 ${key}: ${s[key]} vs ${val}`);
    for(const [id,p] of [['base',b],['exp',x]]){
      const cx=Number(await get(id+'-mass').getAttribute('cx'));assert.ok(Math.abs(cx-(477+760*p))<1e-3);
      const dot=await get(id+'-dot').evaluate(e=>[Number(e.getAttribute('cx')),Number(e.getAttribute('cy'))]);assert.ok(Math.abs(dot[0]-(110+670*t/6))<1e-3);assert.ok(Math.abs(dot[1]-(375-370*p))<1e-3);
    }
    const rail=await get('rail-exp').evaluate(e=>[Number(e.getAttribute('x1')),Number(e.getAttribute('x2'))]);assert.ok(Math.abs(rail[0]-(477-760*A))<1e-3);assert.ok(Math.abs(rail[1]-(477+760*A))<1e-3);
    const e=await get('period-end').evaluate(el=>[Number(el.getAttribute('cx')),Number(el.getAttribute('cy'))]);assert.ok(Math.abs(e[0]-(110+670*T/6))<1e-3);assert.ok(Math.abs(e[1]-(375-370*A))<1e-3);
    assert.match(await get('period').textContent(),new RegExp(T.toFixed(3)));return s;
  };
  const gotoStep=async n=>{await page.keyboard.press(n>Number(await slide.getAttribute('data-step'))?'ArrowRight':'ArrowLeft');await page.locator(`#mk-6-1-05.present[data-step="${n}"]`).waitFor()};
  const capture=async n=>{
    const layout=await slide.evaluate(el=>{const r=el.getBoundingClientRect(),scale=r.width/1600,story=el.querySelector('.vr-story'),foot=el.querySelector('.vr-foot'),lab=el.querySelector('.vr-lab'),head=story.querySelector('div:not([hidden]) h2'),read=[...el.querySelectorAll('.vr-readouts output')].filter(x=>x.getClientRects().length).map(x=>x.getBoundingClientRect());return {gap:(foot.getBoundingClientRect().top-story.getBoundingClientRect().bottom)/scale,bottom:(lab.getBoundingClientRect().bottom-r.bottom)/scale,head:parseFloat(getComputedStyle(head).fontSize),paragraphs:[...story.querySelectorAll('p')].filter(x=>x.getClientRects().length).map(x=>parseFloat(getComputedStyle(x).fontSize)),formulas:[...story.querySelectorAll('.katex')].filter(x=>x.getClientRects().length).map(x=>(x.getBoundingClientRect().right-story.getBoundingClientRect().right)/scale),readGap:read.slice(1).map((x,i)=>(x.left-read[i].right)/scale),readRight:(read.at(-1).right-lab.getBoundingClientRect().right)/scale}});
    assert.ok(layout.gap>=8,`${mode} ${viewport.width} P05 ${n} story/footer gap ${layout.gap}`);assert.ok(layout.bottom<-15,`P05 lab bottom ${layout.bottom}`);assert.equal(layout.head,44);assert.ok(layout.paragraphs.every(x=>x>=40));assert.ok(layout.formulas.every(x=>x<=1),`P05 formula overflow ${layout.formulas}`);assert.ok(layout.readGap.every(x=>x>=2)&&layout.readRight<=1,`P05 readouts overflow ${layout.readGap}, ${layout.readRight}`);assert.equal(await slide.locator('.katex-error').count(),0);
    if(shots)await slide.screenshot({path:`${shots}/${mode}-${viewport.width}-p05-${n}.png`});
  };
  const seek=async(t,A,k,m)=>{const u=await get('scrub').evaluate((e,t)=>{e.value=t;e.dispatchEvent(new Event('input',{bubbles:true}));return Number(e.value)},String(t));return verify(u,A,k,m)};
  await verify(.28,.3,20,1);assert.equal(await get('ticks').locator('text').first().textContent(),'0');assert.ok(await get('k').isDisabled()&&await get('m').isDisabled());assert.equal(await get('period-mark').getAttribute('visibility'),'hidden');assert.equal(await get('period').isVisible(),false);await capture(0);
  const original=(await state()).period,baseCurve=await get('base-curve').getAttribute('d');await get('A').selectOption('0.1');assert.equal((await verify(.28,.1,20,1)).period,original);await capture('amplitude');
  await seek(0,.1,20,1);await seek(4.2,.1,20,1);await gotoStep(1);await verify(2*Math.PI/Math.sqrt(20),.1,20,1);assert.equal(await get('period-mark').getAttribute('visibility'),'visible');assert.equal(await get('v').isVisible(),true);await capture(1);
  await get('A').selectOption('0.3');await verify(2*Math.PI/Math.sqrt(20),.3,20,1);
  await gotoStep(2);await verify(1,.3,20,1);assert.equal(await get('one-sec').getAttribute('visibility'),'visible');assert.equal(await get('v').isVisible(),false);assert.equal(await get('freq').isVisible(),true);assert.equal(await get('omega').isVisible(),true);await capture(2);
  await gotoStep(3);await verify(.6,.3,20,1);assert.equal(await get('one-sec').getAttribute('visibility'),'hidden');assert.ok(await get('k').isEnabled()&&await get('m').isEnabled());await capture(3);
  await get('k').selectOption('10');await verify(.6,.3,10,1);await get('m').selectOption('4');await verify(.6,.3,10,4);await capture('slow');
  await get('k').selectOption('40');await verify(.6,.3,40,4);await get('m').selectOption('1');await verify(.6,.3,40,1);assert.equal(await get('base-curve').getAttribute('d'),baseCurve);await capture('fast');await seek(6,.3,40,1);
  await get('reset').click();await verify(0,.3,40,1);await get('play').click();await page.waitForFunction(()=>Number(document.getElementById('mk-6-1-05').dataset.time)>.05);await get('play').click();const paused=await state();await page.waitForTimeout(100);assert.deepEqual(await state(),paused);
  await gotoStep(2);await verify(1,.3,20,1);await gotoStep(1);await verify(2*Math.PI/Math.sqrt(20),.3,20,1);await gotoStep(0);await verify(.28,.3,20,1);await get('play').click();await page.waitForFunction(()=>Number(document.getElementById('mk-6-1-05').dataset.time)>.32);await page.keyboard.press('ArrowLeft');await page.locator('#mk-6-1-04.present').waitFor();const stopped=await state();await page.waitForTimeout(100);assert.deepEqual(await state(),stopped);
  console.log(`${mode} ${viewport.width} P05: two oscillators, amplitude independence, period/frequency, parameter extremes, playback and reverse passed`);
}

async function checkP06(page,mode,viewport){
  for(const pageNo of ['04','05']){
    const old=page.locator('#mk-6-1-'+pageNo+'.present');await old.waitFor();const prev=Number(await old.getAttribute('data-step'));
    for(let n=prev+1;n<=3;n++){await page.keyboard.press('ArrowRight');await page.locator(`#mk-6-1-${pageNo}.present[data-step="${n}"]`).waitFor()}
    await page.keyboard.press('ArrowRight');
  }
  const slide=page.locator('#mk-6-1-06.present');await slide.waitFor();await page.evaluate(()=>document.fonts.ready);
  const get=id=>slide.locator('#vpc-'+id);
  const state=()=>page.locator('#mk-6-1-06').evaluate(el=>Object.fromEntries(['u','origin','t','theta','phi','phiSine','x','v','a'].map(k=>[k,Number(el.dataset[k])])));
  const verify=async(u,origin)=>{
    const s=await state(),theta=2*Math.PI*u,phi=2*Math.PI*origin,t=u-origin,x=Math.cos(theta),v=-Math.sin(theta),a=-x;
    for(const [key,val] of Object.entries({u,origin,t,theta,phi,phiSine:phi+Math.PI/2,x,v,a}))assert.ok(Math.abs(s[key]-val)<1e-5,`P06 ${key} ${s[key]} != ${val}`);
    assert.ok(Math.abs(Math.cos(2*Math.PI*s.t+s.phi)-s.x)<1e-5);assert.ok(Math.abs(Math.sin(2*Math.PI*s.t+s.phiSine)-s.x)<1e-5);
    const cx=Number(await get('mass').getAttribute('cx'));assert.ok(Math.abs(cx-(605+150*x))<1e-3);
    for(const [key,val,scale] of [['v',v,103],['a',a,107]]){const [from,to]=await get(key+'-arrow').evaluate(e=>[Number(e.getAttribute('x1')),Number(e.getAttribute('x2'))]);assert.ok(Math.abs(from-cx)<1e-3);assert.ok(Math.abs(to-from-scale*val)<1e-3)}
    const dot=await get('theta-mark').evaluate(e=>[Number(e.getAttribute('cx')),Number(e.getAttribute('cy'))]);assert.ok(Math.abs(dot[0]-(160+76*Math.cos(theta)))<1e-3);assert.ok(Math.abs(dot[1]-(145-76*Math.sin(theta)))<1e-3);
    const step=Number(await slide.getAttribute('data-step')),start=step===3?.5:0,span=step===3?6:2;
    const g=await get('current-dot').evaluate(e=>[Number(e.getAttribute('cx')),Number(e.getAttribute('cy'))]);assert.ok(Math.abs(g[0]-(115+665*(u-start)/span))<1e-3);assert.ok(Math.abs(g[1]-(402-84*x))<1e-3);const zero=Number(await get('origin-line').getAttribute('x1'));assert.ok(Math.abs(zero-(115+665*(origin-start)/span))<1e-3);return s;
  };
  const gotoStep=async n=>{await page.keyboard.press(n>Number(await slide.getAttribute('data-step'))?'ArrowRight':'ArrowLeft');await page.locator(`#mk-6-1-06.present[data-step="${n}"]`).waitFor()};
  const capture=async n=>{
    const layout=await slide.evaluate(el=>{const r=el.getBoundingClientRect(),scale=r.width/1600,story=el.querySelector('.vpc-story'),foot=el.querySelector('.vpc-foot'),lab=el.querySelector('.vpc-lab'),head=story.querySelector('div:not([hidden]) h2');const rows=[...el.querySelectorAll('.vpc-controls,.vpc-choice,.vpc-state,.vpc-clock')].filter(x=>x.getClientRects().length).map(row=>[...row.children].filter(x=>x.getClientRects().length).map(x=>x.getBoundingClientRect()));return {gap:(foot.getBoundingClientRect().top-story.getBoundingClientRect().bottom)/scale,bottom:(lab.getBoundingClientRect().bottom-r.bottom)/scale,head:parseFloat(getComputedStyle(head).fontSize),paragraphs:[...story.querySelectorAll('p')].filter(x=>x.getClientRects().length).map(x=>parseFloat(getComputedStyle(x).fontSize)),formulas:[...story.querySelectorAll('.katex')].filter(x=>x.getClientRects().length).map(x=>(x.getBoundingClientRect().right-story.getBoundingClientRect().right)/scale),rowGaps:rows.flatMap(row=>row.slice(1).map((x,i)=>(x.left-row[i].right)/scale)),rowRight:rows.map(row=>(row.at(-1).right-lab.getBoundingClientRect().right)/scale)}});
    assert.ok(layout.gap>=8,`${mode} ${viewport.width} P06 ${n} story/footer gap ${layout.gap}`);assert.ok(layout.bottom<-15,`P06 lab bottom ${layout.bottom}`);assert.equal(layout.head,44);assert.ok(layout.paragraphs.every(x=>x>=40));assert.ok(layout.formulas.every(x=>x<=1),`P06 formula overflow ${layout.formulas}`);assert.ok(layout.rowGaps.every(x=>x>=1)&&layout.rowRight.every(x=>x<=1),`P06 control/readout overflow ${layout.rowGaps}, ${layout.rowRight}`);assert.equal(await slide.locator('.katex-error').count(),0);
    if(shots)await slide.screenshot({path:`${shots}/${mode}-${viewport.width}-p06-${n}.png`});
  };
  const seek=async(s,u,origin)=>{await get('scrub').evaluate((e,t)=>{e.value=t;e.dispatchEvent(new Event('input',{bubbles:true}))},String(s));return verify(u,origin)};
  const a=await verify(.25,0);assert.equal(a.x,0);assert.equal(a.v,-1);await capture(0);await get('right').click();const b=await verify(.75,0);assert.equal(b.x,0);assert.equal(b.v,1);await capture('right');
  await gotoStep(1);await verify(.75,0);await capture(1);
  const before=await state(),curve=await get('curve').getAttribute('d'),mass=await get('mass').getAttribute('cx'),dot=await get('current-dot').getAttribute('cx');
  await get('set-zero').click();const after=await verify(.75,.75);assert.deepEqual([before.x,before.v,before.a,before.theta],[after.x,after.v,after.a,after.theta]);assert.equal(await get('curve').getAttribute('d'),curve);assert.equal(await get('mass').getAttribute('cx'),mass);assert.equal(await get('current-dot').getAttribute('cx'),dot);assert.equal(after.t,0);await capture('zero');
  await seek(.615,.615,.75);await get('set-zero').click();await verify(.615,.615);assert.equal(await get('curve').getAttribute('d'),curve);await seek(.1,.1,.615);assert.ok((await state()).t<0);await capture('negative-time');await get('reset').click();await verify(.615,.615);
  await get('original-zero').click();await verify(.615,0);assert.equal(await get('curve').getAttribute('d'),curve);
  await gotoStep(2);await verify(.25,.25);assert.match(await get('sine-law').textContent(),/−sin/);await capture(2);await seek(.5,.5,.25);assert.equal((await state()).x,-1);
  await get('sine-right').click();await verify(.75,.75);assert.match(await get('sine-law').textContent(),/ = sin/);await seek(1,1,.75);assert.equal((await state()).x,1);await capture('sine-right');
  await gotoStep(3);await verify(.5,.5);assert.equal(await get('quiz-result').textContent(),'初态：−A');await capture(3);
  for(const [n,res,x] of [[2,'位置：−A',-1],[3.5,'位置：+A',1],[5.25,'位置：O',0]]){await slide.locator(`[data-quiz="${n}"]`).click();const s=await verify(n+.5,.5);assert.equal(s.x,x);assert.equal(await get('quiz-result').textContent(),res);await capture('quiz-'+n)}
  await get('reset').click();await verify(.5,.5);await get('play').click();await page.waitForFunction(()=>Number(document.getElementById('mk-6-1-06').dataset.u)>.525);await get('play').click();const paused=await state();await page.waitForTimeout(100);assert.deepEqual(await state(),paused);
  await gotoStep(2);await verify(.25,.25);await gotoStep(1);await verify(.75,0);await gotoStep(0);await verify(.25,0);await get('play').click();await page.waitForFunction(()=>Number(document.getElementById('mk-6-1-06').dataset.u)>.275);await page.keyboard.press('ArrowLeft');await page.locator('#mk-6-1-05.present').waitFor();const stopped=await state();await page.waitForTimeout(100);assert.deepEqual(await state(),stopped);
  console.log(`${mode} ${viewport.width} P06: phase, clock reset invariant, sine signs, thought 6.4, playback and reverse passed`);
}

async function checkP07(page,mode,viewport){
  for(const pageNo of ['05','06']){
    const old=page.locator('#mk-6-1-'+pageNo+'.present');await old.waitFor();const prev=Number(await old.getAttribute('data-step'));
    for(let n=prev+1;n<=3;n++){await page.keyboard.press('ArrowRight');await page.locator(`#mk-6-1-${pageNo}.present[data-step="${n}"]`).waitFor()}
    await page.keyboard.press('ArrowRight');
  }
  const slide=page.locator('#mk-6-1-07.present');await slide.waitFor();await page.evaluate(()=>document.fonts.ready);
  const get=id=>slide.locator('#vpd-'+id);
  const state=()=>page.locator('#mk-6-1-07').evaluate(el=>Object.fromEntries(['u','delta','theta1','theta2','x1','x2','v1OverOmega','v2OverOmega','peak1','peak2','dt'].map(k=>[k,Number(el.dataset[k])])));
  const verify=async(u,delta)=>{
    const s=await state(),theta1=2*Math.PI*u,theta2=theta1+delta,x1=.2*Math.cos(theta1),x2=.3*Math.cos(theta2);
    for(const [k,v] of Object.entries({u,delta,theta1,theta2,x1,x2,v1OverOmega:-.2*Math.sin(theta1),v2OverOmega:-.3*Math.sin(theta2),peak1:1,peak2:1-delta/(2*Math.PI),dt:-delta/(2*Math.PI)}))assert.ok(Math.abs(s[k]-v)<1e-5,`P07 ${k}: ${s[k]} vs ${v}`);
    assert.ok(Math.abs(s.theta2-s.theta1-s.delta)<2e-6);
    for(const [i,x] of [x1,x2].entries()){const dot=await get('dot-'+(i+1)).evaluate(e=>[Number(e.getAttribute('cx')),Number(e.getAttribute('cy'))]);assert.ok(Math.abs(dot[0]-(135+645*u/2))<1e-3);assert.ok(Math.abs(dot[1]-([131,397][i]-255*x))<1e-3)}
    const peaks=await Promise.all([1,2].map(i=>get('peak-'+i).evaluate(e=>[Number(e.getAttribute('cx')),Number(e.getAttribute('cy'))])));assert.ok(Math.abs(peaks[0][0]-(135+645/2))<1e-3);assert.ok(Math.abs(peaks[1][0]-(135+645*(1-delta/(2*Math.PI))/2))<1e-3);assert.ok(Math.abs(peaks[0][1]-(131-255*.2))<1e-3);assert.ok(Math.abs(peaks[1][1]-(397-255*.3))<1e-3);
    const arrow=await get('dt-arrow').evaluate(e=>[Number(e.getAttribute('x1')),Number(e.getAttribute('x2'))]);assert.ok(Math.abs((arrow[1]-arrow[0])-645*s.dt/2)<1e-3);
    return s;
  };
  const gotoStep=async n=>{await page.keyboard.press(n>Number(await slide.getAttribute('data-step'))?'ArrowRight':'ArrowLeft');await page.locator(`#mk-6-1-07.present[data-step="${n}"]`).waitFor()};
  const capture=async n=>{
    const layout=await slide.evaluate(el=>{const r=el.getBoundingClientRect(),scale=r.width/1600,story=el.querySelector('.vpd-story'),foot=el.querySelector('.vpd-foot'),lab=el.querySelector('.vpd-lab'),head=story.querySelector('div:not([hidden]) h2');const rows=[...el.querySelectorAll('.vpd-controls,.vpd-choice,.vpd-state,.vpd-phase-state,.vpd-quiz-choice>div,.vpd-quiz-footer')].filter(x=>x.getClientRects().length).map(row=>[...row.children].filter(x=>x.getClientRects().length).map(x=>x.getBoundingClientRect()));return {gap:(foot.getBoundingClientRect().top-story.getBoundingClientRect().bottom)/scale,bottom:(lab.getBoundingClientRect().bottom-r.bottom)/scale,head:parseFloat(getComputedStyle(head).fontSize),paragraphs:[...story.querySelectorAll('p')].filter(x=>x.getClientRects().length).map(x=>parseFloat(getComputedStyle(x).fontSize)),formulas:[...story.querySelectorAll('.katex')].filter(x=>x.getClientRects().length).map(x=>(x.getBoundingClientRect().right-story.getBoundingClientRect().right)/scale),rowGaps:rows.flatMap(row=>row.slice(1).map((x,i)=>(x.left-row[i].right)/scale)),rowRight:rows.map(row=>(row.at(-1).right-lab.getBoundingClientRect().right)/scale)}});
    assert.ok(layout.gap>=8,`${mode} ${viewport.width} P07 ${n} story/footer gap ${layout.gap}`);assert.ok(layout.bottom<-15,`P07 lab bottom ${layout.bottom}`);assert.equal(layout.head,44);assert.ok(layout.paragraphs.every(x=>x>=40));assert.ok(layout.formulas.every(x=>x<=1),`P07 formula overflow ${layout.formulas}`);assert.ok(layout.rowGaps.every(x=>x>=1)&&layout.rowRight.every(x=>x<=1),`P07 controls overflow ${layout.rowGaps},${layout.rowRight}`);assert.equal(await slide.locator('.katex-error').count(),0);
    if(shots)await slide.screenshot({path:`${shots}/${mode}-${viewport.width}-p07-${n}.png`});
  };
  const seek=async(u,d)=>{await get('scrub').evaluate((e,u)=>{e.value=u;e.dispatchEvent(new Event('input',{bubbles:true}))},String(u));return verify(u,d)};
  await verify(.25,Math.PI/2);assert.equal(await get('peak-guides').getAttribute('visibility'),'hidden');assert.equal(await get('dt-arrow').getAttribute('visibility'),'hidden');await capture(0);await seek(0,Math.PI/2);await seek(2,Math.PI/2);
  await gotoStep(1);const same=await verify(1,0);assert.equal(same.x1,.2);assert.equal(same.x2,.3);await capture(1);const sameV=await seek(.25,0);assert.ok(sameV.v1OverOmega<0&&sameV.v2OverOmega<0);await seek(1,0);
  await get('opp').click();const opp=await verify(1,Math.PI);assert.equal(opp.x2,-.3);await capture('opp');const oppV=await seek(.25,Math.PI);assert.ok(oppV.v1OverOmega<0&&oppV.v2OverOmega>0);
  await gotoStep(2);const early=await verify(1,Math.PI/2);assert.ok(early.dt<0&&early.peak2<early.peak1);assert.equal(await get('peak-guides').getAttribute('visibility'),'visible');assert.equal(await get('dt-arrow').getAttribute('visibility'),'visible');await capture(2);
  await get('lag').click();const late=await verify(1,-Math.PI/2);assert.ok(late.dt>0&&late.peak2>late.peak1);await capture('lag');
  const phase=async n=>{await get('delta-slider').evaluate((e,n)=>{e.value=n;e.dispatchEvent(new Event('input',{bubbles:true}))},String(n));return verify(1,n*Math.PI/4)};
  await phase(0);assert.equal(await get('dt-arrow').getAttribute('visibility'),'hidden');await capture('zero');await phase(-3);await phase(3);await capture('extreme');
  await gotoStep(3);assert.equal(await get('experiment').isVisible(),false);assert.equal(await get('quiz').isVisible(),true);
  // Exact starting states of both textbook graphs, measured from actual plotted paths.
  for(const [id,y] of [['a-1',273],['a-2',151],['b-1',395],['b-2',273]]){const raw=await get('quiz-'+id).getAttribute('d');assert.ok(Math.abs(Number(raw.slice(1).split(' L')[0].split(' ')[1])-y)<1e-3)}
  await capture(3);
  const choice=(q,n)=>slide.locator(`[data-q="${q}"][data-value="${n}"]`);
  await choice('a',1).click();await choice('b',2).click();assert.equal(await choice('a',1).getAttribute('aria-pressed'),'true');await get('reveal').click();assert.equal(await choice('a',1).getAttribute('data-result'),'yes');assert.equal(await choice('b',-1).getAttribute('data-result'),'yes');assert.equal(await choice('b',2).getAttribute('data-result'),'no');assert.equal(await get('quiz-guide-a').getAttribute('visibility'),'visible');assert.ok(await choice('b',-1).isDisabled());await capture('quiz');await get('reveal').click();assert.equal(await choice('a',1).getAttribute('aria-pressed'),'false');assert.equal(await get('quiz-guide-b').getAttribute('visibility'),'hidden');
  await gotoStep(2);await verify(1,Math.PI/2);await gotoStep(1);await verify(1,0);await gotoStep(0);await verify(.25,Math.PI/2);
  await get('reset').click();await verify(0,Math.PI/2);await get('play').click();await page.waitForFunction(()=>Number(document.getElementById('mk-6-1-07').dataset.u)>.025);await get('play').click();const paused=await state();await page.waitForTimeout(100);assert.deepEqual(await state(),paused);
  await get('play').click();await page.waitForFunction(()=>Number(document.getElementById('mk-6-1-07').dataset.u)>.05);await page.keyboard.press('ArrowLeft');await page.locator('#mk-6-1-06.present').waitFor();const stopped=await state();await page.waitForTimeout(100);assert.deepEqual(await state(),stopped);
  console.log(`${mode} ${viewport.width} P07: fixed phase difference, in/anti phase, signed peak shift, thought 6.5, playback and reverse passed`);
}

async function checkP08(page,mode,viewport){
  for(const pageNo of ['06','07']){
    const old=page.locator('#mk-6-1-'+pageNo+'.present');await old.waitFor();const prev=Number(await old.getAttribute('data-step'));
    for(let n=prev+1;n<=3;n++){await page.keyboard.press('ArrowRight');await page.locator(`#mk-6-1-${pageNo}.present[data-step="${n}"]`).waitFor()}
    await page.keyboard.press('ArrowRight');
  }
  const slide=page.locator('#mk-6-1-08.present');await slide.waitFor();await page.evaluate(()=>document.fonts.ready);
  const get=id=>slide.locator('#vis-'+id);
  const phaseState=()=>page.locator('#mk-6-1-08').evaluate(el=>Object.fromEntries(['u','theta','x','v','a'].map(k=>[k,Number(el.dataset[k])])));
  const verifyPhase=async u=>{
    const s=await phaseState(),theta=2*Math.PI*u,values=[Math.cos(theta),-Math.sin(theta),-Math.cos(theta)];
    assert.ok(Math.abs(s.u-u)<1e-5);assert.ok(Math.abs(s.theta-theta)<1e-5);
    for(const [i,k] of ['x','v','a'].entries()){
      assert.ok(Math.abs(s[k]-values[i])<1e-5);const cx=235+143*Math.cos(theta+i*Math.PI/2),cy=269-143*Math.sin(theta+i*Math.PI/2);
      const dot=await get('phase-dot-'+i).evaluate(e=>[Number(e.getAttribute('cx')),Number(e.getAttribute('cy'))]);assert.ok(Math.abs(dot[0]-cx)<1e-3);assert.ok(Math.abs(dot[1]-cy)<1e-3);
      assert.ok(Math.abs(Number(await get('bar-'+i).getAttribute('x2'))-646-171*values[i])<1e-3);
    }
    return s;
  };
  const verifyInitial=async(x,q,norm=false)=>{
    const s=await slide.evaluate(el=>({x:Number(el.dataset.initialX),q:Number(el.dataset.initialQ),amplitude:Number(el.dataset.amplitude),phi:el.dataset.phi})),a=Math.hypot(x,q);let phi=a===0?null:Math.atan2(-q,x);if(phi!==null&&Math.abs(phi+Math.PI)<1e-9)phi=Math.PI;
    assert.ok(Math.abs(s.x-x)<1e-5);assert.ok(Math.abs(s.q-q)<1e-5);assert.ok(Math.abs(s.amplitude-a)<1e-5);
    if(phi===null)assert.equal(s.phi,'undefined');else{assert.ok(Math.abs(Number(s.phi)-phi)<1e-5);assert.ok(Math.abs(a*Math.cos(Number(s.phi))-x)<1e-5);assert.ok(Math.abs(-a*Math.sin(Number(s.phi))-q)<1e-5)}
    const scale=norm?150:25;const dot=await get('state-dot').evaluate(e=>[Number(e.getAttribute('cx')),Number(e.getAttribute('cy'))]);assert.ok(Math.abs(dot[0]-(229+scale*x))<1e-3);assert.ok(Math.abs(dot[1]-(270+scale*q))<1e-3);
    const yScale=160/(norm?1:9),curve=(await get('wave').getAttribute('d')).slice(1).split(' L').map(pair=>pair.split(' ').map(Number));
    for(const i of [0,60,120,180,360]){const u=1.5*i/360,expected=x*Math.cos(2*Math.PI*u)+q*Math.sin(2*Math.PI*u);assert.ok(Math.abs(curve[i][0]-(493+306*u/1.5))<1e-3);assert.ok(Math.abs(curve[i][1]-(268-yScale*expected))<1e-3)}
    return s;
  };
  const gotoStep=async n=>{await page.keyboard.press(n>Number(await slide.getAttribute('data-step'))?'ArrowRight':'ArrowLeft');await page.locator(`#mk-6-1-08.present[data-step="${n}"]`).waitFor()};
  const capture=async n=>{
    const layout=await slide.evaluate(el=>{const r=el.getBoundingClientRect(),scale=r.width/1600,story=el.querySelector('.vis-story'),foot=el.querySelector('.vis-foot'),lab=el.querySelector('.vis-lab'),head=story.querySelector('div:not([hidden]) h2');const rows=[...el.querySelectorAll('.vis-controls,.vis-input,.vis-state,.vis-quiz-buttons,.vis-quiz-choices,.vis-values')].filter(x=>x.getClientRects().length).map(row=>[...row.children].filter(x=>x.getClientRects().length).map(x=>x.getBoundingClientRect()));return {gap:(foot.getBoundingClientRect().top-story.getBoundingClientRect().bottom)/scale,bottom:(lab.getBoundingClientRect().bottom-r.bottom)/scale,head:parseFloat(getComputedStyle(head).fontSize),paragraphs:[...story.querySelectorAll('p')].filter(x=>x.getClientRects().length).map(x=>parseFloat(getComputedStyle(x).fontSize)),formulas:[...story.querySelectorAll('.katex')].filter(x=>x.getClientRects().length).map(x=>(x.getBoundingClientRect().right-story.getBoundingClientRect().right)/scale),rowGaps:rows.flatMap(row=>row.slice(1).map((x,i)=>x.top<row[i].bottom-3?(x.left-row[i].right)/scale:10)),rowRight:rows.flatMap(row=>row.map(x=>(x.right-lab.getBoundingClientRect().right)/scale))}});
    assert.ok(layout.gap>=8,`${mode} ${viewport.width} P08 ${n} story/footer gap ${layout.gap}`);assert.ok(layout.bottom<-15,`P08 lab bottom ${layout.bottom}`);assert.equal(layout.head,44);assert.ok(layout.paragraphs.every(x=>x>=40));assert.ok(layout.formulas.every(x=>x<=1),`P08 formula overflow ${layout.formulas}`);assert.ok(layout.rowGaps.every(x=>x>=1)&&layout.rowRight.every(x=>x<=1),`P08 controls overflow ${layout.rowGaps},${layout.rowRight}`);assert.equal(await slide.locator('.katex-error').count(),0);
    if(shots)await slide.screenshot({path:`${shots}/${mode}-${viewport.width}-p08-${n}.png`});
  };
  const slider=async(id,v)=>get(id).evaluate((e,v)=>{e.value=String(v);e.dispatchEvent(new Event('input',{bubbles:true}))},v);
  await verifyPhase(.125);await capture(0);for(const u of [0,.25,.5,.75,1]){await slider('phase-scrub',u);await verifyPhase(u)}
  await get('reset').click();await verifyPhase(0);await get('play').click();await page.waitForFunction(()=>Number(document.getElementById('mk-6-1-08').dataset.u)>.025);await get('play').click();const paused=await phaseState();await page.waitForTimeout(100);assert.deepEqual(await phaseState(),paused);
  await gotoStep(1);await verifyInitial(3,4);assert.equal(await get('out-A').isVisible(),false);await capture(1);await slider('x-slider',-6);await slider('q-slider',6);await verifyInitial(-6,6);await capture('initial-extreme');await slider('x-slider',3);await slider('q-slider',4);
  await gotoStep(2);let s=await verifyInitial(3,4);assert.equal(s.amplitude,5);assert.ok(Number(s.phi)<0);assert.ok(await get('out-A').isVisible()&&await get('out-phi').isVisible());await capture(2);
  for(const [x,q] of [[3,-4],[-3,-4],[-3,4],[0,6],[0,-6],[-6,0],[6,0],[0,0]]){
    await slider('x-slider',x);await slider('q-slider',q);await verifyInitial(x,q);
  }
  assert.equal(await get('out-phi').textContent(),'φ = 未定义');assert.equal(await get('angle').getAttribute('visibility'),'hidden');await capture('equilibrium');
  await slider('x-slider',-3);await slider('q-slider',4);await verifyInitial(-3,4);await capture('quadrant');
  await gotoStep(3);await verifyInitial(-.5,Math.sqrt(3)/2,true);assert.equal(await get('construction').isVisible(),false);assert.equal(await get('values').isVisible(),false);await capture(3);
  const angle=n=>slide.locator(`[data-angle="${n}"]`);
  await angle(2).click();await get('quiz-reveal').click();assert.equal(await angle(-2).getAttribute('data-result'),'yes');assert.equal(await angle(2).getAttribute('data-result'),'no');assert.equal(await get('out-phi').textContent(),'φ = −2π/3');assert.equal(await get('construction').isVisible(),true);await capture('quiz-I');
  await get('case-II').click();await verifyInitial(.5,-Math.sqrt(3)/2,true);assert.equal(await get('construction').isVisible(),false);await angle(1).click();await get('quiz-reveal').click();assert.equal(await get('out-phi').textContent(),'φ = π/3');await capture('quiz-II');await get('quiz-reveal').click();assert.equal(await get('construction').isVisible(),false);
  await gotoStep(2);await verifyInitial(-3,4);await gotoStep(1);await verifyInitial(-3,4);await gotoStep(0);await verifyPhase(.125);await get('play').click();await page.waitForFunction(()=>Number(document.getElementById('mk-6-1-08').dataset.u)>.15);await page.keyboard.press('ArrowLeft');await page.locator('#mk-6-1-07.present').waitFor();const stopped=await phaseState();await page.waitForTimeout(100);assert.deepEqual(await phaseState(),stopped);
  console.log(`${mode} ${viewport.width} P08: relative phase, initial condition geometry, all quadrants/zero state, thought 6.6, reverse and playback passed`);
}

async function checkP09(page,mode,viewport){
  for(const pageNo of ['07','08']){
    const old=page.locator('#mk-6-1-'+pageNo+'.present');await old.waitFor();const prev=Number(await old.getAttribute('data-step'));
    for(let n=prev+1;n<=3;n++){await page.keyboard.press('ArrowRight');await page.locator(`#mk-6-1-${pageNo}.present[data-step="${n}"]`).waitFor()}
    await page.keyboard.press('ArrowRight');
  }
  const slide=page.locator('#mk-6-1-09.present');await slide.waitFor();await page.evaluate(()=>document.fonts.ready);
  const get=id=>slide.locator('#vex-'+id);
  const state=()=>page.locator('#mk-6-1-09').evaluate(el=>Object.fromEntries(['t','theta','x','v','a','newTime'].map(k=>[k,Number(el.dataset[k])])));
  const near=(a,b,tol=1e-5)=>assert.ok(Math.abs(a-b)<tol,`P09 ${a} != ${b}`);
  const verify=async t=>{
    const s=await state(),theta=Math.PI*t-Math.PI/3,x=12*Math.cos(theta),v=-12*Math.PI*Math.sin(theta),a=-(Math.PI**2)*x;
    near(s.t,t);near(s.theta,theta);near(s.x,x);near(s.v,v);near(s.a,a);near(s.newTime,t-5/6);near(s.x,12*Math.cos(Math.PI*s.newTime+Math.PI/2));
    const dot=await get('dot').evaluate(el=>[Number(el.getAttribute('cx')),Number(el.getAttribute('cy'))]),body=Number(await get('body').getAttribute('cx')),cx=456+259*x/12;
    near(dot[0],99+350*t,1e-3);near(dot[1],200-115*x/12,1e-3);near(body,cx,1e-3);
    for(const [key,val,max] of [['v',v,12*Math.PI],['a',a,12*Math.PI**2]]){
      const el=get(key==='v'?'velocity':'acceleration'),zero=Math.abs(val)<1e-7;
      assert.equal(await el.getAttribute('visibility'),zero?'hidden':'visible');assert.equal(await get(key+'zero').getAttribute('visibility'),zero?'visible':'hidden');
      const nums=(await el.getAttribute('d')).match(/-?\d*\.?\d+(?:e[-+]?\d+)?/gi).map(Number);near(nums[0],cx,1e-3);near(nums[2],cx+99*val/max,1e-3);
    }
    return s;
  };
  const gotoStep=async n=>{await page.keyboard.press(n>Number(await slide.getAttribute('data-step'))?'ArrowRight':'ArrowLeft');await page.locator(`#mk-6-1-09.present[data-step="${n}"]`).waitFor()};
  const capture=async n=>{
    const layout=await slide.evaluate(el=>{const r=el.getBoundingClientRect(),scale=r.width/1600,story=el.querySelector('.vex-story'),foot=el.querySelector('.vex-foot'),lab=el.querySelector('.vex-lab'),head=story.querySelector('div:not([hidden]) h2');const rows=[...el.querySelectorAll('.vex-controls,.vex-choices,.vex-state,.vex-clock')].filter(x=>x.getClientRects().length).map(row=>[...row.children].filter(x=>x.getClientRects().length).map(x=>x.getBoundingClientRect()));return {gap:(foot.getBoundingClientRect().top-story.getBoundingClientRect().bottom)/scale,bottom:(lab.getBoundingClientRect().bottom-r.bottom)/scale,head:parseFloat(getComputedStyle(head).fontSize),paragraphs:[...story.querySelectorAll('p')].filter(x=>x.getClientRects().length).map(x=>parseFloat(getComputedStyle(x).fontSize)),formulas:[...story.querySelectorAll('.katex')].filter(x=>x.getClientRects().length).map(x=>(x.getBoundingClientRect().right-story.getBoundingClientRect().right)/scale),rowGaps:rows.flatMap(row=>row.slice(1).map((x,i)=>(x.left-row[i].right)/scale)),rowRight:rows.flatMap(row=>row.map(x=>(x.right-lab.getBoundingClientRect().right)/scale))}});
    assert.ok(layout.gap>=8,`${mode} ${viewport.width} P09 ${n} story/footer gap ${layout.gap}`);assert.ok(layout.bottom<-15,`P09 lab bottom ${layout.bottom}`);assert.equal(layout.head,44);assert.ok(layout.paragraphs.every(x=>x>=40));assert.ok(layout.formulas.every(x=>x<=1),`P09 formula overflow ${layout.formulas}`);assert.ok(layout.rowGaps.every(x=>x>=1)&&layout.rowRight.every(x=>x<=1),`P09 controls overflow ${layout.rowGaps},${layout.rowRight}`);assert.equal(await slide.locator('.katex-error').count(),0);
    if(shots)await slide.screenshot({path:`${shots}/${mode}-${viewport.width}-p09-${n}.png`});
  };
  const seek=async t=>{await get('scrub').evaluate((el,t)=>{el.value=String(Math.round(t*600));el.dispatchEvent(new Event('input',{bubbles:true}))},t);return verify(t)};
  await verify(0);assert.equal(await get('wrong').getAttribute('visibility'),'visible');assert.equal(await get('controls').isVisible(),false);await capture(0);
  for(const [id,phi] of [['wave',-Math.PI/3],['wrong',Math.PI/3]]){const p=(await get(id).getAttribute('d')).slice(1).split(' L').map(pair=>pair.split(' ').map(Number));for(const i of [0,75,150,225,300]){near(p[i][0],99+700*i/300,.001);near(p[i][1],200-115*Math.cos(Math.PI*2*i/300+phi),.001)}}
  await slide.locator('[data-curve="II"]').click();assert.equal(await slide.locator('[data-curve="II"]').getAttribute('aria-pressed'),'true');
  await gotoStep(1);await verify(0);assert.equal(await get('wrong').getAttribute('visibility'),'hidden');assert.match(await get('note').textContent(),/正确的是曲线 I/);assert.equal(await get('samples').locator('circle').count(),9);await capture(1);
  for(const t of [0,1/3,5/6,4/3,11/6,2])await seek(t);
  await get('reset').click();await verify(0);await get('play').click();await page.waitForFunction(()=>Number(document.getElementById('mk-6-1-09').dataset.t)>.03);await get('play').click();const paused=await state();await page.waitForTimeout(100);assert.deepEqual(await state(),paused);
  await gotoStep(2);const half=await verify(.5);near(half.x,6*Math.sqrt(3));near(half.v,-6*Math.PI);near(half.a,-6*Math.sqrt(3)*Math.PI**2);await capture(2);
  await seek(4/3);await capture('turn');await get('reset').click();await verify(.5);
  await gotoStep(3);const zero=await verify(5/6);near(zero.x,0);near(zero.v,-12*Math.PI);near(zero.newTime,0);assert.equal(await get('new-ticks').getAttribute('visibility'),'visible');assert.equal(await get('clock').isVisible(),true);await capture(3);
  for(const t of [0,.5,5/6,4/3,2])await seek(t);await get('reset').click();await verify(5/6);
  await gotoStep(2);await verify(.5);await gotoStep(1);await verify(0);await gotoStep(0);await verify(0);assert.equal(await get('wrong').getAttribute('visibility'),'visible');await gotoStep(1);await get('play').click();await page.waitForFunction(()=>Number(document.getElementById('mk-6-1-09').dataset.t)>.03);await gotoStep(0);await verify(0);await page.keyboard.press('ArrowLeft');await page.locator('#mk-6-1-08.present').waitFor();const stopped=await state();await page.waitForTimeout(100);assert.deepEqual(await state(),stopped);
  console.log(`${mode} ${viewport.width} P09: example 6.1 candidate curves, exact states, two clocks, zero vectors, all reveals and replay passed`);
}

async function checkP10(page,mode,viewport){
  for(const pageNo of ['08','09']){
    const old=page.locator('#mk-6-1-'+pageNo+'.present');await old.waitFor();const prev=Number(await old.getAttribute('data-step'));
    for(let n=prev+1;n<=3;n++){await page.keyboard.press('ArrowRight');await page.locator(`#mk-6-1-${pageNo}.present[data-step="${n}"]`).waitFor()}
    await page.keyboard.press('ArrowRight');
  }
  const slide=page.locator('#mk-6-1-10.present');await slide.waitFor();await page.evaluate(()=>document.fonts.ready);
  const get=id=>slide.locator('#vqb-'+id),T=4*Math.PI/3;
  const state=()=>page.locator('#mk-6-1-10').evaluate(el=>Object.fromEntries(['u','t','x','v','a'].map(k=>[k,Number(el.dataset[k])])));
  const near=(a,b,tol=1e-6)=>assert.ok(Math.abs(a-b)<tol,`P10 ${a} != ${b}`);
  const expectState=u=>{const theta=2*Math.PI*u,x=-.02*Math.sin(theta),v=-.03*Math.cos(theta),a=-2.25*x;return {x,v,a}};
  const verify=async(u,showA)=>{
    const s=await state(),e=expectState(u);near(s.u,u);near(s.t,u*T);for(const k of ['x','v','a'])near(s[k],e[k]);
    const cx=496+252*e.x/.02;near(Number(await get('particle').getAttribute('cx')),cx,1e-3);
    for(const [key,val,max,show] of [['v',e.v,.03,true],['a',e.a,.045,showA]]){
      const line=get('vector-'+key),zero=Math.abs(val)<1e-7;
      assert.equal(await line.getAttribute('visibility'),show&&!zero?'visible':'hidden');assert.equal(await get('zero-'+key).getAttribute('visibility'),show&&zero?'visible':'hidden');
      const nums=(await line.getAttribute('d')).match(/-?\d*\.?\d+(?:e[-+]?\d+)?/gi).map(Number);near(nums[0],cx,1e-3);near(nums[2],cx+84*val/max,1e-3);
    }
    assert.equal(await get('a-question').getAttribute('visibility'),showA?'hidden':'visible');
    return s;
  };
  const gotoStep=async n=>{await page.keyboard.press(n>Number(await slide.getAttribute('data-step'))?'ArrowRight':'ArrowLeft');await page.locator(`#mk-6-1-10.present[data-step="${n}"]`).waitFor()};
  const capture=async n=>{
    const layout=await slide.evaluate(el=>{const r=el.getBoundingClientRect(),scale=r.width/1600,story=el.querySelector('.vqb-story'),foot=el.querySelector('.vqb-foot'),lab=el.querySelector('.vqb-lab'),head=story.querySelector('div:not([hidden]) h2');const rows=[...el.querySelectorAll('.vqb-controls,.vqb-jumps,.vqb-quiz,.vqb-values')].filter(x=>x.getClientRects().length).map(row=>[...row.children].filter(x=>x.getClientRects().length).map(x=>x.getBoundingClientRect()));return {gap:(foot.getBoundingClientRect().top-story.getBoundingClientRect().bottom)/scale,bottom:(lab.getBoundingClientRect().bottom-r.bottom)/scale,head:parseFloat(getComputedStyle(head).fontSize),paragraphs:[...story.querySelectorAll('p')].filter(x=>x.getClientRects().length).map(x=>parseFloat(getComputedStyle(x).fontSize)),formulas:[...story.querySelectorAll('.katex')].filter(x=>x.getClientRects().length).map(x=>(x.getBoundingClientRect().right-story.getBoundingClientRect().right)/scale),rowGaps:rows.flatMap(row=>row.slice(1).map((x,i)=>(x.left-row[i].right)/scale)),rowRight:rows.flatMap(row=>row.map(x=>(x.right-lab.getBoundingClientRect().right)/scale))}});
    assert.ok(layout.gap>=8,`${mode} ${viewport.width} P10 ${n} story/footer gap ${layout.gap}`);assert.ok(layout.bottom<-15,`P10 lab bottom ${layout.bottom}`);assert.equal(layout.head,44);assert.ok(layout.paragraphs.every(x=>x>=40));assert.ok(layout.formulas.every(x=>x<=1),`P10 formula overflow ${layout.formulas}`);assert.ok(layout.rowGaps.every(x=>x>=1)&&layout.rowRight.every(x=>x<=1),`P10 controls overflow ${layout.rowGaps},${layout.rowRight}`);assert.equal(await slide.locator('.katex-error').count(),0);
    if(shots)await slide.screenshot({path:`${shots}/${mode}-${viewport.width}-p10-${n}.png`});
  };
  const seek=async(u,showA)=>{await get('scrub').evaluate((el,u)=>{el.value=String(u*1000);el.dispatchEvent(new Event('input',{bubbles:true}))},u);return verify(u,showA)};
  const jump=async(u,showA)=>{await slide.locator(`[data-beat="${u}"]`).click();return verify(u,showA)};
  const assertTable=async(showA)=>{for(let i=0;i<4;i++){const e=expectState(i/4),cx=247+i*172;near(Number(await get('p-'+i).getAttribute('cx')),cx+61*e.x/.02,.001);assert.equal(await get('x-'+i).textContent(),['0','−2','0','+2'][i]);assert.equal(await get('v-'+i).textContent(),['−0.030','0','+0.030','0'][i]);assert.equal(await get('a-'+i).textContent(),showA?['0','+0.045','0','−0.045'][i]:'?')}};
  await verify(0,false);assert.equal(await get('controls').isVisible(),false);assert.equal(await get('p-1').getAttribute('visibility'),'hidden');assert.equal(await get('x-1').textContent(),'—');await capture(0);
  await gotoStep(1);await verify(0,false);await assertTable(false);await capture(1);
  for(const u of [.25,.5,.75,1,0])await jump(u,false);await seek(.125,false);await get('reset').click();await verify(0,false);
  await get('play').click();await page.waitForFunction(()=>Number(document.getElementById('mk-6-1-10').dataset.u)>.02);await get('play').click();const paused=await state();await page.waitForTimeout(100);assert.deepEqual(await state(),paused);
  await gotoStep(2);await verify(.25,false);await assertTable(false);assert.equal(await get('values').isVisible(),false);await capture(2);
  await slide.locator('[data-sign="-1"]').click();await get('reveal').click();const quarter=await verify(.25,true);near(quarter.a,.045);await assertTable(true);assert.equal(await slide.locator('[data-sign="1"]').getAttribute('data-result'),'yes');assert.equal(await slide.locator('[data-sign="-1"]').getAttribute('data-result'),'no');await capture('quiz');
  await get('reveal').click();await verify(.25,false);await slide.locator('[data-sign="1"]').click();await get('reveal').click();assert.match(await get('note').textContent(),/正确/);
  await gotoStep(3);await verify(0,true);await assertTable(true);await capture(3);
  for(const u of [0,.25,.5,.75,1]){await jump(u,true);await capture('q'+Math.round(u*4))}
  for(const u of [.125,.375,.625,.875])await seek(u,true);await get('reset').click();await verify(0,true);
  await gotoStep(2);await verify(.25,false);assert.equal(await get('a-1').textContent(),'?');await gotoStep(1);await verify(0,false);await gotoStep(0);await verify(0,false);await gotoStep(1);await get('play').click();await page.waitForFunction(()=>Number(document.getElementById('mk-6-1-10').dataset.u)>.02);await gotoStep(0);await verify(0,false);await page.keyboard.press('ArrowLeft');await page.locator('#mk-6-1-09.present').waitFor();const stopped=await state();await page.waitForTimeout(100);assert.deepEqual(await state(),stopped);
  console.log(`${mode} ${viewport.width} P10: four quarter-period states, maximum acceleration sign quiz, numerical equation, all reveals and playback passed`);
}

async function checkP11(page,mode,viewport){
  for(const pageNo of ['09','10']){
    const old=page.locator('#mk-6-1-'+pageNo+'.present');await old.waitFor();const prev=Number(await old.getAttribute('data-step'));
    for(let n=prev+1;n<=3;n++){await page.keyboard.press('ArrowRight');await page.locator(`#mk-6-1-${pageNo}.present[data-step="${n}"]`).waitFor()}
    await page.keyboard.press('ArrowRight');
  }
  const slide=page.locator('#mk-6-1-11.present');await slide.waitFor();await page.evaluate(()=>document.fonts.ready);
  const get=id=>slide.locator('#vvs-'+id),state=()=>page.locator('#mk-6-1-11').evaluate(el=>Object.fromEntries(['g','u','x','delta','P','f','net','omega','T','nu'].map(k=>[k,Number(el.dataset[k])])));
  const near=(a,b,tol=1e-6)=>assert.ok(Math.abs(a-b)<tol,`P11 ${a} != ${b}`);
  const numeric=s=>s.match(/-?\d*\.?\d+(?:e[-+]?\d+)?/gi).map(Number);
  const verify=async(g,x,u=0)=>{
    const s=await state(),delta=.2*g/10,eq=208+800*delta,cy=eq+800*x, P=.2*g,f=-10*(delta+x),net=-10*x;
    for(const [k,n] of Object.entries({g,u,x,delta,P,f,net,omega:Math.sqrt(50),T:2*Math.PI/Math.sqrt(50),nu:Math.sqrt(50)/(2*Math.PI)}))near(s[k],n);
    const [sx,sy]=numeric(await get('static-mass').getAttribute('transform')),moving=numeric(await get('moving-mass').getAttribute('transform'));
    near(sx,0);near(sy,eq,.001);near(moving[1],cy,.001);
    const natural=numeric(await get('natural-coil').getAttribute('d')),stat=numeric(await get('static-coil').getAttribute('d')),mot=numeric(await get('motion-coil').getAttribute('d'));
    near(natural.at(-1),208,.001);near(stat.at(-1),eq,.001);near(mot.at(-1),cy,.001);
    for(const [id,value,cx,start] of [['static-P',P,414,eq],['static-f',-P,330,eq],['P',P,690,cy],['f',f,749,cy],['net',net,804,cy]]){
      const arr=numeric(await get(id).getAttribute('d'));near(arr[0],cx);near(arr[1],start,.001);near(arr[2]-arr[1],55*value,.001);
    }
    assert.equal(await get('net-zero').getAttribute('visibility'),Math.abs(net)<1e-7?'visible':'hidden');return s;
  };
  const gotoStep=async n=>{await page.keyboard.press(n>Number(await slide.getAttribute('data-step'))?'ArrowRight':'ArrowLeft');await page.locator(`#mk-6-1-11.present[data-step="${n}"]`).waitFor()};
  const capture=async n=>{
    const layout=await slide.evaluate(el=>{const r=el.getBoundingClientRect(),scale=r.width/1600,story=el.querySelector('.vvs-story'),foot=el.querySelector('.vvs-foot'),lab=el.querySelector('.vvs-lab'),head=story.querySelector('div:not([hidden]) h2');const rows=[...el.querySelectorAll('.vvs-params,.vvs-static-value,.vvs-displacement,.vvs-controls,.vvs-world,.vvs-forces')].filter(x=>x.getClientRects().length).map(row=>[...row.children].filter(x=>x.getClientRects().length).map(x=>x.getBoundingClientRect()));return {gap:(foot.getBoundingClientRect().top-story.getBoundingClientRect().bottom)/scale,bottom:(lab.getBoundingClientRect().bottom-r.bottom)/scale,head:parseFloat(getComputedStyle(head).fontSize),paragraphs:[...story.querySelectorAll('p')].filter(x=>x.getClientRects().length).map(x=>parseFloat(getComputedStyle(x).fontSize)),formulas:[...story.querySelectorAll('.katex')].filter(x=>x.getClientRects().length).map(x=>(x.getBoundingClientRect().right-story.getBoundingClientRect().right)/scale),rowGaps:rows.flatMap(row=>row.slice(1).map((x,i)=>(x.left-row[i].right)/scale)),rowRight:rows.flatMap(row=>row.map(x=>(x.right-lab.getBoundingClientRect().right)/scale))}});
    assert.ok(layout.gap>=8,`${mode} ${viewport.width} P11 ${n} story/footer gap ${layout.gap}`);assert.ok(layout.bottom<-15,`P11 lab bottom ${layout.bottom}`);assert.equal(layout.head,44);assert.ok(layout.paragraphs.every(x=>x>=40));assert.ok(layout.formulas.every(x=>x<=1),`P11 formula overflow ${layout.formulas}`);assert.ok(layout.rowGaps.every(x=>x>=1)&&layout.rowRight.every(x=>x<=1),`P11 controls overflow ${layout.rowGaps},${layout.rowRight}`);assert.equal(await slide.locator('.katex-error').count(),0);
    if(shots)await slide.screenshot({path:`${shots}/${mode}-${viewport.width}-p11-${n}.png`});
  };
  const set=async(id,v)=>get(id).evaluate((el,v)=>{el.value=String(v);el.dispatchEvent(new Event('input',{bubbles:true}))},v);
  await verify(9.8,0);assert.equal(await get('motion-group').isVisible(),false);assert.equal(await get('static-forces').isVisible(),true);await capture(0);
  await gotoStep(1);await verify(9.8,.025);assert.equal(await get('motion-group').isVisible(),true);assert.equal(await get('static-forces').isVisible(),false);await capture(1);
  await set('x-slider',0);await verify(9.8,0);await capture('zero');await set('x-slider',-25);await verify(9.8,-.025);await capture('negative');
  await gotoStep(2);await verify(9.8,.025);await capture(2);
  for(const u of [.125,.25,.5,.75,1]){await set('time-slider',u*1000);await verify(9.8,.025*Math.cos(2*Math.PI*u),u)}
  await get('reset').click();await verify(9.8,.025);await get('play').click();await page.waitForFunction(()=>Number(document.getElementById('mk-6-1-11').dataset.u)>.02);await get('play').click();const paused=await state();await page.waitForTimeout(100);assert.deepEqual(await state(),paused);
  await gotoStep(3);const earth=await verify(9.8,.025);assert.equal(await get('earth-reference').getAttribute('visibility'),'hidden');await capture(3);
  await set('time-slider',500);await verify(9.8,-.025,.5);await slide.locator('[data-gravity="1.6"]').click();const moon=await verify(1.6,-.025,.5);near(moon.T,earth.T);near(moon.nu,earth.nu);assert.equal(await get('earth-reference').getAttribute('visibility'),'visible');assert.ok(moon.delta+moon.x>0);await capture('moon');
  await get('reset').click();await verify(1.6,.025);await capture('moon-positive');await slide.locator('[data-gravity="9.8"]').click();await verify(9.8,.025);
  await gotoStep(2);await verify(9.8,.025);await gotoStep(1);await verify(9.8,.025);await gotoStep(0);await verify(9.8,0);await gotoStep(1);await gotoStep(2);await get('play').click();await page.waitForFunction(()=>Number(document.getElementById('mk-6-1-11').dataset.u)>.02);await gotoStep(1);await verify(9.8,.025);await gotoStep(0);await verify(9.8,0);await page.keyboard.press('ArrowLeft');await page.locator('#mk-6-1-10.present').waitFor();const stopped=await state();await page.waitForTimeout(100);assert.deepEqual(await state(),stopped);
  console.log(`${mode} ${viewport.width} P11: vertical equilibrium, same-scale forces, Hooke net, period invariance, all reveals and playback passed`);
}

async function checkP12(page,mode,viewport){
  for(const pageNo of ['10','11']){
    const old=page.locator('#mk-6-1-'+pageNo+'.present');await old.waitFor();const prev=Number(await old.getAttribute('data-step'));
    for(let n=prev+1;n<=3;n++){await page.keyboard.press('ArrowRight');await page.locator(`#mk-6-1-${pageNo}.present[data-step="${n}"]`).waitFor()}
    await page.keyboard.press('ArrowRight');
  }
  const slide=page.locator('#mk-6-1-12.present');await slide.waitFor();await page.evaluate(()=>document.fonts.ready);
  const get=id=>slide.locator('#vlt-'+id),state=()=>page.locator('#mk-6-1-12').evaluate(el=>({l1:Number(el.dataset.l1),A:Number(el.dataset.A),x0:Number(el.dataset.x0),x:Number(el.dataset.x),u:Number(el.dataset.u),stretch:Number(el.dataset.stretch),phi:el.dataset.phi}));
  const near=(a,b,tol=1e-6)=>assert.ok(Math.abs(a-b)<tol,`P12 ${a} != ${b}`);
  const list=s=>s.match(/-?\d*\.?\d+(?:e[-+]?\d+)?/gi).map(Number);
  const verify=async(l1,u=0,moving=false)=>{
    const s=await state(),A=16-l1,x=-A*Math.cos(2*Math.PI*u),c=206+9*l1,cy=moving?350+9*x:c;
    for(const [k,n] of Object.entries({l1,A,x0:-A,x,u,stretch:16+x}))near(s[k],n);
    if(A===0)assert.equal(s.phi,'undefined');else near(Number(s.phi),Math.PI);
    near(Number(await get('mass').getAttribute('cy')),cy,.001);near(Number(await get('center').getAttribute('cy')),cy,.001);
    near(list(await get('coil').getAttribute('d')).at(-1),cy,.001);
    const cb=list(await get('cb').getAttribute('d')),ac=list(await get('ac').getAttribute('d'));near(ac[1],206);near(ac[5],c);near(cb[1],c);near(cb[5],350);
    const w=Number(await get('part-ac').getAttribute('width')),r=Number(await get('part-cb').getAttribute('width'));near(w,328*l1/16);near(r,328-w);near(Number(await get('part-cb').getAttribute('x')),481+w);
    if(moving){
      near(Number(await get('dot').getAttribute('cx')),489+320*u,.001);near(Number(await get('dot').getAttribute('cy')),279-140*x/16,.001);
      const p=(await get('wave').getAttribute('d')).slice(1).split(' L').map(v=>v.split(' ').map(Number));
      for(const i of [0,60,120,180,240]){near(p[i][0],489+320*i/240,.001);near(p[i][1],279+140*A*Math.cos(2*Math.PI*i/240)/16,.001)}
      assert.ok(s.stretch>=-1e-8);
    }return s;
  };
  const gotoStep=async n=>{await page.keyboard.press(n>Number(await slide.getAttribute('data-step'))?'ArrowRight':'ArrowLeft');await page.locator(`#mk-6-1-12.present[data-step="${n}"]`).waitFor()};
  const capture=async n=>{
    const layout=await slide.evaluate(el=>{const r=el.getBoundingClientRect(),scale=r.width/1600,story=el.querySelector('.vlt-story'),foot=el.querySelector('.vlt-foot'),lab=el.querySelector('.vlt-lab'),head=story.querySelector('div:not([hidden]) h2');const rows=[...el.querySelectorAll('.vlt-amp-choices,.vlt-setup,.vlt-phase-choices,.vlt-controls,.vlt-values')].filter(x=>x.getClientRects().length).map(row=>[...row.children].filter(x=>x.getClientRects().length).map(x=>x.getBoundingClientRect()));return {gap:(foot.getBoundingClientRect().top-story.getBoundingClientRect().bottom)/scale,bottom:(lab.getBoundingClientRect().bottom-r.bottom)/scale,head:parseFloat(getComputedStyle(head).fontSize),paragraphs:[...story.querySelectorAll('p')].filter(x=>x.getClientRects().length).map(x=>parseFloat(getComputedStyle(x).fontSize)),formulas:[...story.querySelectorAll('.katex')].filter(x=>x.getClientRects().length).map(x=>(x.getBoundingClientRect().right-story.getBoundingClientRect().right)/scale),rowGaps:rows.flatMap(row=>row.slice(1).map((x,i)=>(x.left-row[i].right)/scale)),rowRight:rows.flatMap(row=>row.map(x=>(x.right-lab.getBoundingClientRect().right)/scale))}});
    assert.ok(layout.gap>=8,`${mode} ${viewport.width} P12 ${n} story/footer gap ${layout.gap}`);assert.ok(layout.bottom<-15,`P12 lab bottom ${layout.bottom}`);assert.equal(layout.head,44);assert.ok(layout.paragraphs.every(x=>x>=40));assert.ok(layout.formulas.every(x=>x<=1),`P12 formula overflow ${layout.formulas}`);assert.ok(layout.rowGaps.every(x=>x>=1)&&layout.rowRight.every(x=>x<=1),`P12 controls overflow ${layout.rowGaps},${layout.rowRight}`);assert.equal(await slide.locator('.katex-error').count(),0);
    if(shots)await slide.screenshot({path:`${shots}/${mode}-${viewport.width}-p12-${n}.png`});
  };
  const set=async(id,v)=>get(id).evaluate((el,v)=>{el.value=String(v);el.dispatchEvent(new Event('input',{bubbles:true}))},v);
  await verify(6);assert.equal(await get('right-A').textContent(),'?');await capture(0);
  await slide.locator('[data-amp="ca"]').click();assert.equal(await get('ac').getAttribute('stroke-width'),'5');await gotoStep(1);await verify(6);assert.match(await get('note').textContent(),/正确的是 cb/);await capture(1);
  for(const l1 of [0,1,15,16,6]){await set('lift-slider',l1);await verify(l1)}await set('lift-slider',0);await capture('at-a');await set('lift-slider',16);await capture('at-b');await set('lift-slider',6);
  await gotoStep(2);await verify(6);await capture(2);await slide.locator('[data-phase="0"]').click();await get('phase-reveal').click();assert.equal(await slide.locator('[data-phase="2"]').getAttribute('data-result'),'yes');assert.equal(await get('phi').textContent(),'φ = π');await capture('phase');
  await set('lift-slider',16);await verify(16);assert.ok(await get('phase-reveal').isDisabled());assert.equal(await get('phi').textContent(),'φ = 未定义');await capture('zero-phase');await set('lift-slider',6);await verify(6);
  await gotoStep(3);await verify(6,0,true);await capture(3);
  for(const u of [.25,.5,.75,1]){await set('time-slider',u*1000);await verify(6,u,true)}await get('reset').click();await verify(6,0,true);
  await set('lift-slider',0);await verify(0,0,true);await set('time-slider',500);await verify(0,.5,true);await capture('max-amplitude');
  await set('lift-slider',16);await verify(16,0,true);assert.ok(await get('play').isDisabled());assert.ok(await get('time-slider').isDisabled());assert.match(await get('cap').textContent(),/无振动/);await capture('zero-motion');await set('lift-slider',6);await verify(6,0,true);
  await get('play').click();await page.waitForFunction(()=>Number(document.getElementById('mk-6-1-12').dataset.u)>.03);await get('play').click();const paused=await state();await page.waitForTimeout(100);assert.deepEqual(await state(),paused);
  await gotoStep(2);await verify(6);await gotoStep(1);await verify(6);await gotoStep(0);await verify(6);await gotoStep(1);await gotoStep(2);await gotoStep(3);await get('play').click();await page.waitForFunction(()=>Number(document.getElementById('mk-6-1-12').dataset.u)>.03);await gotoStep(2);await verify(6);await gotoStep(1);await gotoStep(0);await page.keyboard.press('ArrowLeft');await page.locator('#mk-6-1-11.present').waitFor();const stopped=await state();await page.waitForTimeout(100);assert.deepEqual(await state(),stopped);
  console.log(`${mode} ${viewport.width} P12: thought 6.7 length decomposition, phase choice, zero-amplitude state, exact wave and playback passed`);
}

async function checkP13(page,mode,viewport){
  for(const pageNo of ['11','12']){
    const old=page.locator('#mk-6-1-'+pageNo+'.present');await old.waitFor();const prev=Number(await old.getAttribute('data-step'));
    for(let n=prev+1;n<=3;n++){await page.keyboard.press('ArrowRight');await page.locator(`#mk-6-1-${pageNo}.present[data-step="${n}"]`).waitFor()}
    await page.keyboard.press('ArrowRight');
  }
  const slide=page.locator('#mk-6-1-13.present');await slide.waitFor();await page.evaluate(()=>document.fonts.ready);
  const get=id=>slide.locator('#vsc-'+id),keys=['k1','k2','t','ks','kp','ds','dp','delta1','delta2','ws','wp','nus','nup','xs','xp','tension','s1','s2','p1','p2'];
  const state=()=>page.locator('#mk-6-1-13').evaluate((el,keys)=>Object.fromEntries(keys.map(k=>[k,Number(el.dataset[k])])),keys);
  const near=(a,b,tol=1e-6)=>assert.ok(Math.abs(a-b)<tol,`P13 ${a} != ${b}`),numbers=s=>s.match(/-?\d*\.?\d+(?:e[-+]?\d+)?/gi).map(Number);
  const verify=async(k1,k2,t=0,moving=false)=>{
    const P=1.96,ks=k1*k2/(k1+k2),kp=k1+k2,ds=P/ks,dp=P/kp,ws=Math.sqrt(ks/.2),wp=Math.sqrt(kp/.2),xs=moving?.02*Math.cos(ws*t):0,xp=moving?.02*Math.cos(wp*t):0;
    const tension=ks*(ds+xs),s1=tension/k1,s2=tension/k2,p1=k1*(dp+xp),p2=k2*(dp+xp);
    const e={k1,k2,t,ks,kp,ds,dp,delta1:P/k1,delta2:P/k2,ws,wp,nus:ws/(2*Math.PI),nup:wp/(2*Math.PI),xs,xp,tension,s1,s2,p1,p2},s=await state();for(const k of keys)near(s[k],e[k]);
    near(s.s1+s.s2,ds+xs);near(k1*s.s1,k2*s.s2);near(s.p1+s.p2,kp*(dp+xp));assert.ok(s.ds+s.xs>0&&s.dp+s.xp>0);assert.ok(s.nup>s.nus&&s.ks<Math.min(k1,k2)&&s.kp>Math.max(k1,k2));
    const j=146+900*s1,sy=216+900*(ds+xs),py=216+900*(dp+xp);near(Number(await get('joint').getAttribute('cy')),j,.001);
    for(const [id,start,end] of [['series1',76,j],['series2',j,sy],['parallel1',146,py],['parallel2',146,py]]){const v=numbers(await get(id).getAttribute('d'));near(v[1],start,.001);near(v.at(-1),end,.001)}
    near(numbers(await get('s-mass').getAttribute('transform'))[1],sy,.001);near(numbers(await get('p-mass').getAttribute('transform'))[1],py,.001);
    for(const [id,y,F] of [['s-f1',j,tension],['s-f2',sy,tension],['p-f1',py,p1],['p-f2',py,p2]]){const n=numbers(await get(id).getAttribute('d'));near(n[1],y,.001);near(n[1]-n[2],45*F,.001)}return s;
  };
  const gotoStep=async n=>{await page.keyboard.press(n>Number(await slide.getAttribute('data-step'))?'ArrowRight':'ArrowLeft');await page.locator(`#mk-6-1-13.present[data-step="${n}"]`).waitFor()};
  const capture=async n=>{
    const layout=await slide.evaluate(el=>{const r=el.getBoundingClientRect(),scale=r.width/1600,story=el.querySelector('.vsc-story'),foot=el.querySelector('.vsc-foot'),lab=el.querySelector('.vsc-lab'),head=story.querySelector('div:not([hidden]) h2');const rows=[...el.querySelectorAll('.vsc-choices,.vsc-input,.vsc-controls,.vsc-read')].filter(x=>x.getClientRects().length).map(row=>[...row.children].filter(x=>x.getClientRects().length).map(x=>x.getBoundingClientRect()));return {gap:(foot.getBoundingClientRect().top-story.getBoundingClientRect().bottom)/scale,bottom:(lab.getBoundingClientRect().bottom-r.bottom)/scale,head:parseFloat(getComputedStyle(head).fontSize),paragraphs:[...story.querySelectorAll('p')].filter(x=>x.getClientRects().length).map(x=>parseFloat(getComputedStyle(x).fontSize)),formulas:[...story.querySelectorAll('.katex')].filter(x=>x.getClientRects().length).map(x=>(x.getBoundingClientRect().right-story.getBoundingClientRect().right)/scale),rowGaps:rows.flatMap(row=>row.slice(1).map((x,i)=>(x.left-row[i].right)/scale)),rowRight:rows.flatMap(row=>row.map(x=>(x.right-lab.getBoundingClientRect().right)/scale))}});
    assert.ok(layout.gap>=8,`${mode} ${viewport.width} P13 ${n} story/footer gap ${layout.gap}`);assert.ok(layout.bottom<-15,`P13 lab bottom ${layout.bottom}`);assert.equal(layout.head,44);assert.ok(layout.paragraphs.every(x=>x>=40));assert.ok(layout.formulas.every(x=>x<=1),`P13 formula overflow ${layout.formulas}`);assert.ok(layout.rowGaps.every(x=>x>=1)&&layout.rowRight.every(x=>x<=1),`P13 controls overflow ${layout.rowGaps},${layout.rowRight}`);assert.equal(await slide.locator('.katex-error').count(),0);
    if(shots)await slide.screenshot({path:`${shots}/${mode}-${viewport.width}-p13-${n}.png`});
  };
  const set=async(id,v)=>get(id).evaluate((el,v)=>{el.value=String(v);el.dispatchEvent(new Event('input',{bubbles:true}))},v);
  await verify(20,30);assert.equal(await get('inputs').isVisible(),false);await capture(0);
  await slide.locator('[data-connect="p"]').click();await gotoStep(1);await verify(20,30);assert.match(await get('note').textContent(),/串联更软/);assert.equal(await get('s-forces').isVisible(),true);assert.equal(await get('p-forces').isVisible(),false);await capture(1);
  for(const [k1,k2] of [[15,15],[40,15],[15,40],[40,40],[20,30]]){await set('k1',k1);await set('k2',k2);await verify(k1,k2)}await set('k1',15);await set('k2',15);await verify(15,15);await capture('soft');await set('k1',20);await set('k2',30);
  await gotoStep(2);await verify(20,30);assert.equal(await get('s-forces').isVisible(),false);assert.equal(await get('p-forces').isVisible(),true);assert.notEqual((await state()).p1,(await state()).p2);await capture(2);await set('k2',20);const equal=await verify(20,20);near(equal.p1,equal.p2);near(equal.kp,2*20);await capture('equal');await set('k2',30);
  await gotoStep(3);await verify(20,30,0,true);assert.equal(await get('s-eq').getAttribute('visibility'),'visible');assert.equal(await get('s-total').getAttribute('visibility'),'hidden');await capture(3);
  for(const t of [.25,.5,1,1.5,2]){await set('time-slider',t*1000);await verify(20,30,t,true)}await capture('late');
  await set('k1',15);await set('k2',15);await verify(15,15,0,true);await capture('soft-release');await set('k1',40);await set('k2',40);await verify(40,40,0,true);await capture('stiff-release');await set('k1',20);await set('k2',30);
  await get('reset').click();await verify(20,30,0,true);await get('play').click();await page.waitForFunction(()=>Number(document.getElementById('mk-6-1-13').dataset.t)>.03);await get('play').click();const paused=await state();await page.waitForTimeout(100);assert.deepEqual(await state(),paused);
  await gotoStep(2);await verify(20,30);await gotoStep(1);await verify(20,30);await gotoStep(0);await verify(20,30);await gotoStep(1);await gotoStep(2);await gotoStep(3);await get('play').click();await page.waitForFunction(()=>Number(document.getElementById('mk-6-1-13').dataset.t)>.03);await gotoStep(2);await verify(20,30);await gotoStep(1);await gotoStep(0);await page.keyboard.press('ArrowLeft');await page.locator('#mk-6-1-12.present').waitFor();const stopped=await state();await page.waitForTimeout(100);assert.deepEqual(await state(),stopped);
  console.log(`${mode} ${viewport.width} P13: series equal force, parallel common displacement, stiffness-frequency relations, same-clock playback passed`);
}

async function checkP14(page,mode,viewport){
  for(const pageNo of ['12','13']){
    const old=page.locator('#mk-6-1-'+pageNo+'.present');await old.waitFor();const prev=Number(await old.getAttribute('data-step'));
    for(let n=prev+1;n<=3;n++){await page.keyboard.press('ArrowRight');await page.locator(`#mk-6-1-${pageNo}.present[data-step="${n}"]`).waitFor()}
    await page.keyboard.press('ArrowRight');
  }
  const slide=page.locator('#mk-6-1-14.present');await slide.waitFor();await page.evaluate(()=>document.fonts.ready);
  const get=id=>slide.locator('#vpd-'+id),keys=['angle','l','u','theta','linear','exact','ratio','T0','exactT','ws','sin','angleError'];
  const state=()=>page.locator('#mk-6-1-14').evaluate((el,keys)=>Object.fromEntries(keys.map(k=>[k,Number(el.dataset[k])])),keys);
  const near=(a,b,tol=1e-6)=>assert.ok(Math.abs(a-b)<tol,`P14 ${a} != ${b}`),nums=s=>s.match(/-?\d*\.?\d+(?:e[-+]?\d+)?/gi).map(Number);
  // Independent Simpson quadrature of the period integral (not the page's AGM).
  const periodRatio=alpha=>{const k=Math.sin(alpha/2),n=2000,h=Math.PI/2/n,f=x=>1/Math.sqrt(1-k*k*Math.sin(x)**2);let sum=f(0)+f(Math.PI/2);for(let i=1;i<n;i++)sum+=(i%2?4:2)*f(i*h);return 2/Math.PI*h*sum/3};
  const verify=async(angle,l,u,step)=>{
    const s=await state(),q=angle*Math.PI/180,w0=Math.sqrt(9.8/l),T0=2*Math.PI/w0,ratio=periodRatio(q),approx=q*Math.cos(2*Math.PI*u);
    near(s.angle,angle);near(s.l,l);near(s.u,u);near(s.ratio,ratio);near(s.T0,T0);near(s.exactT,ratio*T0);near(s.ws,w0);near(s.sin,Math.sin(q));near(s.angleError,1-Math.sin(q)/q);near(s.linear,approx);
    if(step<2)near(s.theta,q);else if(step===2)near(s.theta,approx);else near(s.theta,s.exact);
    const r=(step===3?140:180)*l,bx=222+r*Math.sin(s.theta),by=103+r*Math.cos(s.theta);
    near(Number(await get('bob').getAttribute('cx')),bx,.001);near(Number(await get('bob').getAttribute('cy')),by,.001);
    if(step<2){
      const G=nums(await get('gravity').getAttribute('d')),ten=nums(await get('tension').getAttribute('d')),tang=nums(await get('tangent').getAttribute('d'));
      near(G[0],bx,.001);near(G[1],by,.001);near(G[2]-G[0],0,.001);near(G[3]-G[1],104,.001);
      near(ten[2]-ten[0],-104*Math.sin(q)*Math.cos(q),.001);near(ten[3]-ten[1],-104*Math.cos(q)**2,.001);
      near(tang[2]-tang[0],-104*Math.sin(q)*Math.cos(q),.001);near(tang[3]-tang[1],104*Math.sin(q)**2,.001);
      near(Number(await get('moment-dot').getAttribute('cx')),650+162*q/(Math.PI/3),.001);near(Number(await get('moment-dot').getAttribute('cy')),279+144*Math.sin(q),.001);
    }else{
      near(Number(await get('time-linear').getAttribute('cx')),492+320*u/3,.001);near(Number(await get('time-linear').getAttribute('cy')),279-143*approx/q,.001);
      near(Number(await get('time-exact').getAttribute('cy')),279-143*s.exact/q,.001);assert.ok(Math.abs(s.exact)<=q+1e-6);
      if(u===0)near(s.exact,q);
    }return s;
  };
  const gotoStep=async n=>{await page.keyboard.press(n>Number(await slide.getAttribute('data-step'))?'ArrowRight':'ArrowLeft');await page.locator(`#mk-6-1-14.present[data-step="${n}"]`).waitFor()};
  const capture=async n=>{
    const layout=await slide.evaluate(el=>{const r=el.getBoundingClientRect(),scale=r.width/1600,story=el.querySelector('.vpd-story'),foot=el.querySelector('.vpd-foot'),lab=el.querySelector('.vpd-lab'),head=story.querySelector('div:not([hidden]) h2');const rows=[...el.querySelectorAll('.vpd-control,.vpd-read')].filter(x=>x.getClientRects().length).map(row=>[...row.children].filter(x=>x.getClientRects().length).map(x=>x.getBoundingClientRect()));return {gap:(foot.getBoundingClientRect().top-story.getBoundingClientRect().bottom)/scale,bottom:(lab.getBoundingClientRect().bottom-r.bottom)/scale,head:parseFloat(getComputedStyle(head).fontSize),paragraphs:[...story.querySelectorAll('p')].filter(x=>x.getClientRects().length).map(x=>parseFloat(getComputedStyle(x).fontSize)),formulas:[...story.querySelectorAll('.katex')].filter(x=>x.getClientRects().length).map(x=>(x.getBoundingClientRect().right-story.getBoundingClientRect().right)/scale),rowGaps:rows.flatMap(row=>row.slice(1).map((x,i)=>(x.left-row[i].right)/scale)),rowRight:rows.flatMap(row=>row.map(x=>(x.right-lab.getBoundingClientRect().right)/scale))}});
    assert.ok(layout.gap>=8,`${mode} ${viewport.width} P14 ${n} story/footer gap ${layout.gap}`);assert.ok(layout.bottom<-15,`P14 lab bottom ${layout.bottom}`);assert.equal(layout.head,44);assert.ok(layout.paragraphs.every(x=>x>=40));assert.ok(layout.formulas.every(x=>x<=1),`P14 formula overflow ${layout.formulas}`);assert.ok(layout.rowGaps.every(x=>x>=1)&&layout.rowRight.every(x=>x<=1),`P14 controls overflow ${layout.rowGaps},${layout.rowRight}`);assert.equal(await slide.locator('.katex-error').count(),0);
    if(shots)await slide.screenshot({path:`${shots}/${mode}-${viewport.width}-p14-${n}.png`});
  };
  const set=async(id,v)=>get(id).evaluate((el,v)=>{el.value=String(v);el.dispatchEvent(new Event('input',{bubbles:true}))},v);
  await verify(35,1,0,0);assert.equal(await get('moment-linear').getAttribute('visibility'),'hidden');await capture(0);
  for(const angle of [1,15,60]){await set('angle-slider',angle);await verify(angle,1,0,0)}await capture('force-large');
  await gotoStep(1);const small=await verify(5,1,0,1);assert.ok(small.angleError<.0013);assert.equal(await get('moment-linear').getAttribute('visibility'),'visible');await capture(1);await set('angle-slider',60);await verify(60,1,0,1);await capture('moment-large');
  await gotoStep(2);await verify(5,1,0,2);assert.equal(await get('trace-exact').getAttribute('visibility'),'hidden');await capture(2);
  for(const l of [.5,1.5,1]){await set('length-slider',l*100);await verify(5,l,0,2)}await set('time-slider',500);await verify(5,1,.5,2);await get('reset').click();await verify(5,1,0,2);
  await get('play').click();await page.waitForFunction(()=>Number(document.getElementById('mk-6-1-14').dataset.u)>.02);await get('play').click();const paused=await state();await page.waitForTimeout(100);assert.deepEqual(await state(),paused);
  await gotoStep(3);const large=await verify(60,1,2,3);assert.ok(large.ratio>1.07&&large.ratio<1.08);assert.ok(Math.abs(large.theta-large.linear)>.1);await capture(3);
  await set('time-slider',0);await verify(60,1,0,3);await set('time-slider',Math.round(large.ratio/4*1000));const quarter=await verify(60,1,Math.round(large.ratio/4*1000)/1000,3);assert.ok(Math.abs(quarter.exact)<.005);
  await set('angle-slider',5);const little=await verify(5,1,2,3);assert.ok(Math.abs(little.exact-little.linear)<.001);await capture('small');
  await set('angle-slider',60);await verify(60,1,2,3);await set('length-slider',150);await verify(60,1.5,0,3);await capture('long');await set('length-slider',100);await verify(60,1,0,3);
  await gotoStep(2);await verify(5,1,0,2);await gotoStep(1);await verify(5,1,0,1);await gotoStep(0);await verify(35,1,0,0);await gotoStep(1);await gotoStep(2);await get('play').click();await page.waitForFunction(()=>Number(document.getElementById('mk-6-1-14').dataset.u)>.02);await gotoStep(1);await verify(5,1,0,1);await gotoStep(0);await page.keyboard.press('ArrowLeft');await page.locator('#mk-6-1-13.present').waitFor();const stopped=await state();await page.waitForTimeout(100);assert.deepEqual(await state(),stopped);
  console.log(`${mode} ${viewport.width} P14: pendulum force geometry, radian approximation, exact period, common-time nonlinear comparison passed`);
}

async function checkP15(page,mode,viewport){
  for(const pageNo of ['13','14']){
    const old=page.locator('#mk-6-1-'+pageNo+'.present');await old.waitFor();const prev=Number(await old.getAttribute('data-step'));
    for(let n=prev+1;n<=3;n++){await page.keyboard.press('ArrowRight');await page.locator(`#mk-6-1-${pageNo}.present[data-step="${n}"]`).waitFor()}
    await page.keyboard.press('ArrowRight');
  }
  const slide=page.locator('#mk-6-1-15.present');await slide.waitFor();await page.evaluate(()=>document.fonts.ready);
  const get=id=>slide.locator('#vhp-'+id),keys=['x','u','a','b','a1','a2','b1','b2','fa','fb1','fb2','fb','ka','kb','nuRatio'];
  const state=()=>slide.evaluate((el,keys)=>Object.fromEntries(keys.map(k=>[k,Number(el.dataset[k])])),keys);
  const near=(a,b,tol=1e-6)=>assert.ok(Math.abs(a-b)<tol,`P15 ${a} != ${b}`),nums=s=>s.match(/-?\d*\.?\d+(?:e[-+]?\d+)?/gi).map(Number);
  const verify=async(x,u=0,moving=false)=>{
    const s=await state(),a=moving?Math.cos(2*Math.PI*u):x,b=moving?Math.cos(4*Math.PI*u):x;
    const vals={x,u,a,b,a1:a/2,a2:a/2,b1:b,b2:-b,fa:-a/2,fb1:-b,fb2:-b,fb:-2*b,ka:.5,kb:2,nuRatio:2};
    for(const k of keys)near(s[k],vals[k]);near(s.a1+s.a2,a);near(s.fb1+s.fb2,s.fb);near(Math.sqrt(s.kb/s.ka),s.nuRatio);
    const ac=674+64*a,bc=398+64*b,j=358+32*a;
    near(Number(await get('joint').getAttribute('cx')),j,.001);
    for(const [id,start,end] of [['a1',82,j],['a2',j,ac-40],['b1',82,bc-40],['b2',bc+40,714]]){
      const n=nums(await get(id).getAttribute('d'));near(n[0],start,.001);near(n.at(-2),end,.001)
    }
    near(nums(await get('mass-a').getAttribute('transform'))[0],ac,.001);near(nums(await get('mass-b').getAttribute('transform'))[0],bc,.001);
    for(const [id,c,F] of [['a-force',ac,s.fa],['b-force1',bc,s.fb1],['b-force2',bc,s.fb2]]){
      const d=await get(id).getAttribute('d');if(Math.abs(F)<.0001)assert.equal(d,'');else{const n=nums(d);near(n[0],c,.001);near(n[2]-n[0],84*F,.001)}
    }
    if(moving){
      for(const [id,v] of [['dot-a',a],['dot-b',b]]){near(Number(await get(id).getAttribute('cx')),94+656*u,.001);near(Number(await get(id).getAttribute('cy')),467-43*v,.001)}
      for(const [id,n] of [['curve-a',1],['curve-b',2]]){const points=nums(await get(id).getAttribute('d'));for(const i of [0,30,60,120,180,240]){near(points[i*2],94+656*i/240,.001);near(points[i*2+1],467-43*Math.cos(2*Math.PI*n*i/240),.001)}}
    }
    return s;
  };
  const gotoStep=async n=>{await page.keyboard.press(n>Number(await slide.getAttribute('data-step'))?'ArrowRight':'ArrowLeft');await page.locator(`#mk-6-1-15.present[data-step="${n}"]`).waitFor()};
  const capture=async n=>{
    const layout=await slide.evaluate(el=>{const r=el.getBoundingClientRect(),scale=r.width/1600,story=el.querySelector('.vhp-story'),foot=el.querySelector('.vhp-foot'),lab=el.querySelector('.vhp-lab'),head=story.querySelector('div:not([hidden]) h2');const rows=[...el.querySelectorAll('.vhp-choices,.vhp-control,.vhp-read')].filter(x=>x.getClientRects().length).map(row=>[...row.children].filter(x=>x.getClientRects().length).map(x=>x.getBoundingClientRect()));return {gap:(foot.getBoundingClientRect().top-story.getBoundingClientRect().bottom)/scale,bottom:(lab.getBoundingClientRect().bottom-r.bottom)/scale,head:parseFloat(getComputedStyle(head).fontSize),paragraphs:[...story.querySelectorAll('p')].filter(x=>x.getClientRects().length).map(x=>parseFloat(getComputedStyle(x).fontSize)),formulas:[...story.querySelectorAll('.katex')].filter(x=>x.getClientRects().length).map(x=>(x.getBoundingClientRect().right-story.getBoundingClientRect().right)/scale),rowGaps:rows.flatMap(row=>row.slice(1).map((x,i)=>(x.left-row[i].right)/scale)),rowRight:rows.flatMap(row=>row.map(x=>(x.right-lab.getBoundingClientRect().right)/scale))}});
    assert.ok(layout.gap>=8,`${mode} ${viewport.width} P15 ${n} story/footer gap ${layout.gap}`);assert.ok(layout.bottom<-15,`P15 lab bottom ${layout.bottom}`);assert.equal(layout.head,44);assert.ok(layout.paragraphs.every(x=>x>=40));assert.ok(layout.formulas.every(x=>x<=1),`P15 formula overflow ${layout.formulas}`);assert.ok(layout.rowGaps.every(x=>x>=1)&&layout.rowRight.every(x=>x<=1),`P15 controls overflow ${layout.rowGaps},${layout.rowRight}`);assert.equal(await slide.locator('.katex-error').count(),0);
    if(shots)await slide.screenshot({path:`${shots}/${mode}-${viewport.width}-p15-${n}.png`});
  };
  const set=async(id,v)=>get(id).evaluate((el,v)=>{el.value=String(v);el.dispatchEvent(new Event('input',{bubbles:true}))},v);
  await verify(.75);assert.equal(await get('a-force-label').getAttribute('visibility'),'hidden');await capture(0);
  await slide.locator('[data-pair="b"]').click();assert.equal(await slide.locator('[data-pair="b"]').getAttribute('aria-pressed'),'true');await gotoStep(1);await verify(.75);await capture(1);
  for(const x of [-1,0,1,.75]){await set('x-slider',100*x);await verify(x);if(x===-1)await capture('a-negative');if(x===0)await capture('a-zero')}
  await gotoStep(2);await verify(.75);assert.equal(await get('a-force-label').getAttribute('visibility'),'hidden');assert.match(await get('b-right-label').textContent(),/压缩/);await capture(2);
  for(const x of [-1,0,1,.75]){await set('x-slider',100*x);await verify(x);if(x===-1){assert.match(await get('b-left-label').textContent(),/压缩/);assert.match(await get('b-right-label').textContent(),/伸长/);await capture('b-negative')}if(x===0)await capture('b-zero')}
  await gotoStep(3);await verify(.75,0,true);await capture(3);
  for(const u of [.125,.25,.5,.75,1]){await set('time-slider',1000*u);await verify(.75,u,true);if(u===.25)await capture('quarter');if(u===.5)await capture('half')}
  await get('reset').click();await verify(.75,0,true);await get('play').click();await page.waitForFunction(()=>Number(document.getElementById('mk-6-1-15').dataset.u)>.03);await get('play').click();const paused=await state();await page.waitForTimeout(100);assert.deepEqual(await state(),paused);
  await gotoStep(2);await verify(.75);await gotoStep(1);await verify(.75);await gotoStep(0);await verify(.75);await gotoStep(1);await gotoStep(2);await gotoStep(3);await get('play').click();await page.waitForFunction(()=>Number(document.getElementById('mk-6-1-15').dataset.u)>.03);await gotoStep(2);await verify(.75);await gotoStep(1);await gotoStep(0);await page.keyboard.press('ArrowLeft');await page.locator('#mk-6-1-14.present').waitFor();const stopped=await page.evaluate(()=>document.getElementById('mk-6-1-15').dataset.u);await page.waitForTimeout(100);assert.equal(await page.evaluate(()=>document.getElementById('mk-6-1-15').dataset.u),stopped);
  console.log(`${mode} ${viewport.width} P15: equal series tension, opposed spring forces, signed displacement, exact 2:1 frequency ratio and shared time passed`);
}

async function checkP16(page,mode,viewport){
  for(const pageNo of ['14','15']){
    const old=page.locator('#mk-6-1-'+pageNo+'.present');await old.waitFor();const prev=Number(await old.getAttribute('data-step'));
    for(let n=prev+1;n<=3;n++){await page.keyboard.press('ArrowRight');await page.locator(`#mk-6-1-${pageNo}.present[data-step="${n}"]`).waitFor()}
    await page.keyboard.press('ArrowRight');
  }
  const slide=page.locator('#mk-6-1-16.present');await slide.waitFor();await page.evaluate(()=>document.fonts.ready);
  const get=id=>slide.locator('#vpp-'+id),keys=['angle','u','a','b','va','vb','radA','radB','delta'];
  const state=()=>slide.evaluate((el,keys)=>Object.fromEntries(keys.map(k=>[k,Number(el.dataset[k])])),keys);
  const near=(a,b,tol=1e-6)=>assert.ok(Math.abs(a-b)<tol,`P16 ${a} != ${b}`),nums=s=>s.match(/-?\d*\.?\d+(?:e[-+]?\d+)?/gi).map(Number);
  const verify=async(angle,u,step)=>{
    const s=await state(),a=-angle*Math.cos(2*Math.PI*u),b=2*angle*Math.cos(2*Math.PI*u),va=Math.sin(2*Math.PI*u),vb=-2*va,radA=a*Math.PI/180,radB=b*Math.PI/180;
    const vals={angle,u,a,b,va,vb,radA,radB,delta:b-a};
    for(const k of keys)near(s[k],vals[k]);near(s.b,-2*s.a);near(s.vb,-2*s.va);assert.ok(Math.abs(s.b)<=5+1e-6);
    for(const [id,rad,q] of [['a',radA,a],['b',radB,b]]){
      const x=149+310*Math.sin(rad),y=91+310*Math.cos(rad);
      near(Number(await get('bob-'+id).getAttribute('cx')),x,.001);near(Number(await get('bob-'+id).getAttribute('cy')),y,.001);
      const rope=nums(await get('rope-'+id).getAttribute('d'));near(rope[0],149);near(rope[1],91);near(rope[2],x,.001);near(rope[3],y,.001);near(Math.hypot(rope[2]-149,rope[3]-91),310,.001);
      near(Number(await get('mark-'+id).getAttribute('cx')),582+43.2*q,.001);
      near(Number(await get('dot-'+id).getAttribute('cx')),382+832*u,.001);near(Number(await get('dot-'+id).getAttribute('cy')),354-18.2*q,.001);
      const points=nums(await get('curve-'+id).getAttribute('d'));for(const i of [0,40,80,120,160]){near(points[2*i],382+832*i/320,.001);near(points[2*i+1],354-18.2*(id==='a'?-angle:2*angle)*Math.cos(2*Math.PI*i/320),.001)}
    }
    for(const [id,v] of [['a',va],['b',vb]]){const d=await get('velocity-'+id).getAttribute('d');if(Math.abs(v)<1e-8)assert.equal(d,'');else{const n=nums(d);near(n[0],595);near(n[2]-595,53*v,.001)}}
    if(step===0)assert.equal(await get('plot').getAttribute('visibility'),'hidden');
    if(step===3)assert.equal(await get('velocity').getAttribute('visibility'),'visible');
    return s;
  };
  const gotoStep=async n=>{await page.keyboard.press(n>Number(await slide.getAttribute('data-step'))?'ArrowRight':'ArrowLeft');await page.locator(`#mk-6-1-16.present[data-step="${n}"]`).waitFor()};
  const capture=async n=>{
    const layout=await slide.evaluate(el=>{const r=el.getBoundingClientRect(),scale=r.width/1600,story=el.querySelector('.vpp-story'),foot=el.querySelector('.vpp-foot'),lab=el.querySelector('.vpp-lab'),head=story.querySelector('div:not([hidden]) h2');const rows=[...el.querySelectorAll('.vpp-choices,.vpp-control,.vpp-read')].filter(x=>x.getClientRects().length).map(row=>[...row.children].filter(x=>x.getClientRects().length).map(x=>x.getBoundingClientRect()));const labels=[...el.querySelectorAll('.vpp-figure text')].filter(x=>getComputedStyle(x).visibility==='visible').map(x=>{const b=x.getBBox();return [b.x,b.y,b.x+b.width,b.y+b.height]});return {footRight:(foot.getBoundingClientRect().right-lab.getBoundingClientRect().left)/scale,labels,gap:(foot.getBoundingClientRect().top-story.getBoundingClientRect().bottom)/scale,bottom:(lab.getBoundingClientRect().bottom-r.bottom)/scale,head:parseFloat(getComputedStyle(head).fontSize),paragraphs:[...story.querySelectorAll('p')].filter(x=>x.getClientRects().length).map(x=>parseFloat(getComputedStyle(x).fontSize)),formulas:[...story.querySelectorAll('.katex')].filter(x=>x.getClientRects().length).map(x=>(x.getBoundingClientRect().right-story.getBoundingClientRect().right)/scale),rowGaps:rows.flatMap(row=>row.slice(1).map((x,i)=>(x.left-row[i].right)/scale)),rowRight:rows.flatMap(row=>row.map(x=>(x.right-lab.getBoundingClientRect().right)/scale))}});
    assert.ok(layout.footRight<-10,`P16 footer crosses lab ${layout.footRight}`);assert.ok(layout.labels.every(b=>b[0]>=-1&&b[1]>=-1&&b[2]<=855&&b[3]<=559),`P16 SVG label outside figure ${JSON.stringify(layout.labels)}`);assert.ok(layout.gap>=8,`${mode} ${viewport.width} P16 ${n} story/footer gap ${layout.gap}`);assert.ok(layout.bottom<-15,`P16 lab bottom ${layout.bottom}`);assert.equal(layout.head,44);assert.ok(layout.paragraphs.every(x=>x>=40));assert.ok(layout.formulas.every(x=>x<=1),`P16 formula overflow ${layout.formulas}`);assert.ok(layout.rowGaps.every(x=>x>=1)&&layout.rowRight.every(x=>x<=1),`P16 controls overflow ${layout.rowGaps},${layout.rowRight}`);assert.equal(await slide.locator('.katex-error').count(),0);
    if(shots)await slide.screenshot({path:`${shots}/${mode}-${viewport.width}-p16-${n}.png`});
  };
  const set=async(id,v)=>get(id).evaluate((el,v)=>{el.value=String(v);el.dispatchEvent(new Event('input',{bubbles:true}))},v);
  await verify(2,0,0);await capture(0);await slide.locator('[data-meet="zero"]').click();assert.equal(await slide.locator('[data-meet="zero"]').getAttribute('aria-pressed'),'true');
  for(const a of [.5,2.5,2]){await set('angle-slider',a*10);await verify(a,0,0);if(a!==2)await capture('initial-'+a)}
  await gotoStep(1);await verify(2,0,1);await capture(1);
  for(const u of [.125,.25,.375,.5]){await set('time-slider',1000*u);await verify(2,u,1)}await get('reset').click();await verify(2,0,1);
  await get('play').click();await page.waitForFunction(()=>Number(document.getElementById('mk-6-1-16').dataset.u)>.02);await get('play').click();const paused=await state();await page.waitForTimeout(100);assert.deepEqual(await state(),paused);
  await gotoStep(2);const meeting=await verify(2,.25,2);near(meeting.a,0);near(meeting.b,0);assert.equal(await get('meeting').getAttribute('visibility'),'visible');await capture(2);
  for(const a of [.5,2.5,2]){await set('angle-slider',a*10);const m=await verify(a,.25,2);near(m.delta,0);if(a!==2)await capture('meeting-'+a)}
  for(const u of [.249,.251]){await set('time-slider',1000*u);const s=await verify(2,u,2);assert.ok(u<.25?s.delta>0:s.delta<0)}
  await gotoStep(3);const v=await verify(2,.25,3);near(v.va,1);near(v.vb,-2);await capture(3);
  for(const u of [0,.125,.375,.5]){await set('time-slider',1000*u);await verify(2,u,3);if(u===0||u===.5)await capture('speed-'+u)}
  await gotoStep(2);await verify(2,.25,2);await gotoStep(1);await verify(2,0,1);await gotoStep(0);await verify(2,0,0);await gotoStep(1);await gotoStep(2);await gotoStep(3);await get('time-slider').evaluate(el=>{el.value='0';el.dispatchEvent(new Event('input',{bubbles:true}))});await get('play').click();await page.waitForFunction(()=>Number(document.getElementById('mk-6-1-16').dataset.u)>.02);await gotoStep(2);await gotoStep(1);await gotoStep(0);await page.keyboard.press('ArrowLeft');await page.locator('#mk-6-1-15.present').waitFor();const stopped=await page.evaluate(()=>document.getElementById('mk-6-1-16').dataset.u);await page.waitForTimeout(100);assert.equal(await page.evaluate(()=>document.getElementById('mk-6-1-16').dataset.u),stopped);
  console.log(`${mode} ${viewport.width} P16: equal-length actual geometry, opposite initial phases, fixed angle scale, first crossing at T/4 and 2:1 opposite velocities passed`);
}

async function checkP17(page,mode,viewport){
  for(const pageNo of ['15','16']){
    const old=page.locator('#mk-6-1-'+pageNo+'.present');await old.waitFor();const prev=Number(await old.getAttribute('data-step'));
    for(let n=prev+1;n<=3;n++){await page.keyboard.press('ArrowRight');await page.locator(`#mk-6-1-${pageNo}.present[data-step="${n}"]`).waitFor()}
    await page.keyboard.press('ArrowRight');
  }
  const slide=page.locator('#mk-6-1-17.present');await slide.waitFor();await page.evaluate(()=>document.fonts.ready);
  const get=id=>slide.locator('#vph-'+id);
  // Dataset names are lower camel case only: inspect original J,T,Le,Ta via DOMStringMap.
  const state=()=>slide.evaluate(el=>Object.fromEntries(Object.entries(el.dataset).map(([k,v])=>[k,Number(v)])));
  const near=(a,b,tol=1e-6)=>assert.ok(Math.abs(a-b)<tol,`P17 ${a} != ${b}`),nums=s=>s.match(/-?\d*\.?\d+(?:e[-+]?\d+)?/gi).map(Number);
  const verify=async(h,t,step)=>{
    const s=await state(),J=1/12+h*h,w2=h/J,w=Math.sqrt(9.8*w2),Le=h===0?Infinity:J/h,T=h===0?Infinity:2*Math.PI/w,wa=Math.sqrt(9.8*1.5),Ta=2*Math.PI/wa;
    const theta=step===0?25:step===3?5*Math.cos(w*t):5,thetaA=5*Math.cos(wa*t),rad=theta*Math.PI/180;
    const expected={h,t,J,w2,w,Le,T,Ta,theta,thetaA,rad,arm:h*Math.sin(rad),torque:-h*Math.sin(rad)};
    for(const [k,v] of Object.entries(expected))if(!Number.isFinite(v))assert.equal(s[k],v);else near(s[k],v);
    const [cx,cy]=[183+270*h*Math.sin(rad),215+270*h*Math.cos(rad)];
    const r=nums(await get('rod').getAttribute('transform'));near(r[0],183);near(r[1],215);near(r[2],-theta);
    near(nums(await get('body').getAttribute('transform'))[1],-270*(.5-h));
    const f=nums(await get('gravity').getAttribute('d'));near(f[0],cx,.001);near(f[1],cy,.001);near(f[2],cx,.001);near(f[3]-cy,85,.001);
    if(h>0){const arm=nums(await get('lever').getAttribute('d'));near(arm[0],183);near(arm[2],cx,.001);near(arm[2]-183,270*s.arm,.001)}else assert.equal(await get('lever').getAttribute('d'),'');
    near(Number(await get('plot-dot').getAttribute('cx')),455+704*h,.001);near(Number(await get('plot-dot').getAttribute('cy')),447-163.5*w2,.001);
    const curve=nums(await get('frequency-curve').getAttribute('d'));for(const i of [0,60,104,120,180]){const q=i/360;near(curve[2*i],455+704*q,.001);near(curve[2*i+1],447-163.5*q/(1/12+q*q),.001)}
    if(step===3){
      near(nums(await get('rod-a').getAttribute('transform'))[2],-thetaA,.001);near(nums(await get('rod-b').getAttribute('transform'))[2],-theta,.001);near(nums(await get('body-b').getAttribute('transform'))[1],-270*(.5-h),.001);
      for(const [id,l] of [['a',2/3],['b',Le]])if(Number.isFinite(l)&&l<=1.08){assert.equal(await get('effective-'+id).getAttribute('visibility'),'visible');const d=nums(await get('eq-'+id).getAttribute('d'));near(Math.hypot(d[2]-d[0],d[3]-d[1]),270*l,.001)}else assert.equal(await get('effective-'+id).getAttribute('visibility'),'hidden');
    }else assert.equal(await get('effective-a').getAttribute('visibility'),'hidden');
    return s;
  };
  const gotoStep=async n=>{await page.keyboard.press(n>Number(await slide.getAttribute('data-step'))?'ArrowRight':'ArrowLeft');await page.locator(`#mk-6-1-17.present[data-step="${n}"]`).waitFor()};
  const capture=async n=>{
    const layout=await slide.evaluate(el=>{const r=el.getBoundingClientRect(),scale=r.width/1600,story=el.querySelector('.vph-story'),foot=el.querySelector('.vph-foot'),lab=el.querySelector('.vph-lab'),head=story.querySelector('div:not([hidden]) h2');const rows=[...el.querySelectorAll('.vph-control,.vph-read')].filter(x=>x.getClientRects().length).map(row=>[...row.children].filter(x=>x.getClientRects().length).map(x=>x.getBoundingClientRect()));const labels=[...el.querySelectorAll('.vph-figure text')].filter(x=>getComputedStyle(x).visibility==='visible').map(x=>{const b=x.getBBox();return [b.x,b.y,b.x+b.width,b.y+b.height]});return {footRight:(foot.getBoundingClientRect().right-lab.getBoundingClientRect().left)/scale,labels,gap:(foot.getBoundingClientRect().top-story.getBoundingClientRect().bottom)/scale,bottom:(lab.getBoundingClientRect().bottom-r.bottom)/scale,head:parseFloat(getComputedStyle(head).fontSize),paragraphs:[...story.querySelectorAll('p')].filter(x=>x.getClientRects().length).map(x=>parseFloat(getComputedStyle(x).fontSize)),formulas:[...story.querySelectorAll('.katex')].filter(x=>x.getClientRects().length).map(x=>(x.getBoundingClientRect().right-story.getBoundingClientRect().right)/scale),rowGaps:rows.flatMap(row=>row.slice(1).map((x,i)=>(x.left-row[i].right)/scale)),rowRight:rows.flatMap(row=>row.map(x=>(x.right-lab.getBoundingClientRect().right)/scale))}});
    assert.ok(layout.footRight<-10,`P17 footer crosses lab ${layout.footRight}`);assert.ok(layout.labels.every(b=>b[0]>=-1&&b[1]>=-1&&b[2]<=855&&b[3]<=559),`P17 SVG label outside figure ${JSON.stringify(layout.labels)}`);assert.ok(layout.gap>=8,`${mode} ${viewport.width} P17 ${n} story/footer gap ${layout.gap}`);assert.ok(layout.bottom<-15,`P17 lab bottom ${layout.bottom}`);assert.equal(layout.head,44);assert.ok(layout.paragraphs.every(x=>x>=40));assert.ok(layout.formulas.every(x=>x<=1),`P17 formula overflow ${layout.formulas}`);assert.ok(layout.rowGaps.every(x=>x>=1)&&layout.rowRight.every(x=>x<=1),`P17 controls overflow ${layout.rowGaps},${layout.rowRight}`);assert.equal(await slide.locator('.katex-error').count(),0);
    if(shots)await slide.screenshot({path:`${shots}/${mode}-${viewport.width}-p17-${n}.png`});
  };
  const set=async(id,v)=>get(id).evaluate((el,v)=>{el.value=String(v);el.dispatchEvent(new Event('input',{bubbles:true}))},v);
  await verify(.5,0,0);await capture(0);
  for(const q of [0,1,10,17,30]){await set('h-slider',q);await verify(q/60,0,0);if(q===0||q===10)await capture('torque-'+q)}
  await gotoStep(1);await verify(.5,0,1);await capture(1);await slide.locator('[data-pivot="0"]').click();await verify(0,0,1);assert.match(await get('T-read').textContent(),/无回复/);await capture('neutral');await slide.locator('[data-pivot="30"]').click();
  await gotoStep(2);const a=await verify(.5,0,2);near(a.Le,2/3);await capture(2);await slide.locator('[data-pivot="10"]').click();const b=await verify(1/6,0,2);near(b.T,a.T);near(b.Le,a.Le);await capture('equal');await set('h-slider',17);const peak=await verify(17/60,0,2);assert.ok(peak.w2>1.73&&peak.w2<Math.sqrt(3));await set('h-slider',0);await verify(0,0,2);assert.match(await get('Le-read').textContent(),/不定义/);await capture('le-zero');
  await gotoStep(3);await verify(1/6,0,3);await capture(3);
  for(const t of [.4,.819,1.639,2.8,3.3]){await set('time-slider',1000*t);const s=await verify(1/6,t,3);near(s.theta,s.thetaA);if(t===.819)await capture('equal-half')}
  await set('h-slider',0);await set('time-slider',1100);const z=await verify(0,1.1,3);near(z.theta,5);assert.match(await get('Tb').textContent(),/无周期/);await capture('neutral-motion');
  await set('h-slider',1);await set('time-slider',500);await verify(1/60,.5,3);await capture('long-length');await slide.locator('[data-pivot="10"]').click();await verify(1/6,0,3);
  await get('play').click();await page.waitForFunction(()=>Number(document.getElementById('mk-6-1-17').dataset.t)>.03);await get('play').click();const paused=await state();await page.waitForTimeout(100);assert.deepEqual(await state(),paused);
  await gotoStep(2);await verify(1/6,0,2);await gotoStep(1);await verify(1/6,0,1);await gotoStep(0);await verify(.5,0,0);await gotoStep(1);await gotoStep(2);await gotoStep(3);await get('play').click();await page.waitForFunction(()=>Number(document.getElementById('mk-6-1-17').dataset.t)>.03);await gotoStep(2);await gotoStep(1);await gotoStep(0);await page.keyboard.press('ArrowLeft');await page.locator('#mk-6-1-16.present').waitFor();const stopped=await page.evaluate(()=>document.getElementById('mk-6-1-17').dataset.t);await page.waitForTimeout(100);assert.equal(await page.evaluate(()=>document.getElementById('mk-6-1-17').dataset.t),stopped);
  console.log(`${mode} ${viewport.width} P17: parallel axis, torque geometry, frequency peak, equivalent 2L/3 rods, centre neutral, shared clock passed`);
}

async function checkP18(page,mode,viewport){
  for(const pageNo of ['16','17']){
    const old=page.locator('#mk-6-1-'+pageNo+'.present');await old.waitFor();const prev=Number(await old.getAttribute('data-step'));
    for(let n=prev+1;n<=3;n++){await page.keyboard.press('ArrowRight');await page.locator(`#mk-6-1-${pageNo}.present[data-step="${n}"]`).waitFor()}
    await page.keyboard.press('ArrowRight');
  }
  const slide=page.locator('#mk-6-1-18.present');await slide.waitFor();await page.evaluate(()=>document.fonts.ready);
  const get=id=>slide.locator('#vhe-'+id);
  const state=()=>slide.evaluate(el=>Object.fromEntries(Object.entries(el.dataset).map(([k,v])=>[k,Number(v)])));
  const near=(a,b,tol=1e-6)=>assert.ok(Math.abs(a-b)<tol,`P18 ${a} != ${b}`),nums=s=>s.match(/-?\d*\.?\d+(?:e[-+]?\d+)?/gi).map(Number);
  const verify=async(h,y,t,step)=>{
    const s=await state(),m=20000*h,k=196000,w=Math.sqrt(9.8/h),T=2*Math.PI/w,z=step===0?0:step===3?.25*Math.cos(w*t):y,draft=h+z;
    const expected={h,y:z,t,draft,V:20*draft,delta:20*z,m,k,w,T,mg:m*9.8,Fb:196000*draft,Fy:-196000*z};
    for(const [key,v] of Object.entries(expected))near(s[key],v,1e-5);
    near(s.mg-s.Fb,s.Fy,1e-5);assert.ok(s.draft>0&&s.draft<2);assert.ok(s.mg>0&&s.Fb>0);
    const eq=270+120*h,bottom=270+120*draft,top=bottom-240,P=270+120*z;
    // Check actual SVG group translation, not a same-ID gradient or a decorative trace.
    assert.equal(await get('hull').count(),1);assert.equal(await get('hull').evaluate(el=>el.tagName.toLowerCase()),'g');
    near(nums(await get('hull').getAttribute('transform'))[1],top,.001);near(Number(await get('submerged').getAttribute('height')),bottom-270,.001);near(Number(await get('P').getAttribute('cy')),P,.001);
    near(Number(await get('delta').getAttribute('height')),Math.abs(bottom-eq),.001);near(Number(await get('delta').getAttribute('y')),Math.min(bottom,eq),.001);
    near(nums(await get('equilibrium').getAttribute('d'))[1],eq,.001);near(nums(await get('draft-dim').getAttribute('d'))[5],bottom,.001);
    for(const [id,F] of [['b-arrow',-s.Fb],['g-arrow',s.mg],['net-arrow',s.Fy]]){
      const d=await get(id).getAttribute('d');if(Math.abs(F)<1e-6)assert.equal(d,'');else{const n=nums(d);near(n[1],310);near(n[2]-310,.32*F/1000,.001)}
    }
    assert.equal(await get('net-zero').getAttribute('visibility'),step<2&&Math.abs(s.Fy)<1e-6?'visible':'hidden');
    near(Number(await get('force-dot').getAttribute('cx')),675+540*z,.001);near(Number(await get('force-dot').getAttribute('cy')),266-3*s.Fy/1000,.001);
    if(step===3){near(Number(await get('time-dot').getAttribute('cx')),540+54*t,.001);near(Number(await get('time-dot').getAttribute('cy')),266-600*z,.001);const points=nums(await get('time-curve').getAttribute('d'));for(const i of [0,60,120,180,240]){const q=5*i/240;near(points[2*i],540+54*q,.001);near(points[2*i+1],266-600*.25*Math.cos(w*q),.001)}}
    return s;
  };
  const gotoStep=async n=>{await page.keyboard.press(n>Number(await slide.getAttribute('data-step'))?'ArrowRight':'ArrowLeft');await page.locator(`#mk-6-1-18.present[data-step="${n}"]`).waitFor()};
  const capture=async n=>{
    const layout=await slide.evaluate(el=>{const r=el.getBoundingClientRect(),scale=r.width/1600,story=el.querySelector('.vhe-story'),foot=el.querySelector('.vhe-foot'),lab=el.querySelector('.vhe-lab'),head=story.querySelector('div:not([hidden]) h2');const rows=[...el.querySelectorAll('.vhe-control,.vhe-read')].filter(x=>x.getClientRects().length).map(row=>[...row.children].filter(x=>x.getClientRects().length).map(x=>x.getBoundingClientRect()));const labels=[...el.querySelectorAll('.vhe-figure text')].filter(x=>getComputedStyle(x).visibility==='visible').map(x=>{const b=x.getBBox();return [b.x,b.y,b.x+b.width,b.y+b.height]});return {footRight:(foot.getBoundingClientRect().right-lab.getBoundingClientRect().left)/scale,labels,gap:(foot.getBoundingClientRect().top-story.getBoundingClientRect().bottom)/scale,bottom:(lab.getBoundingClientRect().bottom-r.bottom)/scale,head:parseFloat(getComputedStyle(head).fontSize),paragraphs:[...story.querySelectorAll('p')].filter(x=>x.getClientRects().length).map(x=>parseFloat(getComputedStyle(x).fontSize)),formulas:[...story.querySelectorAll('.katex')].filter(x=>x.getClientRects().length).map(x=>(x.getBoundingClientRect().right-story.getBoundingClientRect().right)/scale),rowGaps:rows.flatMap(row=>row.slice(1).map((x,i)=>(x.left-row[i].right)/scale)),rowRight:rows.flatMap(row=>row.map(x=>(x.right-lab.getBoundingClientRect().right)/scale))}});
    assert.ok(layout.footRight<-10,`P18 footer crosses lab ${layout.footRight}`);assert.ok(layout.labels.every(b=>b[0]>=-1&&b[1]>=-1&&b[2]<=855&&b[3]<=559),`P18 SVG label outside figure ${JSON.stringify(layout.labels)}`);assert.ok(layout.gap>=8,`${mode} ${viewport.width} P18 ${n} story/footer gap ${layout.gap}`);assert.ok(layout.bottom<-15,`P18 lab bottom ${layout.bottom}`);assert.equal(layout.head,44);assert.ok(layout.paragraphs.every(x=>x>=40));assert.ok(layout.formulas.every(x=>x<=1),`P18 formula overflow ${layout.formulas}`);assert.ok(layout.rowGaps.every(x=>x>=1)&&layout.rowRight.every(x=>x<=1),`P18 controls overflow ${layout.rowGaps},${layout.rowRight}`);assert.equal(await slide.locator('.katex-error').count(),0);
    if(shots)await slide.screenshot({path:`${shots}/${mode}-${viewport.width}-p18-${n}.png`});
  };
  const set=async(id,v)=>get(id).evaluate((el,v)=>{el.value=String(v);el.dispatchEvent(new Event('input',{bubbles:true}))},v);
  await verify(1,0,0,0);await capture(0);for(const h of [.6,1.4,1]){await set('h-slider',100*h);const s=await verify(h,0,0,0);near(s.mg,s.Fb);if(h!==1)await capture('balance-'+h)}
  await gotoStep(1);await verify(1,.2,0,1);await capture(1);
  for(const h of [.6,1.4,1]){await set('h-slider',100*h);for(const y of [-.25,0,.25,.2]){await set('y-slider',100*y);await verify(h,y,0,1);if(h===.6&&y===-.25)await capture('rise');if(h===1.4&&y===.25)await capture('sink');if(h===1&&y===0)await capture('net-zero')}}
  await gotoStep(2);const a=await verify(1,.2,0,2);await capture(2);await set('h-slider',60);const b=await verify(.6,.2,0,2);near(a.Fy,b.Fy);near(a.k,b.k);assert.ok(b.T<a.T);await set('y-slider',-25);await verify(.6,-.25,0,2);await capture('positive-force');await set('h-slider',100);await set('y-slider',20);
  await gotoStep(3);await verify(1,.25,0,3);await capture(3);
  for(const h of [.6,1.4,1]){await set('h-slider',100*h);const s=await verify(h,.25,0,3);for(const t of [s.T/4,s.T/2,s.T,5]){const q=Math.round(t*1000)/1000;await set('time-slider',q*1000);await verify(h,0,q,3)}if(h!==1)await capture('time-'+h)}
  await get('reset').click();await verify(1,0,0,3);await get('play').click();await page.waitForFunction(()=>Number(document.getElementById('mk-6-1-18').dataset.t)>.03);await get('play').click();const paused=await state();await page.waitForTimeout(100);assert.deepEqual(await state(),paused);
  await gotoStep(2);await verify(1,.2,0,2);await gotoStep(1);await verify(1,.2,0,1);await gotoStep(0);await verify(1,0,0,0);await gotoStep(1);await gotoStep(2);await gotoStep(3);await get('play').click();await page.waitForFunction(()=>Number(document.getElementById('mk-6-1-18').dataset.t)>.03);await gotoStep(2);await gotoStep(1);await gotoStep(0);await page.keyboard.press('ArrowLeft');await page.locator('#mk-6-1-17.present').waitFor();const stopped=await page.evaluate(()=>document.getElementById('mk-6-1-18').dataset.t);await page.waitForTimeout(100);assert.equal(await page.evaluate(()=>document.getElementById('mk-6-1-18').dataset.t),stopped);
  console.log(`${mode} ${viewport.width} P18: fixed waterline and hull geometry, positive buoyancy/weight, signed volume and net force, fixed stiffness, draft-dependent period and shared clock passed`);
}

async function checkP19(page,mode,viewport){
  for(const pageNo of ['17','18']){
    const old=page.locator('#mk-6-1-'+pageNo+'.present');await old.waitFor();const prev=Number(await old.getAttribute('data-step'));
    for(let n=prev+1;n<=3;n++){await page.keyboard.press('ArrowRight');await page.locator(`#mk-6-1-${pageNo}.present[data-step="${n}"]`).waitFor()}
    await page.keyboard.press('ArrowRight');
  }
  const slide=page.locator('#mk-6-1-19.present');await slide.waitFor();await page.evaluate(()=>document.fonts.ready);
  const get=id=>slide.locator('#vbm-'+id),state=()=>slide.evaluate(el=>Object.fromEntries(Object.entries(el.dataset).map(([k,v])=>[k,Number(v)])));
  const near=(a,b,tol=1e-6)=>assert.ok(Math.abs(a-b)<tol,`P19 ${a} != ${b}`),nums=s=>s.match(/-?\d*\.?\d+(?:e[-+]?\d+)?/gi).map(Number);
  const verify=async(alpha,n,f,direction)=>{
    const s=await state(),R=Math.sin(alpha*Math.PI/180),half=Math.cos(alpha*Math.PI/180),w=Math.sqrt(9.8/R),T=2*Math.PI/w,tn=n*T/2,h=n*n*Math.PI*Math.PI*R/2,t=f*tn,u=t/T,theta=direction*4*Math.sin(2*Math.PI*u),thetaRad=theta*Math.PI/180,z=R*Math.cos(thetaRad),x=R*Math.sin(thetaRad),fall=.5*9.8*t*t;
    const expected={alpha,n,f,direction,R,half,w,T,tn,h,t,u,theta,thetaRad,z,x,fall,remaining:Math.max(0,h-fall)};
    for(const [k,v] of Object.entries(expected))near(s[k],v,1e-5);
    near(Math.hypot(s.half,s.z,s.x),1);near(Math.hypot(s.z,s.x),R);near(.5*9.8*tn*tn,h);
    const al=210-140*half,ar=210+140*half,az=85+140*z,sx=638+140*x;
    for(const [id,p] of [['string-l',al],['string-r',ar]]){const d=nums(await get(id).getAttribute('d'));near(d[0],p,.001);near(d[1],85);near(d[2],210);near(d[3],az,.001)}
    assert.ok(az+19<=226,'P19 geometry must clear captions at all parameter extremes');
    near(Number(await get('front-A').getAttribute('cy')),az,.001);near(Number(await get('side-A').getAttribute('cx')),sx,.001);near(Number(await get('side-A').getAttribute('cy')),az,.001);
    const rope=nums(await get('side-rope').getAttribute('d'));near(Math.hypot(rope[2]-638,rope[3]-85),140*R,.001);
    near(Number(await get('B').getAttribute('cy')),330+183*f*f,.001);near(Number(await get('dot').getAttribute('cx')),410+402*f,.001);near(Number(await get('dot').getAttribute('cy')),430-66*theta/4,.001);
    const curve=nums(await get('curve').getAttribute('d'));for(const i of [0,60,120,180,240]){const q=i/240;near(curve[2*i],410+402*q,.001);near(curve[2*i+1],430-66*direction*Math.sin(Math.PI*n*q),.001)}
    assert.equal(await get('tick-labels').locator('text').count(),n+1);
    if(f===1){near(s.remaining,0);near(s.theta,0);near(s.x,0)}
    return s;
  };
  const gotoStep=async n=>{await page.keyboard.press(n>Number(await slide.getAttribute('data-step'))?'ArrowRight':'ArrowLeft');await page.locator(`#mk-6-1-19.present[data-step="${n}"]`).waitFor()};
  const capture=async n=>{
    const layout=await slide.evaluate(el=>{const r=el.getBoundingClientRect(),scale=r.width/1600,story=el.querySelector('.vbm-story'),foot=el.querySelector('.vbm-foot'),lab=el.querySelector('.vbm-lab'),head=story.querySelector('div:not([hidden]) h2');const rows=[...el.querySelectorAll('.vbm-control,.vbm-read')].filter(x=>x.getClientRects().length).map(row=>[...row.children].filter(x=>x.getClientRects().length).map(x=>x.getBoundingClientRect()));const labels=[...el.querySelectorAll('.vbm-figure text')].filter(x=>getComputedStyle(x).visibility==='visible').map(x=>{const b=x.getBBox();return [b.x,b.y,b.x+b.width,b.y+b.height]});return {footRight:(foot.getBoundingClientRect().right-lab.getBoundingClientRect().left)/scale,labels,gap:(foot.getBoundingClientRect().top-story.getBoundingClientRect().bottom)/scale,bottom:(lab.getBoundingClientRect().bottom-r.bottom)/scale,head:parseFloat(getComputedStyle(head).fontSize),paragraphs:[...story.querySelectorAll('p')].filter(x=>x.getClientRects().length).map(x=>parseFloat(getComputedStyle(x).fontSize)),formulas:[...story.querySelectorAll('.katex')].filter(x=>x.getClientRects().length).map(x=>(x.getBoundingClientRect().right-story.getBoundingClientRect().right)/scale),rowGaps:rows.flatMap(row=>row.slice(1).map((x,i)=>(x.left-row[i].right)/scale)),rowRight:rows.flatMap(row=>row.map(x=>(x.right-lab.getBoundingClientRect().right)/scale))}});
    assert.ok(layout.footRight<-10,`P19 footer crosses lab ${layout.footRight}`);assert.ok(layout.labels.every(b=>b[0]>=-1&&b[1]>=-1&&b[2]<=855&&b[3]<=559),`P19 SVG label outside figure ${JSON.stringify(layout.labels)}`);assert.ok(layout.gap>=8,`${mode} ${viewport.width} P19 ${n} story/footer gap ${layout.gap}`);assert.ok(layout.bottom<-15,`P19 lab bottom ${layout.bottom}`);assert.equal(layout.head,44);assert.ok(layout.paragraphs.every(x=>x>=40));assert.ok(layout.formulas.every(x=>x<=1),`P19 formula overflow ${layout.formulas}`);assert.ok(layout.rowGaps.every(x=>x>=1)&&layout.rowRight.every(x=>x<=1),`P19 controls overflow ${layout.rowGaps},${layout.rowRight}`);assert.equal(await slide.locator('.katex-error').count(),0);
    if(shots)await slide.screenshot({path:`${shots}/${mode}-${viewport.width}-p19-${n}.png`});
  };
  const set=async(id,v)=>get(id).evaluate((el,v)=>{el.value=String(v);el.dispatchEvent(new Event('input',{bubbles:true}))},v);
  await verify(45,1,0,1);await capture(0);for(const a of [30,60,45]){await set('alpha-slider',a);await verify(a,1,0,1);if(a!==45)await capture('geometry-'+a)}
  await gotoStep(1);await verify(45,1,0,1);await capture(1);
  await gotoStep(2);const a=await verify(45,1,1,1);assert.match(await get('note').textContent(),/相遇/);await capture(2);
  await slide.locator('[data-cross="2"]').click();const b=await verify(45,2,1,1);near(b.h,4*a.h);await set('time-slider',500);const early=await verify(45,2,.5,1);near(early.theta,0);assert.ok(early.remaining>0);await capture('earlier-crossing');
  await slide.locator('[data-cross="3"]').click();const c=await verify(45,3,1,1);near(c.h,9*a.h);await capture('n3');for(const q of [1/3,2/3]){const f=Math.round(q*1000)/1000;await set('time-slider',1000*f);const s=await verify(45,3,f,1);assert.ok(Math.abs(s.theta)<.03&&s.remaining>0)}
  await set('alpha-slider',30);await verify(30,3,Math.round(2/3*1000)/1000,1);await set('alpha-slider',60);await verify(60,3,Math.round(2/3*1000)/1000,1);await set('alpha-slider',45);await slide.locator('[data-cross="1"]').click();await verify(45,1,1,1);
  await gotoStep(3);await verify(45,1,0,1);await capture(3);await set('time-slider',500);const pos=await verify(45,1,.5,1);near(pos.theta,4);await capture('positive');await get('direction').click();await verify(45,1,0,-1);await set('time-slider',500);const neg=await verify(45,1,.5,-1);near(neg.theta,-4);await capture('negative');
  await get('reset').click();await verify(45,1,0,-1);await get('play').click();await page.waitForFunction(()=>Number(document.getElementById('mk-6-1-19').dataset.f)>.03);await get('play').click();const paused=await state();await page.waitForTimeout(100);assert.deepEqual(await state(),paused);
  await gotoStep(2);await verify(45,1,1,-1);await gotoStep(1);await verify(45,1,0,1);await gotoStep(0);await verify(45,1,0,1);await gotoStep(1);await gotoStep(2);await gotoStep(3);await get('play').click();await page.waitForFunction(()=>Number(document.getElementById('mk-6-1-19').dataset.f)>.03);await gotoStep(2);await gotoStep(1);await gotoStep(0);await page.keyboard.press('ArrowLeft');await page.locator('#mk-6-1-18.present').waitFor();const stopped=await page.evaluate(()=>document.getElementById('mk-6-1-19').dataset.f);await page.waitForTimeout(100);assert.equal(await page.evaluate(()=>document.getElementById('mk-6-1-19').dataset.f),stopped);
  console.log(`${mode} ${viewport.width} P19: equal-string 3D projections, effective radius, n² collision heights, prior crossings, signed initial phase and shared clock passed`);
}

async function checkP20(page,mode,viewport){
  for(const pageNo of ['18','19']){
    const prior=page.locator('#mk-6-1-'+pageNo+'.present');await prior.waitFor();const n=Number(await prior.getAttribute('data-step'));
    for(let i=n+1;i<=3;i++){await page.keyboard.press('ArrowRight');await page.locator(`#mk-6-1-${pageNo}.present[data-step="${i}"]`).waitFor()}
    await page.keyboard.press('ArrowRight');
  }
  const slide=page.locator('#mk-6-1-20.present');await slide.waitFor();await page.evaluate(()=>document.fonts.ready);
  assert.equal(await page.locator('[id^=ven-]').evaluateAll(els=>new Set(els.map(el=>el.id)).size===els.length),true);
  const get=id=>slide.locator('#ven-'+id),state=()=>page.locator('#mk-6-1-20').evaluate(el=>Object.fromEntries(Object.entries(el.dataset).map(([k,v])=>[k,Number(v)])));
  const near=(a,b,tol=1e-6)=>assert.ok(Math.abs(a-b)<tol,`P20 ${a} != ${b}`),nums=s=>s.match(/-?\d*\.?\d+(?:e[-+]?\d+)?/gi).map(Number);
  const verify=async(A,u)=>{
    const s=await state(),k=20,m=1,w=Math.sqrt(k/m),T=2*Math.PI/w,theta=2*Math.PI*u,x=A*Math.cos(theta),v=-A*w*Math.sin(theta),Ep=.5*k*x*x,Ek=.5*m*v*v,E=.5*k*A*A;
    const expected={A,u,theta,x,v,Ep,Ek,E,T,t:u*T,k,m,w};
    for(const [key,z] of Object.entries(expected))near(s[key],z,1e-6);
    near(s.Ek+s.Ep,s.E);near(s.Ep/E,Math.cos(theta)**2);near(s.Ek/E,Math.sin(theta)**2);
    near(nums(await get('mass').getAttribute('transform'))[0],435+820*x,.001);
    near(Number(await get('probe').getAttribute('cx')),435+820*x,.001);
    for(const [id,energy] of [['potential-bar',Ep],['kinetic-bar',Ek]])near(Number(await get(id).getAttribute('width')),705*energy/.4,.001);
    near(Number(await get('kinetic-bar').getAttribute('x')),95+705*Ep/.4,.001);near(Number(await get('budget-end').getAttribute('x1')),95+705*E/.4,.001);
    for(const [id,z] of [['potential-dot',Ep],['kinetic-dot',Ek]]){near(Number(await get(id).getAttribute('cx')),95+705*u,.001);near(Number(await get(id).getAttribute('cy')),545-202*z/.4,.001)}
    near(Number(await get('position-dot').getAttribute('cy')),444-101*x/.2,.001);
    const total=nums(await get('total-line').getAttribute('d'));near(total[1],545-202*E/.4,.001);
    for(const [id,fn] of [['potential-curve',q=>E*Math.cos(2*Math.PI*q)**2],['kinetic-curve',q=>E*Math.sin(2*Math.PI*q)**2]]){
      const coords=nums(await get(id).getAttribute('d'));
      for(const i of [0,30,60,120,180,240]){near(coords[2*i],95+705*i/240,.001);near(coords[2*i+1],545-202*fn(i/240)/.4,.001)}
    }
    return s;
  };
  const gotoStep=async n=>{await page.keyboard.press(n>Number(await slide.getAttribute('data-step'))?'ArrowRight':'ArrowLeft');await page.locator(`#mk-6-1-20.present[data-step="${n}"]`).waitFor()};
  const capture=async n=>{
    const layout=await slide.evaluate(el=>{const r=el.getBoundingClientRect(),scale=r.width/1600,story=el.querySelector('.ven-story'),foot=el.querySelector('.ven-foot'),lab=el.querySelector('.ven-lab'),head=story.querySelector('div:not([hidden]) h2');const rows=[...el.querySelectorAll('.ven-control,.ven-read')].filter(x=>x.getClientRects().length).map(row=>[...row.children].filter(x=>x.getClientRects().length).map(x=>x.getBoundingClientRect()));const labels=[...el.querySelectorAll('.ven-figure text')].filter(x=>getComputedStyle(x).visibility==='visible').map(x=>{const b=x.getBBox(),m=el.querySelector('.ven-figure').getScreenCTM().inverse().multiply(x.getScreenCTM()),q=[new DOMPoint(b.x,b.y).matrixTransform(m),new DOMPoint(b.x+b.width,b.y+b.height).matrixTransform(m)];return[q[0].x,q[0].y,q[1].x,q[1].y]});return {labels,gap:(foot.getBoundingClientRect().top-story.getBoundingClientRect().bottom)/scale,bottom:(lab.getBoundingClientRect().bottom-r.bottom)/scale,head:parseFloat(getComputedStyle(head).fontSize),paragraphs:[...story.querySelectorAll('p')].filter(x=>x.getClientRects().length).map(x=>parseFloat(getComputedStyle(x).fontSize)),formulas:[...story.querySelectorAll('.katex')].filter(x=>x.getClientRects().length).map(x=>(x.getBoundingClientRect().right-story.getBoundingClientRect().right)/scale),rowGaps:rows.flatMap(row=>row.slice(1).map((x,i)=>(x.left-row[i].right)/scale)),rowRight:rows.flatMap(row=>row.map(x=>(x.right-lab.getBoundingClientRect().right)/scale))}});
    assert.ok(layout.labels.every(b=>b[0]>=-1&&b[1]>=-1&&b[2]<=855&&b[3]<=607),`P20 SVG label outside figure ${JSON.stringify(layout.labels)}`);assert.ok(layout.gap>=8,`${mode} ${viewport.width} P20 ${n} story/footer gap ${layout.gap}`);assert.ok(layout.bottom<-15,`P20 lab bottom ${layout.bottom}`);assert.equal(layout.head,44);assert.ok(layout.paragraphs.every(x=>x>=40));assert.ok(layout.formulas.every(x=>x<=1),`P20 formula overflow ${layout.formulas}`);assert.ok(layout.rowGaps.every(x=>x>=1)&&layout.rowRight.every(x=>x<=1),`P20 controls overflow ${layout.rowGaps},${layout.rowRight}`);assert.equal(await slide.locator('.katex-error').count(),0);
    if(shots)await slide.screenshot({path:`${shots}/${mode}-${viewport.width}-p20-${n}.png`});
  };
  const seek=async q=>{await get('time').evaluate((el,q)=>{el.value=String(q*1000);el.dispatchEvent(new Event('input',{bubbles:true}))},q)};
  await verify(.2,0);assert.equal(await get('energy-graph').getAttribute('visibility'),'hidden');await capture(0);
  await seek(.25);let s=await verify(.2,.25);near(s.Ek,s.E);near(s.Ep,0);await capture('equilibrium');
  await gotoStep(1);s=await verify(.2,.125);near(s.Ep,s.Ek);assert.equal(await get('total').getAttribute('visibility'),'hidden');await capture(1);
  for(const q of [0,.125,.25,.375,.5,.625,.75,.875,1]){await seek(q);await verify(.2,q)}
  await gotoStep(2);await verify(.2,.25);assert.equal(await get('total').getAttribute('visibility'),'visible');await capture(2);
  await seek(.125);const a=await verify(.2,.125);await seek(.625);const b=await verify(.2,.625);near(a.Ep,b.Ep);near(a.Ek,b.Ek);near(a.x,-b.x);near(a.v,-b.v);await capture('half-period');
  await gotoStep(3);const large=await verify(.2,0);assert.equal(await get('period').getAttribute('visibility'),'visible');await capture(3);
  await slide.locator('[data-energy-amp=".1"]').click();const small=await verify(.1,0);near(large.E,4*small.E);near(large.T,small.T);await capture('small');
  await seek(.25);await verify(.1,.25);await capture('small-kinetic');await seek(.125);s=await verify(.1,.125);near(s.Ep,s.Ek);
  await get('reset').click();await verify(.1,0);await get('play').click();await page.waitForFunction(()=>Number(document.getElementById('mk-6-1-20').dataset.u)>.03);await get('play').click();const paused=await state();await page.waitForTimeout(100);assert.deepEqual(await state(),paused);
  for(const i of [2,1,0]){await gotoStep(i);await verify(.2,[0,.125,.25][i]);}
  await gotoStep(1);await gotoStep(2);await gotoStep(3);await get('play').click();await page.waitForFunction(()=>Number(document.getElementById('mk-6-1-20').dataset.u)>.03);await gotoStep(2);await gotoStep(1);await gotoStep(0);await page.keyboard.press('ArrowLeft');await page.locator('#mk-6-1-19.present').waitFor();const stopped=await state();await page.waitForTimeout(100);assert.deepEqual(await state(),stopped);
  console.log(`${mode} ${viewport.width} P20: energy invariance, fixed physical scales, complementary curves, half-period and amplitude-squared relation passed`);
}

async function checkP21(page,mode,viewport){
  for(const pageNo of ['19','20']){
    const prior=page.locator('#mk-6-1-'+pageNo+'.present');await prior.waitFor();const n=Number(await prior.getAttribute('data-step'));
    for(let i=n+1;i<=3;i++){await page.keyboard.press('ArrowRight');await page.locator(`#mk-6-1-${pageNo}.present[data-step="${i}"]`).waitFor()}
    await page.keyboard.press('ArrowRight');
  }
  const slide=page.locator('#mk-6-1-21.present');await slide.waitFor();await page.evaluate(()=>document.fonts.ready);
  assert.equal(await page.locator('[id^=vavg-]').evaluateAll(els=>new Set(els.map(el=>el.id)).size===els.length),true);
  const get=id=>slide.locator('#vavg-'+id),state=()=>page.locator('#mk-6-1-21').evaluate(el=>Object.fromEntries(Object.entries(el.dataset).map(([k,v])=>[k,Number(v)])));
  const near=(a,b,tol=1e-6)=>assert.ok(Math.abs(a-b)<tol,`P21 ${a} != ${b}`),nums=s=>s.match(/-?\d*\.?\d+(?:e[-+]?\d+)?/gi).map(Number),x=u=>100+470*u,yP=e=>240-150*e/.4,yK=e=>453-150*e/.4;
  const ep=u=>.4*Math.cos(2*Math.PI*u)**2,ek=u=>.4*Math.sin(2*Math.PI*u)**2;
  const avg=(fn,a,b)=>{let sum=0;const n=1000;for(let i=0;i<=n;i++)sum+=(i===0||i===n?1:i%2?4:2)*fn(a+(b-a)*i/n);return sum/(3*n)};
  const verify=async(start,duration)=>{
    const s=await state(),end=start+duration,T=2*Math.PI/Math.sqrt(20),dt=duration*T,E=.4,avgP=avg(ep,start,end),avgK=avg(ek,start,end),Ip=avgP*dt,Ik=avgK*dt;
    for(const [key,z] of Object.entries({start,duration,end,dt,Ip,Ik,avgP,avgK,E,T,m:1,k:20,A:.2,w:Math.sqrt(20)}))near(s[key],z);
    near(s.Ip+s.Ik,E*dt);near(s.avgP+s.avgK,E);
    near(Number(await get('window').getAttribute('x')),x(start),.001);near(Number(await get('window').getAttribute('width')),470*duration,.001);
    for(const [id,y,z,base,fn] of [['p',yP,avgP,240,ep],['k',yK,avgK,453,ek]]){
      const rect=get('rect-'+id);
      near(Number(await rect.getAttribute('x')),x(start),.001);near(Number(await rect.getAttribute('width')),470*duration,.001);near(Number(await rect.getAttribute('y')),y(z),.001);near(Number(await rect.getAttribute('height')),base-y(z),.001);
      const curve=nums(await get('area-'+id).getAttribute('d'));for(const i of [0,60,120,180,240]){const u=start+duration*i/240;near(curve[i*2],x(u),.001);near(curve[i*2+1],y(fn(u)),.001)}
      near(curve[482],x(end),.001);near(curve[483],base,.001);near(curve[484],x(start),.001);
      const mean=nums(await get('mean-'+id).getAttribute('d'));near(mean[0],x(start),.001);near(mean[1],y(z),.001);near(mean[2],x(end),.001);
    }
    return s;
  };
  const gotoStep=async n=>{await page.keyboard.press(n>Number(await slide.getAttribute('data-step'))?'ArrowRight':'ArrowLeft');await page.locator(`#mk-6-1-21.present[data-step="${n}"]`).waitFor()};
  const seek=async q=>{await get('start').evaluate((el,q)=>{el.value=String(Math.round(q*1000));el.dispatchEvent(new Event('input',{bubbles:true}))},q)};
  const capture=async n=>{
    const layout=await slide.evaluate(el=>{const r=el.getBoundingClientRect(),scale=r.width/1600,story=el.querySelector('.vavg-story'),foot=el.querySelector('.vavg-foot'),lab=el.querySelector('.vavg-lab'),head=story.querySelector('div:not([hidden]) h2');const rows=[...el.querySelectorAll('.vavg-control,.vavg-read')].filter(x=>x.getClientRects().length).map(row=>[...row.children].filter(x=>x.getClientRects().length).map(x=>x.getBoundingClientRect()));const labels=[...el.querySelectorAll('.vavg-figure text')].filter(x=>getComputedStyle(x).visibility==='visible').map(x=>{const b=x.getBBox();return[b.x,b.y,b.x+b.width,b.y+b.height]});return {labels,gap:(foot.getBoundingClientRect().top-story.getBoundingClientRect().bottom)/scale,bottom:(lab.getBoundingClientRect().bottom-r.bottom)/scale,head:parseFloat(getComputedStyle(head).fontSize),paragraphs:[...story.querySelectorAll('p')].filter(x=>x.getClientRects().length).map(x=>parseFloat(getComputedStyle(x).fontSize)),formulas:[...story.querySelectorAll('.katex')].filter(x=>x.getClientRects().length).map(x=>(x.getBoundingClientRect().right-story.getBoundingClientRect().right)/scale),rowGaps:rows.flatMap(row=>row.slice(1).map((x,i)=>(x.left-row[i].right)/scale)),rowRight:rows.flatMap(row=>row.map(x=>(x.right-lab.getBoundingClientRect().right)/scale))}});
    assert.ok(layout.labels.every(b=>b[0]>=-1&&b[1]>=-1&&b[2]<=855&&b[3]<=556),`P21 SVG label outside figure ${JSON.stringify(layout.labels)}`);assert.ok(layout.gap>=8,`${mode} ${viewport.width} P21 ${n} story/footer gap ${layout.gap}`);assert.ok(layout.bottom<-15,`P21 lab bottom ${layout.bottom}`);assert.equal(layout.head,44);assert.ok(layout.paragraphs.every(x=>x>=40));assert.ok(layout.formulas.every(x=>x<=1),`P21 formula overflow ${layout.formulas}`);assert.ok(layout.rowGaps.every(x=>x>=1)&&layout.rowRight.every(x=>x<=1),`P21 controls overflow ${layout.rowGaps},${layout.rowRight}`);assert.equal(await slide.locator('.katex-error').count(),0);
    if(shots)await slide.screenshot({path:`${shots}/${mode}-${viewport.width}-p21-${n}.png`});
  };
  let s=await verify(0,.125);near(s.avgP,.4*(.5+1/Math.PI));near(s.avgK,.4*(.5-1/Math.PI));assert.equal(await get('mean-guides').getAttribute('visibility'),'hidden');await capture(0);
  await seek(.25);s=await verify(.25,.125);assert.ok(s.avgK>s.avgP);await capture('reversed-short');
  await gotoStep(1);s=await verify(0,.125);assert.equal(await get('mean-guides').getAttribute('visibility'),'visible');await capture(1);
  for(const start of [.062,.125,.375,.5]){await seek(start);await verify(start,.125)}
  await slide.locator('[data-avg-length=".5"]').click();s=await verify(.5,.5);near(s.avgP,.2);near(s.avgK,.2);
  await gotoStep(2);await verify(0,1);assert.equal(await get('shift').getAttribute('visibility'),'visible');assert.equal(await slide.locator('[data-avg-length=".125"]').isVisible(),false);await capture(2);
  for(const start of [.062,.125,.333,.5]){await seek(start);s=await verify(start,1);near(s.avgP,.2);near(s.avgK,.2)}await capture('full-extreme');
  await slide.locator('[data-avg-length=".5"]').click();for(const start of [0,.125,.25,.5]){await seek(start);s=await verify(start,.5);near(s.avgP,.2);near(s.avgK,.2)}
  await gotoStep(3);await verify(.125,.5);assert.equal(await get('total').isVisible(),true);await capture(3);
  await slide.locator('[data-avg-length=".125"]').click();await seek(0);s=await verify(0,.125);assert.ok(s.avgP>s.avgK);await capture('short');await seek(.5);await verify(.5,.125);await capture('short-extreme');
  await get('reset').click();await verify(0,.125);await get('play').click();await page.waitForFunction(()=>Number(document.getElementById('mk-6-1-21').dataset.start)>.03);await get('play').click();const paused=await state();await page.waitForTimeout(100);assert.deepEqual(await state(),paused);
  for(const i of [2,1,0]){await gotoStep(i);await verify(0,i===2?1:.125)}
  await gotoStep(1);await gotoStep(2);await gotoStep(3);await get('play').click();await page.waitForFunction(()=>Number(document.getElementById('mk-6-1-21').dataset.start)>.15);await gotoStep(2);await gotoStep(1);await gotoStep(0);await page.keyboard.press('ArrowLeft');await page.locator('#mk-6-1-20.present').waitFor();const stopped=await state();await page.waitForTimeout(100);assert.deepEqual(await state(),stopped);
  console.log(`${mode} ${viewport.width} P21: independent Simpson integral, area/mean rectangle geometry, partial/full windows, shift and scan passed`);
}

async function checkP22(page,mode,viewport){
  for(const pageNo of ['20','21']){
    const prior=page.locator('#mk-6-1-'+pageNo+'.present');await prior.waitFor();const n=Number(await prior.getAttribute('data-step'));
    for(let i=n+1;i<=3;i++){await page.keyboard.press('ArrowRight');await page.locator(`#mk-6-1-${pageNo}.present[data-step="${i}"]`).waitFor()}
    await page.keyboard.press('ArrowRight');
  }
  const slide=page.locator('#mk-6-1-22.present');await slide.waitFor();await page.evaluate(()=>document.fonts.ready);
  assert.equal(await page.locator('[id^=vposen-]').evaluateAll(els=>new Set(els.map(el=>el.id)).size===els.length),true);
  const get=id=>slide.locator('#vposen-'+id),state=()=>page.locator('#mk-6-1-22').evaluate(el=>Object.fromEntries(Object.entries(el.dataset).map(([k,v])=>[k,Number(v)])));
  const near=(a,b,tol=1e-6)=>assert.ok(Math.abs(a-b)<tol,`P22 ${a} != ${b}`),nums=s=>s.match(/-?\d*\.?\d+(?:e[-+]?\d+)?/gi).map(Number);
  const E=5,k=2*2/.02**2,A=100*Math.sqrt(2*E/k),equal=A/Math.sqrt(2),X=q=>452.5+88.125*q,Y=e=>380-35*e;
  const verify=async x=>{
    const s=await state(),Ep=.5*k*(x/100)**2,Ek=E-Ep,px=X(x),py=Y(Ep);
    for(const [key,z] of Object.entries({x,A,equal,Ep,Ek,E,k,u:x/A}))near(s[key],z);
    near(s.Ep+s.Ek,E);assert.ok(s.Ep>=0&&s.Ek>=0);
    for(const id of ['potential-dot','top-dot','position-dot'])near(Number(await get(id).getAttribute('cx')),px,.001);
    near(Number(await get('potential-dot').getAttribute('cy')),py,.001);near(Number(await get('top-dot').getAttribute('cy')),Y(E),.001);
    near(nums(await get('mass').getAttribute('transform'))[0],px,.001);
    const a=nums(await get('potential-segment').getAttribute('d')),b=nums(await get('kinetic-segment').getAttribute('d'));
    near(a[0],px,.001);near(a[1],380);near(a[2],py,.001);near(b[0],px,.001);near(b[1],py,.001);near(b[2],Y(E),.001);
    assert.equal(await get('potential-segment').getAttribute('visibility'),Ep>1e-9?'visible':'hidden');assert.equal(await get('kinetic-segment').getAttribute('visibility'),Ek>1e-9?'visible':'hidden');
    near(Number(await get('turn-l').getAttribute('cx')),X(-A),.001);near(Number(await get('turn-r').getAttribute('cx')),X(A),.001);
    for(const [id,q] of [['equal-l',-equal],['equal-r',equal]]){near(Number(await get(id).getAttribute('cx')),X(q),.001);near(Number(await get(id).getAttribute('cy')),Y(E/2),.001)}
    const curve=nums(await get('curve').getAttribute('d'));for(const i of [0,80,160,240,320]){const q=-4+8*i/320;near(curve[2*i],X(q),.001);near(curve[2*i+1],Y(.5*q*q),.001)}
    return s;
  };
  const gotoStep=async n=>{await page.keyboard.press(n>Number(await slide.getAttribute('data-step'))?'ArrowRight':'ArrowLeft');await page.locator(`#mk-6-1-22.present[data-step="${n}"]`).waitFor()};
  const seek=async q=>{await get('position').evaluate((el,q)=>{el.value=String(q);el.dispatchEvent(new Event('input',{bubbles:true}))},q)};
  const choice=async id=>{await slide.locator(`[data-energy-position="${id}"]:visible`).click()};
  const capture=async n=>{
    const layout=await slide.evaluate(el=>{const r=el.getBoundingClientRect(),scale=r.width/1600,story=el.querySelector('.vposen-story'),foot=el.querySelector('.vposen-foot'),lab=el.querySelector('.vposen-lab'),head=story.querySelector('div:not([hidden]) h2');const rows=[...el.querySelectorAll('.vposen-control,.vposen-read')].filter(x=>x.getClientRects().length).map(row=>[...row.children].filter(x=>x.getClientRects().length).map(x=>x.getBoundingClientRect()));const labels=[...el.querySelectorAll('.vposen-figure text')].filter(x=>getComputedStyle(x).visibility==='visible').map(x=>{const b=x.getBBox(),m=el.querySelector('.vposen-figure').getScreenCTM().inverse().multiply(x.getScreenCTM()),q=[new DOMPoint(b.x,b.y).matrixTransform(m),new DOMPoint(b.x+b.width,b.y+b.height).matrixTransform(m)];return[q[0].x,q[0].y,q[1].x,q[1].y]});return {labels,gap:(foot.getBoundingClientRect().top-story.getBoundingClientRect().bottom)/scale,bottom:(lab.getBoundingClientRect().bottom-r.bottom)/scale,head:parseFloat(getComputedStyle(head).fontSize),paragraphs:[...story.querySelectorAll('p')].filter(x=>x.getClientRects().length).map(x=>parseFloat(getComputedStyle(x).fontSize)),formulas:[...story.querySelectorAll('.katex')].filter(x=>x.getClientRects().length).map(x=>(x.getBoundingClientRect().right-story.getBoundingClientRect().right)/scale),rowGaps:rows.flatMap(row=>row.slice(1).map((x,i)=>(x.left-row[i].right)/scale)),rowRight:rows.flatMap(row=>row.map(x=>(x.right-lab.getBoundingClientRect().right)/scale))}});
    assert.ok(layout.labels.every(b=>b[0]>=-1&&b[1]>=-1&&b[2]<=855&&b[3]<=571),`P22 SVG label outside figure ${JSON.stringify(layout.labels)}`);assert.ok(layout.gap>=8,`${mode} ${viewport.width} P22 ${n} story/footer gap ${layout.gap}`);assert.ok(layout.bottom<-15,`P22 lab bottom ${layout.bottom}`);assert.equal(layout.head,44);assert.ok(layout.paragraphs.every(x=>x>=40));assert.ok(layout.formulas.every(x=>x<=1),`P22 formula overflow ${layout.formulas}`);assert.ok(layout.rowGaps.every(x=>x>=1)&&layout.rowRight.every(x=>x<=1),`P22 controls overflow ${layout.rowGaps},${layout.rowRight}`);assert.equal(await slide.locator('.katex-error').count(),0);
    if(shots)await slide.screenshot({path:`${shots}/${mode}-${viewport.width}-p22-${n}.png`});
  };
  let s=await verify(2);near(s.Ep,2);near(s.Ek,3);assert.equal(await get('landscape').getAttribute('visibility'),'hidden');await capture(0);
  await gotoStep(1);s=await verify(0);near(s.Ek,5);assert.equal(await get('landscape').getAttribute('visibility'),'visible');await capture(1);
  for(const q of [-1000,-650,-250,0,250,650,1000]){await seek(q);await verify(A*q/1000)}
  await gotoStep(2);s=await verify(-A);near(s.Ep,5);near(s.Ek,0);await capture(2);
  await choice('neg2');const neg=await verify(-2);near(neg.Ep,2);await capture('mirror');await choice('pos2');const pos=await verify(2);near(neg.Ep,pos.Ep);near(neg.Ek,pos.Ek);await capture('mirror-positive');
  await choice('posA');s=await verify(A);near(s.Ep,5);near(s.Ek,0);await capture('right-turn');
  await gotoStep(3);s=await verify(equal);near(s.Ep,s.Ek);assert.equal(await get('equal-guides-group').getAttribute('visibility'),'visible');await capture(3);
  await choice('negE');s=await verify(-equal);near(s.Ep,2.5);near(s.Ek,2.5);await capture('neg-equal');await choice('0');s=await verify(0);near(s.Ek,5);await choice('posE');await verify(equal);
  for(const i of [2,1,0]){await gotoStep(i);await verify([2,0,-A][i])}
  await gotoStep(1);await gotoStep(2);await gotoStep(3);await gotoStep(2);await gotoStep(1);await gotoStep(0);await page.keyboard.press('ArrowLeft');await page.locator('#mk-6-1-21.present').waitFor();
  console.log(`${mode} ${viewport.width} P22: known energy, true energy parabola, turning points, mirror and equal-energy positions passed`);
}

async function checkP23(page,mode,viewport){
  for(const pageNo of ['21','22']){
    const prior=page.locator('#mk-6-1-'+pageNo+'.present');await prior.waitFor();const n=Number(await prior.getAttribute('data-step'));
    for(let i=n+1;i<=3;i++){await page.keyboard.press('ArrowRight');await page.locator(`#mk-6-1-${pageNo}.present[data-step="${i}"]`).waitFor()}
    await page.keyboard.press('ArrowRight');
  }
  const slide=page.locator('#mk-6-1-23.present');await slide.waitFor();await page.evaluate(()=>document.fonts.ready);
  assert.equal(await page.locator('[id^=vengraph-]').evaluateAll(els=>new Set(els.map(el=>el.id)).size===els.length),true);
  const get=id=>slide.locator('#vengraph-'+id),state=()=>page.locator('#mk-6-1-23').evaluate(el=>Object.fromEntries(Object.entries(el.dataset).map(([k,v])=>[k,Number(v)])));
  const near=(a,b,tol=1e-6)=>assert.ok(Math.abs(a-b)<tol,`P23 ${a} != ${b}`),nums=s=>s.match(/-?\d*\.?\d+(?:e[-+]?\d+)?/gi).map(Number),X=q=>182.5+330*q,Y=x=>206-120*x;
  const clean=z=>Math.abs(z)<1e-10?0:z;
  const value=(m,u)=>{const theta=2*Math.PI*u;return {x:clean(m===1?-Math.cos(theta):Math.sin(theta)),v:clean(m===1?Math.sin(theta):Math.cos(theta))}};
  const verify=async(m,u)=>{
    const s=await state(),{x,v}=value(m,u),Ep=x*x,Ek=v*v,trend=clean(x*v);
    for(const [key,z] of Object.entries({mode:m,u,x,v,Ep,Ek,trend}))near(s[key],z);
    near(s.Ep+s.Ek,1);
    near(Number(await get('probe').getAttribute('cx')),X(u),.001);near(Number(await get('probe').getAttribute('cy')),Y(x),.001);
    const tangent=nums(await get('tangent').getAttribute('d')),d=.12,dy=120*2*Math.PI*v*d;
    near(tangent[0],X(u-d),.001);near(tangent[1],Y(x)+dy,.001);near(tangent[2],X(u+d),.001);near(tangent[3],Y(x)-dy,.001);
    near(Number(await get('potential-bar').getAttribute('width')),345*Ep,.001);near(Number(await get('kinetic-bar').getAttribute('width')),345*Ek,.001);
    const sign=z=>z===0?' = 0':z>0?' > 0':' < 0';
    assert.equal(await get('x-sign').textContent(),'x'+sign(x));assert.equal(await get('v-sign').textContent(),'v'+sign(v));
    const curve=nums(await get(m===1?'curve-one':'curve-two').getAttribute('d')),a=m===1?-.25:0,b=1.9;for(const i of [0,80,160,240,320]){const t=a+(b-a)*i/320;near(curve[2*i],X(t),.001);near(curve[2*i+1],Y(value(m,t).x),.001)}
    return s;
  };
  const gotoStep=async n=>{await page.keyboard.press(n>Number(await slide.getAttribute('data-step'))?'ArrowRight':'ArrowLeft');await page.locator(`#mk-6-1-23.present[data-step="${n}"]`).waitFor()};
  const seek=async q=>{await get('time').evaluate((el,q)=>{el.value=String(Math.round(q*1000));el.dispatchEvent(new Event('input',{bubbles:true}))},q)};
  const choice=async id=>{await slide.locator(`[data-energy-graph-point="${id}"]:visible`).click()};
  const capture=async n=>{
    const layout=await slide.evaluate(el=>{const r=el.getBoundingClientRect(),scale=r.width/1600,story=el.querySelector('.vengraph-story'),foot=el.querySelector('.vengraph-foot'),lab=el.querySelector('.vengraph-lab'),head=story.querySelector('div:not([hidden]) h2');const rows=[...el.querySelectorAll('.vengraph-control')].filter(x=>x.getClientRects().length).map(row=>[...row.children].filter(x=>x.getClientRects().length).map(x=>x.getBoundingClientRect()));const labels=[...el.querySelectorAll('.vengraph-figure text')].filter(x=>getComputedStyle(x).visibility==='visible').map(x=>{const b=x.getBBox();return[b.x,b.y,b.x+b.width,b.y+b.height]});return {labels,gap:(foot.getBoundingClientRect().top-story.getBoundingClientRect().bottom)/scale,bottom:(lab.getBoundingClientRect().bottom-r.bottom)/scale,head:parseFloat(getComputedStyle(head).fontSize),paragraphs:[...story.querySelectorAll('p')].filter(x=>x.getClientRects().length).map(x=>parseFloat(getComputedStyle(x).fontSize)),formulas:[...story.querySelectorAll('.katex')].filter(x=>x.getClientRects().length).map(x=>(x.getBoundingClientRect().right-story.getBoundingClientRect().right)/scale),rowGaps:rows.flatMap(row=>row.slice(1).map((x,i)=>(x.left-row[i].right)/scale)),rowRight:rows.flatMap(row=>row.map(x=>(x.right-lab.getBoundingClientRect().right)/scale))}});
    assert.ok(layout.labels.every(b=>b[0]>=-1&&b[1]>=-1&&b[2]<=855&&b[3]<=581),`P23 SVG label outside figure ${JSON.stringify(layout.labels)}`);assert.ok(layout.gap>=8,`${mode} ${viewport.width} P23 ${n} story/footer gap ${layout.gap}`);assert.ok(layout.bottom<-15,`P23 lab bottom ${layout.bottom}`);assert.equal(layout.head,44);assert.ok(layout.paragraphs.every(x=>x>=40));assert.ok(layout.formulas.every(x=>x<=1),`P23 formula overflow ${layout.formulas}`);assert.ok(layout.rowGaps.every(x=>x>=1)&&layout.rowRight.every(x=>x<=1),`P23 controls overflow ${layout.rowGaps},${layout.rowRight}`);assert.equal(await slide.locator('.katex-error').count(),0);
    if(shots)await slide.screenshot({path:`${shots}/${mode}-${viewport.width}-p23-${n}.png`});
  };
  let s=await verify(1,.25);assert.equal(await get('answers').getAttribute('visibility'),'hidden');await capture(0);
  await choice('2');s=await verify(1,.5);near(s.Ep,1);near(s.Ek,0);
  await gotoStep(1);await verify(1,.25);assert.equal(await get('answers').getAttribute('visibility'),'visible');await capture(1);
  for(const [i,t] of [[1,.25],[2,.5],[3,.75],[4,1],[5,1.25],[6,1.5]]){await choice(String(i));s=await verify(1,t);assert.equal(await get('p-result').textContent(),i%2?'零':'最大');assert.equal(await get('k-result').textContent(),i%2?'最大':'零');if(i===4)await capture('turn')}
  await seek(.125);s=await verify(1,.125);assert.equal(await get('p-result').textContent(),'介于零与最大');await capture('intermediate');
  await gotoStep(2);s=await verify(2,.38);assert.ok(s.x>0&&s.v<0);assert.equal(await get('answers').getAttribute('visibility'),'hidden');await capture(2);
  await choice('b');s=await verify(2,.61);assert.ok(s.x<0&&s.v<0);
  await gotoStep(3);await verify(2,.38);await capture(3);
  for(const [id,t,ps,ks] of [['a',.38,'减小 ↓','增大 ↑'],['b',.61,'增大 ↑','减小 ↓'],['c',.89,'减小 ↓','增大 ↑'],['d',1.11,'增大 ↑','减小 ↓']]){await choice(id);s=await verify(2,t);assert.equal(await get('p-result').textContent(),ps);assert.equal(await get('k-result').textContent(),ks);await capture('point-'+id)}
  for(const q of [0,.25,.5,.75,1,1.75]){await seek(q);s=await verify(2,q);near(s.trend,0);assert.equal(await get('p-result').textContent(),'变化率为零');assert.equal(await get('k-result').textContent(),'变化率为零')}await capture('zero-rate');
  for(const i of [2,1,0]){await gotoStep(i);await verify(i<2?1:2,i<2?.25:.38)}
  await gotoStep(1);await gotoStep(2);await gotoStep(3);await gotoStep(2);await gotoStep(1);await gotoStep(0);await page.keyboard.press('ArrowLeft');await page.locator('#mk-6-1-22.present').waitFor();
  console.log(`${mode} ${viewport.width} P23: original point categories, tangent geometry, all four energy trends and zero derivative passed`);
}

async function checkP24(page,mode,viewport){
  for(const pageNo of ['22','23']){
    const prior=page.locator('#mk-6-1-'+pageNo+'.present');await prior.waitFor();const n=Number(await prior.getAttribute('data-step'));
    for(let i=n+1;i<=3;i++){await page.keyboard.press('ArrowRight');await page.locator(`#mk-6-1-${pageNo}.present[data-step="${i}"]`).waitFor()}
    await page.keyboard.press('ArrowRight');
  }
  const slide=page.locator('#mk-6-1-24.present');await slide.waitFor();await page.evaluate(()=>document.fonts.ready);
  assert.equal(await page.locator('[id^=vcoef-]').evaluateAll(els=>new Set(els.map(el=>el.id)).size===els.length),true);
  const get=id=>slide.locator('#vcoef-'+id),state=()=>page.locator('#mk-6-1-24').evaluate(el=>Object.fromEntries(Object.entries(el.dataset).map(([k,v])=>[k,Number(v)])));
  const near=(a,b,tol=1e-6)=>assert.ok(Math.abs(a-b)<tol,`P24 ${a} != ${b}`),nums=s=>s.match(/-?\d*\.?\d+(?:e[-+]?\d+)?/gi).map(Number);
  const m=1,l=1,k=12,g=9.8,theta=5*Math.PI/180,L0=155/284,scale=284;
  const verify=async a=>{
    const C=m*l*l,Dg=m*g*l,Ds=2*k*a*a,D=Dg+Ds,w=Math.sqrt(D/C),nu=w/(2*Math.PI),T=1/nu,thetaDot=w*theta,dx=a*Math.sin(theta),dy=a*(1-Math.cos(theta)),h=l*(1-Math.cos(theta));
    const dL=Math.sqrt((L0+dx)**2+dy**2)-L0,dR=Math.sqrt((L0-dx)**2+dy**2)-L0,E=.5*D*theta**2,Ug=m*g*h,Us=.5*k*(dL*dL+dR*dR),s=await state();
    for(const [key,z] of Object.entries({a,m,l,k,g,theta,C,Dg,Ds,D,w,nu,T,thetaDot,dx,dy,h,dL,dR,E,Ug,Us}))near(s[key],z);
    near(.5*C*s.thetaDot**2,E);near(.5*D*theta**2,E);near((g/l+2*k*a*a/(m*l*l)),w*w);
    assert.ok(Math.abs((Ug+Us)/E-1)<.005,`P24 quadratic approximation 5° error ${(Ug+Us)/E-1}`);
    const ey=80+scale*a,ax=640+scale*dx,ay=ey-scale*dy,bx=640+scale*l*Math.sin(theta),by=364-scale*h;
    near(Number(await get('left-attach').getAttribute('cy')),ey,.001);near(Number(await get('right-attach').getAttribute('cx')),ax,.001);near(Number(await get('right-attach').getAttribute('cy')),ay,.001);
    near(Number(await get('right-bob').getAttribute('cx')),bx,.001);near(Number(await get('right-bob').getAttribute('cy')),by,.001);near(Math.hypot(bx-640,by-80),284,.001);
    const rod=nums(await get('right-rod').getAttribute('d'));near(rod[0],640);near(rod[1],80);near(rod[2],bx,.001);near(rod[3],by,.001);
    for(const [id,p] of [['left-spring-l',[65,ey,220,ey]],['left-spring-r',[220,ey,375,ey]],['right-spring-l',[485,ey,ax,ay]],['right-spring-r',[ax,ay,795,ey]]]){const coords=nums(await get(id).getAttribute('d'));for(const [i,v] of [[0,p[0]],[1,p[1]],[coords.length-2,p[2]],[coords.length-1,p[3]]])near(coords[i],v,.001)}
    near(Number(await get('dx-end').getAttribute('cx')),88+4*scale*dx,.001);near(Number(await get('lift-end').getAttribute('cy')),526-40*scale*h,.001);
    const Dmax=9.8+2*k*.8*.8;near(Number(await get('Dg-bar').getAttribute('width')),320*Dg/Dmax,.001);near(Number(await get('Ds-bar').getAttribute('width')),320*Ds/Dmax,.001);
    near(Number(await get('Ds-bar').getAttribute('x')),479+320*Dg/Dmax,.001);
    assert.equal(await get('freq-read').textContent(),`ν = ${nu.toFixed(3)} Hz`);return s;
  };
  const gotoStep=async n=>{await page.keyboard.press(n>Number(await slide.getAttribute('data-step'))?'ArrowRight':'ArrowLeft');await page.locator(`#mk-6-1-24.present[data-step="${n}"]`).waitFor()};
  const seek=async a=>{await get('a').evaluate((el,a)=>{el.value=String(Math.round(a*100));el.dispatchEvent(new Event('input',{bubbles:true}))},a)};
  const capture=async n=>{
    const layout=await slide.evaluate(el=>{const r=el.getBoundingClientRect(),scale=r.width/1600,story=el.querySelector('.vcoef-story'),foot=el.querySelector('.vcoef-foot'),lab=el.querySelector('.vcoef-lab'),head=story.querySelector('div:not([hidden]) h2');const rows=[...el.querySelectorAll('.vcoef-control,.vcoef-read')].filter(x=>x.getClientRects().length).map(row=>[...row.children].filter(x=>x.getClientRects().length).map(x=>x.getBoundingClientRect()));const labels=[...el.querySelectorAll('.vcoef-figure text')].filter(x=>getComputedStyle(x).visibility==='visible').map(x=>{const b=x.getBBox();return[b.x,b.y,b.x+b.width,b.y+b.height]});return {labels,gap:(foot.getBoundingClientRect().top-story.getBoundingClientRect().bottom)/scale,bottom:(lab.getBoundingClientRect().bottom-r.bottom)/scale,head:parseFloat(getComputedStyle(head).fontSize),paragraphs:[...story.querySelectorAll('p')].filter(x=>x.getClientRects().length).map(x=>parseFloat(getComputedStyle(x).fontSize)),formulas:[...story.querySelectorAll('.katex')].filter(x=>x.getClientRects().length).map(x=>(x.getBoundingClientRect().right-story.getBoundingClientRect().right)/scale),rowGaps:rows.flatMap(row=>row.slice(1).map((x,i)=>(x.left-row[i].right)/scale)),rowRight:rows.flatMap(row=>row.map(x=>(x.right-lab.getBoundingClientRect().right)/scale))}});
    assert.ok(layout.labels.every(b=>b[0]>=-1&&b[1]>=-1&&b[2]<=855&&b[3]<=591),`P24 SVG label outside figure ${JSON.stringify(layout.labels)}`);assert.ok(layout.gap>=8,`${mode} ${viewport.width} P24 ${n} story/footer gap ${layout.gap}`);assert.ok(layout.bottom<-15,`P24 lab bottom ${layout.bottom}`);assert.equal(layout.head,44);assert.ok(layout.paragraphs.every(x=>x>=40));assert.ok(layout.formulas.every(x=>x<=1),`P24 formula overflow ${layout.formulas}`);assert.ok(layout.rowGaps.every(x=>x>=1)&&layout.rowRight.every(x=>x<=1),`P24 controls overflow ${layout.rowGaps},${layout.rowRight}`);assert.equal(await slide.locator('.katex-error').count(),0);
    if(shots)await slide.screenshot({path:`${shots}/${mode}-${viewport.width}-p24-${n}.png`});
  };
  await verify(.5);assert.equal(await get('initial').getAttribute('visibility'),'visible');await capture(0);
  await seek(.2);await verify(.2);await capture('low-attach');await seek(.8);await verify(.8);await capture('high-attach');
  await gotoStep(1);await verify(.5);assert.equal(await get('velocity').getAttribute('visibility'),'visible');await capture(1);
  await gotoStep(2);await verify(.5);assert.equal(await get('geometry').getAttribute('visibility'),'visible');await capture(2);
  await seek(.2);await verify(.2);await capture('geometry-low');await seek(.8);await verify(.8);await capture('geometry-high');
  await gotoStep(3);await verify(.5);assert.equal(await get('coefficients').getAttribute('visibility'),'visible');await capture(3);
  let prev=0;for(const a of [.2,.3,.4,.5,.6,.7,.8]){await seek(a);const s=await verify(a);assert.ok(s.nu>prev);prev=s.nu;if(a===.2||a===.8)await capture(`frequency-${a}`)}
  for(const i of [2,1,0]){await gotoStep(i);await verify(.5)}
  await gotoStep(1);await gotoStep(2);await gotoStep(3);await gotoStep(2);await gotoStep(1);await gotoStep(0);await page.keyboard.press('ArrowLeft');await page.locator('#mk-6-1-23.present').waitFor();
  console.log(`${mode} ${viewport.width} P24: exact rod/spring geometry, small-angle energy and coefficient ratio, attachment lever and frequency passed`);
}

async function checkP25(page,mode,viewport){
  for(const pageNo of ['23','24']){
    const prior=page.locator('#mk-6-1-'+pageNo+'.present');await prior.waitFor();const n=Number(await prior.getAttribute('data-step'));
    for(let i=n+1;i<=3;i++){await page.keyboard.press('ArrowRight');await page.locator(`#mk-6-1-${pageNo}.present[data-step="${i}"]`).waitFor()}
    await page.keyboard.press('ArrowRight');
  }
  const slide=page.locator('#mk-6-1-25.present');await slide.waitFor();await page.evaluate(()=>document.fonts.ready);
  assert.equal(await page.locator('[id^=vstick-]').evaluateAll(els=>new Set(els.map(el=>el.id)).size===els.length),true);
  const get=id=>slide.locator('#vstick-'+id),state=()=>page.locator('#mk-6-1-25').evaluate(el=>Object.fromEntries(Object.entries(el.dataset).map(([k,v])=>[k,Number(v)])));
  const near=(a,b,tol=1e-6)=>assert.ok(Math.abs(a-b)<tol,`P25 ${a} != ${b}`),nums=s=>s.match(/-?\d*\.?\d+(?:e[-+]?\d+)?/gi).map(Number),clean=z=>Math.abs(z)<1e-10?0:z;
  const m=1,M=2,k=12,g=9.8,v0=.5,w=Math.sqrt(k/(m+M)),A=v0/w,T=2*Math.PI/w,muMin=v0*w/g,E=.5*(m+M)*v0*v0;
  const verify=async(u,mu)=>{
    const theta=2*Math.PI*u,x=clean(A*Math.sin(theta)),v=clean(v0*Math.cos(theta)),acc=clean(-w*w*x),f=m*acc,limit=mu*m*g,need=m*v0*w,KA=.5*m*v*v,KB=.5*M*v*v,Ek=KA+KB,Ep=.5*k*x*x,safe=mu>=muMin-1e-10?1:0,instant=Math.abs(f)<=limit+1e-10?1:0,s=await state();
    for(const [key,z] of Object.entries({u,mu,m,M,k,g,v0,w,A,T,x,v,acc,f,limit,need,muMin,KA,KB,Ek,Ep,E,safe,instant}))near(s[key],z);
    near(s.Ep+s.Ek,E);near((m+M)*acc,-k*x);near(f,m*acc);near(s.need/m/g,muMin);
    const px=445+600*x;
    near(nums(await get('blocks').getAttribute('transform'))[0],px,.001);near(Number(await get('body-probe').getAttribute('cx')),px,.001);
    const spring=nums(await get('spring').getAttribute('d'));near(spring[0],65);near(spring[1],192);near(spring.at(-1),px-66,.001);
    const vv=nums(await get('velocity').getAttribute('d')),ff=nums(await get('friction').getAttribute('d'));
    near(vv[0],px,.001);near(vv[2],130*v/v0,.001);near(ff[0],px,.001);near(ff[2],115*f,.001);
    assert.equal(await get('velocity').getAttribute('visibility'),Math.abs(v)>1e-9?'visible':'hidden');
    near(Number(await get('dot-x').getAttribute('cx')),100+700*u,.001);near(Number(await get('dot-x').getAttribute('cy')),402-72*x/A,.001);
    near(Number(await get('dot-f').getAttribute('cx')),100+700*u,.001);near(Number(await get('dot-f').getAttribute('cy')),485-80*Math.abs(f),.001);
    near(nums(await get('limit-line').getAttribute('d'))[1],485-80*limit,.001);
    if(safe)assert.equal(await get('excess').getAttribute('d'),'');else{const q0=Math.asin(limit/need)/(2*Math.PI),q1=.5-q0,p=nums(await get('excess').getAttribute('d'));near(p[0],100+700*q0,.001);near(p[1],485-80*limit,.001);near(p[244],100+700*q1,.001)}
    const pW=700*Ep/E,aW=700*KA/E,bW=700*KB/E;for(const [id,z] of [['potential-bar',pW],['top-bar',aW],['bottom-bar',bW]])near(Number(await get(id).getAttribute('width')),z,.001);
    near(Number(await get('top-bar').getAttribute('x')),100+pW,.001);near(Number(await get('bottom-bar').getAttribute('x')),100+pW+aW,.001);
    assert.equal(await get('play').isDisabled(),!safe);return s;
  };
  const gotoStep=async n=>{await page.keyboard.press(n>Number(await slide.getAttribute('data-step'))?'ArrowRight':'ArrowLeft');await page.locator(`#mk-6-1-25.present[data-step="${n}"]`).waitFor()};
  const seek=async q=>{await get('time').evaluate((el,q)=>{el.value=String(Math.round(q*1000));el.dispatchEvent(new Event('input',{bubbles:true}))},q)};
  const setMu=async a=>{await get('mu').evaluate((el,a)=>{el.value=String(Math.round(a*1000));el.dispatchEvent(new Event('input',{bubbles:true}))},a)};
  const capture=async n=>{
    const layout=await slide.evaluate(el=>{const r=el.getBoundingClientRect(),scale=r.width/1600,story=el.querySelector('.vstick-story'),foot=el.querySelector('.vstick-foot'),lab=el.querySelector('.vstick-lab'),head=story.querySelector('div:not([hidden]) h2');const rows=[...el.querySelectorAll('.vstick-control,.vstick-read')].filter(x=>x.getClientRects().length).map(row=>[...row.children].filter(x=>x.getClientRects().length).map(x=>x.getBoundingClientRect()));const labels=[...el.querySelectorAll('.vstick-figure text')].filter(x=>getComputedStyle(x).visibility==='visible').map(x=>{const b=x.getBBox(),m=el.querySelector('.vstick-figure').getScreenCTM().inverse().multiply(x.getScreenCTM()),q=[new DOMPoint(b.x,b.y).matrixTransform(m),new DOMPoint(b.x+b.width,b.y+b.height).matrixTransform(m)];return[q[0].x,q[0].y,q[1].x,q[1].y]});return {labels,gap:(foot.getBoundingClientRect().top-story.getBoundingClientRect().bottom)/scale,bottom:(lab.getBoundingClientRect().bottom-r.bottom)/scale,head:parseFloat(getComputedStyle(head).fontSize),paragraphs:[...story.querySelectorAll('p')].filter(x=>x.getClientRects().length).map(x=>parseFloat(getComputedStyle(x).fontSize)),formulas:[...story.querySelectorAll('.katex')].filter(x=>x.getClientRects().length).map(x=>(x.getBoundingClientRect().right-story.getBoundingClientRect().right)/scale),rowGaps:rows.flatMap(row=>row.slice(1).map((x,i)=>(x.left-row[i].right)/scale)),rowRight:rows.flatMap(row=>row.map(x=>(x.right-lab.getBoundingClientRect().right)/scale))}});
    assert.ok(layout.labels.every(b=>b[0]>=-1&&b[1]>=-1&&b[2]<=855&&b[3]<=556),`P25 SVG label outside figure ${JSON.stringify(layout.labels)}`);assert.ok(layout.gap>=8,`${mode} ${viewport.width} P25 ${n} story/footer gap ${layout.gap}`);assert.ok(layout.bottom<-15,`P25 lab bottom ${layout.bottom}`);assert.equal(layout.head,44);assert.ok(layout.paragraphs.every(x=>x>=40));assert.ok(layout.formulas.every(x=>x<=1),`P25 formula overflow ${layout.formulas}`);assert.ok(layout.rowGaps.every(x=>x>=1)&&layout.rowRight.every(x=>x<=1),`P25 controls overflow ${layout.rowGaps},${layout.rowRight}`);assert.equal(await slide.locator('.katex-error').count(),0);
    if(shots)await slide.screenshot({path:`${shots}/${mode}-${viewport.width}-p25-${n}.png`});
  };
  let s=await verify(0,.12);near(s.x,0);near(s.v,v0);assert.equal(await get('initial').getAttribute('visibility'),'visible');await capture(0);
  await gotoStep(1);await verify(0,.12);await capture(1);for(const q of [.125,.25,.5,.75,1]){await seek(q);await verify(q,.12)}
  await get('reset').click();await verify(0,.12);await get('play').click();await page.waitForFunction(()=>Number(document.getElementById('mk-6-1-25').dataset.u)>.03);await get('play').click();const paused=await state();await page.waitForTimeout(100);assert.deepEqual(await state(),paused);
  await gotoStep(2);s=await verify(.25,.12);near(s.f,-1);assert.equal(await get('force-graph').getAttribute('visibility'),'visible');await capture(2);
  await setMu(.05);s=await verify(.25,.05);assert.equal(s.safe,0);assert.equal(s.instant,0);assert.equal(await get('warning').getAttribute('visibility'),'visible');await capture('insufficient');
  await seek(0);s=await verify(0,.05);assert.equal(s.safe,0);assert.equal(s.instant,1);assert.ok(await get('play').isDisabled());await capture('instant-safe-cycle-fails');
  await setMu(.2);await verify(0,.2);await seek(.75);s=await verify(.75,.2);near(s.f,1);await capture('opposite');
  await get('critical').click();s=await verify(.75,muMin);near(s.limit,s.need);assert.equal(s.safe,1);await capture('critical');
  await gotoStep(3);s=await verify(.125,.12);near(s.Ek,s.Ep);near(s.KA/s.KB,m/M);await capture(3);
  await seek(0);s=await verify(0,.12);near(s.Ep,0);near(s.Ek,E);await capture('all-kinetic');
  await seek(.25);s=await verify(.25,.12);near(s.Ep,E);near(s.Ek,0);await capture('all-potential');
  for(const i of [2,1,0]){await gotoStep(i);await verify(i===2?.25:0,.12)}
  await gotoStep(1);await gotoStep(2);await gotoStep(3);await get('play').click();await page.waitForFunction(()=>Number(document.getElementById('mk-6-1-25').dataset.u)>.16);await gotoStep(2);await gotoStep(1);await gotoStep(0);await page.keyboard.press('ArrowLeft');await page.locator('#mk-6-1-24.present').waitFor();const stopped=await state();await page.waitForTimeout(100);assert.deepEqual(await state(),stopped);
  console.log(`${mode} ${viewport.width} P25: common SHM, static-friction peak/threshold, invalid no-slip gating and energy conservation passed`);
}

async function checkP26(page,mode,viewport){
  for(const pageNo of ['24','25']){
    const prior=page.locator('#mk-6-1-'+pageNo+'.present');await prior.waitFor();const n=Number(await prior.getAttribute('data-step'));
    for(let i=n+1;i<=3;i++){await page.keyboard.press('ArrowRight');await page.locator(`#mk-6-1-${pageNo}.present[data-step="${i}"]`).waitFor()}
    await page.keyboard.press('ArrowRight');
  }
  const slide=page.locator('#mk-6-1-26.present');await slide.waitFor();await page.evaluate(()=>document.fonts.ready);
  assert.equal(await page.locator('[id^=vroll-]').evaluateAll(els=>new Set(els.map(el=>el.id)).size===els.length),true);
  const get=id=>slide.locator('#vroll-'+id),state=()=>slide.evaluate(el=>Object.fromEntries(Object.entries(el.dataset).map(([k,v])=>[k,Number(v)])));
  const near=(a,b,tol=1e-6)=>assert.ok(Math.abs(a-b)<tol,`P26 ${a} != ${b}`),nums=s=>s.match(/-?\d*\.?\d+(?:e[-+]?\d+)?/gi).map(Number);
  const M=1,R=.15,k=8,A=.225,I=M*R*R,w=Math.sqrt(k/(M+I/R**2)),w0=Math.sqrt(k/M),T=2*Math.PI/w,T0=2*Math.PI/w0,E=.5*k*A*A;
  const verify=async(u)=>{
    const t=u*T,x=A*Math.cos(w*t),v=-A*w*Math.sin(w*t),a=-w*w*x,theta=x/R,rate=v/R,Kt=.5*M*v*v,Kr=.5*I*rate*rate,U=.5*k*x*x,x0=A*Math.cos(w0*t),s=await state();
    for(const [key,z] of Object.entries({M,R,k,A,I,w,w0,T,T0,E,u,t,x,v,a,theta,rate,Kt,Kr,U,x0,top:2*v,contact:0}))near(s[key],z);
    near(s.Kt+s.Kr+s.U,E);near(s.Kt,s.Kr);near(2*M*s.a,-k*s.x);near(T/T0,Math.SQRT2);
    const cx=475+500*x,tf=nums(await get('wheel').getAttribute('transform'));
    near(tf[0],cx,.001);near(tf[1],168,.001);near(tf[2],theta*180/Math.PI,.001);
    const rim=await get('wheel').evaluate(el=>{const svg=el.ownerSVGElement,point=new DOMPoint(0,75).matrixTransform(svg.getScreenCTM().inverse().multiply(el.getScreenCTM()));return [point.x,point.y]});
    near(rim[0],cx-75*Math.sin(theta),.001);near(rim[1],168+75*Math.cos(theta),.001);
    near(Number(await get('contact').getAttribute('cx')),cx,.001);near(Number(await get('contact').getAttribute('cy')),243,.001);
    near(Number(await get('position-dot').getAttribute('cx')),cx,.001);
    const spring=nums(await get('spring').getAttribute('d')),link=nums(await get('axle-link').getAttribute('d'));
    near(spring[0],65);near(spring[1],168);near(spring.at(-1),cx-75,.001);near(link[0],cx-75,.001);near(link.at(-1),cx,.001);
    const top=nums(await get('vtop').getAttribute('d')),center=nums(await get('vcenter').getAttribute('d'));near(top[0],cx,.001);near(top[2],140*v/(A*w),.001);near(center[2],70*v/(A*w),.001);
    near(Number(await get('dist-dot').getAttribute('cx')),cx,.001);near(Number(await get('arc-dot').getAttribute('cx')),475+500*R*theta,.001);
    const trace=nums(await get('trace').getAttribute('d'));near(trace[0],475-500*A+75*Math.sin(A/R),.001);near(trace[1],168+75*Math.cos(A/R),.001);near(trace[160],475,.001);near(trace[161],243,.001);
    for(const [id,z] of [['U',U],['Kt',Kt],['Kr',Kr]])near(Number(await get('bar-'+id).getAttribute('width')),490*z/E,.001);
    for(const [id,z] of [['hoop-dot',x],['mass-dot',x0]]){near(Number(await get(id).getAttribute('cx')),100+715*t/3.2,.001);near(Number(await get(id).getAttribute('cy')),445-65*z/A,.001)}
    return s;
  };
  const gotoStep=async n=>{await page.keyboard.press(n>Number(await slide.getAttribute('data-step'))?'ArrowRight':'ArrowLeft');await page.locator(`#mk-6-1-26.present[data-step="${n}"]`).waitFor()};
  const seek=async q=>{await get('time').evaluate((el,q)=>{el.value=String(Math.round(q*1000));el.dispatchEvent(new Event('input',{bubbles:true}))},q)};
  const capture=async n=>{
    const layout=await slide.evaluate(el=>{const r=el.getBoundingClientRect(),scale=r.width/1600,story=el.querySelector('.vroll-story'),foot=el.querySelector('.vroll-foot'),lab=el.querySelector('.vroll-lab'),head=story.querySelector('div:not([hidden]) h2');const rows=[...el.querySelectorAll('.vroll-control,.vroll-read')].filter(x=>x.getClientRects().length).map(row=>[...row.children].filter(x=>x.getClientRects().length).map(x=>x.getBoundingClientRect()));const labels=[...el.querySelectorAll('.vroll-figure text')].filter(x=>getComputedStyle(x).visibility==='visible').map(x=>{const b=x.getBBox(),m=el.querySelector('.vroll-figure').getScreenCTM().inverse().multiply(x.getScreenCTM()),q=[new DOMPoint(b.x,b.y).matrixTransform(m),new DOMPoint(b.x+b.width,b.y+b.height).matrixTransform(m)];return[q[0].x,q[0].y,q[1].x,q[1].y]});return {labels,gap:(foot.getBoundingClientRect().top-story.getBoundingClientRect().bottom)/scale,bottom:(lab.getBoundingClientRect().bottom-r.bottom)/scale,head:parseFloat(getComputedStyle(head).fontSize),paragraphs:[...story.querySelectorAll('p')].filter(x=>x.getClientRects().length).map(x=>parseFloat(getComputedStyle(x).fontSize)),formulas:[...story.querySelectorAll('.katex')].filter(x=>x.getClientRects().length).map(x=>(x.getBoundingClientRect().right-story.getBoundingClientRect().right)/scale),rowGaps:rows.flatMap(row=>row.slice(1).map((x,i)=>(x.left-row[i].right)/scale)),rowRight:rows.flatMap(row=>row.map(x=>(x.right-lab.getBoundingClientRect().right)/scale))}});
    assert.ok(layout.labels.every(b=>b[0]>=-1&&b[1]>=-1&&b[2]<=855&&b[3]<=556),`P26 SVG label outside figure ${JSON.stringify(layout.labels)}`);assert.ok(layout.gap>=24,`${mode} ${viewport.width} P26 ${n} story/footer gap ${layout.gap}`);assert.ok(layout.bottom<-15,`P26 lab bottom ${layout.bottom}`);assert.equal(layout.head,44);assert.ok(layout.paragraphs.every(x=>x>=40));assert.ok(layout.formulas.every(x=>x<=1),`P26 formula overflow ${layout.formulas}`);assert.ok(layout.rowGaps.every(x=>x>=1)&&layout.rowRight.every(x=>x<=1),`P26 controls overflow ${layout.rowGaps},${layout.rowRight}`);assert.equal(await slide.locator('.katex-error').count(),0);
    if(shots)await slide.screenshot({path:`${shots}/${mode}-${viewport.width}-p26-${n}.png`});
  };
  let s=await verify(0);near(s.U,E);near(s.Kt,0);assert.equal(await get('puzzle').getAttribute('visibility'),'visible');await capture(0);
  await gotoStep(1);s=await verify(.125);await capture(1);assert.equal(await get('contact-group').getAttribute('visibility'),'visible');
  for(const q of [0,.25,.5,.75,1]){await seek(q);s=await verify(q);assert.equal(await get('vtop').getAttribute('visibility'),Math.abs(s.v)>1e-9?'visible':'hidden');if(q===.75)await capture('rolling-right')}
  await get('reset').click();await verify(0);await get('play').click();await page.waitForFunction(()=>Number(document.getElementById('mk-6-1-26').dataset.u)>.04);await get('play').click();const paused=await state();await page.waitForTimeout(100);assert.deepEqual(await state(),paused);
  await gotoStep(2);s=await verify(.25);near(s.Kt,E/2);near(s.Kr,E/2);near(s.U,0);await capture(2);
  await seek(0);s=await verify(0);near(s.U,E);near(s.Kt,0);await capture('all-potential');
  await seek(.125);s=await verify(.125);near(s.U,E/2);near(s.Kt,E/4);near(s.Kr,E/4);await capture('energy-mixed');
  await gotoStep(3);s=await verify(.5);near(s.x,-A);assert.equal(await get('comparison').getAttribute('visibility'),'visible');await capture(3);
  await seek(.707);s=await verify(.707);assert.ok(s.x0>A*.999);assert.ok(s.x<0);await capture('point-period');
  await seek(1);s=await verify(1);near(s.x,A);assert.ok(s.x0<0);await capture('hoop-period');
  for(const i of [2,1,0]){await gotoStep(i);await verify([0,.125,.25,.5][i])}
  await gotoStep(1);await gotoStep(2);await gotoStep(3);await get('play').click();await page.waitForFunction(()=>Number(document.getElementById('mk-6-1-26').dataset.u)>.54);await gotoStep(2);await gotoStep(1);await gotoStep(0);await page.keyboard.press('ArrowLeft');await page.locator('#mk-6-1-25.present').waitFor();const stopped=await page.locator('#mk-6-1-26').evaluate(el=>el.dataset.u);await page.waitForTimeout(100);assert.equal(await page.locator('#mk-6-1-26').evaluate(el=>el.dataset.u),stopped);
  console.log(`${mode} ${viewport.width} P26: axle attachment, exact rolling geometry/velocity, three energy terms, same-time period comparison and reverse passed`);
}

async function checkP27(page,mode,viewport){
  for(const pageNo of ['25','26']){
    const prior=page.locator('#mk-6-1-'+pageNo+'.present');await prior.waitFor();const n=Number(await prior.getAttribute('data-step'));
    for(let i=n+1;i<=3;i++){await page.keyboard.press('ArrowRight');await page.locator(`#mk-6-1-${pageNo}.present[data-step="${i}"]`).waitFor()}
    await page.keyboard.press('ArrowRight');
  }
  const slide=page.locator('#mk-6-1-27.present');await slide.waitFor();await page.evaluate(()=>document.fonts.ready);
  assert.equal(await page.locator('[id^=vshadow-]').evaluateAll(els=>new Set(els.map(el=>el.id)).size===els.length),true);
  const get=id=>slide.locator('#vshadow-'+id),state=()=>slide.evaluate(el=>Object.fromEntries(Object.entries(el.dataset).map(([k,v])=>[k,Number(v)])));
  const near=(a,b,tol=1e-6)=>assert.ok(Math.abs(a-b)<tol,`P27 ${a} != ${b}`),nums=s=>s.match(/-?\d*\.?\d+(?:e[-+]?\d+)?/gi).map(Number),tau=2*Math.PI,def=Math.PI/3;
  const verify=async(u,phi=def)=>{
    const theta=phi+tau*u,x=Math.cos(theta),v=-Math.sin(theta),a=-x,s=await state();
    for(const [key,z] of Object.entries({u,phi,theta,x,v,a,turn:tau*u}))near(s[key],z);
    near(Math.cos(s.thetaMod),x);near(Math.sin(s.thetaMod),-v);assert.ok(s.thetaMod>=0&&s.thetaMod<tau);
    near(s.x*s.x+s.v*s.v,1);near(s.a,-s.x);
    const coords={x:[0,466,167],v:[Math.PI/2,537,336],a:[Math.PI,594,505]};
    for(const [id,[lead,row,center]] of Object.entries(coords)){
      const X=232+155*Math.cos(theta+lead),Y=243-155*Math.sin(theta+lead),vec=nums(await get('vector-'+id).getAttribute('d')),line=nums(await get('line-'+id).getAttribute('d')),graph=nums(await get('wave-'+id).getAttribute('d'));
      near(vec[0],232);near(vec[1],243);near(vec[2],X,.001);near(vec[3],Y,.001);near(Math.hypot(vec[2]-232,vec[3]-243),155,.001);
      near(line[0],X,.001);near(line[1],Y,.001);near(line.at(-1),row,.001);
      near(Number(await get('wave-dot-'+id).getAttribute('cx')),495+313*u,.001);near(Number(await get('wave-dot-'+id).getAttribute('cy')),center-50*s[id],.001);
      near(graph[0],495,.001);near(graph[1],center-50*Math.cos(phi+lead),.001);near(graph.at(-2),808,.001);near(graph.at(-1),center-50*Math.cos(phi+lead),.001);
      if(id==='x'){near(Number(await get('oscillator').getAttribute('x'))+13,232+155*x,.001);near(Number(await get('diameter-dot').getAttribute('cx')),232+155*x,.001)}else{near(Number(await get('dot-'+id).getAttribute('cx')),232+155*s[id],.001);near(nums(await get('bar-'+id).getAttribute('d')).at(-1),232+155*s[id],.001)}
    }
    return s;
  };
  const gotoStep=async n=>{await page.keyboard.press(n>Number(await slide.getAttribute('data-step'))?'ArrowRight':'ArrowLeft');await page.locator(`#mk-6-1-27.present[data-step="${n}"]`).waitFor()};
  const seek=async q=>{await get('time').evaluate((el,q)=>{el.value=String(Math.round(q*1200));el.dispatchEvent(new Event('input',{bubbles:true}))},q)};
  const capture=async n=>{
    const layout=await slide.evaluate(el=>{const r=el.getBoundingClientRect(),scale=r.width/1600,story=el.querySelector('.vshadow-story'),foot=el.querySelector('.vshadow-foot'),lab=el.querySelector('.vshadow-lab'),head=story.querySelector('div:not([hidden]) h2');const rows=[...el.querySelectorAll('.vshadow-control')].filter(x=>x.getClientRects().length).map(row=>[...row.children].filter(x=>x.getClientRects().length).map(x=>x.getBoundingClientRect()));const labels=[...el.querySelectorAll('.vshadow-figure text')].filter(x=>getComputedStyle(x).visibility==='visible').map(x=>{const b=x.getBBox(),m=el.querySelector('.vshadow-figure').getScreenCTM().inverse().multiply(x.getScreenCTM()),q=[new DOMPoint(b.x,b.y).matrixTransform(m),new DOMPoint(b.x+b.width,b.y+b.height).matrixTransform(m)];return[q[0].x,q[0].y,q[1].x,q[1].y]});return {labels,gap:(foot.getBoundingClientRect().top-story.getBoundingClientRect().bottom)/scale,bottom:(lab.getBoundingClientRect().bottom-r.bottom)/scale,head:parseFloat(getComputedStyle(head).fontSize),paragraphs:[...story.querySelectorAll('p')].filter(x=>x.getClientRects().length).map(x=>parseFloat(getComputedStyle(x).fontSize)),formulas:[...story.querySelectorAll('.katex')].filter(x=>x.getClientRects().length).map(x=>(x.getBoundingClientRect().right-story.getBoundingClientRect().right)/scale),rowGaps:rows.flatMap(row=>row.slice(1).map((x,i)=>(x.left-row[i].right)/scale)),rowRight:rows.flatMap(row=>row.map(x=>(x.right-lab.getBoundingClientRect().right)/scale))}});
    assert.ok(layout.labels.every(b=>b[0]>=-1&&b[1]>=-1&&b[2]<=855&&b[3]<=626),`P27 SVG label outside figure ${JSON.stringify(layout.labels.filter(b=>b[0]<-1||b[1]<-1||b[2]>855||b[3]>626))}`);assert.ok(layout.gap>=24,`${mode} ${viewport.width} P27 ${n} story/footer gap ${layout.gap}`);assert.ok(layout.bottom<-15,`P27 lab bottom ${layout.bottom}`);assert.equal(layout.head,44);assert.ok(layout.paragraphs.every(x=>x>=40));assert.ok(layout.formulas.every(x=>x<=1),`P27 formula overflow ${layout.formulas}`);assert.ok(layout.rowGaps.every(x=>x>=1)&&layout.rowRight.every(x=>x<=1),`P27 controls overflow ${layout.rowGaps},${layout.rowRight}`);assert.equal(await slide.locator('.katex-error').count(),0);
    if(shots)await slide.screenshot({path:`${shots}/${mode}-${viewport.width}-p27-${n}.png`});
  };
  let s=await verify(0);near(s.x,.5);assert.equal(await get('intro').getAttribute('visibility'),'visible');await capture(0);
  await seek(.5);await verify(.5);await get('reset').click();await verify(0);await get('play').click();await page.waitForFunction(()=>Number(document.getElementById('mk-6-1-27').dataset.u)>.04);await get('play').click();const paused=await state();await page.waitForTimeout(100);assert.deepEqual(await state(),paused);
  await gotoStep(1);await verify(.125);assert.equal(await get('phase-arc').getAttribute('visibility'),'visible');await capture(1);
  for(const i of [0,-1,3,1]){await get('phi-row').locator(`button[data-phi="${i}"]`).click();await verify(0,i*Math.PI/3);assert.equal(await get('phi-row').locator(`button[data-phi="${i}"]`).getAttribute('aria-pressed'),'true');if(i===-1)await capture('negative-phi');await seek(.5);await verify(.5,i*Math.PI/3)}
  await gotoStep(2);s=await verify(0);near(s.v,-Math.sqrt(3)/2);await capture(2);
  await get('phase-5').click();s=await verify(2/3);near(s.x,.5);near(s.v,Math.sqrt(3)/2);assert.equal(await get('axis-x').getAttribute('visibility'),'hidden');await capture('opposite-velocity');
  await get('phase-1').click();s=await verify(0);near(s.v,-Math.sqrt(3)/2);
  await gotoStep(3);await verify(0);await capture(3);assert.equal(await get('graph-a').getAttribute('visibility'),'visible');
  for(const q of [1/12,1/3,7/12,5/6,1]){await seek(q);s=await verify(q);if(q===1/12){near(s.x,0);near(s.a,0);near(s.v,-1);await capture('equilibrium')}if(q===1/3){near(s.x,-1);near(s.a,1);near(s.v,0);await capture('turning')}}
  await get('phase-5').click();await verify(2/3);await capture('all-projections-5pi3');
  for(const i of [2,1,0]){await gotoStep(i);await verify([0,.125,0,0][i])}
  await gotoStep(1);await gotoStep(2);await gotoStep(3);await get('play').click();await page.waitForFunction(()=>Number(document.getElementById('mk-6-1-27').dataset.u)>.04);await gotoStep(2);await gotoStep(1);await gotoStep(0);await page.keyboard.press('ArrowLeft');await page.locator('#mk-6-1-26.present').waitFor();const stopped=await page.locator('#mk-6-1-27').evaluate(el=>el.dataset.u);await page.waitForTimeout(100);assert.equal(await page.locator('#mk-6-1-27').evaluate(el=>el.dataset.u),stopped);
  console.log(`${mode} ${viewport.width} P27: actual rotating vector geometry, signed projections, unwrapped phase, initial-state and paired-angle controls, all reveals and reverse passed`);
}

async function checkP28(page,mode,viewport){
  for(const pageNo of ['26','27']){
    const prior=page.locator('#mk-6-1-'+pageNo+'.present');await prior.waitFor();const n=Number(await prior.getAttribute('data-step'));
    for(let i=n+1;i<=3;i++){await page.keyboard.press('ArrowRight');await page.locator(`#mk-6-1-${pageNo}.present[data-step="${i}"]`).waitFor()}
    await page.keyboard.press('ArrowRight');
  }
  const slide=page.locator('#mk-6-1-28.present');await slide.waitFor();await page.evaluate(()=>document.fonts.ready);
  assert.equal(await page.locator('[id^=vread-]').evaluateAll(els=>new Set(els.map(el=>el.id)).size===els.length),true);
  const get=id=>slide.locator('#vread-'+id),state=()=>slide.evaluate(el=>Object.fromEntries(Object.entries(el.dataset).map(([k,v])=>[k,Number(v)])));
  const near=(a,b,tol=1e-6)=>assert.ok(Math.abs(a-b)<tol,`P28 ${a} != ${b}`),nums=s=>s.match(/-?\d*\.?\d+(?:e[-+]?\d+)?/gi).map(Number),tau=2*Math.PI,phi=-2*Math.PI/3,qs=[1/12,1/3,7/12,5/6];
  const verifyPair=async()=>{
    for(const [i,cx,angle] of [[1,213,Math.PI/3],[2,640,2*Math.PI/3]]){
      const a=nums(await get('up'+i).getAttribute('d')),b=nums(await get('down'+i).getAttribute('d'));
      for(const [vec,theta] of [[a,angle],[b,-angle]]){near(vec[0],cx);near(vec[1],274);near(vec[2],cx+145*Math.cos(theta),.001);near(vec[3],274-145*Math.sin(theta),.001);near(Math.hypot(vec[2]-cx,vec[3]-274),145,.001)}
      near(a[2],b[2],.001);assert.ok(a[3]<274&&b[3]>274);
    }
  };
  const verifyQuiz=async()=>{
    const vec=nums(await get('q-vector').getAttribute('d'));near(vec[2],209+145*Math.cos(phi),.001);near(vec[3],270-145*Math.sin(phi),.001);
    for(const [id,th,y] of [[1,-phi,208],[2,phi,478]]){
      const curve=nums(await get('option-curve'+id).getAttribute('d'));near(curve[0],485,.001);near(curve[1],y-83*Math.cos(th),.001);near(curve[2],485+325/240,.001);near(curve[3],y-83*Math.cos(tau/240+th),.001);assert.ok(id===1?curve[3]>curve[1]:curve[3]<curve[1])
    }
  };
  const verify=async(u)=>{
    const theta=tau*u+phi,x=Math.cos(theta),v=-Math.sin(theta),s=await state();for(const [key,z] of Object.entries({u,phi,theta,x,v}))near(s[key],z);
    const vec=nums(await get('vector').getAttribute('d')),px=205+140*Math.cos(theta),py=220-140*Math.sin(theta),proj=nums(await get('projection').getAttribute('d'));
    near(vec[0],205);near(vec[1],220);near(vec[2],px,.001);near(vec[3],py,.001);near(proj[0],px,.001);near(proj[1],py,.001);near(proj.at(-1),220,.001);near(Number(await get('projection-dot').getAttribute('cx')),px,.001);
    near(Number(await get('graph-dot').getAttribute('cx')),449+369*u,.001);near(Number(await get('graph-dot').getAttribute('cy')),225-110*x,.001);
    const tangent=nums(await get('tangent').getAttribute('d'));near((tangent[3]-tangent[1])/(tangent[2]-tangent[0]),-110*tau*v/369,.001);
    for(let i=0;i<4;i++){const q=qs[i],th=tau*q+phi,vec=nums(await get('key-vector-'+i).getAttribute('d'));near(vec[2],125+201*i+44*Math.cos(th),.001);near(vec[3],522-44*Math.sin(th),.001);near(Number(await get('key-dot-'+i).getAttribute('cx')),449+369*q,.001);near(Number(await get('key-dot-'+i).getAttribute('cy')),225-110*Math.cos(th),.001)}
    return s;
  };
  const gotoStep=async n=>{await page.keyboard.press(n>Number(await slide.getAttribute('data-step'))?'ArrowRight':'ArrowLeft');await page.locator(`#mk-6-1-28.present[data-step="${n}"]`).waitFor()};
  const seek=async q=>{await get('time').evaluate((el,q)=>{el.value=String(Math.round(q*1200));el.dispatchEvent(new Event('input',{bubbles:true}))},q)};
  const capture=async n=>{
    const layout=await slide.evaluate(el=>{const r=el.getBoundingClientRect(),scale=r.width/1600,story=el.querySelector('.vread-story'),foot=el.querySelector('.vread-foot'),lab=el.querySelector('.vread-lab'),head=story.querySelector('div:not([hidden]) h2');const rows=[...el.querySelectorAll('.vread-control')].filter(x=>x.getClientRects().length).map(row=>[...row.children].filter(x=>x.getClientRects().length).map(x=>x.getBoundingClientRect()));const labels=[...el.querySelectorAll('.vread-figure text')].filter(x=>getComputedStyle(x).visibility==='visible').map(x=>{const b=x.getBBox(),m=el.querySelector('.vread-figure').getScreenCTM().inverse().multiply(x.getScreenCTM()),q=[new DOMPoint(b.x,b.y).matrixTransform(m),new DOMPoint(b.x+b.width,b.y+b.height).matrixTransform(m)];return[q[0].x,q[0].y,q[1].x,q[1].y]});return {labels,gap:(foot.getBoundingClientRect().top-story.getBoundingClientRect().bottom)/scale,bottom:(lab.getBoundingClientRect().bottom-r.bottom)/scale,head:parseFloat(getComputedStyle(head).fontSize),paragraphs:[...story.querySelectorAll('p')].filter(x=>x.getClientRects().length).map(x=>parseFloat(getComputedStyle(x).fontSize)),formulas:[...story.querySelectorAll('.katex')].filter(x=>x.getClientRects().length).map(x=>(x.getBoundingClientRect().right-story.getBoundingClientRect().right)/scale),rowGaps:rows.flatMap(row=>row.slice(1).map((x,i)=>(x.left-row[i].right)/scale)),rowRight:rows.flatMap(row=>row.map(x=>(x.right-lab.getBoundingClientRect().right)/scale))}});
    assert.ok(layout.labels.every(b=>b[0]>=-1&&b[1]>=-1&&b[2]<=855&&b[3]<=626),`P28 SVG label outside figure ${JSON.stringify(layout.labels.filter(b=>b[0]<-1||b[1]<-1||b[2]>855||b[3]>626))}`);assert.ok(layout.gap>=24,`${mode} ${viewport.width} P28 ${n} story/footer gap ${layout.gap}`);assert.ok(layout.bottom<-15,`P28 lab bottom ${layout.bottom}`);assert.equal(layout.head,44);assert.ok(layout.paragraphs.every(x=>x>=40));assert.ok(layout.formulas.every(x=>x<=1),`P28 formula overflow ${layout.formulas}`);assert.ok(layout.rowGaps.every(x=>x>=1)&&layout.rowRight.every(x=>x<=1),`P28 controls overflow ${layout.rowGaps},${layout.rowRight}`);assert.equal(await slide.locator('.katex-error').count(),0);
    if(shots)await slide.screenshot({path:`${shots}/${mode}-${viewport.width}-p28-${n}.png`});
  };
  await verifyPair();await verifyQuiz();assert.equal(await get('pair').getAttribute('visibility'),'visible');await capture(0);
  for(const [i,h] of [[0,-1],[1,1]]){const b=get('choose-pair').locator(`button[data-case="${i}"][data-half="${h}"]`);await b.click();assert.equal(await b.getAttribute('aria-pressed'),'true')}
  await capture('mixed-choice');await gotoStep(1);await verifyPair();assert.equal(await get('up1').getAttribute('stroke'),'#edb77e');assert.equal(await get('up2').getAttribute('stroke'),'#edb77e');assert.match(await get('feedback1').textContent(),/应改/);assert.match(await get('feedback2').textContent(),/正确/);await capture(1);
  await gotoStep(2);await verifyQuiz();assert.equal(await get('answer1').getAttribute('visibility'),'hidden');assert.equal(await get('curve-quiz').getAttribute('visibility'),'visible');await capture(2);
  await get('choose-curve').locator('button[data-curve="1"]').click();assert.equal(await get('frame1').getAttribute('stroke'),'#edb77e');await capture('wrong-curve');
  await gotoStep(3);let s=await verify(0);near(s.x,-.5);near(s.v,Math.sqrt(3)/2);assert.match(await get('note').textContent(),/Ⅰ起步向下/);await capture(3);
  for(let i=0;i<qs.length;i++){const q=qs[i],b=get('presets').locator(`button[data-key="${i}"]`);await b.click();s=await verify(q);near(s.x,[0,1,0,-1][i]);near(s.v,[1,0,-1,0][i]);assert.equal(await b.getAttribute('aria-pressed'),'true');await capture('key-'+i)}
  await seek(1);s=await verify(1);near(s.x,-.5);near(s.v,Math.sqrt(3)/2);
  await get('reset').click();await verify(0);await get('play').click();await page.waitForFunction(()=>Number(document.getElementById('mk-6-1-28').dataset.u)>.04);await get('play').click();const paused=await state();await page.waitForTimeout(100);assert.deepEqual(await state(),paused);
  await gotoStep(2);assert.equal(await get('frame1').getAttribute('stroke'),'#edb77e');await get('choose-curve').locator('button[data-curve="2"]').click();await gotoStep(3);assert.match(await get('note').textContent(),/Ⅱ正确/);await capture('correct-curve');
  await gotoStep(2);await gotoStep(1);await gotoStep(0);assert.equal(await get('choose-pair').locator('button[data-case="0"][data-half="-1"]').getAttribute('aria-pressed'),'true');
  await get('choose-pair').locator('button[data-case="0"][data-half="1"]').click();await gotoStep(1);assert.match(await get('feedback1').textContent(),/正确/);await gotoStep(2);await gotoStep(3);await get('play').click();await page.waitForFunction(()=>Number(document.getElementById('mk-6-1-28').dataset.u)>.04);await gotoStep(2);await gotoStep(1);await gotoStep(0);await page.keyboard.press('ArrowLeft');await page.locator('#mk-6-1-27.present').waitFor();const stopped=await page.locator('#mk-6-1-28').evaluate(el=>el.dataset.u);await page.waitForTimeout(100);assert.equal(await page.locator('#mk-6-1-28').evaluate(el=>el.dataset.u),stopped);
  console.log(`${mode} ${viewport.width} P28: both initial phase choices, signed velocity, original vector and both curve options, four exact keyframes and reverse passed`);
}

async function checkP29(page,mode,viewport){
  for(const pageNo of ['27','28']){
    const prior=page.locator('#mk-6-1-'+pageNo+'.present');await prior.waitFor();const n=Number(await prior.getAttribute('data-step'));
    for(let i=n+1;i<=3;i++){await page.keyboard.press('ArrowRight');await page.locator(`#mk-6-1-${pageNo}.present[data-step="${i}"]`).waitFor()}
    await page.keyboard.press('ArrowRight');
  }
  const slide=page.locator('#mk-6-1-29.present');await slide.waitFor();await page.evaluate(()=>document.fonts.ready);
  assert.equal(await page.locator('[id^=vfork-]').evaluateAll(els=>new Set(els.map(el=>el.id)).size===els.length),true);
  const get=id=>slide.locator('#vfork-'+id),state=()=>slide.evaluate(el=>Object.fromEntries(Object.entries(el.dataset).map(([k,v])=>[k,Number(v)])));
  const near=(a,b,tol=1e-6)=>assert.ok(Math.abs(a-b)<tol,`P29 ${a} != ${b}`),nums=s=>s.match(/-?\d*\.?\d+(?:e[-+]?\d+)?/gi).map(Number),w=628,A=1,T=2*Math.PI/w,phis=[3*Math.PI/2,Math.PI,Math.PI/3];
  const verify=async(u,c)=>{
    const t=T*u,phi=phis[c],theta=w*t+phi,x=Math.cos(theta),v=-w/1000*Math.sin(theta),s=await state();for(const [key,z] of Object.entries({u,c,phi,t,theta,x,v,w,T,A}))near(s[key],z);
    const r=nums(await get('right').getAttribute('d')),l=nums(await get('left').getAttribute('d')),rx=320+50*x,lx=140-50*x;
    near(r[0],320);near(r.at(-2),rx,.001);near(r.at(-1),118);near(l[0],140);near(l.at(-2),lx,.001);near(l.at(-1),118);near(rx+lx,460);
    near(Number(await get('tip-dot').getAttribute('cx')),rx,.001);near(Number(await get('tip').getAttribute('cx')),rx,.001);
    const vel=nums(await get('velocity').getAttribute('d'));near(vel[0],rx,.001);near(vel[2],70*v/.628,.001);
    assert.equal(await get('velocity').getAttribute('visibility'),Math.abs(v)>1e-9?'visible':'hidden');
    const vec=nums(await get('vector').getAttribute('d')),proj=nums(await get('projection').getAttribute('d'));near(vec[0],650);near(vec[1],216);near(vec[2],650+112*Math.cos(theta),.001);near(vec[3],216-112*Math.sin(theta),.001);near(proj[0],vec[2],.001);near(proj.at(-1),216);near(Number(await get('probe').getAttribute('cx')),650+112*x,.001);
    near(Number(await get('wave-dot').getAttribute('cx')),105+705*u,.001);near(Number(await get('wave-dot').getAttribute('cy')),498-75*x,.001);
    const graph=nums(await get('wave').getAttribute('d'));near(graph[0],105,.001);near(graph[1],498-75*Math.cos(phi),.001);near(graph.at(-2),810,.001);near(graph.at(-1),498-75*Math.cos(phi),.001);
    const tangent=nums(await get('tangent').getAttribute('d'));near((tangent[3]-tangent[1])/(tangent[2]-tangent[0]),-75*1000*v*T/705,.001);
    const ticks=await get('time-ticks').locator('text').evaluateAll(els=>els.map(e=>[Number(e.textContent),Number(e.getAttribute('x'))]));for(const [ms,px] of ticks)near(px,105+705*(ms/1000)/T,.001);
    return s;
  };
  const gotoStep=async n=>{await page.keyboard.press(n>Number(await slide.getAttribute('data-step'))?'ArrowRight':'ArrowLeft');await page.locator(`#mk-6-1-29.present[data-step="${n}"]`).waitFor()};
  const seek=async q=>{await get('time').evaluate((el,q)=>{el.value=String(Math.round(q*1200));el.dispatchEvent(new Event('input',{bubbles:true}))},q)};
  const capture=async n=>{
    const layout=await slide.evaluate(el=>{const r=el.getBoundingClientRect(),scale=r.width/1600,story=el.querySelector('.vfork-story'),foot=el.querySelector('.vfork-foot'),lab=el.querySelector('.vfork-lab'),head=story.querySelector('div:not([hidden]) h2');const rows=[...el.querySelectorAll('.vfork-control,.vfork-read')].filter(x=>x.getClientRects().length).map(row=>[...row.children].filter(x=>x.getClientRects().length).map(x=>x.getBoundingClientRect()));const labels=[...el.querySelectorAll('.vfork-figure text')].filter(x=>getComputedStyle(x).visibility==='visible').map(x=>{const b=x.getBBox(),m=el.querySelector('.vfork-figure').getScreenCTM().inverse().multiply(x.getScreenCTM()),q=[new DOMPoint(b.x,b.y).matrixTransform(m),new DOMPoint(b.x+b.width,b.y+b.height).matrixTransform(m)];return[q[0].x,q[0].y,q[1].x,q[1].y]});return {labels,gap:(foot.getBoundingClientRect().top-story.getBoundingClientRect().bottom)/scale,bottom:(lab.getBoundingClientRect().bottom-r.bottom)/scale,head:parseFloat(getComputedStyle(head).fontSize),paragraphs:[...story.querySelectorAll('p')].filter(x=>x.getClientRects().length).map(x=>parseFloat(getComputedStyle(x).fontSize)),formulas:[...story.querySelectorAll('.katex')].filter(x=>x.getClientRects().length).map(x=>(x.getBoundingClientRect().right-story.getBoundingClientRect().right)/scale),rowGaps:rows.flatMap(row=>row.slice(1).map((x,i)=>(x.left-row[i].right)/scale)),rowRight:rows.flatMap(row=>row.map(x=>(x.right-lab.getBoundingClientRect().right)/scale))}});
    assert.ok(layout.labels.every(b=>b[0]>=-1&&b[1]>=-1&&b[2]<=855&&b[3]<=626),`P29 SVG label outside figure ${JSON.stringify(layout.labels.filter(b=>b[0]<-1||b[1]<-1||b[2]>855||b[3]>626))}`);assert.ok(layout.gap>=24,`${mode} ${viewport.width} P29 ${n} story/footer gap ${layout.gap}`);assert.ok(layout.bottom<-15,`P29 lab bottom ${layout.bottom}`);assert.equal(layout.head,44);assert.ok(layout.paragraphs.every(x=>x>=40));assert.ok(layout.formulas.every(x=>x<=1),`P29 formula overflow ${layout.formulas}`);assert.ok(layout.rowGaps.every(x=>x>=1)&&layout.rowRight.every(x=>x<=1),`P29 controls overflow ${layout.rowGaps},${layout.rowRight}`);assert.equal(await slide.locator('.katex-error').count(),0);
    if(shots)await slide.screenshot({path:`${shots}/${mode}-${viewport.width}-p29-${n}.png`});
  };
  let s=await verify(0,0);near(s.x,0);near(s.v,.628);await capture(0);
  for(const c of [1,2,0]){await get('choices').locator(`button[data-case="${c}"]`).click();await verify(0,c);if(c!==0)await capture('initial-'+c)}
  for(let c=0;c<3;c++){
    await gotoStep(c+1);s=await verify(0,c);near(s.x,[0,-1,.5][c]);near(s.v,[.628,0,-.628*Math.sqrt(3)/2][c]);await capture(c+1);
    for(const q of [.25,.5,.75,1]){await seek(q);await verify(q,c);if(c===2&&q===.5)await capture('half-period')}
  }
  await get('reset').click();await verify(0,2);await get('play').click();await page.waitForFunction(()=>Number(document.getElementById('mk-6-1-29').dataset.u)>.04);await get('play').click();const paused=await state();await page.waitForTimeout(100);assert.deepEqual(await state(),paused);
  for(const n of [2,1,0]){await gotoStep(n);await verify(0,n===0?0:n-1)}
  await gotoStep(1);await gotoStep(2);await gotoStep(3);await get('play').click();await page.waitForFunction(()=>Number(document.getElementById('mk-6-1-29').dataset.u)>.04);await gotoStep(2);await gotoStep(1);await gotoStep(0);await page.keyboard.press('ArrowLeft');await page.locator('#mk-6-1-28.present').waitFor();const stopped=await page.locator('#mk-6-1-29').evaluate(el=>el.dataset.u);await page.waitForTimeout(100);assert.equal(await page.locator('#mk-6-1-29').evaluate(el=>el.dataset.u),stopped);
  console.log(`${mode} ${viewport.width} P29: three original initial conditions, mirrored enlarged tips, correct phases, milliseconds/tangent, all reveals and reverse passed`);
}

async function checkP30(page,mode,viewport){
  for(const pageNo of ['28','29']){
    const prior=page.locator('#mk-6-1-'+pageNo+'.present');await prior.waitFor();const n=Number(await prior.getAttribute('data-step'));
    for(let i=n+1;i<=3;i++){await page.keyboard.press('ArrowRight');await page.locator(`#mk-6-1-${pageNo}.present[data-step="${i}"]`).waitFor()}
    await page.keyboard.press('ArrowRight');
  }
  const slide=page.locator('#mk-6-1-30.present');await slide.waitFor();await page.evaluate(()=>document.fonts.ready);
  assert.equal(await page.locator('[id^=vcross-]').evaluateAll(els=>new Set(els.map(el=>el.id)).size===els.length),true);
  const get=id=>slide.locator('#vcross-'+id),state=()=>slide.evaluate(el=>Object.fromEntries(Object.entries(el.dataset).map(([k,v])=>[k,Number(v)])));
  const near=(a,b,tol=1e-6)=>assert.ok(Math.abs(a-b)<tol,`P30 ${a} != ${b}`),nums=s=>s.match(/-?\d*\.?\d+(?:e[-+]?\d+)?/gi).map(Number),T=5,w=2*Math.PI/T,p1=Math.PI/4,p2=Math.PI,t1=T/8,t2=T/4;
  const verify=async u=>{
    const t=u*T,theta1=w*t+p1,theta2=w*t+p2,x1=Math.cos(theta1),x2=Math.cos(theta2),v1=-Math.sin(theta1),v2=-Math.sin(theta2),s=await state();
    for(const [k,v] of Object.entries({u,t,T,w,p1,p2,t1,t2,dphi:p2-p1,theta1,theta2,x1,x2,v1,v2}))near(s[k],v);
    near(s.theta2-s.theta1,3*Math.PI/4);
    for(const [i,th,p,x,v,y] of [[1,theta1,p1,x1,v1,160],[2,theta2,p2,x2,v2,290]]){
      const vec=nums(await get('vector'+i).getAttribute('d')),start=nums(await get('start'+i).getAttribute('d'));
      near(vec[0],212);near(vec[1],210);near(vec[2],212+135*Math.cos(th),.001);near(vec[3],210-135*Math.sin(th),.001);near(start[2],212+135*Math.cos(p),.001);near(start[3],210-135*Math.sin(p),.001);
      const px=650+150*x;near(Number(await get('body'+i).getAttribute('cx')),px,.001);near(Number(await get('body'+i).getAttribute('cy')),y,.001);const vel=nums(await get('velocity'+i).getAttribute('d'));near(vel[0],px,.001);near(vel[2],80*v,.001);
      assert.equal(await get('velocity'+i).getAttribute('visibility'),Math.abs(v)>1e-9?'visible':'hidden');
      near(Number(await get('dot'+i).getAttribute('cx')),100+142*t,.001);near(Number(await get('dot'+i).getAttribute('cy')),498-68*x,.001);
      const curve=nums(await get('wave'+i).getAttribute('d'));near(curve[0],100,.001);near(curve[1],498-68*Math.cos(p),.001);near(curve.at(-2),810,.001);near(curve.at(-1),498-68*Math.cos(p),.001);
    }
    for(const [i,r,a,b,ct] of [[1,150,p1,Math.PI/2,t1],[2,153,p2,3*Math.PI/2,t2]]){
      const arc=nums(await get('arc'+i).getAttribute('d'));near(arc[0],212+r*Math.cos(a),.001);near(arc[1],210-r*Math.sin(a),.001);near(arc.at(-2),212+r*Math.cos(b),.001);near(arc.at(-1),210-r*Math.sin(b),.001);
      near(Number(await get('firstdot'+i).getAttribute('cx')),100+142*ct,.001);near(Number(await get('firstdot'+i).getAttribute('cy')),498,.001);near(a+w*ct,b);
    }
    return s;
  };
  const gotoStep=async n=>{await page.keyboard.press(n>Number(await slide.getAttribute('data-step'))?'ArrowRight':'ArrowLeft');await page.locator(`#mk-6-1-30.present[data-step="${n}"]`).waitFor()};
  const seek=async q=>{await get('time').evaluate((el,q)=>{el.value=String(Math.round(q*1200));el.dispatchEvent(new Event('input',{bubbles:true}))},q)};
  const capture=async n=>{
    const layout=await slide.evaluate(el=>{const r=el.getBoundingClientRect(),scale=r.width/1600,story=el.querySelector('.vcross-story'),foot=el.querySelector('.vcross-foot'),lab=el.querySelector('.vcross-lab'),head=story.querySelector('div:not([hidden]) h2');const rows=[...el.querySelectorAll('.vcross-control')].filter(x=>x.getClientRects().length).map(row=>[...row.children].filter(x=>x.getClientRects().length).map(x=>x.getBoundingClientRect()));const labels=[...el.querySelectorAll('.vcross-figure text')].filter(x=>getComputedStyle(x).visibility==='visible').map(x=>{const b=x.getBBox(),m=el.querySelector('.vcross-figure').getScreenCTM().inverse().multiply(x.getScreenCTM()),q=[new DOMPoint(b.x,b.y).matrixTransform(m),new DOMPoint(b.x+b.width,b.y+b.height).matrixTransform(m)];return[q[0].x,q[0].y,q[1].x,q[1].y]});return {labels,gap:(foot.getBoundingClientRect().top-story.getBoundingClientRect().bottom)/scale,bottom:(lab.getBoundingClientRect().bottom-r.bottom)/scale,head:parseFloat(getComputedStyle(head).fontSize),paragraphs:[...story.querySelectorAll('p')].filter(x=>x.getClientRects().length).map(x=>parseFloat(getComputedStyle(x).fontSize)),formulas:[...story.querySelectorAll('.katex')].filter(x=>x.getClientRects().length).map(x=>(x.getBoundingClientRect().right-story.getBoundingClientRect().right)/scale),rowGaps:rows.flatMap(row=>row.slice(1).map((x,i)=>(x.left-row[i].right)/scale)),rowRight:rows.flatMap(row=>row.map(x=>(x.right-lab.getBoundingClientRect().right)/scale))}});
    assert.ok(layout.labels.every(b=>b[0]>=-1&&b[1]>=-1&&b[2]<=855&&b[3]<=626),`P30 SVG label outside figure ${JSON.stringify(layout.labels.filter(b=>b[0]<-1||b[1]<-1||b[2]>855||b[3]>626))}`);assert.ok(layout.gap>=24,`${mode} ${viewport.width} P30 ${n} story/footer gap ${layout.gap}`);assert.ok(layout.bottom<-15,`P30 lab bottom ${layout.bottom}`);assert.equal(layout.head,44);assert.ok(layout.paragraphs.every(x=>x>=40));assert.ok(layout.formulas.every(x=>x<=1),`P30 formula overflow ${layout.formulas}`);assert.ok(layout.rowGaps.every(x=>x>=1)&&layout.rowRight.every(x=>x<=1),`P30 controls overflow ${layout.rowGaps},${layout.rowRight}`);assert.equal(await slide.locator('.katex-error').count(),0);
    if(shots)await slide.screenshot({path:`${shots}/${mode}-${viewport.width}-p30-${n}.png`});
  };
  let s=await verify(0);near(s.x1,Math.SQRT1_2);near(s.x2,-1);near(s.v1,-Math.SQRT1_2);near(s.v2,0);await capture(0);
  await get('choose').locator('button[data-choice="2"]').click();assert.equal((await state()).choice,2);await gotoStep(1);await verify(0);await capture(1);
  await gotoStep(2);await verify(0);await capture(2);for(const q of [.125,.25,.5,.75,1])await seek(q),await verify(q);
  await get('reset').click();await verify(0);await get('play').click();await page.waitForFunction(()=>Number(document.getElementById('mk-6-1-30').dataset.u)>.04);await get('play').click();const paused=await state();await page.waitForTimeout(100);assert.deepEqual(await state(),paused);
  await gotoStep(3);await verify(0);await capture(3);assert.match(await get('note').textContent(),/应选质点1/);
  await get('first1').click();s=await verify(.125);near(s.t,.625);near(s.x1,0);near(s.v1,-1);assert.ok(s.x2<0);await capture('first-1');
  await get('first2').click();s=await verify(.25);near(s.t,1.25);near(s.x2,0);near(s.v2,1);assert.ok(s.x1<0);await capture('first-2');
  for(const n of [2,1,0]){await gotoStep(n);await verify(0)}
  assert.equal((await state()).choice,2);await get('choose').locator('button[data-choice="1"]').click();await gotoStep(1);await gotoStep(2);await gotoStep(3);assert.match(await get('note').textContent(),/质点1先过/);await get('play').click();await page.waitForFunction(()=>Number(document.getElementById('mk-6-1-30').dataset.u)>.04);await gotoStep(2);await gotoStep(1);await gotoStep(0);await page.keyboard.press('ArrowLeft');await page.locator('#mk-6-1-29.present').waitFor();const stopped=await page.locator('#mk-6-1-30').evaluate(el=>el.dataset.u);await page.waitForTimeout(100);assert.equal(await page.locator('#mk-6-1-30').evaluate(el=>el.dataset.u),stopped);
  console.log(`${mode} ${viewport.width} P30: exact two initial phases, invariant phase lead, signed first crossings, shared time and reverse passed`);
}

async function checkP31(page,mode,viewport){
  for(const pageNo of ['29','30']){
    const prior=page.locator('#mk-6-1-'+pageNo+'.present');await prior.waitFor();const n=Number(await prior.getAttribute('data-step'));
    for(let i=n+1;i<=3;i++){await page.keyboard.press('ArrowRight');await page.locator(`#mk-6-1-${pageNo}.present[data-step="${i}"]`).waitFor()}
    await page.keyboard.press('ArrowRight');
  }
  const slide=page.locator('#mk-6-1-31.present');await slide.waitFor();await page.evaluate(()=>document.fonts.ready);
  assert.equal(await page.locator('[id^=vrev-]').evaluateAll(els=>new Set(els.map(el=>el.id)).size===els.length),true);
  const get=id=>slide.locator('#vrev-'+id),state=()=>slide.evaluate(el=>Object.fromEntries(Object.entries(el.dataset).map(([k,v])=>[k,Number(v)])));
  const near=(a,b,tol=1e-6)=>assert.ok(Math.abs(a-b)<tol,`P31 ${a} != ${b}`),nums=s=>s.match(/-?\d*\.?\d+(?:e[-+]?\d+)?/gi).map(Number),tau=2*Math.PI,answers=[1,1,4,2,2];
  const verify=async u=>{
    const theta=tau*u,x=Math.cos(theta),v=-Math.sin(theta),s=await state();for(const [k,z] of Object.entries({u,theta,x,v,F:-x,doubleX:2*x,right:Math.sin(theta),left:-Math.sin(theta)}))near(s[k],z);
    for(const [i,px] of [[1,510+100*x],[2,510+200*x]]){near(Number(await get('mass'+i).getAttribute('x'))+28,px,.001);near(Number(await get('pos'+i).getAttribute('cx')),px,.001);const spring=nums(await get('spring'+i).getAttribute('d'));near(spring.at(-2),px-28,.001)}
    const f=nums(await get('force1').getAttribute('d'));near(f[0],510+100*x,.001);near(f[2],-90*x,.001);
    near(Number(await get('defdot').getAttribute('cx')),83+322*u,.001);near(Number(await get('defdot').getAttribute('cy')),474.5-82.5*x,.001);
    near(Number(await get('forcedot').getAttribute('cx')),645+165*x,.001);near(Number(await get('forcedot').getAttribute('cy')),474.5+82.5*x,.001);
    for(const [i,p,cx,z] of [[1,3*Math.PI/2,213,s.right],[2,Math.PI/2,640,s.left]]){const vec=nums(await get('phi'+i).getAttribute('d'));near(vec[0],cx);near(vec[1],198);near(vec[2],cx+82*Math.cos(theta+p),.001);near(vec[3],198-82*Math.sin(theta+p),.001);near(Number(await get('clockdot'+i).getAttribute('cx')),100+710*u,.001);near(Number(await get('clockdot'+i).getAttribute('cy')),488-71*z,.001)}
    return s;
  };
  const gotoStep=async n=>{await page.keyboard.press(n>Number(await slide.getAttribute('data-step'))?'ArrowRight':'ArrowLeft');await page.locator(`#mk-6-1-31.present[data-step="${n}"]`).waitFor()};
  const seek=async q=>{await get('time').evaluate((el,q)=>{el.value=String(Math.round(q*1200));el.dispatchEvent(new Event('input',{bubbles:true}))},q)};
  const capture=async n=>{
    const layout=await slide.evaluate(el=>{const r=el.getBoundingClientRect(),scale=r.width/1600,story=el.querySelector('.vrev-story'),foot=el.querySelector('.vrev-foot'),lab=el.querySelector('.vrev-lab'),head=story.querySelector('div:not([hidden]) h2');const rows=[...el.querySelectorAll('.vrev-control')].filter(x=>x.getClientRects().length).map(row=>[...row.children].filter(x=>x.getClientRects().length).map(x=>x.getBoundingClientRect()));const labels=[...el.querySelectorAll('.vrev-figure text')].filter(x=>getComputedStyle(x).visibility==='visible').map(x=>{const b=x.getBBox(),m=el.querySelector('.vrev-figure').getScreenCTM().inverse().multiply(x.getScreenCTM()),q=[new DOMPoint(b.x,b.y).matrixTransform(m),new DOMPoint(b.x+b.width,b.y+b.height).matrixTransform(m)];return[q[0].x,q[0].y,q[1].x,q[1].y]});return {labels,gap:(foot.getBoundingClientRect().top-story.getBoundingClientRect().bottom)/scale,bottom:(lab.getBoundingClientRect().bottom-r.bottom)/scale,head:parseFloat(getComputedStyle(head).fontSize),paragraphs:[...story.querySelectorAll('p')].filter(x=>x.getClientRects().length).map(x=>parseFloat(getComputedStyle(x).fontSize)),formulas:[...story.querySelectorAll('.katex')].filter(x=>x.getClientRects().length).map(x=>(x.getBoundingClientRect().right-story.getBoundingClientRect().right)/scale),rowGaps:rows.flatMap(row=>row.slice(1).map((x,i)=>(x.left-row[i].right)/scale)),rowRight:rows.flatMap(row=>row.map(x=>(x.right-lab.getBoundingClientRect().right)/scale))}});
    assert.ok(layout.labels.every(b=>b[0]>=-1&&b[1]>=-1&&b[2]<=855&&b[3]<=626),`P31 SVG label outside figure ${JSON.stringify(layout.labels.filter(b=>b[0]<-1||b[1]<-1||b[2]>855||b[3]>626))}`);assert.ok(layout.gap>=24,`${mode} ${viewport.width} P31 ${n} story/footer gap ${layout.gap}`);assert.ok(layout.bottom<-15,`P31 lab bottom ${layout.bottom}`);assert.equal(layout.head,44);assert.ok(layout.paragraphs.every(x=>x>=40));assert.ok(layout.formulas.every(x=>x<=1),`P31 formula overflow ${layout.formulas}`);assert.ok(layout.rowGaps.every(x=>x>=1)&&layout.rowRight.every(x=>x<=1),`P31 controls overflow ${layout.rowGaps},${layout.rowRight}`);assert.equal(await slide.locator('.katex-error').count(),0);
    if(shots)await slide.screenshot({path:`${shots}/${mode}-${viewport.width}-p31-${n}.png`});
  };
  await verify(.125);await capture(0);await seek(.5);await verify(.5);await capture('negative-force');
  await gotoStep(1);await verify(0);await capture(1);const guesses=[1,2,2,2,4];for(let i=0;i<5;i++){await get('predictions').locator(`select[data-ratio="${i}"]`).selectOption(String(guesses[i]));near(Number(await get('ratio-'+i).getAttribute('width')),90*guesses[i])}
  await capture('predictions');await gotoStep(2);await verify(0);for(let i=0;i<5;i++){near(Number(await get('ratio-'+i).getAttribute('width')),90*answers[i]);assert.match(await get('ratio-label-'+i).textContent(),new RegExp('×'+answers[i]))}await capture(2);
  await seek(.5);await verify(.5);await capture('amplitude-negative');await gotoStep(3);let s=await verify(0);near(s.right,0);near(s.left,0);await capture(3);for(const q of [.25,.5,.75,1])await seek(q),await verify(q);
  await get('reset').click();await verify(0);await get('play').click();await page.waitForFunction(()=>Number(document.getElementById('mk-6-1-31').dataset.u)>.04);await get('play').click();const paused=await state();await page.waitForTimeout(100);assert.deepEqual(await state(),paused);
  for(const n of [2,1,0]){await gotoStep(n);await verify(n===0?.125:0)}
  await gotoStep(1);assert.equal(await get('predictions').locator('select[data-ratio="2"]').inputValue(),'2');await gotoStep(2);await gotoStep(3);await get('play').click();await page.waitForFunction(()=>Number(document.getElementById('mk-6-1-31').dataset.u)>.04);await gotoStep(2);await gotoStep(1);await gotoStep(0);await page.keyboard.press('ArrowLeft');await page.locator('#mk-6-1-30.present').waitFor();const stopped=await page.locator('#mk-6-1-31').evaluate(el=>el.dataset.u);await page.waitForTimeout(100);assert.equal(await page.locator('#mk-6-1-31').evaluate(el=>el.dataset.u),stopped);
  console.log(`${mode} ${viewport.width} P31: kinematic/dynamic graphs, doubled amplitude five ratios, opposite clock phases, prediction and reverse passed`);
}

async function checkP32(page,mode,viewport){
  for(const pageNo of ['30','31']){
    const prior=page.locator('#mk-6-1-'+pageNo+'.present');await prior.waitFor();const n=Number(await prior.getAttribute('data-step'));
    for(let i=n+1;i<=3;i++){await page.keyboard.press('ArrowRight');await page.locator(`#mk-6-1-${pageNo}.present[data-step="${i}"]`).waitFor()}
    await page.keyboard.press('ArrowRight');
  }
  const slide=page.locator('#mk-6-1-32.present');await slide.waitFor();await page.evaluate(()=>document.fonts.ready);
  const get=id=>slide.locator('#vacc-'+id),state=()=>slide.evaluate(el=>Object.fromEntries(Object.entries(el.dataset).map(([k,v])=>[k,Number(v)])));
  const near=(a,b,tol=1e-6)=>assert.ok(Math.abs(a-b)<tol,`P32 ${a} != ${b}`),nums=s=>s.match(/-?\d*\.?\d+(?:e[-+]?\d+)?/gi).map(Number),tau=2*Math.PI,phi=Math.PI/4,max=1.375;
  const verify=async u=>{const theta=tau*u+phi,a=Math.sin(theta),x=-a,v=-Math.cos(theta),s=await state();for(const [k,z] of Object.entries({u,theta,a,x,v,slope:-v*tau}))near(s[k],z);
    near(Number(await get('x-dot').getAttribute('cx')),425+175*x,.001);near(Number(await get('v-dot').getAttribute('cx')),425+160*v,.001);const bar=nums(await get('v-bar').getAttribute('d'));near(bar.at(-1),425+160*v,.001);
    const tangent=nums(await get('tangent').getAttribute('d'));near((tangent[3]-tangent[1])/(tangent[2]-tangent[0]),-123*(-v*tau)/(700/max),.001);
    for(let i=0;i<8;i++){const q=i/8;near(Number(await get('point-'+i).getAttribute('cx')),118+700*q/max,.001);near(Number(await get('point-'+i).getAttribute('cy')),203-123*Math.sin(tau*q+phi),.001)}
    return s};
  const gotoStep=async n=>{await page.keyboard.press(n>Number(await slide.getAttribute('data-step'))?'ArrowRight':'ArrowLeft');await page.locator(`#mk-6-1-32.present[data-step="${n}"]`).waitFor()};
  const choose=async i=>{await get('points-row').locator(`button[data-point="${i}"]`).click();assert.equal(await get('points-row').locator(`button[data-point="${i}"]`).getAttribute('aria-pressed'),'true');return verify((i-1)/8)};
  const capture=async n=>{const layout=await slide.evaluate(el=>{const r=el.getBoundingClientRect(),scale=r.width/1600,story=el.querySelector('.vacc-story'),foot=el.querySelector('.vacc-foot'),lab=el.querySelector('.vacc-lab'),head=story.querySelector('div:not([hidden]) h2');const rows=[...el.querySelectorAll('.vacc-control')].filter(x=>x.getClientRects().length).map(row=>[...row.children].filter(x=>x.getClientRects().length).map(x=>x.getBoundingClientRect()));const labels=[...el.querySelectorAll('.vacc-figure text')].filter(x=>getComputedStyle(x).visibility==='visible').map(x=>{const b=x.getBBox(),m=el.querySelector('.vacc-figure').getScreenCTM().inverse().multiply(x.getScreenCTM()),q=[new DOMPoint(b.x,b.y).matrixTransform(m),new DOMPoint(b.x+b.width,b.y+b.height).matrixTransform(m)];return[q[0].x,q[0].y,q[1].x,q[1].y]});return {labels,gap:(foot.getBoundingClientRect().top-story.getBoundingClientRect().bottom)/scale,bottom:(lab.getBoundingClientRect().bottom-r.bottom)/scale,head:parseFloat(getComputedStyle(head).fontSize),paragraphs:[...story.querySelectorAll('p')].filter(x=>x.getClientRects().length).map(x=>parseFloat(getComputedStyle(x).fontSize)),formulas:[...story.querySelectorAll('.katex')].filter(x=>x.getClientRects().length).map(x=>(x.getBoundingClientRect().right-story.getBoundingClientRect().right)/scale),rowRight:rows.flatMap(row=>row.map(x=>(x.right-lab.getBoundingClientRect().right)/scale))}});assert.ok(layout.labels.every(b=>b[0]>=-1&&b[1]>=-1&&b[2]<=855&&b[3]<=626),`P32 label outside ${JSON.stringify(layout.labels.filter(b=>b[2]>855||b[3]>626))}`);assert.ok(layout.gap>=24,`P32 ${n} gap ${layout.gap}`);assert.ok(layout.bottom<-15);assert.equal(layout.head,44);assert.ok(layout.paragraphs.every(x=>x>=40));assert.ok(layout.formulas.every(x=>x<=1));assert.ok(layout.rowRight.every(x=>x<=1));assert.equal(await slide.locator('.katex-error').count(),0);if(shots)await slide.screenshot({path:`${shots}/${mode}-${viewport.width}-p32-${n}.png`})};
  await verify(0);await capture(0);await choose(8);await gotoStep(1);let s=await verify(1/8);near(s.x,-1);near(s.a,1);await capture(1);await choose(6);await gotoStep(2);s=await verify(3/8);near(s.x,0);near(s.v,1);await capture(2);
  await choose(8);await gotoStep(3);s=await verify(.5);assert.ok(s.x>0&&s.x<1);await capture(3);for(let i=1;i<=8;i++)await choose(i);
  await get('reset').click();await verify(.5);await get('play').click();await page.waitForFunction(()=>Number(document.getElementById('mk-6-1-32').dataset.u)>.53);await get('play').click();const paused=await state();await page.waitForTimeout(100);assert.deepEqual(await state(),paused);
  for(const n of [2,1,0]){await gotoStep(n);await verify([0,1/8,3/8,.5][n])}await gotoStep(1);await gotoStep(2);await gotoStep(3);await get('play').click();await page.waitForFunction(()=>Number(document.getElementById('mk-6-1-32').dataset.u)>.53);await gotoStep(2);await gotoStep(1);await gotoStep(0);await page.keyboard.press('ArrowLeft');await page.locator('#mk-6-1-31.present').waitFor();
  console.log(`${mode} ${viewport.width} P32: source point order, opposite x, negative slope to positive v, position interval and reverse passed`);
}

async function checkSuperpositionP01(page,mode,viewport){
  const slide=page.locator('#mk-6-2-01.present'),get=id=>slide.locator('#vsum-'+id);
  await page.waitForFunction(()=>document.getElementById('mk-6-2-01')?.dataset.amp);
  await page.evaluate(()=>document.fonts.ready);
  const state=()=>slide.evaluate(el=>Object.fromEntries(['u','deg','x1','x2','x','y1','y2','y','amp'].map(k=>[k,Number(el.dataset[k])])));
  const approx=(a,b,eps=.0001)=>assert.ok(Math.abs(a-b)<eps,`${a} differs from ${b}`);
  const verify=async(u,deg)=>{
    const s=await state(),a=2*Math.PI*u,b=a+deg*Math.PI/180,x1=4*Math.cos(a),x2=3*Math.cos(b),y1=4*Math.sin(a),y2=3*Math.sin(b);
    approx(s.u,u);approx(s.deg,deg);approx(s.x1,x1);approx(s.x2,x2);approx(s.x,x1+x2);approx(s.y,y1+y2);approx(s.amp,Math.sqrt(25+24*Math.cos(deg*Math.PI/180)));
    for(const [i,x] of [[1,x1],[2,x2],[3,x1+x2]]){
      approx(Number(await get('trackdot'+i).getAttribute('cx')),667+27.5*x);
      approx(Number(await get('dot'+i).getAttribute('cx')),120+755*u);
      approx(Number(await get('dot'+i).getAttribute('cy')),509-89*x/7);
    }
    const end=(await get('vector3').getAttribute('d')).match(/[-+]?\d*\.?\d+(?:e[-+]?\d+)?/gi).map(Number);
    approx(end[2],208+16*(x1+x2));approx(end[3],190-16*(y1+y2));
    assert.equal(await get('amplitude').textContent(),'A = '+Math.sqrt(25+24*Math.cos(deg*Math.PI/180)).toFixed(2)+' cm');
    assert.equal(await slide.locator('.katex-error').count(),0);
  };
  const seek=async u=>{await get('time').evaluate((e,v)=>{e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}))},String(Math.round(1200*u)));};
  const phase=async deg=>{await get('phase').evaluate((e,v)=>{e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}))},String(deg));};
  const step=async n=>{await page.keyboard.press(n>Number(await slide.getAttribute('data-step'))?'ArrowRight':'ArrowLeft');await page.locator(`#mk-6-2-01.present[data-step="${n}"]`).waitFor()};
  const capture=async n=>{
    const b=await slide.evaluate(el=>{const scale=el.getBoundingClientRect().width/1600,story=el.querySelector('.vsum-story'),footer=el.querySelector('.vsum-foot'),lab=el.querySelector('.vsum-lab');return {gap:(footer.getBoundingClientRect().top-story.getBoundingClientRect().bottom)/scale,labGap:(el.getBoundingClientRect().bottom-lab.getBoundingClientRect().bottom)/scale,paragraphs:[...story.querySelectorAll('div:not([hidden])>p')].filter(e=>e.getClientRects().length).map(e=>parseFloat(getComputedStyle(e).fontSize))}});
    assert.ok(b.gap>=24,`§6.2 P01 step ${n} copy/footer gap ${b.gap}`);assert.ok(b.labGap>=20,`lab gap ${b.labGap}`);assert.ok(b.paragraphs.every(x=>x>=40));
    if(shots)await slide.screenshot({path:`${shots}/${mode}-${viewport.width}-6-2-p01-${n}.png`});
  };
  assert.equal(await page.locator('.reveal .slides>section').count(),1);
  assert.ok(await get('phase').isDisabled());assert.equal(await get('wave3').getAttribute('visibility'),'hidden');await verify(.125,90);await capture(0);
  await seek(.5);await verify(.5,90);await get('play').click();await page.waitForFunction(()=>Number(document.getElementById('mk-6-2-01').dataset.u)>.52);await get('play').click();const paused=(await state()).u;await page.waitForTimeout(110);assert.equal((await state()).u,paused);
  await get('reset').click();await verify(.125,90);
  await step(1);await verify(.125,90);assert.equal(await get('wave3').getAttribute('visibility'),'visible');assert.equal(await get('vector3').getAttribute('visibility'),'hidden');await capture(1);
  await step(2);await verify(.035,90);assert.equal(await get('vector3').getAttribute('visibility'),'visible');await capture(2);
  for(const d of [0,45,180]){await phase(d);for(const u of [0,.25,.5,.75,1]){await seek(u);await verify(u,d)}}
  await phase(180);await seek(.25);await capture('opposite');
  await get('reset').click();await verify(.035,90);await step(1);await step(0);await verify(.125,90);
  assert.equal(await get('wave3').getAttribute('visibility'),'hidden');
  if(mode==='dev'){await page.getByRole('button',{name:'编辑模式'}).waitFor();const response=await page.request.get(new URL('/__wuli-layout/vibrations-6-2',page.url()).href);assert.equal(response.ok(),true);assert.equal((await response.json()).layout.version,1)}
  console.log(`${mode} ${viewport.width} §6.2 P01: signed projections, sum curve, phasor and phase extremes, pause/reset and reverse passed`)
}
