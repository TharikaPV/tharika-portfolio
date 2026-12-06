
import { motion, useReducedMotion } from 'motion/react'

import {
  SiPython,
  SiJavascript,
  SiC,
  SiHtml5,
  SiReact,
  SiBootstrap,
  SiFastapi,
  SiFlask,
  SiMysql,
  SiPostgresql,
  SiMongodb,
  SiTensorflow,
  SiLangchain,
  SiHuggingface,
  SiGithub,
  SiGit,
  SiPostman,
  SiJupyter,
  SiDocker,
} from 'react-icons/si'

import {
  FaJava,
  FaBrain,
  FaDatabase,
  FaCode,
} from 'react-icons/fa'

const skillGroups = [
  {
    title: 'Programming Languages',
    description: 'Languages used for programming and problem-solving.',
    icon: FaCode,
    skills: [
      { name: 'Python', icon: SiPython },
      { name: 'Java', icon: FaJava },
      { name: 'JavaScript', icon: SiJavascript },
      { name: 'C', icon: SiC },
    ],
  },
  {
    title: 'Frontend Development',
    description: 'Technologies for building responsive user interfaces.',
    icon: SiReact,
    skills: [
      { name: 'HTML5', icon: SiHtml5 },
      { name: 'CSS3', icon: FaCode },
      { name: 'React.js', icon: SiReact },
      { name: 'Bootstrap', icon: SiBootstrap },
    ],
  },
  {
    title: 'Backend & APIs',
    description: 'Backend development and application communication.',
    icon: SiFastapi,
    skills: [
      { name: 'FastAPI', icon: SiFastapi },
      { name: 'Flask', icon: SiFlask },
      { name: 'REST APIs', icon: FaCode },
    ],
  },
  {
    title: 'Databases',
    description: 'Relational and NoSQL database technologies.',
    icon: FaDatabase,
    skills: [
      { name: 'MySQL', icon: SiMysql },
      { name: 'PostgreSQL', icon: SiPostgresql },
      { name: 'MongoDB', icon: SiMongodb },
      { name: 'SQL', icon: FaDatabase },
    ],
  },
  {
    title: 'AI, ML & Generative AI',
    description: 'Technologies explored through AI-powered applications.',
    icon: FaBrain,
    skills: [
      { name: 'Machine Learning', icon: SiTensorflow },
      { name: 'LLMs', icon: FaBrain },
      { name: 'RAG', icon: FaBrain },
      { name: 'LangChain', icon: SiLangchain },
      { name: 'Hugging Face', icon: SiHuggingface },
    ],
  },
  {
    title: 'Developer Tools',
    description: 'Tools used for development, testing and collaboration.',
    icon: SiGithub,
    skills: [
      { name: 'Git', icon: SiGit },
      { name: 'GitHub', icon: SiGithub },
      { name: 'VS Code', icon: FaCode },
      { name: 'Postman', icon: SiPostman },
      { name: 'Jupyter Notebook', icon: SiJupyter },
      { name: 'Docker', icon: SiDocker },
    ],
  },
]

function Skills() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      id="skills"
      className="scroll-mt-24 border-t border-white/10 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section heading */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
            My Technical Expertise
          </p>

          <h2 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            Technical <span className="text-blue-400">Skills</span>
          </h2>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
            Technologies, frameworks and tools I've worked with
            through projects, training and continuous practice.
          </p>
        </motion.div>

        {/* Skills categories */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {skillGroups.map((group, index) => {
            const GroupIcon = group.icon

            return (
              <motion.div
                key={group.title}
                initial={
                  shouldReduceMotion
                    ? false
                    : { opacity: 0, y: 25 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.5,
                  delay: shouldReduceMotion ? 0 : index * 0.08,
                }}
                className="group rounded-2xl border border-white/10 bg-white/[0.025] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/40 hover:bg-blue-500/[0.04] sm:p-6"
              >
                {/* Category heading */}
                <div className="mb-6 flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-blue-400 transition-colors group-hover:bg-blue-500/20">
                    <GroupIcon size={22} />
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-white">
                      {group.title}
                    </h3>

                    <p className="mt-1 text-xs leading-5 text-slate-500">
                      {group.description}
                    </p>
                  </div>
                </div>

                {/* Technology icons */}
                <div className="grid grid-cols-2 gap-3">
                  {group.skills.map((skill) => {
                    const Icon = skill.icon

                    return (
                      <motion.div
                        key={skill.name}
                        whileHover={
                          shouldReduceMotion
                            ? undefined
                            : { scale: 1.04, y: -3 }
                        }
                        className="flex min-w-0 items-center gap-3 rounded-xl border border-white/[0.06] bg-[#0b1225] px-3 py-3 transition-colors duration-300 hover:border-blue-400/30 hover:bg-blue-500/[0.07]"
                      >
                        <Icon
                          size={22}
                          className="shrink-0 text-blue-300"
                          aria-hidden="true"
                        />

                        <span className="truncate text-xs font-medium text-slate-300 sm:text-sm">
                          {skill.name}
                        </span>
                      </motion.div>
                    )
                  })}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Skills