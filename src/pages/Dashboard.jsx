import { ArrowDownRight, ArrowRight, BarChart3, BookOpen, ChevronRight, CirclePlay, Sparkles } from 'lucide-react'
import { algorithmInfo } from '../algorithms/index.js'

export default function Dashboard({ onNavigate, algorithm, arraySize, completedRuns }) {
  const featured = algorithmInfo.slice(0, 4)
  return <div className="page dashboard-page">
    <section className="hero">
      <div className="hero-copy"><span className="hero-kicker"><Sparkles size={14} /> YOUR INTERACTIVE ALGORITHM LAB</span><h1>Visualize.<br /><span>Understand.</span> Master Sorting.</h1><p>Explore sorting algorithms through interactive visualizations and understand how they work, one step at a time.</p><div className="hero-actions"><button className="button button-primary hero-cta" onClick={() => onNavigate('visualizer')}><CirclePlay size={17} /> Start visualizing <ArrowRight size={16} /></button><button className="button button-outline" onClick={() => onNavigate('learn')}>Explore algorithms <ArrowDownRight size={16} /></button></div><div className="hero-social-proof"><div className="avatar-stack"><i>D</i><i>A</i><i>S</i></div><span>Built for <strong>curious minds</strong> learning DSA</span></div></div>
      <div className="hero-art" aria-hidden="true"><div className="glow-orb" /><div className="art-grid" /><div className="float-chip chip-a">O(n log n)</div><div className="float-chip chip-b">step 08 / 24</div><div className="hero-chart">
        {[31, 56, 42, 75, 50, 90, 68, 42, 64, 82, 52, 72].map((height, index) => <i key={index} style={{ height: `${height}%`, animationDelay: `${index * 45}ms` }} />)}
      </div><div className="chart-caption"><span><i /> MERGE SORT</span><span>RUNNING</span></div><div className="chart-label">Sorting in progress <span>↗</span></div></div>
    </section>
    <section className="overview-stats">
      <article className="overview-card"><span className="overview-icon violet"><BarChart3 size={18} /></span><div><span>Algorithms</span><strong>10 <small>to explore</small></strong></div><span className="overview-sparkline">⌁⌁⌁</span></article>
      <article className="overview-card"><span className="overview-icon cyan"><BookOpen size={18} /></span><div><span>Array size</span><strong>{arraySize} <small>elements</small></strong></div><span className="overview-sparkline cyan-text">⌁⌁⌁</span></article>
      <article className="overview-card"><span className="overview-icon green"><CirclePlay size={18} /></span><div><span>Runs completed</span><strong>{completedRuns} <small>this session</small></strong></div><span className="overview-sparkline green-text">⌁⌁⌁</span></article>
      <article className="overview-card"><span className="overview-icon amber"><Sparkles size={18} /></span><div><span>Current focus</span><strong className="current-focus">{algorithmInfo.find((item) => item.id === algorithm)?.name}</strong></div><button className="small-arrow" onClick={() => onNavigate('visualizer')} aria-label="Open algorithm"><ChevronRight size={17} /></button></article>
    </section>
    <section className="section-block"><div className="section-title-row"><div><p className="eyebrow">PICK UP WHERE YOU LEFT OFF</p><h2>Start exploring</h2></div><button className="text-link" onClick={() => onNavigate('visualizer')}>View all 10 algorithms <ArrowRight size={15} /></button></div>
      <div className="algorithm-cards">{featured.map((item, index) => <button className="algorithm-card" onClick={() => onNavigate('visualizer', item.id)} key={item.id}><span className={`algo-number n${index + 1}`}>0{index + 1}</span><span className="algorithm-card-title">{item.name}</span><span className="algorithm-card-text">{item.description}</span><span className="algorithm-card-bottom"><code>{item.time}</code><span>Explore <ArrowRight size={14} /></span></span></button>)}</div>
    </section>
    <section className="next-step-banner"><span className="banner-icon">✳</span><div><p className="eyebrow">READY TO GO DEEPER?</p><h3>Turn curiosity into confidence.</h3><p>Learn the fundamentals, then put your intuition to the test.</p></div><div className="banner-actions"><button className="button button-outline" onClick={() => onNavigate('learn')}>Learning path <BookOpen size={15} /></button><button className="button button-primary" onClick={() => onNavigate('challenges')}>Try a challenge <ArrowRight size={15} /></button></div></section>
  </div>
}
