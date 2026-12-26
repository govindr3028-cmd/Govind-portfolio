import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDownRight, Download, MapPin } from 'lucide-react'
import HeroScene from './HeroScene'
import MagneticButton from './MagneticButton'
import { PERSONAL_INFO } from '../data/portfolioData'

export default function Hero({ onResumeClick }) {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  const scrollToProjects = () => {
    const el = document.getElementById('projects')
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section
      id="home"
      className="relative flex min-h-screen w-full items-center overflow-hidden pt-28 pb-20 lg:pt-24"
    >
      {/* Subtle architectural background layers */}
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern bg-[size:64px_64px] opacity-40" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[720px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-radial-glow blur-3xl" />

      {/* Interactive 3D centerpiece */}
      <HeroScene isMobile={isMobile} />

      {/* Foreground gradient vignette for crisp text readability */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#07080d]/95 via-[#07080d]/60 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#07080d] to-transparent" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          {/* Status badge */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 backdrop-blur-md"
          >
            <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_10px_#22d3ee]" />
            <span className="font-mono text-xs tracking-wide text-slate-300">
              {PERSONAL_INFO.name} — {PERSONAL_INFO.location}
            </span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-4xl font-bold leading-[1.03] tracking-tight text-white sm:text-6xl lg:text-7xl"
          >
            BUILDING DIGITAL
            <br />
            <span className="text-gradient">EXPERIENCES</span> THAT
            <br />
            MAKE AN IMPACT.
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 font-mono text-sm uppercase tracking-[0.2em] text-cyan-300/90 sm:text-base"
          >
            {PERSONAL_INFO.role}
          </motion.p>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg"
          >
            Turning innovative ideas into powerful digital experiences through modern web
            technologies and creative problem-solving.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              onClick={scrollToProjects}
              className="group rounded-full bg-gradient-to-r from-cyan-500 via-blue-500 to-violet-600 px-7 py-3.5 text-sm font-semibold text-white shadow-[0_10px_30px_rgba(59,130,246,0.3)] transition-all hover:shadow-[0_14px_40px_rgba(34,211,238,0.4)]"
            >
              <span>Explore My Work</span>
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </MagneticButton>

            {PERSONAL_INFO.resumeUrl ? (
              <MagneticButton
                href={PERSONAL_INFO.resumeUrl}
                download
                className="rounded-full border border-white/15 bg-white/[0.04] px-7 py-3.5 text-sm font-medium text-slate-200 backdrop-blur-md transition-colors hover:border-cyan-400/50 hover:bg-white/[0.08] hover:text-white"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </MagneticButton>
            ) : (
              <MagneticButton
                onClick={onResumeClick}
                className="rounded-full border border-white/15 bg-white/[0.04] px-7 py-3.5 text-sm font-medium text-slate-200 backdrop-blur-md transition-colors hover:border-cyan-400/50 hover:bg-white/[0.08] hover:text-white"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </MagneticButton>
            )}
          </motion.div>

          {/* Subtle location meta */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.55 }}
            className="mt-10 flex items-center gap-2 text-xs text-slate-500"
          >
            <MapPin className="h-3.5 w-3.5 text-cyan-400/70" />
            <span>Based in {PERSONAL_INFO.location}</span>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        onClick={(e) => {
          e.preventDefault()
          const el = document.getElementById('about')
          if (el) el.scrollIntoView({ behavior: 'smooth' })
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.8 }}
        aria-label="Scroll to About section"
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-[10px] font-mono uppercase tracking-[0.25em] text-slate-500 transition-colors hover:text-cyan-300"
      >
        <span>Scroll</span>
        <span className="flex h-8 w-5 items-start justify-center rounded-full border border-white/20 p-1">
          <motion.span
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
            className="h-1.5 w-1 rounded-full bg-cyan-400"
          />
        </span>
      </motion.a>
    </section>
  )
}
