import { Github, Linkedin, ArrowUp } from 'lucide-react'
import { CONTACT } from '../data/config'

export default function Footer() {
  return (
    <footer className="border-t border-line py-7 font-mono text-[13px] text-muted">
      <div className="wrap flex flex-wrap items-center justify-between gap-3">
        <div><div>© 2026 Brian Kamau. All rights reserved.</div><div>Designed &amp; Built with React.js and Tailwind CSS.</div></div>
        <div className="flex items-center gap-4">
          <a href={CONTACT.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github size={18} /></a>
          <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a>
          <button className="tab inline-flex items-center gap-1" onClick={() => window.scrollTo({ top: 0 })}><ArrowUp size={14} />Top</button>
        </div>
      </div>
    </footer>
  )
}
