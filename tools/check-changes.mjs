import {execFileSync} from 'node:child_process';
for(const args of [['tools/check-slides.mjs'],['tools/check-chapter.mjs']])execFileSync(process.execPath,args,{stdio:'inherit'});