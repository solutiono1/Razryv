import { useState } from 'react'
import Reveal from './Reveal'

const faqs = [
  {
    q: 'What is Razryv?',
    a: 'An on-chain guard that watches the ETH/USDC price across two chains and rebalances you when the gap crosses your threshold.',
  },
  {
    q: 'Is it a bot?',
    a: 'No. The rule lives in a reactive contract on Reactive Network. It fires on-chain, with no server and no operator.',
  },
  {
    q: 'Does Razryv hold my funds?',
    a: 'No. Self-custody. Razryv only executes the rule you signed.',
  },
  {
    q: 'Which chains?',
    a: 'Base Sepolia and Unichain Sepolia, with Reactive Omni in the middle (~1s blocks, instant finality).',
  },
  {
    q: 'Why does ~1 second matter?',
    a: 'A price gap is a race. React in 1s and you close it before it widens, and before a bot front-runs you.',
  },
]

function Item({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border-b border-white/10 last:border-b-0">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between py-5 text-left"
      >
        <span className="text-[15px] font-medium">{q}</span>
        <span
          className={`text-white/40 transition-transform duration-200 ${
            open ? 'rotate-45' : ''
          }`}
        >
          +
        </span>
      </button>
      {open && <p className="pb-5 text-sm leading-relaxed text-white/50">{a}</p>}
    </div>
  )
}

export default function FAQ() {
  return (
    <section id="docs" className="mx-auto max-w-3xl px-6 py-24">
      <Reveal className="text-center">
        <h2 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
          Common questions
        </h2>
      </Reveal>
      <Reveal delay={0.1} className="mt-12">
        <div className="rounded-[24px] border border-white/10 bg-panel px-6">
          {faqs.map((f) => (
            <Item key={f.q} {...f} />
          ))}
        </div>
      </Reveal>
    </section>
  )
}
