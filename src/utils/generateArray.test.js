import test from 'node:test'
import assert from 'node:assert/strict'
import { generateArray, parseCustomArray } from './generateArray.js'

test('generates the requested number of values within inclusive bounds', () => {
  const values = generateArray(40, -4, 3)
  assert.equal(values.length, 40)
  assert.ok(values.every((value) => value >= -4 && value <= 3))
  assert.deepEqual(generateArray(5, 2, 2), [2, 2, 2, 2, 2])
})

test('parses comma- and space-separated whole numbers', () => {
  assert.deepEqual(parseCustomArray('8, 3  -2'), [8, 3, -2])
})

test('rejects empty, non-integer, out-of-range and oversized input', () => {
  for (const invalid of ['', '1, nope', '1.5', '10000', Array(101).fill('1').join(',')]) {
    assert.throws(() => parseCustomArray(invalid))
  }
})
