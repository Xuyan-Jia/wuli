import {stepEvents,stepPanels} from './tools/lesson-navigation.js';
import { defineConfig } from 'vite';
import { catalog } from './tools/catalog.js';
import { directory } from './tools/directory.js';
import { layoutSave } from './tools/layout-save.js';
import { sectionPDF } from './tools/section-pdf.js';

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
        plugins:[stepEvents(book),directory(book),layoutSave(book),sectionPDF(book)],
        server:{
            host:'127.0.0.1', port:5173, strictPort:true,
            // Saving a layout must not reset editor selection or undo history.
            watch:{ignored:['**/layout.overrides.json','**/.wuli-edit-*.tmp']}
        },
        build:{outDir:'dist',rolldownOptions:{input}}
    };
});
