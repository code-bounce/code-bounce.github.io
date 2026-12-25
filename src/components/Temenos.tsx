import { links, plugins } from '../content'
import { ButtonLink } from './Button'
import { CopyCommand } from './CopyCommand'
import { DotField } from './DotField'
import { PluginBelts } from './PluginBelts'
import { RequestCounter } from './RequestCounter'

const caption = 'max-w-[32em] text-[clamp(17px,1.35vw,20px)]/[1.45]'

export function Temenos() {
  return (
    <section id="temenos" className="overflow-hidden bg-panel text-white">
      <div className="gutter">
        <div className="grid items-end gap-x-[6vw] gap-y-7 pt-[clamp(56px,6.5vw,104px)] pb-[clamp(36px,4vw,64px)] lg:grid-cols-[7fr_5fr]">
          <h2 className="text-[clamp(50px,8vw,128px)] leading-[0.92] font-semibold tracking-[-0.05em]">Temenos JS</h2>
          <div>
            <p className="max-w-[34em] text-[clamp(19px,1.7vw,24px)]/[1.45]">
              I was setting up login, validation, errors and jobs again for every new backend before I could write the
              real code. So I put them in one place, on top of Bun and Elysia, and made it open source.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href={links.docs}>Read the docs</ButtonLink>
              <ButtonLink href={links.source} outline>
                Source code
              </ButtonLink>
            </div>
          </div>
        </div>
        <div className="grid gap-x-[6vw] gap-y-10 border-t border-white/35 py-[clamp(32px,3.4vw,52px)] lg:grid-cols-[7fr_5fr]">
          <RequestCounter />
          <div className="grid content-start gap-3">
            <div className="figure-xl">{plugins.length}</div>
            <p className={caption}>official plugins. Changing the service behind your app changes one line.</p>
          </div>
        </div>
      </div>
      <div className="pb-[clamp(36px,4vw,60px)]">
        <PluginBelts />
      </div>
      <div className="bg-field">
        <DotField />
        <div className="gutter flex flex-wrap items-end justify-between gap-x-[6vw] gap-y-3 py-[clamp(24px,2.4vw,40px)]">
          <div className="figure-xl">20,000</div>
          <p className={caption}>
            connections held open at once by three copies of an app on one 4-core machine, with no messages lost. Each
            dot is one of them. Press the field to send a message.{' '}
            <a className="link" href={links.loadTest}>
              The load test
            </a>
          </p>
        </div>
      </div>
      <CopyCommand command="bunx temenos new my-api" />
    </section>
  )
}
