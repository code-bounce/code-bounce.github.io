import { facts, links } from '../content'
import { ButtonLink } from './Button'
import { HalftoneName } from './HalftoneName'
import { Nav } from './Nav'

const NAME = ['Akhil', 'Raj']

export function Hero() {
  return (
    <header className="gutter flex min-h-[min(100svh,960px)] flex-col">
      <Nav />
      <div className="grid gap-x-[6vw] gap-y-9 pt-[clamp(20px,4vh,48px)] pb-12 lg:grid-cols-[7fr_5fr]">
        <div>
          <p className="max-w-[17em] text-[clamp(30px,3.7vw,54px)] leading-[1.1] font-semibold text-balance tracking-[-0.035em]">
            I build web products end to end, from the first screen to the last query.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="#experience">See the work</ButtonLink>
            <ButtonLink href={links.github} outline>
              GitHub
            </ButtonLink>
          </div>
        </div>
        <dl className="grid content-start text-[17px]/[1.45]">
          {facts.map(({ label, value }) => (
            <div key={label} className="grid grid-cols-[5.4em_1fr] border-t border-line py-3.5 not-first:hidden first:border-b sm:not-first:grid sm:first:border-b-0 sm:last:border-b">
              <dt className="font-semibold text-brand">{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="mt-auto">
        <HalftoneName words={NAME} />
      </div>
    </header>
  )
}
