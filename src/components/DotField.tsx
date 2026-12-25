import { useEffect, useRef } from 'react'
import { useMotion } from '../motion'

const DOTS = 20_000
const LIFE = 3200
type Ring = { x: number; y: number; colour: string; t: number }

/** Exactly 20,000 dots, one for each connection in the load test. Press it to send a message. */
export function DotField() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const { calm, playing } = useMotion()
  const running = useRef(playing)
  const start = useRef(() => {})

  useEffect(() => {
    running.current = playing
    if (playing) start.current()
  }, [playing])

  useEffect(() => {
    const cv = canvas.current!
    const g = cv.getContext('2d')!
    // The resting field is drawn once. Each frame adds only the dots that are lit.
    const rest = document.createElement('canvas')
    let rings: Ring[] = []
    let W = 0
    let H = 0
    let scale = 1
    let cols = 1
    let gx = 1
    let gy = 1
    let size = 1
    let visible = false
    let frame = 0
    let next = 0

    const draw = (now: number) => {
      g.setTransform(1, 0, 0, 1, 0, 0)
      g.clearRect(0, 0, cv.width, cv.height)
      g.drawImage(rest, 0, 0)
      g.setTransform(scale, 0, 0, scale, 0, 0)
      const reach = Math.hypot(W, H) * 0.75
      const band = Math.max(34, W * 0.055)
      for (const ring of rings) {
        const age = (now - ring.t) / LIFE
        if (age < 0 || age > 1) continue
        const outer = age * reach
        const inner = Math.max(0, outer - band)
        const fade = 1 - age
        g.fillStyle = ring.colour
        const top = Math.max(0, Math.floor((ring.y - outer) / gy))
        const bottom = Math.min(Math.ceil(DOTS / cols) - 1, Math.ceil((ring.y + outer) / gy))
        for (let row = top; row <= bottom; row++) {
          const y = (row + 0.5) * gy
          const dy = y - ring.y
          const left = outer * outer - dy * dy
          if (left < 0) continue
          const far = Math.sqrt(left)
          const near = Math.sqrt(Math.max(0, inner * inner - dy * dy))
          for (const [from, to] of [
            [ring.x - far, ring.x - near],
            [ring.x + near, ring.x + far],
          ]) {
            const end = Math.min(cols - 1, Math.floor(to / gx - 0.5))
            for (let col = Math.max(0, Math.ceil(from / gx - 0.5)); col <= end; col++) {
              if (row * cols + col >= DOTS) break
              const x = (col + 0.5) * gx
              const light = (Math.hypot(x - ring.x, dy) - inner) / band
              if (light < 0) continue
              const s = size * (1 + light * 1.1 * fade)
              g.globalAlpha = light * fade
              g.fillRect(x - s / 2, y - s / 2, s, s)
            }
          }
        }
      }
      g.globalAlpha = 1
    }

    const still = () => {
      rings = [
        { x: W * 0.3, y: H * 0.4, colour: '#fff', t: 0 },
        { x: W * 0.75, y: H * 0.6, colour: '#ff8a70', t: 0 },
      ]
      draw(LIFE * 0.3)
    }

    const resize = new ResizeObserver(() => {
      if (!cv.clientWidth || !cv.clientHeight) return
      W = cv.clientWidth
      H = cv.clientHeight
      scale = Math.min(devicePixelRatio || 1, 2)
      cv.width = rest.width = W * scale
      cv.height = rest.height = H * scale
      cols = Math.ceil(Math.sqrt((DOTS * W) / H))
      gx = W / cols
      gy = H / Math.ceil(DOTS / cols)
      size = Math.max(1, gx * 0.4)
      const r = rest.getContext('2d')!
      r.scale(scale, scale)
      r.fillStyle = '#7f9bff'
      for (let i = 0; i < DOTS; i++) {
        r.fillRect(((i % cols) + 0.5) * gx - size / 2, (Math.floor(i / cols) + 0.5) * gy - size / 2, size, size)
      }
      if (calm) still()
      else draw(performance.now())
    })
    resize.observe(cv)

    const send = (x: number, y: number, colour = '#fff') => {
      rings = [...rings.slice(-6), { x, y, colour, t: performance.now() }]
    }
    const loop = (now: number) => {
      frame = 0
      if (!visible || !running.current) return
      rings = rings.filter((ring) => now - ring.t < LIFE)
      if (now > next) {
        send(Math.random() * W, Math.random() * H)
        next = now + 1100
      }
      draw(now)
      frame = requestAnimationFrame(loop)
    }
    const play = () => {
      if (!frame && visible && running.current) frame = requestAnimationFrame(loop)
    }
    start.current = play

    const press = (e: PointerEvent) => {
      const b = cv.getBoundingClientRect()
      send(e.clientX - b.left, e.clientY - b.top, '#ff8a70')
      if (!running.current) {
        // Paused: show the message as one still ring.
        const ring = { ...rings[rings.length - 1], t: 0 }
        rings = [ring]
        draw(LIFE * 0.3)
      }
    }
    cv.addEventListener('pointerdown', press)
    const eye = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      play()
    })
    eye.observe(cv)

    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      eye.disconnect()
      cv.removeEventListener('pointerdown', press)
    }
  }, [calm])

  return (
    <canvas
      ref={canvas}
      role="img"
      aria-label="A field of 20,000 dots, one for each open connection. Messages spread across it as rings of light."
      className="block h-[clamp(300px,42vh,460px)] w-full cursor-pointer touch-pan-y"
    />
  )
}
