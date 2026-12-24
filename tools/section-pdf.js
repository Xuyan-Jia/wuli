import { chromium } from 'playwright-core';
import { relative, sep } from 'node:path';

async function launch() {
    const executablePath = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH;
    if (executablePath) return chromium.launch({executablePath});
    for (const channel of ['chrome', 'msedge', undefined]) {
        try { return await chromium.launch({channel}); } catch { /* try next installation */ }
    }
    throw new Error('未找到可用的浏览器。请在项目目录运行 npx playwright-core install chromium 后重试。');
}

// Only serve a fixed lesson entry from this loopback Vite instance. Never
// navigate the renderer to a URL or host supplied by the requester.
function install(server) {
    const entries = Object.values(server.config.build.rolldownOptions.input)
        .map(file => '/' + relative(server.config.root, file).split(sep).join('/'))
        .filter(path => path.startsWith('/courses/'));
    let busy = false;
    server.middlewares.use('/__wuli/section-pdf', async (req, res) => {
        const port = server.httpServer.address().port;
        const origin = 'http://127.0.0.1:' + port;
        const local = ['127.0.0.1','::1','::ffff:127.0.0.1'].includes(req.socket.remoteAddress);
        const path = new URLSearchParams(req.url.split('?')[1]).get('lesson');
        const fail = (code, message) => {
            res.writeHead(code, {'Content-Type':'text/plain; charset=utf-8'});
            res.end(message);
        };
        if (!local || req.method !== 'POST' || !['127.0.0.1','localhost'].some(host =>
            req.headers.host === host + ':' + port && req.headers.origin === 'http://' + req.headers.host)
            || req.headers['x-wuli-export'] !== 'pdf') return fail(403, '请从本机课件目录导出。');
        if (!entries.includes(path)) return fail(404, '未找到该课件。');
        if (busy) return fail(409, '正在生成其他课件，请稍后重试。');
        busy = true;
        let browser;
        let timer;
        try {
            browser = await launch();
            const close = () => browser.close().catch(() => {});
            res.once('close', close);
            timer = setTimeout(close, 240000);
            const page = await browser.newPage({viewport:{width:1600,height:900}, reducedMotion:'reduce'});
            await page.goto(origin + path + '?wuli-pdf=1', {waitUntil:'domcontentloaded'});
            await page.waitForFunction(() => !!window.wuliPDF);
            const pages = await page.evaluate(() => window.wuliPDF);
            if (!pages) throw new Error('没有可导出的页面。');
            const pdf = await page.pdf({
                preferCSSPageSize:true, printBackground:true, displayHeaderFooter:false
            });
            res.writeHead(200, {
                'Content-Type':'application/pdf', 'Cache-Control':'no-store',
                'Content-Disposition':'attachment; filename="wuli.pdf"',
                'Content-Length':pdf.length
            });
            res.end(pdf);
        } catch (error) {
            console.error('PDF export failed', error);
            if (!res.destroyed) fail(500, error.message.startsWith('未找到可用') ?
                error.message : '课件导出失败，请检查项目终端后重试。');
        } finally {
            clearTimeout(timer);
            await browser?.close().catch(() => {});
            busy = false;
        }
    });
}

export function sectionPDF() {
    return {name:'wuli-section-pdf', configureServer:install, configurePreviewServer:install};
}
