import { mkdirSync, writeFileSync } from 'node:fs';
import { catalog } from './catalog.js';

const [kind,subject,name,number,sectionOrTitle,lessonTitle]=process.argv.slice(2);
const chapter=Number(number), isChapter=kind==='chapter';
const title=isChapter?sectionOrTitle:lessonTitle, section=Number(sectionOrTitle);
const slug=/^[a-z][a-z0-9-]{0,52}$/;
if (!['chapter','lesson'].includes(kind) || !slug.test(subject) || !slug.test(name) ||
    !Number.isSafeInteger(chapter) || chapter<1 || !title?.trim() ||
    (!isChapter && (!Number.isSafeInteger(section)||section<1))) {
    throw Error('npm run new -- chapter <学科代号> <章节代号> <章号> "<标题>" 或 lesson <学科代号> <章节代号> <章号> <节号> "<标题>"');
}
const book=catalog();
const parent=book.chapters.find(c=>c.chapter===chapter);
const id=isChapter?name:name+'-'+chapter+'-'+section;
if(Object.hasOwn(book.inputs,id) || id.length>63 || (isChapter ? parent :
    !parent || parent.id!==name || parent.subject!==subject ||
    book.lessons.some(l=>l.chapter===chapter && l.section===section))) throw Error('章节代号或序号冲突，或找不到所属章节。');
const dir='courses/'+subject+'/'+id;
mkdirSync('courses/'+subject,{recursive:true});
mkdirSync(dir);
const write=(file,body)=>writeFileSync(dir+'/'+file,body+'\n',{flag:'wx'});
const json=(file,value)=>write(file,JSON.stringify(value,null,2));
const label=(isChapter?'第 '+chapter+' 章':'§'+chapter+'.'+section)+' '+title.replaceAll('&','&amp;').replaceAll('<','&lt;');
const head='<!doctype html>\n<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">\n<title>'+label+' · 悟理</title>';
if (isChapter) {
    write('index.html',head+`
<link rel="stylesheet" href="../../../shared/themes/home.css">
<link rel="stylesheet" href="../../../shared/themes/chapter.css"></head>
<body class="chapter-page">
<header class="page-width chapter-mast"><a href="../../../index.html#courses">← 悟理 · 课程首页</a></header>
<main class="page-width book-main"><p class="eyebrow">大学物理</p><h1>${label}</h1>
<h2>分节目录</h2><ol class="chapter-sections"><!-- wuli:sections --></ol></main>
<script type="module" src="../../../shared/components/section-export.js"></script></body></html>`);
    json('chapter.json',{chapter,title});
} else {
    write('index.html',head+`
<link rel="stylesheet" href="../../../node_modules/reveal.js/dist/reveal.css">
<link rel="stylesheet" href="../../../node_modules/katex/dist/katex.min.css">
<link rel="stylesheet" href="../../../shared/themes/optics.css"></head>
<body><a class="back-home" href="../${name}/index.html">← 返回章节</a>
<div class="reveal"><div class="slides">
<section class="cover" id="${id}-01"><h1 style="padding:180px 100px">${label}</h1></section>
</div></div>
<script type="module">
import {createSlides} from '../../../shared/components/slides.js';
await createSlides();
</script></body></html>`);
    json('layout.overrides.json',{version:1,slides:{}});
    json('lesson.json',{chapter,section,title,status:'draft'});
}
console.log('已创建',dir);
