import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import UnitSection from './components/UnitSection'
import ProjectGrid from './components/ProjectGrid'
import ProjectGallery from './components/ProjectGallery'
import StudentReflections from './components/StudentReflections'
import OhmsLawCalculator from './components/OhmsLawCalculator'
import Resources from './components/Resources'
import Footer from './components/Footer'
import { units } from './data/curriculum'

export default function App() {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll('[data-reveal]'))

    if (elements.length === 0) return undefined

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduceMotion) {
      elements.forEach((element) => element.classList.add('is-visible'))
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.16, rootMargin: '0px 0px -80px 0px' },
    )

    elements.forEach((element) => observer.observe(element))

    return () => observer.disconnect()
  }, [])

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar />
      <main>
        <Hero />
        {units.map((unit) => (
          <UnitSection key={unit.id} unit={unit} />
        ))}
        <ProjectGrid />
        <ProjectGallery />
        <StudentReflections />
        <OhmsLawCalculator />
        <Resources />
      </main>
      <Footer />
    </div>
  )
}