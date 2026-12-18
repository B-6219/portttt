import { useState } from 'react'
import { Github, ExternalLink } from 'lucide-react'
import { CATEGORIES, PROJECTS } from '../data/projects'

function LinkBtn({ href, icon: Icon, label }) {
  if (!href) return <button className="btn btn-ghost" disabled title={`${label} link not added yet`}><Icon size={15} />{label}</button>
  return <a className="btn btn-ghost" href={href} target="_blank" rel="noopener noreferrer"><Icon size={15} />{label}</a>
}

export default function Projects() {
  const [filter, setFilter] = useState('All Projects')
  const list = PROJECTS.filter((p) => filter === 'All Projects' || p.category === filter)
  return (
    <section id="projects" className="section">
      <div className="wrap">
        <h2 className="mb-2 text-4xl font-bold tracking-tight">Projects</h2>
        <p className="mb-8 text-muted">Repository and demo links stay disabled until real URLs are set in <code className="font-mono text-mint">data/projects.js</code>.</p>
        <div className="mb-5 flex flex-wrap gap-2">
          {CATEGORIES.map((c) => <button key={c} className="tab" aria-pressed={filter === c} onClick={() => setFilter(c)}>{c}</button>)}
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-4">
          {list.length ? list.map((p) => (
            <article key={p.name} className="card">
              <div className="mb-3.5 grid h-[120px] place-items-center rounded border border-dashed border-line bg-[repeating-linear-gradient(45deg,transparent_0_10px,rgba(57,255,20,0.04)_10px_20px)] font-mono text-xs text-muted">screenshot placeholder</div>
              <div className="font-mono text-xs text-muted">{p.category}</div>
              <h3 className="mb-2 mt-1 text-lg font-bold">{p.name}</h3>
              <p className="mb-3 text-sm text-muted">{p.description}</p>
              <div className="mb-3.5 flex flex-wrap gap-1.5">{p.tech.map((t) => <span key={t} className="tag">{t}</span>)}</div>
              <div className="flex gap-2"><LinkBtn href={p.repo} icon={Github} label="GitHub" /><LinkBtn href={p.demo} icon={ExternalLink} label="Live demo" /></div>
            </article>
          )) : <p className="font-mono">No projects in this category yet.</p>}
        </div>
      </div>
    </section>
  )
}
