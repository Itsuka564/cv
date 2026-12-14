import { useEffect, useState } from 'react'
import { MotionConfig } from 'framer-motion'

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Contact from './components/Contact'
import Footer from './components/Footer'
import LoadingScreen from './components/LoadingScreen'
import PageTransition from './components/PageTransition'
import SoundControl from './components/SoundControl'
import { NAV_ITEMS } from './data/portfolioData'

function App() {
  const [activeSection, setActiveSection] = useState('home')
  const [transition, setTransition] = useState({
    key: 0,
    label: 'HOME',
  })

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      Boolean,
    )
    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id)
        }
      },
      {
        rootMargin: '-25% 0px -45% 0px',
        threshold: [0.1, 0.25, 0.5],
      },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const handleNavigate = (label) => {
    setTransition((prev) => ({
      key: prev.key + 1,
      label: label.toUpperCase(),
    }))
  }

  return (
    <MotionConfig reducedMotion="user">
      <LoadingScreen />

      <PageTransition
        key={transition.key}
        trigger={transition.key}
        label={transition.label}
      />

      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>

      <Footer />

      <SoundControl />
    </MotionConfig>
  )
}

export default App
