import { useEffect, useRef, useState } from 'react'
import { ArrowUp, Bot, BookOpen, MessageCircleQuestion, Sparkles, X } from 'lucide-react'
import { searchTutor } from '../utils/tutorSearch.js'

const suggestions = ['Explain binary search', 'What is a stable sort?', 'How does BFS work?']

export default function ChatWidget({ page, onNavigate }) {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([
    { role: 'bot', text: 'Hi! Ask me about sorting, data structures, or Big O. I search Sortify’s local study notes.' },
  ])
  const [draft, setDraft] = useState('')
  const [busy, setBusy] = useState(false)
  const inputRef = useRef(null)
  const endRef = useRef(null)

  useEffect(() => {
    if (open) inputRef.current?.focus()
  }, [open])

  useEffect(() => {
    setOpen(false)
  }, [page])

  useEffect(() => {
    if (open) endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [messages, busy, open])

  useEffect(() => {
    if (!open) return undefined
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [open])

  const send = (text = draft) => {
    const question = text.trim()
    if (!question || busy) return
    setDraft('')
    setMessages((current) => [...current, { role: 'user', text: question }])
    setBusy(true)
    window.setTimeout(() => {
      setMessages((current) => [...current, { role: 'bot', text: searchTutor(question).text }])
      setBusy(false)
    }, 120)
  }

  return <div className="chat-widget">
    {open && <section className="chat-widget-panel" role="dialog" aria-modal="false" aria-labelledby="chat-widget-title">
      <header className="chat-widget-header">
        <span className="chat-widget-avatar"><Bot size={19} /></span>
        <div><strong id="chat-widget-title">Sortify study buddy</strong><span><i /> Offline DSA question bank</span></div>
        <button className="chat-widget-close" onClick={() => setOpen(false)} aria-label="Close chat"><X size={17} /></button>
      </header>
      <div className="chat-widget-note"><Sparkles size={14} /><span>Answers come from local curated notes and the 100-question practice guide.</span></div>
      <div className="chat-widget-messages" aria-live="polite">
        {messages.map((message, index) => <div className={`chat-widget-message ${message.role}`} key={`${index}-${message.role}`}>
          <span className="chat-widget-message-icon">{message.role === 'bot' ? <Bot size={13} /> : 'YOU'}</span>
          <p>{message.text}</p>
        </div>)}
        {busy && <div className="chat-widget-message bot"><span className="chat-widget-message-icon"><Bot size={13} /></span><p className="chat-widget-typing"><i /><i /><i /></p></div>}
        <div ref={endRef} />
      </div>
      <div className="chat-widget-suggestions">{suggestions.map((suggestion) => <button key={suggestion} onClick={() => send(suggestion)} disabled={busy}>{suggestion}</button>)}</div>
      <form className="chat-widget-form" onSubmit={(event) => { event.preventDefault(); send() }}>
        <input ref={inputRef} value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Ask a DSA question…" aria-label="Ask the DSA study bot" />
        <button className="button button-primary" type="submit" disabled={!draft.trim() || busy} aria-label="Send question"><ArrowUp size={17} /></button>
      </form>
      <button className="chat-widget-full-link" onClick={() => { setOpen(false); onNavigate('tutor') }}><BookOpen size={13} /> Open full study buddy</button>
    </section>}
    <button className={`bot-fab ${open ? 'is-open' : ''}`} aria-label={open ? 'Close DSA study chat' : 'Open DSA study chat'} aria-expanded={open} title={open ? 'Close chat' : 'Ask the DSA study bot'} onClick={() => setOpen((current) => !current)}>
      {open ? <X size={20} /> : <MessageCircleQuestion size={20} />}
      <span>{open ? 'Close' : 'Ask Sortify'}</span>
    </button>
  </div>
}
