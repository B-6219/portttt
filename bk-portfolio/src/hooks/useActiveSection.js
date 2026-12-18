import { useEffect, useState } from 'react'

export function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0])
  useEffect(() => {
    const obs = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    )
    const watch = () => ids.forEach((id) => { const el = document.getElementById(id); if (el) obs.observe(el) })
    watch()
    const t = setTimeout(watch, 800) // catch lazy-loaded sections
    return () => { clearTimeout(t); obs.disconnect() }
  }, [ids])
  return active
}
