import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { build, createServer, preview } from 'vite';
import { chromium } from 'playwright-core';

const course = '/courses/mechanics/kinematics-1-1/';
const shotDir = process.env.SLIDE_SCREENSHOTS;
const views = [{width:1600,height:900},{width:1024,height:768}];
const hex = /^#([a-f\d]{6})$/i;
function channels(color) {
  const match = hex.exec(color.trim());
  const nums = match ? match[1].match(/../g).map(x=>parseInt(x,16))
    : /^rgb\((\d+), (\d+), (\d+)\)$/.exec(color)?.slice(1).map(Number);
  assert.equal(nums?.length,3,`Expected opaque RGB: ${color}`);
  return nums;
}
function luminance(color) {
  return channels(color).reduce((sum,v,i)=>{
    const n=v/255;
    return sum+[.2126,.7152,.0722][i]*(n<=.04045?n/12.92:((n+.055)/1.055)**2.4);
  },0);
}
function contrast(a,b) {
  const [light,dark]=[luminance(a),luminance(b)].sort((x,y)=>y-x);
  return (light+.05)/(dark+.05);
}
const keyLabels = '.st-title, .st-meta span, .st-heading, .st-copy, .p7-step h3, .p7-step p, .p6-lesson h3, .p6-lesson p, .p6-math, .p6-alt-grid h3, .p6-alt-grid p, .p6-tuple, .st-foot p, .p6-var, .p6-label';
const keyMarks = '.p6-axis, .p6-tick, .p6-project, .p6-component, .p6-angle, .p6-height, .p6-point, .p6-origin';

async function check(page, mode, step) {
  const result=await page.locator('section.kin-study.present').evaluate((slide,{step,keyLabels,keyMarks})=>{
    const style=getComputedStyle(slide);
    const visible=s=>[...slide.querySelectorAll(s)].filter(el=>el.getClientRects().length>0 && getComputedStyle(el).visibility==='visible');
    const bounds=slide.getBoundingClientRect();
    return {id:slide.id,paper:style.backgroundColor,expected:style.getPropertyValue('--st-paper'),
      mathErrors:slide.querySelectorAll('.katex-error').length,
      labels:visible(step===null?'.st-title, .st-meta span':keyLabels).map(el=>{
        const rect=el.getBoundingClientRect();
        const clipped=rect.left<bounds.left-1 || rect.top<bounds.top-1 || rect.right>bounds.right+1 || rect.bottom>bounds.bottom+1;
        return {label:el.textContent,clipped,ink:el instanceof SVGElement?getComputedStyle(el).fill:getComputedStyle(el).color};
      }),
      marks:step===null?[]:visible(keyMarks).map(el=>{
        const cs=getComputedStyle(el);
        return {label:el.getAttribute('class'),ink:cs.fill==='none'?cs.stroke:cs.fill};
      })};
  },{step,keyLabels,keyMarks});
  const context=`${mode} ${result.id}${step===null?'':` step ${step+1}`}`;
  assert.deepEqual(channels(result.paper),channels(result.expected),`${context}: background ${result.paper} does not match ${result.expected}`);
  assert.equal(result.mathErrors,0,context);
  assert.ok(result.labels.length>=3,`${context}: missing title or labels`);
  for(const {label,ink,clipped} of result.labels){
    assert.ok(!clipped,`${context}: clipped label ${label}`);
    assert.ok(contrast(ink,result.paper)>=4.5,`${context}: unreadable label ${label}: ${ink} on ${result.paper}`);
  }
  for(const {label,ink} of result.marks){
    assert.ok(contrast(ink,result.paper)>=3,`${context}: unreadable mark ${label}`);
  }
}

