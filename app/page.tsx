import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { ImageSlot } from '@/components/image-slot'
import { HomeHero } from '@/components/site/home-hero'
import { ConnectedSteps } from '@/components/site/connected-steps'
import { ServiceCard } from '@/components/site/service-card'
import { SiteFrame } from '@/components/site/site-frame'
import { Enter } from '@/components/motion/enter'
import { Swipe } from '@/components/motion/swipe'
import { pageContent, processSteps, regions, services } from '@/content/site'

export const metadata = {
  title: 'Connecting Ghanaian businesses with the right capital',
  description: pageContent.home.intro,
}

export default function HomePage() {
  return (
    <SiteFrame accent="red">
      <main id="main-content">
        <HomeHero />

        <section className="section section--soft" id="who-we-are">
          <div className="page-width split-section">
            <Enter className="split-section__image enter-photo" amount={0.4}><ImageSlot id="home-who-we-are" /></Enter>
            <div className="split-section__content">
              <p className="eyebrow"><span className="section-index">01</span>Who we are</p>
              <h2>{pageContent.home.whoHeading}</h2>
              <p className="body-large">{pageContent.home.whoText}</p>
              <Link className="text-link" href="/about">About G10 Capital Partners <ArrowRight size={16} /></Link>
            </div>
          </div>
        </section>

        <section className="section page-width">
          <div className="section-heading section-heading--row">
            <div><p className="eyebrow"><span className="section-index">02</span>Our work</p><h2>{pageContent.home.servicesHeading}</h2></div>
            <p className="section-heading__aside">Capital facilitation and investor introductions</p>
          </div>
          <Swipe count={services.length} label="Services">
            <Enter className="service-grid swipe-track">
              {services.map((service, index) => <ServiceCard key={service.title} index={`0${index + 1}`} accent={(['red', 'gold', 'teal'] as const)[index]} href={['/businesses', '/capital-providers', '/businesses'][index]} {...service} />)}
            </Enter>
          </Swipe>
        </section>

        <section className="network-band">
          <div className="page-width network-band__inner">
            <div><p className="eyebrow"><span className="section-index">03</span>Across markets</p><h2>{pageContent.home.networkHeading}</h2><p>{pageContent.home.networkText}</p></div>
            <Enter className="enter-regions" amount={0.5}><ul className="region-list">{regions.map((region) => <li key={region}>{region}</li>)}</ul></Enter>
          </div>
        </section>

        <section className="section page-width process-preview">
          <div className="section-heading section-heading--row">
            <div><p className="eyebrow"><span className="section-index">04</span>Our approach</p><h2>{pageContent.home.processHeading}</h2></div>
            <Link className="text-link" href="/how-it-works">See how it works <ArrowRight size={16} /></Link>
          </div>
          <ConnectedSteps steps={processSteps} />
        </section>

        <section className="section section--cta">
          <div className="page-width">
            <div className="section-heading"><p className="eyebrow"><span className="section-index">05</span>Let's talk</p><h2>{pageContent.home.ctaHeading}</h2></div>
            <Swipe count={2} label="Contact options"><div className="dual-cta swipe-track">
              <Link className="dual-cta__item" href="/contact?type=business"><span className="eyebrow">For businesses</span><h3>Businesses seeking capital</h3><p>Share how much you seek, how you plan to use it and your target timeline.</p><span className="dual-cta__link">Seek capital <ArrowUpRight size={16} /></span></Link>
              <Link className="dual-cta__item" href="/contact?type=provider"><span className="eyebrow">For capital providers</span><h3>Capital providers</h3><p>Share your lending or investment criteria and the types of opportunities you want to see in Ghana.</p><span className="dual-cta__link">Share your criteria <ArrowUpRight size={16} /></span></Link>
            </div></Swipe>
          </div>
        </section>
      </main>
    </SiteFrame>
  )
}
