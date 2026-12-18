import { TrendingUp, TrendingDown } from 'lucide-react'
import { MARKETS, ANALYSIS } from '../data/marketData'
import RiskCalculator from './RiskCalculator'

const sentiment = (c) => (c > 0.3 ? 'Bullish' : c < -0.3 ? 'Bearish' : 'Neutral')

export default function TradingDashboard() {
  return (
    <section id="trading" className="section bg-bg2">
      <div className="wrap">
        <h2 className="mb-2 text-4xl font-bold tracking-tight">Financial markets</h2>
        <p className="mb-8 font-mono text-[13px] text-muted">[SIMULATED DATA] Prices below are samples, not live quotes, and nothing here is trading advice.</p>
        <div className="mb-4 grid grid-cols-[repeat(auto-fit,minmax(160px,1fr))] gap-3">
          {MARKETS.map((m) => {
            const up = m.change >= 0
            const Icon = up ? TrendingUp : TrendingDown
            return (
              <div key={m.symbol} className="card p-3 font-mono">
                <div className="text-xs text-muted">{m.symbol}</div>
                <div className="text-[17px]">{m.price.toLocaleString(undefined, { minimumFractionDigits: m.decimals, maximumFractionDigits: m.decimals })}</div>
                <div className={`flex items-center gap-1 text-xs ${up ? 'text-neon' : 'text-[#ff4d5e]'}`}><Icon size={13} />{up ? '+' : ''}{m.change}% {sentiment(m.change)}</div>
              </div>
            )
          })}
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="card">
            <h3 className="mb-3 font-mono text-[15px] text-neon">analysis_framework</h3>
            <dl className="space-y-2.5 text-sm">
              {ANALYSIS.map(([t, d]) => <div key={t}><dt className="font-bold">{t}</dt><dd className="text-muted">{d}</dd></div>)}
            </dl>
          </div>
          <RiskCalculator />
        </div>
      </div>
    </section>
  )
}
