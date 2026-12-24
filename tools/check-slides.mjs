import {chromium} from 'playwright-core';
import {createServer} from 'vite';
import {execFileSync} from 'node:child_process';
import assert from 'node:assert/strict';
execFileSync('python',['-m','pip','install','pymupdf','--quiet']);
const server=await createServer();
await server.listen();
const browser=await chromium.launch();
try{
for(const course of ['mechanics/kinematics-1-1','mechanics/kinematics-1-5','mechanics/vibrations-6-2','optics/thin-film','mechanics/kinematics-1-2','mechanics/kinematics-1-3','mechanics/kinematics-1-4','mechanics/vibrations-6-1']){
 const ctx=await browser.newContext();
 await ctx.addInitScript(()=>window.print=()=>window.done=true);
 const p=await ctx.newPage();
 console.log('Testing',course);
 await p.goto('http://127.0.0.1:5173/courses/'+course+'/');
 const pending=ctx.waitForEvent('page');
 await p.locator('[data-action=pdf]').click({timeout:10000});
 const page=await pending;
 page.on('pageerror',e=>console.log(e.message));
 page.on('console',m=>{if(m.type()==='error')console.log(m.text().slice(0,130))});
 try{await page.waitForFunction(()=>window.done || document.querySelector('#pdf-panel')?.textContent.includes('失败'),null,{timeout:65000})}
 finally{console.log(await page.locator('#pdf-panel').innerText({timeout:2000}))}
 const states=await page.evaluate(()=>Array.from(document.querySelectorAll('.slides>section'),s=>new Set(Array.from(s.querySelectorAll('.fragment'),f=>f.dataset.fragmentIndex)).size+1));
 const actual=await page.evaluate(()=>Array.from(document.querySelectorAll('#pdf-pages iframe'),f=>{const s=f.contentDocument.querySelector('section');return [s.id,s.dataset.step,s.querySelectorAll('.fragment.visible').length,s.offsetWidth]}));
 console.log(states,JSON.stringify(actual).slice(0,400));
 const pdf=await page.pdf({preferCSSPageSize:true,printBackground:true});
 const count=states.reduce((a,b)=>a+b,0);
 console.log(execFileSync('python',['-c',`
import fitz, sys, base64
d=fitz.open(stream=sys.stdin.buffer.read(),filetype='pdf')
print('PDF',len(d),d[0].rect,[len(p.get_text().strip()) for p in d])
if sys.argv[1].endswith('1-1'):
 for i in [0,1,2,15]:
  print('SHOT',i,base64.b64encode(d[i].get_pixmap(matrix=fitz.Matrix(.45,.45)).tobytes('jpg',jpg_quality=70)).decode())
`,course],{input:pdf}).toString());
 assert.equal((pdf.toString('latin1').match(/\\/Type \\/Page\\b/g)||[]).length,count);
 await ctx.close();
}
} finally{await browser.close();await server.close()}
