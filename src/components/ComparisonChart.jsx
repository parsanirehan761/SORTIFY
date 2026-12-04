export default function ComparisonChart({ results }) {
  if (!results.length) return <div className="empty-state"><span className="empty-mark">↗</span><h3>Your comparison starts here</h3><p>Choose two or more algorithms to run them against the same input.</p></div>
  const max = Math.max(...results.map((result) => result.comparisons), 1)
  return <div className="comparison-results">
    {results.map((result) => <article className="compare-row" key={result.id}>
      <div className="compare-algorithm"><span>{result.name}</span><small>{result.time} time · {result.space} space</small></div>
      <div className="metric-bar"><div style={{ width: `${Math.max(4, (result.comparisons / max) * 100)}%` }} /><span>{result.comparisons.toLocaleString()} comparisons</span></div>
      <div className="compare-metrics"><span><strong>{result.swaps}</strong> swaps</span><span><strong>{result.accesses}</strong> accesses</span><span><strong>{result.measured < 0.001 ? '<0.001' : result.measured.toFixed(3)}<small> ms</small></strong> measured</span></div>
    </article>)}
    <p className="chart-footnote">Bars scale to comparisons in this run. Measured time includes step recording and is hardware/runtime dependent; it is not a complexity guarantee.</p>
  </div>
}
