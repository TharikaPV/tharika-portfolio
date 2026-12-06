
import { motion, useReducedMotion } from 'motion/react'

import {
  SiPython,
  SiJavascript,
  SiReact,
  SiFastapi,
  SiPostgresql,
  SiMongodb,
  SiTensorflow,
  SiOpencv,
  SiFlask,
  SiPytorch,
  SiRaspberrypi,
  SiEspressif,
  SiGithub,
  SiTailwindcss,
} from 'react-icons/si'

import {
  FaJava,
  FaBrain,
  FaCode,
  FaExternalLinkAlt,
  FaUsers,
  FaUser,
} from 'react-icons/fa'

import { ArrowUpRight } from 'lucide-react'

const projects = [
  {
    number: '01',
    title: 'AI Resume Analyzer',
    category: 'AI-Powered Web Application',
    type: 'Individual Project',
    description:
      'An AI-powered application that helps job seekers evaluate their resumes against job requirements, understand ATS compatibility and identify skill gaps.',
    features: [
      'Resume upload and ATS analysis',
      'Job description matching and skill-gap identification',
      'AI-generated resume summaries and recommendations',
    ],
    technologies: [
      { name: 'React.js', icon: SiReact },
      { name: 'Python', icon: SiPython },
      { name: 'FastAPI', icon: SiFastapi },
      { name: 'PostgreSQL', icon: SiPostgresql },
    ],
    github: [
      {
        label: 'Frontend',
        url: 'https://github.com/TharikaPV/ResumeAI-Frontend',
      },
      {
        label: 'Backend',
        url: 'https://github.com/TharikaPV/ResumeAI_Backend',
      },
    ],
    accent: 'from-blue-500/20 to-cyan-500/5',
    icon: FaBrain,
  },
  {
    number: '02',
    title: 'Mental Health Therapist Chatbot',
    category: 'AI & Computer Vision',
    type: 'Individual Project',
    description:
      'A conversational application that integrates facial-expression recognition to support emotion-aware mental wellness interactions.',
    features: [
      'Facial-expression recognition',
      'CNN-based emotion classification',
      'Conversational chatbot interface',
    ],
    technologies: [
      { name: 'Python', icon: SiPython },
      { name: 'OpenCV', icon: SiOpencv },
      { name: 'TensorFlow', icon: SiTensorflow },
      { name: 'Flask', icon: SiFlask },
    ],
    github: [
      {
        label: 'GitHub',
        url: 'https://github.com/TharikaPV/mental-health-therapist-chatbot',
      },
    ],
    accent: 'from-purple-500/20 to-blue-500/5',
    icon: FaBrain,
  },
  {
    number: '03',
    title: 'Breast Cancer Image Segmentation',
    category: 'Deep Learning & Medical Imaging',
    type: 'Academic Team Project',
    description:
      'A deep-learning-based project focused on medical-image segmentation and analysis using a U-Net architecture.',
    features: [
      'Medical-image preprocessing',
      'U-Net-based image segmentation',
      'Visualization of segmentation results',
    ],
    technologies: [
      { name: 'Python', icon: SiPython },
      { name: 'TensorFlow', icon: SiTensorflow },
      { name: 'OpenCV', icon: SiOpencv },
    ],
    github: [
      {
        label: 'GitHub',
        url: 'https://github.com/TharikaPV/Breast-Cancer-Image-Segmentation',
      },
    ],
    accent: 'from-pink-500/20 to-purple-500/5',
    icon: FaBrain,
  },
  {
    number: '04',
    title: 'Smart XR Tactical Support Architecture',
    category: 'Edge AI & Extended Reality',
    type: 'Academic Team Project',
    description:
      'A prototype architecture combining edge-AI-based threat recognition with XR technology to provide visual alerts.',
    features: [
      'ESP32-CAM-based image capture',
      'Raspberry Pi-based edge processing',
      'XR glasses and buzzer-based alert mechanism',
    ],
    technologies: [
      { name: 'Python', icon: SiPython },
      { name: 'ESP32-CAM', icon: SiEspressif },
      { name: 'Raspberry Pi', icon: SiRaspberrypi },
    ],
    github: [],
    accent: 'from-cyan-500/20 to-blue-500/5',
    icon: FaCode,
  },
]

function Projects() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      id="projects"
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
            My Work
          </p>

          <h2 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            Featured <span className="text-blue-400">Projects</span>
          </h2>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
            A selection of projects where I applied software development,
            artificial intelligence and problem-solving skills to build
            practical solutions.
          </p>
        </motion.div>

        {/* Project cards */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {projects.map((project, index) => {
            const ProjectIcon = project.icon

            return (
              <motion.article
                key={project.number}
                initial={
                  shouldReduceMotion
                    ? false
                    : { opacity: 0, y: 30 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.55,
                  delay: shouldReduceMotion ? 0 : index * 0.08,
                }}
                whileHover={
                  shouldReduceMotion
                    ? undefined
                    : { y: -5 }
                }
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#0b1225] p-6 transition-colors duration-300 hover:border-blue-400/40 sm:p-8"
              >
                {/* Decorative gradient */}
                <div
                  className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${project.accent} opacity-70 transition-opacity duration-300 group-hover:opacity-100`}
                />

                <div className="relative z-10">

                  {/* Project number and icon */}
                  <div className="mb-7 flex items-center justify-between">
                    <span className="text-sm font-semibold tracking-widest text-blue-400/70">
                      PROJECT {project.number}
                    </span>

                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-blue-300 transition-transform duration-300 group-hover:scale-110">
                      <ProjectIcon size={24} />
                    </div>
                  </div>

                  {/* Project details */}
                  <p className="mb-2 text-xs font-medium uppercase tracking-wider text-cyan-400">
                    {project.category}
                  </p>

                  <h3 className="text-xl font-bold leading-snug text-white transition-colors group-hover:text-blue-300 sm:text-2xl">
                    {project.title}
                  </h3>

                  <div className="mt-4">
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-slate-400">
                      {project.type === 'Individual Project' ? (
                        <FaUser size={11} />
                      ) : (
                        <FaUsers size={13} />
                      )}
                      {project.type}
                    </span>
                  </div>

                  <p className="mt-5 text-sm leading-7 text-slate-400">
                    {project.description}
                  </p>

                  {/* Key features */}
                  <div className="mt-6">
                    <h4 className="mb-3 text-sm font-semibold text-slate-200">
                      Key Features
                    </h4>

                    <ul className="space-y-2">
                      {project.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-3 text-sm text-slate-400"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technology stack */}
                  <div className="mt-7 border-t border-white/10 pt-5">
                    <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Technologies
                    </h4>

                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => {
                        const TechIcon = tech.icon

                        return (
                          <span
                            key={tech.name}
                            className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-slate-300"
                          >
                            <TechIcon size={15} className="text-blue-300" />
                            {tech.name}
                          </span>
                        )
                      })}
                    </div>
                  </div>

                  {/* GitHub links */}
                  {project.github.length > 0 && (
                    <div className="mt-6 flex flex-wrap gap-4">
                      {project.github.map((link) => (
                        <a
                          key={link.label}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-sm font-semibold text-blue-400 transition-colors hover:text-cyan-300"
                        >
                          <SiGithub size={17} />
                          {link.label}
                          <ArrowUpRight size={15} />
                        </a>
                      ))}
                    </div>
                  )}

                  {project.github.length === 0 && (
                    <p className="mt-6 text-xs text-slate-500">
                      Academic prototype · Repository not available
                    </p>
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

export default Projects
