import { createRecorder } from '../utils/recorder.js'

export default function quickSort(input) {
  const r = createRecorder(input)
  function partition(low, high) {
    const pivot = r.array[high]
    r.pivot(high)
    let boundary = low
    for (let i = low; i < high; i += 1) {
      r.compare(i, high)
      if (r.array[i] <= pivot) r.swap(boundary++, i)
    }
    r.swap(boundary, high)
    r.mark(boundary)
    return boundary
  }
  function sort(low, high) {
    if (low >= high) {
      if (low === high) r.mark(low)
      return
    }
    const pivotIndex = partition(low, high)
    sort(low, pivotIndex - 1)
    sort(pivotIndex + 1, high)
  }
  sort(0, r.array.length - 1)
  return r.finish()
}
