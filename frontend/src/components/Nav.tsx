import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { EASE } from '../lib/anim'
import Logo from './Logo'
import NavMenu from './NavMenu'

export default function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: EASE }}
      className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-ink/70 backdrop-blur-xl"
    >
      <div className="mx-auto grid h-16 max-w-6xl grid-cols-[1fr_auto_1fr] items-center px-6">
        <Link to="/" aria-label="Razryv home" className="justify-self-start">
          <Logo />
        </Link>

        <button
          onClick={() => setOpen(true)}
          className="flex items-center gap-2 justify-self-center rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/70 transition hover:border-white/20 hover:text-white"
        >
          <svg width="13" height="10" viewBox="0 0 13 10" fill="none" aria-hidden>
            <path d="M0 1h13M0 5h13M0 9h13" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
          </svg>
          Menu
        </button>

        <Link
          to="/onboarding"
          className="justify-self-end rounded-full bg-white px-4 py-2 text-sm font-medium text-black transition hover:bg-white/90"
        >
          Launch app
        </Link>
      </div>

      <NavMenu open={open} onClose={() => setOpen(false)} />
    </motion.header>
  )
}
