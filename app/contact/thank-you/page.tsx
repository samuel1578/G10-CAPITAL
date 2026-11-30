import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { SuccessMark } from '@/components/motion/contact-icons'
import { SiteFrame } from '@/components/site/site-frame'
import { pageContent } from '@/content/site'

export const metadata = {
  title: 'Thank you',
  description: pageContent.thankYou.text,
  robots: { index: false, follow: false },
}

export default async function ThankYouPage({
  searchParams,
}: {
  searchParams: Promise<{ ref?: string }>
}) {
  const { ref } = await searchParams
  return (
    <SiteFrame accent="teal">
      <main id="main-content" className="thank-you page-width">
        <SuccessMark />
        <h1>{pageContent.thankYou.heading}</h1>
        <p className="thank-you__reference">Your reference is <strong>{ref ?? '{reference}'}</strong>.</p>
        <p>{pageContent.thankYou.text}</p>
        <p className="field-hint">{pageContent.thankYou.note}</p>
        <Link className="button button--outline button--large" href="/"><ArrowLeft size={16} />Back to home</Link>
      </main>
    </SiteFrame>
  )
}
