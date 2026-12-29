import { defineConfig } from 'vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

// Both targets use the same world and the same five UV-mapped portraits.
export default defineConfig(({ mode }) => {
  const web = mode === 'web'
  return {
    server: { watch: { usePolling: true, interval: 600 } },
    base: './',
    plugins: web ? [] : [viteSingleFile()],
    build: {
      target: 'es2022',
      outDir: web ? 'dist-web' : 'dist',
      cssCodeSplit: false,
      assetsInlineLimit: web ? 2048 : 10000000,
      chunkSizeWarningLimit: 2000,
    },
  }
})
