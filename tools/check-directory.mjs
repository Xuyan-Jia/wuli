import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {directory} from './directory.js';

// Several owners can register independent chapters without editing the homepage.
const html=readFileSync('index.html','utf8');
const chapters=Array.from({length:8},(_,i)=>{
    const dir='courses/qa/test-'+i;
    return {chapter:91+i,dir,path:dir+'/index.html',title:'A & B '+i,
        home:i%2 ? {cover:'assets/cover.webp',alt:'示意图',intro:'标题 <测试>'} : null};
});
const render=directory({chapters,layoutFiles:{}}).transformIndexHtml.handler;
const result=render(html,{filename:resolve('index.html')});
for(const chapter of chapters){
    assert.equal(result.split('href="./'+chapter.path+'"').length-1,chapter.home?2:1);
    assert.equal(result.split('A &amp; B '+(chapter.chapter-91)).length-1,1);
    if(chapter.home)assert(result.includes('src="./'+chapter.dir+'/assets/cover.webp"'));
}
assert(result.includes('标题 &lt;测试&gt;'));
console.log('Eight independently registered chapter links and covers passed');
