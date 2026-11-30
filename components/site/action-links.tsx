import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

export function ActionLinks({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="header-actions">
      <Link className="button button--quiet" href="/contact?type=provider" onClick={onNavigate}>
        Share your criteria <ArrowUpRight size={15} aria-hidden="true" />
      </Link>
      <Link className="button button--primary" href="/contact?type=business" onClick={onNavigate}>
        Seek capital <ArrowUpRight size={15} aria-hidden="true" />
      </Link>
    </div>
  )
}
