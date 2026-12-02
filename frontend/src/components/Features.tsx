import Reveal from './Reveal'

const features = [
  {
    n: '01',
    title: 'Detect the gap',
    body: 'Razryv reads pool events on Base and Unichain in real time. No indexer, no polling loop.',
  },
  {
    n: '02',
    title: 'Decide on-chain',
    body: 'The guard compares prices in Solidity, inside react(). The rule is the contract.',
  },
  {
    n: '03',
    title: 'Fire in ~1 second',
    body: 'The callback lands before a human or a bot finishes indexing the block.',
  },
  {
    n: '04',
    title: 'No bot, no solver',
    body: 'Deterministic and operatorless. Nobody runs it, so nobody can front-run it.',
  },
  {
    n: '05',
    title: 'Leave it running',
    body: 'Set the threshold once. Razryv guards the position while you sleep.',
  },
]

export default function Features() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <Reveal>
        <h2 className="max-w-2xl text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
          Never babysit a position again.
        </h2>
      </Reveal>
      <div className="mt-14 grid gap-x-12 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((f, i) => (
          <Reveal key={f.n} delay={i * 0.06}>
            <div className="flex flex-col">
              <span className="font-mono text-sm text-accent-2">{f.n}</span>
              <h3 className="mt-3 text-xl font-semibold">{f.title}</h3>
              <p className="mt-2 max-w-sm text-[15px] leading-relaxed text-white/50">
                {f.body}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
