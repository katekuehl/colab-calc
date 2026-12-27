import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

// app.yaml serves these folders
const folder = (name = '') =>
  /\.css$/.test(name) ? 'css' : 'media'

export default defineConfig({
  plugins: [react()],
  server: { port: 3000 },
  build: {
    outDir: 'build',
    rollupOptions: {
      output: {
        entryFileNames: 'static/js/[name]-[hash].js',
        chunkFileNames: 'static/js/[name]-[hash].js',
        assetFileNames: ({ names }) =>
          `static/${folder(names[0])}/[name]-[hash][extname]`,
      },
    },
  },
  css: {
    preprocessorOptions: {
      // Bootstrap still uses Sass's older @import
      scss: {
        quietDeps: true,
        silenceDeprecations: ['import'],
      },
    },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/setupTests.js',
  },
})
