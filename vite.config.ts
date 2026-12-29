import { defineConfig } from 'vite'
import { viteSingleFile } from 'vite-plugin-singlefile'
export default defineConfig({
  server: { watch: { usePolling: true, interval: 600 } },
  base: './',
  plugins: [viteSingleFile()],
  build: { target: 'es2022', assetsInlineLimit: 10000000, chunkSizeWarningLimit: 2000 },
})
