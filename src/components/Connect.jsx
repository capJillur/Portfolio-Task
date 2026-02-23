
import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, Instagram, Facebook } from 'lucide-react' // official brand-adjacent icons from Lucide
import { fadeUp } from '../utils/animations'


const SOCIALS = [
  { name: 'GitHub',    href: 'https://github.com/capJillur',                                        icon: Github,    hoverBg: '#24292e', hoverColor: '#fff' }, // GitHub dark grey brand
  { name: 'LinkedIn',  href: 'https://www.linkedin.com/in/Md Jillur Rahman-muhammad-hasan-421ba9282/',         icon: Linkedin,  hoverBg: '#0A66C2', hoverColor: '#fff' }, // LinkedIn official blue
  { name: 'Gmail',     href: 'https://mail.google.com/mail/?view=cm&to=zillursakib251@gmail.com',    icon: Mail,      hoverBg: '#EA4335', hoverColor: '#fff' }, // Gmail red; ?view=cm opens compose window pre-filled with To address
  { name: 'Instagram', href: 'https://www.instagram.com/zr_sakib/',                                icon: Instagram, hoverBg: '#E1306C', hoverColor: '#fff' }, // Instagram pink/magenta brand
  { name: 'Facebook',  href: 'https://www.facebook.com/zillurrahman.sakib.29/',                        icon: Facebook,  hoverBg: '#1877F2', hoverColor: '#fff' }, // Facebook blue brand
]


function SocialButton({ social, delay }) {
  const Icon = social.icon 

  return (
    
    <motion.a
      {...fadeUp(delay)}
      href={social.href}
      
      target={social.href.startsWith('mailto') ? '_self' : '_blank'}
      rel="noopener noreferrer" 
      whileHover={{ y: -4 }}   
      className="flex flex-col items-center gap-3 p-6 rounded-2xl transition-all duration-200 cursor-pointer"
      style={{
        background:  'var(--card)',                       
        border:      '2px solid rgba(128,128,128,0.2)',   // subtle grey border defines card edge
        color:       'var(--ink)',                        // default icon/text colour
      }}
      // Hover: swap in platform brand colours for all three style properties simultaneously
      onMouseEnter={e => {
        e.currentTarget.style.background  = social.hoverBg    // fill card with brand colour
        e.currentTarget.style.color       = social.hoverColor // switch icon + text to white
        e.currentTarget.style.borderColor = social.hoverBg    // match border to background so it disappears visually
      }}
      // Leave: restore all three properties to their default card styles
      onMouseLeave={e => {
        e.currentTarget.style.background  = 'var(--card)'
        e.currentTarget.style.color       = 'var(--ink)'
        e.currentTarget.style.borderColor = 'rgba(128,128,128,0.2)'
      }}
    >
      <Icon size={28} /> {/* platform icon — size 28px is large enough to be recognisable at a glance */}
      {/* Platform name in tiny mono uppercase — secondary to the icon */}
      <span className="font-mono text-xs tracking-widest uppercase">{social.name}</span>
    </motion.a>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// Connect  |  Default export
// ─────────────────────────────────────────────────────────────────────────────
export default function Connect() {
  return (
    // id="connect" required for IntersectionObserver active-section tracking in App.jsx
    <section id="connect" className="section-padding">
      <div className="max-w-6xl mx-auto">

        {/* Section header */}
        <motion.div {...fadeUp(0)}>
          <div className="accent-line" />
          <p className="section-subtitle">Get in touch</p>
          <h2 className="section-title">Connect</h2>
          <p className="text-lg max-w-lg mb-12 leading-relaxed" style={{ color: 'var(--muted)' }}>
            Whether it's a project collaboration, or just a hello my inbox is always open.
          </p>
        </motion.div>

        {/* ── Social icon grid ─────────────────────────────────────────────── */}
        {/* Responsive column count: 2 → 3 → 5 as screen widens
            5 platforms × 1 per column = full row on md+ with no leftover gap */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {SOCIALS.map((social, i) => (
            // i * 0.07s stagger: 5 cards spread across 0–0.28s for a smooth cascade
            <SocialButton key={social.name} social={social} delay={i * 0.07} />
          ))}
        </div>

        {/* ── Direct email CTA ─────────────────────────────────────────────── */}
        {/* Secondary call-to-action for visitors who prefer email over social media */}
        <motion.div {...fadeUp(0.4)} className="mt-16 text-center"> {/* 0.4s delay: loads after all social cards finish animating in */}
          <p className="text-lg mb-4" style={{ color: 'var(--muted)' }}>Prefer direct contact?</p>

          {/* Large pill button — more prominent than the icon cards above */}
          {/* Background switches from dark ink → accent orange on hover */}
          <a
            href="https://mail.google.com/mail/?view=cm&to=zillursakib251@gmail.com" 
            className="inline-flex items-center gap-2 font-semibold px-8 py-4 rounded-2xl text-lg shadow-lg transition-all duration-200"
            style={{ background: 'var(--ink)', color: 'var(--cream)' }} // dark background, cream text — inverted from main palette
            onMouseEnter={e => e.currentTarget.style.background = 'var(--accent)'} // switch to orange on hover
            onMouseLeave={e => e.currentTarget.style.background = 'var(--ink)'}    // restore dark on leave
          >
            <Mail size={20} /> {/* mail icon reinforces that this is an email action */}
            zillursakib251@gmail.com {/* email address displayed as the button label — doubles as clear CTA text */}
          </a>
        </motion.div>
      </div>
    </section>
  )
}
