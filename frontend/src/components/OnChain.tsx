import Reveal from './Reveal'

const items = [
  {
    title: 'Transparent rules',
    body: 'Your guard is a contract. Read it, audit it, verify it on-chain.',
  },
  {
    title: 'Self-custody',
    body: 'Razryv never holds your keys. You sign, you own.',
  },
  {
    title: 'No admin keys',
    body: 'Nothing to rug. The rule fires exactly as written, every time.',
  },
  {
    title: 'Instant finality',
    body: 'CometBFT consensus. Once the callback confirms, it stays confirmed.',
  },
]

export default function OnChain() {
  return (
    <section id="about" className="border-y border-white/5 bg-ink-2">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <Reveal>
          <h2 className="max-w-2xl text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
            Deterministic, on-chain.
          </h2>
          <p className="mt-4 max-w-lg text-pretty text-white/50">
            No trusted server, no keeper bot, no counterparty. Just a rule,
            running on-chain.
          </p>
        </Reveal>
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it, i) => (
            <Reveal key={it.title} delay={i * 0.06}>
              <div className="rounded-[20px] border border-white/10 bg-panel p-6">
                <h3 className="text-lg font-semibold">{it.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/50">
                  {it.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
