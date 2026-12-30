import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Run } from '../src/game/run'
import { editorDocument } from '../src/world/displays'
import { Gates } from '../src/game/gates'
import { AnomalyEngine, STAGES, type Anomaly } from '../src/game/engine'
import { entrance, pt } from '../src/world/plan'

test('D 09 opens board.ts without changing the project tree, code length or blank rows', () => {
  const office = editorDocument('office.ts')
  const board = editorDocument('board.ts')
  for (const doc of [office, board]) {
    assert.equal(doc.tree.length, 11)
    assert.equal(doc.tree[doc.selected].trim(), '◆  ' + doc.active)
    assert.equal(doc.code.length, 17)
    assert.deepEqual(
      doc.code.flatMap((line, i) => (line === '' ? [i + 14] : [])),
      [16, 19],
    )
    assert.ok(doc.code[8].includes('const status'))
  }
  assert.deepEqual(
    office.tree.map((f) => f.replace('◆', '◇')),
    board.tree.map((f) => f.replace('◆', '◇')),
  )
  assert.equal(board.selected, office.selected + 2)
  assert.equal(office.code[6], 'export function renderOffice(rooms) {')
  assert.equal(board.code[6], 'export function renderBoard(tasks) {')
  assert.ok(board.code.every((line) => !line.includes('room')))
})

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
    difficulty: 'Dễ',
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

const items = (
  ['Dễ', 'Dễ', 'Vừa', 'Vừa', 'Vừa', 'Vừa', 'Vừa', 'Khó', 'Khó', 'Rất khó', 'Rất khó'] as const
).map((difficulty, i): Anomaly => ({
  id: String(i),
  zone: '',
  description: '',
  difficulty,
  condition: () => true,
  apply() {},
  reset() {},
}))
test('Intro never rolls. First two decisions use easy, third and fourth medium even after empty rounds', () => {
  const e = new AnomalyEngine(items, 720, 1)
  const r = new Run()
  assert.equal(e.next({ round: 0, progress: 0 }), null)
  r.choose('B')
  for (let i = 1; i <= 4; i++) {
    e.chance = i === 2 ? 0 : 1
    const id = e.next({ round: r.round + 1, progress: r.progress })
    r.startRound(id)
    if (i === 2) assert.equal(id, null)
    else assert.equal(e.current?.difficulty, i < 3 ? 'Dễ' : 'Vừa')
    assert.equal(r.choose(id ? 'A' : 'B'), 'correct')
  }
  assert.equal(r.progress, 4)
  assert.equal(e.next({ round: 9, progress: 8 }), null)
  assert.equal(new AnomalyEngine(items, 1).chance, 0.55)
})
test('Stage weights are independent of group sizes. The final is 55% expert and 45% normal', () => {
  const e = new AnomalyEngine(items, 48268)
  const total = 15000
  const stages = [['Dễ'], ['Dễ'], ['Vừa'], ['Vừa'], ['Vừa', 'Khó'], ['Vừa', 'Khó'], ['Khó'], ['Rất khó']]
  assert.equal(STAGES.length, 8)
  for (const [progress, tiers] of stages.entries()) {
    let hard = 0,
      count = 0
    for (let attempt = 0; attempt < total; attempt++) {
      const previous = e.last
      const id = e.next({ round: progress + 1 + attempt * 8, progress })
      if (!id) continue
      assert.notEqual(id, previous)
      const tier = e.current!.difficulty
      assert.ok(tiers.includes(tier))
      count++
      if (tier === 'Khó') hard++
    }
    assert.ok(Math.abs(count / total - 0.55) < 0.02)
    assert.ok(Math.abs(hard / count - [0, 0, 0, 0, 0.3, 0.6, 1, 0][progress]) < 0.022)
  }
})
test('A mistake on the last gate resets difficulty even though total attempts keep increasing', () => {
  const e = new AnomalyEngine(items, 421, 1)
  const r = new Run()
  r.choose('B')
  for (let step = 1; step <= 8; step++) {
    r.startRound(e.next({ round: r.round + 1, progress: r.progress }))
    assert.ok(r.anomaly)
    if (step < 8) assert.equal(r.choose('A'), 'correct')
  }
  assert.equal(e.current!.difficulty, 'Rất khó')
  assert.equal(r.choose('B'), 'reset')
  assert.equal(r.progress, 0)
  r.startRound(e.next({ round: r.round + 1, progress: r.progress }))
  assert.equal(r.round, 9)
  assert.equal(e.current!.difficulty, 'Dễ')
})
test('An empty pool never leaks a different tier or repeats the previous anomaly', () => {
  const e = new AnomalyEngine(items.slice(1, 4), 1, 1)
  assert.equal(e.next({ round: 1, progress: 0 }), '1')
  assert.equal(e.next({ round: 2, progress: 1 }), null)
  assert.equal(e.next({ round: 8, progress: 7 }), null)
  for (let i = 0; i < 20; i++) {
    assert.ok(e.next({ round: 6, progress: 5 }))
    assert.equal(e.current!.difficulty, 'Vừa')
  }
})
