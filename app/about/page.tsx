import { PageHero } from '@/components/site/page-hero'
import { SiteFrame } from '@/components/site/site-frame'
import { ImageSlot } from '@/components/image-slot'
import { ContactCta } from '@/components/site/contact-cta'
import { Reveal } from '@/components/motion/reveal'
import { pageContent } from '@/content/site'

export const metadata = {
  title: 'About',
  description: pageContent.about.intro,
}

export default function AboutPage() {
  return (
    <SiteFrame accent="gold">
      <main id="main-content">
        <PageHero heading={pageContent.about.heading} text={pageContent.about.intro} image="about-hero" />
        <section className="section section--soft">
          <div className="page-width split-section">
            <Reveal className="split-section__image"><ImageSlot id="about-office" /></Reveal>
            <div className="split-section__content"><p className="eyebrow"><span className="section-index">01</span>Based in Accra, Ghana</p><h2>{pageContent.about.accraHeading}</h2><p className="body-large">{pageContent.about.accraText}</p></div>
          </div>
        </section>
        <section className="section page-width">
          <div className="section-heading"><p className="eyebrow"><span className="section-index">02</span>Our team</p><h2>{pageContent.about.teamHeading}</h2></div>
          <div className="team-grid">{[1, 2, 3].map((number) => <article className="team-card" key={number}><ImageSlot id={`team-member-${number}` as 'team-member-1' | 'team-member-2' | 'team-member-3'} /><h3>[Full name]</h3><p>[Role]</p><p>[Two-line bio]</p></article>)}</div>
        </section>
        <section className="section section--soft"><div className="page-width company-details"><div><p className="eyebrow"><span className="section-index">03</span>Company details</p><h2>{pageContent.about.detailsHeading}</h2></div><dl><div><dt>Registered name</dt><dd>{pageContent.about.companyName}</dd></div><div><dt>Registration number</dt><dd>{pageContent.about.registration}</dd></div><div><dt>Data Protection Commission registration</dt><dd>{pageContent.about.dpc}</dd></div></dl></div></section>
        <ContactCta />
      </main>
    </SiteFrame>
  )
}
