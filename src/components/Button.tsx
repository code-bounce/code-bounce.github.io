import type { ReactNode } from 'react'

const base =
  'inline-flex min-h-13 items-center rounded-full px-7 font-semibold transition-colors hover:bg-coral hover:text-night hover:ring-transparent'

export function ButtonLink({ href, outline, children }: { href: string; outline?: boolean; children: ReactNode }) {
  return (
    <a href={href} className={`${base} ${outline ? 'ring-[1.5px] ring-current ring-inset' : 'bg-ink text-page'}`}>
      {children}
    </a>
  )
}
