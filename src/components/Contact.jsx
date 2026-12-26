import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, Mail, Linkedin, Github, AlertCircle, MapPin } from 'lucide-react'
import MagneticButton from './MagneticButton'
import { PERSONAL_INFO } from '../data/portfolioData'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState({})
  const [statusMessage, setStatusMessage] = useState(null)

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Please enter your name.'
    if (!form.email.trim()) {
      next.email = 'Please enter your email address.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = 'Please enter a valid email address.'
    }
    if (!form.subject.trim()) next.subject = 'Please add a subject.'
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please write a message (at least 10 characters).'
    }
    return next
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      setStatusMessage(null)
      return
    }

    // Honest behavior: do not fake a backend submission
    if (PERSONAL_INFO.email) {
      const mailto = `mailto:${encodeURIComponent(PERSONAL_INFO.email)}?subject=${encodeURIComponent(
        form.subject,
      )}&body=${encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`)}`
      window.location.href = mailto
      setStatusMessage({
        type: 'info',
        text: 'Opening your default email client to send this message directly.',
      })
    } else {
      setStatusMessage({
        type: 'info',
        text: 'Form validation passed. Connect a backend API endpoint or set PERSONAL_INFO.email in src/data/portfolioData.js to enable direct sending. In the meantime, you can reach out via LinkedIn or GitHub.',
      })
    }
  }

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left copy & links */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-5"
          >
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-cyan-400">
              06 / Contact
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
              Have an Idea?
              <br />
              <span className="text-gradient">Let’s Build Something Great.</span>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-400">
              Have a project in mind, an opportunity or simply want to connect? I’d love to hear
              from you.
            </p>

            <div className="mt-8 space-y-3">
              <div className="flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.02] px-4 py-3.5 text-sm text-slate-300">
                <MapPin className="h-4 w-4 text-cyan-400" />
                <span>{PERSONAL_INFO.location}</span>
              </div>

              {PERSONAL_INFO.email && (
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.02] px-4 py-3.5 text-sm text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-white"
                >
                  <Mail className="h-4 w-4 text-cyan-400" />
                  <span>{PERSONAL_INFO.email}</span>
                </a>
              )}

              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.02] px-4 py-3.5 text-sm text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-white"
              >
                <Linkedin className="h-4 w-4 text-blue-400" />
                <span>LinkedIn — Govind Raj</span>
              </a>

              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.02] px-4 py-3.5 text-sm text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-white"
              >
                <Github className="h-4 w-4 text-violet-400" />
                <span>GitHub — govindr3028-cmd</span>
              </a>
            </div>
          </motion.div>

          {/* Right form */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass rounded-3xl p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-xs font-medium text-slate-300">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className={`w-full rounded-xl border bg-[#07080d]/70 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-cyan-400 ${
                      errors.name ? 'border-rose-500/70' : 'border-white/10'
                    }`}
                  />
                  {errors.name && <p className="mt-1 text-xs text-rose-400">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="email" className="mb-1.5 block text-xs font-medium text-slate-300">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className={`w-full rounded-xl border bg-[#07080d]/70 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-cyan-400 ${
                      errors.email ? 'border-rose-500/70' : 'border-white/10'
                    }`}
                  />
                  {errors.email && <p className="mt-1 text-xs text-rose-400">{errors.email}</p>}
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="subject" className="mb-1.5 block text-xs font-medium text-slate-300">
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Project inquiry, collaboration, or hello"
                  className={`w-full rounded-xl border bg-[#07080d]/70 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-cyan-400 ${
                    errors.subject ? 'border-rose-500/70' : 'border-white/10'
                  }`}
                />
                {errors.subject && <p className="mt-1 text-xs text-rose-400">{errors.subject}</p>}
              </div>

              <div className="mt-5">
                <label htmlFor="message" className="mb-1.5 block text-xs font-medium text-slate-300">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about your idea or project..."
                  className={`w-full resize-none rounded-xl border bg-[#07080d]/70 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-cyan-400 ${
                    errors.message ? 'border-rose-500/70' : 'border-white/10'
                  }`}
                />
                {errors.message && <p className="mt-1 text-xs text-rose-400">{errors.message}</p>}
              </div>

              {statusMessage && (
                <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-cyan-400/30 bg-cyan-500/10 p-4 text-xs leading-relaxed text-cyan-100">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" />
                  <span>{statusMessage.text}</span>
                </div>
              )}

              <div className="mt-6">
                <MagneticButton
                  type="submit"
                  className="w-full rounded-full bg-gradient-to-r from-cyan-500 via-blue-500 to-violet-600 px-7 py-3.5 text-sm font-semibold text-white shadow-[0_10px_30px_rgba(59,130,246,0.28)] transition-all hover:shadow-[0_14px_40px_rgba(34,211,238,0.38)] sm:w-auto"
                >
                  <span>Send Message</span>
                  <Send className="h-4 w-4" />
                </MagneticButton>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
