import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';
import { layoutSave } from './tools/layout-save.js';

import { sectionPDF } from './tools/section-pdf.js';

export default defineConfig({

    base: './',
    plugins: [layoutSave(), sectionPDF()],

    server: {
        host: '127.0.0.1',
        port: 5173,
        strictPort: true,
        // Dev mode reads these files from disk through the save plugin. Saving
        // layout tweaks must not reload the current editor or reset undo history.
        watch: { ignored: ['**/layout.overrides.json', '**/.wuli-edit-*.tmp'] }
    },

    build: {
        outDir: 'dist',

        rolldownOptions: {
            input: {
                home: fileURLToPath(
                    new URL('./index.html', import.meta.url)
                ),

                kinematicsChapter: fileURLToPath(
                    new URL('./courses/mechanics/kinematics/index.html', import.meta.url)
                ),

                kinematics12: fileURLToPath(
                    new URL('./courses/mechanics/kinematics-1-2/index.html', import.meta.url)
                ),

                kinematics11: fileURLToPath(
                    new URL('./courses/mechanics/kinematics-1-1/index.html', import.meta.url)
                ),

                kinematics13: fileURLToPath(
                    new URL('./courses/mechanics/kinematics-1-3/index.html', import.meta.url)
                ),

                kinematics14: fileURLToPath(
                    new URL('./courses/mechanics/kinematics-1-4/index.html', import.meta.url)
                ),

                kinematics15: fileURLToPath(
                    new URL('./courses/mechanics/kinematics-1-5/index.html', import.meta.url)
                ),

                kinematics16: fileURLToPath(
                    new URL('./courses/mechanics/kinematics-1-6/index.html', import.meta.url)
                ),

                vibrationsChapter: fileURLToPath(
                    new URL('./courses/mechanics/vibrations/index.html', import.meta.url)
                ),

                vibrations61: fileURLToPath(
                    new URL('./courses/mechanics/vibrations-6-1/index.html', import.meta.url)
                ),

                vibrations62: fileURLToPath(
                    new URL('./courses/mechanics/vibrations-6-2/index.html', import.meta.url)
                ),

                vibrations63: fileURLToPath(
                    new URL('./courses/mechanics/vibrations-6-3/index.html', import.meta.url)
                ),

                thinFilm: fileURLToPath(
                    new URL(
                        './courses/optics/thin-film/index.html',
                        import.meta.url
                    )
                )
            }
        }
    }
});
