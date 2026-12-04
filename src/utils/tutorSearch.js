import { algorithmInfo } from '../algorithms/index.js'
import { dsaQuestions } from '../data/dsaQuestions.js'
import { tutorAliases } from '../data/tutorAliases.js'
import { tutorKnowledge } from '../data/tutorKnowledge.js'

const stopWords = new Set([
  'a', 'an', 'and', 'are', 'can', 'does', 'do', 'for', 'how', 'i', 'in', 'is',
  'it', 'me', 'of', 'the', 'to', 'what', 'when', 'which', 'why', 'with', 'you',
  'please', 'explain', 'tell', 'about', 'does', 'work', 'use', 'using',
])

const normalize = (value) => value.toLowerCase().replace(/[-_]/g, ' ').replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim()
const tokenize = (value) => normalize(value).split(' ').filter((word) => word.length > 1 && !stopWords.has(word))

const questionDocuments = [
  ...dsaQuestions.map((item) => ({
    ...item,
    source: 'practice',
    questionTokens: new Set(tokenize(item.question)),
    answerTokens: new Set(tokenize(`${item.category} ${item.answer}`)),
  })),
  ...tutorKnowledge.map((item) => ({
    ...item,
    source: 'note',
    questionTokens: new Set(tokenize(item.question)),
    answerTokens: new Set(tokenize(`${item.topic} ${item.answer}`)),
  })),
]

const documentFrequency = new Map()
questionDocuments.forEach((item) => {
  new Set([...item.questionTokens, ...item.answerTokens]).forEach((word) => {
    documentFrequency.set(word, (documentFrequency.get(word) || 0) + 1)
  })
})

const answerForAlgorithm = (info) => `${info.description}\n\nComplexity: best ${info.best}, average ${info.average}, worst ${info.worst}; space ${info.space}. ${info.stable ? 'Stable' : 'Unstable'}${info.inPlace ? ' and in-place' : ''}. A good use case: ${info.use}`

function findAlgorithm(normalized) {
  const compact = normalized.replaceAll(' ', '')
  return algorithmInfo.find((item) => {
    const name = normalize(item.name)
    const compactName = name.replaceAll(' ', '')
    return normalized.includes(name) || compact.includes(compactName)
  })
}

function specialAnswer(normalized) {
  if (/\b(fastest|quickest|best)\b/.test(normalized) && /\b(sort|sorting|algorithm)\b/.test(normalized)) {
    return 'There is no universally fastest sorting algorithm: it depends on input size, order, key range, memory, and whether stability matters. Quick sort is often fast for general in-memory data (average O(n log n)); merge sort guarantees O(n log n) and is stable; insertion sort is excellent for tiny or nearly sorted arrays.'
  }
  if ((/\b(stable|stability)\b/.test(normalized) || /\b(preserve|relative order|equal keys)\b/.test(normalized)) && /\b(which|what|list|algorithm|sort|sorting|preserve|equal)\b/.test(normalized)) {
    const stable = algorithmInfo.filter((item) => item.stable).map((item) => item.name)
    return `Stable algorithms in this visualizer: ${stable.join(', ')}. Stability means equal-key items keep their original relative order.`
  }
  if (/\b(unsorted|not sorted|unordered)\b/.test(normalized) && normalized.includes('binary search')) {
    return 'Ordinary binary search requires sorted data. On an unsorted array, sort first (which costs time and may change the problem) or use a linear scan in O(n).'
  }
  if (/\b(binary search|binarysearch)\b/.test(normalized) && /\b(how|explain|work|steps|step)\b/.test(normalized)) {
    return 'Binary search works on sorted data: inspect the middle item, discard the half that cannot contain the target, and repeat on the remaining half. It takes O(log n) time and O(1) extra space iteratively.'
  }
  if (/\b(bfs|breadth first)\b/.test(normalized) && /\b(memory|space|storage)\b/.test(normalized)) {
    return 'Breadth-first search uses O(V) extra space for its visited tracking and queue in the worst case, where V is the number of vertices. The graph itself is usually stored separately (often O(V + E) with adjacency lists).'
  }
  if (/\b(bfs|breadth first)\b/.test(normalized) && /\b(how|explain|work|steps|step)\b/.test(normalized)) {
    return 'Breadth-first search marks the start as visited, puts it in a queue, then repeatedly dequeues a vertex and enqueues each newly visited neighbor. It explores one distance layer at a time, so it finds shortest paths in unweighted graphs. With adjacency lists its time is O(V + E).'
  }
  if (/\b(dfs|depth first)\b/.test(normalized) && /\b(how|explain|work|steps|step)\b/.test(normalized)) {
    return 'Depth-first search marks a vertex, then visits an unvisited neighbor recursively (or with an explicit stack) before backtracking. With adjacency lists its time is O(V + E); it is useful for reachability, components, and cycle checks.'
  }
  return null
}

export function searchTutor(query) {
  const normalized = normalize(query)
  if (!normalized) return { text: 'Type a DSA question and I’ll search the study notes.', questionId: null }

  const special = specialAnswer(normalized)
  if (special) return { text: special, questionId: null }

  const algorithm = findAlgorithm(normalized)
  if (algorithm) return { text: answerForAlgorithm(algorithm), questionId: null }

  let expanded = normalized
  for (const { phrase, expansion } of tutorAliases) {
    const alias = normalize(phrase)
    if (alias && expanded.includes(alias)) expanded += ` ${expansion}`
  }
  const queryTokens = new Set(tokenize(expanded))
  if (!queryTokens.size) return { text: 'Try a topic such as binary search, runtime, memory usage, linked lists, sorting stability, BFS, or dynamic programming.', questionId: null }

  const ranked = questionDocuments.map((item) => {
    let score = 0
    for (const word of queryTokens) {
      const frequency = documentFrequency.get(word) || 0
      const weight = Math.log((questionDocuments.length + 1) / (frequency + 1)) + 1
      if (item.questionTokens.has(word)) score += weight * 2.5
      if (item.answerTokens.has(word)) score += weight
    }
    if (item.questionTokens.size && [...queryTokens].every((word) => item.questionTokens.has(word))) score += 4
    return { item, score }
  }).filter((result) => result.score > 0).sort((a, b) => b.score - a.score)

  if (!ranked.length) {
    return { text: 'I couldn’t find a close match in my DSA notes yet. Try asking about a topic such as arrays, linked lists, binary search, sorting, trees, graphs, or dynamic programming.', questionId: null }
  }
  const best = ranked[0].item
  const confident = ranked[0].score >= 3
  const answer = confident
    ? best.answer
    : `I’m not fully sure I matched your wording. The closest note I found is: ${best.answer}`
  const related = best.source === 'practice'
    ? `${best.question} (question ${best.id}/100)`
    : `${best.question} [${best.topic} note]`
  return { text: `${answer}\n\nRelated: ${related}`, questionId: best.id ?? null }
}
