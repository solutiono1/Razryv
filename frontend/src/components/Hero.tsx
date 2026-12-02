import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { EASE } from '../lib/anim'
import WaveBackground from './WaveBackground'
import BuiltOn from './BuiltOn'

function Fade({
  delay,
  children,
}: {
  delay: number
  children: React.ReactNode
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  )
}

export default function Hero() {
  return (
    <section className="relative flex min-h-[92vh] flex-col items-center justify-center px-6 pb-20 pt-32 text-center">
      <WaveBackground />

      <Fade delay={0}>
        <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/60">
          <span className="size-1.5 rounded-full bg-ok" />
          Built on Reactive Omni
        </span>
      </Fade>

      <Fade delay={0.08}>
        <h1 className="mt-8 text-balance text-6xl font-semibold tracking-tight sm:text-7xl md:text-8xl">
          The gap, closed in&nbsp;<span className="text-accent-2">~1 second</span>.
        </h1>
      </Fade>

      <Fade delay={0.16}>
        <p className="mt-6 max-w-xl text-pretty text-lg text-white/50">
          Razryv watches ETH/USDC across Base and Unichain, and rebalances you
          the instant the price diverges. No bot, no solver, no counterparty.
        </p>
      </Fade>

      <Fade delay={0.24}>
        <div className="mt-10">
          <Link
            to="/onboarding"
            className="inline-block rounded-full bg-accent px-7 py-3.5 text-sm font-medium text-white transition hover:bg-accent-2"
          >
            Launch app
          </Link>
        </div>
      </Fade>

      <Fade delay={0.32}>
        <BuiltOn />
      </Fade>
    </section>
  )
}
