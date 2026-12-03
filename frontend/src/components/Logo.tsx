import { useId } from 'react'

/**
 * The R mark: stem and bowl stay solid, the leg (the stroke doing the
 * structural work) is the one part that fractures, offset apart with the
 * ember accent showing through the break. Same geometry at every size,
 * from favicon scale up.
 */
export function LogoMark({ size = 28, className = '' }: { size?: number; className?: string }) {
  const uid = useId()
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden className={className}>
      <defs>
        <clipPath id={`logo-top-${uid}`}>
          <rect x="0" y="0" width="100" height="64" />
        </clipPath>
        <clipPath id={`logo-bot-${uid}`}>
          <rect x="0" y="68" width="100" height="40" />
        </clipPath>
      </defs>
      <path d="M48,52 L62,52 L80,82 L66,82 Z" fill="#FF7A33" />
      <rect x="26" y="18" width="15" height="64" fill="currentColor" />
      <path d="M41,18 H59 A16,16 0 0 1 59,50 H41 Z" fill="currentColor" />
      <g clipPath={`url(#logo-top-${uid})`} transform="translate(-2,-3)">
        <path d="M48,52 L62,52 L80,82 L66,82 Z" fill="currentColor" />
      </g>
      <g clipPath={`url(#logo-bot-${uid})`} transform="translate(2,3)">
        <path d="M48,52 L62,52 L80,82 L66,82 Z" fill="currentColor" />
      </g>
    </svg>
  )
}

export default function Logo({ size = 28, className = '' }: { size?: number; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark size={size} />
      <span className="font-sans text-[17px] font-semibold tracking-[0.05em]">RAZRYV</span>
    </span>
  )
}
