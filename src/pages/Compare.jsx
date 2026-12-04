import { useState } from 'react'
import { ArrowRight, Check, Play, RotateCcw } from 'lucide-react'
import { algorithms, algorithmInfo } from '../algorithms/index.js'
import ComparisonChart from '../components/ComparisonChart.jsx'

export default function Compare({ sourceArray }) {
  const [selected, setSelected] = useState(['bubble', 'merge', 'quick'])
  const [results, setResults] = useState([])
  const [error, setError] = useState('')
  const toggle = (id) => setSelected((current) => current.includes(id) ? current.filter((value) => value !== id) : [...current, id])
  const run = () => {
    if (selected.length < 2) { setError('Choose at least two algorithms to compare.'); return }
    const next = selected.map((id) => {
      const start = performance.now()
      const steps = algorithms[id]([...sourceArray])
      const measured = performance.now() - start
      const totals = steps.reduce((sum, step) => ({ comparisons: sum.comparisons + (step.comparisons || 0), swaps: sum.swaps + (step.swaps || 0), accesses: sum.accesses + (step.accesses || 0) }), { comparisons: 0, swaps: 0, accesses: 0 })
      const info = algorithmInfo.find((item) => item.id === id)
      return { id, name: info.name, time: info.time, space: info.space, measured, ...totals }
    })
    setResults(next)
    setError('')
  }
  return <div className="page compare-page">
    <div className="page-heading"><div><p className="eyebrow">SIDE-BY-SIDE BENCHMARK</p><h1>Compare algorithms</h1><p>Same input. Different strategies. See the trade-offs for yourself.</p></div><span className="compare-array-label">SHARED INPUT <strong>{sourceArray.length} elements</strong></span></div>
    <section className="card compare-picker"><div className="card-heading"><div><p className="eyebrow">01 / SELECT YOUR CONTENDERS</p><h2>Choose algorithms to compare</h2></div><span className="selected-count">{selected.length} selected</span></div><div className="compare-options">{algorithmInfo.map((item) => <button className={`compare-option ${selected.includes(item.id) ? 'is-selected' : ''}`} onClick={() => toggle(item.id)} key={item.id}><span className="check-box">{selected.includes(item.id) && <Check size={13} />}</span><span>{item.name}</span><code>{item.time}</code></button>)}</div><div className="compare-run-row"><span>Every algorithm receives an identical copy of your input array.</span><div>{error && <span className="input-error">{error}</span>}<button className="button button-primary" onClick={run}><Play size={15} fill="currentColor" /> Run comparison <ArrowRight size={15} /></button></div></div></section>
    <section className="card compare-chart-card"><div className="card-heading"><div><p className="eyebrow">02 / RESULTS</p><h2>Performance breakdown</h2></div>{results.length > 0 && <button className="text-link" onClick={() => setResults([])}><RotateCcw size={14} /> Clear results</button>}</div><ComparisonChart results={results} /></section>
    <section className="comparison-note"><span>i</span><p><strong>How to read this:</strong> Operation counts are collected from each algorithm’s actual execution. Runtime is measured locally and includes the step recorder, so treat it as an environment-specific observation—not a theoretical guarantee. Complexity describes growth as input size increases.</p></section>
  </div>
}
