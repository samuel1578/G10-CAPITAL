import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

export function ContactCta({
  heading = "Let's talk",
  text,
  businessLabel = 'Seek capital',
  providerLabel = 'Share your criteria',
}: {
  heading?: string
  text?: string
  businessLabel?: string
  providerLabel?: string
}) {
  return (
    <section className="section section--cta">
      <div className="page-width">
        <div className="section-heading"><p className="eyebrow"><span className="eyebrow__dot" />Let&apos;s talk</p><h2>{heading}</h2>{text && <p className="body-large">{text}</p>}</div>
        <div className="cta-buttons">
          <Link className="button button--primary button--large" href="/contact?type=business">{businessLabel}<ArrowUpRight size={16} /></Link>
          <Link className="button button--outline button--large" href="/contact?type=provider">{providerLabel}<ArrowUpRight size={16} /></Link>
        </div>
      </div>
    </section>
  )
}
