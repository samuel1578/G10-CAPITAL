'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'

const playedKey = (name: string) => `g10-motion-${name}`

function hasPlayed(name?: string) {
  if (!name) return false
  try {
    return sessionStorage.getItem(playedKey(name)) === '1'
  } catch {
    return false
  }
}

function markPlayed(name?: string) {
  if (!name) return
  try {
    sessionStorage.setItem(playedKey(name), '1')
  } catch {
    // Storage is blocked: the moment simply plays again next time.
  }
}

/**
 * Plays a CSS entrance once, when the element scrolls into view.
 * The server renders the finished state. The start state is set only while the element is offscreen,
 * so content never flashes and stays complete without JavaScript, on mobile and with reduced motion.
 */
export function Enter({
  children,
  className = '',
  amount = 0.3,
  oncePerSession,
}: {
  children: ReactNode
  className?: string
  amount?: number
  oncePerSession?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [state, setState] = useState<'armed' | 'run' | undefined>()

  useEffect(() => {
    const element = ref.current
    if (!element || typeof IntersectionObserver === 'undefined') return
    if (!window.matchMedia('(min-width: 901px) and (prefers-reduced-motion: no-preference)').matches) return
    if (hasPlayed(oncePerSession)) return

    let armed = false
    const observer = new IntersectionObserver(
      (entries) => {
        const ratio = entries[entries.length - 1].intersectionRatio
        if (!armed) {
          // Already visible on load: leave the finished state alone.
          if (ratio > 0) return observer.disconnect()
          armed = true
          setState('armed')
        } else if (ratio >= amount) {
          setState('run')
          markPlayed(oncePerSession)
          observer.disconnect()
        }
      },
      { threshold: [0, amount] },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [amount, oncePerSession])

  return <div ref={ref} className={className} data-enter={state}>{children}</div>
}
