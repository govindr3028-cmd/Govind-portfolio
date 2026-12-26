import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, Github, ExternalLink, X, Layers } from 'lucide-react'
import { PROJECTS } from '../data/portfolioData'

function ProjectCard({ project, onOpenDetails }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({ x: -py * 8, y: px * 8 })
  }

  const handleMouseLeave = () => setTilt({ x: 0, y: 0 })

  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1100px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition:
          tilt.x === 0 && tilt.y === 0
            ? 'transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)'
            : 'transform 0.12s ease-out',
      }}
      className="glass group relative flex flex-col justify-between overflow-hidden rounded-3xl p-6 sm:p-8"
    >
      {/* Subtle accent gradient wash */}
      <div
        className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-60 transition-opacity duration-500 group-hover:opacity-100`}
      />

      <div className="relative z-10">
        {/* Top row */}
        <div className="flex items-center justify-between">
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-slate-400">
            PROJECT {project.id}
          </span>
          <span
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04]"
            style={{ color: project.accent }}
          >
            <Layers className="h-4 w-4" />
          </span>
        </div>

        {/* Visual abstract mockup header */}
        <div className="mt-6 flex h-44 w-full items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#07080d]/70 sm:h-52">
          <div className="relative flex flex-col items-center justify-center p-6 text-center">
            <div
              className="mb-3 h-16 w-16 rounded-2xl opacity-80 blur-[1px] transition-transform duration-500 group-hover:scale-110"
              style={{
                background: `linear-gradient(135deg, ${project.accent}55, transparent)`,
                border: `1px solid ${project.accent}66`,
              }}
            />
            <span className="font-display text-2xl font-bold tracking-tight text-white">
              {project.title}
            </span>
            <span className="mt-1 font-mono text-[11px] uppercase tracking-widest text-slate-400">
              {project.subtitle}
            </span>
          </div>
        </div>

        {/* Copy */}
        <h3 className="mt-6 font-display text-2xl font-bold text-white sm:text-3xl">
          {project.title}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-slate-400 sm:text-base">
          {project.description}
        </p>

        {/* Tech tags */}
        <div className="mt-5 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-slate-300"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="relative z-10 mt-8 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
        <button
          type="button"
          onClick={() => onOpenDetails(project)}
          className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-slate-950 transition-transform hover:scale-[1.03]"
        >
          <span>View Details</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </button>

        {project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-white"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            <span>Live Demo</span>
          </a>
        ) : (
          <span
            title="Live URL can be configured in portfolioData.js"
            className="inline-flex cursor-not-allowed items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.02] px-4 py-2 text-xs font-medium text-slate-500"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            <span>Live Demo (Soon)</span>
          </span>
        )}

        {project.githubUrl ? (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-white"
          >
            <Github className="h-3.5 w-3.5" />
            <span>GitHub</span>
          </a>
        ) : (
          <span
            title="Repository link can be configured in portfolioData.js"
            className="inline-flex cursor-not-allowed items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.02] px-4 py-2 text-xs font-medium text-slate-500"
          >
            <Github className="h-3.5 w-3.5" />
            <span>GitHub (Soon)</span>
          </span>
        )}
      </div>
    </motion.article>
  )
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null)

  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="max-w-2xl"
        >
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-cyan-400">
            03 / Featured Projects
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Things I’ve <span className="text-gradient">Built.</span>
          </h2>
          <p className="mt-4 text-base text-slate-400 sm:text-lg">
            A curated selection of full stack web applications and management platforms.
            Live demo and repository URLs are configurable inside{' '}
            <code className="rounded bg-white/5 px-1.5 py-0.5 text-xs text-cyan-300">
              src/data/portfolioData.js
            </code>
            .
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2">
          {PROJECTS.map((project, idx) => (
            <div
              key={project.id}
              className={idx === 0 ? 'md:col-span-2' : ''}
            >
              <ProjectCard project={project} onOpenDetails={setSelectedProject} />
            </div>
          ))}
        </div>
      </div>

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-strong relative w-full max-w-2xl rounded-3xl p-6 sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <p className="font-mono text-xs uppercase tracking-[0.22em] text-cyan-400">
                PROJECT {selectedProject.id}
              </p>
              <h3
                id="project-modal-title"
                className="mt-2 font-display text-3xl font-bold text-white"
              >
                {selectedProject.title}
              </h3>
              <p className="mt-1 text-sm font-medium text-slate-300">
                {selectedProject.subtitle}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:text-base">
                {selectedProject.description}
              </p>

              <h4 className="mt-6 font-mono text-xs uppercase tracking-widest text-slate-300">
                Key Highlights
              </h4>
              <ul className="mt-3 space-y-2.5 text-sm text-slate-300">
                {selectedProject.details.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{ backgroundColor: selectedProject.accent }}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2">
                {selectedProject.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