async function checkFormulaMarquee(page, panel, slide, step) {
  const beat=slide.locator(`.p6-lesson [data-beat="${step}"]`);
  const h=beat.locator('h3'),p=beat.locator('p'),formula=beat.locator('.katex');
  const elements=[h,p,formula];
  const before=await Promise.all(elements.map(el=>el.boundingBox()));
  // Select the visible heading, prose, and formula without including the
  // full-width grid cell. This also exercises KaTeX's outer inline wrapper.
  const ink=await Promise.all([h,p].map(el=>el.evaluate(node=>{
    const r=document.createRange();r.selectNodeContents(node);
    return r.getBoundingClientRect().toJSON();
  })));
  const x=Math.min(ink[0].left,ink[1].left,before[2].x)-12;
  const y=Math.min(ink[0].top,ink[1].top,before[2].y)-12;
  const right=Math.max(ink[0].right,ink[1].right,before[2].x+before[2].width)+12;
  const bottom=Math.max(ink[0].bottom,ink[1].bottom,before[2].y+before[2].height)+12;
  const drag=async(x,y,endX,endY)=>{
    await page.mouse.move(x,y);
    await page.mouse.down();
    await page.mouse.move(endX,endY,{steps:5});
    await page.mouse.up();
  };
  await panel.locator('[data-we="marquee"]').click();
  await drag(x,y,right,bottom);
  assert.match(await panel.locator('[data-we="selection"]').textContent(),/已选中 3 个元素/);
  async function checkOffsets(dx,dy) {
    for(const [i,el] of elements.entries()){
      const actual=await el.boundingBox(),start=before[i];
      assert.ok(Math.abs(actual.x-start.x-dx)<1.5 && Math.abs(actual.y-start.y-dy)<1.5,
        `P06 step ${step+1}: marquee ${['heading','prose','visible formula'][i]} must move by (${dx}, ${dy}), got (${actual.x-start.x}, ${actual.y-start.y})`);
    }
  }
  const cx=(ink[1].left+ink[1].right)/2,cy=(ink[1].top+ink[1].bottom)/2;
  await drag(cx,cy,cx+32,cy);
  await checkOffsets(32,0);
  await drag(cx+32,cy,cx-24,cy);
  await checkOffsets(-24,0);
  const undo=panel.getByRole('button',{name:'撤销',exact:true});
  await undo.click();
  await checkOffsets(32,0);
  await undo.click();
  await checkOffsets(0,0);
}

async function checkFormulaDrag(page) {
  await page.locator('.we-entry').click();
  const panel=page.getByRole('complementary',{name:'课件编辑模式'});
  await panel.getByText('排版工作台').waitFor();
  for(let step=0;step<3;step++){
    if(step) await panel.getByRole('button',{name:/下一步/}).click();
    const slide=page.locator(`#mk-1-1-06.present[data-step="${step}"]`);
    const formula=slide.locator(`.p6-lesson [data-beat="${step}"] .p6-math .katex`);
    const displayBefore=await formula.evaluate(el=>getComputedStyle(el).display);
    const before=await formula.boundingBox();
    const copy=slide.locator(`.p6-lesson [data-beat="${step}"] > p`);
    const copyBefore=await copy.boundingBox();
    const {x,y,width,height}=before;
    await page.mouse.move(x+width/2,y+height/2);
    await page.mouse.down();
    await page.mouse.move(x+width/2+30,y+height/2+16,{steps:5});
    await page.mouse.up();
    assert.match(await panel.locator('[data-we="selection"]').textContent(),/公式/);
    const moved=await formula.boundingBox();
    assert.ok(Math.abs(moved.x-x-30)<1.5 && Math.abs(moved.y-y-16)<1.5,'Drag must move the visible formula');
    const copyAfter=await copy.boundingBox();
    assert.ok(Math.abs(copyAfter.y-copyBefore.y)<1.5 && Math.abs(copyAfter.x-copyBefore.x)<1.5,'Formula drag must not move the text above it');
    await panel.getByRole('button',{name:'撤销',exact:true}).click();
    assert.equal(await formula.evaluate(el=>getComputedStyle(el).display),displayBefore);
    const restored=await formula.boundingBox();
    assert.ok(Math.abs(restored.x-x)<1.5 && Math.abs(restored.y-y)<1.5,'Undo must restore the position');
    await checkFormulaMarquee(page,panel,slide,step);
  }
  await panel.getByRole('button',{name:'返回放映'}).click();
}

