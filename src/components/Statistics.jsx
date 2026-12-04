import { Activity, ArrowLeftRight, Clock3, Eye, GitCompareArrows } from 'lucide-react'

const formatTime = (milliseconds) => milliseconds < 1000 ? `${milliseconds} ms` : `${(milliseconds / 1000).toFixed(2)} s`

export default function Statistics({ stats, operations, elapsed, status }) {
  const items = [
    { label: 'Comparisons', value: stats.comparisons.toLocaleString(), icon: GitCompareArrows, tone: 'violet' },
    { label: 'Swaps', value: stats.swaps.toLocaleString(), icon: ArrowLeftRight, tone: 'rose' },
    { label: 'Array accesses', value: stats.accesses.toLocaleString(), icon: Eye, tone: 'cyan' },
    { label: 'Operations', value: operations.toLocaleString(), icon: Activity, tone: 'green' },
    { label: 'Elapsed time', value: formatTime(elapsed), icon: Clock3, tone: 'amber' },
  ]
  return <section className="stats-grid" aria-label="Live sorting statistics">
    {items.map(({ label, value, icon: Icon, tone }) => <article className="card stat-card" key={label}><div className={`stat-icon ${tone}`}><Icon size={17} /></div><div><span className="stat-label">{label}</span><strong>{value}</strong></div></article>)}
    <div className={`completion-pill ${status === 'complete' ? 'is-complete' : ''}`}><span className="status-dot" />{status === 'complete' ? 'Sorted' : status === 'running' ? 'In progress' : status === 'paused' ? 'Paused' : 'Ready'}</div>
  </section>
}
