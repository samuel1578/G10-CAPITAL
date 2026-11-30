import Link from 'next/link'
import { ArrowRight, Check } from 'lucide-react'
import { ImageSlot } from '@/components/image-slot'
import { ContactCta } from '@/components/site/contact-cta'
import { PageHero } from '@/components/site/page-hero'
import { ProcessSteps } from '@/components/site/process-steps'
import { ServiceCard } from '@/components/site/service-card'
import { SiteFrame } from '@/components/site/site-frame'
import { Reveal, Stagger } from '@/components/motion/reveal'
import { businessServices, pageContent, processSteps } from '@/content/site'

export const metadata = {
  title: 'For Businesses',
  description: pageContent.businesses.intro,
}

export default function BusinessesPage() {
  return (
    <SiteFrame accent="blue">
      <main id="main-content">
        <PageHero eyebrow={pageContent.businesses.eyebrow} heading={pageContent.businesses.heading} text={pageContent.businesses.intro} image="businesses-hero" action={{ label: 'Seek capital', href: '/contact?type=business' }} />
        <section className="section page-width">
          <div className="section-heading"><p className="eyebrow"><span className="section-index">01</span>For businesses</p><h2>{pageContent.businesses.helpHeading}</h2></div>
          <Stagger className="service-grid service-grid--two">{businessServices.map((service, index) => <div key={service.title} className="stagger-item"><ServiceCard index={`0${index + 1}`} {...service} /></div>)}</Stagger>
        </section>
        <section className="section section--soft">
          <div className="page-width split-section split-section--reverse">
            <Reveal className="split-section__content">
              <p className="eyebrow"><span className="section-index">02</span>What to share with us</p><h2>{pageContent.businesses.shareHeading}</h2>
              <ul className="check-list">{['How much you seek', 'How you plan to use it', 'Your target timeline'].map((item) => <li key={item}><span><Check size={15} /></span>{item}</li>)}</ul>
            </Reveal>
            <Reveal className="split-section__image"><ImageSlot id="businesses-prepare" /></Reveal>
          </div>
        </section>
        <section className="section page-width">
          <div className="section-heading"><p className="eyebrow"><span className="section-index">03</span>Investment readiness</p><h2>{pageContent.businesses.prepareHeading}</h2></div>
          <div className="prepare-grid"><ImageSlot id="businesses-prepare" sizes="(min-width: 1264px) 650px, (min-width: 901px) 50vw, (min-width: 641px) 405px, 112vw" /><div className="prepare-list">{['Financial records', 'Governance documents', 'Compliance documents'].map((item, index) => <div key={item}><span>0{index + 1}</span><h3>{item}</h3><ArrowRight size={16} /></div>)}</div></div>
        </section>
        <section className="section section--soft"><div className="page-width"><div className="section-heading"><p className="eyebrow"><span className="section-index">04</span>Our approach</p><h2>How an introduction works</h2></div><ProcessSteps steps={processSteps} /></div></section>
        <ContactCta heading={pageContent.businesses.ctaHeading} text={pageContent.businesses.ctaText} businessLabel="Seek capital" />
      </main>
    </SiteFrame>
  )
}
