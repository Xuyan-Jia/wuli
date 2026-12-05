import Reveal from 'reveal.js';
import renderMathInElement from 'katex/contrib/auto-render';
import 'reveal.js/reveal.css';
import 'katex/dist/katex.min.css';

// One logical slide, regardless of browser window or projector aspect ratio.
export async function createSlides(options = {}) {
    const container = document.querySelector('.reveal');
    renderMathInElement(container, {
        delimiters: [
            {left:'$$', right:'$$', display:true},
            {left:'\\[', right:'\\]', display:true},
            {left:'\\(', right:'\\)', display:false}
        ],
        throwOnError: false
    });
    const deck = new Reveal(container, {
        width:1600, height:900, margin:0,
        embedded:true,
        minScale:0.01,
        maxScale:10,
        controls:false, progress:false, slideNumber:false,
        hash:true, history:false, center:false,
        transition:'fade', transitionSpeed:'fast', autoSlide:0,
        loop:false, touch:false,
        keyboardCondition: e => !e.target?.closest?.('input, select, textarea, button, [contenteditable]'),
        ...options
    });
    await deck.initialize();

    // Presentation controls live outside the slide, and do not compete with its content.
    const bar = document.createElement('nav');
    bar.className = 'presentation-toolbar';
    bar.setAttribute('aria-label', '放映控制');
    bar.innerHTML = `<button type="button" data-action="prev" aria-label="上一页" title="上一页（←）">‹</button>
        <span class="page-counter" aria-live="polite"></span>
        <button type="button" data-action="next" aria-label="下一页" title="下一页（→）">›</button>
        <span class="toolbar-divider" aria-hidden="true"></span>
        <button type="button" data-action="fullscreen" class="fullscreen-button" aria-label="全屏放映" title="全屏放映">⛶ <span>全屏</span></button>`;
    document.body.append(bar);
    const previous = bar.querySelector('[data-action="prev"]');
    const next = bar.querySelector('[data-action="next"]');
    const fullscreen = bar.querySelector('[data-action="fullscreen"]');
    function sync() {
        const slides = deck.getSlides();
        const current = deck.getCurrentSlide();
        const index = slides.indexOf(current);
        bar.querySelector('.page-counter').textContent = `${index+1} / ${slides.length}`;
        previous.disabled = index <= 0;
        next.disabled = index >= slides.length-1;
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
            deck.layout(); sync(); checkLayout();
        });
    }
    deck.on('slidechanged', refresh);
    window.addEventListener('resize', refresh);
    document.addEventListener('fullscreenchange', () => {
        const active = Boolean(document.fullscreenElement);
        fullscreen.querySelector('span').textContent = active ? '退出' : '全屏';
        fullscreen.setAttribute('aria-label', active ? '退出全屏' : '全屏放映');
        refresh();
    });
    document.fonts?.ready.then(refresh);
    refresh();
    return deck;
}
