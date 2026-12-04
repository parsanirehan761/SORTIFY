export default function Footer({ onNavigate }) {
  return <footer className="footer"><div><span className="footer-mark">SORTIFY</span><span>Built by Rehan Parsani.</span></div><span>Understand the algorithm, one step at a time.</span><button onClick={() => onNavigate('about')}>About Sortify <span>↗</span></button></footer>
}
