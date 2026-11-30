'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'

/**
 * Pagination dots for a CSS scroll-snap row. The scrolling element is the descendant with the
 * `swipe-track` class. It is only a swiper at 640px and below; above that the dots are hidden.
 */
export function Swipe({ children, count, label }: { children: ReactNode; count: number; label: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)

  const getTrack = () => ref.current?.querySelector<HTMLElement>('.swipe-track') ?? null
  // Distance the track must scroll to bring a card to its resting position.
  const offsetOf = (track: HTMLElement, card: Element) =>
    card.getBoundingClientRect().left - track.getBoundingClientRect().left - parseFloat(getComputedStyle(track).paddingLeft)

  useEffect(() => {
    const track = getTrack()
    if (!track) return
    let frame = 0

    const update = () => {
      frame = 0
      const maxScroll = track.scrollWidth - track.clientWidth
      if (maxScroll <= 1) return setActive(0)
      // The last card rests against the right edge, so it never reaches the start position.
      if (track.scrollLeft >= maxScroll - 2) return setActive(track.children.length - 1)
      const distances = Array.from(track.children, (card) => Math.abs(offsetOf(track, card)))
      setActive(distances.indexOf(Math.min(...distances)))
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update) }

    track.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      track.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  function show(index: number) {
    const track = getTrack()
    const card = track?.children[index]
    if (!track || !card) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    track.scrollBy({ left: offsetOf(track, card), behavior: reduced ? 'auto' : 'smooth' })
  }

  return (
    <div className="swipe" ref={ref}>
      {children}
      <div className="swipe-dots" role="group" aria-label={label}>
        {Array.from({ length: count }, (_, index) => (
          <button
            type="button"
            key={index}
            className={index === active ? 'is-active' : undefined}
            aria-label={`Show card ${index + 1} of ${count}`}
            aria-current={index === active ? 'true' : undefined}
            onClick={() => show(index)}
          />
        ))}
      </div>
    </div>
  )
}
