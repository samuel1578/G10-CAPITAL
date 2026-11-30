import { SiteFrame } from '@/components/site/site-frame'
import { legalContent } from '@/content/site'

export function LegalPage({ type }: { type: keyof typeof legalContent }) {
  const page = legalContent[type]
  return (
    <SiteFrame accent={type === 'privacy' ? 'blue' : type === 'terms' ? 'gold' : 'violet'}>
      <main id="main-content" className="legal-page page-width">
        <p className="eyebrow"><span className="eyebrow__dot" />G10 Capital Partners</p>
        <h1>{page.title}</h1>
        <p className="legal-page__updated">Last updated: [date]</p>
        <p className="legal-notice">[This page will be completed by legal counsel before launch.]</p>
        <div className="legal-sections">{page.sections.map((section, index) => <section key={section}><span>0{index + 1}</span><h2>{section}</h2></section>)}</div>
      </main>
    </SiteFrame>
  )
}
