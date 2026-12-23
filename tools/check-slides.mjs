import {checkText} from './check-text.mjs';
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
const keyLabels = '.st-title, .st-meta span, .st-heading, .st-copy, .p7-step h3, .p7-step p, .p6-lesson h3, .p6-lesson p, .p6-math, .p6-alt-grid h3, .p6-alt-grid p, .p6-tuple, .st-foot p, .p6-var, .p6-read, .p6-number';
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

async function checkCoordinates(page,step){
  const slide=page.locator('#mk-1-1-06.present');
  const button=slide.locator('#p6-switch');
  if(step===3){
    assert.equal(await button.isVisible(),false);
    assert.equal(await slide.locator('.p6-alt-grid svg:visible').count(),3);
    return;
  }
  const point=slide.locator('.p6-tracer:visible .p6-point');
  if(step===0){
    const geometry=await slide.locator('#p6-ruler-generated').evaluate(ruler=>{
      const svg=ruler.ownerSVGElement;
      const center=el=>{
        const b=el.getBoundingClientRect();
        return b.left+b.width/2;
      };
      const o=svg.querySelector('.p6-origin');
      const b=o.getBoundingClientRect(), y=b.top+b.height/2;
      const screen=(el,p)=>p.matrixTransform(el.getScreenCTM());
      const axis=svg.querySelector('.p6-axis');
      const start=screen(axis,axis.getPointAtLength(0));
      const guide=svg.querySelector('.p6-component');
      const from=screen(guide,guide.getPointAtLength(0));
      const point=svg.querySelector('.p6-point').getBoundingClientRect();
      const aligned=Math.abs(start.y-y)<0.2 && Math.abs(from.y-y)<0.2 &&
        Math.abs(from.x-center(o))<0.2 && Math.abs(point.top+point.height/2-y)<0.2;
      const ticks=[...ruler.querySelectorAll('line')];
      const anchors=[...ruler.querySelectorAll('.p6-major-tick')];
      anchors.splice(4,0,o);
      const labels=[...svg.querySelectorAll('#p6-ruler-labels text')];
      return [ticks.length,anchors.length,labels.length,aligned,
        ticks.every(t=>Math.abs(t.getBoundingClientRect().bottom-y)<0.2),
        labels.every((l,i)=>Math.abs(center(l)-center(anchors[i]))<1 && l.getBoundingClientRect().top>b.bottom)];
    });
    assert.deepEqual(geometry,[32,9,9,true,true,true]);
  }
  const before=await point.boundingBox();
  const pose=()=>point.evaluate(el=>{
    const matrix=el.getCTM();
    const svg=el.ownerSVGElement;
    const local=svg.getCTM().inverse().multiply(matrix);
    const p=new DOMPoint(el.cx.baseVal.value,el.cy.baseVal.value).matrixTransform(local);
    return [p.x,p.y].map(v=>Math.round(v*100)/100);
  });
  const initial=[[792,244],[702,110],[660,145]][step];
  assert.deepEqual(await pose(),initial);
  await button.click();
  assert.equal(await slide.getAttribute('data-step'),String(step));
  assert.equal(await slide.locator('.p6-read:visible').textContent(),['P(−3)','P(3, −2)','P(3, 2, −2)'][step]);
  const after=await point.boundingBox();
  assert.deepEqual(await pose(),[[168,244],[702,410],[660,455]][step]);
  const fixed=step===0?'y':'x';
  assert.ok(Math.abs(after[fixed]-before[fixed])<.1);
  assert.ok(step===0?after.x<before.x:after.y>before.y);
  await check(page,'P06 negative coordinate',step);
  await button.click();
  const restored=await point.boundingBox();
  assert.deepEqual(await pose(),initial);
  assert.ok(Math.hypot(before.x-restored.x,before.y-restored.y)<.1);
}

