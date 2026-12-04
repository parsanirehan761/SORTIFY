import { Maximize2 } from 'lucide-react'

export default function ArrayVisualizer({ array, step, onFullscreen }) {
  const min = array.length ? Math.min(...array) : 0
  const max = array.length ? Math.max(...array) : 1
  const span = Math.max(1, max - min)
  return (
    <div className="visualizer-stage">
      <div className="stage-toolbar">
        <div className="legend">
          <span><i className="legend-dot purple" />Unsorted</span>
          <span><i className="legend-dot yellow" />Comparing</span>
          <span><i className="legend-dot red" />Swap / write</span>
          <span><i className="legend-dot green" />Sorted</span>
          <span><i className="legend-dot cyan" />Pivot</span>
          <span><i className="legend-dot orange" />Current / read</span>
        </div>
        <button className="icon-button fullscreen-btn" onClick={onFullscreen} aria-label="Toggle full screen"><Maximize2 size={16} /></button>
      </div>
      {array.length ? (
        <div className="bars" role="img" aria-label={`Array visualization with ${array.length} values`}>
          {array.map((value, index) => {
            const active = step?.indices?.includes(index)
            let color = 'bar-purple'
            if (step?.sorted?.includes(index)) color = 'bar-green'
            else if (step?.type === 'pivot' && active) color = 'bar-cyan'
            else if (step?.type === 'compare' && active) color = 'bar-yellow'
            else if (['swap', 'write', 'shift'].includes(step?.type) && active) color = 'bar-red'
            else if (step?.type === 'read' && active) color = 'bar-orange'
            return (
              <div className="bar-column" key={`${index}-${value}`}>
                <div className={`bar ${color}`} style={{ height: `${span === 1 && max === min ? 45 : ((value - min) / span) * 84 + 8}%` }} title={`Index ${index}: ${value}`}>
                  {array.length <= 24 && <span className="bar-value">{value}</span>}
                </div>
                {array.length <= 40 && <span className="bar-index">{index}</span>}
              </div>
            )
          })}
        </div>
      ) : <div className="empty-array">Generate an array to begin visualizing.</div>}
      <div className="stage-caption"><span>{step ? step.type === 'done' ? 'Array sorted successfully' : `${step.type[0].toUpperCase()}${step.type.slice(1)} step` : 'Ready when you are'}</span><span>{array.length} elements</span></div>
    </div>
  )
}
