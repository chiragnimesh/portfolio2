import { useEffect } from 'react'
import MatrixRain from './components/MatrixRain'
import Scene3D from './components/Scene3D'
import Navbar from './components/Navbar'
import Hero from './sections/Hero'
import About from './sections/About'
import Experience from './sections/Experience'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import Achievements from './sections/Achievements'
import Contact from './sections/Contact'

export default function App() {
  useEffect(() => {
    // Intersection Observer for scroll-reveal animations
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    )

    document.querySelectorAll('.section').forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <>
      <MatrixRain />
      <Scene3D />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Achievements />
        <Contact />
      </main>
      <footer className="footer">
        <p className="footer-text">
          <span style={{ color: 'var(--green)' }}>&lt;</span>
          Built with caffeine & code by Chirag
          <span style={{ color: 'var(--green)' }}>/&gt;</span>
          {' · '}
          <span style={{ color: 'var(--text-muted)' }}>© {new Date().getFullYear()}</span>
        </p>
      </footer>
    </>
  )
}
