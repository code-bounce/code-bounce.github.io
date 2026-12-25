import { plugins } from '../content'
import { useMotion } from '../motion'

const rows = [0, 1, 2].map((r) => plugins.filter((_, i) => i % 3 === r))

export function PluginBelts() {
  const { calm, playing } = useMotion()
  const pill = (name: string) => (
    <li key={name} className="mr-3 flex-none rounded-full px-6 py-2.5 text-[clamp(19px,2vw,28px)]/[1.5] font-medium ring-[1.5px] ring-white/55 ring-inset">
      {name}
    </li>
  )
  return (
    <div className="grid gap-3 overflow-hidden">
      {rows.map((names, r) => (
        // Each belt holds its row twice, so the loop has no seam.
        <div
          key={names[0]}
          className={calm ? 'gutter' : 'flex w-max animate-belt hover:[animation-play-state:paused]'}
          style={calm ? undefined : { animationDirection: r % 2 ? 'reverse' : 'normal', animationPlayState: playing ? undefined : 'paused' }}
        >
          <ul className={`flex ${calm ? 'flex-wrap gap-y-3' : ''}`}>{names.map(pill)}</ul>
          {!calm && (
            <ul className="flex" aria-hidden="true">
              {names.map(pill)}
            </ul>
          )}
        </div>
      ))}
    </div>
  )
}
