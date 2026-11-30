'use client'

import Link from 'next/link'
import { useInView } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowUpRight, Pause, Play } from 'lucide-react'
import { ImageSlot } from '@/components/image-slot'
import { homeHeroSlides } from '@/config/images'
import { brand, pageContent } from '@/content/site'

// Words of the heading lit by each slide: Connecting / Ghanaian / businesses / with the right / capital.
const beatLengths = [1, 1, 1, 3, 1]
const accents = ['red', 'gold', 'teal', 'blue', 'violet'] as const
const slideSeconds = 2
const loopsBeforeRest = 2
const total = homeHeroSlides.length

function beatOfWord(wordIndex: number) {
  let end = 0
  for (let beat = 0; beat < beatLengths.length; beat++) {
    end += beatLengths[beat]
    if (wordIndex < end) return beat
  }
  return beatLengths.length - 1
}

const headingWords = pageContent.home.heading.split(' ').map((word, index) => ({ word, beat: beatOfWord(index) }))
const pad = (value: number) => String(value).padStart(2, '0')
const addTo = (value: number) => (list: number[]) => (list.includes(value) ? list : [...list, value])

export function HomeHero() {
  const visualRef = useRef<HTMLDivElement>(null)
  const inView = useInView(visualRef, { amount: 0.2 })
  const [index, setIndex] = useState(0)
  const [pending, setPending] = useState<number | null>(null)
  const [loaded, setLoaded] = useState<number[]>([])
  const [failed, setFailed] = useState<number[]>([])
  const [autoplay, setAutoplay] = useState(false)
  const [paused, setPaused] = useState(false)
  const [loops, setLoops] = useState(0)
  const [rested, setRested] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)

  // No automatic motion or extra downloads for reduced motion or data saver.
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
    const update = () => setAutoplay(!query.matches && !connection?.saveData)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  // Switch only once the image has loaded, so the image and text always change together.
  useEffect(() => {
    if (pending === null) return
    if (loaded.includes(pending)) {
      setIndex(pending)
      setPending(null)
    } else if (failed.includes(pending)) {
      const order = Array.from({ length: total }, (_, step) => (pending + step) % total)
      setPending(order.find((slide) => !failed.includes(slide) && slide !== index) ?? null)
    }
  }, [pending, loaded, failed, index])

  let next = (index + 1) % total
  while (failed.includes(next) && next !== index) next = (next + 1) % total

  // Autoplay fetches one slide ahead at a time. Nothing beyond that is downloaded.
  const firstSettled = loaded.includes(0) || failed.includes(0)
  const running = autoplay && !paused && !rested
  const fetchAhead = running && inView && firstSettled
  const isMounted = (slide: number) =>
    slide === 0 || slide === index || slide === pending || loaded.includes(slide) || (fetchAhead && slide === next)

  const playing = fetchAhead && !hovered && !focused && pending === null && next !== index

  // After the last loop, stop on the final image with the whole heading in its normal colour.
  function finishSlide() {
    if (next === index) return
    if (next < index) {
      if (loops + 1 >= loopsBeforeRest) return setRested(true)
      setLoops(loops + 1)
    }
    setPending(next)
  }

  function choose(slide: number) {
    if (slide !== index) setPending(slide)
    if (rested) {
      // Choosing an image after the slideshow has ended should not restart it.
      setRested(false)
      setLoops(0)
      setPaused(true)
    }
  }

  function togglePlay() {
    if (!rested) return setPaused((value) => !value)
    setRested(false)
    setLoops(0)
    setPaused(false)
    setPending(next)
  }

  return (
    <section className="home-hero page-width" data-accent={accents[index % accents.length]}>
      <div className="home-hero__copy">
        <p className="eyebrow"><span className="eyebrow__dot" />{pageContent.home.eyebrow}</p>
        <h1 className={rested ? 'is-rested' : undefined}>
          {headingWords.map(({ word, beat }, position) => (
            <span className={`hero-beat${!rested && beat === index ? ' is-active' : ''}`} key={position}>
              {position < headingWords.length - 1 ? `${word} ` : word}
            </span>
          ))}
        </h1>
        <p className="hero-copy">{pageContent.home.intro}</p>
        <div className="hero-actions">
          <Link className="button button--primary button--large" href="/contact?type=business">Seek capital <ArrowUpRight size={16} /></Link>
          <Link className="button button--outline button--large" href="/contact?type=provider">Share your criteria <ArrowUpRight size={16} /></Link>
        </div>
        <div className="hero-location"><span />{brand.location}</div>
      </div>
      <div className="home-hero__visual">
        <div
          ref={visualRef}
          onPointerEnter={(event) => { if (event.pointerType === 'mouse') setHovered(true) }}
          onPointerLeave={() => setHovered(false)}
          onFocus={(event) => setFocused(event.target.matches(':focus-visible'))}
          onBlur={() => setFocused(false)}
        >
            <div className="hero-slides">
              {homeHeroSlides.map((id, slide) => (
                <div className={`hero-slide${slide === index ? ' is-active' : ''}`} key={id}>
                  {isMounted(slide) && (
                    <ImageSlot
                      id={id}
                      onLoad={() => setLoaded(addTo(slide))}
                      onError={() => setFailed(addTo(slide))}
                    />
                  )}
                </div>
              ))}
            </div>
          <div className="hero-controls" role="group" aria-label="Hero images">
            {homeHeroSlides.map((id, slide) => (
              <button
                type="button"
                key={id}
                className={`hero-segment${slide < index ? ' is-done' : ''}${slide === index ? ' is-active' : ''}`}
                aria-label={`Show image ${slide + 1} of ${total}`}
                aria-current={slide === index ? 'true' : undefined}
                onClick={() => choose(slide)}
              >
                <span className="hero-segment__track">
                  <span
                    className="hero-segment__fill"
                    style={slide === index && autoplay && !rested
                      ? {
                          animationName: 'hero-progress',
                          animationDuration: `${slideSeconds}s`,
                          animationTimingFunction: 'linear',
                          animationFillMode: 'both',
                          animationPlayState: playing ? 'running' : 'paused',
                        }
                      : undefined}
                    onAnimationEnd={finishSlide}
                  />
                </span>
              </button>
            ))}
            {autoplay && (
              <button type="button" className="hero-pause" aria-label={running ? 'Pause slideshow' : 'Play slideshow'} onClick={togglePlay}>
                {running ? <Pause size={12} aria-hidden="true" /> : <Play size={12} aria-hidden="true" />}
              </button>
            )}
          </div>
          <div className="visual-caption"><span>{pad(index + 1)} / {pad(total)}</span><span>ACCRA, GHANA</span></div>
        </div>
      </div>
      <a className="hero-scroll" href="#who-we-are"><ArrowDown size={15} />Scroll to explore</a>
    </section>
  )
}
