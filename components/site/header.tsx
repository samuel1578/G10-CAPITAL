'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { navigation } from '@/content/site'
import { ActionLinks } from '@/components/site/action-links'
import { MobileMenu } from '@/components/site/mobile-menu'
import { ThemeToggle } from '@/components/site/theme-toggle'

const logoSource = 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-sZyQ99CuPUXy1Np9cPDaS3Vsl3OaId.png'

function BrandMark() {
  return (
    <Link className="brand-mark" href="/" aria-label="G10 Capital Partners home">
      <span className="brand-mark__image-wrap">
        <img src={logoSource} alt="" width={1136} height={440} className="brand-mark__image logo-light" />
        <img src="/brand/logo-dark.svg" alt="" width={1136} height={440} loading="lazy" className="brand-mark__image logo-dark" />
      </span>
    </Link>
  )
}

// Matches the overlay fade-out in globals.css.
const menuExitMs = 180

export function Header() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [menuClosing, setMenuClosing] = useState(false)
  const exitTimer = useRef<number | null>(null)
  const isOpen = useRef(false)

  useEffect(() => { isOpen.current = menuOpen }, [menuOpen])

  const finishClose = useCallback(() => {
    if (exitTimer.current !== null) window.clearTimeout(exitTimer.current)
    exitTimer.current = null
    setMenuOpen(false)
    setMenuClosing(false)
  }, [])

  const closeMenu = useCallback(() => {
    if (!isOpen.current || exitTimer.current !== null) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return finishClose()
    setMenuClosing(true)
    exitTimer.current = window.setTimeout(finishClose, menuExitMs)
  }, [finishClose])

  useEffect(() => () => {
    if (exitTimer.current !== null) window.clearTimeout(exitTimer.current)
    exitTimer.current = null
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => closeMenu(), [pathname, closeMenu])

  // The overlay is for small screens only.
  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 901px)')
    const onChange = () => { if (desktop.matches) finishClose() }
    desktop.addEventListener('change', onChange)
    return () => desktop.removeEventListener('change', onChange)
  }, [finishClose])

  return (
    <header className={`site-header${scrolled ? ' site-header--scrolled' : ''}`}>
      <div className="site-header__inner page-width">
        <BrandMark />
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <Link
              href={item.href}
              key={item.href}
              aria-current={pathname === item.href ? 'page' : undefined}
              className={pathname === item.href ? 'is-current' : ''}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="desktop-header-actions">
          <ThemeToggle compact />
          <ActionLinks />
        </div>
        <button
          className="mobile-menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => { if (menuOpen) closeMenu(); else setMenuOpen(true) }}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
      <MobileMenu open={menuOpen} closing={menuClosing} onClose={closeMenu} pathname={pathname} navigation={navigation} />
    </header>
  )
}
