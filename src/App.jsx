import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import ChatWidget from './components/ChatWidget.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Visualizer from './pages/Visualizer.jsx'
import Compare from './pages/Compare.jsx'
import Learn from './pages/Learn.jsx'
import Challenges from './pages/Challenges.jsx'
import About from './pages/About.jsx'
import Practice from './pages/Practice.jsx'
import Tutor from './pages/Tutor.jsx'
import useTheme from './hooks/useTheme.js'
import useSorting from './hooks/useSorting.js'
import { generateArray } from './utils/generateArray.js'

const Compiler = lazy(() => import('./pages/Compiler.jsx'))

const saved = (key, fallback, parser = (value) => value) => {
  try { const value = localStorage.getItem(key); return value === null ? fallback : parser(value) } catch { return fallback }
}
const loadSize = () => {
  const value = saved('sortify-size', 32, Number)
  return Number.isInteger(value) ? Math.max(1, Math.min(100, value)) : 32
}
const loadBound = (key, fallback) => {
  const value = saved(key, fallback, Number)
  return Number.isInteger(value) && value >= -9999 && value <= 9999 ? value : fallback
}
const loadSpeed = () => {
  const value = saved('sortify-speed', 8, Number)
  return Number.isInteger(value) ? Math.max(1, Math.min(10, value)) : 8
}

export default function App() {
  const [page, setPage] = useState('dashboard')
  const [algorithm, setAlgorithm] = useState(() => saved('sortify-algorithm', 'bubble'))
  const [size, setSize] = useState(loadSize)
  const [speed, setSpeed] = useState(loadSpeed)
  const [minimum, setMinimum] = useState(() => loadBound('sortify-minimum', 5))
  const [maximum, setMaximum] = useState(() => loadBound('sortify-maximum', 100))
  const [sourceArray, setSourceArray] = useState(() => generateArray(loadSize(), loadBound('sortify-minimum', 5), loadBound('sortify-maximum', 100)))
  const [completedRuns, setCompletedRuns] = useState(0)
  const theme = useTheme()
  const sorting = useSorting(sourceArray, algorithm, speed)
  const stage = useRef(null)
  const pageRef = useRef(page)
  pageRef.current = page

  useEffect(() => { localStorage.setItem('sortify-size', String(size)) }, [size])
  useEffect(() => { localStorage.setItem('sortify-speed', String(speed)) }, [speed])
  useEffect(() => { localStorage.setItem('sortify-algorithm', algorithm) }, [algorithm])
  useEffect(() => { localStorage.setItem('sortify-minimum', String(minimum)) }, [minimum])
  useEffect(() => { localStorage.setItem('sortify-maximum', String(maximum)) }, [maximum])
  useEffect(() => { if (sorting.status === 'complete') setCompletedRuns((current) => current + 1) }, [sorting.status])

  const navigate = useCallback((target, selectedAlgorithm) => {
    if (selectedAlgorithm) {
      setAlgorithm(selectedAlgorithm)
      sorting.reset(sourceArray, selectedAlgorithm)
    }
    setPage(target)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [sorting.reset, sourceArray])
  const updateAlgorithm = (next) => {
    setAlgorithm(next)
    sorting.reset(sourceArray, next)
  }
  const updateArray = (next) => {
    setSourceArray(next)
    setSize(next.length)
    sorting.reset(next, algorithm)
  }
  const updateSize = (nextSize) => {
    const next = generateArray(nextSize, minimum, maximum)
    setSize(nextSize)
    setSourceArray(next)
    sorting.reset(next, algorithm)
  }
  const updateRange = (nextMinimum, nextMaximum) => {
    setMinimum(nextMinimum)
    setMaximum(nextMaximum)
    updateArray(generateArray(size, nextMinimum, nextMaximum))
  }
  const resetPreferences = () => {
    ;['sortify-theme', 'sortify-size', 'sortify-speed', 'sortify-algorithm', 'sortify-minimum', 'sortify-maximum', 'sortify-lessons', 'sortify-challenge-index', 'sortify-challenge-score'].forEach((key) => localStorage.removeItem(key))
    theme.toggleTheme()
    setSpeed(8)
    setAlgorithm('bubble')
    setSize(32)
    updateArray(generateArray(32))
    setPage('dashboard')
    window.location.reload()
  }
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) stage.current?.requestFullscreen?.()
    else document.exitFullscreen?.()
  }

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement || event.target instanceof HTMLSelectElement || pageRef.current !== 'visualizer') return
      if (event.code === 'Space') {
        event.preventDefault()
        if (sorting.status === 'running') sorting.pause()
        else if (sorting.status !== 'complete') sorting.start()
      } else if (event.key === 'ArrowRight') sorting.stepForward()
      else if (event.key === 'ArrowLeft') sorting.stepBackward()
      else if (event.key.toLowerCase() === 'r') sorting.reset(sourceArray, algorithm)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [algorithm, sorting, sourceArray])

  let content
  if (page === 'visualizer') content = <div ref={stage} className="fullscreen-shell"><Visualizer sourceArray={sourceArray} onNewArray={() => updateArray(generateArray(size, minimum, maximum))} onCustomArray={updateArray} algorithm={algorithm} onAlgorithm={updateAlgorithm} size={size} onSize={updateSize} speed={speed} onSpeed={setSpeed} minimum={minimum} maximum={maximum} onRange={updateRange} sorting={sorting} onFullscreen={toggleFullscreen} /></div>
  else if (page === 'compare') content = <Compare sourceArray={sourceArray} />
  else if (page === 'learn') content = <Learn onNavigate={navigate} />
  else if (page === 'practice') content = <Practice />
  else if (page === 'tutor') content = <Tutor />
  else if (page === 'compiler') content = <Suspense fallback={<div className="page"><p className="eyebrow">LOCAL BROWSER PLAYGROUND</p><h1>Loading compiler tools…</h1></div>}><Compiler /></Suspense>
  else if (page === 'challenges') content = <Challenges />
  else if (page === 'about') content = <About onNavigate={navigate} onResetPreferences={resetPreferences} />
  else content = <Dashboard onNavigate={navigate} algorithm={algorithm} arraySize={sourceArray.length} completedRuns={completedRuns} />

  return <div className="app-shell"><Navbar page={page} onNavigate={navigate} theme={theme.theme} onTheme={theme.toggleTheme} /><main>{content}</main><Footer onNavigate={navigate} />{page !== 'tutor' && <ChatWidget page={page} onNavigate={navigate} />}<button className="back-top" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}><ArrowUp size={16} /></button></div>
}
