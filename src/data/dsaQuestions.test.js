import test from 'node:test'
import assert from 'node:assert/strict'
import { dsaCategories, dsaQuestions } from './dsaQuestions.js'

test('the DSA practice bank contains 100 complete questions across topics', () => {
  assert.equal(dsaQuestions.length, 100)
  assert.ok(dsaCategories.length >= 8)
  assert.ok(dsaQuestions.every((item) => item.question.length > 10 && item.answer.length > 10))
  assert.equal(new Set(dsaQuestions.map((item) => item.id)).size, 100)
})
