import assert from 'node:assert/strict';
import {isLayout} from '../shared/editor/schema.js';

export async function checkText(browser,origin){
  const page=await browser.newPage({viewport:{width:1440,height:900},reducedMotion:'reduce'});
  page.setDefaultTimeout(10000);
  const errors=[];
  page.on('pageerror',error=>errors.push(error.message));
  const field=name=>page.locator('[data-we="'+name+'"]');
  const input=field('text');
  const choose=async(a,b)=>{
    await input.focus();
    await input.evaluate((el,[a,b])=>el.setSelectionRange(a,b),[a,b]);
    await field('whole').waitFor();
  };
  const open=async path=>{
    await page.goto(origin+'/courses/'+path);
    await page.locator('.we-entry').click();
    await page.evaluate(()=>document.fonts.ready);
    await page.waitForFunction(()=>document.querySelector('[data-we=items]').options.length>1);
  };
  // Never modify a developer's real overrides in a regression run.
  const saved=new Map();
  await page.route('**/__wuli-layout/*',route=>{
    const req=route.request(),key=req.url();
    if(req.method()==='PUT'){
      const data=req.postDataJSON();
      saved.set(key,data.layout);
      return route.fulfill({json:{revision:'test'}});
    }
    return route.fulfill({json:{revision:'test',layout:saved.get(key)??{version:1,slides:{}}}});
  });
  try{
    for(const path of ['mechanics/kinematics-1-1/','optics/thin-film/']){
      await open(path);
      const title=page.locator('section.present h1').first();
      const old=await title.textContent();
      await title.click();
      assert.equal(await field('search').count(),0);
      const ids=await page.evaluate(async()=>Object.keys((await import('/shared/editor/schema.js')).fonts));
      const options=await field('font').locator('optgroup option').evaluateAll(list=>list.map(o=>o.value));
      assert.deepEqual(options.sort(),ids.sort());
      assert.ok(await field('sample').isVisible());
      await choose(0,2);
      await field('font').selectOption('sans');
      await field('size').fill('61');
      await field('size').press('Enter');
      await field('color').fill('#fabbaa');
      const run=title.locator('[data-we-text] > wuli-run').first();
      assert.equal(await run.textContent(),old.slice(0,2));
      assert.equal(await run.evaluate(el=>el.style.fontSize),'61px');
      assert.equal(await run.evaluate(el=>el.style.color),'rgb(250, 187, 170)');
      await field('undo').click();
      assert.equal(await run.evaluate(el=>el.style.color),'');
      await field('redo').click();
      await input.focus();
      await input.press('End');
      await page.keyboard.insertText('示例');
      await input.blur();
      assert.equal(await title.textContent(),old+'示例');
      await field('save').click();
      await page.waitForFunction(()=>document.querySelector('[data-we=status]').textContent.startsWith('已保存'));
      await page.reload();
      await run.waitFor();
      assert.equal(await title.textContent(),old+'示例');
      assert.equal(await run.textContent(),old.slice(0,2));
    }
    await open('mechanics/kinematics-1-2/#/mk-1-2-02');
    const label=page.locator('#route-length');
    await label.click();
    assert.equal(await input.isEditable(),false);
    await choose(0,3);
    await field('font').selectOption('math');
    await field('color').fill('#ff9966');
    await field('save').click();
    await page.waitForFunction(()=>document.querySelector('[data-we=status]').textContent.startsWith('已保存'));
    await page.reload();
    await page.locator('button[data-route=park]').click();
    assert.equal(await label.locator('[data-we-text] > wuli-run').textContent(),'1050');
    assert.equal(await label.textContent(),'1050 m');
    assert.equal(saved.size,3);
    for(const layout of saved.values())assert.ok(isLayout(layout));
    const bad=structuredClone([...saved.values()].at(-1));
    const run=bad.slides['mk-1-2-02']['#route-length'].parts[0].runs[0];
    run.font='unknown';
    assert.ok(!isLayout(bad));
    run.font='arial';run.end=9999;
    assert.ok(!isLayout(bad));
    assert.deepEqual(errors,[]);
    console.log('Shared editor: partial text, undo/redo, reload and dynamic digits passed');
  }finally{await page.close();}
}
