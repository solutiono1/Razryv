import { motion } from 'framer-motion'

export default function GapSplit({
  className,
  thresholdLabel = '1.5%',
}: {
  className?: string
  thresholdLabel?: string
}) {
  const drift = {
    base: [0, -16, -30, -30, 0],
    uni: [0, 16, 30, 30, 0],
  }
  const t = {
    duration: 5,
    repeat: Infinity,
    times: [0, 0.35, 0.55, 0.72, 1],
    ease: 'easeInOut' as const,
  }

  return (
    <div className={`relative h-48 w-full ${className ?? ''}`}>
      {/* chain labels */}
      <span className="absolute left-1 top-1 font-mono text-[10px] uppercase tracking-wider text-window-ink/40">
        Base
      </span>
      <span className="absolute right-1 top-1 font-mono text-[10px] uppercase tracking-wider text-window-ink/40">
        Unichain
      </span>

      {/* base price line */}
      <motion.div
        className="absolute inset-x-4 top-1/2 h-[2px] rounded-full bg-accent"
        animate={{ y: drift.base }}
        transition={t}
      />
      {/* unichain price line */}
      <motion.div
        className="absolute inset-x-4 top-1/2 h-[2px] rounded-full bg-accent-2/70"
        animate={{ y: drift.uni }}
        transition={t}
      />

      {/* gap label */}
      <motion.span
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-mono text-xs font-medium text-danger"
        animate={{ opacity: [0, 0, 1, 1, 0], scale: [0.9, 0.9, 1.05, 1, 0.9] }}
        transition={{ duration: 5, repeat: Infinity, times: [0, 0.35, 0.5, 0.62, 0.72], ease: 'easeInOut' }}
      >
        gap {thresholdLabel}
      </motion.span>
    </div>
  )
}
