import { createRecorder } from '../utils/recorder.js'

export default function bubbleSort(input) {
  const r = createRecorder(input)
  for (let end = r.array.length - 1; end > 0; end -= 1) {
    let changed = false
    for (let i = 0; i < end; i += 1) {
      r.compare(i, i + 1)
      if (r.array[i] > r.array[i + 1]) {
        r.swap(i, i + 1)
        changed = true
      }
    }
    r.mark(end)
    if (!changed) {
      r.mark(...Array.from({ length: r.array.length }, (_, index) => index))
      break
    }
  }
  if (r.array.length) r.mark(0)
  return r.finish()
}
