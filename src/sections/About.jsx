
import { motion, useReducedMotion } from 'motion/react'
import { Code2, BrainCircuit, Rocket, ArrowUpRight } from 'lucide-react'

const highlights = [
  {
    icon: Code2,
    title: 'Full Stack Development',
    description:
      'Building frontend and backend applications using modern web technologies, REST APIs and databases.',
  },
  {
    icon: BrainCircuit,
    title: 'AI & GenAI Applications',
    description:
      'Exploring practical AI solutions through machine learning, LLM integration and RAG-based applications.',
  },
  {
    icon: Rocket,
    title: 'Continuous Learning',
    description:
      'Improving technical problem-solving skills and adapting to emerging technologies through hands-on projects.',
  },
]

function About() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      id="about"
      className="scroll-mt-24 border-t border-white/10 py-20 sm:py-28"
    >
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
      >
        {/* Section heading */}
        <div className="mb-12">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
            Get to know me
          </p>

          <h2 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            About <span className="text-blue-400">Me</span>
          </h2>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
            A little about my background, technical interests and
            professional journey.
          </p>
        </div>

        {/* About content */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">

          {/* Introduction */}
          <div className="flex flex-col justify-center">
            <h3 className="text-2xl font-semibold leading-snug text-white sm:text-3xl">
              Building software solutions with
              <span className="text-blue-400"> technology and creativity.</span>
            </h3>

            <div className="mt-6 space-y-5 text-sm leading-8 text-slate-400 sm:text-base">
              <p>
                I'm a B.Tech graduate in Artificial Intelligence and
                Data Science with hands-on experience in full-stack
                development and AI-powered applications.
              </p>

              <p>
                My technical experience includes Python, Java,
                JavaScript, React.js, FastAPI, REST APIs and SQL
                databases. I've also explored integrating Large
                Language Models and Retrieval-Augmented Generation
                into practical applications.
              </p>

              <p>
                Through academic projects, internships and
                independent development, I've developed an interest
                in solving real-world problems through software.
                I'm looking forward to contributing to a development
                team, strengthening my engineering skills and
                building reliable applications.
              </p>
            </div>

            <a
              href="#projects"
              className="mt-8 inline-flex w-fit items-center gap-2 text-sm font-semibold text-blue-400 transition hover:gap-3 hover:text-cyan-300"
            >
              Explore my projects
              <ArrowUpRight size={18} />
            </a>
          </div>

          {/* Highlight cards */}
          <div className="grid grid-cols-1 gap-5">
            {highlights.map((item, index) => {
              const Icon = item.icon

              return (
                <motion.div
                  key={item.title}
                  initial={
                    shouldReduceMotion
                      ? false
                      : { opacity: 0, x: 25 }
                  }
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.6,
                    delay: shouldReduceMotion ? 0 : index * 0.15,
                  }}
                  whileHover={
                    shouldReduceMotion
                      ? undefined
                      : { y: -5, scale: 1.01 }
                  }
                  className="group rounded-xl border border-white/10 bg-white/[0.03] p-6 transition-colors duration-300 hover:border-blue-400/40 hover:bg-blue-500/[0.05] sm:p-7"
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg border border-blue-400/20 bg-blue-500/10 text-blue-400 transition group-hover:bg-blue-500/20">
                    <Icon size={24} />
                  </div>

                  <h4 className="text-lg font-semibold text-white">
                    {item.title}
                  </h4>

                  <p className="mt-3 text-sm leading-7 text-slate-400">
                    {item.description}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </motion.div>
    </section>
  )
}

export default About
