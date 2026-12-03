export default function Halftone({
  dot = '#F3EEDD',
  opacity = 0.14,
  className = '',
}: {
  dot?: string
  opacity?: number
  className?: string
}) {
  const id = `halftone-${dot.replace('#', '')}`
  return (
    <svg
      aria-hidden
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      style={{ opacity }}
      preserveAspectRatio="none"
    >
      <defs>
        <pattern id={id} width="9" height="9" patternUnits="userSpaceOnUse">
          <circle cx="4.5" cy="4.5" r="1.4" fill={dot} />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  )
}
