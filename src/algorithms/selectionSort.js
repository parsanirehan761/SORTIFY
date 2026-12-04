import { createRecorder } from '../utils/recorder.js'

export default function selectionSort(input) {
  const r = createRecorder(input)
  for (let start = 0; start < r.array.length - 1; start += 1) {
    let min = start
    for (let i = start + 1; i < r.array.length; i += 1) {
      r.compare(min, i)
      if (r.array[i] < r.array[min]) min = i
    }
    if (min !== start) r.swap(start, min)
    r.mark(start)
  }
  if (r.array.length) r.mark(r.array.length - 1)
  return r.finish()
}
