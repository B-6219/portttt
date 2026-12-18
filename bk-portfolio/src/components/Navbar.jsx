import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { NAV } from '../data/config'

export default function Navbar({ active }) {
  const [open, setOpen] = useState(false)
  return (
    <nav aria-label="Primary" className="fixed inset-x-0 top-0 z-50 border-b border-line bg-bg/80 backdrop-blur-md">
      <div className="wrap flex h-[60px] items-center justify-between gap-3">
        <a href="#home" className="font-mono font-bold text-neon">BK.exe</a>
        <div className={`${open ? 'flex' : 'hidden'} absolute left-0 right-0 top-[60px] flex-col border-b border-line bg-bg2 p-4 lg:static lg:flex lg:flex-row lg:gap-1 lg:border-0 lg:bg-transparent lg:p-0`}>
          {NAV.map((n) => {
            const on = active === n.toLowerCase()
            return (
              <a key={n} href={`#${n.toLowerCase()}`} onClick={() => setOpen(false)} aria-current={on ? 'true' : undefined}
                className={`rounded px-3 py-1.5 text-sm ${on ? 'bg-neon/10 text-neon' : 'text-muted hover:text-ink'}`}>{n}</a>
            )
          })}
        </div>
        <div className="flex items-center gap-3">
          <span className="hidden items-center gap-2 font-mono text-xs text-muted md:flex"><span className="dot" />available</span>
          <a href="#contact" className="btn">Let&apos;s Connect</a>
          <button className="rounded border border-line p-1.5 lg:hidden" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
    </nav>
  )
}
