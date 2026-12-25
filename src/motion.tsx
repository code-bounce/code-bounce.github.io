import { createContext, type ReactNode, useContext, useState } from 'react'

// Visitors who turn animations off on their device get a still page. Everyone else can pause it.
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches

const Motion = createContext({ calm, playing: !calm, toggle: () => {} })

export function MotionProvider({ children }: { children: ReactNode }) {
  const [playing, setPlaying] = useState(!calm)
  return <Motion value={{ calm, playing, toggle: () => setPlaying((p) => !p) }}>{children}</Motion>
}

export const useMotion = () => useContext(Motion)
