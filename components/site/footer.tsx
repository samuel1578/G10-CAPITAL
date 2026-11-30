import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { brand, legalLinks, navigation } from '@/content/site'

const logoSource = 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-sZyQ99CuPUXy1Np9cPDaS3Vsl3OaId.png'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-width">
        <div className="site-footer__top">
          <div className="site-footer__identity">
            <Link className="footer-brand" href="/" aria-label="G10 Capital Partners home">
              <span className="footer-brand__image-wrap"><img src={logoSource} alt="" width={1136} height={440} className="logo-light" /><img src="/brand/logo-dark.svg" alt="" width={1136} height={440} loading="lazy" className="logo-dark" /></span>
            </Link>
            <p>{brand.blurb}</p>
          </div>
          <div className="footer-column">
            <h2>Explore</h2>
            {navigation.map((item) => <Link href={item.href} key={item.href}>{item.label}</Link>)}
          </div>
          <div className="footer-column">
            <h2>Contact</h2>
            <a href={`mailto:${brand.contacts.email.slice(1, -1)}`}>{brand.contacts.email}</a>
            <a href={`tel:${brand.contacts.phone.slice(1, -1).replaceAll(' ', '')}`}>{brand.contacts.phone}</a>
            <a href={`https://wa.me/${brand.contacts.whatsapp.slice(1, -1).replaceAll(/\D/g, '')}`}>WhatsApp: {brand.contacts.whatsapp}</a>
            <span>{brand.contacts.office}</span>
            <a href={brand.contacts.linkedin} aria-label="LinkedIn">LinkedIn <ArrowUpRight size={13} /></a>
          </div>
          <div className="footer-column footer-column--legal">
            <h2>Legal</h2>
            {legalLinks.map((item) => <Link href={item.href} key={item.href}>{item.label}</Link>)}
          </div>
        </div>
        <div className="site-footer__disclaimer">
          <p>{brand.disclaimer}</p>
        </div>
        <div className="site-footer__bottom">
          <span>© {new Date().getFullYear()} G10 Capital Partners. All rights reserved.</span>
          <span>Accra, Ghana</span>
        </div>
      </div>
    </footer>
  )
}
