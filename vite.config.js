import {resolve} from 'node:path';
import {stepEvents,stepPanels} from './tools/lesson-navigation.js';
import { defineConfig } from 'vite';
import { catalog } from './tools/catalog.js';
import { directory } from './tools/directory.js';
import { layoutSave } from './tools/layout-save.js';
import { sectionPDF } from './tools/section-pdf.js';

// Vite can emit the shared theme after the entry stylesheet in a multi-page
// build. Keep the same cascade as the source HTML, including equal-specificity
// lesson rules for headings, formulas and controls.
function lessonStyles(book){
    const entries=new Set(book.lessons.map(l=>resolve(l.path)));
    return {
        name:'wuli-lesson-styles',apply:'build',
        transformIndexHtml:{order:'post',handler(html,ctx){
            if(!entries.has(ctx.filename))return;
            const link=/<link\b[^>]*\brel="stylesheet"[^>]*>/gi;
            const styles=html.match(link)||[];
            const theme=styles.find(tag=>/\/optics-[\w-]+\.css"/.test(tag));
            if(!theme)return;
            // Vite also appends extracted links after inline lesson overrides.
            const ordered=[theme,...styles.filter(tag=>tag!==theme)];
            return html.replace(link,'').replace(/<style\b|<\/head>/i,
                anchor=>ordered.join('\n  ')+'\n'+anchor);
        }}
    };
}

export default defineConfig(({mode}) => {
    const book=catalog();
    const {fonts,layoutFiles}=book;
    const input={...book.inputs};
    if (mode==='release') {
        for(const l of book.lessons) if(l.status==='draft') {
            delete input[l.id];
            delete layoutFiles[l.id];
        }
    }
    return {
        base:'./',
        define:{__WULI_REGISTRY__:JSON.stringify({fonts,layoutFiles})},
        css:{postcss:{plugins:[stepPanels()]}},
        plugins:[lessonStyles(book),stepEvents(book),directory(book),layoutSave(book),sectionPDF(book)],
        server:{
            host:'127.0.0.1', port:5173, strictPort:true,
            // Saving a layout must not reset editor selection or undo history.
            watch:{ignored:['**/layout.overrides.json','**/.wuli-edit-*.tmp']}
        },
        build:{outDir:'dist',rolldownOptions:{input}}
    };
});
