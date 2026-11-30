'use client'

import Link from 'next/link'
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react'
import { createPortal } from 'react-dom'
import { ArrowUpRight, X } from 'lucide-react'
import { brand, pageContent, regions } from '@/content/site'
import { ActionLinks } from '@/components/site/action-links'
import { ThemeToggle } from '@/components/site/theme-toggle'

type MobileMenuProps = {
  open: boolean
  closing: boolean
  onClose: () => void
  pathname: string
  navigation: readonly { label: string; href: string }[]
}

// Brand colours tuned per theme: deep on the white layer, light on the dark one. `darkText` is for
// small text, where the plain red would fall below 4.5:1.
const itemColors: readonly { light: string; dark: string; darkText?: string }[] = [
  { light: '#BF1938', dark: '#E81C35', darkText: '#FF5468' },
  { light: '#8A5500', dark: '#F8BA19' },
  { light: '#006F65', dark: '#00A08E' },
  { light: '#1769A5', dark: '#3D96DA' },
  { light: '#713B8E', dark: '#B57AD1' },
  { light: '#BF1938', dark: '#FF657A' },
]

const focusableSelector = 'a[href], button:not([disabled])'
const findToggle = () => document.querySelector<HTMLButtonElement>('.mobile-menu-toggle')

export function MobileMenu(props: MobileMenuProps) {
  // Portalled because the header's backdrop-filter would contain a fixed child.
  return props.open ? createPortal(<MobileMenuOverlay {...props} />, document.body) : null
}

function MobileMenuOverlay({ closing, onClose, pathname, navigation }: MobileMenuProps) {
  const overlayRef = useRef<HTMLDivElement>(null)
  const innerRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  // Place the close button exactly over the header's toggle. Runs before the scroll lock below,
  // which can change the page width where scrollbars take up space.
  useLayoutEffect(() => {
    const place = () => {
      const rect = findToggle()?.getBoundingClientRect()
      const inner = innerRef.current?.getBoundingClientRect()
      if (!rect || rect.width === 0 || !inner) return
      overlayRef.current?.style.setProperty('--toggle-x', `${rect.left + rect.width / 2 - inner.left}px`)
      overlayRef.current?.style.setProperty('--toggle-y', `${rect.top + rect.height / 2}px`)
    }
    place()
    window.addEventListener('resize', place)
    return () => window.removeEventListener('resize', place)
  }, [])

  useEffect(() => {
    const root = document.documentElement
    const page = document.querySelector<HTMLElement>('.site-frame')
    const previousOverflow = root.style.overflow
    root.style.overflow = 'hidden'
    if (page) page.inert = true
    closeRef.current?.focus({ preventScroll: true })

    return () => {
      root.style.overflow = previousOverflow
      if (page) page.inert = false
      findToggle()?.focus({ preventScroll: true })
    }
  }, [])

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === 'Escape') {
      event.preventDefault()
      onClose()
      return
    }
    if (event.key !== 'Tab') return
    const items = Array.from(event.currentTarget.querySelectorAll<HTMLElement>(focusableSelector))
      .filter((item) => item.getClientRects().length > 0)
    const first = items[0]
    const last = items[items.length - 1]
    if (!first || !last) return
    const active = document.activeElement
    if (event.shiftKey && (active === first || active === event.currentTarget)) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && active === last) {
      event.preventDefault()
      first.focus()
    }
  }

  return (
    <div
      ref={overlayRef}
      id="mobile-navigation"
      className={`mobile-menu${closing ? ' mobile-menu--closing' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      tabIndex={-1}
      onKeyDown={onKeyDown}
    >
      <div className="mobile-menu__ambient" aria-hidden="true">
        <span /><span /><span /><span /><span />
      </div>
      <div className="mobile-menu__bar" aria-hidden="true" />
      <div className="mobile-menu__inner" ref={innerRef}>
        <div className="mobile-menu__top">
          <Link className="mobile-menu__logo" href="/" aria-label="G10 Capital Partners home" onClick={onClose}>
            <img src="/brand/g10-capital-logo-light.svg" alt="" width={1136} height={440} loading="lazy" className="logo-light" />
            <img src="/brand/g10-capital-logo-dark.svg" alt="" width={1136} height={440} loading="lazy" className="logo-dark" />
          </Link>
          <button ref={closeRef} type="button" className="mobile-menu__close" aria-label="Close menu" onClick={onClose}>
            <X size={21} aria-hidden="true" />
          </button>
        </div>

        <nav className="mobile-menu__nav" aria-label="Mobile navigation">
          {navigation.map((item, index) => {
            const { light, dark, darkText = dark } = itemColors[index % itemColors.length]
            return (
              <Link
                href={item.href}
                key={item.href}
                className="mobile-menu__row"
                aria-current={pathname === item.href ? 'page' : undefined}
                onClick={onClose}
                style={{ '--item-light': light, '--item-dark': dark, '--item-dark-text': darkText, '--item-index': index } as CSSProperties}
              >
                <span className="mobile-menu__number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                <span className="mobile-menu__label">
                  <span>{item.label}</span>
                  <span className="mobile-menu__dot" aria-hidden="true" />
                </span>
                <span className="mobile-menu__arrow" aria-hidden="true"><ArrowUpRight size={17} /></span>
              </Link>
            )
          })}
        </nav>

        <div className="mobile-menu__actions">
          <ThemeToggle />
          <ActionLinks onNavigate={onClose} />
        </div>

        <div className="mobile-menu__footer">
          <div className="mobile-menu__meta">
            <span className="mobile-menu__network">{pageContent.home.networkHeading}</span>
            <span className="mobile-menu__location"><i aria-hidden="true" />{brand.location}<AccraClock /></span>
          </div>
          <div className="mobile-menu__marquee">
            <div className="mobile-menu__track">
              <RegionList />
              <RegionList duplicate />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function RegionList({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <ul aria-hidden={duplicate || undefined}>
      {regions.map((region) => <li key={region}>{region}<i aria-hidden="true" /></li>)}
    </ul>
  )
}

function AccraClock() {
  const [time, setTime] = useState<string | null>(null)

  useEffect(() => {
    const format = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Accra' })
    const update = () => setTime(format.format(new Date()))
    update()
    const interval = window.setInterval(update, 15_000)
    return () => window.clearInterval(interval)
  }, [])

  return time ? <span className="mobile-menu__clock" aria-hidden="true">{` · ${time} GMT`}</span> : null
}
