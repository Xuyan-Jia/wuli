
// QA branch only: capture chapter 7 directory.
await import('../courses/mechanics/mechanical-waves/qa.mjs');
// Route a push to the chapter(s) that own the edited files.
// Use a range for a multi-commit push or PR, and the parent for a new branch.
import {execFileSync} from 'node:child_process';
import {existsSync} from 'node:fs';
import {catalog} from './catalog.js';
import assert from 'node:assert/strict';

const git=(...args)=>execFileSync('git',args,{encoding:'utf8'}).trimEnd();
const run=(...args)=>execFileSync(process.execPath,args,{stdio:'inherit'});
const branch=process.env.GITHUB_HEAD_REF||process.env.GITHUB_REF_NAME||'';
const match=/^work\/chapter-(\d+)$/.exec(branch);
const owner=match?Number(match[1]):null;
const before=process.env.WULI_BASE;
const from=owner!==null ? git('merge-base','origin/main','HEAD') : before && /^[a-f0-9]{40}$/.test(before) && !/^0+$/.test(before) ? before : 'HEAD^';
const diff=git('diff','--name-status','--no-renames','-z',from,'HEAD').split('\0');
const book=catalog(), active=new Set();
let framework=false;
for(let i=0;i<diff.length-1;i+=2){
    const status=diff[i], path=diff[i+1];
    if(path.startsWith('shared/fonts/') && path!=='shared/fonts/README.md'){
        assert.equal(status,'A','共享字库只能新增 · '+path);
        const root=path.split('/').slice(0,3).join('/');
        assert(!git('ls-tree',from,'--',root),'同一字体目录已有版本 · '+root);
        assert(existsSync(root+'/font.json'),'字体缺少清单 · '+root);
        framework=true;
        continue;
    }
    const item=[...book.chapters,...book.lessons].find(c=>path.startsWith(c.dir+'/'));
    if(owner!==null)assert.equal(item?.chapter,owner,'超出本章工作范围 · '+path);
    if(item)active.add(String(item.chapter??item.id));
    else if(!path.endsWith('.md'))framework=true;
}
if(framework) {
    run('tools/check-directory.mjs');
    run('tools/check-chapter.mjs');
}
else for(const target of active) {
    if(book.lessons.some(l=>String(l.chapter??l.id)===target && l.status!=='pending'))
        run('tools/check-chapter.mjs',target);
}
// Preserve the original detailed kinematics tests and the existing screenshot
// injection path.
if(framework||active.has('1')||active.has('thin-film'))run('tools/check-slides.mjs');
