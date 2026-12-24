import {chromium} from 'playwright-core';
import {createServer,build,preview} from 'vite';
import {execFileSync} from 'node:child_process';
import assert from 'node:assert/strict';
execFileSync('python',['-m','pip','install','pymupdf','--quiet']);
const b=await chromium.launch();
for(const dev of [true,false]){
if(!dev) await build({logLevel:'error'});
const server=dev?await createServer():await preview({preview:{host:'127.0.0.1'}});
if(dev)await server.listen();
const p=await b.newPage();
p.on('pageerror',e=>console.log(e.message));
p.on('console',m=>{if(m.type()==='error')console.log(m.text().slice(0,160))});
const base='http://127.0.0.1:'+server.httpServer.address().port;
for(const [chapter,counts] of (dev?[['kinematics',[38,41,109,75,30]],['vibrations',[128,3]],['',[60]]]:[['kinematics',[38]]])){
await p.goto(base+(chapter?'/courses/mechanics/'+chapter+'/index.html':'/'));
for(const [i,count] of counts.entries()){
const link=chapter?p.locator('.chapter-sections a').nth(i):p.locator('.feature-copy h3').last();
await link.click({button:'right'});
console.log('download',dev,chapter,i);
const download=p.waitForEvent('download',{timeout:180000});
await p.getByText('导出整节 PDF',{exact:true}).click({timeout:5000});
await p.waitForFunction(()=>document.querySelector('[role=status]')?.textContent.length>0 && !document.querySelector('[role=status]').textContent.startsWith('正在生成'),null,{timeout:180000});
const msg=await p.locator('[role=status]').last().textContent();
console.log(msg);
assert(msg.startsWith('已生成'));
const file=await download;
console.log(execFileSync('python',['-c',`
import fitz,sys,base64
d=fitz.open(sys.argv[1],filetype='pdf')
print(len(d),d[0].rect)
assert len(d)==int(sys.argv[2])
for i,p in enumerate(d):
 assert p.rect.width*9==p.rect.height*16,p.rect
 assert p.get_text().strip(),i
 im=p.get_pixmap(matrix=fitz.Matrix(.25,.25))
 for x,y in [(0,0),(0,im.height-1),(im.width-1,0),(im.width-1,im.height-1)]:
  if im.pixel(x,y)==(255,255,255): print('white',i,x,y)
 if len(d)==38 and i in [0,2,15] and sys.argv[3]=='true':
  print('SHOT',base64.b64encode(p.get_pixmap(matrix=fitz.Matrix(.5,.5)).tobytes('jpg',jpg_quality=70)).decode())
`,await file.path(),String(count),String(dev)]).toString());
}}
await p.close();
await server.close();
}
await b.close();
