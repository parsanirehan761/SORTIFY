import { createRecorder } from '../utils/recorder.js'

export default function countingSort(input) {
  const r = createRecorder(input)
  if (!r.array.length) return r.finish()
  const min = Math.min(...r.array)
  const max = Math.max(...r.array)
  const counts = Array(max - min + 1).fill(0)
  r.array.forEach((value, index) => {
    r.access(index)
    counts[value - min] += 1
  })
  let outputIndex = 0
  counts.forEach((count, offset) => {
    for (let i = 0; i < count; i += 1) r.write(outputIndex++, offset + min)
  })
  return r.finish()
}
