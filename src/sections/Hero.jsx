
import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  BrainCircuit,
  Code2,
  Database,
  Network,
  Sparkles,
  Cpu,
} from 'lucide-react'

const titles = [
  'Software Engineer',
  'Full Stack Developer',
  'Python Developer',
  'Generative AI Developer',
]

const particles = [
  { left: '8%', top: '20%', delay: 0 },
  { left: '18%', top: '75%', delay: 1.2 },
  { left: '35%', top: '15%', delay: 0.5 },
  { left: '55%', top: '80%', delay: 1.8 },
  { left: '72%', top: '22%', delay: 0.8 },
  { left: '88%', top: '65%', delay: 1.5 },
  { left: '94%', top: '30%', delay: 0.3 },
]

const technologies = [
  { label: 'Python', icon: Code2, position: 'left-0 top-[20%]' },
  { label: 'LLMs', icon: BrainCircuit, position: 'right-0 top-[18%]' },
  { label: 'RAG', icon: Database, position: 'left-0 bottom-[20%]' },
  { label: 'React', icon: Network, position: 'right-0 bottom-[18%]' },
]

function AIVisual() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[460px]">

      {/* Outer glowing rings */}
      <motion.div
        className="absolute inset-[8%] rounded-full border border-cyan-400/20"
        animate={{ rotate: 360 }}
        transition={{ duration: 35, repeat: Infinity, ease: 'linear' }}
      />

      <motion.div
        className="absolute inset-[17%] rounded-full border border-dashed border-blue-400/20"
        animate={{ rotate: -360 }}
        transition={{ duration: 45, repeat: Infinity, ease: 'linear' }}
      />

      {/* Background glow */}
      <div className="absolute inset-[20%] rounded-full bg-blue-500/10 blur-[65px]" />

      {/* Floating technology cards */}
      {technologies.map((tech, index) => {
        const Icon = tech.icon

        return (
          <motion.div
            key={tech.label}
            className={`absolute ${tech.position} z-20 flex items-center gap-2 rounded-xl border border-cyan-400/20 bg-[#0b1730]/90 px-3 py-2.5 shadow-lg shadow-cyan-500/10 backdrop-blur-md sm:px-4 sm:py-3`}
            animate={{ y: [0, -9, 0] }}
            transition={{
              duration: 3 + index * 0.5,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: index * 0.3,
            }}
          >
            <Icon size={17} className="text-cyan-300" />
            <span className="text-xs font-semibold text-slate-200 sm:text-sm">
              {tech.label}
            </span>
          </motion.div>
        )
      })}

      {/* Central AI core */}
      <motion.div
        className="absolute left-1/2 top-1/2 z-10 flex h-40 w-40 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-cyan-300/30 bg-gradient-to-br from-blue-500/20 via-[#101d3a] to-cyan-500/20 shadow-[0_0_70px_rgba(34,211,238,0.18)] sm:h-52 sm:w-52"
        animate={{
          boxShadow: [
            '0 0 35px rgba(34,211,238,0.12)',
            '0 0 75px rgba(34,211,238,0.28)',
            '0 0 35px rgba(34,211,238,0.12)',
          ],
        }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="flex flex-col items-center gap-3">
          <motion.div
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <BrainCircuit
              size={65}
              strokeWidth={1.2}
              className="text-cyan-300 sm:h-20 sm:w-20"
            />
          </motion.div>

          <div className="text-center">
            <p className="text-sm font-bold tracking-[0.25em] text-white">
              AI CORE
            </p>
            <p className="mt-1 text-[10px] tracking-wider text-cyan-300/70">
              INTELLIGENCE IN MOTION
            </p>
          </div>
        </div>
      </motion.div>

      {/* Small orbiting nodes */}
      {[0, 90, 180, 270].map((angle, index) => (
        <motion.div
          key={angle}
          className="absolute left-1/2 top-1/2 h-3 w-3 rounded-full bg-cyan-300 shadow-[0_0_15px_3px_rgba(34,211,238,0.5)]"
          style={{ transform: `rotate(${angle}deg) translateX(145px)` }}
          animate={{ opacity: [0.4, 1, 0.4], scale: [0.8, 1.2, 0.8] }}
          transition={{
            duration: 2.5,
            delay: index * 0.4,
            repeat: Infinity,
          }}
        />
      ))}

      {/* Bottom caption */}
      <motion.div
        className="absolute bottom-[3%] left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-blue-400/20 bg-[#0b1730]/80 px-4 py-2 text-xs text-slate-400 backdrop-blur-md"
        animate={{ opacity: [0.65, 1, 0.65] }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        <Sparkles size={14} className="text-cyan-300" />
        Building intelligent applications
      </motion.div>

      {/* Decorative corner element */}
      <div className="absolute right-[16%] top-[5%]">
        <Cpu size={20} className="text-blue-300/60" />
      </div>
    </div>
  )
}

