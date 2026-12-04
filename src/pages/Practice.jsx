import { useMemo, useState } from 'react'
import { Check, ChevronDown, Search, Shuffle } from 'lucide-react'
import { dsaCategories, dsaQuestions } from '../data/dsaQuestions.js'

const loadMastered = () => {
  try {
    const stored = JSON.parse(localStorage.getItem('sortify-dsa-mastered') || '[]')
    return new Set(Array.isArray(stored) ? stored : [])
  } catch {
    return new Set()
  }
}

export default function Practice() {
  const [category, setCategory] = useState('All topics')
  const [query, setQuery] = useState('')
  const [revealed, setRevealed] = useState(() => new Set())
  const [mastered, setMastered] = useState(loadMastered)
  const [focusId, setFocusId] = useState(null)
  const filtered = useMemo(() => dsaQuestions.filter((item) => {
    const inCategory = category === 'All topics' || item.category === category
    const text = `${item.question} ${item.answer} ${item.category}`.toLowerCase()
    return inCategory && text.includes(query.trim().toLowerCase())
  }), [category, query])
  const toggleReveal = (id) => setRevealed((current) => {
    const next = new Set(current)
    if (next.has(id)) next.delete(id)
    else next.add(id)
    return next
  })
  const toggleMastered = (id) => setMastered((current) => {
    const next = new Set(current)
    if (next.has(id)) next.delete(id)
    else next.add(id)
    localStorage.setItem('sortify-dsa-mastered', JSON.stringify([...next]))
    return next
  })
  const randomQuestion = () => {
    const pool = filtered.length ? filtered : dsaQuestions
    const item = pool[Math.floor(Math.random() * pool.length)]
    setFocusId(item.id)
    setRevealed((current) => new Set(current).add(item.id))
    document.getElementById(`dsa-question-${item.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }
  return <div className="page practice-page">
    <div className="page-heading"><div><p className="eyebrow">YOUR 100-QUESTION DSA DECK</p><h1>Practice, one concept at a time</h1><p>Try to answer before revealing the explanation. Mark concepts mastered to keep track of your progress.</p></div><div className="practice-score"><strong>{mastered.size}<small> / 100</small></strong><span>MASTERED</span></div></div>
    <section className="card practice-toolbar">
      <label className="practice-search"><Search size={16} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search questions or answers" aria-label="Search DSA questions" /></label>
      <label className="practice-category"><span>Topic</span><select value={category} onChange={(event) => setCategory(event.target.value)}><option>All topics</option>{dsaCategories.map((topic) => <option key={topic}>{topic}</option>)}</select></label>
      <span className="practice-count">Showing {filtered.length} of 100</span>
      <button className="button button-outline" onClick={randomQuestion} disabled={!filtered.length}><Shuffle size={14} /> Surprise me</button>
    </section>
    <div className="practice-list">
      {filtered.map((item) => <article id={`dsa-question-${item.id}`} key={item.id} className={`card practice-item ${focusId === item.id ? 'focused' : ''} ${mastered.has(item.id) ? 'mastered' : ''}`}>
        <div className="practice-item-top"><span className="practice-index">{String(item.id).padStart(3, '0')}</span><span className="practice-topic">{item.category}</span>{mastered.has(item.id) && <span className="mastered-label"><Check size={12} /> Mastered</span>}</div>
        <h2>{item.question}</h2>
        {revealed.has(item.id) ? <div className="practice-answer"><strong>Answer</strong><p>{item.answer}</p></div> : <p className="answer-hidden">Pause and form your answer before you reveal it.</p>}
        <div className="practice-item-actions"><button className="text-link" onClick={() => toggleReveal(item.id)}>{revealed.has(item.id) ? 'Hide answer' : 'Reveal answer'} <ChevronDown className={revealed.has(item.id) ? 'rotate-icon' : ''} size={14} /></button><button className={`master-button ${mastered.has(item.id) ? 'is-mastered' : ''}`} onClick={() => toggleMastered(item.id)} disabled={!revealed.has(item.id)}>{mastered.has(item.id) ? <><Check size={13} /> Mastered</> : 'Mark mastered'}</button></div>
      </article>)}
      {!filtered.length && <div className="card practice-empty"><Search size={22} /><h2>No questions found</h2><p>Try another phrase or choose a different topic.</p></div>}
    </div>
  </div>
}
