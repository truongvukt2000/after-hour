import { strict as assert } from 'node:assert'
import { test } from 'node:test'
import * as T from 'three'
import { Attention } from '../src/world/attention'
import { patrolSample } from '../src/world/patrol'
import { occupiedSeats, seats, X } from '../src/world/plan'

test('Only an armed character reacts, freezes the work pose once and keeps following', () => {
  const attention = new Attention(new T.Vector3(1, 0, 1), Math.PI / 2, 1.3, 3)
  const near = { x: 3, z: 2 },
    far = { x: 20, z: 20 }
  assert.equal(attention.sample(0, near), null)
  attention.arm()
  assert.equal(attention.sample(3, far), null)
  const first = attention.sample(4, near)!
  assert.equal(first.elapsed, 0)
  assert.equal(first.workTime, 4)
  assert.ok(first.yaw < 0 && first.pitch < 0)
  assert.ok(Math.abs(first.eye.z - 2) < 0.001)
  for (let i = 1; i <= 60; i++) attention.sample(4 + i / 60, { x: 3, z: -1 })
  const following = attention.sample(5, { x: 3, z: -1 })!
  assert.ok(following.yaw > 0.7)
  assert.equal(following.workTime, 4)
  assert.equal(attention.sample(9, far)?.elapsed, 5)
  attention.reset()
  assert.equal(attention.sample(11, near), null)
  attention.arm()
  assert.equal(attention.sample(12, near)?.workTime, 12)
})
test('Passing behind an employee cannot snap the head to the opposite side in one frame', () => {
  const attention = new Attention(new T.Vector3(), 0, 1.3, 4)
  attention.arm()
  const a = attention.sample(0, { x: 0.01, z: -2 })!.yaw
  const b = attention.sample(1 / 60, { x: -0.01, z: -2 })!.yaw
  assert.ok(Math.abs(a - b) < 0.08)
})
test('The white shirt follows a loop between the glass and chairs with planted steps', () => {
  const start = patrolSample(0)
  // After a full circuit the pose repeats and the sound system has seen twelve heel strikes.
  assert.deepEqual(patrolSample(11.2), { ...start, stepIndex: 12 })
  let max = -Infinity,
    min = Infinity,
    planted = 0,
    highest = 0
  for (let i = 0; i < 1344; i++) {
    const current = patrolSample(i / 120),
      next = patrolSample((i + 1) / 120)
    assert.ok(next.stepIndex - current.stepIndex === 0 || next.stepIndex - current.stepIndex === 1)
    min = Math.min(min, current.x)
    max = Math.max(max, current.x)
    current.legs.forEach((leg, k) => {
      const { thighAngle: a, kneeAngle: b, footAngle: c } = leg
      const ankle = 0.825 + current.bob - 0.388 * Math.cos(a) - 0.367 * Math.cos(a + b)
      assert.ok(Math.abs(a + b + c) < 1e-6)
      assert.ok(Math.abs(ankle - 0.086 - leg.lift) < 0.001)
      highest = Math.max(highest, leg.lift)
      if (
        Math.abs(current.yaw) > 1.57 &&
        Math.abs(next.yaw) > 1.57 &&
        leg.lift < 0.00001 &&
        next.legs[k].lift < 0.00001
      ) {
        const z1 = current.x + current.direction * leg.localZ
        const z2 = next.x + next.direction * next.legs[k].localZ
        assert.ok(Math.abs(z1 - z2) < 0.0001)
        planted++
      }
    })
  }
  assert.ok(Math.abs(min - X(550)) < 1e-5 && Math.abs(max - X(571.8)) < 1e-5)
  assert.ok(planted > 500 && highest > 0.045)
})
test('D08 and D12 each have one correctly positioned occupied chair', () => {
  const all = occupiedSeats.map((chair) => chair.key)
  assert.deepEqual(all, ['desk-7--1-4', 'desk-11-1-0'])
  assert.equal(all.length, new Set(all).size)
  const used = all.map((key) => seats.filter((s) => s.key === key))
  assert.ok(used.every((arr) => arr.length === 1))
  assert.equal(new Set(used.map(([a]) => a.x + ',' + a.z)).size, all.length)
})
