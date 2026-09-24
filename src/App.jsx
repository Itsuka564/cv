import { useState } from 'react'

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'
import LoadingScreen from './components/LoadingScreen'
import PageTransition from './components/PageTransition'
import SoundControl from './components/SoundControl'

function App() {
const [transition, setTransition] = useState({
key: 0,
label: 'HOME',
})

const handleNavigate = (label) => {
setTransition((prev) => ({
key: prev.key + 1,
label: label.toUpperCase(),
}))
}

return (
<> <LoadingScreen />


  <PageTransition
    key={transition.key}
    trigger={transition.key}
    label={transition.label}
  />

  <Navbar onNavigate={handleNavigate} />

  <Hero />
  <About />
  <Skills />
  <Experience />
  <Projects />
  <Contact />
  <Footer />

  <SoundControl />
</>


)
}

export default App
