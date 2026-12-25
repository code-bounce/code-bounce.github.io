import { jobs } from '../content'
import { useMotion } from '../motion'
import { sectionPad, sectionTitle } from './styles'

type Flow = (typeof jobs)[number]['flow']

/** The steps on one line, with a dot travelling along it. On a phone they stack. */
function Steps({ flow }: { flow: Flow }) {
  const { calm, playing } = useMotion()
  return (
    <figure className="mt-[clamp(32px,4vw,60px)]">
      <figcaption className="mb-5 text-[17px] text-soft">{flow.caption}</figcaption>
      <div className="relative">
        <div aria-hidden="true" className="absolute inset-x-0 top-[9px] hidden h-0.5 bg-brand sm:block">
          {!calm && (
            <span
              className="absolute top-1/2 -mt-2.5 -ml-2.5 size-5 animate-travel rounded-full bg-coral"
              style={{ animationPlayState: playing ? undefined : 'paused' }}
            />
          )}
        </div>
        <ol className="grid border-l-2 border-brand sm:grid-cols-4 sm:border-0">
          {flow.steps.map((step) => (
            <li key={step.name} className="relative pb-6 pl-6 last:pb-0 sm:pt-8 sm:pr-4 sm:pb-0 sm:pl-0">
              <span aria-hidden="true" className="absolute top-1.5 -left-[11px] size-5 rounded-full border-[5px] border-brand bg-page sm:top-0 sm:left-0" />
              <b className="block text-[clamp(23px,2.5vw,38px)] leading-[1.15] font-semibold tracking-[-0.03em]">{step.name}</b>
              <span className="text-[17px] text-soft">{step.detail}</span>
            </li>
          ))}
        </ol>
      </div>
    </figure>
  )
}

export function Experience() {
  return (
    <section id="experience" className={`${sectionPad} pb-[clamp(56px,7vw,112px)]`}>
      <h2 className={sectionTitle}>Experience</h2>
      <p className="mt-4 mb-[clamp(36px,5vw,72px)] text-[clamp(19px,1.7vw,24px)] text-soft">
        Software Development Engineer 2 at Tekenlight Solutions, Bengaluru, since October 2021
      </p>
      {jobs.map((job) => (
        <article key={job.title} className="border-t border-line py-[clamp(36px,4.6vw,72px)]">
          <div className="grid gap-x-[6vw] gap-y-6 lg:grid-cols-[7fr_5fr]">
            <div>
              <p className="mb-3 font-semibold text-brand">{job.role}</p>
              <h3 className="text-[clamp(32px,4.7vw,74px)] leading-[1.03] font-semibold tracking-[-0.04em]">{job.title}</h3>
              <p className="mt-5 max-w-[28em] text-[clamp(19px,1.7vw,24px)]/[1.45]">{job.text}</p>
            </div>
            <ul className="content-end text-[17px]/[1.45] lg:grid">
              {job.did.map((item) => (
                <li key={item} className="border-t border-line py-3 last:border-b">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <Steps flow={job.flow} />
        </article>
      ))}
    </section>
  )
}
