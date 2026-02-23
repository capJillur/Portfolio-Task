import { motion } from 'framer-motion'
import { fadeUp } from '../utils/animations'
import { Briefcase, Calendar, MapPin, ExternalLink } from 'lucide-react'

// ── Experience Data ──────────────────────────────────────────────────────────
const EXPERIENCES = [
  {
    company: 'Sitelar',
    role: 'Web Developer',
    period: '2025 — Present',
    location: 'Remote / Sylhet',
    description: 'Specializing in building robust digital products and scalable web solutions. Contributing to the development of high-impact systems using modern full-stack architectures.',
    logo: 'https://github.com/sitelar.png', 
    link: 'https://sitelar.com/' // Updated to official company website
  }
]

function ExperienceCard({ exp, delay }) {
  return (
    <motion.div {...fadeUp(delay)} className="card p-8 group transition-all duration-300 hover:border-accent/30">
      <div className="flex flex-col md:flex-row md:items-start gap-6">
        
        {/* Company Logo Section */}
        <div className="relative flex-shrink-0">
          <div className="absolute -inset-2 bg-accent/10 rounded-2xl scale-0 group-hover:scale-100 transition-transform duration-300" />
          <img 
            src={exp.logo} 
            alt={exp.company} 
            className="relative w-16 h-16 rounded-xl object-cover border border-ink/10"
          />
        </div>

        {/* Content Section */}
        <div className="flex-1">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
            <div>
              <h3 className="text-2xl font-bold tracking-tight" style={{ color: 'var(--ink)' }}>
                {exp.role}
              </h3>
              <a 
                href={exp.link} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-lg font-medium transition-all hover:text-accent inline-flex items-center gap-2"
                style={{ color: 'var(--accent)' }}
              >
                @{exp.company}
                <ExternalLink size={14} className="opacity-50 group-hover:opacity-100 transition-opacity" />
              </a>
            </div>
            
            <div className="flex flex-col gap-1 items-start md:items-end">
              <span className="flex items-center gap-2 font-mono text-sm uppercase tracking-wider" style={{ color: 'var(--muted)' }}>
                <Calendar size={14} /> {exp.period}
              </span>
              <span className="flex items-center gap-2 font-mono text-xs" style={{ color: 'var(--muted)' }}>
                <MapPin size={14} /> {exp.location}
              </span>
            </div>
          </div>

          <p className="text-lg leading-relaxed max-w-3xl" style={{ color: 'var(--muted)' }}>
            {exp.description}
          </p>
        </div>
      </div>
    </motion.div>
  )
}

function SkeletonCard({ delay }) {
  return (
    <motion.div {...fadeUp(delay)} className="card p-8 opacity-60">
      <div className="flex items-start gap-5">
        <div className="w-14 h-14 rounded-xl animate-pulse bg-ink/5" />
        <div className="flex-1 space-y-3">
          <div className="h-5 w-40 rounded-lg animate-pulse bg-ink/5" />
          <div className="h-4 w-56 rounded-lg animate-pulse bg-ink/5" />
          <div className="pt-2 space-y-2">
            <div className="h-3 w-full rounded-lg animate-pulse bg-ink/5" />
            <div className="h-3 w-2/3 rounded-lg animate-pulse bg-ink/5" />
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default function Experience() {
  return (
    <section id="experience" className="section-padding">
      <div className="max-w-6xl mx-auto">
        
        <motion.div {...fadeUp(0)}>
          <div className="accent-line" />
          <p className="section-subtitle">Career Path</p>
          <h2 className="section-title">Experience</h2>
          <p className="text-lg max-w-lg mb-12 leading-relaxed" style={{ color: 'var(--muted)' }}>
            My professional journey is focused on delivering excellence and solving real-world problems through code.
          </p>
        </motion.div>

        <div className="flex flex-col gap-8">
          {EXPERIENCES.map((exp, i) => (
            <ExperienceCard key={i} exp={exp} delay={i * 0.1} />
          ))}

 
          
        </div>

       
      </div>
    </section>
  )
}