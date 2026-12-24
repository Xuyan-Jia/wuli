import {build,createServer,preview} from 'vite';
import {launch} from '../../../tools/section-pdf.js';
import assert from 'node:assert/strict';
async function capture(page,id){
 const s=(await page.screenshot({type:'jpeg',quality:80,fullPage:true})).toString('base64');
 for(let i=0;i<s.length;i+=6000) console.log('SHOT'+id+'_'+i+' '+s.slice(i,i+6000));
}
await build({logLevel:'error'});
const browser=await launch();
for(const mode of ['preview','dev']){
 const server=mode==='dev'?await createServer({logLevel:'error'}):await preview({logLevel:'error'});
 if(mode==='dev')await server.listen();
 const url='http://localhost:'+server.httpServer.address().port+'/';
 try{
 for(const width of [1440,390,1024,320]){
 const p=await browser.newPage({viewport:{width,height:900}}),err=[];
 p.on('pageerror',e=>err.push(e.message));
 p.setDefaultTimeout(6500);
 await p.goto(url);
 const a=p.locator('.feature-copy a[href*="mechanical-waves/"]');
 await a.scrollIntoViewIfNeeded();
 await p.locator('.feature-art img[src*="strand"]').evaluate(im=>im.decode());
 if(width===1440&&mode==='preview'){
 const jpg=await a.locator('../..').screenshot({type:'jpeg',quality:85});
 const d=jpg.toString('base64');for(let i=0;i<d.length;i+=6000)console.log('SHOT0_'+i+' '+d.slice(i,i+6000));}
 await a.click();
 await p.locator('#play').waitFor();await p.evaluate(()=>document.fonts.ready);
 if(mode==='preview'&&[1440,390].includes(width))await capture(p,width===1440?1:2);
 const links=p.locator('.chapter-sections a');assert.equal(await links.count(),7);
 if(!await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)){
 await capture(p,3);console.log('OVERFLOW',await p.evaluate(()=>[innerWidth,document.documentElement.scrollWidth,...[...document.querySelectorAll('*')].filter(x=>x.getBoundingClientRect().right>innerWidth&&!x.closest('svg')).map(x=>x.tagName+'.'+x.className)]));assert.fail('overflow');
 }
 await p.click('#play');await p.waitForTimeout(420);await p.click('#play');
 assert(+await p.inputValue('#time')>0);
 await p.locator('#time').evaluate(el=>{el.value=500;el.dispatchEvent(new Event('input'))});
 assert.equal(await p.getAttribute('#train','transform'),'translate(295 0)');
 assert.match(await p.getAttribute('#bead','transform'),/^translate\(410 26/);
 await p.click('#reset');assert.equal(await p.inputValue('#time'),'0');
 if(width===390||width===1440)for(let i=0;i<7;i++){
 const title=await links.nth(i).locator('.book-section-title').textContent();
 await links.nth(i).click();await p.locator('.mw-pending').waitFor();
 assert.equal(await p.textContent('h1'),title);
 await p.locator('main a').click();await p.locator('#play').waitFor();
 }
 assert.deepEqual(err,[]);console.log('WAVE_PASS',mode,width);await p.close();
 }
 }finally{await server.close()}
}
await browser.close();
