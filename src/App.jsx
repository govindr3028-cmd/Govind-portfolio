import { useEffect, useState } from 'react'
import { MotionConfig, AnimatePresence, motion } from 'framer-motion'
import Lenis from 'lenis'
import { Info, X } from 'lucide-react'
import CustomCursor from './components/CustomCursor'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Process from './components/Process'
import Experience from './components/Experience'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  const [resumeNoticeOpen, setResumeNoticeOpen] = useState(false)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })

    let rafId
    const raf = (time) => {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
    }
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen w-full overflow-x-hidden bg-[#07080d] text-slate-100">
        {/* Subtle film grain overlay */}
        <div className="bg-noise pointer-events-none fixed inset-0 z-[60]" aria-hidden="true" />

        <CustomCursor />
        <Navbar onResumeClick={() => setResumeNoticeOpen(true)} />

        <main>
          <Hero onResumeClick={() => setResumeNoticeOpen(true)} />
          <About />
          <Skills />
          <Projects />
          <Process />
          <Experience />
          <Contact />
        </main>

        <Footer />

        {/* Honest Resume Notice Modal when PDF path is not configured */}
        <AnimatePresence>
          {resumeNoticeOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setResumeNoticeOpen(false)}
              className="fixed inset-0 z-[95] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
              role="dialog"
              aria-modal="true"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.94, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: 12 }}
                onClick={(e) => e.stopPropagation()}
                className="glass-strong relative w-full max-w-md rounded-3xl p-6"
              >
                <button
                  type="button"
                  onClick={() => setResumeNoticeOpen(false)}
                  aria-label="Close notice"
                  className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
                <div className="flex items-center gap-2.5 text-cyan-300">
                  <Info className="h-5 w-5" />
                  <h3 className="font-display text-lg font-semibold text-white">
                    Resume Link Not Configured
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">
                  Add your resume PDF inside the <code className="text-cyan-300">public/</code>{' '}
                  folder and set <code className="text-cyan-300">resumeUrl</code> inside{' '}
                  <code className="text-cyan-300">src/data/portfolioData.js</code> to enable direct
                  downloads.
                </p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  )
}
