import { useEffect, useRef } from 'react'
import { useMotion } from '../motion'

const RIPPLE_MS = 1900
const clamp = (n: number, low: number, high: number) => Math.min(high, Math.max(low, n))

/**
 * The name, printed in dots. Where the dots are large they join into solid letters; towards the
 * right, near the pointer and in a ripple they shrink and come apart. The dots are cut out with the
 * real letters, so the edges stay smooth. The heading underneath is ordinary text, which is what
 * screen readers get and what shows until the font has loaded.
 */
export function HalftoneName({ words }: { words: string[] }) {
  const heading = useRef<HTMLHeadingElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const { calm, playing } = useMotion()
  const running = useRef(playing)
  const start = useRef(() => {})

  useEffect(() => {
    running.current = playing
    if (playing) start.current()
  }, [playing])

  useEffect(() => {
    const h = heading.current!
    const cv = canvas.current!
    const g = cv.getContext('2d')!
    const mask = document.createElement('canvas')
    const ripples: { x: number; y: number; t: number }[] = []
    const pointer = { x: 0, y: 0, on: 0, to: 0 }
    let cells: { x: number; y: number; grain: number }[] = []
    let W = 0
    let H = 0
    let scale = 1
    let gap = 8
    let colour = ''
    let ready = false
    let visible = true
    let frame = 0
    let time = 0
    let last = 0
    let stop = false

    const draw = (now: number) => {
      g.setTransform(1, 0, 0, 1, 0, 0)
      g.globalCompositeOperation = 'source-over'
      g.clearRect(0, 0, cv.width, cv.height)
      g.setTransform(scale, 0, 0, scale, 0, 0)
      const lens = clamp(W * 0.13, 70, 210)
      const plain = new Path2D()
      const hot = new Path2D()
      for (const { x, y, grain } of cells) {
        const u = x / W
        // How far apart the dots are here: 0 is solid, 1 is almost gone.
        let open = clamp((u - 0.3) * 0.72 + (y / H - 0.5) * 0.3, 0, 0.56)
        open += Math.sin(u * 7 + (y / H) * 2.4 - time * 0.0011) * 0.13
        let warm = false
        if (pointer.on > 0.01) {
          const near = 1 - Math.hypot(x - pointer.x, y - pointer.y) / lens
          if (near > 0) {
            open += near * 0.75 * pointer.on
            // The grain breaks up the edge of the colour, dot by dot.
            warm = near * pointer.on > 0.08 + grain * 0.4
          }
        }
        for (const r of ripples) {
          const age = (now - r.t) / RIPPLE_MS
          const off = Math.abs(Math.hypot(x - r.x, y - r.y) - age * W * 0.9) / (lens * 0.55)
          if (off < 1) {
            open += (1 - off) * (1 - age)
            warm ||= off < 0.85 - grain * 0.6 && age < 0.85
          }
        }
        const radius = gap * 0.76 * (1 - clamp(open, 0, 0.8))
        const path = warm ? hot : plain
        path.moveTo(x + radius, y)
        path.arc(x, y, radius, 0, Math.PI * 2)
      }
      g.fillStyle = colour
      g.fill(plain)
      g.fillStyle = '#ff6a4d'
      g.fill(hot)
      g.setTransform(1, 0, 0, 1, 0, 0)
      g.globalCompositeOperation = 'destination-in'
      g.drawImage(mask, 0, 0)
    }

    const measure = () => {
      if (!ready) return
      const box = cv.getBoundingClientRect()
      const style = getComputedStyle(h)
      if (!box.width || !box.height) return
      W = box.width
      H = box.height
      scale = Math.min(devicePixelRatio || 1, 2)
      cv.width = mask.width = Math.round(W * scale)
      cv.height = mask.height = Math.round(H * scale)
      colour = getComputedStyle(document.documentElement).getPropertyValue('--brand').trim()

      // Draw each letter where the browser placed it, so spacing and kerning match the heading.
      const m = mask.getContext('2d', { willReadFrequently: true })!
      m.setTransform(scale, 0, 0, scale, 0, 0)
      m.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`
      const range = document.createRange()
      for (const word of h.querySelectorAll('[data-word]')) {
        const text = word.firstChild as Text
        for (let i = 0; i < text.length; i++) {
          range.setStart(text, i)
          range.setEnd(text, i + 1)
          const r = range.getBoundingClientRect()
          const up = m.measureText(text.data[i]).fontBoundingBoxAscent
          m.fillText(text.data[i], r.left - box.left, r.top - box.top + up)
        }
      }

      // Keep only the dots that touch a letter.
      gap = clamp(W / 165, 3.6, 9)
      const px = m.getImageData(0, 0, mask.width, mask.height).data
      const inside = (x: number, y: number) => {
        const i = Math.round(clamp(x * scale, 0, mask.width - 1)) + Math.round(clamp(y * scale, 0, mask.height - 1)) * mask.width
        return px[i * 4 + 3] > 0
      }
      cells = []
      for (let y = gap / 2; y < H + gap; y += gap) {
        for (let x = gap / 2; x < W + gap; x += gap) {
          const d = gap * 0.7
          if (inside(x, y) || inside(x - d, y) || inside(x + d, y) || inside(x, y - d) || inside(x, y + d)) {
            cells.push({ x, y, grain: Math.random() })
          }
        }
      }
      h.style.color = 'transparent'
      draw(performance.now())
    }

    const loop = (now: number) => {
      frame = 0
      if (stop || !visible || !running.current) return
      time += Math.min(now - last, 50)
      last = now
      pointer.on += (pointer.to - pointer.on) * 0.12
      while (ripples.length && now - ripples[0].t > RIPPLE_MS) ripples.shift()
      draw(now)
      frame = requestAnimationFrame(loop)
    }
    const play = () => {
      if (!frame && ready && visible && running.current) {
        last = performance.now()
        frame = requestAnimationFrame(loop)
      }
    }
    start.current = play

    const place = (e: PointerEvent) => {
      const b = cv.getBoundingClientRect()
      return { x: e.clientX - b.left, y: e.clientY - b.top }
    }
    const move = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return
      Object.assign(pointer, place(e), { to: 1 })
    }
    const leave = () => {
      pointer.to = 0
    }
    const press = (e: PointerEvent) => {
      if (running.current) ripples.push({ ...place(e), t: performance.now() })
    }
    h.addEventListener('pointermove', move)
    h.addEventListener('pointerleave', leave)
    h.addEventListener('pointerdown', press)

    const size = new ResizeObserver(measure)
    const eye = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      play()
    })
    const mode = new MutationObserver(measure)
    const style = getComputedStyle(h)
    document.fonts.load(`${style.fontWeight} 100px ${style.fontFamily}`, words.join('')).finally(() => {
      if (stop) return
      ready = true
      measure()
      size.observe(h)
      eye.observe(h)
      mode.observe(document.documentElement, { attributeFilter: ['data-mode'] })
      if (!calm) {
        const b = h.getBoundingClientRect()
        ripples.push({ x: 0, y: b.height / 2, t: performance.now() })
      }
      play()
    })

    return () => {
      stop = true
      cancelAnimationFrame(frame)
      size.disconnect()
      eye.disconnect()
      mode.disconnect()
      h.removeEventListener('pointermove', move)
      h.removeEventListener('pointerleave', leave)
      h.removeEventListener('pointerdown', press)
    }
  }, [words, calm])

  return (
    <h1
      ref={heading}
      className="relative -ml-[0.03em] cursor-crosshair pb-[0.27em] text-[44vw] leading-[0.8] font-bold tracking-[-0.055em] text-brand select-none sm:text-[25.4vw] sm:whitespace-nowrap"
    >
      {words.map((word, i) => (
        <span key={word}>
          {i > 0 && ' '}
          <span data-word="" className="inline-block">
            {word}
          </span>
        </span>
      ))}
      <canvas ref={canvas} aria-hidden="true" className="pointer-events-none absolute -inset-x-[0.02em] -top-[0.08em] h-[calc(100%+0.16em)] w-[calc(100%+0.04em)]" />
    </h1>
  )
}
