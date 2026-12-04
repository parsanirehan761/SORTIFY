export function generateArray(size = 32, min = 5, max = 100) {
  return Array.from({ length: size }, () => Math.floor(Math.random() * (max - min + 1)) + min)
}

export function parseCustomArray(value) {
  const parts = value.split(/[\s,]+/).filter(Boolean)
  if (!parts.length) throw new Error('Enter at least one number.')
  if (parts.length > 100) throw new Error('Use 100 values or fewer for a clear visualization.')
  const values = parts.map(Number)
  if (values.some((number) => !Number.isInteger(number) || number < -9999 || number > 9999)) {
    throw new Error('Use whole numbers between -9,999 and 9,999.')
  }
  return values
}
