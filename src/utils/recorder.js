export function createRecorder(input) {
  const array = [...input]
  const steps = []
  const record = (type, indices = [], extra = {}) => {
    steps.push({ type, array: [...array], indices, ...extra })
  }

  return {
    array,
    steps,
    compare(...indices) {
      record('compare', indices, { comparisons: 1, accesses: indices.length })
    },
    access(...indices) {
      record('read', indices, { accesses: indices.length })
    },
    swap(i, j) {
      if (i !== j) {
        ;[array[i], array[j]] = [array[j], array[i]]
        record('swap', [i, j], { swaps: 1, accesses: 4 })
      }
    },
    write(index, value, type = 'write') {
      array[index] = value
      record(type, [index], { accesses: 1 })
    },
    mark(...indices) {
      record('mark', indices)
    },
    pivot(index) {
      record('pivot', [index])
    },
    finish() {
      record('done', array.map((_, index) => index))
      return steps
    },
  }
}
