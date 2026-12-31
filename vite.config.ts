import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
export default defineConfig(({ mode }) => ({
  plugins: [vue()],
  base: './',
  build:
    mode === 'lib'
      ? {
          lib: {
            entry: 'src/lib.ts',
            formats: ['es', 'cjs'],
            fileName: (f) => (f === 'es' ? 'index.js' : 'index.cjs'),
            cssFileName: 'style',
          },
          rollupOptions: { external: ['vue'], output: { exports: 'named' } },
        }
      : { outDir: 'docs' },
}))
