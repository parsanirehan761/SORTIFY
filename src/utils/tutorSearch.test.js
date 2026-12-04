import test from 'node:test'
import assert from 'node:assert/strict'
import { searchTutor } from './tutorSearch.js'

test('understands conversational aliases for complexity and common acronyms', () => {
  assert.match(searchTutor('How long does binary search take?').text, /O\(log n\)/)
  assert.match(searchTutor('How much memory does BFS use?').text, /O\(V\)/)
  assert.match(searchTutor('What is the average hash map lookup time?').text, /O\(1\)/)
})

test('answers broad sorting questions with context and stable-sort details', () => {
  assert.match(searchTutor('Which sorting algorithms preserve equal elements order?').text, /Bubble Sort/)
  assert.match(searchTutor('Which sorting method is fastest?').text, /no universally fastest/i)
})

test('gives step-based explanations for common graph and search prompts', () => {
  assert.match(searchTutor('How does BFS work?').text, /dequeues a vertex and enqueues/i)
  assert.match(searchTutor('Explain binary search step by step').text, /discard the half/i)
})

test('provides guidance for unsupported wording instead of a misleading random answer', () => {
  assert.match(searchTutor('What is the meaning of quantum clouds?').text, /couldn’t find a close match/i)
})
