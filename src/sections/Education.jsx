import { motion, useReducedMotion } from 'motion/react'
import {
  GraduationCap,
  BookOpen,
  Award,
  MapPin,
  CalendarDays,
} from 'lucide-react'

const education = [
  {
    level: 'Undergraduate',
    degree: 'B.Tech – Artificial Intelligence and Data Science',
    institution: 'IFET College of Engineering',
    location: 'Villupuram, Tamil Nadu',
    duration: '2022 – 2026',
    score: '8.6 CGPA',
    icon: GraduationCap,
    highlight: true,
  },
  {
    level: 'Higher Secondary',
    degree: 'Higher Secondary Certificate',
    institution: 'CK School of Practical Knowledge',
    location: 'Tamil Nadu',
    duration: '2021-2022',
    score: '88%',
    icon: BookOpen,
    highlight: false,
  },
  {
    level: 'Secondary',
    degree: 'Secondary School Leaving Certificate',
    institution: 'CK School of Practical Knowledge',
    location: 'Tamil Nadu',
    duration: '2019-2020',
    score: '84%',
    icon: BookOpen,
    highlight: false,
  },
]

export default function Education() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      id="education"
      className="relative scroll-mt-24 overflow-hidden px-5 py-24 sm:px-8 lg:px-12"
    >
      <div className="pointer-events-none absolute left-1/4 top-20 h-64 w-64 rounded-full bg-blue-500/5 blur-[110px]" />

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
            <GraduationCap size={16} />
            Academic Background
          </span>

          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            My{' '}
            <span className="bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">
              Education
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
            My academic journey has built a foundation in technology,
            programming, and problem-solving.
          </p>
        </motion.div>

        {/* Education cards */}
        <div className="grid gap-6 md:grid-cols-2">
          {education.map((item, index) => {
            const Icon = item.icon

            return (
              <motion.article
                key={item.level}
                initial={
                  shouldReduceMotion
                    ? false
                    : { opacity: 0, y: 25 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: shouldReduceMotion ? 0 : index * 0.1,
                }}
                className={`group relative flex flex-col rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                  item.highlight
                    ? 'border-cyan-400/30 bg-gradient-to-br from-cyan-400/10 to-blue-500/5 hover:shadow-cyan-500/10 md:col-span-2 md:flex-row md:items-center md:justify-between md:p-8'
                    : 'border-white/10 bg-slate-900/60 hover:border-cyan-400/30'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10">
                    <Icon size={23} className="text-cyan-300" />
                  </div>

                  <div className="min-w-0">
                    <span className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
                      {item.level}
                    </span>

                    <h3 className="mt-2 text-lg font-semibold leading-snug text-white sm:text-xl">
                      {item.degree}
                    </h3>

                    <p className="mt-2 text-sm font-medium text-slate-300">
                      {item.institution}
                    </p>

                    <p className="mt-2 flex items-center gap-2 text-xs text-slate-500">
                      <MapPin size={13} />
                      {item.location}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5 md:mt-0 md:min-w-36 md:flex-col md:items-end md:justify-center md:border-0 md:pt-0">
                  <div>
                    {item.duration && (
                      <p className="mb-2 flex items-center gap-1.5 text-xs text-slate-400">
                        <CalendarDays size={13} />
                        {item.duration}
                      </p>
                    )}

                    <div className="flex items-center gap-2">
                      <Award size={18} className="text-cyan-300" />
                      <span className="text-xl font-bold text-white">
                        {item.score}
                      </span>
                    </div>
                  </div>

                  {item.highlight && (
                    <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1.5 text-xs font-medium text-cyan-300">
                      Degree
                    </span>
                  )}
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}