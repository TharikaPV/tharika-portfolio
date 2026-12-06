import { ArrowUp, Mail } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#050816] px-5 py-8 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 sm:flex-row">
        <div className="text-center sm:text-left">
          <a href="#home" className="text-lg font-bold text-white">
            Tharika<span className="text-cyan-400">.</span>
          </a>

          <p className="mt-1 text-xs text-slate-500">
            Aspiring Software & AI Engineer
          </p>
        </div>

        <div className="flex items-center gap-5">
          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=pvtharika02@gmail.com"
            aria-label="Email"
            className="text-slate-400 transition hover:text-cyan-300"
          >
            <Mail size={19} />
          </a>

          <a
            href="https://github.com/TharikaPV"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="text-slate-400 transition hover:text-cyan-300"
          >
            <FaGithub size={19} />
          </a>

          <a
            href="https://linkedin.com/in/tharika-pv-a02104264"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="text-slate-400 transition hover:text-cyan-300"
          >
            <FaLinkedin size={19} />
          </a>

          <a
            href="#home"
            aria-label="Back to top"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-slate-400 transition hover:border-cyan-400/30 hover:text-cyan-300"
          >
            <ArrowUp size={17} />
          </a>
        </div>

        <p className="text-center text-xs text-slate-500">
          © {new Date().getFullYear()} Tharika P V. All rights reserved.
        </p>
      </div>
    </footer>
  )
}