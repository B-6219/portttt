import { useState } from 'react'
import { CONTACT } from '../data/config'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const validate = (f) => {
  const e = {}
  if (f.name.trim().length < 2) e.name = 'Enter your name.'
  if (!EMAIL_RE.test(f.email)) e.email = 'Enter a valid email address.'
  if (f.subject.trim().length < 3) e.subject = 'Enter a subject.'
  if (f.message.trim().length < 10) e.message = 'Message needs at least 10 characters.'
  return e
}

export default function Contact() {
  const [f, setF] = useState({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const submit = (ev) => {
    ev.preventDefault()
    const e = validate(f)
    setErrors(e); setSent(false)
    if (Object.keys(e).length) return
    setSent(true)
    // No backend: hand the message to the visitor's email client.
    const body = `${f.message}\n\n${f.name} (${f.email})`
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(f.subject)}&body=${encodeURIComponent(body)}`
  }

  const field = (k, label, area) => {
    const props = { id: `f-${k}`, className: 'field', value: f[k], onChange: (e) => setF({ ...f, [k]: e.target.value }), 'aria-invalid': !!errors[k] }
    return (
      <div className="mb-2.5">
        <label htmlFor={`f-${k}`} className="mb-1 block text-[13px] text-muted">{label}</label>
        {area ? <textarea rows="4" {...props} /> : <input type={k === 'email' ? 'email' : 'text'} {...props} />}
        <div role="alert" className="min-h-[18px] text-xs text-[#ff4d5e]">{errors[k] || ''}</div>
      </div>
    )
  }

  return (
    <section id="contact" className="section">
      <div className="wrap">
        <h2 className="mb-2 font-mono text-4xl font-bold tracking-tight">LET&apos;S BUILD SOMETHING EXTRAORDINARY.</h2>
        <p className="mb-8 text-muted">Contact details are placeholders. Set real ones in <code className="font-mono text-mint">data/config.js</code>.</p>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="card space-y-3 font-mono text-sm">
            <div className="text-neon">$ cat contact.txt</div>
            <p>email: <a href={`mailto:${CONTACT.email}`} className="underline-offset-2 hover:underline">{CONTACT.email}</a></p>
            <p>github: <a href={CONTACT.github} target="_blank" rel="noopener noreferrer" className="hover:underline">{CONTACT.github.replace('https://', '')}</a></p>
            <p>linkedin: <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" className="hover:underline">{CONTACT.linkedin.replace('https://', '')}</a></p>
          </div>
          <form className="card" onSubmit={submit} noValidate>
            {field('name', 'Name')}{field('email', 'Email')}{field('subject', 'Subject')}{field('message', 'Message', true)}
            <button type="submit" className="btn">Send message</button>
            <div aria-live="polite" className="mt-2.5 font-mono text-[13px]">
              {sent && <span className="text-neon">Message ready. Your email app should open to send it.</span>}
              {!sent && Object.keys(errors).length > 0 && <span className="text-[#ff4d5e]">Fix the highlighted fields and try again.</span>}
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
