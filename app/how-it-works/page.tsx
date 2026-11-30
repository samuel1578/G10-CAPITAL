import { PageHero } from '@/components/site/page-hero'
import { ContactCta } from '@/components/site/contact-cta'
import { ProcessSteps } from '@/components/site/process-steps'
import { SiteFrame } from '@/components/site/site-frame'
import { ImageSlot } from '@/components/image-slot'
import { brand, pageContent, processSteps } from '@/content/site'

export const metadata = {
  title: 'How It Works',
  description: pageContent.how.intro,
}

export default function HowItWorksPage() {
  return (
    <SiteFrame accent="teal">
      <main id="main-content">
        <PageHero heading={pageContent.how.heading} text={pageContent.how.intro} />
        <section className="section page-width how-layout">
          <div><ProcessSteps steps={processSteps} /></div>
          <ImageSlot id="how-it-works-side" className="how-image" />
        </section>
        <section className="page-width"><aside className="disclaimer-callout"><p>{brand.disclaimer}</p></aside></section>
        <ContactCta />
      </main>
    </SiteFrame>
  )
}
