// Build the classroom version and test published sections under the Pages prefix.
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve,sep,extname} from 'node:path';
import {catalog} from './catalog.js';
import {launch} from './section-pdf.js';

import {offline} from './pages-offline.mjs';
import {build} from 'vite';
import {execFileSync} from 'node:child_process';
await build({mode:'release',build:{manifest:'manifest.json'},logLevel:'error',plugins:[{
    name:'pages-only',enforce:'pre',
    load(id){if(id.endsWith('/shared/components/section-export.js'))return 'export {};';}
}]});
await offline(catalog());
const size=parseInt(execFileSync('du',['-sb','dist'],{encoding:'utf8'}));
console.log('Website bytes',size);
assert(size<1e9);
const book=catalog();
const root=resolve('dist')+sep;
const prefix='/wuli/';
const types={'.js':'text/javascript','.css':'text/css','.html':'text/html','.pdf':'application/pdf',
    '.woff2':'font/woff2','.svg':'image/svg+xml','.webp':'image/webp'};
const bad=[];
let disconnected=false;
const server=createServer(async (req,res)=>{
    try{
        const url=decodeURIComponent(req.url.split('?')[0]);
        if(url==='/favicon.ico'){res.writeHead(204);res.end();return;}
        const path=resolve(root,url.slice(prefix.length));
        if(!url.startsWith(prefix)||!path.startsWith(root)||req.method!=='GET')throw Error();
        if(disconnected){bad.push(url);res.destroy();return;}
        const body=await readFile(path);
        res.writeHead(200,{'content-type':types[extname(path)]||'application/octet-stream','content-length':body.length});
        res.end(body);
    }catch{
        bad.push(req.url);
        res.writeHead(404);res.end();
    }
});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const base='http://127.0.0.1:'+server.address().port+prefix;
let browser;
try{
    browser=await launch();
    const page=await browser.newPage({acceptDownloads:true});
    page.on('pageerror',e=>bad.push(String(e)));
    await page.goto(base+'index.html');
    await page.locator('h1').first().waitFor();
    for(const lesson of book.lessons.filter(l=>l.status==='published')){
        const chapter=book.chapters.find(c=>c.chapter===lesson.chapter);
        await page.goto(base+(chapter?.path||'index.html'));
        const link=page.locator('a[href$="/'+lesson.id+'/index.html"]').last();
        assert.equal(await link.count(),1,lesson.id);
        await page.goto(await link.evaluate(a=>a.href));
        await page.waitForSelector('.reveal .slides section.present',{timeout:8000});
        await page.evaluate(()=>document.fonts.ready);
        await page.waitForSelector('html[data-offline="ready"]',{timeout:12000});
        assert.equal(await page.locator('html').getAttribute('data-wuli-preparation'),'ready',lesson.id);
        // Check the cascade and layout after the entire section is warm.
        // A hidden panel laid out at width zero can keep that width on reveal.
        const preflight=await page.evaluate(()=>{
            const sheets=Array.from(document.styleSheets);
            const empty=[...document.querySelectorAll('.slides [data-wuli-panel]')].filter(el=>
                el.getClientRects().length && !el.clientWidth && getComputedStyle(el).visibility==='hidden');
            return {
                themeFirst:[...sheets[0].cssRules].some(rule=>rule.selectorText==='.reveal .katex'),
                empty:empty.map(el=>el.closest('section').id)
            };
        });
        assert.deepEqual(preflight,{themeFirst:true,empty:[]},lesson.id+' · 主题顺序与隐藏内容宽度');
        if(lesson.id==='kinematics-1-2'){
            // A reset may call an animation helper. It must not run while
            // the slide is still offscreen, even after a long stay on P01.
            const car=page.locator('#b-car');
            assert.equal(await car.getAttribute('transform'),null,'§1.2 P06 · 赛车提前起跑');
            const jump=page.locator('.page-jump');
            await jump.fill('4');
            await jump.press('Enter');
            const slide=page.locator('#mk-1-2-04.present');
            await slide.waitFor();
            for(const step of [0,1,2,3,2,1,0]){
                const current=Number(await slide.getAttribute('data-step'));
                if(current!==step)await page.keyboard.press(step>current?'ArrowRight':'ArrowLeft');
                const state=await slide.evaluate(s=>{
                    const box=s.querySelector('.sw-answer');
                    const answers=[...box.children].filter(el=>!el.hidden);
                    return {
                        step:Number(s.dataset.step),
                        visible:answers.length,
                        fits:box.clientWidth>0 && s.scrollHeight<=s.clientHeight && answers.every(el=>
                            getComputedStyle(el).visibility==='visible' && el.clientWidth>0 &&
                            el.scrollWidth<=el.clientWidth && el.offsetHeight<=2*parseFloat(getComputedStyle(el).lineHeight)+1),
                        size:Math.round(parseFloat(getComputedStyle(box.querySelector('.katex')).fontSize)*100)
                    };
                });
                assert.deepEqual(state,{step,visible:step?1:0,fits:true,size:Math.round(43*1.07*100)},
                    '§1.2 P04 · 两行公式和实时读数');
            }
            await jump.fill('6');
            await jump.press('Enter');
            await page.waitForSelector('#mk-1-2-06.present');
            const start=await car.getAttribute('transform');
            assert(start,'§1.2 P06 · 赛车未出现');
            await page.waitForFunction(t=>document.getElementById('b-car').getAttribute('transform')!==t,
                start,{timeout:4000});
            console.log('§1.2 P06 starts on entry after section warm-up');
        }
        // Cover both CSS-switched steps and JS-driven panels from different chapters.
        if(['work-energy-3-2','momentum-4-4','thermodynamics-8-7'].includes(lesson.id)){
            await page.waitForFunction(()=>[...document.querySelectorAll('.present [data-wuli-panel] .katex')]
                .some(el=>el.offsetWidth && getComputedStyle(el).visibility==='hidden'));
            const check=await page.evaluate(()=>{
                const slide=document.querySelector('.slides>section.present');
                const next=document.querySelector('[data-action=next]');
                const formulas=[...slide.querySelectorAll('[data-wuli-panel] .katex')]
                    .filter(el=>el.offsetWidth && getComputedStyle(el).visibility==='hidden');
                const observer=new MutationObserver(()=>{});
                for(const other of document.querySelectorAll('.slides>section:not(.present)'))
                    observer.observe(other,{childList:true,attributes:true,subtree:true});
                const steps=new Set([...slide.querySelectorAll('.fragment')].map(f=>f.dataset.fragmentIndex));
                let shown=false;
                for(let i=0;i<steps.size;i++){
                    next.click();
                    shown ||= formulas.some(el=>el.offsetWidth && getComputedStyle(el).visibility==='visible');
                }
                const updates=observer.takeRecords().length;
                observer.disconnect();
                return {shown,updates};
            });
            assert.deepEqual(check,{shown:true,updates:0},lesson.id+' hidden panels and event scope');
        }
        if(lesson.id==='momentum-4-2'){
            const frame=page.locator('#sys-4-2-01 .pair');
            assert.equal(await frame.evaluate(el=>getComputedStyle(el).display),'block','§4.2 uses its own frame');
        }
        console.log('OK',lesson.id);
        if(lesson.id==='kinematics-1-1'){
            page.on('requestfailed',r=>{if(r.url().includes('/assets/') && r.failure()?.errorText!=='net::ERR_ABORTED')bad.push(r.url())});
            const cdp=await page.context().newCDPSession(page);
            await cdp.send('Network.clearBrowserCache');
            await page.context().setOffline(true);
            disconnected=true;
            await page.reload();
            await page.waitForSelector('html[data-offline="ready"]',{timeout:10000});
            await page.waitForSelector('#mk-1-1-01.present');
            const start=Date.now();
            await page.keyboard.press('ArrowRight');
            await page.waitForSelector('#mk-1-1-02.present',{timeout:3000});
            console.log('Offline key to slide (ms)',Date.now()-start);
            const frame=page.locator('#motion-number');
            const previous=await frame.textContent();
            await page.locator('#motion-next').click({timeout:3000});
            assert.notEqual(await frame.textContent(),previous);
            await page.evaluate(()=>document.fonts.ready);
            for(let i=3;i<=11;i++){
                await page.locator('.page-jump').fill(String(i));
                await page.locator('.page-jump').press('Enter');
                await page.waitForSelector('#mk-1-1-'+String(i).padStart(2,'0')+'.present',{timeout:3000});
                await page.evaluate(()=>document.fonts.ready);
            }
            await page.waitForFunction(()=>getComputedStyle(document.querySelector('#mk-1-1-11')).opacity==='1');
            await page.evaluate(()=>Promise.all([...document.images].filter(i=>i.src).map(i=>i.decode())));
            await page.context().setOffline(false);
            await cdp.detach();
            disconnected=false;
        }
    }
    // A portrait start followed by rotation used to detach the lesson handlers.
    const phone=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:390,height:844}});
    phone.setDefaultTimeout(8000);
    phone.on('pageerror',err=>bad.push(String(err)));
    await phone.goto(base+book.lessons.find(l=>l.id==='kinematics-1-1').path);
    await phone.waitForSelector('#mk-1-1-04[data-phase="0"]',{state:'attached'});
    const play=await phone.locator('#p4-play').elementHandle();
    await phone.setViewportSize({width:844,height:390});
    await phone.waitForFunction(()=>document.querySelector('.reveal').clientWidth>600);
    await phone.locator('.page-jump').fill('4');
    await phone.locator('.page-jump').press('Enter');
    await phone.waitForSelector('#mk-1-1-04.present');
    for(const step of [1,2]){
        await phone.locator('[data-action=next]').tap();
        await phone.waitForSelector('#mk-1-1-04[data-phase="'+step+'"]');
    }
    assert(await play.evaluate(el=>el===document.getElementById('p4-play')));
    await play.tap();
    await phone.waitForFunction(()=>document.querySelector('#p4-play').getAttribute('aria-pressed')==='true');
    const pose=await phone.locator('#p4-body').getAttribute('transform');
    await phone.waitForFunction(old=>document.querySelector('#p4-body').getAttribute('transform')!==old,pose);
    await phone.setViewportSize({width:390,height:844});
    await phone.waitForFunction(()=>document.querySelector('.reveal').clientWidth<450);
    await phone.locator('[data-action=prev]').tap();
    await phone.waitForSelector('#mk-1-1-04[data-phase="1"]');
    await phone.setViewportSize({width:820,height:368});
    await phone.waitForFunction(()=>document.querySelector('.reveal').clientHeight===368);
    await phone.locator('.page-jump').fill('9');
    await phone.locator('.page-jump').press('Enter');
    await phone.waitForSelector('#mk-1-1-09.present');
    await phone.locator('[data-action=next]').tap();
    await phone.waitForFunction(()=>getComputedStyle(document.querySelector('[data-action=next]')).backgroundColor==='rgba(0, 0, 0, 0)');
    const stage=await phone.locator('.reveal').boundingBox();
    const controls=await phone.locator('.presentation-toolbar').boundingBox();
    assert(Math.abs(stage.y)<1 && stage.x+stage.width<=controls.x);
    // Test real lesson state after each tap. Avoid timing thresholds on shared runners.
    const vibration=book.lessons.find(l=>l.id==='vibrations-6-1'&&l.status==='published');
    if(vibration){
        // Hold the background queue, turn a page and adjust an experiment
        // before releasing it. Warming must not change the live lesson.
        const busy=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:820,height:368}});
        busy.setDefaultTimeout(10000);
        busy.on('pageerror',e=>bad.push(String(e)));
        await busy.addInitScript(()=>{
            const idle=window.requestIdleCallback.bind(window);
            const pending=[];
            window.requestIdleCallback=(...args)=>pending.push(args);
            window.resumeLessonWork=()=>{
                window.requestIdleCallback=idle;
                for(const args of pending)idle(...args);
            };
        });
        await busy.goto(base+vibration.path);
        await busy.waitForSelector('html[data-offline="cached"]:not([data-wuli-startup])');
        await busy.locator('[data-action=next]').tap();
        assert.equal(await busy.locator('#mv-6-1-01').getAttribute('data-step'),'1');
        await busy.locator('.page-jump').fill('3');
        await busy.locator('.page-jump').press('Enter');
        await busy.waitForSelector('#mv-6-1-03.present');
        await busy.locator('[data-action=next]').tap();
        await busy.locator('#fl-phase').fill('135');
        await busy.evaluate(()=>window.resumeLessonWork());
        await busy.waitForSelector('html[data-offline="ready"][data-wuli-preparation="ready"]');
        assert.equal(await busy.locator('.present#mv-6-1-03').getAttribute('data-stage'),'1');
        assert.equal(await busy.locator('#fl-phase').inputValue(),'135');
        // A structural change must also invalidate the plan before the next click.
        assert(await busy.evaluate(()=>{
            const root=document.querySelector('.reveal'), selector='.slides>section';
            const before=root.querySelectorAll(selector).length;
            const extra=document.createElement('section');
            root.querySelector('.slides').append(extra);
            const after=root.querySelectorAll(selector).length;
            const active=root.querySelector('section.present');
            extra.remove();
            active.querySelector('[data-fragment-index="2"]').remove();
            const next=document.querySelector('[data-action=next]');
            next.click();
            next.click();
            return !!root.querySelector('#mv-6-1-04.present') &&
                after===before+1 && root.querySelectorAll(selector).length===before;
        }));
        await busy.close();
        await phone.goto(base+vibration.path);
        await phone.waitForSelector('html[data-offline="ready"]:not([data-wuli-startup])');
        const before=await phone.evaluate(()=>{
            const slides=[...document.querySelectorAll('.slides>section')];
            const force=document.querySelector('#mv-6-1-03');
            return [document.querySelector('.slides>section.present').id,
                slides.every(s=>s.offsetWidth>0),
                [...force.querySelectorAll('.fl-text .katex')].filter(n=>n.offsetWidth>0).length>0,
                [...force.querySelectorAll('.fl-text')].filter(n=>n.offsetWidth>0).length,
                force.querySelector('#fl-phase').value,
                !!force.querySelector('#fl-front').getAttribute('d'),
                force.querySelector('#fl-play').textContent];
        });
        assert.deepEqual(before,['mv-6-1-01',true,true,4,'300',true,'播放']);
        console.log('Whole section laid out and oscillator ready before leaving page one');
        await phone.context().setOffline(true);
        try{
            const forward=phone.locator('[data-action=next]');
            // Distinguish an indexed turn from a silent fallback to Reveal's
            // full-deck navigation without depending on runner speed.
            await phone.evaluate(()=>{
                const last=document.querySelector('.slides>section:last-of-type');
                window.unrelatedChanges=0;
                new MutationObserver(records=>window.unrelatedChanges+=records.length)
                    .observe(last,{attributes:true,attributeFilter:['class','hidden','aria-hidden','style']});
            });
            for(let n=1;n<=7;n++){
                const slide=phone.locator('#mv-6-1-0'+n+'.present');
                await slide.waitFor();
                const count=await slide.locator('.fragment').count();
                for(let k=0;k<=count;k++){
                    if(k)await forward.tap();
                    if(n===3){
                        if(!k)await phone.waitForSelector('#mv-6-1-03.fl-ready');
                        const panels=await slide.locator('.fl-text').evaluateAll(nodes=>nodes.map(node=>({
                            ready:node.querySelector('.katex').getBoundingClientRect().width>0,
                            visible:getComputedStyle(node).visibility==='visible'
                        })));
                        assert.deepEqual(panels,[0,1,2,3].map(i=>({ready:true,visible:i===k})));
                    }
                    const state=await slide.evaluate(s=>({
                        step:Number(s.dataset.beat??s.dataset.stage??s.dataset.step),
                        duration:getComputedStyle(s).transitionDuration,
                        fragment:getComputedStyle(s.querySelector('.fragment')).transitionDuration
                    }));
                    assert.deepEqual(state,{step:k,duration:'0s',fragment:'0s'},'§6.1 P'+n+' step '+k);
                }
                if(n===3){
                    await phone.locator('[data-action=prev]').tap();
                    await slide.locator('.fl-newton').waitFor();
                    await forward.tap();
                    await slide.locator('.fl-sol').waitFor();
                    const play=slide.locator('#fl-play');
                    const initial=await slide.locator('#fl-phase').inputValue();
                    await play.tap();
                    await phone.waitForFunction(v=>document.querySelector('#fl-phase').value!==v,initial);
                    // Leaving the experiment must stop its animation.
                    await forward.tap();
                    await phone.waitForSelector('#mv-6-1-04.present');
                    assert.equal(await phone.locator('#fl-play').textContent(),'播放');
                    continue;
                }
                if(n<7)await forward.tap();
            }
            assert.equal(await phone.evaluate(()=>window.unrelatedChanges),0,'rewrote a distant slide');
            await phone.locator('.page-jump').fill('3');
            await phone.locator('.page-jump').press('Enter');
            await phone.waitForSelector('#mv-6-1-03.present[data-stage="0"]');
            await phone.locator('[data-action=prev]').tap();
            await phone.waitForSelector('#mv-6-1-02.present');
            assert(await phone.evaluate(()=>{
                const page=document.querySelector('.slides>section.present');
                const groups=page.querySelectorAll('.fragment');
                return page.querySelectorAll('.fragment.visible').length===groups.length &&
                    groups[groups.length-1].classList.contains('current-fragment') &&
                    !page.hidden && !page.hasAttribute('aria-hidden') && !page.hasAttribute('inert') &&
                    document.querySelectorAll('.slide-background.present').length===1;
            }));
            await forward.tap();
            await phone.waitForSelector('#mv-6-1-03.present[data-stage="0"]');
            await phone.keyboard.press('ArrowRight');
            await phone.waitForSelector('#mv-6-1-03.present[data-stage="1"]');
            await forward.tap();
            await phone.waitForSelector('#mv-6-1-03.present[data-stage="2"]');
        }finally{await phone.context().setOffline(false)}
        console.log('§6.1 mobile offline navigation and oscillator passed');
    }
    // Mobile release must advance synchronously, once per gesture, even
    // when the current simulation is running and the network is gone.
    const waves=book.lessons.find(l=>l.id==='mechanical-waves-7-1' && l.status==='published');
    if(waves){
        await phone.goto(base+waves.path);
        await phone.waitForSelector('html[data-offline="ready"]:not([data-wuli-startup])');
        await phone.context().setOffline(true);
        try{
            const btn=phone.locator('#pulse-play');
            await btn.tap();
            await phone.waitForFunction(()=>document.querySelector('#pulse-play').textContent==='暂停');
            const stage=await phone.locator('.reveal').boundingBox();
            const x=stage.x+10,y=stage.y+10;
            const step=()=>phone.evaluate(()=>document.querySelector('.slides>section.present').dataset.step);
            const events=await phone.context().newCDPSession(phone);
            for(const [type,dx] of [['touchStart',0],['touchMove',60],['touchEnd',60]])
                await events.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x:x+dx,y}]});
            assert.equal(await step(),'0','a drag is not a tap');
            await phone.evaluate(()=>{
                window.stepsOnContact=[];
                window.stepsAtRelease=[];
                document.addEventListener('touchstart',e=>{
                    const slide=document.querySelector('.slides>section.present');
                    window.stepsOnContact.push([slide.id,slide.dataset.step,e.defaultPrevented]);
                });
                document.addEventListener('touchend',e=>{
                    const slide=document.querySelector('.slides>section.present');
                    window.stepsAtRelease.push([slide.id,slide.dataset.step,e.defaultPrevented]);
                });
            });
            const next=await phone.locator('[data-action=next]').boundingBox();
            const forward=()=>phone.touchscreen.tap(next.x+next.width/2,next.y+next.height/2);
            await phone.touchscreen.tap(x,y);
            await forward();
            await forward();
            await phone.locator('[data-action=prev]').tap();
            assert.deepEqual(await phone.evaluate(()=>window.stepsOnContact),[
                ['mw-7-1-01','0',false],['mw-7-1-01','2',true],
                ['mw-7-1-02','0',true],['mw-7-1-01','2',true]
            ]);
            assert.deepEqual(await phone.evaluate(()=>window.stepsAtRelease),[
                ['mw-7-1-01','1',true],['mw-7-1-01','2',true],
                ['mw-7-1-02','0',true],['mw-7-1-01','2',true]
            ]);
            assert.equal(await step(),'2');
            assert.notEqual(await btn.textContent(),'暂停');
            console.log('Offline touch release, animation interruption, drag and rapid navigation passed');
        }finally{await phone.context().setOffline(false)}
    }
    await phone.close();
    console.log('Mobile rotation, fragment sync and braking animation passed');
    assert.deepEqual(bad,[]);
} finally{await browser?.close();server.close();}
