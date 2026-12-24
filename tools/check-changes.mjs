import {execFileSync} from 'node:child_process';
const git=(...args)=>execFileSync('git',args,{encoding:'utf8'}).trim().split('\n');
console.log('INVENTORY',JSON.stringify(git('ls-files').filter(p=>p.match(/vibrat|chapter[-_]?0?6|^\.github\/workflows\//i))));
console.log('REFERENCES',JSON.stringify(git('grep','-IlE','vibrations|机械振动基础|第六章|mk-6-[0-9]|vib-section|VIBRATIONS_TEST_MODE').filter(p=>!p.includes('courses/mechanics/vibrations'))));