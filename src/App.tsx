import { useState } from 'react'
import { About } from './components/About'
import { Certifications } from './components/Certifications'
import { Contact } from './components/Contact'
import { Education } from './components/Education'
import { Experience } from './components/Experience'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Projects } from './components/Projects'
import { Skills } from './components/Skills'

export function App() {
  // Shared, so picking a skill also filters the projects.
  const [technology, setTechnology] = useState<string | null>(null)

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-20 focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:text-ground"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Skills selected={technology} onSelect={setTechnology} />
        <Experience />
        <Projects selected={technology} onSelect={setTechnology} />
        <Education />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
