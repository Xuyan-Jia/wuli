import {catalog} from './catalog.js';
import {readFileSync,readdirSync} from 'node:fs';
const read=f=>readFileSync(f,'utf8');
const patterns={},tags={},events={};
for(const {dir,id,status,path} of catalog().lessons){
 if(status==='pending')continue;
 const files=readdirSync(dir,{recursive:true});
 const js=files.filter(p=>p.endsWith('.js')).map(p=>read(dir+'/'+p)).join('\n')+'\n'+read(path).match(/<script[^>]*>[\s\S]*?<\/script>/g)?.join('\n');
 const css=files.filter(p=>p.endsWith('.css')).map(p=>read(dir+'/'+p)).join('\n');
 const html=read(path);
 const count=(str,re)=>(str.match(re)||[]).length;
 const types=[...js.matchAll(/.{0,62}(?:\.on\(|addEventListener\(['"](?:fragment|slide)).{0,62}/g)].map(x=>x[0].trim().replace(/\d+/g,'N'));
 for(const t of types)events[t]=(events[t]||0)+1;
 const hide=[...css.matchAll(/([^{}]+){[^{}]*?display\s*:\s*none[^{}]*}/g)].map(m=>m[1].trim());
 console.log('BOOK',dir,count(html,/<section\b/g),count(html,/class="[^"]*fragment/g),count(js,/createSlides\(/g),count(js,/fragmentshown/g),count(js,/getCurrentSlide/g),count(js,/\.hidden\s*=/g),count(js,/\.style\.display/g),hide.length,count(css,/visibility\s*:\s*hidden/g),count(js,/dataset\.\w+\s*=/g),hide.slice(0,2).map(x=>x.slice(0,54)).join('|'));
 for(const p of hide)patterns[p.replace(/\d+/g,'N').slice(0,78)]=(patterns[p.replace(/\d+/g,'N').slice(0,78)]||0)+1;
}
for(const [key,dict] of Object.entries({events,patterns})){
 for(const [k,v]of Object.entries(dict).sort((a,b)=>b[1]-a[1]).slice(0,68))console.log(key,v,k);
}