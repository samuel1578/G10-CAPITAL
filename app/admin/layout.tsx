import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: { default: 'Staff area | G10 Capital Partners', template: '%s | G10 Capital Partners' },
  robots: { index: false, follow: false },
}

export default function AdminLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children
}
