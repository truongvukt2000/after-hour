import { chromium } from '@playwright/test'
import { mkdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
const b = await chromium.launch({
  channel: process.env.EDGE ? 'msedge' : undefined,
  args: ['--enable-gpu', '--ignore-gpu-blocklist', '--enable-unsafe-swiftshader'],
})
const dest = process.env.DEST || 'test-results/route'
mkdirSync(dest, { recursive: true })
try {
  const page = await b.newPage({ viewport: { width: 1280, height: 720 } })
  page.on('pageerror', (e) => console.log('ERROR', e))
  page.on('console', (m) => {
    if (m.type() === 'error') console.error(m.text().slice(0, 1500))
  })
  const url = process.argv[2] || pathToFileURL(resolve('dist/index.html')).href
  await page.goto(url + '?debug=1')
  await page.click('#resumeDev')
  await page.locator('[data-do=play]').click()
  await page.waitForTimeout(600)
  await page.evaluate(() => {
    const g = afterHours
    g.debugHold = true
    document.getElementById('dev-toggle').hidden = true
    document.getElementById('notice').hidden = true
  })
  const scene = async (name, x, z, yaw, pitch = -0.041) => {
    console.log(
      name,
      await page.evaluate(
        ({ x, z, yaw, pitch }) => {
          const g = afterHours
          g.player.position = { x: (x - 296.5) * 0.11, z: (z - 81) * 0.11 }
          g.player.yaw = yaw
          g.player.pitch = pitch
          g.update(0.01)
          g.draw()
          return g.renderer.stats
        },
        { x, z, yaw, pitch },
      ),
    )
    await page.screenshot({ path: dest + '/' + name + '.jpg', quality: 95 })
  }
  await scene('lobby', 307.8, 250, 0)
  await scene('centre', 296.5, 172, 0)
  await scene('office', 310, 81, -1.62)
  await scene('meeting', 421, 81, -1.43)
  await scene('green', 491, 81, -1.79)
  await scene('corridor', 576, 81, -1.53)
  await scene('gate', 660, 81, -1.57)
  await scene('back', 310, 237, -Math.PI)
  await page.evaluate(() => {
    const g = afterHours
    g.scenario(null, 7)
    g.player.position = { x: 42, z: 0 }
    g.player.yaw = -Math.PI / 2
    g.player.keys.add('KeyW')
  })
  await page.waitForSelector('#win', { timeout: 10000 })
  await page.screenshot({ path: dest + '/victory.jpg', quality: 95 })
} finally {
  await b.close()
}
