import { createRecorder } from '../utils/recorder.js'

export default function insertionSort(input) {
  const r = createRecorder(input)
  for (let i = 1; i < r.array.length; i += 1) {
    const value = r.array[i]
    r.access(i)
    let j = i - 1
    while (j >= 0) {
      r.compare(j, j + 1)
      if (r.array[j] <= value) break
      r.write(j + 1, r.array[j], 'shift')
      j -= 1
    }
    if (j + 1 !== i) r.write(j + 1, value)
    r.mark(...Array.from({ length: i + 1 }, (_, index) => index))
  }
  if (r.array.length === 1) r.mark(0)
  return r.finish()
}
