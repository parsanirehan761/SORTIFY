import { createRecorder } from '../utils/recorder.js'

export default function shellSort(input) {
  const r = createRecorder(input)
  for (let gap = Math.floor(r.array.length / 2); gap > 0; gap = Math.floor(gap / 2)) {
    for (let i = gap; i < r.array.length; i += 1) {
      const value = r.array[i]
      r.access(i)
      let j = i
      while (j >= gap) {
        r.compare(j - gap, j)
        if (r.array[j - gap] <= value) break
        r.write(j, r.array[j - gap], 'shift')
        j -= gap
      }
      if (j !== i) r.write(j, value)
    }
  }
  return r.finish()
}
