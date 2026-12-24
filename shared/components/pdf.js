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
    pages.append(frame);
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
    const panel = document.createElement('div');
    panel.id = 'pdf-panel';
    panel.setAttribute('role', 'status');
    panel.textContent = '正在准备整节课件…';
    document.body.append(panel, pages);
    style(document, `
        #pdf-panel { position:fixed; inset:0; z-index:2147483647; background:#102b36;
            color:white; font:18px system-ui; display:grid; place-content:center; gap:24px; text-align:center }
        #pdf-panel button { font:inherit; padding:10px; cursor:pointer }
        #pdf-pages { position:absolute; left:-2000px; top:0; width:1600px }
        #pdf-pages iframe { display:block; width:1600px; height:900px; border:0; break-after:page }
        #pdf-pages iframe:last-child { break-after:auto }
        @page { size:1600px 900px; margin:0 }
        @media print {
            html, body { display:block!important; margin:0!important; padding:0!important;
                height:auto!important; overflow:visible!important; width:1600px!important }
            body > :not(#pdf-pages) { display:none!important }
            #pdf-pages { position:static }
        }
    `);
    document.head.lastElementChild.dataset.pdfUi = '';
    try {
        // The first lesson loads its interactive modules asynchronously.
        const deadline = Date.now() + 30000;
        while (document.documentElement.hasAttribute('data-wuli-startup')) {
            if (Date.now() > deadline || document.documentElement.dataset.wuliStartup === 'error')
                throw new Error('课件未能初始化，请刷新重试。');
            await tick();
        }
        await tick();
        const slides = deck.getSlides();
        for (const [index, slide] of slides.entries()) {
            const {h, v} = deck.getIndices(slide);
            deck.slide(h, v, -1);
            do {
                panel.textContent = `正在导出第 ${index + 1} / ${slides.length} 张幻灯片 · PDF 第 ${pages.children.length + 1} 页`;
                await settle(slide);
                await snapshot(container, slide, pages);
            } while (deck.nextFragment());
        }
        panel.textContent = `共 ${pages.children.length} 页 · 请在打印窗口选择“另存为 PDF”`;
        const button = document.createElement('button');
        button.textContent = '重新打开打印窗口';
        button.onclick = () => window.print();
        panel.append(button);
        window.print();
    } catch (error) {
        console.error(error);
        panel.textContent = '导出失败 · ' + error.message;
    }
}
