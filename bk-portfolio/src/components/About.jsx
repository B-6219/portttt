const TIMELINE = [
  ['Self-directed learning', 'Web fundamentals: HTML, CSS, JavaScript.'],
  ['Full-stack projects', 'Built MERN, Python and payment-integrated applications.'],
  ['Security studies', 'Linux, networking and ethical hacking fundamentals.'],
  ['Now', 'Deepening React, cloud and market analysis.'],
]
export default function About() {
  return (
    <section id="about" className="section">
      <div className="wrap">
        <h2 className="mb-2 text-4xl font-bold tracking-tight">About</h2>
        <p className="mb-8 max-w-[62ch] text-muted">A technology enthusiast who likes turning problems into working software, and who studies markets and business to understand how products create value.</p>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="card space-y-3">
            <h3 className="font-mono text-[15px] text-neon">profile.txt</h3>
            <p><b>Mindset.</b> Break problems into small testable pieces, then ship.</p>
            <p><b>Entrepreneurial thinking.</b> Every project is a chance to ask who it helps and how it could sustain itself.</p>
            <p><b>Continuous learning.</b> Security, cloud and AI are active study areas.</p>
            <p><b>Ambition.</b> Grow into a well-rounded engineer building secure, useful products.</p>
          </div>
          <div className="card font-mono">
            <h3 className="mb-4 text-[15px] text-neon">timeline.log</h3>
            <ol className="ml-1.5 border-l border-line">
              {TIMELINE.map(([t, d]) => (
                <li key={t} className="relative pb-5 pl-5 before:absolute before:-left-[5px] before:top-2 before:h-[9px] before:w-[9px] before:rounded-full before:bg-neon">
                  <b>{t}</b><br /><span className="text-[13px] text-muted">{d}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
