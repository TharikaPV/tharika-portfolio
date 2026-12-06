
import Navbar from './components/Navbar'
import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import Experience from './sections/Experience'
import Education from './sections/Education'
import Contact from './sections/Contact'


import Footer from './components/Footer'
const sections = [
]

function App() {
  return (
    <div className="min-h-screen overflow-x-clip bg-[#050816] text-white">
      <Navbar />

      <main className="mx-auto max-w-7xl px-5 pb-20 pt-20 sm:px-6 lg:px-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Contact />
        <Footer />

        {sections.map((section) => (
          <section
            key={section.id}
            id={section.id}
            className="scroll-mt-24 border-t border-white/10 py-20 sm:py-24"
          >
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-blue-400">
              Portfolio
            </p>

            <h2 className="text-3xl font-bold sm:text-4xl">
              {section.title}
            </h2>

            <p className="mt-4 text-sm text-slate-400 sm:text-base">
              {section.subtitle}
            </p>
          </section>
        ))}
      </main>

      <footer className="border-t border-white/10 px-5 py-6 text-center text-xs text-slate-500 sm:text-sm">
        © {new Date().getFullYear()} Tharika P V. All rights reserved.
      </footer>
    </div>
  )
}

export default App
