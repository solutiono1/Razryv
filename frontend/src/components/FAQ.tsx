const faqs = [
  {
    q: 'What chains does Razryv watch today?',
    a: "Base Sepolia and Unichain Sepolia, coordinated through Reactive Network's Lasna testnet.",
  },
  {
    q: 'Who holds the keys?',
    a: 'You do. Razryv is self custody only and never holds a private key on your behalf.',
  },
  {
    q: 'How fast is about one second, really?',
    a: 'That is the measured full loop time from the origin Sync event to the destination callback, not an estimate.',
  },
  {
    q: 'Is this live on mainnet?',
    a: 'Not yet. Razryv is running on public testnets while the full loop is measured and proven.',
  },
]

export default function FAQ() {
  return (
    <section id="faq" className="flex flex-col items-center gap-12 bg-brand-50 px-6 py-24">
      <h2 className="text-center font-serif text-4xl tracking-tight text-navy">
        Questions, answered plainly.
      </h2>
      <div className="w-full max-w-[720px] overflow-hidden rounded-2xl border border-brand-200">
        {faqs.map((f, i) => (
          <div
            key={f.q}
            className={`flex flex-col gap-2 px-6 py-6 transition-colors duration-200 hover:bg-brand-200/25 ${
              i !== faqs.length - 1 ? 'border-b border-brand-200' : ''
            }`}
          >
            <span className="text-base font-semibold text-navy">{f.q}</span>
            <span className="text-sm leading-relaxed text-slate">{f.a}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
