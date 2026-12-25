import { useEffect, useRef } from 'react'
import { links } from '../content'
import { useMotion } from '../motion'

const PER_SECOND = 13_000
const format = new Intl.NumberFormat('en-US')

/** How many requests one core could have answered since the page opened, at the measured rate. */
export function RequestCounter() {
  const figure = useRef<HTMLDivElement>(null)
  const elapsed = useRef(0)
  const { calm, playing } = useMotion()

  useEffect(() => {
    if (!playing) return
    let last = performance.now()
    // Written straight to the element: a React render 16 times a second would be wasted work.
    const timer = setInterval(() => {
      const now = performance.now()
      elapsed.current += now - last
      last = now
      figure.current!.textContent = format.format(Math.round((elapsed.current / 1000) * PER_SECOND))
    }, 60)
    return () => clearInterval(timer)
  }, [playing])

  return (
    <div className="grid content-start gap-3">
      <div ref={figure} aria-hidden="true" className="figure-xl">
        {format.format(PER_SECOND)}
      </div>
      <p className="max-w-[32em] text-[clamp(17px,1.35vw,20px)]/[1.45]">
        {calm
          ? 'requests a second on one processor core with production features on, each reading a row from Postgres.'
          : 'requests one processor core could have answered since you opened this page, at 13,000 a second with production features on, each reading a row from Postgres.'}{' '}
        <a className="link" href={links.benchmarks}>
          How it was measured
        </a>
      </p>
    </div>
  )
}
