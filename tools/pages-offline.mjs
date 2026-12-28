import {existsSync} from 'node:fs';
import {readFile,writeFile,copyFile,unlink} from 'node:fs/promises';
import {createHash} from 'node:crypto';

// Follow static and lazy imports, including CSS, image and font dependencies.
export async function offline(book){
    const manifest=JSON.parse(await readFile('dist/manifest.json','utf8'));
    await unlink('dist/manifest.json');
    await copyFile('tools/pages-worker.js','dist/sw.js');
    const client=await readFile('tools/pages-client.js','utf8');
    for(const lesson of book.lessons.filter(l=>l.status==='published')){
        const target='dist/'+lesson.path;
        const html=await readFile(target,'utf8');
        const files=new Set(),seen=new Set();
        function visit(key){
            if(seen.has(key))return;
            seen.add(key);
            const entry=manifest[key];
            if(entry.file!==lesson.path) files.add(entry.file);
            for(const file of [...entry.css||[],...entry.assets||[]])files.add(file);
            for(const child of [...entry.imports||[],...entry.dynamicImports||[]])visit(child);
        }
        visit(lesson.path);
        // HTML images may be emitted independently of the JS module graph.
        for(const {file} of Object.values(manifest))if(file.startsWith('assets/')&&html.includes(file))files.add(file);
        for(const file of files){
            if(!file.endsWith('.css'))continue;
            const css=await readFile('dist/'+file,'utf8');
            for(const match of css.matchAll(/url\(\s*["']?([^"')\s]+)/g)){
                const u=new URL(match[1],'https://local/'+file);
                if(existsSync('dist'+u.pathname)&&u.origin==='https://local'&&u.pathname.startsWith('/assets/'))files.add(u.pathname.slice(1));
            }
        }
        const list=JSON.stringify([...files]);
        const version=createHash('sha256').update(html+list+client).digest('hex').slice(0,20);
        const script='<script type="module" data-build="'+version+'">'+client+'\nprepare('+list+',"'+version+'");</script>';
        await writeFile(target,html.replace('</body>',()=>script+'</body>'));
    }
}
