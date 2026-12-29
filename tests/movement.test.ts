import { test } from 'node:test'
import assert from 'node:assert/strict'
import { PerspectiveCamera } from 'three'
import { Player } from '../src/game/player'
import { Collision } from '../src/world/collision'
import { EYE, pt } from '../src/world/plan'
import { settings } from '../src/game/settings'

function setup() {
  const options = settings(false),
    p = new Player(new Collision(), options),
    camera = new PerspectiveCamera()
  p.position = pt(325, 81)
  p.yaw = -Math.PI / 2
  const step = (dt = 1 / 60) => {
    p.update(dt, () => {})
    p.sync(camera)
  }
  return { p, camera, options, step }
}
test('Walking and strafing do not alter eye height, direction, pitch or roll', () => {
  const { p, camera, step } = setup()
  for (const k of ['KeyW', 'KeyA', 'KeyS', 'KeyD']) {
    p.keys.add(k)
    for (let i = 0; i < 90; i++) {
      step()
      assert.equal(camera.position.y, EYE)
      assert.equal(camera.rotation.z, 0)
      assert.equal(camera.rotation.x, p.pitch)
      assert.equal(camera.rotation.y, p.yaw)
    }
    p.keys.delete(k)
  }
})
test('Sprint bob requires motion, Shift or touch run, and user opt-in', () => {
  for (const k of ['ShiftLeft', 'ShiftRight', 'touch']) {
    const { p, camera, step, options } = setup()
    if (k === 'touch') p.sprint = true
    else p.keys.add(k)
    step()
    assert.equal(camera.position.y, EYE)
    p.keys.add('KeyW')
    const heights: number[] = []
    for (let i = 0; i < 80; i++) {
      step()
      heights.push(camera.position.y - EYE)
    }
    assert.ok(Math.max(...heights) > 0.016 && Math.min(...heights) < -0.016)
    assert.ok(Math.max(...heights.map(Math.abs)) < 0.022)
    p.keys.delete(k)
    p.sprint = false
    step()
    assert.equal(camera.position.y, EYE)
    assert.equal(camera.rotation.z, 0)
    p.sprint = true
    options.bob = false
    for (let i = 0; i < 20; i++) {
      step()
      assert.equal(camera.position.y, EYE)
    }
    options.bob = true
    p.position = pt(689, 81)
    for (let i = 0; i < 48; i++) step()
    assert.equal(camera.position.y, EYE)
    assert.equal(camera.rotation.z, 0)
  }
})
test('Smooth acceleration and integration agree at 30, 60 and 144 Hz', () => {
  const distances = [30, 60, 144].map((hz) => {
    const { p, step } = setup()
    p.keys.add('KeyW')
    const start = p.position.x
    step(1 / hz)
    assert.ok((p.position.x - start) * hz < 0.55)
    for (let i = 1; i < hz; i++) step(1 / hz)
    return p.position.x - start
  })
  assert.ok(Math.max(...distances) - Math.min(...distances) < 0.00001)
})
