import { createRecorder } from '../utils/recorder.js'

export default function cocktailSort(input) {
  const r = createRecorder(input)
  let start = 0
  let end = r.array.length - 1
  let changed = true
  while (changed && start < end) {
    changed = false
    for (let i = start; i < end; i += 1) {
      r.compare(i, i + 1)
      if (r.array[i] > r.array[i + 1]) {
        r.swap(i, i + 1)
        changed = true
      }
    }
    r.mark(end--)
    if (!changed) break
    changed = false
    for (let i = end; i > start; i -= 1) {
      r.compare(i - 1, i)
      if (r.array[i - 1] > r.array[i]) {
        r.swap(i - 1, i)
        changed = true
      }
    }
    r.mark(start++)
  }
  if (start === end && start >= 0) r.mark(start)
  return r.finish()
}
