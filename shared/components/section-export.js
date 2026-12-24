const menu = document.createElement('button');
menu.type = 'button';
menu.textContent = '导出整节 PDF';
menu.hidden = true;
menu.style.cssText = 'position:fixed;z-index:10000;padding:12px 20px;border-radius:9px;border:1px solid #ffffff30;background:#142833;color:#fff;box-shadow:0 6px 25px #0005;cursor:pointer;font:15px system-ui';
const status = document.createElement('div');
status.setAttribute('role','status');
status.hidden = true;
status.style.cssText = 'position:fixed;bottom:22px;left:50%;transform:translateX(-50%);z-index:9999;background:#142833;color:white;padding:12px 20px;border-radius:9px;font:15px system-ui;max-width:90vw;box-shadow:0 6px 25px #0005';
document.body.append(menu, status);
let selected, timer, busy = false;
function notice(message, duration) {
    clearTimeout(timer);
    status.textContent = message;
    status.hidden = false;
    if (duration) timer = setTimeout(() => status.hidden = true, duration);
}
function hide() { menu.hidden = true; }
function bind(target, link, title) {
    target.title = '右键导出整节 PDF';
    target.addEventListener('contextmenu', event => {
        if (event.shiftKey) return;
        event.preventDefault();
        selected = {link, title};
        menu.hidden = false;
        const rect = target.getBoundingClientRect();
        const x = event.clientX || rect.left;
        const y = event.clientY || rect.bottom;
        menu.style.left = Math.max(4, Math.min(x, innerWidth - menu.offsetWidth - 6)) + 'px';
        menu.style.top = Math.max(4, Math.min(y, innerHeight - menu.offsetHeight - 6)) + 'px';
        menu.focus({preventScroll:true});
    });
}
for (const link of document.querySelectorAll('.chapter-sections a[href]')) {
    if (link.dataset.status!=='published') continue;
    const number = link.querySelector('.chapter-number').textContent.trim();
    const name = link.querySelector('[class$="-section-title"]').textContent.trim();
    bind(link, link, number + ' ' + name);
}
// Thin-film interference currently has no intermediate chapter directory.
for (const link of document.querySelectorAll('.course-action[href*="/thin-film/"]')) {
    const heading = link.parentElement.querySelector('h3');
    bind(heading, link, heading.textContent);
    bind(link, link, heading.textContent);
}
document.addEventListener('pointerdown', e => { if (!menu.contains(e.target)) hide(); });
document.addEventListener('keydown', e => {
    if (!menu.hidden && e.key === 'Escape') { hide(); selected.link.focus(); }
});
document.addEventListener('focusin', e => { if (e.target !== menu) hide(); });
window.addEventListener('wheel', hide, {passive:true});
window.addEventListener('resize', hide);

menu.onclick = async () => {
    hide();
    if (busy) return;
    const {link, title} = selected;
    busy = true;
    notice('正在生成 ' + title + ' · 16∶9 PDF…');
    try {
        if (import.meta.env.MODE === 'release') {
            const file = document.createElement('a');
            file.href = new URL('lesson.pdf', link.href).href;
            file.download = title.replace(/[\\/:*?"<>|]/g, '') + '.pdf';
            document.body.append(file);
            file.click();
            file.remove();
            notice('正在下载 ' + file.download, 4500);
            return;
        }
        const path = new URL(link.href).pathname;
        const response = await fetch('/__wuli/section-pdf?lesson=' + encodeURIComponent(path), {
            method:'POST', headers:{'X-Wuli-Export':'pdf'}
        });
        const type = response.headers.get('content-type') || '';
        if (!response.ok || !type.includes('application/pdf')) {
            throw new Error(type.startsWith('text/plain') ? await response.text() :
                '请通过 npm run dev 或 npm run preview 启动课件后导出。');
        }
        const download = document.createElement('a');
        download.href = URL.createObjectURL(await response.blob());
        download.download = title.replace(/[\\/:*?"<>|]/g, '') + '.pdf';
        document.body.append(download);
        download.click();
        download.remove();
        setTimeout(() => URL.revokeObjectURL(download.href), 60000);
        notice('已生成 ' + download.download, 4500);
    } catch (error) {
        notice(error.message, 14000);
    } finally { busy = false; }
};
