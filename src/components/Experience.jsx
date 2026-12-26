import { motion } from 'framer-motion'
import { GraduationCap, Award } from 'lucide-react'
import { EDUCATION_TIMELINE } from '../data/portfolioData'

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="text-center"
        >
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-cyan-400">
            05 / Education & Training
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Academic <span className="text-gradient">Foundation.</span>
          </h2>
        </motion.div>

        <div className="relative mt-16 space-y-6">
          {/* Vertical timeline spine */}
          <div className="pointer-events-none absolute bottom-4 left-6 top-4 w-px bg-gradient-to-b from-cyan-400/50 via-blue-500/40 to-violet-500/40 sm:left-8" />

          {EDUCATION_TIMELINE.map((item, idx) => {
            const Icon = item.type === 'Education' ? GraduationCap : Award
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: idx * 0.1 }}
                className="relative pl-16 sm:pl-20"
              >
                <div
                  className="absolute left-2 top-6 flex h-9 w-9 items-center justify-center rounded-full border bg-[#0c0e16] sm:left-4"
                  style={{
                    borderColor: `${item.accent}80`,
                    color: item.accent,
                    boxShadow: `0 0 18px ${item.accent}33`,
                  }}
                >
                  <Icon className="h-4 w-4" />
                </div>

                <div className="glass rounded-3xl p-6 sm:p-7">
                  <span
                    className="font-mono text-[11px] uppercase tracking-[0.2em]"
                    style={{ color: item.accent }}
                  >
                    {item.type}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-bold text-white sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-slate-300">{item.institution}</p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
