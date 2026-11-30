'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, ArrowUpRight, LockKeyhole } from 'lucide-react'

export default function AdminSignInPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  useEffect(() => {
    if (window.localStorage.getItem('g10-demo-session') === 'active') router.replace('/admin/enquiries')
  }, [router])

  function enterDemo() {
    window.localStorage.setItem('g10-demo-session', 'active')
    router.push('/admin/enquiries')
  }

  return (
    <main className="admin-signin" id="main-content">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Link className="admin-signin__back" href="/"><ArrowLeft size={15} />Back to site</Link>
      <div className="admin-signin__card">
        <Link className="admin-brand admin-brand--signin" href="/"><span>G10</span><small>CAPITAL PARTNERS</small></Link>
        <p className="eyebrow"><span className="eyebrow__dot" />Staff area</p>
        <h1>Staff sign in</h1>
        <form onSubmit={(event) => event.preventDefault()}>
          <label className="form-field" htmlFor="staff-email">Email<input id="staff-email" type="email" autoComplete="username" value={email} onChange={(event) => setEmail(event.target.value)} /></label>
          <label className="form-field" htmlFor="staff-password">Password<input id="staff-password" type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} /></label>
          <button type="submit" className="button button--outline button--large" disabled><LockKeyhole size={16} />Sign in</button>
        </form>
        <div className="admin-demo-divider"><span />or<span /></div>
        <button className="button button--primary button--large admin-demo-button" onClick={enterDemo} type="button">Enter demo <ArrowUpRight size={16} /></button>
        <p className="admin-signin__note">In demo mode you can enter without an account. Sample enquiries are stored in this browser.</p>
      </div>
    </main>
  )
}
