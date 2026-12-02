import { useEffect, useRef } from 'react'

// A dithered particle field: a loose grid of dots, each shimmering on its
// own phase, colored along a diagonal gradient from accent blue to a warm
// ember tone. Our own take on a dithered-flow background, not a port of
// anyone else's shader -- cheap enough to run at 60fps without WebGL.

const BLUE: [number, number, number] = [90, 173, 255] // accent-2
const WARM: [number, number, number] = [255, 138, 93] // ember

function hash(x: number, y: number): number {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453
  return s - Math.floor(s)
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t
}

export default function WaveBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const cell = 18

    let width = 0
    let height = 0
    let cols = 0
    let rows = 0
    let raf = 0

    function resize() {
      const el = canvas!.parentElement
      width = el ? el.clientWidth : window.innerWidth
      height = el ? el.clientHeight : window.innerHeight
      canvas!.width = width * dpr
      canvas!.height = height * dpr
      canvas!.style.width = `${width}px`
      canvas!.style.height = `${height}px`
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0)
      cols = Math.ceil(width / cell) + 1
      rows = Math.ceil(height / cell) + 1
    }

    function draw(t: number) {
      ctx!.clearRect(0, 0, width, height)
      const diag = cols + rows

      for (let gy = 0; gy < rows; gy++) {
        for (let gx = 0; gx < cols; gx++) {
          const seed = hash(gx, gy)
          const jitterX = (hash(gx + 0.5, gy) - 0.5) * cell * 0.6
          const jitterY = (hash(gx, gy + 0.5) - 0.5) * cell * 0.6
          const x = gx * cell + jitterX
          const y = gy * cell + jitterY

          const phase = seed * Math.PI * 6
          const flicker = reduceMotion ? 0.5 : 0.5 + 0.5 * Math.sin(phase + t * 0.0006)
          const intensity = flicker * flicker // bias toward dim, a few bright

          if (intensity < 0.22) continue // dither: skip most dots each frame

          const diagPos = (gx + gy) / diag // 0 near top-left, 1 near bottom-right
          const r = Math.round(lerp(BLUE[0], WARM[0], diagPos))
          const g = Math.round(lerp(BLUE[1], WARM[1], diagPos))
          const b = Math.round(lerp(BLUE[2], WARM[2], diagPos))
          const alpha = intensity * 0.55

          ctx!.fillStyle = `rgba(${r},${g},${b},${alpha})`
          const radius = 0.6 + intensity * 1.3
          ctx!.beginPath()
          ctx!.arc(x, y, radius, 0, Math.PI * 2)
          ctx!.fill()
        }
      }

      if (!reduceMotion) raf = requestAnimationFrame(draw)
    }

    resize()
    draw(0)
    window.addEventListener('resize', resize)
    if (!reduceMotion) raf = requestAnimationFrame(draw)

    return () => {
      window.removeEventListener('resize', resize)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <div className="absolute inset-x-0 top-0 h-[560px] bg-[radial-gradient(60%_50%_at_50%_0%,rgba(52,120,246,0.14),rgba(242,165,65,0.05),transparent_72%)]" />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  )
}
