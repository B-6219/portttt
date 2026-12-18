import { useState } from 'react'

const FIELDS = [['balance', 'Account balance'], ['risk', 'Risk %'], ['entry', 'Entry price'], ['stop', 'Stop-loss'], ['target', 'Take-profit']]

export default function RiskCalculator() {
  const [v, setV] = useState({ balance: '10000', risk: '1', entry: '1.0850', stop: '1.0820', target: '1.0910' })
  const n = (k) => parseFloat(v[k])
  const numeric = FIELDS.every(([k]) => Number.isFinite(n(k))) && n('balance') > 0 && n('risk') > 0
  const long = n('target') > n('entry')
  const valid = numeric && n('entry') !== n('stop') && (long ? n('stop') < n('entry') : n('stop') > n('entry'))
  const dist = Math.abs(n('entry') - n('stop'))
  const reward = Math.abs(n('target') - n('entry'))
  const amount = (n('balance') * n('risk')) / 100

  return (
    <div className="card">
      <h3 className="mb-3 font-mono text-[15px] text-neon">risk_calculator</h3>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(120px,1fr))] gap-3">
        {FIELDS.map(([k, label]) => (
          <div key={k}>
            <label htmlFor={`rc-${k}`} className="mb-1 block text-[13px] text-muted">{label}</label>
            <input id={`rc-${k}`} inputMode="decimal" className="field font-mono" value={v[k]} onChange={(e) => setV({ ...v, [k]: e.target.value })} />
          </div>
        ))}
      </div>
      <div className="mt-4 space-y-0.5 font-mono text-sm" aria-live="polite">
        {valid ? (<>
          <div>Direction: {long ? 'Long' : 'Short'}</div>
          <div>Risk amount: <span className="text-neon">{amount.toFixed(2)}</span></div>
          <div>Stop distance: {dist.toFixed(5)}</div>
          <div>Risk-to-reward: <span className="text-neon">1 : {(reward / dist).toFixed(2)}</span></div>
          <div>Potential reward: {((amount * reward) / dist).toFixed(2)}</div>
        </>) : <div className="text-[#ff4d5e]">Enter valid numbers. The stop must sit on the opposite side of entry from the target.</div>}
      </div>
    </div>
  )
}
