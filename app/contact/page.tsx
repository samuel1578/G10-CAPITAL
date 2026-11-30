import { ContactPage } from '@/components/forms/contact-page'
import { pageContent } from '@/content/site'

export const metadata = {
  title: 'Contact',
  description: pageContent.contact.intro,
}

export default async function ContactRoute({
  searchParams,
}: {
  searchParams: Promise<{ type?: string }>
}) {
  const params = await searchParams
  const defaultType = params.type === 'provider' ? 'provider' : 'business'
  return <ContactPage defaultType={defaultType} />
}
