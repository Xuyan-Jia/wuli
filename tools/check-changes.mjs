import {execFileSync} from 'node:child_process';
import {mkdtempSync,symlinkSync,copyFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {tmpdir} from 'node:os';
const work=mkdtempSync(tmpdir()+'/wuli-original-');
const tar=execFileSync('git',['archive','HEAD^'],{maxBuffer:256*1024*1024});
execFileSync('tar',['-xf','-','-C',work],{input:tar});
symlinkSync(resolve('node_modules'),work+'/node_modules','dir');
copyFileSync('tools/perf.mjs',work+'/tools/perf.mjs');
for(const [KIND,cwd] of [['before',work],['after',process.cwd()]]){
 execFileSync(process.execPath,['tools/perf.mjs'],{env:{...process.env,KIND},cwd,stdio:'inherit'});
}