// Run in a separate copy of the lesson so playback and editor state stay intact.
const tick = () => new Promise(resolve => requestAnimationFrame(resolve));

function style(doc, css) {
    const node = doc.createElement('style');
    node.textContent = css;
    doc.head.append(node);
}

async function settle(root) {
    await tick();
    await Promise.all([...root.querySelectorAll('img')].map(image => {
        image.loading = 'eager';
        return image.decode().catch(() => {
            if (image.currentSrc) throw new Error('图片加载失败，请刷新重试。');
        });
    }));
    await root.ownerDocument.fonts.ready;
    await tick();
}

// Separate documents keep SVG references, IDs and slide-specific selectors local.
async function snapshot(container, slide, pages) {
    const frame = document.createElement('iframe');
    frame.title = '第 ' + (pages.children.length + 1) + ' 页';
    const sheet = document.createElement('div');
    sheet.append(frame);
    pages.append(sheet);
    const doc = frame.contentDocument;
    doc.documentElement.lang = document.documentElement.lang;
    doc.documentElement.className = document.documentElement.className;
    // Skip Reveal's paper theme, which forces every fragment visible.
    doc.documentElement.classList.add('print-pdf');
    doc.body.className = document.body.className;
    const styles = [...document.head.querySelectorAll('link[rel=stylesheet], style:not([data-pdf-ui])')];
    await Promise.all(styles.map(node => new Promise((resolve, reject) => {
        const copy = doc.importNode(node, true);
        if (node.tagName === 'LINK') {
            copy.onload = resolve;
            copy.onerror = () => reject(new Error('课件样式加载失败。'));
        } else resolve();
        doc.head.append(copy);
    })));
    style(doc, `
        * { print-color-adjust:exact!important; -webkit-print-color-adjust:exact!important;
            animation:none!important; transition:none!important }
        .reveal, .reveal .slides { position:absolute!important; inset:0!important;
            width:1600px!important; height:900px!important; transform:none!important; zoom:1!important }
        .reveal .slides > section { display:block!important; opacity:1!important;
            visibility:visible!important; transform:none!important; top:0!important }
        .notes { display:none!important }
    `);
    const root = doc.importNode(container, false);
    const slides = doc.importNode(container.querySelector('.slides'), false);
    const copy = doc.importNode(slide, true);
    // Some PDF readers reject the interference bands' 300-segment shading.
    // Keep extrema and endpoints while sampling the same three periods.
    for (const gradient of copy.querySelectorAll('linearGradient')) {
        const stops = gradient.querySelectorAll('stop');
        if (stops.length === 301 && gradient.id.endsWith('-gradient')) {
            stops.forEach((stop, i) => { if (i % 5) stop.remove(); });
        }
    }
    slides.append(copy);
    root.append(slides);
    doc.body.append(root);
    const canvases = slide.querySelectorAll('canvas');
    copy.querySelectorAll('canvas').forEach((canvas, i) => {
        canvas.getContext('2d').drawImage(canvases[i], 0, 0);
    });
    await settle(copy);
}

export async function preparePDF(deck, container) {
    const pages = document.createElement('main');
    pages.id = 'pdf-pages';
    document.body.append(pages);
    // Whole inches give Chromium an exact 1152 × 648 pt MediaBox. Scale the
    // original 1600 × 900 viewport uniformly without reflowing the lesson.
    style(document, `
        #pdf-pages { position:absolute; left:-2000px; top:0; width:16in }
        #pdf-pages > div { width:16in; height:9in; overflow:hidden; break-after:page }
        #pdf-pages > div:last-child { break-after:auto }
        #pdf-pages iframe { display:block; width:1600px; height:900px; border:0;
            transform-origin:top left; transform:scale(.96) }
        @page { size:16in 9in; margin:0 }
        @media print {
            html, body { display:block!important; margin:0!important; padding:0!important;
                height:auto!important; overflow:visible!important; width:16in!important }
            body > :not(#pdf-pages) { display:none!important }
            #pdf-pages { position:static }
        }
    `);
    document.head.lastElementChild.dataset.pdfUi = '';
    // The first lesson loads its interactive modules asynchronously.
    const deadline = Date.now() + 30000;
    while (document.documentElement.hasAttribute('data-wuli-startup')) {
        if (Date.now() > deadline || document.documentElement.dataset.wuliStartup === 'error')
            throw new Error('课件未能初始化，请刷新重试。');
        await tick();
    }
    await tick();
    for (const slide of deck.getSlides()) {
        const {h, v} = deck.getIndices(slide);
        deck.slide(h, v, -1);
        do {
            await settle(slide);
            await snapshot(container, slide, pages);
        } while (deck.nextFragment());
    }
    return pages.children.length;
}
