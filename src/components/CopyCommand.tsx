import { useRef } from 'react'
import { useCopy } from '../useCopy'

export function CopyCommand({ command }: { command: string }) {
  const code = useRef<HTMLElement>(null)
  const { label, copy } = useCopy(command, code)
  return (
    <div className="gutter flex items-center gap-3.5 bg-[#0d1b63] py-3.5">
      <code ref={code} className="flex-1 text-[clamp(15px,2vw,28px)]/[1.5] wrap-anywhere">
        {command}
      </code>
      <button type="button" onClick={copy} aria-live="polite" className="min-h-12 rounded-full bg-white px-5.5 text-[17px] font-semibold text-[#1b38b8] hover:bg-coral hover:text-night">
        {label}
      </button>
    </div>
  )
}
