import { useState } from 'react'
import { Activity, BookOpen, Code2, GitCompareArrows, GraduationCap, Info, LibraryBig, Menu, MessageCircleQuestion, Moon, Sun, X } from 'lucide-react'

const links = [
  ['dashboard', 'Dashboard', Activity], ['visualizer', 'Algorithms', Activity],
  ['compare', 'Compare', GitCompareArrows], ['learn', 'Learn', BookOpen],
  ['practice', 'Practice 100', LibraryBig], ['tutor', 'Ask bot', MessageCircleQuestion],
  ['compiler', 'Compiler', Code2], ['challenges', 'Challenges', GraduationCap], ['about', 'About', Info],
]

export default function Navbar({ page, onNavigate, theme, onTheme }) {
  const [open, setOpen] = useState(false)
  const navigate = (id) => { onNavigate(id); setOpen(false) }
  return <header className="navbar">
    <button className="brand" onClick={() => navigate('dashboard')} aria-label="Sortify home"><span className="brand-mark"><Activity size={18} /></span><span>SORTI<span>FY</span></span><i>ALGORITHM LAB</i></button>
    <nav id="main-navigation" className={open ? 'nav-links is-open' : 'nav-links'} aria-label="Main navigation">
      {links.map(([id, label, Icon]) => <button key={id} onClick={() => navigate(id)} className={page === id ? 'active' : ''}><Icon size={15} />{label}</button>)}
    </nav>
    <div className="nav-right"><span className="online-indicator"><i /> All systems ready</span><button className="theme-toggle" onClick={onTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}>{theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}</button><button className="mobile-menu" onClick={() => setOpen(!open)} aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="main-navigation">{open ? <X size={20} /> : <Menu size={20} />}</button></div>
  </header>
}
