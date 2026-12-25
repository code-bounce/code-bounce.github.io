import { useState } from 'react'

export function useMode() {
  const [dark, setDark] = useState(document.documentElement.dataset.mode === 'dark')
  const toggle = () => {
    const next = !dark
    if (next) document.documentElement.dataset.mode = 'dark'
    else delete document.documentElement.dataset.mode
    try {
      localStorage.setItem('mode', next ? 'dark' : 'light')
    } catch {
      // Private windows can refuse storage. The mode still changes for this visit.
    }
    setDark(next)
  }
  return { dark, toggle }
}
