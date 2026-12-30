import { test, expect, type Page } from '@playwright/test'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'
import { writeFileSync, mkdirSync } from 'node:fs'
import { viewpoint } from '../src/world/events'
import type { Game } from '../src/game/game'
declare global {
  interface Window {
    afterHours?: Game
  }
}

const errors = new Map<Page, string[]>()
test.beforeEach(async ({ page }) => {
  const list: string[] = []
  errors.set(page, list)
  page.on('pageerror', (e) => list.push(e.message))
  page.on('console', (m) => {
    if (m.type() === 'error') list.push(m.text())
  })
})
test.afterEach(async ({ page }) => {
  expect(errors.get(page)).toEqual([])
})
const button = (p: Page, a: string) => p.locator('[data-do="' + a + '"]:visible').first()
async function load(p: Page, debug = true) {
  await p.goto(debug ? '/?debug=1' : '/')
  await p.waitForSelector('body[data-ready]')
  if (debug) await p.click('#resumeDev')
}
async function start(p: Page) {
  await button(p, 'play').click()
  await expect(p.locator('#hud')).toBeVisible()
}
const quality = async (p: Page) => {
  await button(p, 'settings').click()
  await p.click('[data-quality="low"]')
  await button(p, 'close').click()
}
test('Five coworkers in the memory round, gestures reset, city and sprint-only camera motion', async ({
  page,
}) => {
  await load(page)
  await start(page)
  await page.evaluate(() => {
    const g = window.afterHours!
    g.debugHold = true
    g.player.reset()
  })
  const office = await page.evaluate(() => {
    const g = window.afterHours!,
      o = g.office,
      crew = o.people.slice(2, 5)
    function gestures(t: number) {
      o.clock(t)
      return crew.map((a, i) => {
        a.updateMatrixWorld(true)
        return [
          ...a.getObjectByName('Đầu')!.matrixWorld.elements,
          ...a.getObjectByName(i === 1 ? 'Chỉ vào màn hình' : 'Ngón 0')!.matrixWorld.elements,
        ]
      })
    }
    const initial = gestures(0),
      next = gestures(1.2),
      reset = gestures(0)
    return {
      names: o.people.filter((x) => x.visible).map((x) => x.name),
      phase: g.run.phase,
      normal: !g.engine.current,
      city: ['Bờ sông · lớp đường chân trời', 'Tháp văn phòng · lớp gần', 'Kính mặt bắc'].every(
        (name) => o.s.scene.getObjectByName(name)?.visible,
      ),
      moves: initial.every(
        (pose, i) =>
          pose.slice(0, 16).some((v, j) => Math.abs(v - next[i][j]) > 0.001) &&
          pose.slice(16).some((v, j) => Math.abs(v - next[i][j + 16]) > 0.001),
      ),
      initial,
      reset,
    }
  })
  expect(office.names).toHaveLength(5)
  expect(office.names.slice(2, 5)).toEqual([
    'D 08 · Lập trình',
    'D 08 · Hướng dẫn',
    'D 12 · Phân tích dữ liệu',
  ])
  expect(office.phase).toBe('intro')
  expect(office.normal && office.moves && office.city).toBe(true)
  expect(office.initial).toEqual(office.reset)
  const sample = () =>
    page.evaluate(() => {
      const g = window.afterHours!,
        cam = g.renderer.camera,
        z = g.player.position.z
      let maxRoll = 0,
        maxRise = 0
      for (let k = 0; k < 26; k++) {
        g.update(1 / 60)
        maxRoll = Math.max(maxRoll, Math.abs(cam.rotation.z))
        maxRise = Math.max(maxRise, Math.abs(cam.position.y - 1.62))
      }
      g.draw()
      return { maxRoll, maxRise, travel: z - g.player.position.z }
    })
  await page.keyboard.down('w')
  const walk = await sample()
  await page.keyboard.down('ShiftLeft')
  const sprint = await sample()
  await page.keyboard.up('ShiftLeft')
  const released = await sample()
  await page.keyboard.up('w')
  expect(walk.travel).toBeGreaterThan(0.8)
  expect(walk.maxRoll + walk.maxRise).toEqual(0)
  expect(sprint.travel).toBeGreaterThan(1.6 * walk.travel)
  expect(sprint.maxRoll).toBeGreaterThan(0.001)
  expect(sprint.maxRise).toBeGreaterThan(0.012)
  expect(released.maxRoll + released.maxRise).toEqual(0)
})
test('Nearby gestures track the actual player, office patrol pauses to knock and seat changes reset', async ({
  page,
}) => {
  await load(page)
  await start(page)
  const report = await page.evaluate(() => {
    const g = window.afterHours!,
      o = g.office
    const pos = (x: number, z: number) => ({ x: (x - 296.5) * 0.11, z: (z - 81) * 0.11 })
    const begin = (id: string | null) => {
      g.scenario(id)
      g.debugHold = true
      g.player.release()
    }
    const tick = (seconds: number) => {
      for (let i = 0; i < Math.round(seconds * 60); i++) g.update(1 / 60)
    }
    const [polo, visitor, coder, mentor, analyst] = o.people
    const zero = () => coder.position.clone().setScalar(0)
    const finger = coder.getObjectByName('Ngón 0')!
    const direction = (obj: typeof finger) => {
      const v = obj.getWorldDirection(zero())
      const camera = zero().set(g.player.position.x, 1.62, g.player.position.z)
      return v.dot(camera.sub(obj.getWorldPosition(zero())).normalize())
    }
    const head = coder.getObjectByName('Đầu')!
    begin('stare')
    tick(0.25)
    const work = finger.rotation.x
    tick(0.3)
    const activeAtDistance = Math.abs(work - finger.rotation.x)
    g.player.position = pos(296.5, 175.5)
    tick(0.65)
    const freeze = finger.rotation.x,
      first = head.getWorldDirection(zero()),
      front = direction(head)
    g.player.position = pos(296.5, 138)
    tick(0.92)
    const second = head.getWorldDirection(zero()),
      left = direction(head)
    const still =
      finger.rotation.x === freeze && !o.activity.keyboards[0].typing && o.activity.keyboards[1].typing
    begin('point')
    const point = mentor.getObjectByName('Chỉ vào màn hình')!
    g.player.position = pos(296.5, 174)
    tick(0.78)
    const a = direction(point),
      from = point.getWorldDirection(zero())
    g.player.position = pos(296.5, 136)
    tick(0.65)
    const b = direction(point),
      to = point.getWorldDirection(zero())
    begin('hush')
    const palm = analyst.getObjectByName('Ra hiệu im lặng')!
    const face = analyst.getObjectByName('Đầu')!
    const before = palm.getWorldPosition(zero()).y
    const hush = (x: number) => {
      g.player.position = pos(x, 81)
      tick(1)
      const lip = face.localToWorld(zero().set(0, -0.057, 0.111))
      const pad = palm.localToWorld(zero().set(0.028, 0.001, 0.118))
      return [palm.getWorldPosition(zero()).y - before, lip.distanceTo(pad)]
    }
    const signals = [hush(401), hush(424)]
    begin(null)
    const start = visitor.position.x
    const feet = [visitor.getObjectByName('Giày trái')!, visitor.getObjectByName('Giày phải')!]
    const feetMoved: number[] = []
    for (let n = 0; n < 42; n++) {
      tick(0.1)
      feetMoved.push(Math.abs(feet[0].getWorldPosition(zero()).y - feet[1].getWorldPosition(zero()).y))
    }
    const dist = Math.abs(start - visitor.position.x)
    begin('knock')
    const dock = visitor.position.clone()
    const gesture = visitor.children.map((n) => n.quaternion.clone())
    tick(2)
    const staysAtGlass =
      visitor.position.distanceTo(dock) < 0.0001 &&
      gesture.some((q, i) => q.angleTo(visitor.children[i].quaternion) > 0.015)
    begin(null)
    const initial = visitor.position.x === start
    // The two skulls must turn around fixed neck joints, even when the
    // employee in the white shirt has left the glass during a swap.
    const necks = ['wave', 'knock', 'patrol-swap'].map((id) => {
      begin(id)
      const person = id === 'wave' ? polo : visitor
      const pivot = person.getObjectByName('Khớp gáy')!
      const skull = person.getObjectByName('Đầu')!
      const anchor = pivot.position.clone()
      let maxDrift = 0
      let maxLean = 0
      for (let j = 0; j < 25; j++) {
        tick(0.16)
        const center = person.worldToLocal(skull.getWorldPosition(zero()))
        maxDrift = Math.max(maxDrift, anchor.distanceTo(pivot.position))
        maxLean = Math.max(maxLean, Math.abs(center.x))
      }
      return { attached: skull.parent === pivot, maxDrift, maxLean }
    })
    begin(null)
    const places = () => o.people.map((p) => [p.position.x, p.position.z, p.rotation.y])
    const base = places()
    const plans = [
      { id: 'seat-swap', order: [0, 1, 4, 3, 2] },
      { id: 'guide-swap', order: [3, 1, 2, 0, 4] },
      { id: 'patrol-swap', order: [1, 0, 2, 3, 4] },
    ].map(({ id, order }) => {
      begin(id)
      const after = places()
      const exact = order.every((j, i) => JSON.stringify(after[i]) === JSON.stringify(base[j]))
      const walker = id === 'patrol-swap' ? polo : visitor
      const from = walker.position.x
      tick(2.6)
      const walking =
        o.activity.walker.position === walker.position &&
        o.activity.walker.stepIndex > 0 &&
        Math.abs(walker.position.x - from) > 0.9
      const fixed = o.people.every(
        (p, i) => p === walker || (p.position.x === after[i][0] && p.position.z === after[i][1]),
      )
      const visible = o.people.filter((p) => p.visible && p.parent === o.s.scene).length
      const heads = o.people.map((p) =>
        p
          .getObjectsByProperty('type', 'Mesh')
          .filter((m) => m.name.endsWith(' · đầu'))
          .map((m) => m.name),
      )
      const distinct = new Set(heads.flat()).size === 5 && heads.every((group) => group?.length === 1)
      const audio =
        o.activity.keyboards[0].position === coder.position &&
        o.activity.keyboards[1].position === analyst.position
      begin(null)
      const restored =
        JSON.stringify(places()) === JSON.stringify(base) && o.activity.walker.position === visitor.position
      return { id, exact, walking, fixed, visible, distinct, audio, restored }
    })
    g.start()
    g.debugHold = true
    return {
      activeAtDistance,
      front,
      left,
      still,
      turn: first.angleTo(second),
      a,
      b,
      armTurn: from.angleTo(to),
      signals,
      dist,
      step: Math.max(...feetMoved),
      staysAtGlass,
      initial,
      plans,
      necks,
      clear:
        g.run.phase === 'intro' &&
        !g.engine.current &&
        polo.visible &&
        o.activity.keyboards.every((k) => k.typing),
    }
  })
  expect(report.activeAtDistance).toBeGreaterThan(0.01)
  expect(report.still).toBeTruthy()
  expect(Math.min(report.front, report.left, report.a, report.b)).toBeGreaterThan(0.982)
  expect(Math.min(report.turn, report.armTurn)).toBeGreaterThan(1.05)
  for (const [lift, error] of report.signals) {
    expect(lift).toBeGreaterThan(0.235)
    expect(error).toBeLessThan(0.006)
  }
  expect(report.dist).toBeGreaterThan(2.2)
  expect(report.step).toBeGreaterThan(0.04)
  expect(report.initial && report.staysAtGlass && report.clear).toBeTruthy()
  for (const neck of report.necks) {
    expect(neck.attached).toBe(true)
    expect(neck.maxDrift).toEqual(0)
    expect(neck.maxLean).toBeLessThan(0.035)
  }
  expect(report.necks[0].maxLean).toBeGreaterThan(0.012)
  for (const plan of report.plans) {
    expect(plan, plan.id).toMatchObject({
      exact: true,
      walking: true,
      fixed: true,
      visible: 5,
      distinct: true,
      audio: true,
      restored: true,
    })
  }
})
test('Standalone HTML runs offline, menus, settings, pause, resume and restart', async ({ page }) => {
  await page.route(/^https?:/, (r) => r.abort())
  await page.goto(pathToFileURL(resolve('dist/index.html')).href)
  await page.waitForSelector('body[data-ready]')
  expect(await page.evaluate(() => !window.afterHours)).toBe(true)
  await expect(page.locator('#dev')).toHaveCount(0)
  await expect(page.locator('#main .time')).toContainText('TẦNG 02')
  await expect(page.locator('#main .personal')).toContainText('/08')
  await button(page, 'instructions').click()
  await expect(page.locator('.plan')).toBeVisible()
  await page.keyboard.press('Escape')
  await button(page, 'settings').click()
  await page.locator('#sensitivity').fill('140')
  await page.locator('#volume').fill('28')
  await page.locator('#bob').uncheck()
  await page.locator('[data-quality=low]').click()
  await button(page, 'close').click()
  await page.reload()
  await page.waitForSelector('body[data-ready]')
  await button(page, 'settings').click()
  await expect(page.locator('#sensitivity')).toHaveValue('140')
  await expect(page.locator('#volume')).toHaveValue('28')
  await expect(page.locator('#bob')).not.toBeChecked()
  await expect(page.locator('[data-quality=low]')).toHaveAttribute('aria-pressed', 'true')
  await button(page, 'close').click()
  await button(page, 'sound').click()
  await expect(page.locator('#sound')).toHaveAttribute('aria-pressed', 'false')
  await button(page, 'sound').click()
  await start(page)
  await page.waitForFunction(() => document.pointerLockElement?.id === 'world')
  await page.keyboard.press('Escape')
  await expect(page.locator('#pause')).toBeVisible()
  await button(page, 'continue').click()
  await expect(page.locator('#hud')).toBeVisible()
  await page.keyboard.press('Escape')
  await button(page, 'restart').click()
  await expect(page.locator('#notice')).toContainText('Lượt ghi nhớ')
  await page.keyboard.press('Escape')
  await button(page, 'quit').click()
  await expect(page.locator('#main')).toBeVisible()
})
test('Desktop, physical keyboard and mouse cover the L route to B, zero points and return to A', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 720 })
  await load(page)
  if (!process.env.EDGE) await quality(page)
  const box = (await button(page, 'play').boundingBox())!
  await start(page)
  await page.waitForFunction(() => document.pointerLockElement?.id === 'world')
  await page.waitForTimeout(850)
  expect(await page.evaluate(() => window.afterHours!.sound.state)).toBe('running')
  await page.keyboard.down('s')
  await page.waitForTimeout(1120)
  await page.keyboard.up('s')
  expect(
    await page.evaluate(() => [
      window.afterHours!.gates.armed,
      window.afterHours!.run.round,
      window.afterHours!.run.locked,
    ]),
  ).toEqual([false, 0, false])
  await page.keyboard.down('Shift')
  await page.keyboard.down('w')
  await page.waitForFunction(() => window.afterHours!.player.position.z < 10.96, null, { timeout: 9500 })
  await page.keyboard.up('w')
  await page.keyboard.up('Shift')
  await page.waitForTimeout(250)
  await page.keyboard.down('a')
  await page.waitForFunction(() => window.afterHours!.player.position.x < 0.21, null, { timeout: 5000 })
  await page.keyboard.up('a')
  await page.waitForTimeout(240)
  await page.keyboard.down('Shift')
  await page.keyboard.down('w')
  await page.waitForFunction(() => window.afterHours!.player.position.z < 0.34, null, { timeout: 9500 })
  await page.keyboard.up('w')
  await page.keyboard.up('Shift')
  await page.waitForTimeout(270)
  await page.mouse.move(box.x + box.width / 2 + 766, box.y + box.height / 2, { steps: 10 })
  await page.waitForTimeout(180)
  expect(await page.evaluate(() => Math.abs(window.afterHours!.player.yaw + Math.PI / 2))).toBeLessThan(
    0.01,
  )
  await page.keyboard.down('Shift')
  await page.keyboard.down('w')
  await page.waitForFunction(
    () => window.afterHours!.run.phase === 'round' && !window.afterHours!.transition,
    null,
    { timeout: 32000 },
  )
  await page.keyboard.up('w')
  await page.keyboard.up('Shift')
  const a = await page.evaluate(() => {
    const g = window.afterHours!
    return [g.run.progress, g.run.round, g.run.anomaly]
  })
  expect(a.slice(0, 2)).toEqual([0, 1])
  await page.keyboard.down('w')
  await page.waitForFunction(() => window.afterHours!.gates.armed)
  await page.keyboard.up('w')
  await page.keyboard.down('s')
  await page.waitForFunction(() => !!window.afterHours!.transition)
  await page.keyboard.up('s')
  await page.waitForFunction(() => !window.afterHours!.transition)
  expect(
    await page.evaluate(() => [window.afterHours!.run.progress, window.afterHours!.run.round]),
  ).toEqual([a[2] ? 1 : 0, 2])
})
test('Gate truth table, one transition per crossing, 8 verified decisions and real exit', async ({
  page,
}) => {
  await load(page)
  await quality(page)
  await start(page)
  const scenario = async (id: string | null, progress: number) => {
    await page.evaluate(({ id, progress }) => window.afterHours!.scenario(id, progress), { id, progress })
  }
  // Move only the long approaches closer. Decisions must still come from a swept crossing.
  const cross = async (a: boolean, win = false) => {
    await page.evaluate((a) => {
      const g = window.afterHours!
      if (a) {
        g.player.position.z = 16 // expire the spawn protection by physically leaving the zone
        g.update(0.016)
        g.player.position.z = 19.82
      } else g.player.position = { x: 42.23, z: 0 }
    }, a)
    const key = a ? 's' : 'd'
    await page.keyboard.down(key)
    await page.waitForFunction(() => !!window.afterHours!.transition, null, { timeout: 8500 })
    await page.keyboard.up(key)
    await page.waitForFunction(() => !window.afterHours!.transition)
    if (!win) expect(await page.evaluate(() => window.afterHours!.gates.armed)).toBe(false)
    return page.evaluate(() => window.afterHours!.run.progress)
  }
  for (const a of [false, true])
    for (const anomaly of [false, true]) {
      await scenario(anomaly ? 'print-job' : null, 4)
      expect(await cross(a)).toBe(a === anomaly ? 5 : 0)
      expect(await page.evaluate(() => window.afterHours!.run.round)).toBe(2)
      const tier = await page.evaluate(() => window.afterHours!.engine.current?.difficulty)
      if (tier) expect(a === anomaly ? ['Vừa', 'Khó'] : ['Dễ']).toContain(tier)
    }
  // At the real rate the final gate can require either answer. Draw from the
  // actual office catalogue; do not force IDs or a 100% rate for this check.
  const finalDraw = await page.evaluate(() => {
    const { engine } = window.afterHours!
    const rate = engine.chance
    const finalTiers = new Set<string>()
    let anomalous = 0
    const trials = 2000
    engine.reseed(724)
    for (let i = 0; i < trials; i++) {
      if (engine.next({ progress: 7, round: 8 + i })) {
        anomalous++
        finalTiers.add(engine.current!.difficulty)
      }
    }
    engine.clear()
    return { rate, tiers: [...finalTiers], frequency: anomalous / trials }
  })
  expect(finalDraw.rate).toBe(0.55)
  expect(finalDraw.tiers).toEqual(['Rất khó'])
  expect(Math.abs(finalDraw.frequency - 0.55)).toBeLessThan(0.035)
  // A normal final still awards victory at B. The expert final must reset at B.
  await scenario('clip-down', 7)
  expect(await cross(false)).toBe(0)
  await scenario(null, 7)
  expect(await cross(false, true)).toBe(8)
  await expect(page.locator('#win')).toBeVisible()
  await button(page, 'restart').click()
  await expect(page.locator('#score')).toBeVisible()
  // Force anomalies for this run, so a normal round cannot mask an early difficulty regression.
  await page.evaluate(() => {
    const g = window.afterHours!
    g.engine.chance = 1
    g.engine.reseed(21)
    g.scenario(undefined, 0)
  })
  for (let i = 1; i <= 8; i++) {
    const [round, level] = await page.evaluate(() => {
      const g = window.afterHours!
      return [g.run.round, g.engine.current?.difficulty] as const
    })
    expect(round).toBe(i)
    const levels = [['Dễ'], ['Dễ'], ['Vừa'], ['Vừa'], ['Vừa', 'Khó'], ['Vừa', 'Khó'], ['Khó'], ['Rất khó']]
    expect(levels[i - 1]).toContain(level)
    const a = !!level
    expect(await cross(a, i === 8)).toBe(i)
  }
  await expect(page.locator('#win')).toBeVisible()
  expect(
    await page.evaluate(() => [window.afterHours!.run.phase, window.afterHours!.run.progress]),
  ).toEqual(['won', 8])
  await button(page, 'restart').click()
  expect(
    await page.evaluate(() => {
      const g = window.afterHours!
      return [g.run.phase, g.run.progress, g.engine.current, g.gates.armed]
    }),
  ).toEqual(['intro', 0, null, false])
})
test('All real effects change pixels from the route, and every reset restores the same frame', async ({
  page,
}) => {
  test.setTimeout(150000)
  await page.setViewportSize({ width: 960, height: 540 })
  await load(page)
  const effects = await page.evaluate(() => {
    const g = window.afterHours!
    g.debugHold = true
    return g.engine.items.map((a) => ({
      id: a.id,
      zone: a.zone,
      difficulty: a.difficulty,
      description: a.description,
      view: g.office.events.views.get(a.id)!,
    }))
  })
  const wanted = [
    'wave',
    'knock',
    'stare',
    'point',
    'hush',
    'seat-swap',
    'guide-swap',
    'patrol-swap',
    'restless',
    'wrong-desk',
    'overtime',
    'warning',
    'archive',
    'coffee',
    'floor-zero',
    'stay',
    'print-job',
    'pulse',
    'counterclock',
    'eyes',
    'scarlet',
    'roots',
    'inverted',
    'lockdown',
    'backwards',
    'lost-name',
    'wrong-way',
    'screens-crossed',
    'quiet-printer',
    'missing-pass',
    'paper-moon',
    'desk-swap',
    'dial-swap',
    'low-handle',
    'clip-down',
    'extra-reader',
    'wrong-file',
  ]
  expect(effects.map((a) => a.id).sort()).toEqual(wanted.sort())
  expect(effects.find((a) => a.id === 'floor-zero')?.description).toContain(
    'tầng 02 bên trái sảnh đổi thành tầng 00',
  )
  expect(effects.find((a) => a.id === 'inverted')?.description).toContain('tầng 02')
  const tiers = [['Dễ'], ['Dễ'], ['Vừa'], ['Vừa'], ['Vừa', 'Khó'], ['Vừa', 'Khó'], ['Khó'], ['Rất khó']]
  const rounds = await page.evaluate(() => {
    const { engine } = window.afterHours!
    const sets = Array.from({ length: 8 }, () => new Set<string>())
    engine.chance = 1
    let duplicates = 0,
      normals = 0
    for (let seed = 0; seed < 500; seed++) {
      engine.reseed(seed)
      for (let progress = 0; progress < 8; progress++) {
        const previous = engine.last
        const id = engine.next({ round: progress + 1, progress })
        if (id === previous) duplicates++
        if (!id) normals++
        else sets[progress].add(id)
      }
    }
    engine.reseed(1)
    engine.chance = 0.55
    return { ids: sets.map((s) => [...s].sort()), duplicates, normals }
  })
  expect(rounds).toEqual({
    ids: tiers.map((t) =>
      effects
        .filter((a) => t.includes(a.difficulty))
        .map((a) => a.id)
        .sort(),
    ),
    duplicates: 0,
    normals: 0,
  })
  expect(
    effects
      .filter((a) => a.difficulty === 'Rất khó')
      .map((a) => a.id)
      .sort(),
  ).toEqual(
    [
      'paper-moon',
      'desk-swap',
      'dial-swap',
      'low-handle',
      'clip-down',
      'extra-reader',
      'wrong-file',
    ].sort(),
  )
  const out = []
  if (process.env.EVIDENCE) mkdirSync('test-results/evidence', { recursive: true })
  for (const a of effects) {
    const v = viewpoint(a.view)
    const results = await page.evaluate(
      ({ id, v, photo }) => {
        const g = window.afterHours!,
          s = g.office
        const can = document.createElement('canvas')
        can.width = 960
        can.height = 540
        const c = can.getContext('2d', { willReadFrequently: true })!
        Object.assign(g.player, { yaw: v.yaw, pitch: v.pitch, position: { x: v.x, z: v.z } })
        g.player.sync(g.renderer.camera)
        const snap = () => {
          g.renderer.draw(0)
          c.drawImage(g.renderer.canvas, 0, 0)
          return c.getImageData(0, 0, 960, 540).data
        }
        const interactive = ['stare', 'point', 'hush'].includes(id)
        // Compare ambient and abnormal frames at the same time and viewer position.
        const t = interactive ? 1.15 : 0.25
        s.clock(t, g.player.position)
        const normal = s.events.signature()
        const first = snap()
        const before = photo ? can.toDataURL('image/jpeg', 0.9) : ''
        g.engine.activate(id)
        s.clock(0, g.player.position)
        g.engine.update(t)
        s.clock(t, g.player.position)
        const effect = snap()
        const url = photo ? can.toDataURL('image/jpeg', 0.87) : ''
        g.engine.update(3.77)
        s.clock(t + 3.77, g.player.position)
        g.engine.clear()
        s.clock(t, g.player.position)
        const reset = snap()
        let changed = 0,
          residual = 0
        for (let i = 0; i < first.length; i += 4) {
          let d = 0,
            r = 0
          for (let j = 0; j < 3; j++) {
            d += Math.abs(first[i + j] - effect[i + j])
            r += Math.abs(first[i + j] - reset[i + j])
          }
          if (d > 54) changed++
          if (r > 6) residual++
        }
        return { changed, residual, restored: normal === s.events.signature(), url, before }
      },
      { id: a.id, v, photo: !!process.env.EVIDENCE },
    )
    const { changed, residual, restored, url, before } = results
    expect(restored, a.id).toBe(true)
    expect(changed, a.id).toBeGreaterThan(60)
    expect(residual, a.id).toBeLessThan(6)
    if (before)
      writeFileSync(
        'test-results/evidence/' + a.id + '-normal.jpg',
        Buffer.from(before.split(',')[1], 'base64'),
      )
    if (url)
      writeFileSync('test-results/evidence/' + a.id + '.jpg', Buffer.from(url.split(',')[1], 'base64'))
    out.push({ ...a, changed, residual })
  }
  console.log(
    'Compared',
    out.length,
    'events. Changed pixels',
    Math.min(...out.map((o) => o.changed)),
    'to',
    Math.max(...out.map((o) => o.changed)),
    '. Residual',
    out.reduce((s, o) => s + o.residual, 0),
  )
  if (process.env.EVIDENCE) writeFileSync('test-results/evidence/checks.json', JSON.stringify(out, null, 2))
})
test('Developer selector / seed / rate and paused state', async ({ page }) => {
  await load(page)
  await page.click('#dev-toggle')
  await page.selectOption('#event-id', 'coffee')
  await page.locator('#level').fill('3')
  await page.locator('#seed').fill('123')
  await page.locator('#chance').fill('0')
  await page.click('#jump')
  expect(
    await page.evaluate(() => {
      const g = window.afterHours!
      return [g.run.anomaly, g.run.progress, g.engine.chance]
    }),
  ).toEqual(['coffee', 3, 0])
  await page.waitForTimeout(400)
  await page.keyboard.press('Escape')
  await expect(page.locator('#pause')).toBeVisible()
  const t = await page.evaluate(() => window.afterHours!.engine.elapsed)
  await page.waitForTimeout(400)
  expect(await page.evaluate(() => window.afterHours!.engine.elapsed)).toBe(t)
  await button(page, 'restart').click()
  expect(await page.evaluate(() => window.afterHours!.run.anomaly)).toBeNull()
})
test.describe('Mobile', () => {
  test.use({ viewport: { width: 844, height: 390 }, isMobile: true, hasTouch: true })
  test('Multi-touch movement, rotation, running, pause, restart and vertical reflow', async ({ page }) => {
    await load(page)
    await button(page, 'play').tap()
    await expect(page.locator('#joystick')).toBeVisible()
    const client = await page.context().newCDPSession(page)
    const b = (await page.locator('#joystick').boundingBox())!
    const touch = (x: number, y: number, id: number) => ({ x, y, id, radiusX: 4, radiusY: 4, force: 0.7 })
    const j = touch(b.x + b.width / 2, b.y + 4, 1)
    await page.locator('#run').tap()
    expect(await page.evaluate(() => window.afterHours!.player.sprint)).toBe(true)
    await client.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [j] })
    await page.waitForFunction(() => window.afterHours!.player.position.z < 17.65)
    await client.send('Input.dispatchTouchEvent', {
      type: 'touchStart',
      touchPoints: [j, touch(530, 200, 2)],
    })
    await client.send('Input.dispatchTouchEvent', {
      type: 'touchMove',
      touchPoints: [j, touch(645, 223, 2)],
    })
    await page.waitForFunction(() => window.afterHours!.player.yaw < -0.2)
    await client.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
    await page.locator('#mobile-pause').tap()
    await expect(page.locator('#pause')).toBeVisible()
    await button(page, 'restart').tap()
    await page.setViewportSize({ width: 390, height: 844 })
    await expect(page.locator('#run')).toBeInViewport()
    await expect(page.locator('#joystick')).toBeInViewport()
    await page.locator('#mobile-pause').tap()
    await button(page, 'quit').tap()
    await button(page, 'instructions').tap()
    await expect(page.locator('.touch-tips')).toBeVisible()
  })
})
