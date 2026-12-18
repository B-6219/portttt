const ITEMS = [
  ['Developer Status', 'Available for Opportunities'], ['Primary Stack', 'React / JavaScript'], ['Environment', 'Linux'],
  ['Current Focus', 'Software Development'], ['Location', 'Kenya'], ['Market Interest', 'Forex / Stocks / Crypto'],
]
export default function SystemStatus() {
  return (
    <div className="wrap pb-5">
      <div className="grid grid-cols-[repeat(auto-fit,minmax(170px,1fr))] gap-4">
        {ITEMS.map(([k, v], i) => (
          <div key={k} className="card p-3.5 font-mono">
            <div className="text-xs text-muted">{i === 0 && <span className="dot mr-1.5" />}{k}</div>
            <div className="mt-1 text-sm">{v}</div>
          </div>
        ))}
      </div>
      <p className="mt-2 font-mono text-[11px] text-muted">Static profile indicators, not live system monitoring.</p>
    </div>
  )
}
