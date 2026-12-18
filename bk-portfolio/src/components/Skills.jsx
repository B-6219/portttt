import { useState } from 'react'
import { SKILLS, LEVELS } from '../data/skills'

export default function Skills() {
  const [cat, setCat] = useState('Frontend')
  return (
    <section id="skills" className="section bg-bg2">
      <div className="wrap">
        <h2 className="mb-2 text-4xl font-bold tracking-tight">Technical skills</h2>
        <p className="mb-8 text-muted">Levels are honest self-assessments, not certifications.</p>
        <div className="mb-5 flex flex-wrap gap-2" role="tablist">
          {Object.keys(SKILLS).map((k) => <button key={k} role="tab" aria-selected={cat === k} className="tab" onClick={() => setCat(k)}>{k}</button>)}
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-4">
          {SKILLS[cat].map(([name, level]) => (
            <div key={cat + name} className="card">
              <div className="mb-2.5 flex justify-between"><span>{name}</span><span className="font-mono text-xs text-neon">{level}</span></div>
              <div className="h-1.5 overflow-hidden rounded bg-neon/10">
                <div className="h-full bg-gradient-to-r from-neon to-mint transition-[width] duration-700" style={{ width: `${LEVELS[level]}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
