import test from 'node:test'
import assert from 'node:assert/strict'
import { algorithms } from './index.js'

const cases = [
  [],
  [7],
  [5, 2, 5, -3, 0, -3],
  [9, 8, 7, 6, 5, 4, 3, 2, 1],
  [-25, 100, -1, 0, 7, 7, 12, -9],
]

for (const [name, sort] of Object.entries(algorithms)) {
  test(`${name} sorts empty, single, duplicate, negative and reverse values`, () => {
    for (const input of cases) {
      const original = [...input]
      const steps = sort(input)
      const result = steps.at(-1)?.array ?? input
      assert.deepEqual(result, [...input].sort((a, b) => a - b))
      assert.deepEqual(input, original, 'sorting should not mutate the caller array')
    }
  })

  test(`${name} sorts deterministic randomized arrays`, () => {
    let seed = 93751
    const random = () => {
      seed = (seed * 48271) % 2147483647
      return seed
    }
    for (let run = 0; run < 20; run += 1) {
      const input = Array.from({ length: random() % 28 }, () => (random() % 101) - 50)
      const steps = sort(input)
      const result = steps.at(-1)?.array ?? input
      assert.deepEqual(result, [...input].sort((a, b) => a - b))
    }
  })
}

test('non-comparison sorts report reads without inventing comparisons', () => {
  for (const name of ['counting', 'radix']) {
    const steps = algorithms[name]([3, -1, 3, 0])
    assert.equal(steps.reduce((total, step) => total + (step.comparisons || 0), 0), 0)
    assert.ok(steps.reduce((total, step) => total + (step.accesses || 0), 0) > 0)
  }
})
