import { motion } from 'framer-motion'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, delay, ease: 'easeOut' },
})

export default function About() {
  return (
    <section id="about" className="section-padding min-h-screen flex items-center pt-28">
      <div className="max-w-6xl mx-auto w-full">

        <div className="flex flex-col-reverse md:flex-row items-center gap-12 mb-20">

          <div className="flex-1">
            <motion.div {...fadeUp(0)}>
              <span style={{ color: 'var(--accent)' }} className="font-mono text-sm tracking-widest uppercase">
                Web Developer
              </span>
            </motion.div>

            <motion.h1 {...fadeUp(0.1)} className="leading-tight mt-2 mb-4" style={{ color: 'var(--ink)' }}>
              <span className="block text-2xl md:text-2xl font-mono text-sm tracking-widest" style={{ color: 'var(--muted)' }}>
                I am
              </span>
              <span className="block text-5xl md:text-7xl font-extrabold tracking-tight" style={{ color: 'var(--ink)' }}>
                Md Jillur Rahman<span style={{ color: 'var(--accent)' }}>.</span>
              </span>
            </motion.h1>

            {/* Engaging bio based on your journey */}
            <motion.p {...fadeUp(0.2)} className="text-lg max-w-xl leading-relaxed" style={{ color: 'var(--muted)' }}>
              I began my web development journey in 2023, specializing in building 
              robust applications and digital products. I focus on creating 
              meaningful impact through technology, combining technical precision with 
              strategic thinking to deliver exceptional results.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="flex-shrink-0"
          >
            <div className="relative w-52 h-52 md:w-64 md:h-64">
              <div
                className="absolute -inset-3 border-2 rounded-2xl rotate-3"
                style={{ borderColor: 'rgba(212,98,42,0.3)' }}
              />
              <img
                src="image/my_image3.jpeg" 
                alt="Md Jillur Rahman"
                className="relative w-full h-full object-cover rounded-2xl shadow-2xl"
              />
            </div>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Education Card */}
          <motion.div {...fadeUp(0.1)} className="card p-8">
            <div className="accent-line" />
            <h2 className="text-2xl font-bold mb-6" style={{ color: 'var(--ink)' }}>Education</h2>
            {[
              { level: 'Secondary School', name: 'Sylhet Govt. Pilot High School', year: '2018' },
              { level: 'Higher Secondary', name: 'Sylhet Government College', year: '2020' },
              { level: 'B.Sc in CSE', name: 'Metropolitan University', year: '2020 – Present' },
            ].map(({ level, name, year }) => (
              <div key={level} className="flex items-start gap-4 mb-5 last:mb-0">
                <span className="mt-1 w-2 h-2 rounded-full flex-shrink-0" style={{ background: 'var(--accent)' }} />
                <div>
                  <p className="font-mono text-xs tracking-widest uppercase" style={{ color: 'var(--muted)' }}>{level}</p>
                  <p className="font-semibold" style={{ color: 'var(--ink)' }}>{name}</p>
                  <p className="text-sm" style={{ color: 'var(--muted)' }}>{year}</p>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Awards Card
          <motion.div {...fadeUp(0.2)} className="card p-8">
            <div className="accent-line" />
            <h2 className="text-2xl font-bold mb-6" style={{ color: 'var(--ink)' }}>Achievements</h2>
            {[
              { rank: '🥈 2nd Place', event: 'MU_CSE_FEST_2023', description: 'Intra‑University Programming Contest' },
              { rank: '🏅 7th Place', event: 'IMUPC 2025', description: 'Intra Metropolitan University Contest' },
              { rank: '🏅 11th Place', event: 'MU_IUPC_2024', description: 'Inter University Programming Contest' },
            ].map(({ rank, event, description }) => (
              <div
                key={event}
                className="mb-6 last:mb-0 p-4 rounded-xl"
                style={{
                  background: 'rgba(212,98,42,0.07)',
                  border: '1px solid rgba(212,98,42,0.2)',
                }}
              >
                <p className="font-mono text-xs tracking-widest uppercase mb-1" style={{ color: 'var(--muted)' }}>{rank}</p>
                <p className="font-bold text-xl" style={{ color: 'var(--accent)' }}>{event}</p>
                <p className="text-sm mt-1" style={{ color: 'var(--muted)' }}>{description}</p>
              </div>
            ))}
          </motion.div> */}
        </div>
      </div>
    </section>
  )
}