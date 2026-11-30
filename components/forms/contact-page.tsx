'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { ArrowUpRight } from 'lucide-react'
import { ConnectionScene } from '@/components/motion/connection-scene'
import { ContactIcon } from '@/components/motion/contact-icons'
import { ContactForm } from '@/components/forms/contact-form'
import { SiteFrame } from '@/components/site/site-frame'
import { brand, pageContent } from '@/content/site'

export function ContactPage({ defaultType }: { defaultType: 'business' | 'provider' }) {
  const [type, setType] = useState(defaultType)
  const [switched, setSwitched] = useState(false)
  const router = useRouter()
  const pathname = usePathname()

  function changeType(next: 'business' | 'provider') {
    if (next !== type) setSwitched(true)
    setType(next)
    router.replace(`${pathname}?type=${next}`, { scroll: false })
  }

  return (
    <SiteFrame accent={type === 'provider' ? 'violet' : 'red'}>
      <main id="main-content">
        <section className="contact-intro page-width">
          <div>
          <p className="eyebrow"><span className="eyebrow__dot" />Let's talk</p>
          <h1>{pageContent.contact.heading}</h1>
          <p className="hero-copy">{pageContent.contact.intro}</p>
          </div>
          <ConnectionScene active={type} />
        </section>
        <section className="page-width contact-layout">
          <div className="contact-form-panel">
            <div className="contact-switch" data-type={type} role="group" aria-label="Choose enquiry type">
              <button type="button" onClick={() => changeType('business')} className={type === 'business' ? 'is-active' : ''} aria-pressed={type === 'business'}>I am seeking capital</button>
              <button type="button" onClick={() => changeType('provider')} className={type === 'provider' ? 'is-active' : ''} aria-pressed={type === 'provider'}>I am a capital provider</button>
            </div>
            <div className="form-swap" key={type} data-switched={switched ? type : undefined}><ContactForm type={type} /></div>
          </div>
          <aside className="contact-details">
            <h2>Other ways to reach us</h2>
            <dl>
              <div><dt>Email</dt><dd className="contact-details__icon" aria-hidden="true"><ContactIcon name="email" /></dd><dd><a href={`mailto:${brand.contacts.email.slice(1, -1)}`}>{brand.contacts.email}<ArrowUpRight size={14} /></a></dd></div>
              <div><dt>Phone</dt><dd className="contact-details__icon" aria-hidden="true"><ContactIcon name="phone" /></dd><dd><a href={`tel:${brand.contacts.phone.slice(1, -1).replaceAll(' ', '')}`}>{brand.contacts.phone}<ArrowUpRight size={14} /></a></dd></div>
              <div><dt>WhatsApp</dt><dd className="contact-details__icon" aria-hidden="true"><ContactIcon name="whatsapp" /></dd><dd><a href={`https://wa.me/${brand.contacts.whatsapp.slice(1, -1).replaceAll(/\D/g, '')}`}>{brand.contacts.whatsapp}<ArrowUpRight size={14} /></a></dd></div>
              <div><dt>Office</dt><dd className="contact-details__icon" aria-hidden="true"><ContactIcon name="office" /></dd><dd>{brand.contacts.office}</dd></div>
            </dl>
            <div className="contact-assurance"><p>{brand.disclaimer}</p><Link href="/how-it-works">How It Works <ArrowUpRight size={14} /></Link></div>
          </aside>
        </section>
      </main>
    </SiteFrame>
  )
}
