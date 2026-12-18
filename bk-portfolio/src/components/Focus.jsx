import { FOCUS, LEVELS } from '../data/skills'

export default function Focus() {
  return (
    <section className="section bg-bg2" aria-labelledby="focus-h">
      <div className="wrap">
        <h2 id="focus-h" className="mb-2 text-4xl font-bold tracking-tight">Currently exploring</h2>
        <p className="mb-8 text-muted">Where my learning time is going right now.</p>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-4">
          {FOCUS.map(([t, l]) => (
            <div key={t} className="card font-mono">
              <div className="mb-2.5 text-sm">{t}</div>
              <div className="h-1.5 overflow-hidden rounded bg-neon/10"><div className="h-full bg-gradient-to-r from-neon to-mint" style={{ width: `${LEVELS[l]}%` }} /></div>
              <div className="mt-1.5 text-[11px] text-neon">{l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
