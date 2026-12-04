import { useState } from 'react'
import { BookOpen, Code2, Lightbulb } from 'lucide-react'

export default function AlgorithmInfo({ info }) {
  const [tab, setTab] = useState('overview')
  return <section className="card info-card">
    <div className="card-heading"><div><p className="eyebrow">ALGORITHM FIELD NOTES</p><h2>{info.name}</h2></div><span className="category-chip">{info.category}</span></div>
    <p className="info-description">{info.description}</p>
    <div className="tabs" role="tablist">
      <button className={tab === 'overview' ? 'selected' : ''} onClick={() => setTab('overview')}><BookOpen size={14} /> How it works</button>
      <button className={tab === 'pseudocode' ? 'selected' : ''} onClick={() => setTab('pseudocode')}><Code2 size={14} /> Pseudocode</button>
      <button className={tab === 'tips' ? 'selected' : ''} onClick={() => setTab('tips')}><Lightbulb size={14} /> When to use</button>
    </div>
    {tab === 'overview' && <div className="info-content"><p>{info.how}</p><div className="pros-cons"><div><span className="good-label">✓ ADVANTAGE</span><p>{info.advantages}</p></div><div><span className="warn-label">! TRADE-OFF</span><p>{info.disadvantages}</p></div></div></div>}
    {tab === 'pseudocode' && <pre className="code-block"><code>{info.pseudocode.replaceAll('\\n', '\n')}</code></pre>}
    {tab === 'tips' && <div className="info-content use-case"><span className="use-case-mark">↗</span><div><strong>Good fit for</strong><p>{info.use}</p></div></div>}
  </section>
}
