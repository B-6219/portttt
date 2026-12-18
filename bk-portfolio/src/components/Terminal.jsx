import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { CONTACT } from '../data/config'

// Simulated terminal: predefined responses only, no shell access.
const OUTPUT = {
  whoami: 'brian',
  'cat profile.txt': 'NAME: Brian Kamau\nROLE: Software Developer\nINTERESTS: Technology | Cybersecurity | Business | Financial Markets\nSTATUS: Building the Future',
  'ls skills/': 'frontend  backend  databases  tools  cybersecurity',
  './initialize_career.sh': '[ok] loading skills...\n[ok] mounting projects...\n[ok] career initialised. Welcome.',
  about: 'Brian Kamau: software developer based in Kenya.\nInterests: technology, cybersecurity, business, financial markets.',
  skills: 'frontend/   HTML5 CSS3 JavaScript React Tailwind\nbackend/    Node Express Python Flask REST\ndatabases/  MongoDB PostgreSQL SQLite Convex\ntools/      Git GitHub Linux Kali\nsecurity/   networking, web security basics',
  projects: '1. Keynan Optical Hospital (MERN)\n2. Alhusain Motors (ecommerce)\n3. Inventory Management System (Python)\n4. Personal Knowledge Manager\n5. Social Media Application\n6. WiFi M-Pesa Payment System',
  contact: `email:    ${CONTACT.email}\ngithub:   ${CONTACT.github}\nlinkedin: ${CONTACT.linkedin}`,
  help: 'Commands: help, about, skills, projects, contact, whoami, clear\nSimulated terminal. No real shell access.',
}
const BOOT = ['whoami', 'cat profile.txt', 'ls skills/', './initialize_career.sh']

export default function Terminal() {
  const [lines, setLines] = useState([])
  const [value, setValue] = useState('')
  const box = useRef(null)
  const input = useRef(null)
  const booted = useRef(false)
  const reduce = useReducedMotion()

  const run = (cmd) => {
    const c = cmd.trim()
    if (!c) return
    if (c === 'clear') return setLines([])
    setLines((l) => [...l, { cmd: c }, { out: OUTPUT[c] ?? `command not found: ${c}. Type 'help'.` }])
  }

  useEffect(() => {
    if (booted.current) return
    booted.current = true
    if (reduce) return BOOT.forEach(run)
    BOOT.forEach((c, i) => setTimeout(() => run(c), 600 + i * 1100))
  }, [reduce])

  useEffect(() => { if (box.current) box.current.scrollTop = box.current.scrollHeight }, [lines])

  return (
    <div className="min-w-0 overflow-hidden rounded-lg border border-line bg-[#030603] font-mono shadow-[0_0_40px_rgba(57,255,20,0.07)]" onClick={() => input.current?.focus()}>
      <div className="flex items-center gap-1.5 border-b border-line bg-bg2 px-3.5 py-2.5 text-xs text-muted">
        <i className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" /><i className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" /><i className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" />
        <span className="ml-2">brian@kali: ~/portfolio</span>
      </div>
      <div ref={box} role="log" aria-live="polite" className="h-[340px] overflow-y-auto whitespace-pre-wrap break-words p-3.5 text-[13px] leading-relaxed">
        {lines.map((l, i) => l.cmd !== undefined ? (
          <div key={i}><span className="text-neon">┌──(brian㉿kali)-[~/portfolio]</span>{'\n'}<span className="text-neon">└─$</span> {l.cmd}</div>
        ) : <div key={i} className="mb-1.5">{l.out}</div>)}
        <form className="flex items-center gap-2" onSubmit={(e) => { e.preventDefault(); run(value); setValue('') }}>
          <span className="text-neon">$</span>
          <input ref={input} value={value} onChange={(e) => setValue(e.target.value)} aria-label="Terminal input" placeholder="type 'help'"
            autoCapitalize="off" autoComplete="off" spellCheck="false" className="min-w-0 flex-1 bg-transparent text-ink outline-none" />
        </form>
      </div>
    </div>
  )
}
