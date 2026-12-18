import { lazy, Suspense } from 'react'
import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import SystemStatus from './components/SystemStatus'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Footer from './components/Footer'
import { NAV } from './data/config'
import { useActiveSection } from './hooks/useActiveSection'

const TradingDashboard = lazy(() => import('./components/TradingDashboard'))
const Business = lazy(() => import('./components/Business'))
const Focus = lazy(() => import('./components/Focus'))
const Contact = lazy(() => import('./components/Contact'))

const IDS = NAV.map((n) => n.toLowerCase())

export default function App() {
  const active = useActiveSection(IDS)
  return (
    <MotionConfig reducedMotion="user">
      <div className="grid-bg">
        <Navbar active={active} />
        <main>
          <Hero />
          <SystemStatus />
          <About />
          <Skills />
          <Projects />
          <Suspense fallback={<div className="wrap py-20 font-mono text-muted">loading modules...</div>}>
            <TradingDashboard />
            <Business />
            <Focus />
            <Contact />
          </Suspense>
        </main>
        <Footer />
      </div>
    </MotionConfig>
  )
}
