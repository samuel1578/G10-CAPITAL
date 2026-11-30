import { Figtree } from 'next/font/google'
import type { Metadata, Viewport } from 'next'
import { ThemeProvider } from '@/components/site/theme-provider'
import { imageSlots } from '@/config/images'
import './globals.css'

const figtree = Figtree({ subsets: ['latin'], variable: '--font-figtree', display: 'swap' })
const logoSource = 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-sZyQ99CuPUXy1Np9cPDaS3Vsl3OaId.png'
const ogImage = imageSlots['og-image'].src ?? '/og-image.png'

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://g10capitalpartners.com'),
  title: { default: 'G10 Capital Partners', template: '%s | G10 Capital Partners' },
  description: 'Capital facilitation and investor introductions in Accra, Ghana.',
  openGraph: {
    title: 'G10 Capital Partners',
    description: 'Connecting Ghanaian businesses with the right capital.',
    images: [{ url: ogImage, width: 1200, height: 630, alt: 'G10 Capital Partners' }],
    type: 'website',
  },
  twitter: { card: 'summary_large_image', images: [ogImage] },
  icons: { icon: logoSource, apple: logoSource },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FAFAF7' },
    { media: '(prefers-color-scheme: dark)', color: '#0E0F11' },
  ],
  userScalable: true,
  viewportFit: 'cover',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${figtree.variable} antialiased`}>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}