async function drag(page,x,y,endX,endY){
  await page.mouse.move(x,y);
  await page.mouse.down();
  await page.mouse.move(endX,endY,{steps:5});
  await page.mouse.up();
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
  await panel.locator('[data-we="marquee"]').click();
  await drag(page,x,y,right,bottom);
  assert.match(await panel.locator('[data-we="selection"]').textContent(),/已选中 3 个元素/);
  async function checkOffsets(dx,dy) {
    for(const [i,el] of elements.entries()){
      const actual=await el.boundingBox(),start=before[i];
      assert.ok(Math.abs(actual.x-start.x-dx)<1.5 && Math.abs(actual.y-start.y-dy)<1.5,
        `P06 step ${step+1}: marquee ${['heading','prose','visible formula'][i]} must move by (${dx}, ${dy}), got (${actual.x-start.x}, ${actual.y-start.y})`);
    }
  }
  const cx=(ink[1].left+ink[1].right)/2,cy=(ink[1].top+ink[1].bottom)/2;
  await drag(page,cx,cy,cx+32,cy);
  await checkOffsets(32,0);
  await drag(page,cx+32,cy,cx-24,cy);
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

async function checkCircleEditor(page) {
  await page.locator('.we-entry').click();
  const ui=key=>page.locator(`[data-we="${key}"]`);
  await ui('next').click();
  const slide=page.locator('#mk-1-1-10.present[data-step="1"]');
  await slide.waitFor();
  // Include scaling outside Reveal, so a mix of screen and canvas units fails.
  await page.addStyleTag({content:'body.we-active .reveal {scale: .9; transform-origin: 0 0;}'});
  const frame=await slide.boundingBox(),s=frame.width/1600;
  const svg=await slide.locator('#st-circle-figure svg').boundingBox();
  const control=await slide.locator('.st-circle-control').boundingBox();
  const elements=['#st-circle-figure circle:first-of-type','#st-circle-point','#st-circle-time'];
  const read=()=>Promise.all(elements.map(selector=>slide.locator(selector).boundingBox()));
  const start=await read();
  const x=(Math.min(svg.x,control.x)-frame.x)/s,y=(Math.min(svg.y,control.y)-frame.y)/s;
  async function verify(dx,dy){
    const boxes=await read();
    for(const [i,r] of boxes.entries()){
      assert.ok(Math.abs((r.x-start[i].x)/s-dx)<.2&&Math.abs((r.y-start[i].y)/s-dy)<.2,
        `P10: ${elements[i]} should move by (${dx}, ${dy}) in canvas units`);
    }
    assert.ok(Math.abs(Number(await ui('x').inputValue())-x-dx)<.2,'P10 absolute X');
    assert.ok(Math.abs(Number(await ui('y').inputValue())-y-dy)<.2,'P10 absolute Y');
  }
  // Enclose all the ink, leaving some empty SVG margin outside the marquee.
  await ui('marquee').click();
  await drag(page,svg.x+45*s,svg.y-12*s,svg.x+svg.width+8*s,control.y+control.height+12*s);
  assert.match(await ui('selection').textContent(),/已选中 2 个元素/);
  await verify(0,0);
  for(let i=0;i<5;i++)await page.keyboard.press('Shift+ArrowLeft');
  await page.keyboard.press('ArrowDown');
  await verify(-50,1);
  // Start in blank space between the visible circle and the slider.
  const a=Math.round(control.x+80*s),b=Math.round(control.y-35*s);
  await drag(page,a,b,a+32,b-12);
  await verify(-50+32/s,1-12/s);
  await ui('undo').click();
  await verify(-50,1);
  await ui('redo').click();
  await verify(-50+32/s,1-12/s);
  for(const [axis,value] of [['x',x-25.5],['y',y+8]]){
    await ui(axis).fill(String(value));
    await ui(axis).press('Enter');
  }
  await verify(-25.5,8);
  await ui('undo-all').click();
  await verify(0,0);
  await ui('exit').click();
}


async function checkDisplacement(browser,origin,mode,viewport,shotDir){
  const page=await browser.newPage({viewport,reducedMotion:viewport.width===1600?'no-preference':'reduce'});
  page.setDefaultTimeout(10000);
  const errors=[];
  page.on('pageerror',error=>errors.push(error.message));
  try{
    await page.goto(origin+'/courses/mechanics/kinematics-1-2/?slide-check=p02#/mk-1-2-02');
    const slide=page.locator('#mk-1-2-02.present');
    await slide.waitFor();
    await page.waitForFunction(()=>!document.documentElement.hasAttribute('data-wuli-startup'));
    await page.evaluate(()=>document.fonts.ready);
    const ids=await page.locator('.reveal .slides>section').evaluateAll(nodes=>nodes.map(node=>node.id));
    assert.deepEqual(ids,['mk-1-2-01','mk-1-2-02','mk-1-2-03','mk-1-2-04','mk-1-2-05','mk-1-2-06','mk-1-2-07','mk-1-2-08','mk-1-2-09','mk-1-2-10']);
    for(const step of [0,1,2,3,2,1,0,1,2]){
      const previous=Number(await slide.getAttribute('data-step'));
      if(step!==previous)await page.keyboard.press(step>previous?'ArrowRight':'ArrowLeft');
      await page.waitForFunction(s=>document.querySelector('#mk-1-2-02').dataset.step===String(s),step);
      assert.equal(await slide.locator('#vectorLayer').isVisible(),step>=1);
      assert.equal(await slide.locator('#d02-formula').isVisible(),step===2);
      assert.equal(await slide.locator('#d02-bound').isVisible(),step>=3);
      assert.equal(await slide.locator('.katex-error').count(),0);
      const title=slide.locator('.d02-title');
      assert.ok(parseFloat(await title.evaluate(el=>getComputedStyle(el).fontSize))>=64);
      const lead=slide.locator('.d02-lead');
      assert.ok(parseFloat(await lead.evaluate(el=>getComputedStyle(el).fontSize))>=40);
      if(shotDir)await slide.screenshot({path:`${shotDir}/${mode}-${viewport.width}-p02-step-${step}.png`});
    }
    const deltaBefore=await slide.locator('#displacementVector').getAttribute('d');
    const endpoint=slide.locator("#traveller");
    const posPBefore=await slide.locator('#rP').getAttribute('d');
    const posQBefore=await slide.locator('#rQ').getAttribute('d');
    for(const [route,length] of [['direct','650 m'],['street','850 m'],['park','1050 m']]){
      await slide.locator(`button[data-route="${route}"]`).click();
      assert.equal(await slide.getAttribute('data-route'),route);
      await page.waitForSelector('#mk-1-2-02[data-animation="done"]');
      assert.deepEqual(await endpoint.evaluate(el=>[el.cx.baseVal.value,el.cy.baseVal.value]),[1400,250]);
      assert.equal(await slide.locator('#route-length').textContent(),length);
      assert.equal(await slide.locator(`button[data-route="${route}"]`).getAttribute('aria-pressed'),'true');
      assert.equal(await slide.locator('#displacementVector').getAttribute('d'),deltaBefore);
      assert.equal(await slide.locator('#displacement-length').textContent(),'650 m');
    }
    await slide.locator('#origin-toggle').click();
    if(shotDir)await slide.screenshot({path:`${shotDir}/${mode}-${viewport.width}-shift.png`});
    assert.notEqual(await slide.locator('#rP').getAttribute('d'),posPBefore);
    assert.notEqual(await slide.locator('#rQ').getAttribute('d'),posQBefore);
    assert.equal(await slide.locator('#displacementVector').getAttribute('d'),deltaBefore);
    assert.match(await slide.locator('#origin-note').textContent(),/位移不变/);
    await slide.locator('#origin-toggle').click();
    assert.equal(await slide.locator('#rP').getAttribute('d'),posPBefore);
    assert.equal(await slide.locator('#rQ').getAttribute('d'),posQBefore);
    await page.keyboard.press('ArrowRight');
    await page.waitForSelector('#d02-bound:visible');
    await page.keyboard.press('ArrowRight');
    const orbit=page.locator('#mk-1-2-03.present');
    await orbit.waitFor();
    for(const step of [0,1,2,3,2,1,0]){
      const previous=Number(await orbit.getAttribute('data-step'));
      if(step!==previous)await page.keyboard.press(step>previous?'ArrowRight':'ArrowLeft');
      await page.waitForFunction(i=>document.querySelector('.orbit').dataset.step===String(i)&&
        document.querySelector('#o-length').textContent===['0 m','7.07 m','10 m','10 m'][i],step);
      assert.equal(await orbit.locator('.katex-error').count(),0);
      assert.equal(await orbit.locator('input').isVisible(),step===3);
      if(step===3){
        for(const [angle,length] of [[0,0],[60,5],[90,7.07],[180,10]]){
          await orbit.locator('input').fill(String(angle));
          assert.equal(await orbit.locator('#o-length').textContent(),length+' m');
          assert.equal(await orbit.locator('#o-diff').textContent(),'0 m');
        }
        await orbit.locator('input').blur();
      }
    }
    console.log(mode,viewport.width,'P03 angle and chord passed');
    for(let i=0;i<4;i++)await page.keyboard.press('ArrowRight');
    const swim=page.locator('#mk-1-2-04.present');
    await swim.waitFor();
    for(const step of [0,1,2,3,2,1,0]){
      const prev=Number(await swim.getAttribute('data-step'));
      if(prev!==step)await page.keyboard.press(prev<step?'ArrowRight':'ArrowLeft');
      await page.waitForSelector('#mk-1-2-04[data-step="'+step+'"]');
      assert.equal(await swim.locator('.katex-error').count(),0);
      assert.equal(await swim.locator('#sw-vector').isVisible(),step>0);
      if(step===3){
        for(const [back,time,v] of [[0,25,2],[30,40,0.5],[50,50,0]]){
          await swim.locator('input').fill(String(back));
          assert.equal(await swim.locator('#sw-time').textContent(),time+' s');
          assert.equal(await swim.locator('#sw-v').textContent(),v+' m/s'+(v?'　向右':''));
          assert.equal(await swim.locator('#sw-vector').isVisible(),back<50);
        }
        await swim.locator('input').blur();
      }
    }
    console.log(mode,viewport.width,'P04 return distance, time and velocity passed');
    for(let i=0;i<4;i++)await page.keyboard.press('ArrowRight');
    const instant=page.locator('#mk-1-2-05.present');
    await instant.waitFor();
    for(const step of [0,1,2,3,2,1,0]){
      const prev=Number(await instant.getAttribute('data-step'));
      if(prev!==step)await page.keyboard.press(prev<step?'ArrowRight':'ArrowLeft');
      await page.waitForSelector('#mk-1-2-05[data-step="'+step+'"]');
      assert.equal(await instant.locator('.katex-error').count(),0);
      assert.equal(await instant.locator('#i-arrow').isVisible(),step>0);
      if(step===2){
        const error=await instant.locator('#i-path').evaluate(path=>{
          const len=path.getTotalLength();
          return Math.max(...[.1,.25,.5,.75,.9].map(f=>{
            const {x,y}=path.getPointAtLength(f*len),u=(x-875)/705;
            return Math.abs(y-(555-235*u*(4-5*u)));
          }));
        });
        assert.ok(error<.5);
        await page.waitForFunction(()=>document.querySelector('#i-time').textContent==='0.20 s');
        for(const [dt,speed] of [[80,'3.00'],[20,'4.24'],[1,'4.96']]){
          await instant.locator('input').fill(String(dt));
          assert.equal(await instant.locator('#i-speed').textContent(),speed+' m/s');
          const x=Number(await instant.locator('#i-end').getAttribute('cx'));
          assert.ok(Math.abs(x-875-7.05*dt)<.01);
        }
        await instant.locator('input').blur();
      }
      if(step===3){
        assert.equal(await instant.locator('#i-marker').isVisible(),false);
        assert.equal(await instant.locator('#i-tip').getAttribute('transform'),'translate(510 0)');
      }
    }
    console.log(mode,viewport.width,'P05 chord, velocity limit and reverse passed');
    for(let i=0;i<4;i++)await page.keyboard.press('ArrowRight');
    const bend=page.locator('#mk-1-2-06.present');
    await bend.waitFor();
    for(const step of [0,1,2,3,2,1,0]){
      const prev=Number(await bend.getAttribute('data-step'));
      if(step!==prev)await page.keyboard.press(prev<step?'ArrowRight':'ArrowLeft');
      await page.waitForSelector('#mk-1-2-06[data-step="'+step+'"]');
      assert.equal(await bend.locator('.katex-error').count(),0);
      assert.equal(await bend.locator('#b-vectors').isVisible(),step>0);
      assert.equal(await bend.locator('#b-delta').isVisible(),step===3);
      if(step===0){
        await bend.locator('#b-replay').click();
        await page.waitForFunction(()=>document.querySelector('#b-car').getAttribute('transform').endsWith('rotate(0)'));
      }
      if(step===2){
        await page.waitForFunction(()=>document.querySelector('#b-second').getAttribute('transform')==='translate(930 585)');
        for(const dir of ['nw','ne','se']){
          await bend.locator('[data-dir="'+dir+'"]').click();
          assert.equal(await bend.locator('#b-delta').isVisible(),dir==='se');
          assert.ok((await bend.locator('#b-feedback').textContent()).length);
        }
      }
    }
    console.log(mode,viewport.width,'P06 quarter turn, vector translation and quiz passed');
    for(let i=0;i<4;i++)await page.keyboard.press('ArrowRight');
    const accel=page.locator('#mk-1-2-07.present');
    await accel.waitFor();
    const time=accel.locator('input');
    for(const step of [0,1,2,3,2,1,0]){
      const prev=Number(await accel.getAttribute('data-step'));
      if(prev!==step)await page.keyboard.press(prev<step?'ArrowRight':'ArrowLeft');
      await page.waitForSelector('#mk-1-2-07[data-step="'+step+'"]');
      assert.equal(await accel.locator('.katex-error').count(),0);
      assert.equal(await accel.locator('#ac-velocity').isVisible(),step===3);
      assert.equal(await time.isVisible(),step===1||step===3);
      if(step===1||step===3){
        await page.waitForFunction(v=>document.querySelector('.accel input').value===v,step===1?'10':'20');
        for(const n of step===1?[40,10,1]:[0,20,40]){
          await time.fill(String(n));
          const t=n/10,w=Math.PI/8;
          const expected=step===1?Math.hypot(20*Math.sin(w*t),20*(Math.cos(w*t)-1))/t:20*w;
          assert.equal(await accel.locator('#ac-value').textContent(),expected.toFixed(3)+' m/s²');
          const angle=await accel.locator('#ac-vector').evaluate(el=>el.transform.baseVal.getItem(1).angle);
          assert.equal(angle,step===1?11.25*t:22.5*t);
        }
        await time.blur();
      }
      if(step===2)assert.equal(await accel.locator('#ac-value').textContent(),'7.854 m/s²');
    }
    console.log(mode,viewport.width,'P07 acceleration magnitude, direction and limit passed');
    for(let i=0;i<4;i++)await page.keyboard.press('ArrowRight');
    const curve=page.locator('#mk-1-2-08.present');
    await curve.waitFor();
    for(const step of [0,1,2,3,2,1,0]){
      const prev=Number(await curve.getAttribute('data-step'));
      if(prev!==step)await page.keyboard.press(prev<step?'ArrowRight':'ArrowLeft');
      await page.waitForSelector('#mk-1-2-08[data-step="'+step+'"]');
      assert.equal(await curve.locator('.katex-error').count(),0);
      assert.equal(await curve.locator('#cc-result').isVisible(),step===3);
      if(step===2){
        await page.waitForFunction(()=>document.querySelector('#cc-change').style.opacity==='1');
        const tip=await curve.locator('#cc-next').evaluate(el=>
          new DOMPoint(156.525,0).matrixTransform(el.transform.baseVal.consolidate().matrix).toJSON());
        assert.ok(Math.hypot(tip.x-1300,tip.y-500)<.01);
      }
      if(step===3){
        for(const sign of [0,1,-1]){
          const button=curve.locator('[data-trend="'+sign+'"]');
          await button.click();
          assert.equal(await button.getAttribute('aria-pressed'),'true');
          const tip=await curve.locator('#cc-arrow').evaluate(el=>{
            const end=el.querySelector('#cc-tip').transform.baseVal.getItem(0).matrix.e;
            return new DOMPoint(end,0).matrixTransform(el.transform.baseVal.consolidate().matrix).toJSON();
          });
          assert.ok(Math.hypot(tip.x-1160-205*sign,tip.y-365)<.01);
        }
      }
    }
    console.log(mode,viewport.width,'P08 velocity difference and three acceleration directions passed');
    for(let i=0;i<4;i++)await page.keyboard.press('ArrowRight');
    const lp=page.locator('#mk-1-2-09.present');
    await lp.waitFor();
    for(const n of [1,3,2,4,1]){
      const button=lp.locator('[data-turn="'+n+'"]');
      await button.click();
      await page.waitForSelector('#mk-1-2-09[data-step="'+n+'"][data-motion="done"]');
      assert.equal(await button.getAttribute('aria-pressed'),'true');
      assert.equal(await lp.locator('#lp-vector').isVisible(),n%2===1);
      assert.equal(await lp.locator('#lp-dot').getAttribute('transform'),'rotate('+180*n+')');
      assert.equal(await lp.locator('#lp-extra').getAttribute('stroke-dasharray'),Math.max(0,n/2-1)+' 2');
      assert.equal(await lp.locator('table').isVisible(),n===4);
    }
    await page.keyboard.press('ArrowLeft');
    await page.waitForSelector('#mk-1-2-09[data-step="0"]');
    assert.equal(await lp.locator('.katex-error').count(),0);
    console.log(mode,viewport.width,'P09 four playback intervals, displacement and reverse passed');
    for(let i=0;i<5;i++)await page.keyboard.press('ArrowRight');
    const xa=page.locator('#mk-1-2-10.present');
    await xa.waitFor();
    for(const step of [0,1,2,3,2,1,0]){
      const prev=Number(await xa.getAttribute('data-step'));
      if(prev!==step)await page.keyboard.press(prev<step?'ArrowRight':'ArrowLeft');
      await page.waitForSelector('#mk-1-2-10[data-step="'+step+'"]');
      assert.equal(await xa.locator('.katex-error').count(),0);
      assert.equal(await xa.locator('.xa-km').isVisible(),step!==0);
      if(step===2){
        for(const [n,value] of [[0,2],[200,0],[400,-2]]){
          await xa.locator('input').fill(String(n));
          assert.ok((await xa.locator('#xa-value').textContent()).endsWith(value.toFixed(2)+' km'));
        }
        await xa.locator('input').blur();
      }
      if(step===3)assert.equal(await xa.locator('#xa-zero').getAttribute('transform'),'translate(795 500)');
    }
    console.log(mode,viewport.width,'P10 distance difference passed');
    await page.goto(origin+'/courses/mechanics/kinematics-1-3/#/mk-1-3-01');
    const axes=page.locator('#mk-1-3-01.present');
    await axes.locator('#drawing circle').first().waitFor();
    if(mode==='dev')await page.locator('.we-entry').waitFor();
    for(const [choice,hint] of [[1,'x 坐标'],[2,'y 坐标'],[0,'高度']]){
      await axes.locator('.quiz button').nth(choice).click();
      assert.ok((await axes.locator('output').textContent()).includes(hint));
    }
    await axes.locator('.view').click();
    await page.waitForFunction(()=>document.querySelector('#drawing circle').getAttribute('cx')==='1350');
    const points=await axes.locator('#drawing circle[r="10"]').evaluateAll(nodes=>nodes.map(p=>[+p.getAttribute('cx'),+p.getAttribute('cy')]));
    assert.deepEqual(points,[[1350,705],[1049,189]]);
    for(const n of [1,2,3,4,5,4,3,2,1,0]){
      await page.keyboard.press(n>Number(await axes.getAttribute('data-step'))?'ArrowRight':'ArrowLeft');
      await page.waitForSelector('#mk-1-3-01[data-step="'+n+'"]');
      assert.equal(await axes.locator('.answer').isVisible(),n===5);
      assert.equal(await axes.locator('.measure').count(),n===0?0:2);
      assert.equal(await axes.locator('.katex-error').count(),0);
    }
    await axes.locator('.view').click();
    await page.waitForFunction(()=>document.querySelector('#drawing').textContent.includes('z'));
    assert.equal(await axes.locator('output').textContent(),'');
    console.log(mode,viewport.width,'§1.3 P01 quiz, projection, components and direction passed');
    for(let i=0;i<6;i++)await page.keyboard.press('ArrowRight');
    const flight=page.locator('#mk-1-3-02.present');
    await flight.waitFor();
    assert.equal(await flight.locator('#fl-trail use').count(),21);
    for(const [index,hint] of [[0,'间距'],[1,'向右']]){
      await flight.locator('button').nth(index).click();
      assert.ok((await flight.locator('output').textContent()).includes(hint));
    }
    for(const step of [1,2,3,4,3,2,1,0]){
      const before=Number(await flight.getAttribute('data-step'));
      await page.keyboard.press(before<step?'ArrowRight':'ArrowLeft');
      await page.waitForSelector('#mk-1-3-02[data-step="'+step+'"]');
      assert.equal(await flight.locator('.katex-error').count(),0);
      assert.equal(await flight.locator('input').isVisible(),[1,3,4].includes(step));
      if(!step)continue;
      assert.ok((await flight.locator('#fl-key').textContent()).includes(step===1?'平均':'瞬时'));
      const cases=step===1?[[1,'−5.0'],[0.1,'−0.5']]:step===2?[[1,'0.0']]:
        [[0,'10.0'],[0.5,'5.0'],[1,'0.0'],[1.5,'−5.0'],[2,'−10.0']];
      for(const [t,vy] of cases){
        if(step!==2)await flight.locator('input').fill(String(t));
        const values=await flight.locator('#fl-read span').allTextContents();
        assert.ok(values[1].endsWith('= '+vy));
        if(step===4 && (t===0.5||t===1.5))assert.ok(values[2].includes('9.43'));
        const head=await flight.locator('#fl-arrows path').last().evaluate(el=>{
          const p=el.getPointAtLength(0).matrixTransform(el.transform.baseVal.consolidate().matrix);
          return [Math.round(p.x),Math.round(p.y)];
        });
        const time=step===1?1:t;
        assert.deepEqual(head,[76+288*time+96,450-180*time*(2-time)-12*Number(vy.replace('−','-'))]);
        assert.ok(head[1]<606);
      }
      await flight.locator('input').blur();
    }
    await page.keyboard.press('ArrowLeft');
    await axes.waitFor();
    console.log(mode,viewport.width,'§1.3 P02 strobe, secant, velocity and reverse passed');
    for(let i=0;i<6;i++)await page.keyboard.press('ArrowRight');
    const vole=page.locator('#mk-1-3-03.present');
    await vole.waitFor();
    for(const step of [0,1,2,3,4,5,4,3,2,1,0]){
      const prev=Number(await vole.getAttribute('data-step'));
      if(step!==prev)await page.keyboard.press(prev<step?'ArrowRight':'ArrowLeft');
      await page.waitForSelector('#mk-1-3-03[data-step="'+step+'"]');
      assert.equal(await vole.locator('.katex-error').count(),0);
      assert.equal(await vole.locator('#vo-vector').isVisible(),[1,2,5].includes(step));
      assert.equal(await vole.locator('#vo-arc').isVisible(),step===4);
      if(step===3){
        for(const [i,hint] of [[0,'正的'],[1,'为负']]){
          await vole.locator('.vole-vote button').nth(i).click();
          assert.ok((await vole.locator('output').textContent()).includes(hint));
        }
      }
      if(step===1||step===5){
        const range=vole.locator('input');
        for(const t of step===1?[15]:[0,7.2/.62,15,9.1/.44,25]){
          if(!Number.isInteger(t))await vole.locator('.vole-jump button').nth(t<15?0:1).click();
          else if(step===5)await range.fill(String(t));
          const vector=await vole.locator('#vo-vector').evaluate(p=>{
            const a=p.getPointAtLength(0),b=p.getPointAtLength(p.getTotalLength());
            return [a.x,a.y,b.x-a.x,b.y-a.y];
          });
          const k=step===5?13:32;
          const expected=[922+5.5*(28+t*(7.2-.31*t)),283-5.5*(30+t*(.22*t-9.1)),k*(7.2-.62*t),k*(9.1-.44*t)];
          assert.ok(vector.every((n,i)=>Math.abs(n-expected[i])<.001));
        }
        if(step===5)await range.blur();
      }
    }
    console.log(mode,viewport.width,'§1.3 P03 vole tangent, quadrant, zero components and reverse passed');
    for(let i=0;i<6;i++)await page.keyboard.press('ArrowRight');
    const tangent=page.locator('#mk-1-3-04.present');
    await tangent.waitFor();
    for(const n of [0,1,2,3,4,5,4,3,2,1,0]){
      const prev=Number(await tangent.getAttribute('data-step'));
      if(n!==prev)await page.keyboard.press(n>prev?'ArrowRight':'ArrowLeft');
      await page.waitForSelector('#mk-1-3-04[data-step="'+n+'"]');
      assert.equal(await tangent.locator('.katex-error').count(),0);
      assert.equal(await tangent.locator('#tg-angle').isVisible(),n===1);
      assert.equal(await tangent.locator('#tg-square').isVisible(),n===2);
      assert.equal(await tangent.locator('#tg-both').isVisible(),n===5);
      assert.equal(await tangent.locator('#tg-travel').isVisible(),false);
      if(n===3||n===4){
        const choice=tangent.locator('button'),index=n-3;
        await choice.nth(1-index).click();
        assert.match(await tangent.locator('output').textContent(),/左上/);
        await choice.nth(index).click();
        await page.waitForSelector('#mk-1-3-04[data-motion="done"]');
        const point=await tangent.locator('#tg-travel').evaluate(g=>{
          const m=g.transform.baseVal.consolidate().matrix;
          return [m.e,m.f,m.a,m.b];
        });
        const x=(index===0?1:-1)*266/Math.SQRT2;
        assert.ok([x,-x,1,0].every((v,i)=>Math.abs(v-point[i])<.001));
        assert.equal(await tangent.locator('#tg-center').isVisible(),false);
        await choice.nth(index).click();
      }
    }
    await page.keyboard.press('ArrowLeft');
    await vole.waitFor();
    console.log(mode,viewport.width,'§1.3 P04 clockwise, counterclockwise, replay and reverse passed');
    await page.keyboard.press('ArrowRight');
    await tangent.waitFor();
    for(let i=0;i<6;i++)await page.keyboard.press('ArrowRight');
    const sc=page.locator('#mk-1-3-05.present');
    await sc.waitFor();
    const scRange=sc.locator('input');
    for(const n of [0,1,2,3,4,5,4,3,2,1,0]){
      const prev=Number(await sc.getAttribute('data-step'));
      if(n!==prev)await page.keyboard.press(n>prev?'ArrowRight':'ArrowLeft');
      await page.waitForSelector('#mk-1-3-05[data-step="'+n+'"]');
      assert.equal(await sc.locator('.katex-error').count(),0);
      assert.equal(await scRange.isVisible(),n===4);
      assert.equal(await sc.locator('#sc-play').textContent(),'播放');
      if(n===0){
        for(const i of [0,2,1]){
          await sc.locator('.sc-quiz button').nth(i).click();
          assert.equal(await sc.locator('#sc-a').evaluate(el=>getComputedStyle(el).display!=='none'),i===1);
          assert.equal(await sc.locator('#sc-key>span').last().isVisible(),i===1);
        }
      }
      if(n===4){
        for(const deg of [0,45,90,180,225,270,360]){
          await scRange.fill(String(deg));
          const theta=deg*Math.PI/180;
          const values=await sc.locator('#sc-values span').allTextContents();
          for(const [i,k] of [Math.cos(theta),Math.sin(theta)].entries()){
            const v=Number(values[i].split(' = ')[1].replace('−','-'));
            assert.ok(Math.abs(v+2*k)<.005);
          }
          assert.equal(await sc.locator('#sc-moving').getAttribute('transform'),'rotate('+(-deg)+')');
        }
        await sc.locator('#sc-play').click();
        await page.waitForFunction(()=>{const angle=document.querySelector('#sc-angle').textContent;return angle!=='转过 0°'&&angle!=='转过 360°'});
        await sc.locator('#sc-play').click();
        assert.equal(await sc.locator('#sc-play').textContent(),'播放');
        await sc.locator('#sc-play').click();
      }
      if(n===5)assert.equal(await scRange.inputValue(),'45');
    }
    await page.keyboard.press('ArrowLeft');
    await tangent.waitFor();
    console.log(mode,viewport.width,'§1.3 P05 acceleration projections, playback and reverse passed');
    await page.keyboard.press('ArrowRight');
    await sc.waitFor();
    for(let i=0;i<6;i++)await page.keyboard.press('ArrowRight');
    const winter=page.locator('#mk-1-3-06.present');
    await winter.waitFor();
    for(const n of [0,1,2,3,4,5,6,5,4,3,2,1,0]){
      const prev=Number(await winter.getAttribute('data-step'));
      if(n!==prev)await page.keyboard.press(n>prev?'ArrowRight':'ArrowLeft');
      await page.waitForSelector('#mk-1-3-06[data-step="'+n+'"]');
      assert.equal(await winter.locator('.katex-error').count(),0);
      assert.equal(await winter.locator('#wi-detail').isVisible(),n===3);
      assert.equal(await winter.locator('#wi-accel').isVisible(),[1,2,4].includes(n));
      if(n===4){
        const slider=winter.locator('input');
        for(const t of [0,5,15,25]){
          await slider.fill(String(t));
          const data=await winter.evaluate(slide=>{
            const xy=slide.querySelector('#wi-point').transform.baseVal.consolidate().matrix;
            const end=id=>{const p=slide.querySelector(id),q=p.getPointAtLength(p.getTotalLength());return [q.x,q.y]};
            return [xy.e,xy.f,...end('#wi-velocity'),...end('#wi-accel')];
          });
          const expected=[950+5*(28+7.2*t-.31*t*t),295-5*(30-9.1*t+.22*t*t),
            24*(7.2-.62*t),-24*(-9.1+.44*t),-136.4,-96.8];
          assert.ok(data.every((v,i)=>Math.abs(v-expected[i])<.001));
        }
        await slider.blur();
      }
      if(n===5){
        const rows=winter.locator('.wi-tasks button');
        if(prev===6)assert.equal(await winter.locator('.wi-tasks [aria-pressed=true]').count(),3);
        else for(const [indices,hint] of [[[],'遗漏'],[[1],'三次项'],[[1,0,2,3],'正确']]){
          for(const i of indices)await rows.nth(i).click();
          await winter.locator('.wi-check').click();
          assert.ok((await winter.locator('output').textContent()).includes(hint));
        }
      }
      if(n===6)assert.equal(await winter.locator('.wi-results p:visible').count(),4);
    }
    await page.keyboard.press('ArrowLeft');
    await sc.waitFor();
    console.log(mode,viewport.width,'§1.3 P06 constant acceleration, direction and quiz passed');
    await page.keyboard.press('ArrowRight');
    await winter.waitFor();
    for(let i=0;i<7;i++)await page.keyboard.press('ArrowRight');
    const harbor=page.locator('#mk-1-3-07.present');
    await harbor.waitFor();
    const launch=harbor.locator('#hb-launch');
    const angle=harbor.locator('input');
    for(const n of [0,1,2,3,4,5,6,7,6,5,4,3,2,1,0]){
      const prev=Number(await harbor.getAttribute('data-step'));
      if(n!==prev)await page.keyboard.press(n>prev?'ArrowRight':'ArrowLeft');
      await page.waitForSelector('#mk-1-3-07[data-step="'+n+'"]');
      assert.equal(await harbor.locator('.katex-error').count(),0);
      assert.equal(await angle.isVisible(),n===7);
      assert.equal(await harbor.locator('#hb-snap circle').count(),n===2?3:0);
      if(n===5)assert.ok(Math.abs(Number(await harbor.locator('#hb-ball').getAttribute('cy'))-278)<.001);
      if(n!==7)continue;
      const reduced=await page.evaluate(()=>matchMedia('(prefers-reduced-motion: reduce)').matches);
      for(const deg of reduced?[15,75,45,30,60]:[30,60]){
        await angle.fill(String(deg));
        await launch.click();
        if(!reduced&&deg===30){
          await launch.click();
          assert.equal(await launch.textContent(),'继续');
          await launch.click();
        }
        await page.waitForFunction(()=>document.querySelector('#hb-launch').textContent==='再投',null,{timeout:7500});
        const x=Number(await harbor.locator('#hb-ball').getAttribute('cx'));
        assert.ok(Math.abs(x-833-640*Math.sin(deg*Math.PI/90))<.001);
        assert.ok(Math.abs(Number(await harbor.locator('#hb-ball').getAttribute('cy'))-518)<.001);
      }
      assert.match(await harbor.locator('output').textContent(),/都命中/);
      await harbor.locator('#hb-reset').click();
      assert.equal(await angle.inputValue(),'45');
      assert.equal(await harbor.locator('output').textContent(),'');
    }
    await page.keyboard.press('ArrowLeft');
    await winter.waitFor();
    console.log(mode,viewport.width,'§1.3 P07 apex, range, two target hits and reverse passed');
    await page.keyboard.press('ArrowRight');
    await harbor.waitFor();
    for(let i=0;i<8;i++)await page.keyboard.press('ArrowRight');
    const rail=page.locator('#mk-1-3-08.present');
    await rail.waitFor();
    const rlRange=rail.locator('input');
    for(const n of [0,1,2,3,4,5,6,5,4,3,2,1,0]){
      const prev=Number(await rail.getAttribute('data-step'));
      if(n!==prev)await page.keyboard.press(n>prev?'ArrowRight':'ArrowLeft');
      await page.waitForSelector('#mk-1-3-08[data-step="'+n+'"]');
      assert.equal(await rail.locator('.katex-error').count(),0);
      assert.equal(await rlRange.isVisible(),n===5);
      assert.equal(await rail.locator('#rl-play').textContent(),'播放');
      if(n===0)for(const [i,hint] of [[0,'为零'],[1,'24t'],[3,'负幂'],[2,'正确']]){
        await rail.locator('.rl-quiz button').nth(i).click();
        assert.ok((await rail.locator('output').textContent()).includes(hint));
      }
      if(n===5){
        for(const t of [0,1,1.9,2,2.1,3,4]){
          if(t>0&&Number.isInteger(t))await rail.locator('.rl-jump button').nth(t-1).click();
          else await rlRange.fill(String(t));
          const x=4+8*t-2*t*t,v=8-4*t;
          const pos=await rail.locator('#rl-car').evaluate(el=>el.transform.baseVal.consolidate().matrix.e);
          assert.ok(Math.abs(pos-x*56)<.001);
          assert.equal(Number(await rail.locator('#rl-dot').getAttribute('cy')),249-17.5*v);
          assert.equal(await rail.locator('#rl-arrow').isVisible(),t!==2);
          assert.equal(await rail.locator('#rl-neg').isVisible(),t>2);
        }
        const play=rail.locator('#rl-play');
        await play.click();
        await page.waitForFunction(()=>{const t=document.querySelector('#mk-1-3-08 input').valueAsNumber;return t>0&&t<4});
        await play.click();
        assert.equal(await play.textContent(),'播放');
        await play.click();
      }
    }
    await page.keyboard.press('ArrowLeft');
    await harbor.waitFor();
    console.log(mode,viewport.width,'§1.3 P08 signed area, reversal, quiz and playback passed');
    await page.keyboard.press('ArrowRight');
    await rail.waitFor();
    for(let i=0;i<7;i++)await page.keyboard.press('ArrowRight');
    const ramp=page.locator('#mk-1-3-09.present');
    await ramp.waitFor();
    for(const n of [0,1,2,3,4,3,2,1,0]){
      const prev=Number(await ramp.getAttribute('data-step'));
      if(n!==prev)await page.keyboard.press(n>prev?'ArrowRight':'ArrowLeft');
      await page.waitForSelector('#mk-1-3-09[data-step="'+n+'"]');
      assert.equal(await ramp.locator('.katex-error').count(),0);
      if(n===0){
        await ramp.locator('[data-v="8"]').click();
        assert.ok(await ramp.locator('#rp-excess').isVisible());
        await ramp.locator('[data-v="4"]').click();
        assert.match(await ramp.locator('#rp-hint').innerText(),/三角形/);
      }
      if(n===4){
        const slider=ramp.locator('input'), toggle=ramp.locator('#rp-play');
        await slider.fill('0');
        await slider.blur();
        await toggle.click();
        await page.waitForFunction(()=>Number(document.querySelector('.ramp.present input').value)>0);
        await toggle.click();
        await slider.fill('1');
        await slider.blur();
        assert.deepEqual(await ramp.locator('.rp-live text').allTextContents(),['Δv = 1.00 m/s','Δx = 0.33 m']);
        await ramp.locator('#rp-reveal').click();
        assert.deepEqual(await ramp.locator('.rp-live text').allTextContents(),['Δv = 4.00 m/s','Δx = 2.67 m']);
        assert.ok(await ramp.locator('#rp-answer').isVisible());
      }
    }
    await page.keyboard.press('ArrowLeft');
    await rail.waitFor();
    console.log(mode,viewport.width,'§1.3 P09 double integration and playback passed');
    await page.keyboard.press('ArrowRight');
    await ramp.waitFor();
    for(let i=0;i<5;i++)await page.keyboard.press('ArrowRight');
    const rocketPage=page.locator('#mk-1-3-10.present');
    await rocketPage.waitFor();
    for(const n of [0,1,2,3,4,5,4,3,2,1,0]){
      const prev=Number(await rocketPage.getAttribute('data-step'));
      if(n!==prev)await page.keyboard.press(n>prev?'ArrowRight':'ArrowLeft');
      await page.waitForSelector('#mk-1-3-10[data-step="'+n+'"]');
      assert.equal(await rocketPage.locator('.katex-error').count(),0);
      if(n===0){
        await rocketPage.locator('[data-speed="200"]').click();
        assert.match(await rocketPage.locator('#lc-hint').innerText(),/一半/);
        await rocketPage.locator('[data-speed="100"]').click();
        assert.match(await rocketPage.locator('#lc-hint').innerText(),/正确/);
      }
      if(n===5){
        const play=rocketPage.locator('#lc-play'),slider=rocketPage.locator('input');
        await play.click();
        await page.waitForFunction(()=>Number(document.querySelector('.launch.present input').value)>0);
        await play.click();
        await rocketPage.locator('#lc-cut').click();
        assert.equal(await slider.inputValue(),'20');
        const values=rocketPage.locator('#lc-values');
        assert.match(await values.innerText(),/100 m\/s\s+h = 667 m/);
        await slider.fill('50');
        await slider.blur();
        assert.match(await values.innerText(),/475 m\/s\s+h = 8917 m/);
        assert.ok(await rocketPage.locator('#lc-flame').isHidden());
        await play.click();
        await page.waitForFunction(()=>Number(document.querySelector('.launch.present input').value)<20);
      }
    }
    await page.keyboard.press('ArrowLeft');
    await ramp.waitFor();
    console.log(mode,viewport.width,'§1.3 P10 staged rocket launch passed');
    await page.keyboard.press('ArrowRight');
    await rocketPage.waitFor();
    for(let i=0;i<6;i++)await page.keyboard.press('ArrowRight');
    const stonePage=page.locator('#mk-1-3-11.present');
    await stonePage.waitFor();
    for(const n of [0,1,2,3,4,5,4,3,2,1,0]){
      const prev=Number(await stonePage.getAttribute('data-step'));
      if(n!==prev)await page.keyboard.press(n>prev?'ArrowRight':'ArrowLeft');
      await page.waitForSelector('#mk-1-3-11[data-step="'+n+'"]');
      assert.equal(await stonePage.locator('.katex-error').count(),0);
      if(n===0){
        await stonePage.locator('[data-gap="less"]').click();
        assert.match(await stonePage.locator('#stn-hint').innerText(),/第二段/);
        await stonePage.locator('[data-gap="limit"]').click();
        assert.match(await stonePage.locator('#stn-hint').innerText(),/速率趋于常量/);
      }
      if(n===5){
        const play=stonePage.locator('#stn-play'),slider=stonePage.locator('input');
        const values=stonePage.locator('#stn-values');
        assert.match(await values.innerText(),/9.93 m\/s\s+y = 40.07 m/);
        await slider.fill('1');
        await slider.blur();
        assert.match(await values.innerText(),/6.32 m\/s\s+y = 3.68 m/);
        await stonePage.locator('[data-drag="2"]').click();
        assert.equal(await slider.inputValue(),'1');
        assert.match(await values.innerText(),/4.32 m\/s\s+y = 2.84 m/);
        assert.equal(await stonePage.locator('#stn-cap').textContent(),'5 m/s');
        await slider.fill('0');
        await slider.blur();
        assert.equal(await stonePage.locator('#stn-echo use').count(),0);
        await play.click();
        await page.waitForFunction(()=>Number(document.querySelector('.stone.present input').value)>0);
        await play.click();
        await play.click();
      }
    }
    await page.keyboard.press('ArrowLeft');
    await rocketPage.waitFor();
    console.log(mode,viewport.width,'§1.3 P11 linear drag and replay passed');
    await page.keyboard.press('ArrowRight');
    await stonePage.waitFor();
    for(let i=0;i<6;i++)await page.keyboard.press('ArrowRight');
    const phasePage=page.locator('#mk-1-3-12.present');
    await phasePage.waitFor();
    for(const n of [0,1,2,3,4,5,4,3,2,1,0]){
      const prev=Number(await phasePage.getAttribute('data-step'));
      if(n!==prev)await page.keyboard.press(n>prev?'ArrowRight':'ArrowLeft');
      await page.waitForSelector('#mk-1-3-12[data-step="'+n+'"]');
      assert.equal(await phasePage.locator('.katex-error').count(),0);
      const readout=phasePage.locator('#ph-values');
      if(n===0){
        await phasePage.locator('[data-sign="yes"]').click();
        assert.match(await phasePage.locator('#ph-hint').innerText(),/加速度/);
        await phasePage.locator('[data-sign="no"]').click();
        assert.match(await phasePage.locator('#ph-hint').innerText(),/折返/);
      }
      if(n===4){
        for(const [pass,v] of [['back','-2.83'],['out','2.83']]){
          await phasePage.locator('[data-pass="'+pass+'"]').click();
          assert.equal(await readout.textContent(),'x = 2.00 m     v = '+v+' m/s');
        }
      }
      if(n===5){
        const play=phasePage.locator('#ph-play'),slider=phasePage.locator('input');
        await phasePage.locator('#ph-end').click();
        assert.equal(await readout.textContent(),'x = 2.83 m     v = 0.00 m/s');
        await phasePage.locator('#ph-zero').click();
        assert.equal(await readout.textContent(),'x = 0.00 m     v = -4.00 m/s');
        await slider.fill('270');
        await slider.blur();
        assert.equal(await readout.textContent(),'x = -2.83 m     v = 0.00 m/s');
        await play.click();
        await page.waitForFunction(()=>Number(document.querySelector('#mk-1-3-12 input').value)>270);
        await play.click();
        await play.click();
      }
    }
    await page.keyboard.press('ArrowLeft');
    await stonePage.waitFor();
    console.log(mode,viewport.width,'§1.3 P12 phase ellipse, both directions and turning points passed');
    assert.deepEqual(errors,[]);
    console.log(`${mode} ${viewport.width}×${viewport.height}: P02 beats, three routes, origin invariance passed`);
  }finally{await page.close();}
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
      await checkText(browser,origin);
      const editor=await browser.newPage({viewport:views[0],reducedMotion:'reduce'});
      editor.setDefaultTimeout(12000);
      try{
        await editor.goto(origin+course+'#/mk-1-1-06');
        await editor.waitForFunction(()=>!document.documentElement.hasAttribute('data-wuli-startup'));
        await editor.evaluate(()=>document.fonts.ready);
        // Reproduce older layouts where only the axis and origin were translated.
        const locked=await editor.evaluate(async()=>{
          const {layoutApplier,elementKey}=await import('/shared/editor/overrides.js');
          const slide=document.getElementById('mk-1-1-06');
          const unit=slide.querySelector('svg[data-layout-unit]');
          const applier=layoutApplier([slide]);
          const axis=unit.querySelector('.p6-axis');
          const origin=unit.querySelector('.p6-origin');
          const rect=()=>[axis,origin].map(el=>el.getBoundingClientRect().top);
          const before=rect();
          for(const el of [axis,origin])applier.set(slide.id,elementKey(el,slide),{x:-10,y:-27});
          const fixed=rect().every((v,i)=>v===before[i]);
          applier.set(slide.id,elementKey(unit,slide),{y:12});
          const moved=rect().every((v,i)=>v>before[i]);
          applier.apply({slides:{}});
          return fixed && moved;
        });
        assert.ok(locked,'P06 must move as one diagram');
        assert.equal(await editor.locator('.kin-warning').count(),0);
        await checkIsolatedFailure(browser,origin);
        await checkFormulaDrag(editor);
        await editor.goto(origin+course+'?slide-check=editor#/mk-1-1-10');
        await editor.waitForFunction(()=>!document.documentElement.hasAttribute('data-wuli-startup'));
        await editor.evaluate(()=>document.fonts.ready);
        await checkCircleEditor(editor);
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
      await routes.locator('.chapter-sections a').nth(1).click();
      await routes.locator('#mk-1-2-01.present').waitFor();
      await routes.getByRole('link',{name:/返回章节/}).click();
      await routes.getByRole("link",{name:/§1[.]3.*打开课件/}).click();
      await routes.locator("#mk-1-3-01.present").waitFor();
      await routes.waitForFunction(()=>document.querySelectorAll("#mk-1-3-02 #fl-trail use").length===21);
      await routes.getByRole("link",{name:/返回章节/}).click();
      await routes.getByRole("link",{name:/§1[.]4.*打开课件/}).click();
      await routes.locator("#mk-1-4-01.present").getByText(/白点为车头/).waitFor();
      await routes.getByRole("link",{name:/返回章节/}).click();
      await routes.getByRole("link",{name:/§1[.]5.*打开课件/}).click();
      await routes.locator("#mk-1-5-01.present #vinyl-live circle").first().waitFor();
      await routes.getByRole("link",{name:/返回章节/}).click();
      for(const n of [6]){
        await routes.locator('.chapter-sections a').nth(n-1).click();
        await routes.getByText('这一节的课件尚未发布。').waitFor();
        assert.ok(new URL(routes.url()).pathname.endsWith(`/kinematics-1-${n}/index.html`));
        await routes.getByRole('link',{name:/返回分节目录/}).click();
        await routes.getByRole('heading',{name:'分节目录'}).waitFor();
      }
    } finally { await routes.close(); }
    for(const viewport of views){
      const race=await browser.newPage({viewport,reducedMotion:viewport.width===1600?'no-preference':'reduce'});
      try{
        await race.goto(origin+'/courses/mechanics/kinematics-1-2/');
        await race.locator('#mk-1-2-01.present #runner[cx]').waitFor({timeout:10000});
        await race.evaluate(()=>document.fonts.ready);
        for(const step of [0,1,2,3,2,1,0]){
          const previous=Number(await race.locator('#mk-1-2-01').getAttribute('data-step'));
          if(step!==previous)await race.keyboard.press(step>previous?'ArrowRight':'ArrowLeft');
          await race.waitForFunction(s=>document.querySelector('#mk-1-2-01').dataset.step===String(s)&&document.querySelector('#magnitude').textContent!=='…',step,{timeout:5000});
          assert.equal(await race.locator('#distance').textContent(),['0 m','200 m','200 m','400 m'][step]);
          assert.equal(await race.locator('#magnitude').textContent(),['0 m','?','80 m','0 m'][step]);
          assert.equal(await race.locator('#chord').isVisible(),step===2);
          assert.equal(await race.locator('#magnitude').evaluate(el=>getComputedStyle(el).color),'rgb(250, 255, 255)');
          const point=await race.locator('#runner').evaluate(el=>[el.cx.baseVal.value,el.cy.baseVal.value]);
          assert.ok(Math.hypot(point[0]-(step===1||step===2?146:-146),point[1])<0.1);
          assert.equal(await race.locator('.race-copy .katex-error').count(),0);
        }
        console.log(mode,viewport.width,"§1.2 P01 forward and reverse passed");
      }finally{await race.close()}
      await checkDisplacement(browser,origin,mode,viewport,shotDir);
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
        assert.equal(await page.locator('.kin-warning').count(),0);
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
            if(n===7 && step===3){
              const picks=slide.locator('.v7-pick');
              for(const k of [0,1,2,0]){
                await picks.nth(k).click();
                assert.equal(await picks.nth(k).getAttribute('aria-pressed'),'true');
                assert.equal(await slide.locator('.p7-dir>div:visible').count(),1);
                const angle=Math.acos([-3,2,5][k]/Math.sqrt(38))*180/Math.PI;
                assert.ok((await slide.locator('.p7-svg').textContent()).includes(angle.toFixed(1)+'°'));
                await check(page,mode,step);
              }
            }
            if(n===6){
              if(mode==='dev' && viewport.width===1600){
                await capture(page,step);
                if(step<3){
                  await page.locator('#p6-switch').click();
                  await capture(page,step+4);
                  await page.locator('#p6-switch').click();
                }
              }
              await checkCoordinates(page,step);
            }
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

async function checkIsolatedFailure(browser,origin){
  const tab=await browser.newPage({viewport:views[0],reducedMotion:'reduce'});
  try {
    await tab.addInitScript(()=>{
      const original=SVGPathElement.prototype.getTotalLength;
      SVGPathElement.prototype.getTotalLength=function(){
        if(this.id==='st-arc-line')throw Error('simulated path measurement error');
        return original.call(this);
      };
    });
    await tab.goto(origin+course+'#/mk-1-1-07');
    await tab.locator('#mk-1-1-07.present .p7-svg circle').first().waitFor({timeout:12000});
    await tab.waitForFunction(()=>!document.documentElement.hasAttribute('data-wuli-startup'));
    const warning=tab.locator('#kin-warnings .kin-warning');
    assert.match(await warning.innerText({timeout:3000}),/P08.*simulated path measurement error/);
    await warning.getByRole('button').click();
    await tab.keyboard.press('ArrowRight');
    await tab.locator('#mk-1-1-07[data-step="1"]').waitFor();
  }finally{await tab.close()}
}

async function capture(page,id){
  await page.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.querySelectorAll('section.present img')].map(i=>i.decode()))});
  const data=(await page.screenshot({type:'jpeg',quality:80})).toString('base64');
  for(let i=0;i<data.length;i+=6000)console.log('SHOT'+id+'_'+i+' '+data.slice(i,i+6000));
}
