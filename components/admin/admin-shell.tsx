'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useEffect, useState, type ReactNode } from 'react'
import { ArrowLeft, LayoutList, Menu, X } from 'lucide-react'
import { brand } from '@/content/site'

export function AdminGuard({ children }: { children: ReactNode }) {
  const router = useRouter()
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if (window.localStorage.getItem('g10-demo-session') !== 'active') {
      router.replace('/admin')
    } else {
      setReady(true)
    }
  }, [router])

  return ready ? children : <div className="admin-loading" aria-label="Loading staff area" />
}

export function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const [menuOpen, setMenuOpen] = useState(false)

  function signOut() {
    window.localStorage.removeItem('g10-demo-session')
    router.replace('/admin')
  }

  const links = [{ href: '/admin/enquiries', label: 'Enquiries', Icon: LayoutList }]

  return (
    <div className="admin-shell">
      <a className="skip-link" href="#admin-content">Skip to content</a>
      <aside className="admin-sidebar">
        <Link className="admin-brand" href="/"><span>G10</span><small>CAPITAL PARTNERS</small></Link>
        <span className="admin-sidebar__label">Staff area</span>
        <nav aria-label="Staff navigation">{links.map(({ href, label, Icon }) => <Link key={href} href={href} className={pathname.startsWith(href) ? 'is-active' : ''}><Icon size={17} />{label}</Link>)}</nav>
        <div className="admin-sidebar__bottom">
          <div className="admin-user"><span>DU</span><div><strong>Demo user</strong><small>Analyst</small></div></div>
          <button type="button" onClick={signOut}><ArrowLeft size={16} />Sign out</button>
        </div>
      </aside>
      <div className="admin-main">
        <header className="admin-topbar">
          <button className="admin-mobile-menu" type="button" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>{menuOpen ? <X size={20} /> : <Menu size={20} />}</button>
          <Link href="/" className="admin-topbar__brand"><strong>G10</strong><span>Capital Partners</span></Link>
          <span className="admin-topbar__context">{brand.location}</span>
        </header>
        {menuOpen && <div className="admin-mobile-panel"><nav aria-label="Staff navigation">{links.map(({ href, label, Icon }) => <Link key={href} href={href} onClick={() => setMenuOpen(false)}><Icon size={17} />{label}</Link>)}</nav><button type="button" onClick={signOut}>Sign out</button></div>}
        <main className="admin-content" id="admin-content">{children}</main>
      </div>
    </div>
  )
}
