import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { resolve } from 'node:path';
import { fonts as builtins, isLayout } from '../shared/editor/schema.js';

const read = file => JSON.parse(readFileSync(file,'utf8'));
const dirs = path => existsSync(path) ? readdirSync(path,{withFileTypes:true})
    .filter(d=>d.isDirectory()).map(d=>d.name).sort() : [];
const slug = /^[a-z][a-z0-9-]{0,62}$/;
const positive = n => Number.isSafeInteger(n) && n>0;
function check(ok,path) {
    if (!ok) throw Error('课程或字体登记冲突、格式错误或缺少文件 · '+path);
}

function fontLibrary() {
    const fonts = {};
    const rules = [];
    for (const id of dirs('shared/fonts')) {
        const root = 'shared/fonts/'+id;
        if (!existsSync(root+'/font.json')) continue;
        const {label,category,faces} = read(root+'/font.json');
        check(slug.test(id) && !Object.hasOwn(builtins,id) && typeof label==='string' &&
            label.trim() && typeof category==='string' && category.trim() &&
            Array.isArray(faces) && faces.length && statSync(root+'/LICENSE').size, root);
        const family = 'Wuli-'+id;
        const weights = new Set();
        for (const {file,weight=400,style='normal'} of faces) {
            const key = weight+'-'+style;
            check(!weights.has(key) && /^[a-zA-Z0-9_-]+\.woff2$/.test(file) &&
                statSync(root+'/'+file).isFile() && positive(weight) && weight<=1000 &&
                ['normal','italic'].includes(style),root);
            weights.add(key);
            rules.push(`@font-face{font-family:"${family}";font-style:${style};font-weight:${weight};font-display:swap;src:url("/${root}/${file}") format("woff2")}`);
        }
        fonts[id]=[label,'"'+family+'", serif',category];
    }
    return {fonts,css:rules.join('\n')};
}

export function catalog() {
    const {fonts,css}=fontLibrary();
    const chapters=[], lessons=[], layoutFiles={}, inputs={home:resolve('index.html')};
    for (const subject of dirs('courses')) for (const id of dirs('courses/'+subject)) {
        const dir='courses/'+subject+'/'+id;
        const type=['chapter','lesson'].filter(t=>existsSync(dir+'/'+t+'.json'));
        if (!type.length) continue;
        const data=read(dir+'/'+type[0]+'.json');
        check(type.length===1 && slug.test(subject) && slug.test(id) && !Object.hasOwn(inputs,id) &&
            existsSync(dir+'/index.html') && typeof data.title==='string' && data.title.trim(),dir);
        const item={...data,id,dir,subject,path:dir+'/index.html'};
        inputs[id]=resolve(item.path);
        if (type[0]==='chapter') {
            check(positive(item.chapter) && !chapters.some(c=>c.chapter===item.chapter),dir);
            if (item.home) {
                const {cover,alt,intro}=item.home;
                check(/^assets\/(?:[a-zA-Z0-9_-]+\/)*[a-zA-Z0-9_-]+\.(?:webp|png|jpg|jpeg|svg|avif)$/.test(cover) &&
                    typeof alt==='string' && alt.trim() && typeof intro==='string' && intro.trim() &&
                    statSync(dir+'/'+cover).isFile(),dir+'/chapter.json · home');
            }
            chapters.push(item);
        } else {
            check(['published','pending','draft'].includes(item.status),dir);
            if (!item.standalone) check(positive(item.section) && positive(item.chapter) &&
                !lessons.some(l=>l.chapter===item.chapter && l.section===item.section),dir);
            if (item.status!=='pending') {
                const path=dir+'/layout.overrides.json';
                check(isLayout(read(path),{...builtins,...fonts}),path);
                layoutFiles[id]=path;
            }
            lessons.push(item);
        }
    }
    chapters.sort((a,b)=>a.chapter-b.chapter);
    lessons.sort((a,b)=>(a.chapter??Infinity)-(b.chapter??Infinity)||a.section-b.section);
    for (const l of lessons) if (!l.standalone)
        check(chapters.some(c=>c.chapter===l.chapter && c.subject===l.subject),l.dir);
    return {inputs,chapters,lessons,layoutFiles,fonts,css};
}
