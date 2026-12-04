import ArrayVisualizer from '../components/ArrayVisualizer.jsx'
import ControlPanel from '../components/ControlPanel.jsx'
import Statistics from '../components/Statistics.jsx'
import AlgorithmInfo from '../components/AlgorithmInfo.jsx'
import ComplexityCard from '../components/ComplexityCard.jsx'
import Sidebar from '../components/Sidebar.jsx'
import { algorithmInfo } from '../algorithms/index.js'

export default function Visualizer({ sourceArray, onNewArray, onCustomArray, algorithm, onAlgorithm, size, onSize, speed, onSpeed, minimum, maximum, onRange, sorting, onFullscreen }) {
  const info = algorithmInfo.find((item) => item.id === algorithm) || algorithmInfo[0]
  return <div className="page visualizer-page">
    <div className="page-heading"><div><p className="eyebrow">INTERACTIVE WORKSPACE <span className="breadcrumb">/ SORTING LAB</span></p><h1>Algorithm visualizer</h1><p>Watch every comparison, swap, and decision happen in real time.</p></div><div className="workspace-badge"><i /> READY TO RUN</div></div>
    <Statistics stats={sorting.stats} operations={sorting.position} elapsed={sorting.stats.elapsed} status={sorting.status} />
    <div className="workbench-layout">
      <main className="workbench-main"><section className="card visualizer-card"><div className="card-heading"><div><p className="eyebrow">LIVE VISUALIZATION</p><h2>{info.name}</h2></div><span className="array-tag">{sourceArray.length} values <span>·</span> integer array</span></div><ArrayVisualizer array={sorting.array} step={sorting.activeStep} onFullscreen={onFullscreen} /></section><AlgorithmInfo info={info} /></main>
      <Sidebar><ControlPanel sourceArray={sourceArray} onNewArray={onNewArray} onCustomArray={onCustomArray} algorithm={algorithm} onAlgorithm={onAlgorithm} size={size} onSize={onSize} speed={speed} onSpeed={onSpeed} minimum={minimum} maximum={maximum} onRange={onRange} status={sorting.status} onStart={sorting.start} onPause={sorting.pause} onReset={() => sorting.reset(sourceArray, algorithm)} onStepBack={sorting.stepBackward} onStepForward={sorting.stepForward} position={sorting.position} totalSteps={sorting.totalSteps} /><ComplexityCard info={info} /></Sidebar>
    </div>
    <div className="keyboard-hint"><span>PRO TIP</span> Use <kbd>Space</kbd> to pause / resume, <kbd>←</kbd> <kbd>→</kbd> to step through the run.</div>
  </div>
}
