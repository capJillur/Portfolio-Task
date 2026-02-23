import React from 'react';
import { motion } from 'framer-motion'; 
import { fadeUp } from '../utils/animations';
import { Globe, Github } from 'lucide-react'; // Added Github import

// ── Project data ───────────────────────────────────────────────────────────────
const PROJECTS = [
  {
    title: 'Arakan E-Governance System',
    emoji: '🏛️',
    description:
      'A comprehensive E-Governance System (CRVS) designed for digital identity and universal access. Successfully issued 900+ EIDs and processed 500+ birth certificates with a 90% client satisfaction rate.',
    tech: ['React', 'Node.js', 'E-Governance', 'Security'],
    website: 'https://rrs.sitelar.com',
    github: '#', // Add your GitHub link here
    featured: true,
    metrics: ['500+ Birth Certificates', '900+ EID Issued', '90% Satisfaction']
  },
  {
    title: 'Rohingya Education Board',
    emoji: '🎓',
    description:
      'A massive educational platform onboarding 200+ institutions and 50,000+ active students. Features include digital pedagogy certification for 1,500+ educators and 300+ curriculum modules.',
    tech: ['MERN Stack', 'Scalable Arch', 'Education Tech'],
    website: 'https://rebarakan.org',
    github: '#', // Add your GitHub link here
    featured: true,
    metrics: ['50,000+ Students', '200+ Institutions', '1,500+ Educators']
  },
]

function ProjectCard({ project, delay }) {
  return (
    <motion.div {...fadeUp(delay)} className="card p-8 flex flex-col gap-6 group">
      <div className="flex items-start justify-between">
        <div>
          <span className="text-4xl mb-3 block">{project.emoji}</span>
          <h3
            className="text-2xl font-bold transition-all duration-300"
            style={{ color: 'var(--ink)' }}
          >
            {project.title}
          </h3>
        </div>
        {project.featured && (
          <span
            className="font-mono text-[10px] uppercase tracking-widest rounded-full px-3 py-1 h-fit border"
            style={{ color: 'var(--accent)', borderColor: 'rgba(212,98,42,0.35)' }}
          >
            Featured
          </span>
        )}
      </div>

      <p className="leading-relaxed flex-1 text-sm md:text-base" style={{ color: 'var(--muted)' }}>
        {project.description}
      </p>

      {/* Metrics Section */}
      {project.metrics && (
        <div className="grid grid-cols-1 gap-2 border-l-2 border-accent/20 pl-4 my-2">
          {project.metrics.map((metric, idx) => (
            <span key={idx} className="text-sm font-semibold" style={{ color: 'var(--ink)' }}>
              ✓ {metric}
            </span>
          ))}
        </div>
      )}

      <div className="flex flex-wrap gap-2">
        {project.tech.map((t) => (
          <span
            key={t}
            className="font-mono text-[10px] uppercase tracking-wider rounded-md px-2 py-1"
            style={{
              background: 'rgba(128,128,128,0.05)',
              color: 'var(--muted)',
              border: '1px solid rgba(128,128,128,0.15)',
            }}
          >
            {t}
          </span>
        ))}
      </div>

      <div className="flex flex-wrap gap-3 pt-2">
        {project.website && (
          <a
            href={project.website}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-bold text-xs uppercase tracking-widest rounded-xl px-5 py-3 transition-all duration-300 hover:opacity-90"
            style={{ background: 'var(--accent)', color: 'white' }}
          >
            <Globe size={14} /> Website
          </a>
        )}
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-bold text-xs uppercase tracking-widest border-2 rounded-xl px-5 py-3 transition-all duration-300"
            style={{ color: 'var(--ink)', borderColor: 'var(--ink)' }}
            onMouseEnter={e => {
              e.currentTarget.style.background = 'var(--ink)'
              e.currentTarget.style.color = 'var(--cream)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = 'transparent'
              e.currentTarget.style.color = 'var(--ink)'
            }}
          >
            <Github size={14} /> GitHub
          </a>
        )}
      </div>
    </motion.div>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="section-padding">
      <div className="max-w-6xl mx-auto">
        <motion.div {...fadeUp(0)}>
          <div className="accent-line" />
          <p className="section-subtitle">Impactful Engineering</p>
          <h2 className="section-title">Selected Works</h2>
          <p className="text-lg max-w-2xl mb-12 leading-relaxed" style={{ color: 'var(--muted)' }}>
            I specialize in building large-scale systems that solve complex socio-economic challenges, 
            focusing on digital identity and education accessibility at scale.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.title} project={project} delay={i * 0.1} />
          ))}
        </div>
      </div>
    </section>
  )
}