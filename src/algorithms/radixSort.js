import { createRecorder } from '../utils/recorder.js'

export default function radixSort(input) {
  const r = createRecorder(input)
  if (!r.array.length) return r.finish()
  const min = Math.min(...r.array)
  const values = r.array.map((value, index) => {
    r.access(index)
    return value - min
  })
  const max = Math.max(...values)
  for (let place = 1; Math.floor(max / place) > 0; place *= 10) {
    const buckets = Array.from({ length: 10 }, () => [])
    values.forEach((value, index) => {
      r.access(index)
      buckets[Math.floor(value / place) % 10].push(value)
    })
    let index = 0
    buckets.forEach((bucket) => bucket.forEach((value) => { values[index++] = value }))
  }
  values.forEach((value, index) => r.write(index, value + min))
  return r.finish()
}