let dev,prod,browser;
try {
  await build({logLevel:'error'});
  // Vite's build sets NODE_ENV to production in this process. Enable the
  // local-only editor in the dev server without affecting the built preview.
  process.env.NODE_ENV='development';
  dev=await createServer({logLevel:'error',server:{host:'127.0.0.1',port:0}});
  await dev.listen();
  prod=await preview({logLevel:'error',preview:{host:'127.0.0.1',port:0}});
  browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH});
  if(shotDir) await mkdir(shotDir,{recursive:true});
  for(const [mode,server] of [['dev',dev],['preview',prod]]){
    const origin=server.resolvedUrls.local[0].replace(/\/$/,'');
    if(mode==='dev'){
      const editor=await browser.newPage({viewport:views[0],reducedMotion:'reduce'});
      editor.setDefaultTimeout(12000);
      try{
        await editor.goto(origin+course+'#/mk-1-1-06');
        await editor.waitForFunction(()=>!document.documentElement.hasAttribute('data-wuli-startup'));
        await editor.evaluate(()=>document.fonts.ready);
        await checkFormulaDrag(editor);
      }finally{await editor.close();}
    }
    const routes=await browser.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'});
    routes.setDefaultTimeout(12000);
    try {
      await routes.goto(origin+'/index.html#courses');
      await routes.getByRole('link',{name:'进入第一章'}).click();
      await routes.getByRole('heading',{name:'分节目录'}).waitFor();
      assert.equal(await routes.locator('.chapter-sections > li').count(),6);
      await routes.evaluate(()=>document.fonts.ready);
      const numbers=await routes.locator('.chapter-number').evaluateAll(labels=>labels.map(el=>{
        const css=getComputedStyle(el),box=el.getBoundingClientRect();
        return [css.fontFamily,css.fontSize,css.fontWeight,css.fontVariantNumeric,box.width,box.height];
      }));
      assert.equal(numbers.length,6);
      assert.ok(numbers.every(metrics=>metrics.join('|')===numbers[0].join('|')),'Section numbers must share the same type and dimensions');
      assert.equal(await routes.evaluate(()=>document.documentElement.scrollWidth),390);
      await routes.locator('.chapter-stars img').evaluate(img=>img.decode());
      assert.equal(await routes.locator('.chapter-sections a').count(),6);
      await routes.getByRole('link',{name:/§1\.1.*打开课件/}).click();
      await routes.locator('#mk-1-1-01.present').waitFor();
      await routes.getByRole('link',{name:/返回章节/}).click();
      for(const n of [2,3,4,5,6]){
        await routes.locator('.chapter-sections a').nth(n-1).click();
        await routes.getByText('这一节的课件尚未发布。').waitFor();
        assert.ok(new URL(routes.url()).pathname.endsWith(`/kinematics-1-${n}/index.html`));
        await routes.getByRole('link',{name:/返回分节目录/}).click();
        await routes.getByRole('heading',{name:'分节目录'}).waitFor();
      }
    } finally { await routes.close(); }
    for(const viewport of views){
      const page=await browser.newPage({viewport,reducedMotion:'reduce'});
      page.setDefaultTimeout(12000);
      const errors=[];
      page.on('pageerror',error=>errors.push(error.message));
      const next=()=>page.keyboard.press('ArrowRight');
      const goto=async n=>{
        const id=`mk-1-1-${String(n).padStart(2,'0')}`;
        await page.goto(origin+course+'?slide-check='+n+'#/'+id);
        await page.locator(`#${id}.present`).waitFor();
        await page.waitForFunction(()=>!document.documentElement.hasAttribute('data-wuli-startup'));
        await page.evaluate(()=>document.fonts.ready);
      };
      try {
        // Check each retained slide and its teaching beats, not only the page count.
        await goto(5);
        const ids=await page.locator('.reveal .slides > section').evaluateAll(slides=>slides.map(s=>s.id));
        assert.deepEqual(ids,Array.from({length:11},(_,i)=>`mk-1-1-${String(i+1).padStart(2,'0')}`));
        for(const n of [5,6,7,8,9,10,11]){
          await goto(n);
          const slide=page.locator('section.kin-study.present');
          const beats=await slide.locator('.st-cues .fragment').count()+1;
          for(let step=0;step<beats;step++){
            if(step>0) await next();
            await page.locator(`section.kin-study.present[data-step="${step}"]`).waitFor();
            await check(page,mode,step);
          }
        }
        // The last beat of P11 must stop, not enter a leftover review or assignment slide.
        assert.equal(await page.locator('[data-action="next"]').isDisabled(),true);
        await next();
        assert.equal(await page.locator('section.present').getAttribute('id'),'mk-1-1-11');
        await goto(6);
        for(const full of [false,true]){
          if(full) {
            await page.getByRole('button',{name:'全屏放映'}).click();
            await page.waitForFunction(()=>Boolean(document.fullscreenElement));
          }
          for(let step=0;step<4;step++){
            if(step>0) await next();
            await page.locator(`#mk-1-1-06.present[data-step="${step}"]`).waitFor();
            await check(page,`${mode} ${viewport.width}×${viewport.height}${full?' fullscreen':''}`,step);
            if(shotDir){
              await page.locator('#mk-1-1-06.present').screenshot({
                path:`${shotDir}/${mode}-${viewport.width}-${full?'full':'window'}-p6-${step+1}.png`
              });
            }
          }
          if(!full){
            // The previous-key path must reveal the same content and restore phase zero.
            for(let step=2;step>=0;step--){
              await page.keyboard.press('ArrowLeft');
              await page.locator(`#mk-1-1-06.present[data-step="${step}"]`).waitFor();
            }
          }
        }
        assert.deepEqual(errors,[],mode);
        console.log(`${mode} ${viewport.width}×${viewport.height}: P05–P11 all retained beats; P06 in window + fullscreen`);
      } finally { await page.close(); }
    }
  }
} finally {
  await browser?.close();
  await dev?.close();
  if(prod) await new Promise((resolve,reject)=>prod.httpServer.close(err=>err?reject(err):resolve()));
}
