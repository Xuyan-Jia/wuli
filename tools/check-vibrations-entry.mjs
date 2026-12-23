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
        assert.equal(await page.locator('.vib-status').allTextContents().then(x=>x.filter(s=>s.includes('待发布')).length),3);
        const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1);assert.equal(overflow,false);
        if(shots)await page.screenshot({path:`${shots}/${mode}-${viewport.width}-chapter.png`,fullPage:true});
        for(let n=0;n<titles.length;n++){
          await page.locator('.vib-section').nth(n).click();
          await page.getByRole('heading',{name:titles[n],exact:true}).waitFor();
          assert.ok(new URL(page.url()).pathname.endsWith(`/vibrations-6-${n+1}/index.html`));
          await page.getByText('这一节的课件尚未发布。').waitFor();
          assert.equal(await page.locator('.reveal').count(),0,'Entrance work must not add slides');
          await page.getByRole('link',{name:/返回分节目录/}).click();
          await page.getByRole('heading',{name:'分节目录'}).waitFor();
        }
        await page.getByRole('link',{name:'课程首页'}).click();
        await page.getByRole('link',{name:/进入第六章/}).waitFor();
        assert.deepEqual(errors,[]);
        console.log(`${mode} ${viewport.width}×${viewport.height}: home entry, chapter artwork, three pending sections and back routes passed`);
      }finally{await page.close()}
    }
  }
}finally{await browser?.close();await dev?.close();if(prod)await new Promise(r=>prod.httpServer.close(r))}
