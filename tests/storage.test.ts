import { test } from 'node:test'
import { strict as assert } from 'node:assert'
import { record, best, settings, save } from '../src/game/settings'

test('Local best only rises, records a win and survives resets, invalid settings are bounded', () => {
  const store = new Map<string, string>()
  Object.defineProperty(globalThis, 'localStorage', {
    configurable: true,
    value: {
      getItem(k: string) {
        return store.get(k) ?? null
      },
      setItem(k: string, v: string) {
        store.set(k, v)
      },
    },
  })
  try {
    assert.equal(best(), 0)
    record(4)
    record(2)
    record(0)
    assert.equal(best(), 4)
    record(8)
    record(1)
    assert.equal(best(), 8)
    save('settings', { quality: 'other', sensitivity: 99, bob: 'n', volume: -3 })
    assert.deepEqual(settings(true), { quality: 'medium', sensitivity: 2.5, bob: true, volume: 0 })
  } finally {
    Reflect.deleteProperty(globalThis, 'localStorage')
  }
})
test('Restricted storage does not block a new game', () => {
  Object.defineProperty(globalThis, 'localStorage', {
    configurable: true,
    get() {
      throw Error('blocked')
    },
  })
  try {
    assert.doesNotThrow(() => record(3))
    assert.equal(best(), 0)
    assert.equal(settings(false).quality, 'high')
  } finally {
    Reflect.deleteProperty(globalThis, 'localStorage')
  }
})
