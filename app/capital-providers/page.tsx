import { ArrowRight, Building2 } from 'lucide-react'
import { ContactCta } from '@/components/site/contact-cta'
import { PageHero } from '@/components/site/page-hero'
import { SiteFrame } from '@/components/site/site-frame'
import { Reveal, Stagger } from '@/components/motion/reveal'
import { pageContent, processProviders, providerTypes, regions } from '@/content/site'

export const metadata = {
  title: 'For Capital Providers',
  description: pageContent.providers.intro,
}

export default function ProvidersPage() {
  return (
    <SiteFrame accent="violet">
      <main id="main-content">
        <PageHero eyebrow={pageContent.providers.eyebrow} heading={pageContent.providers.heading} text={pageContent.providers.intro} image="providers-hero" action={{ label: 'Share your criteria', href: '/contact?type=provider' }} />
        <section className="section page-width provider-network">
          <div className="section-heading"><p className="eyebrow"><span className="section-index">01</span>Who we work with</p><h2>{pageContent.providers.workHeading}</h2></div>
          <Stagger className="provider-types">{providerTypes.map((type, index) => <div className="provider-type stagger-item" key={type}><span>0{index + 1}</span><Building2 size={20} strokeWidth={1.4} /><h3>{type}</h3></div>)}</Stagger>
          <div className="region-panel"><div><p className="eyebrow"><span className="section-index">02</span>Our capital network</p><h3>{pageContent.providers.networkHeading}</h3></div><div className="region-list region-list--inline">{regions.map((region) => <span key={region}>{region}</span>)}</div></div>
        </section>
        <section className="section section--soft">
          <div className="page-width">
            <div className="section-heading"><p className="eyebrow"><span className="section-index">03</span>How deal sourcing works</p><h2>{pageContent.providers.sourcingHeading}</h2></div>
            <div className="provider-process">{processProviders.map((step) => <Reveal key={step.number} className="provider-process__row"><span>{step.number}</span><div><h3>{step.title}</h3><p>{step.text}</p></div><ArrowRight size={17} /></Reveal>)}</div>
          </div>
        </section>
        <ContactCta heading={pageContent.providers.ctaHeading} text={pageContent.providers.ctaText} providerLabel="Share your criteria" />
      </main>
    </SiteFrame>
  )
}
