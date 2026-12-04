import { ArrowDownToLine, ArrowLeft, ArrowRight, Dices, Pause, Play, RotateCcw } from 'lucide-react'
import { algorithmInfo } from '../algorithms/index.js'
import { parseCustomArray } from '../utils/generateArray.js'
import { useEffect, useState } from 'react'

export default function ControlPanel({ sourceArray, onNewArray, onCustomArray, algorithm, onAlgorithm, size, onSize, speed, onSpeed, minimum, maximum, onRange, status, onStart, onPause, onReset, onStepBack, onStepForward, position, totalSteps }) {
  const [custom, setCustom] = useState('')
  const [customError, setCustomError] = useState('')
  const [rangeError, setRangeError] = useState('')
  const [minimumDraft, setMinimumDraft] = useState(String(minimum))
  const [maximumDraft, setMaximumDraft] = useState(String(maximum))
  useEffect(() => { setMinimumDraft(String(minimum)); setMaximumDraft(String(maximum)) }, [minimum, maximum])
  const applyCustom = () => {
    try {
      onCustomArray(parseCustomArray(custom))
      setCustomError('')
    } catch (issue) { setCustomError(issue.message) }
  }
  const applyRange = () => {
    const min = Number(minimumDraft)
    const max = Number(maximumDraft)
    if (!minimumDraft.trim() || !maximumDraft.trim() || !Number.isInteger(min) || !Number.isInteger(max) || min < -9999 || max > 9999 || min > max) {
      setRangeError('Choose whole-number bounds from -9,999 to 9,999, with minimum ≤ maximum.')
      return
    }
    setRangeError('')
    onRange(min, max)
  }
  return (
    <section className="card control-card">
      <div className="card-heading"><div><p className="eyebrow">CONTROL ROOM</p><h2>Shape your run</h2></div><span className="live-tag"><i /> {status === 'running' ? 'LIVE' : status.toUpperCase()}</span></div>
      <label className="field-label" htmlFor="algorithm">Sorting algorithm</label>
      <select id="algorithm" value={algorithm} disabled={status === 'running'} onChange={(event) => onAlgorithm(event.target.value)}>
        {algorithmInfo.map((item) => <option value={item.id} key={item.id}>{item.name}</option>)}
      </select>
      <div className="slider-line"><label className="field-label" htmlFor="array-size">Array size</label><span className="slider-value">{sourceArray.length}</span></div>
      <input id="array-size" type="range" min="1" max="100" value={size} disabled={status === 'running'} onChange={(event) => onSize(Number(event.target.value))} />
      <div className="range-fields"><label className="field-label" htmlFor="minimum-value">Minimum<input id="minimum-value" type="number" min="-9999" max="9999" step="1" value={minimumDraft} disabled={status === 'running'} onChange={(event) => setMinimumDraft(event.target.value)} /></label><label className="field-label" htmlFor="maximum-value">Maximum<input id="maximum-value" type="number" min="-9999" max="9999" step="1" value={maximumDraft} disabled={status === 'running'} onChange={(event) => setMaximumDraft(event.target.value)} /></label></div>
      <button className="button button-quiet apply-range" onClick={applyRange} disabled={status === 'running'}>Apply value range</button>
      {rangeError && <p className="input-error" role="alert">{rangeError}</p>}
      <div className="slider-line"><label className="field-label" htmlFor="speed">Playback speed</label><span className="slider-value">{speed}/10</span></div>
      <input id="speed" type="range" min="1" max="10" value={speed} onChange={(event) => onSpeed(Number(event.target.value))} />
      <div className="custom-input">
        <label className="field-label" htmlFor="custom-array">Custom values <span>comma or space separated</span></label>
        <div className="input-row"><input id="custom-array" value={custom} onChange={(event) => setCustom(event.target.value)} placeholder="e.g. 8, 3, 5, 1, 9" disabled={status === 'running'} /><button className="button button-quiet" onClick={applyCustom} disabled={status === 'running'}><ArrowDownToLine size={15} /> Load</button></div>
        {customError && <p className="input-error" role="alert">{customError}</p>}
      </div>
      <div className="control-actions">
        {status === 'running' ? <button className="button button-primary" onClick={onPause}><Pause size={16} fill="currentColor" /> Pause</button> : <button className="button button-primary" onClick={onStart} disabled={status === 'complete'}><Play size={16} fill="currentColor" /> {status === 'paused' ? 'Resume' : status === 'complete' ? 'Completed' : 'Start sorting'}</button>}
        <button className="button button-outline" onClick={onReset}><RotateCcw size={15} /> Reset</button>
      </div>
      <div className="step-controls">
        <button className="icon-button" onClick={onStepBack} disabled={!position} aria-label="Step backward"><ArrowLeft size={16} /></button>
        <div className="progress-wrap"><div className="progress-track"><div className="progress-fill" style={{ width: `${totalSteps ? (position / totalSteps) * 100 : 0}%` }} /></div><span>{totalSteps ? `${position} / ${totalSteps} steps` : 'Step through the algorithm'}</span></div>
        <button className="icon-button" onClick={onStepForward} disabled={status === 'complete'} aria-label="Step forward"><ArrowRight size={16} /></button>
      </div>
      <button className="button button-generate" onClick={onNewArray} disabled={status === 'running'}><Dices size={16} /> Generate new array</button>
    </section>
  )
}
