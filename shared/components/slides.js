import {bindTaps} from './fast-touch.js';
import {lessonNavigation} from './lesson-navigation.js';
import 'virtual:wuli-fonts.css';
import Reveal from 'reveal.js';
import renderMathInElement from 'katex/contrib/auto-render';
import { findCourse, getLayout, layoutApplier } from '../editor/overrides.js';

// One logical slide, regardless of browser window or projector aspect ratio.
export async function createSlides(options = {}) {
    const {onEditorError,...deckOptions}=options;
    const container = document.querySelector('.reveal');
    renderMathInElement(container, {
        delimiters: [
            {left:'$$', right:'$$', display:true},
            {left:'\\[', right:'\\]', display:true},
            {left:'\\(', right:'\\)', display:false}
        ],
        throwOnError: false
    });
    const exporting = new URLSearchParams(location.search).has('wuli-pdf');
    // Phones: show the new step immediately. Keep lesson animation timelines intact.
    const instant = !exporting && (matchMedia('(pointer:coarse), (hover:none) and (max-width:1100px)').matches ||
        (navigator.maxTouchPoints>0 && Math.min(screen.width,screen.height)<=600));
    container.classList.toggle('instant-navigation', instant);
    let engine;
    const deck = new Reveal(container, {
        width:1600, height:900, margin:0,
        embedded:true,
        // Keep the same live SVG nodes and event handlers when a phone rotates.
        // Reveal's narrow scroll view rebuilds the slide DOM on exit.
        scrollActivationWidth:null,
        minScale:0.01,
        maxScale:10,
        controls:false, progress:false, slideNumber:false,
        hash:true, history:false, center:false,
        transition:'fade', transitionSpeed:'fast', autoSlide:0,
        loop:false, touch:false, fragments:true,
        keyboardCondition: e => !e.target?.closest?.('input, select, textarea, button, [contenteditable]'),
        ...deckOptions,
        ...(instant && !import.meta.env.DEV && {plugins:[...(deckOptions.plugins||[]),
            {id:'wuli-turns',init(instance){engine=instance}}]}),
        ...(instant && {transition:'none',backgroundTransition:'none',viewDistance:1,mobileViewDistance:1}),
        ...(exporting && {hash:false, keyboard:false, transition:'none'})
    });
    await deck.initialize();
    // Deliver steps only to the active page. Also notify the outgoing page
    // once, so its animation and media can stop when the presenter moves on.
    const handlers=new Map();
    // A prepared frame uses the original SVG/canvas and the original control
    // closures. Consume it only on the first visit at the same fragment.
    const painters=new Map(),painted=new WeakSet(),seen=new WeakSet();
    function firstFrame(slide){
        if(seen.has(slide) || !slide.classList.contains('future') ||
           slide.querySelector('.fragment.visible'))return;
        const paint=painters.get(slide);
        if(!paint)return;
        const funcs=['requestAnimationFrame','setTimeout','setInterval','queueMicrotask'];
        const natives=funcs.map(k=>window[k]);
        funcs.forEach((k,i)=>{window[k]=(...a)=>{console.log('TIMER',slide.id,k);return natives[i].apply(window,a)}});
        console.log('WARM',slide.id);
        try{paint(slide)}finally{funcs.forEach((k,i)=>window[k]=natives[i])}
        painted.add(slide);
    }
    seen.add(deck.getCurrentSlide());
    deck.on('slidechanged',e=>seen.add(e.currentSlide));
    deck.onSlide=(id,event,handler,canPrepare=false)=>{
        const owner=document.getElementById(id);
        if(!owner)return deck.on(event,handler);
        if(canPrepare && event==='slidechanged')painters.set(owner,handler);
        if(!handlers.has(event)){
            const pages=new Map();
            handlers.set(event,pages);
            deck.on(event,e=>{
                const current=deck.getCurrentSlide();
                if(event==='slidechanged' && e.previousSlide!==current)
                    pages.get(e.previousSlide)?.forEach(fn=>fn(e));
                const reusable=event==='slidechanged' && painted.delete(current)
                    && !current.querySelector('.fragment.visible');
                pages.get(current)?.forEach(fn=>{
                    if(!reusable || fn!==painters.get(current))fn(e);
                });
            });
        }
        const pages=handlers.get(event);
        if(!pages.has(owner))pages.set(owner,new Set());
        pages.get(owner).add(handler);
    };
    const slides = deck.getSlides();
    const course = findCourse();
    const applier = layoutApplier(slides);
    const saved = await getLayout(course);
    applier.apply(saved.layout);


    if (exporting) {
        window.wuliPDF = import('./pdf.js').then(({preparePDF}) => preparePDF(deck, container));
        return deck;
    }

    // Presentation controls live outside the slide, and do not compete with its content.
    const bar = document.createElement('nav');
    bar.className = 'presentation-toolbar';
    bar.setAttribute('aria-label', '放映控制');
    bar.innerHTML = `<button type="button" data-action="prev" aria-label="上一页" title="上一页（←）">‹</button>
        <span class="page-counter"
        style="display:inline-flex;align-items:center;gap:5px;">
        <input class="page-jump"
            type="text"
            inputmode="numeric"
            autocomplete="off"
            aria-label="输入页码并按回车跳转"
            title="点击输入页码，回车跳转"
            style="font:inherit;color:inherit;
                   background:transparent;
                   border:0;border-radius:4px;
                   width:3ch;height:27px;
                   padding:0 3px;text-align:center;
                   cursor:text;box-sizing:content-box;">
        <span class="page-total"></span>
    </span>
        <button type="button" data-action="next" aria-label="下一页" title="下一页（→）">›</button>
        <span class="toolbar-divider" aria-hidden="true"></span>
        <button type="button" data-action="fullscreen" class="fullscreen-button" aria-label="全屏放映" title="全屏放映">⛶ <span>全屏</span></button>`;
    document.body.append(bar);
    const previous = bar.querySelector('[data-action="prev"]');
    const next = bar.querySelector('[data-action="next"]');
    const fullscreen = bar.querySelector('[data-action="fullscreen"]');
    const pageJump = bar.querySelector('.page-jump');

    pageJump.addEventListener('focus', () => {
        pageJump.style.background = '#ffffff';
        pageJump.style.outline = '1px solid #286b82';
        pageJump.select();
    });

    pageJump.addEventListener('click', () => {
        pageJump.select();
    });

    pageJump.addEventListener('keydown', e => {
        e.stopPropagation();

        if (e.key === 'Enter') {
            e.preventDefault();

            const slides = deck.getSlides();
            const value = pageJump.value.trim();
            const page = Number(value);

            if (value && Number.isInteger(page)
                && page >= 1 && page <= slides.length) {
                const indices = deck.getIndices(slides[page-1]);
                deck.slide(indices.h, indices.v, -1);
                pageJump.blur();
            } else {
                pageJump.select();
            }
        }

        if (e.key === 'Escape') {
            e.preventDefault();
            pageJump.blur();
        }
    });

    pageJump.addEventListener('blur', () => {
        pageJump.style.background = 'transparent';
        pageJump.style.outline = 'none';
        sync();
    });

    const total = bar.querySelector('.page-total');
    total.textContent = `/ ${slides.length}`;
    function updateButton(button,disabled,title) {
        if(button.disabled!==disabled) button.disabled=disabled;
        if(button.title!==title){
            button.title=title;
            button.setAttribute('aria-label',title);
        }
    }
    function sync() {
        const current = deck.getCurrentSlide();
        const index = slides.indexOf(current);
        if (document.activeElement !== pageJump && pageJump.value !== String(index+1)) {
            pageJump.value = String(index+1);
        }
        const fragments = deck.availableFragments();
        updateButton(previous, index <= 0 && !fragments.prev, fragments.prev ? '上一步动画' : '上一页');
        updateButton(next, index >= slides.length-1 && !fragments.next, fragments.next ? '下一步动画' : '下一页');
        document.body.classList.toggle('dark-slide', current?.classList.contains('cover') ?? false);
    }
    previous.addEventListener('click', e => { deck.prev(); if(e.detail) previous.blur(); });
    next.addEventListener('click', e => { deck.next(); if(e.detail) next.blur(); });
    fullscreen.addEventListener('click', async e => {
        try {
            if(document.fullscreenElement) await document.exitFullscreen();
            else await document.documentElement.requestFullscreen();
        } catch(error) {
            console.error('全屏切换失败', error);
            alert('浏览器未能切换全屏，请使用浏览器自身的全屏功能。');
        }
        if(e.detail) fullscreen.blur();
    });
    // Diagnose actual content geometry rather than hiding overflow or shrinking type.
    function checkLayout() {
        const current = deck.getCurrentSlide();
        const frame = current?.querySelector('.lesson-frame');
        if(!frame) return [];
        const boundary = frame.getBoundingClientRect();
        const scale = deck.getScale() || 1;
        const problems = [];
        function outside(r, b) {
            return r.bottom > b.bottom + 3*scale || r.right > b.right + 3*scale ||
                   r.top < b.top - 3*scale || r.left < b.left - 3*scale;
        }
        // Check both the overall frame and local regions, so a panel cannot overlap
        // the question/footer even when both remain inside the frame.
        for(const el of frame.querySelectorAll('*')) {
            if(el.closest('.katex-mathml') || (el.closest('svg') && el.tagName.toLowerCase()!=='svg') ||
               (el.closest('.katex') && !el.matches('.katex .base')) || !el.getClientRects().length) continue;
            const r = el.getBoundingClientRect();
            const region = el.parentElement.closest('.lab-grid,.theory-grid,.experiment,.definition,.slide-heading');
            if(outside(r,boundary) || (region && outside(r,region.getBoundingClientRect()))) problems.push(el);
        }
        if(problems.length) console.warn('课件安全区溢出', deck.getIndices(), problems);
        return problems;
    }
    let frameRequest = 0;
    function refresh() {
        cancelAnimationFrame(frameRequest);
        frameRequest = requestAnimationFrame(() => {
            deck.layout(); sync(); if(import.meta.env.DEV)checkLayout();
        });
    }

    // WULI STEP NAVIGATION
    // Interactive elements never trigger presentation navigation.
    const interactiveSelector = [
        'a', 'button', 'input', 'select', 'textarea',
        'label', 'audio', 'video', 'iframe',
        'summary', '[contenteditable]',
        '[role="button"]', '[role="slider"]',
        '[data-prevent-swipe]', '[data-no-advance]',
        '.experiment', '.b3-lab',
        '.presentation-toolbar'
    ].join(',');

    if(instant)bindTaps(container,bar,interactiveSelector,deck);
    container.addEventListener('click', event => {
        if (event.defaultPrevented || event.button !== 0) return;
        if (event.ctrlKey || event.metaKey ||
            event.altKey || event.shiftKey) return;

        if (!(event.target instanceof Element)) return;
        if (event.target.closest(interactiveSelector)) return;
        if (deck.isOverview() || deck.isPaused()) return;

        const selection = window.getSelection();
        if (selection && !selection.isCollapsed) return;

        deck.next();
    });

    // Synchronize toolbar state when fragments change.
    deck.on('fragmentshown', sync);
    deck.on('fragmenthidden', sync);

    if(import.meta.env.DEV)deck.on('slidechanged',refresh);
    if(!instant){
        const style=document.createElement('style');
        style.textContent='.reveal .slides>section:not(.present) *{animation-play-state:paused!important} .reveal.fade .slides>section{transition-duration:160ms}';
        document.head.append(style);
    }
    window.addEventListener('resize', refresh);
    document.addEventListener('fullscreenchange', () => {
        const active = Boolean(document.fullscreenElement);
        fullscreen.querySelector('span').textContent = active ? '退出' : '全屏';
        fullscreen.setAttribute('aria-label', active ? '退出全屏' : '全屏放映');
        refresh();
    });
    document.fonts?.ready.then(refresh);
    refresh();
    if (import.meta.env.DEV && course) {
        try {
          const { mountEditor } = await import('../editor/editor.js');
          mountEditor({deck, container, bar, course, saved, applier});
        } catch(error) {
          if(!onEditorError) throw error;
          onEditorError(error);
        }
    }
    // Start idle work after the editor import so lesson artwork can register
    // in the same turn. Both players now prepare the same initial frames.
    lessonNavigation(deck,sync,firstFrame,engine);
    return deck;
}
