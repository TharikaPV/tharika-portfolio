import { motion, useReducedMotion } from 'motion/react'
import {
  Mail,
  MapPin,
  ArrowUpRight,
  Send,
} from 'lucide-react'

import { FaGithub, FaLinkedin } from 'react-icons/fa'
const contactDetails = [
  {
    icon: Mail,
    label: 'Email',
    value: 'pvtharika02@gmail.com',
    href: 'https://mail.google.com/mail/?view=cm&fs=1&to=pvtharika02@gmail.com',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Cuddalore, Tamil Nadu, India',
    href: null,
  },
  {
    icon: FaLinkedin,
    label: 'LinkedIn',
    value: 'Connect professionally',
    href: 'https://linkedin.com/in/tharika-pv-a02104264',
  },
  {
    icon: FaGithub,
    label: 'GitHub',
    value: 'Explore my repositories',
    href: 'https://github.com/TharikaPV',
  },
]

export default function Contact() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      id="contact"
      className="relative scroll-mt-24 overflow-hidden px-5 py-24 sm:px-8 lg:px-12"
    >
      <div className="pointer-events-none absolute left-1/2 top-1/4 h-80 w-80 -translate-x-1/2 rounded-full bg-cyan-500/5 blur-[120px]" />

      <div className="relative mx-auto max-w-5xl">
        {/* Heading */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/5 px-4 py-2 text-sm font-medium text-cyan-300">
            <Send size={15} />
            Get In Touch
          </span>

          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Let's{' '}
            <span className="bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">
              Connect
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
            I'm open to software development and AI-related opportunities.
            Feel free to reach out for professional connections,
            collaborations, or opportunities.
          </p>
        </motion.div>

        {/* Contact content */}
        <div className="grid gap-8 md:grid-cols-2">
          {/* Left panel */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-between rounded-2xl border border-cyan-400/20 bg-gradient-to-br from-cyan-400/10 via-blue-500/5 to-transparent p-7 sm:p-9"
          >
            <div>
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/10">
                <Mail size={27} className="text-cyan-300" />
              </div>

              <h3 className="text-2xl font-bold text-white">
                Have an opportunity?
              </h3>

              <p className="mt-4 text-sm leading-7 text-slate-400">
                Whether it's a software engineering role, an AI-focused
                opportunity, or a meaningful collaboration, I'd be glad
                to hear from you.
              </p>
            </div>

            <a
href="https://mail.google.com/mail/?view=cm&fs=1&to=pvtharika02@gmail.com"
target="_blank"
rel="noreferrer"
              className="mt-9 inline-flex w-fit items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-6 py-3 text-sm font-semibold text-slate-950 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-cyan-500/20"
            >
              Send an Email
              <ArrowUpRight size={17} />
            </a>
          </motion.div>

          {/* Contact details */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="grid gap-4 sm:grid-cols-2"
          >
            {contactDetails.map((detail) => {
              const Icon = detail.icon

              const content = (
                <>
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10 transition-colors group-hover:bg-cyan-400/20">
                    <Icon size={20} className="text-cyan-300" />
                  </div>

                  <div className="mt-4 min-w-0">
                    <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                      {detail.label}
                    </p>

                    <p className="mt-2 break-words text-sm font-medium text-slate-200 transition-colors group-hover:text-cyan-300">
                      {detail.value}
                    </p>
                  </div>

                  {detail.href && (
                    <ArrowUpRight
                      size={16}
                      className="absolute right-5 top-5 text-slate-500 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-cyan-300"
                    />
                  )}
                </>
              )

              return detail.href ? (
                <a
                  key={detail.label}
                  href={detail.href}
                  target={detail.href.startsWith('http') ? '_blank' : undefined}
                  rel={detail.href.startsWith('http') ? 'noreferrer' : undefined}
                  className="group relative rounded-2xl border border-white/10 bg-slate-900/60 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/30 hover:bg-slate-900"
                >
                  {content}
                </a>
              ) : (
                <div
                  key={detail.label}
                  className="relative rounded-2xl border border-white/10 bg-slate-900/60 p-5"
                >
                  {content}
                </div>
              )
            })}
          </motion.div>
        </div>
      </div>
    </section>
  )
}