import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';

export default defineConfig({

    base: './',

    server: {
        host: '127.0.0.1',
        port: 5173,
        strictPort: true
    },

    build: {
        outDir: 'dist',

        rolldownOptions: {
            input: {
                home: fileURLToPath(
                    new URL('./index.html', import.meta.url)
                ),

                kinematics11: fileURLToPath(
                    new URL('./courses/mechanics/kinematics-1-1/index.html', import.meta.url)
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
