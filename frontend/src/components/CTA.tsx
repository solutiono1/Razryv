import { Link } from 'react-router-dom'
import Reveal from './Reveal'

export default function CTA() {
  return (
    <section id="launch" className="mx-auto max-w-6xl px-6 pb-32 pt-12">
      <Reveal className="text-center">
        <h2 className="text-balance text-5xl font-semibold tracking-tight sm:text-6xl">
          Ready to close the gap?
        </h2>
        <p className="mx-auto mt-4 max-w-md text-pretty text-white/50">
          Set a guard once. Let Razryv watch it forever.
        </p>
        <div className="mt-10">
          <Link
            to="/onboarding"
            className="inline-block rounded-full bg-accent px-8 py-3.5 text-sm font-medium text-white transition hover:bg-accent-2"
          >
            Launch app
          </Link>
        </div>
      </Reveal>
    </section>
  )
}
