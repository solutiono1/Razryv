import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { EASE } from '../lib/anim'
import Nav from './Nav'
import GapSplit from './GapSplit'
import BuiltOn from './BuiltOn'

function Fade({ delay, children }: { delay: number; children: React.ReactNode }) {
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
    <div className="relative overflow-hidden bg-ink">
      <img
        src="/header-ascii.jpg"
        alt=""
        aria-hidden
        className="absolute inset-0 h-full w-full object-cover object-top"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(14,12,46,0.78) 0%, rgba(14,12,46,0.4) 38%, rgba(14,12,46,0.3) 62%, rgba(14,12,46,0.8) 100%)',
        }}
      />

      <div className="relative z-10">
        <Nav />

        <section className="mx-auto flex max-w-[880px] flex-col items-center gap-6 px-6 pb-12 pt-14 text-center">
          <Fade delay={0.08}>
            <h1 className="font-serif text-[64px] leading-[1.05] tracking-tight text-cream sm:text-[64px]">
              The gap, closed
              <br />
              in about one second.
            </h1>
          </Fade>

          <Fade delay={0.16}>
            <p className="max-w-[620px] text-[17px] leading-[1.55] text-cream/65">
              Razryv watches ETH/USDC across Base Sepolia and Unichain Sepolia, and rebalances the
              instant the price gap breaks its threshold. Not a casino: an instrument.
            </p>
          </Fade>

          <Fade delay={0.24}>
            <div className="flex flex-wrap justify-center gap-3">
              <Link
                to="/onboarding"
                className="rounded-[10px] bg-ember px-6 py-3.5 text-[15px] font-semibold text-navy transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(255,122,51,0.35)] hover:brightness-105"
              >
                Launch the guard
              </Link>
              <a
                href="#product"
                className="rounded-[10px] border border-cream/20 px-6 py-3.5 text-[15px] font-medium text-cream transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-300 hover:bg-cream/5"
              >
                How it works
              </a>
            </div>
          </Fade>
        </section>

        <Fade delay={0.3}>
          <section className="mx-auto max-w-[880px] px-6 pb-18">
            <GapSplit basePrice={3214.08} uniPrice={3241.76} gapPct={0.86} breached variant="glass" />
          </section>
        </Fade>

        <Fade delay={0.36}>
          <BuiltOn />
        </Fade>
      </div>
    </div>
  )
}
