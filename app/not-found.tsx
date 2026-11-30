import Link from 'next/link'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { SiteFrame } from '@/components/site/site-frame'

export default function NotFound() {
  return (
    <SiteFrame accent="violet">
      <main id="main-content" className="not-found page-width">
        <p className="eyebrow"><span className="eyebrow__dot" />404</p>
        <h1>Page not found</h1>
        <p>The page you are looking for does not exist or has moved.</p>
        <div className="hero-actions"><Link className="button button--primary button--large" href="/"><ArrowLeft size={16} />Back to home</Link><Link className="button button--outline button--large" href="/contact">Contact us <ArrowUpRight size={16} /></Link></div>
      </main>
    </SiteFrame>
  )
}
