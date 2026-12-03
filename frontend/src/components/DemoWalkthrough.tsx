import Halftone from './Halftone'

/**
 * Placeholder for the real product walkthrough / demo recording. Swap the
 * contents of this box for a YouTube embed or screen-capture video once one
 * exists -- intentionally not faking a video here.
 */
export default function DemoWalkthrough() {
  return (
    <div className="relative aspect-video overflow-hidden rounded-[18px] border border-ember/40 bg-navy/55 backdrop-blur-xl shadow-[0_24px_60px_rgba(0,0,0,0.35)]">
      <Halftone dot="#C9D6FE" opacity={0.08} />
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(165,187,255,0.1) 0%, rgba(14,12,46,0) 70%)',
        }}
      />
      <div className="relative flex h-full flex-col items-center justify-center gap-4 px-6 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full border border-cream/25 bg-cream/5 transition-colors">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path d="M8 5v14l11-7-11-7Z" fill="#F3EEDD" fillOpacity="0.85" />
          </svg>
        </div>
        <div>
          <p className="font-mono text-[11px] tracking-[0.06em] text-cream/50">PRODUCT WALKTHROUGH</p>
          <p className="mt-1 text-[13px] text-cream/40">Demo video coming soon</p>
        </div>
      </div>
    </div>
  )
}
