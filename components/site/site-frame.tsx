import type { ReactNode } from 'react'
import { brand } from '@/content/site'
import { Header } from '@/components/site/header'
import { Footer } from '@/components/site/footer'

const demoMode = process.env.NEXT_PUBLIC_DEMO_MODE !== 'false'

type BrandAccent = 'red' | 'gold' | 'teal' | 'blue' | 'violet'

export function SiteFrame({ children, accent = 'red' }: { children: ReactNode; accent?: BrandAccent }) {
  return (
    <div className="site-frame" data-accent={accent}>
      <a className="skip-link" href="#main-content">Skip to content</a>
      {demoMode && <div className="demo-banner">Demo mode. Forms and the staff area use sample data saved in this browser only. Nothing is sent.</div>}
      <Header />
      {children}
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: brand.name,
            description: brand.descriptor,
            address: {
              '@type': 'PostalAddress',
              streetAddress: '[Office address]',
              addressLocality: 'Accra',
              addressCountry: 'GH',
            },
          }),
        }}
      />
    </div>
  )
}
