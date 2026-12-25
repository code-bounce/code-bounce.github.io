import { type RefObject, useState } from 'react'

/** Copies the text, or selects it where the browser refuses access to the clipboard. */
export function useCopy(text: string, target: RefObject<HTMLElement | null>) {
  const [label, setLabel] = useState('Copy')
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setLabel('Copied')
    } catch {
      getSelection()?.selectAllChildren(target.current!)
      setLabel('Selected')
    }
    setTimeout(() => setLabel('Copy'), 1800)
  }
  return { label, copy }
}