function Hero() {
  const [titleIndex, setTitleIndex] = useState(0)
  const [typedText, setTypedText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const currentTitle = titles[titleIndex]
    let delay = isDeleting ? 40 : 85

    if (!isDeleting && typedText === currentTitle) {
      delay = 1600
    } else if (isDeleting && typedText === '') {
      delay = 350
    }

    const timer = setTimeout(() => {
      if (!isDeleting) {
        if (typedText === currentTitle) {
          setIsDeleting(true)
        } else {
          setTypedText(currentTitle.slice(0, typedText.length + 1))
        }
      } else {
        if (typedText === '') {
          setIsDeleting(false)
          setTitleIndex((previous) => (previous + 1) % titles.length)
        } else {
          setTypedText(typedText.slice(0, -1))
        }
      }
    }, delay)

    return () => clearTimeout(timer)
  }, [typedText, isDeleting, titleIndex])

  return (
    <section
      id="home"
      className="relative isolate flex min-h-[calc(100svh-80px)] scroll-mt-24 items-center overflow-hidden py-16 sm:py-20 lg:py-24"
    >
      {/* Animated background */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 -z-10 h-[420px] w-[420px] rounded-full bg-blue-600/20 blur-[120px] sm:h-[550px] sm:w-[550px]"
        animate={{ x: [0, -50, 0], y: [0, 40, 0], scale: [1, 1.12, 1] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />

      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-40 -z-10 h-[350px] w-[350px] rounded-full bg-cyan-500/10 blur-[110px] sm:h-[450px] sm:w-[450px]"
        animate={{ x: [0, 45, 0], y: [0, -35, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Floating particles */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        {particles.map((particle, index) => (
          <motion.span
            key={index}
            className="absolute h-1 w-1 rounded-full bg-blue-300/70 shadow-[0_0_12px_2px_rgba(96,165,250,0.35)]"
            style={{ left: particle.left, top: particle.top }}
            animate={{ y: [0, -18, 0], opacity: [0.2, 0.8, 0.2] }}
            transition={{
              duration: 4 + index % 3,
              delay: particle.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      {/* Main two-column layout */}
      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-6 lg:px-12">

        {/* Left: Introduction */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="min-w-0"
        >
          <p className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-blue-400 sm:text-sm sm:tracking-[0.3em]">
            <span className="h-px w-8 bg-blue-400" />
            Welcome to my portfolio
          </p>

          <h1 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-6xl lg:text-6xl xl:text-7xl">
            Hi, I'm
            <span className="mt-2 block bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent">
              Tharika P V
            </span>
          </h1>

          <div className="mt-6 flex min-h-[4rem] items-start text-lg font-semibold text-slate-200 sm:min-h-[4.5rem] sm:text-3xl">
            <span className="shrink-0 text-blue-400">&gt;&nbsp;</span>
            <span className="break-words" aria-live="polite">
              {typedText}
            </span>
            <span
              aria-hidden="true"
              className="ml-1 inline-block h-6 w-[2px] shrink-0 animate-pulse bg-cyan-400 sm:h-8"
            />
          </div>

          <p className="mt-6 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base sm:leading-8">
            B.Tech graduate in Artificial Intelligence and Data Science,
            passionate about developing full-stack applications and
            integrating AI technologies to solve practical problems.
            I enjoy learning, building, and turning ideas into
            reliable software solutions.
          </p>

          {/* Action buttons */}
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a
              href="/assets/Tharika_Resume.pdf"
              download="Tharika_Resume.pdf"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition duration-300 hover:-translate-y-1 hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400"
            >
              <Download size={18} />
              Download Resume
            </a>

            <a
              href="#projects"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-blue-400/40 px-6 py-3 text-sm font-semibold text-blue-300 transition duration-300 hover:-translate-y-1 hover:border-blue-400 hover:bg-blue-400/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400"
            >
              View My Projects
              <ArrowUpRight size={18} />
            </a>
          </div>

          {/* Social links */}
          <div className="mt-9 flex items-center gap-5">
            <span className="text-xs font-medium uppercase tracking-widest text-slate-500">
              Connect
            </span>

            <a
              href="https://github.com/TharikaPV"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="text-slate-400 transition hover:text-white"
            >
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
                <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.05c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.74.08-.74 1.2.08 1.83 1.23 1.83 1.23 1.07 1.83 2.8 1.3 3.49.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.95 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.17 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.65.24 2.87.12 3.17.77.84 1.24 1.91 1.24 3.22 0 4.62-2.8 5.64-5.48 5.94.43.37.81 1.1.81 2.22v3.29c0 .32.22.69.83.57A12 12 0 0 0 12 .5Z" />
              </svg>
            </a>

            <a
              href="https://linkedin.com/in/tharika-pv-a02104264"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="text-slate-400 transition hover:text-blue-400"
            >
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
                <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.44-2.13 2.94v5.67H9.35V9h3.42v1.56h.05a3.75 3.75 0 0 1 3.37-1.85c3.6 0 4.26 2.37 4.26 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.78C.8 0 0 .77 0 1.72v20.56C0 23.23.8 24 1.78 24h20.44c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z" />
              </svg>
            </a>
          </div>
        </motion.div>

        {/* Right: AI visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative flex items-center justify-center py-8 lg:py-0"
        >
          <AIVisual />
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 text-slate-500 transition hover:text-blue-400 sm:block"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity }}
        >
          <ArrowDown size={22} />
        </motion.div>
      </a>
    </section>
  )
}

export default Hero
