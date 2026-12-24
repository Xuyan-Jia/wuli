import {execFileSync} from 'node:child_process';
import {createServer,build} from 'vite';
import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
import {copyFileSync,readFileSync,writeFileSync} from 'node:fs';
const dirs=execFileSync('git',['ls-files'],{encoding:'utf8'}).split('\n').filter(p=>p.includes('vibrations'));
assert.deepEqual(dirs,[]);
for(let i=20;i<28;i++){
    execFileSync(process.execPath,['tools/new-course.mjs','chapter','qa','book-'+i,String(i),'测试章 '+i]);
    if(i%2===0)continue;
    const path='courses/qa/book-'+i;
    const file=path+'/chapter.json';
    const meta=JSON.parse(readFileSync(file));
    const {mkdirSync}=await import('node:fs');
    mkdirSync(path+'/assets');
    copyFileSync('courses/mechanics/kinematics-1-1/assets/stars.webp',path+'/assets/sky.webp');
    meta.home={cover:'assets/sky.webp',alt:'星轨',intro:'单章封面'};
    writeFileSync(file,JSON.stringify(meta));
}
const server=await createServer();
await server.listen();
const browser=await chromium.launch();
try {
const p=await browser.newPage({viewport:{width:1500,height:950}});
const url=server.resolvedUrls.local[0];
await p.goto(url);
assert.equal(await p.locator('a[href*="vibrations"]').count(),0);
assert.equal(await p.locator('.book-index a').count(),4);
assert.equal(await p.locator('.course-action[href*="courses/qa/"]').count(),4);
await p.locator('.feature-art img[alt=星轨]').evaluateAll(imgs=>Promise.all(imgs.map(i=>{i.loading='eager';return i.decode()})));
console.log('Eight chapter inputs render correctly, old chapter absent.');
await p.goto(url+'courses/mechanics/kinematics-1-1/');
await p.locator('.we-entry').click();
await p.locator('section.present h1').first().click();
console.log('FONTS',await p.locator('[data-we=font] optgroup option').allTextContents());
console.log('SHOT '+(await p.locator('.we-panel').screenshot({type:'jpeg',quality:67})).toString('base64'));
}finally{await browser.close();await server.close();}
await build({logLevel:'error'});
assert(!readFileSync('dist/index.html','utf8').includes('vibrations'));
