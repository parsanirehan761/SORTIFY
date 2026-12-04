import { createRecorder } from '../utils/recorder.js'

export default function mergeSort(input) {
  const r = createRecorder(input)
  function merge(start, middle, end) {
    const left = r.array.slice(start, middle)
    const right = r.array.slice(middle, end)
    let i = 0
    let j = 0
    let k = start
    while (i < left.length && j < right.length) {
      r.compare(start + i, middle + j)
      if (left[i] <= right[j]) r.write(k++, left[i++])
      else r.write(k++, right[j++])
    }
    while (i < left.length) r.write(k++, left[i++])
    while (j < right.length) r.write(k++, right[j++])
  }
  function split(start, end) {
    if (end - start < 2) return
    const middle = Math.floor((start + end) / 2)
    split(start, middle)
    split(middle, end)
    merge(start, middle, end)
  }
  split(0, r.array.length)
  return r.finish()
}
