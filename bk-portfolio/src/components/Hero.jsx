import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Terminal from './Terminal'
import { ROLES } from '../data/config'

function RoleText() {
  const [i, setI] = useState(0)
  useEffect(() => { const t = setInterval(() => setI((x) => (x + 1) % ROLES.length), 2400); return () => clearInterval(t) }, [])
  return (
    <div className="h-8 font-mono text-lg text-mint" aria-live="off">
      <span>&gt; </span>
      <AnimatePresence mode="wait">
        <motion.span key={i} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.25 }} className="inline-block">{ROLES[i]}</motion.span>
      </AnimatePresence>
      <span className="text-neon">_</span>
    </div>
  )
}

export default function Hero() {
  return (
    <section id="home" className="section pt-32">
      <div className="wrap grid items-center gap-9 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <div className="mb-2.5 font-mono text-[13px] text-neon">$ ./hello_world</div>
          <h1 className="mb-3 text-[clamp(2.4rem,7vw,4rem)] font-bold leading-none tracking-tight">BRIAN KAMAU</h1>
          <p className="mb-2 text-muted">Software Developer | Tech Enthusiast | Entrepreneur | Financial Markets Enthusiast</p>
          <RoleText />
          <p className="mb-6 mt-4 max-w-[52ch]">I build digital solutions, explore emerging technologies, study financial markets, and turn innovative ideas into practical products.</p>
          <div className="flex flex-wrap gap-3">
            <a className="btn" href="#projects">Explore My Work</a>
            <a className="btn btn-ghost" href="#contact">Contact Me</a>
          </div>
        </div>
        <Terminal />
      </div>
    </section>
  )
}
