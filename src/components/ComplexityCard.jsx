export default function ComplexityCard({ info }) {
  return <section className="card complexity-card">
    <div className="card-heading"><div><p className="eyebrow">PERFORMANCE PROFILE</p><h2>Complexity at a glance</h2></div><span className={`stability-badge ${info.stable ? 'stable' : ''}`}>{info.stable ? 'Stable' : 'Unstable'}</span></div>
    <div className="complexity-grid">
      <div><span>Best case</span><strong>{info.best}</strong></div><div><span>Average</span><strong>{info.average}</strong></div><div><span>Worst case</span><strong>{info.worst}</strong></div><div><span>Space</span><strong>{info.space}</strong></div>
    </div>
    <div className="property-row"><span>Memory behavior</span><strong>{info.inPlace ? 'In-place' : 'Needs extra memory'}</strong></div>
  </section>
}
