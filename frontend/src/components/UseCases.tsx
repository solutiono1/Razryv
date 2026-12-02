import Reveal from './Reveal'

const cases = [
  {
    title: 'LP protection',
    body: 'Pull liquidity or move to safety the moment your range stops making sense.',
  },
  {
    title: 'Stop-loss / take-profit',
    body: 'Hard on-chain stops that fire without a keeper watching the chart.',
  },
  {
    title: 'Vault rebalancing',
    body: 'Keep a vault weighted correctly as conditions shift across chains.',
  },
  {
    title: 'Liquidation defense',
    body: 'Top up or unwind before a health factor crosses the line.',
  },
]

export default function UseCases() {
  return (
    <section id="cases" className="mx-auto max-w-6xl px-6 py-24">
      <Reveal>
        <h2 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
          Built for every kind of exposure.
        </h2>
      </Reveal>
      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cases.map((c, i) => (
          <Reveal key={c.title} delay={i * 0.06}>
            <div className="group h-full rounded-[20px] border border-white/10 bg-panel p-6 transition hover:border-white/20 hover:bg-panel-2">
              <h3 className="text-lg font-semibold">{c.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/50">
                {c.body}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
