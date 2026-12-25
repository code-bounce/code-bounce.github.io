import { useMode } from '../mode'
import { useMotion } from '../motion'

const icon = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  className: 'size-5.5',
  'aria-hidden': true,
} as const
const round = 'grid size-11 place-items-center rounded-full hover:text-brand'

export function Nav() {
  const { dark, toggle } = useMode()
  const motion = useMotion()
  return (
    <nav aria-label="Main" className="flex items-center gap-x-3.5 py-4 text-base sm:gap-x-8 sm:text-[17px]">
      {[
        ['Experience', '#experience'],
        ['Temenos', '#temenos'],
        ['Contact', '#contact'],
      ].map(([label, href]) => (
        <a key={href} href={href} className="inline-flex min-h-11 items-center hover:text-brand">
          {label}
        </a>
      ))}
      <div className="-mr-2.5 ml-auto flex">
        {!motion.calm && (
          <button type="button" className={round} onClick={motion.toggle} aria-label={motion.playing ? 'Pause motion' : 'Play motion'}>
            <svg {...icon}>{motion.playing ? <path d="M9 5v14M15 5v14" /> : <path d="M7 4.5v15l12-7.5z" />}</svg>
          </button>
        )}
        <button type="button" className={round} onClick={toggle} aria-pressed={dark} aria-label="Dark mode">
          <svg {...icon}>
            {dark ? (
              <path d="M12 7.8a4.2 4.2 0 1 0 0 8.4 4.2 4.2 0 0 0 0-8.4ZM12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
            ) : (
              <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z" />
            )}
          </svg>
        </button>
      </div>
    </nav>
  )
}
