import { useCallback, useEffect, useRef, useState } from 'react'
import { algorithms } from '../algorithms/index.js'

export default function useSorting(initialArray, initialAlgorithm = 'bubble', speed = 8) {
  const [array, setArray] = useState(initialArray)
  const [algorithm, setAlgorithm] = useState(initialAlgorithm)
  const [steps, setSteps] = useState([])
  const [position, setPosition] = useState(0)
  const [status, setStatus] = useState('idle')
  const [stats, setStats] = useState({ comparisons: 0, swaps: 0, accesses: 0, startedAt: null, elapsed: 0 })
  const timer = useRef(null)
  const frame = useRef(0)
  const cursor = useRef(0)
  const pace = useRef(speed)
  pace.current = speed

  const stopTimer = useCallback(() => {
    if (timer.current) clearTimeout(timer.current)
    timer.current = null
  }, [])
  useEffect(() => () => stopTimer(), [stopTimer])
  const reset = useCallback((nextArray = array, nextAlgorithm = algorithm) => {
    stopTimer()
    frame.current = 0
    cursor.current = 0
    setArray([...nextArray])
    setAlgorithm(nextAlgorithm)
    setSteps([])
    setPosition(0)
    setStats({ comparisons: 0, swaps: 0, accesses: 0, startedAt: null, elapsed: 0 })
    setStatus('idle')
  }, [algorithm, array, stopTimer])

  const advance = useCallback((direction = 1) => {
    const next = Math.max(0, Math.min(steps.length, cursor.current + direction))
    cursor.current = next
    frame.current += 1
    const token = frame.current
    setPosition(next)
    if (next === 0) {
      setArray([...initialArray])
      setStats({ comparisons: 0, swaps: 0, accesses: 0, startedAt: null, elapsed: 0 })
      setStatus('paused')
      return
    }
    const step = steps[next - 1]
    setArray(step.array)
    setStats((current) => ({
      ...current,
      comparisons: current.comparisons + (step.comparisons || 0),
      swaps: current.swaps + (step.swaps || 0),
      accesses: current.accesses + (step.accesses || 0),
    }))
    if (next === steps.length) {
      stopTimer()
      setStatus('complete')
    }
    return token
  }, [initialArray, steps, stopTimer])

  const start = useCallback(() => {
    stopTimer()
    if (!steps.length) {
      const generated = algorithms[algorithm]([...array])
      setSteps(generated)
      cursor.current = 0
      frame.current += 1
      setPosition(0)
      setStats({ comparisons: 0, swaps: 0, accesses: 0, startedAt: Date.now(), elapsed: 0 })
    }
    setStatus('running')
  }, [algorithm, array, steps.length, stopTimer])

  useEffect(() => {
    if (status !== 'running') return undefined
    if (!steps.length) {
      const generated = algorithms[algorithm]([...array])
      setSteps(generated)
      setStats({ comparisons: 0, swaps: 0, accesses: 0, startedAt: Date.now(), elapsed: 0 })
      return undefined
    }
    if (cursor.current >= steps.length) {
      setStatus('complete')
      return undefined
    }
    timer.current = setTimeout(() => advance(1), Math.max(16, 220 - pace.current * 20))
    return stopTimer
  }, [advance, algorithm, array, status, steps, stopTimer])

  useEffect(() => {
    if (status !== 'running' || !stats.startedAt) return undefined
    const id = setInterval(() => setStats((current) => ({ ...current, elapsed: Date.now() - current.startedAt })), 100)
    return () => clearInterval(id)
  }, [status, stats.startedAt])

  const pause = useCallback(() => { stopTimer(); setStatus('paused') }, [stopTimer])
  const stepForward = useCallback(() => {
    if (!steps.length) {
      const generated = algorithms[algorithm]([...array])
      setSteps(generated)
      const firstStep = generated[0]
      cursor.current = firstStep ? 1 : 0
      frame.current += 1
      setPosition(cursor.current)
      if (firstStep) {
        setArray(firstStep.array)
        setStats({
          comparisons: firstStep.comparisons || 0,
          swaps: firstStep.swaps || 0,
          accesses: firstStep.accesses || 0,
          startedAt: Date.now(),
          elapsed: 0,
        })
      } else {
        setStats({ comparisons: 0, swaps: 0, accesses: 0, startedAt: Date.now(), elapsed: 0 })
      }
      setStatus('paused')
      return
    }
    stopTimer()
    setStatus('paused')
    advance(1)
  }, [advance, algorithm, array, steps, stopTimer])
  const stepBackward = useCallback(() => {
    if (!steps.length || cursor.current === 0) return
    stopTimer()
    const target = cursor.current - 1
    const totals = steps.slice(0, target).reduce((sum, step) => ({
      comparisons: sum.comparisons + (step.comparisons || 0),
      swaps: sum.swaps + (step.swaps || 0),
      accesses: sum.accesses + (step.accesses || 0),
    }), { comparisons: 0, swaps: 0, accesses: 0 })
    cursor.current = target
    setPosition(target)
    setArray(target === 0 ? [...initialArray] : steps[target - 1].array)
    setStats((current) => ({ ...current, ...totals }))
    setStatus('paused')
  }, [initialArray, steps, stopTimer])

  const currentStep = position ? steps[position - 1] : null
  const activeStep = currentStep ? {
    ...currentStep,
    sorted: steps.slice(0, position).filter((step) => step.type === 'mark' || step.type === 'done').flatMap((step) => step.indices),
  } : null
  return { array, algorithm, setAlgorithm, status, stats, activeStep, position, totalSteps: steps.length, start, pause, reset, stepForward, stepBackward, setArray }
}
