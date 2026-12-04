import { useState } from 'react'
import { Award, Check, RotateCcw, Sparkles, X } from 'lucide-react'
import { algorithmInfo } from '../algorithms/index.js'

const questions = [
  { type: 'identify', prompt: 'Which algorithm repeatedly selects the smallest remaining value?', answer: 'selection', explanation: 'Selection sort scans the unsorted portion for its minimum and swaps it into the next position.' },
  { type: 'next-step', prompt: 'Bubble sort has [3, 1, 2]. After its first compare-and-swap, what is the array?', answer: '1, 3, 2', choices: ['1, 3, 2', '3, 1, 2', '1, 2, 3', '3, 2, 1'], explanation: 'The first pair (3, 1) is out of order, so bubble sort swaps them. It has not compared 3 with 2 yet.' },
  { type: 'complexity', prompt: 'What is the worst-case time complexity of quick sort?', answer: 'O(n²)', choices: ['O(n)', 'O(n log n)', 'O(n²)'], explanation: 'If partitions are very unbalanced—for example, repeatedly splitting off one value—quick sort can do quadratic work.' },
  { type: 'stability', prompt: 'Which of these algorithms is stable?', answer: 'bubble', choices: ['bubble', 'selection', 'quick', 'heap'], explanation: 'Bubble sort only swaps strictly out-of-order neighbors, preserving the relative order of equal values. Selection, quick, and heap sort are not stable in these implementations.' },
]

const initialBoard = [4, 1, 3, 2]
const minimumSwaps = (values) => {
  const sorted = [...values].sort((a, b) => a - b)
  const visited = new Set()
  let swaps = 0
  for (let start = 0; start < values.length; start += 1) {
    if (visited.has(start) || sorted[start] === values[start]) continue
    let length = 0
    let index = start
    while (!visited.has(index)) {
      visited.add(index)
      index = sorted.indexOf(values[index])
      length += 1
    }
    swaps += length - 1
  }
  return swaps
}

