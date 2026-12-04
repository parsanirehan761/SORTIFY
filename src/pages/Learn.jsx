import { useEffect, useState } from 'react'
import { ArrowRight, CheckCircle2, ChevronDown, CircleHelp, Lightbulb } from 'lucide-react'

const lessons = [
  { id: 'basics', title: 'What is sorting?', time: '3 MIN', body: 'Sorting arranges a collection into a defined order—most often smallest to largest. An algorithm is the precise sequence of comparisons and moves that gets the job done.', example: 'Before:  7 · 2 · 9 · 4\nAfter:   2 · 4 · 7 · 9' },
  { id: 'why', title: 'Why does sorting matter?', time: '4 MIN', body: 'Ordered data is easier to search, compare, summarize, and display. Sorting is a building block in search engines, databases, data analysis, and everyday user interfaces.', example: 'A sorted contact list lets you jump straight to a name instead of checking every entry.' },
  { id: 'strategies', title: 'Different strategies, different trade-offs', time: '6 MIN', body: 'Comparison sorts learn order by asking questions like “is this value smaller?”. Divide-and-conquer algorithms split the work. Non-comparison sorts use structure in the values, like digits or a small integer range.', example: 'Merge sort favors predictable speed; insertion sort favors tiny or nearly sorted data.' },
  { id: 'complexity', title: 'A first look at Big O', time: '5 MIN', body: 'Big O describes how the amount of work grows as input size n grows. O(n²) tends to become expensive much sooner than O(n log n). It does not tell you an exact runtime in milliseconds.', example: 'Doubling n: quadratic work is about 4×; n log n work is a little over 2×.' },
]
const questions = ['Why might insertion sort be fast on an almost-sorted array?', 'Which stable O(n log n) algorithm needs additional memory?', 'What is the worst-case time complexity of quick sort?']

export default function Learn({ onNavigate }) {
  const [completed, setCompleted] = useState(() => JSON.parse(localStorage.getItem('sortify-lessons') || '[]'))
  const [expanded, setExpanded] = useState('basics')
  const [showQuestions, setShowQuestions] = useState(false)
  useEffect(() => localStorage.setItem('sortify-lessons', JSON.stringify(completed)), [completed])
  const toggleDone = (id) => setCompleted((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id])
  return <div className="page learn-page">
    <div className="page-heading"><div><p className="eyebrow">YOUR DSA FIELD GUIDE</p><h1>Learn the fundamentals</h1><p>Build a mental model of sorting—then see the theory come alive in the lab.</p></div><div className="learning-progress"><span>YOUR PROGRESS</span><strong>{completed.length} <small>/ {lessons.length} lessons</small></strong><div className="progress-track"><div className="progress-fill" style={{ width: `${completed.length / lessons.length * 100}%` }} /></div></div></div>
    <div className="learn-layout"><section className="lesson-list">{lessons.map((lesson, index) => <article className={`card lesson-card ${expanded === lesson.id ? 'expanded' : ''}`} key={lesson.id}><button className="lesson-heading" onClick={() => setExpanded(expanded === lesson.id ? '' : lesson.id)}><span className="lesson-number">{String(index + 1).padStart(2, '0')}</span><span className="lesson-title"><strong>{lesson.title}</strong><small>{lesson.time} READ</small></span>{completed.includes(lesson.id) && <CheckCircle2 className="lesson-check" size={18} />}<ChevronDown className="lesson-chevron" size={17} /></button>{expanded === lesson.id && <div className="lesson-content"><p>{lesson.body}</p><pre>{lesson.example}</pre><button className="text-link" onClick={() => toggleDone(lesson.id)}>{completed.includes(lesson.id) ? 'Mark as not finished' : 'Mark lesson complete'} <ArrowRight size={14} /></button></div>}</article>)}</section>
      <aside className="learn-aside"><div className="card learning-callout"><span className="callout-icon"><Lightbulb size={19} /></span><p className="eyebrow">LEARN BY DOING</p><h2>Want to see it in action?</h2><p>Watch an algorithm make every decision, then try it yourself.</p><button className="button button-primary" onClick={() => onNavigate('visualizer')}>Open the visualizer <ArrowRight size={15} /></button></div><div className="card question-card"><button className="question-title" onClick={() => setShowQuestions(!showQuestions)}><span><CircleHelp size={17} /> Interview warm-up</span><ChevronDown size={16} /></button>{showQuestions && <ol>{questions.map((question) => <li key={question}>{question}</li>)}</ol>}<p>Three classic questions to get you thinking.</p></div></aside></div>
  </div>
}
