import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Collision, RADIUS } from '../src/world/collision'
import { pt, route, gateA, gateB, X, Z } from '../src/world/plan'
import { makeGreybox } from '../src/world/greybox'

test('Built floor, columns, partitions, workstations and seats', () => {
  const g = makeGreybox()
  assert.ok((g.children[0] as any).count > 300)
})
test('Approved L path is walkable in both directions, including gate approaches', () => {
  const world = new Collision()
  const steps = [
    { ...gateA, z: gateA.z - 0.5 },
    ...route.map(([x, z]) => pt(x, z)),
    { ...gateB, x: gateB.x - 0.5 },
  ]
  const p = { ...steps[0] }
  for (const t of [...steps, ...steps.reverse()]) {
    world.move(p, t.x - p.x, t.z - p.z)
    assert.ok(Math.hypot(p.x - t.x, p.z - t.z) < 1e-6, JSON.stringify({ p, t }))
  }
})
test('No tunnelling through inner desks, chairs, exterior wall or core even at speed', () => {
  const world = new Collision(),
    p = pt(296.5, 128)
  world.move(p, 50, 0)
  assert.ok(p.x < X(307) - RADIUS)
  Object.assign(p, pt(307.8, 220))
  world.move(p, 50, 0)
  assert.ok(p.x < X(319) - RADIUS)
  Object.assign(p, pt(420, 81))
  world.move(p, 60, 0)
  assert.ok(p.x < X(695) - RADIUS)
  Object.assign(p, pt(465, 81))
  world.move(p, 0, -45)
  assert.ok(p.z > Z(73) + RADIUS)
  Object.assign(p, pt(321, 82))
  world.move(p, 0, -0 + 4)
  assert.ok(p.z < Z(99) - 0.3)
})