export default function Challenges() {
  const [index, setIndex] = useState(() => Number(localStorage.getItem('sortify-challenge-index') || 0) % questions.length)
  const [score, setScore] = useState(() => Number(localStorage.getItem('sortify-challenge-score') || 0))
  const [answered, setAnswered] = useState(null)
  const [board, setBoard] = useState(initialBoard)
  const [picked, setPicked] = useState(null)
  const [moves, setMoves] = useState(0)
  const [gameResult, setGameResult] = useState(null)
  const question = questions[index]
  const choices = question.choices || ['bubble', 'selection', 'insertion', 'merge', 'quick', 'heap']
  const choose = (choice) => {
    if (answered) return
    const correct = choice === question.answer
    const result = { choice, correct }
    setAnswered(result)
    if (correct) {
      const next = score + 1
      setScore(next)
      localStorage.setItem('sortify-challenge-score', String(next))
    }
  }
  const next = () => {
    const nextIndex = (index + 1) % questions.length
    setIndex(nextIndex)
    localStorage.setItem('sortify-challenge-index', String(nextIndex))
    setAnswered(null)
  }
  const swapAt = (clicked) => {
    if (gameResult) return
    if (picked === null) {
      setPicked(clicked)
      return
    }
    if (picked === clicked) {
      setPicked(null)
      return
    }
    const next = [...board]
    ;[next[picked], next[clicked]] = [next[clicked], next[picked]]
    const nextMoves = moves + 1
    setBoard(next)
    setPicked(null)
    setMoves(nextMoves)
    if (next.every((value, position) => value === [...initialBoard].sort((a, b) => a - b)[position])) {
      const optimal = nextMoves === minimumSwaps(initialBoard)
      setGameResult(optimal ? 'optimal' : 'sorted')
      if (optimal) {
        const nextScore = score + 1
        setScore(nextScore)
        localStorage.setItem('sortify-challenge-score', String(nextScore))
      }
    }
  }
  const reset = () => {
    setScore(0)
    setIndex(0)
    setAnswered(null)
    localStorage.setItem('sortify-challenge-score', '0')
    localStorage.setItem('sortify-challenge-index', '0')
  }
  const resetBoard = () => { setBoard(initialBoard); setPicked(null); setMoves(0); setGameResult(null) }
  return <div className="page challenge-page">
    <div className="page-heading"><div><p className="eyebrow">PRACTICE MAKES PATTERNS</p><h1>Challenge yourself</h1><p>Quick questions to sharpen your algorithm intuition. Learn something with every answer.</p></div><div className="score-display"><Award size={18} /><div><span>YOUR SCORE</span><strong>{score}</strong></div></div></div>
    <section className="card minimum-game">
      <div className="card-heading"><div><p className="eyebrow">MINIMUM-SWAP SPRINT</p><h2>Sort the array in as few swaps as possible</h2></div><span className="moves-pill">{moves} / {minimumSwaps(initialBoard)} swaps</span></div>
      <p className="game-instructions">Select two values to swap them. The optimal solution for this array takes exactly {minimumSwaps(initialBoard)} swaps.</p>
      <div className="swap-board" aria-label="Select values to swap">
        {board.map((value, position) => <button key={position} className={`swap-tile ${picked === position ? 'picked' : ''} ${board.every((item, place) => item === place + 1) ? 'tile-sorted' : ''}`} onClick={() => swapAt(position)} aria-label={`Value ${value}, position ${position + 1}`} aria-pressed={picked === position}>{value}</button>)}
      </div>
      <div className="game-footer"><span>{gameResult === 'optimal' ? 'Perfect! You found the minimum number of swaps.' : gameResult === 'sorted' ? 'Sorted! Try again to solve it in the minimum number of swaps.' : picked === null ? 'Choose the first value to swap.' : `Value ${board[picked]} selected — choose another value.`}</span><button className="text-link" onClick={resetBoard}><RotateCcw size={14} /> New attempt</button></div>
    </section>
    <section className="challenge-layout"><article className="card challenge-card"><div className="challenge-meta"><span><Sparkles size={14} /> CONCEPT CHECK</span><span>QUESTION {index + 1} / {questions.length}</span></div><div className="challenge-progress"><div style={{ width: `${(index + 1) / questions.length * 100}%` }} /></div><h2>{question.prompt}</h2><p className="challenge-hint">Choose the best answer below.</p><div className="answer-list">{choices.map((choice) => {
      const label = question.type === 'identify' || question.type === 'stability' ? algorithmInfo.find((item) => item.id === choice)?.name : choice
      const isCorrect = answered && choice === question.answer
      const isWrong = answered?.choice === choice && !answered.correct
      return <button key={choice} disabled={Boolean(answered)} className={`answer-option ${isCorrect ? 'correct' : ''} ${isWrong ? 'wrong' : ''}`} onClick={() => choose(choice)}><span className="answer-radio">{isCorrect ? <Check size={14} /> : isWrong ? <X size={14} /> : null}</span>{label}</button>
    })}</div>
      {answered && <div className={`answer-explanation ${answered.correct ? 'right' : 'incorrect'}`}><strong>{answered.correct ? 'That’s right!' : 'Not quite—here’s why.'}</strong><p>{question.explanation}</p><button className="button button-primary" onClick={next}>Next question <span>→</span></button></div>}
      {!answered && <div className="challenge-footer"><span>Take your time—understanding beats guessing.</span><button className="text-link" onClick={reset}><RotateCcw size={14} /> Reset score</button></div>}
    </article><aside className="card challenge-side"><p className="eyebrow">THE POINT IS PROGRESS</p><div className="big-score">{String(score).padStart(2, '0')}<span>PTS</span></div><p>Correct answers add to your all-time score, saved on this device.</p><div className="score-divider" /><div className="score-fact"><span>Best way to improve</span><strong>Experiment in the visualizer</strong></div><div className="score-fact"><span>Questions in this set</span><strong>{questions.length} concepts</strong></div><span className="side-decoration">✳</span></aside></section>
  </div>
}
