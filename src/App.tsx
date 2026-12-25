import { CopyEmail } from './components/CopyEmail'
import { Experience } from './components/Experience'
import { Hero } from './components/Hero'
import { sectionPad, sectionTitle } from './components/styles'
import { Temenos } from './components/Temenos'
import { email, links, skills } from './content'
import { MotionProvider } from './motion'

function Skills() {
  return (
    <section id="skills" className={sectionPad}>
      <h2 className={sectionTitle}>Skills</h2>
      <dl className="mt-[clamp(36px,5vw,72px)] border-t border-line">
        {skills.map(({ label, value }) => (
          <div key={label} className="grid items-baseline gap-x-[3vw] gap-y-1 border-b border-line py-[clamp(18px,2vw,30px)] lg:grid-cols-[2fr_10fr]">
            <dt className="font-semibold text-brand">{label}</dt>
            <dd className="text-[clamp(23px,2.9vw,44px)] leading-[1.2] font-medium tracking-[-0.025em]">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

function Contact() {
  const link = 'link inline-flex min-h-11 items-center hover:text-brand'
  return (
    <footer id="contact" className="gutter pt-[clamp(80px,11vw,170px)] pb-7">
      <a href={`mailto:${email}`} className="-ml-[0.03em] block pb-[0.12em] text-[26vw] leading-[0.95] font-bold tracking-[-0.055em] whitespace-nowrap text-brand hover:text-coral">
        Let’s talk
      </a>
      <CopyEmail email={email} />
      <div className="flex flex-wrap items-center gap-x-7 gap-y-1 pt-10 text-[17px] text-soft">
        <span className="mr-auto">Akhil Raj, 2026</span>
        <a className={link} href={links.linkedin}>LinkedIn</a>
        <a className={link} href={links.github}>GitHub</a>
        <a className={link} href={links.npm}>npm</a>
      </div>
    </footer>
  )
}

export function App() {
  return (
    <MotionProvider>
      <Hero />
      <main>
        <Experience />
        <Temenos />
        <Skills />
      </main>
      <Contact />
    </MotionProvider>
  )
}
