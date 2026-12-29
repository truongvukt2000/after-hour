import { defineConfig } from '@playwright/test'
const edge = process.env.EDGE === '1'
export default defineConfig({
  testDir: './tests',
  testMatch: '**/*.spec.ts',
  workers: 1,
  timeout: 110000,
  reporter: 'list',
  outputDir: 'test-results',
  expect: { timeout: 12000 },
  use: {
    viewport: { width: 1024, height: 600 },
    hasTouch: false,
    headless: true,
    screenshot: 'only-on-failure',
    channel: edge ? 'msedge' : undefined,
    launchOptions: {
      args: edge ? ['--enable-gpu', '--ignore-gpu-blocklist'] : ['--enable-unsafe-swiftshader'],
    },
    baseURL: 'http://127.0.0.1:4295/',
  },
  webServer: {
    command: 'node node_modules/vite/bin/vite.js preview --host 127.0.0.1 --port 4295 --strictPort',
    url: 'http://127.0.0.1:4295',
    timeout: 30000,
    reuseExistingServer: false,
  },
})
