import { defineConfig } from 'vite';
import { resolve } from 'path';
import { fileURLToPath } from 'url';
import vitePluginString from 'vite-plugin-string';

const __dirname = fileURLToPath(new URL('.', import.meta.url));

export default defineConfig({
  base: '/impractical-series/',

  esbuild: {
    keepNames: true,
  },

  plugins: [
    vitePluginString({
      include: '**/*glsl',
    }),
  ],

  build: {
    target: 'esnext',
    modulePreload: {
      polyfill: true,
    },
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        project: resolve(__dirname, 'project.html'),
        threaded: resolve(__dirname, 'src/experiments/threaded/index.html'),
        hypnosis: resolve(
          __dirname,
          'src/experiments/hypnosis-spiral/index.html'
        ),
        penumbra: resolve(__dirname, 'src/experiments/penumbra/index.html'),
        parametric: resolve(
          __dirname,
          'src/experiments/parametric-love/index.html'
        ),
        archivist: resolve(
          __dirname,
          'src/experiments/archivist-vault/index.html'
        ),
        astraeus: resolve(
          __dirname,
          'src/experiments/astraeus-flow/index.html'
        ),
        grass: resolve(__dirname, 'src/experiments/just-grass/index.html'),
        bloom: resolve(__dirname, 'src/experiments/bloom/index.html'),
        refractal: resolve(__dirname, 'src/experiments/refractal/index.html'),
        chalcographia: resolve(
          __dirname,
          'src/experiments/chalcographia/index.html'
        ),
        singularity: resolve(
          __dirname,
          'src/experiments/singularity/index.html'
        ),
        vinyl: resolve(__dirname, 'src/experiments/vinyl/index.html'),
        cascadia: resolve(__dirname, 'src/experiments/cascadia/index.html'),
        chromasphere: resolve(
          __dirname,
          'src/experiments/chromasphere/index.html'
        ),
        'sky-lanterns': resolve(
          __dirname,
          'src/experiments/sky-lanterns/index.html'
        ),
        zabibu: resolve(__dirname, 'src/experiments/zabibu/index.html'),
        daze: resolve(__dirname, 'src/experiments/daze/index.html'),
        koi: resolve(__dirname, 'src/experiments/koi/index.html'),
        dough: resolve(__dirname, 'src/experiments/dough/index.html'),
        embers: resolve(__dirname, 'src/experiments/embers/index.html'),
      },
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/lil-gui')) {
            return 'lil-gui-vendor';
          }
        },
      },
    },
  },
});
