import { useRef } from 'react'
import { useCopy } from '../useCopy'

export function CopyEmail({ email }: { email: string }) {
  const address = useRef<HTMLAnchorElement>(null)
  const { label, copy } = useCopy(email, address)
  return (
    <p className="flex flex-wrap items-center gap-x-5 gap-y-3 pt-4 text-[clamp(20px,2.7vw,38px)] font-medium tracking-[-0.02em]">
      <a ref={address} href={`mailto:${email}`} className="wrap-anywhere hover:text-brand">
        {email}
      </a>
      <button type="button" onClick={copy} aria-live="polite" className="min-h-11 rounded-full bg-ink px-5 text-[17px] font-semibold tracking-normal text-page hover:bg-coral hover:text-night">
        {label}
      </button>
    </p>
  )
}
