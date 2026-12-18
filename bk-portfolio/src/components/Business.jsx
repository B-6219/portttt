import { IDEAS } from '../data/marketData'

export default function Business() {
  return (
    <section id="business" className="section">
      <div className="wrap">
        <h2 className="mb-2 font-mono text-4xl font-bold tracking-tight">BUILDING BEYOND CODE</h2>
        <p className="mb-8 max-w-[62ch] text-muted">Interested in technology startups, SaaS, digital entrepreneurship, business automation and fintech. These are concepts and experiments, not launched products.</p>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-4">
          {IDEAS.map(([t, d]) => <div key={t} className="card"><h3 className="mb-2 text-lg font-bold">{t}</h3><p className="text-sm text-muted">{d}</p></div>)}
        </div>
      </div>
    </section>
  )
}
