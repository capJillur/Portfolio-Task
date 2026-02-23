// ─────────────────────────────────────────────────────────────────────────────
// App.jsx  |  ROOT COMPONENT — JILLUR RAHMAN PORTFOLIO
// ─────────────────────────────────────────────────────────────────────────────

import { useEffect, useState } from 'react'
import { Routes, Route } from 'react-router-dom'

// Section component imports
import Navbar      from './components/Navbar'
import About       from './components/About'
import Projects    from './components/Projects'
import Skills      from './components/Skills'
import Experience  from './components/Experience'
import Connect     from './components/Connect'
import Footer      from './components/Footer'

// Section IDs updated to match your developer profile sections
const SECTIONS = ['about', 'projects', 'skills', 'experience', 'connect']

// ─────────────────────────────────────────────────────────────────────────────
// Portfolio Component
// ─────────────────────────────────────────────────────────────────────────────
function Portfolio() {
  const [activeSection, setActiveSection] = useState('about')
  const [darkMode, setDarkMode] = useState(false)

  // Dark Mode Theme Handler
  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode)
  }, [darkMode])

  // IntersectionObserver: Tracks which section is currently on screen to update Navbar
  useEffect(() => {
    const observers = []

    SECTIONS.forEach((id) => {
      const el = document.getElementById(id)
      if (!el) return

      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id)
        },
        { threshold: 0.35 }
      )

      obs.observe(el)
      observers.push(obs)
    })

    return () => observers.forEach((o) => o.disconnect())
  }, [])

  return (
    <div className="min-h-screen">
      {/* Navbar with logic for active highlighting and theme toggle */}
      <Navbar 
        activeSection={activeSection} 
        sections={SECTIONS} 
        darkMode={darkMode} 
        setDarkMode={setDarkMode} 
      />

      <main>
        {/* Main Sections */}
        <About />

       
        {/* <section className="section-padding bg-ink/5 dark:bg-white/5">
          <div className="max-w-6xl mx-auto text-center">
            <div className="accent-line mx-auto" />
            <p className="section-subtitle">Real-time Activity</p>
            <h2 className="section-title mb-10">GitHub Contributions</h2>
            
            <div className="flex flex-col lg:flex-row gap-6 justify-center items-center">
              <img 
                src="https://github-readme-stats.vercel.app/api?username=capJillur&show_icons=true&theme=radical&hide_border=true" 
                alt="GitHub Stats" 
                className="w-full max-w-md rounded-xl shadow-lg"
              />
              <img 
                src="https://github-readme-stats.vercel.app/api/top-langs/?username=capJillur&layout=compact&theme=radical&hide_border=true" 
                alt="Top Languages" 
                className="w-full max-w-md rounded-xl shadow-lg"
              />
            </div>
          </div>
        </section> */}

        <Projects />
        <Skills />
        <Experience />
        <Connect />
      </main>

      <Footer />
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// App Main Router
// ─────────────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    
    <Routes>
      <Route path="/" element={<Portfolio />} />
      {/* Blog route placeholder - matching your friend's structure */}
      <Route path="/blog" element={<div className="p-20 text-center"><h1>Blog Coming Soon</h1><a href="/">Go Back</a></div>} />
    </Routes>
  )
}