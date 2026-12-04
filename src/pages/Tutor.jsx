import { useRef, useState } from 'react'
import { ArrowUp, Bot, MessageCircleQuestion, RotateCcw, Sparkles } from 'lucide-react'
import { searchTutor } from '../utils/tutorSearch.js'

const suggestions = ['Explain binary search', 'What is a stable sort?', 'How does BFS work?']

export default function Tutor() {
  const [messages, setMessages] = useState([{ role: 'bot', text: 'Hi! Ask me about algorithms, data structures, or Big O. I look up answers in the local 100-question DSA guide and algorithm notes.' }])
  const [draft, setDraft] = useState('')
  const [busy, setBusy] = useState(false)
  const endRef = useRef(null)
  const send = (text = draft) => {
    const question = text.trim()
    if (!question || busy) return
    setDraft('')
    setBusy(true)
    setMessages((current) => [...current, { role: 'user', text: question }])
    window.setTimeout(() => {
      setMessages((current) => [...current, { role: 'bot', text: searchTutor(question).text }])
      setBusy(false)
      endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
    }, 140)
  }
  const clear = () => setMessages([{ role: 'bot', text: 'Ask a DSA question to search the local study guide.' }])
  return <div className="page tutor-page">
    <div className="page-heading"><div><p className="eyebrow">LOCAL DSA STUDY BUDDY</p><h1>Ask a question</h1><p>Get a quick answer from the algorithm notes and the 100-question practice deck.</p></div><button className="button button-outline clear-chat" onClick={clear}><RotateCcw size={14} /> Clear chat</button></div>
    <section className="card tutor-shell">
      <header className="tutor-header"><span className="tutor-avatar"><Bot size={19} /></span><div><strong>Sortify study buddy</strong><span><i /> Offline question bank · no account needed</span></div><span className="tutor-tag"><Sparkles size={13} /> LOCAL</span></header>
      <div className="tutor-disclaimer"><MessageCircleQuestion size={15} /><span>This is a keyword-matching study helper, not a generative AI. Answers come from Sortify’s curated notes; verify details when you need formal references.</span></div>
      <div className="chat-messages" aria-live="polite">
        {messages.map((message, index) => <div className={`chat-message ${message.role}`} key={`${index}-${message.role}`}><span className="message-avatar">{message.role === 'bot' ? <Bot size={14} /> : 'YOU'}</span><p>{message.text}</p></div>)}
        {busy && <div className="chat-message bot"><span className="message-avatar"><Bot size={14} /></span><p className="typing-indicator"><i /><i /><i /></p></div>}
        <div ref={endRef} />
      </div>
      <div className="suggestion-row">{suggestions.map((suggestion) => <button key={suggestion} onClick={() => send(suggestion)}>{suggestion}</button>)}</div>
      <form className="chat-form" onSubmit={(event) => { event.preventDefault(); send() }}><input value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Ask about arrays, graphs, complexity…" aria-label="Ask the DSA study bot" /><button className="button button-primary" type="submit" disabled={!draft.trim() || busy} aria-label="Send question"><ArrowUp size={17} /></button></form>
    </section>
  </div>
}
