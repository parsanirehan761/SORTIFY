import { createRecorder } from '../utils/recorder.js'

export default function heapSort(input) {
  const r = createRecorder(input)
  function siftDown(root, size) {
    let largest = root
    const left = root * 2 + 1
    const right = left + 1
    if (left < size) {
      r.compare(largest, left)
      if (r.array[left] > r.array[largest]) largest = left
    }
    if (right < size) {
      r.compare(largest, right)
      if (r.array[right] > r.array[largest]) largest = right
    }
    if (largest !== root) {
      r.swap(root, largest)
      siftDown(largest, size)
    }
  }
  for (let i = Math.floor(r.array.length / 2) - 1; i >= 0; i -= 1) siftDown(i, r.array.length)
  for (let end = r.array.length - 1; end > 0; end -= 1) {
    r.swap(0, end)
    r.mark(end)
    siftDown(0, end)
  }
  if (r.array.length) r.mark(0)
  return r.finish()
}
