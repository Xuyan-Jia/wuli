import { resolve } from 'node:path';

const esc = value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;')
    .replaceAll('>','&gt;').replaceAll('"','&quot;');

function row(lesson,theme) {
    const vib=theme==='vib';
    const kind=vib?'vib':theme==='star'?'star':'book';
    const ready=lesson.status==='published';
    const phrases=lesson.phrases?.join('')===lesson.title ? lesson.phrases : [lesson.title];
    const title=phrases.map(p=>`<span class="${vib?'vib':'chapter'}-phrase">${esc(p)}</span>`).join('<wbr>');
    const status=`<span class="${kind}-status">${ready?'打开课件':'待发布'} <span aria-hidden="true">↗</span></span>`;
    return `<li><a class="${kind}-section${ready?' ready':''}" href="../${lesson.id}/index.html" data-status="${lesson.status}">
      <span class="chapter-number">§${lesson.chapter}.${lesson.section}${lesson.optional?'<span class="vib-star" aria-label="选学">*</span>':''}</span>
      <span class="${kind}-section-info"><span class="${kind}-section-title">${title}</span>${vib?'<span class="vib-section-desc">'+esc(lesson.description||'')+'</span>':''}${vib?'':status}</span>${vib?status:''}
    </a></li>`;
}

export function directory({chapters,lessons,css,layoutFiles}) {
    const imports=Object.values(layoutFiles).map(path=>`"/${path}":()=>import("/${path}")`);

    return {
        name:'wuli-directory',
        resolveId(id){
            if(id==='virtual:wuli-layouts')return '\0wuli-layouts';
            if(id==='virtual:wuli-fonts.css')return '\0wuli-fonts.css'; },
        load(id){
            if(id==='\0wuli-layouts')return 'export default {'+imports.join(',')+'}';
            if(id==='\0wuli-fonts.css')return css; },
        transformIndexHtml:{
            order:'pre',
            handler(html,ctx) {
                if (ctx.filename===resolve('index.html')) {
                    const list=chapters.filter(c=>!html.includes('./'+c.path));
                    const links=list.map(c=>`<a href="./${c.path}"><span>第 ${c.chapter} 章</span>${esc(c.title)} <b aria-hidden="true">↗</b></a>`);
                    return html.replace('<!-- wuli:chapters -->',links.length?
                        '<nav class="page-width book-index" aria-label="更多章节">'+links.join('')+'</nav>':'');
                }
                const chapter=chapters.find(c=>ctx.filename===resolve(c.path));
                if (!chapter) return html;
                const rows=lessons.filter(l=>l.chapter===chapter.chapter && l.status!=='draft');
                if(!html.includes('<!-- wuli:sections -->')) throw Error(chapter.path+' 缺少目录插槽');
                return html.replace('<!-- wuli:sections -->',rows.map(l=>row(l,chapter.theme)).join('\n'))
                    .replace('<!-- wuli:count -->',String(rows.length).padStart(2,'0'));
            }
        },
        configureServer(server) {
            server.watcher.on('all',(_event,path)=>{
                if(/\/(chapter|lesson|font)\.json$/.test(path.replaceAll('\\','/'))) void server.restart();
            });
        }
    };
}
