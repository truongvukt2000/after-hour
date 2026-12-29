import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Run } from '../src/game/run'
import { Gates } from '../src/game/gates'
import { AnomalyEngine, type Anomaly } from '../src/game/engine'
import { entrance, pt } from '../src/world/plan'

test('Normal, free tutorial. A repeats. B starts play without score.', () => {
  const r = new Run()
  r.startRound('fake')
  assert.equal(r.anomaly, null)
  assert.equal(r.choose('A'), 'repeat')
  r.startRound('x')
  assert.equal(r.phase, 'intro')
  assert.equal(r.choose('B'), 'learned')
  assert.equal(r.progress, 0)
  assert.equal(r.phase, 'round')
})
for (const gate of ['A', 'B'] as const)
  for (const anomaly of [null, 'test']) {
    test(gate + ' with ' + anomaly, () => {
      const r = new Run()
      r.choose('B')
      r.startRound(anomaly)
      r.progress = 4
      const ok = gate === 'A' ? !!anomaly : !anomaly
      assert.equal(r.choose(gate), ok ? 'correct' : 'reset')
      assert.equal(r.progress, ok ? 5 : 0)
      assert.equal(r.choose(gate), null)
    })
  }
test('8 streak wins once, restart fully clears', () => {
  const r = new Run()
  r.choose('B')
  for (let i = 1; i <= 8; i++) {
    r.startRound(i % 2 ? 'test' : null)
    assert.equal(r.choose(i % 2 ? 'A' : 'B'), i === 8 ? 'win' : 'correct')
  }
  assert.equal(r.phase, 'won')
  r.startRound(null)
  assert.equal(r.choose('B'), null)
  assert.equal(r.progress, 8)
  r.reset()
  assert.equal(r.phase, 'intro')
  assert.equal(r.progress, 0)
})
test('A needs departure and re-entry, B crossing only once', () => {
  const g = new Gates()
  const a = pt(308, 271),
    b = pt(689, 81),
    c = pt(308, 220)
  assert.equal(g.detect(entrance, a), null)
  assert.equal(g.detect(a, a), null)
  assert.equal(g.detect(a, c), null)
  assert.equal(g.detect(c, c), null)
  assert.equal(g.detect(c, a), 'A')
  assert.equal(g.detect(c, a), null)
  g.reset()
  assert.equal(g.detect(b, b), null)
  assert.equal(g.detect(pt(675, 81), b), 'B')
  assert.equal(g.detect(pt(675, 81), b), null)
})
test('Seed is reproducible, conditions, no consecutive duplicates and reset before applying', () => {
  let state = ''
  const items = ['a', 'b', 'c', 'd'].map((id): Anomaly => ({
    id,
    zone: 'test',
    difficulty: 'Vừa',
    description: id,
    condition: () => id !== 'd',
    apply() {
      assert.equal(state, '')
      state = id
    },
    reset() {
      assert.equal(state, id)
      state = ''
    },
  }))
  const engine = new AnomalyEngine(items, 265, 1)
  function sample() {
    const ids: string[] = []
    for (let i = 0; i < 100; i++) {
      const id = engine.next({ round: i + 1, progress: 1 })!
      assert.ok(id && id !== 'd' && id !== ids.at(-1))
      ids.push(id)
      engine.update(0.5)
      assert.equal(state, id)
    }
    return ids
  }
  const ids = sample()
  engine.reseed(265)
  assert.deepEqual(sample(), ids)
  engine.chance = 0
  assert.equal(engine.next({ round: 1, progress: 0 }), null)
  assert.equal(state, '')
})
