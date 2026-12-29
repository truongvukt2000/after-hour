import { chromium } from '@playwright/test'
import { mkdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
mkdirSync('test-results/bench', { recursive: true })
const b = await chromium.launch({ channel: 'msedge', args: ['--enable-gpu', '--ignore-gpu-blocklist'] })
try {
  const p = await b.newPage({
    viewport: { width: +process.argv[2] || 1440, height: +process.argv[3] || 900 },
  })
  p.on('pageerror', (e) => console.log('error', e))
  p.on('console', (m) => {
    if (m.type() === 'error' || m.type() === 'warning') console.log(m.type(), m.text().slice(0, 1500))
  })
  console.log('Edge', b.version())
  const t = Date.now()
  await p.goto(pathToFileURL(resolve('dist/index.html')).href + '?debug=1')
  await p.waitForSelector('body[data-ready]', { timeout: 20000 })
  console.log('start ms', Date.now() - t)
  console.log(
    'gpu',
    await p.evaluate(() => {
      const gl = afterHours.renderer.gpu.getContext()
      return gl.getParameter(gl.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL)
    }),
  )
  await p.locator('#resumeDev').click()
  await p.locator('[data-do=play]').click()
  await p.waitForTimeout(1200)
  for (const q of process.argv.slice(4).length ? process.argv.slice(4) : ['high', 'medium', 'low']) {
    for (const [x, z, angle] of [
      [308, 244, 0],
      [296.5, 165, 0],
      [312, 81, -1.57],
      [444, 81, -1.57],
      [526, 81, -1.57],
    ]) {
      console.log(
        q,
        x,
        z,
        await p.evaluate(
          async ({ x, z, angle, q }) => {
            const g = afterHours
            if (g.prefs.quality !== q) {
              g.prefs.quality = q
              g.resize()
            }
            g.player.position = { x: (x - 296.5) * 0.11, z: (z - 81) * 0.11 }
            g.player.yaw = angle
            const frames = []
            let prev = performance.now(),
              start = prev
            while (prev - start < 1800) {
              const t = await new Promise(requestAnimationFrame)
              if (t - start > 280) frames.push(t - prev)
              g.player.yaw = angle + 0.23 * Math.sin((t - start) * 0.0022)
              prev = t
            }
            const sorted = frames.toSorted((a, b) => a - b)
            return {
              ...g.renderer.stats,
              fps: ((1000 * frames.length) / frames.reduce((s, t) => s + t, 0)).toFixed(1),
              p95: sorted[Math.floor(sorted.length * 0.95)]?.toFixed(1),
            }
          },
          { x, z, angle, q },
        ),
      )
      if (q === 'high') await p.screenshot({ path: 'test-results/bench/gpu-' + x + '.jpg', quality: 95 })
    }
  }
} finally {
  await b.close()
}
