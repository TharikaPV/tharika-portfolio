import { motion, useReducedMotion } from 'motion/react'
import {
  BriefcaseBusiness,
  GraduationCap,
  Database,
  Palette,
  Brain,
  Code2,
  CalendarDays,
} from 'lucide-react'

const experiences = [
  {
    company: 'NextGen',
    role: 'MySQL Database Intern',
    duration: '10 Days',
    type: 'Internship',
    icon: Database,
    color: 'cyan',
    description:
      'Developed practical knowledge of relational database management using MySQL.',
    responsibilities: [
      'Worked with MySQL Workbench to interact with databases.',
      'Practised SQL queries and database operations.',
      'Learned database handling and data management concepts.',
    ],
  },
  {
    company: 'TNSIF and capgemini',
    duration: '1 Month',
    type: 'Training',
    icon: Code2,
    color: 'blue',
    description:
      'Completed Java Full Stack training covering backend development, frontend technologies, and database integration.',
    responsibilities: [
      'Worked with Java, React, and PostgreSQL.',
      'Practised API development and testing using Postman.',
      'Developed training projects involving placement management and shopping applications.',
    ],
  },

  {
    company: 'Scode',
    role: 'UI/UX Design Intern',
    duration: '10 Days',
    type: 'Internship',
    icon: Palette,
    color: 'pink',
    description:
      'Worked on user interface design and gained hands-on experience with Figma.',
    responsibilities: [
      'Designed website pages and interface layouts using Figma.',
      'Applied UI/UX principles to improve usability and visual consistency.',
      'Received an Excellence Award for performance during the internship.',
    ],
  },
    {
    company: 'Wipro TalentNext program',
    duration: '1 Month',
    type: 'Training',
    icon: Code2,
    color: 'cyan',
    description:
      'Completed a structured training programme focused on Python programming and full-stack development.',
    responsibilities: [
      'Practised Python programming concepts and problem-solving techniques.',
      'Explored frontend and backend development workflows.',
      'Worked through guided exercises to strengthen software development skills.',
    ],
  },
    {
    company: 'CognoRise Infotech',
    role: 'Machine Learning Intern',
    duration: '1 Month',
    type: 'Internship',
    icon: Brain,
    color: 'purple',
    description:
      'Gained practical exposure to machine learning concepts and their application to real-world problem scenarios.',
    responsibilities: [
      'Explored machine learning algorithms and model workflows.',
      'Worked with data preparation and model implementation.',
      'Applied machine learning techniques to practical problem-solving tasks.',
    ],
  }
]

const colorStyles = {
  cyan: {
    icon: 'text-cyan-300',
    border: 'border-cyan-400/20',
    glow: 'group-hover:shadow-cyan-500/10',
    dot: 'bg-cyan-400',
  },
  blue: {
    icon: 'text-blue-300',
    border: 'border-blue-400/20',
    glow: 'group-hover:shadow-blue-500/10',
    dot: 'bg-blue-400',
  },
  purple: {
    icon: 'text-purple-300',
    border: 'border-purple-400/20',
    glow: 'group-hover:shadow-purple-500/10',
    dot: 'bg-purple-400',
  },
  pink: {
    icon: 'text-pink-300',
    border: 'border-pink-400/20',
    glow: 'group-hover:shadow-pink-500/10',
    dot: 'bg-pink-400',
  },
}

export default function Experience() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      id="experience"
      className="relative scroll-mt-24 overflow-hidden px-5 py-24 sm:px-8 lg:px-12"
    >
      <div className="pointer-events-none absolute left-0 top-1/4 h-72 w-72 rounded-full bg-blue-500/5 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-72 w-72 rounded-full bg-cyan-500/5 blur-[120px]" />

      <div className="relative mx-auto max-w-5xl">
        {/* Section heading */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/5 px-4 py-2 text-sm font-medium text-cyan-300">
            <BriefcaseBusiness size={16} />
            My Professional Journey
          </span>

          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Experience &{' '}
            <span className="bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">
              Training
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
            My internships and training experiences have helped me develop
            practical skills across software development, databases,
            machine learning, and UI/UX design.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute bottom-6 left-[15px] top-6 w-px bg-gradient-to-b from-cyan-400/60 via-blue-400/30 to-transparent sm:left-6" />

          <div className="space-y-8">
            {experiences.map((experience, index) => {
              const Icon = experience.icon
              const styles = colorStyles[experience.color]

              return (
                <motion.div
                  key={experience.company}
                  initial={
                    shouldReduceMotion
                      ? false
                      : { opacity: 0, x: -25 }
                  }
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.5,
                    delay: shouldReduceMotion ? 0 : index * 0.08,
                  }}
                  className="group relative pl-11 sm:pl-16"
                >
                  {/* Timeline marker */}
                  <div
                    className={`absolute left-[8px] top-7 z-10 flex h-4 w-4 items-center justify-center rounded-full border-4 border-[#050816] ${styles.dot} sm:left-[17px]`}
                  />

                  {/* Experience card */}
                  <div
                    className={`rounded-2xl border ${styles.border} bg-slate-900/60 p-5 shadow-lg shadow-black/10 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:bg-slate-900/90 hover:shadow-xl ${styles.glow} sm:p-7`}
                  >
                    <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                      <div className="flex items-start gap-4">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5">
                          <Icon size={23} className={styles.icon} />
                        </div>

                        <div>
                          <h3 className="text-lg font-semibold text-white sm:text-xl">
                            {experience.role}
                          </h3>
                          <p className="mt-1 text-sm font-medium text-cyan-300">
                            {experience.company}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 sm:justify-end">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-300">
                          <CalendarDays size={13} />
                          {experience.duration}
                        </span>

                        <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1.5 text-xs font-medium text-cyan-300">
                          {experience.type}
                        </span>
                      </div>
                    </div>

                    <p className="mt-5 text-sm leading-7 text-slate-400">
                      {experience.description}
                    </p>

                    <div className="mt-5 border-t border-white/10 pt-5">
                      <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-300">
                        Key Responsibilities & Learning
                      </h4>

                      <ul className="space-y-3">
                        {experience.responsibilities.map((item, itemIndex) => (
                          <li
                            key={itemIndex}
                            className="flex items-start gap-3 text-sm leading-6 text-slate-400"
                          >
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}