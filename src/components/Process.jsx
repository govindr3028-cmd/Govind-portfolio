import { motion } from 'framer-motion'
import { PROCESS_STAGES } from '../data/portfolioData'

export default function Process() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="text-center"
        >
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-cyan-400">
            04 / Development Process
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            How I <span className="text-gradient">Build.</span>
          </h2>
        </motion.div>

        <div className="relative mt-16">
          {/* Animated horizontal connecting line on desktop */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            style={{ originX: 0 }}
            className="pointer-events-none absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-cyan-400/60 via-blue-500/60 to-violet-500/60 lg:block"
          />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {PROCESS_STAGES.map((stage, idx) => (
              <motion.div
                key={stage.step}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.1 }}
                className="relative flex flex-col items-start lg:items-center lg:text-center"
              >
                {/* 3D-styled marker */}
                <div
                  className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-[#0c0e16] font-mono text-sm font-semibold text-white shadow-lg"
                  style={{
                    boxShadow: `0 0 24px ${stage.accent}2e`,
                    borderColor: `${stage.accent}66`,
                  }}
                >
                  {stage.step}
                </div>

                <h3 className="mt-5 font-display text-xl font-semibold text-white">
                  {stage.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {stage.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
