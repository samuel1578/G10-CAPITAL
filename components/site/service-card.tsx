import Link from 'next/link'
import type { CSSProperties } from 'react'
import { ArrowUpRight } from 'lucide-react'

export function ServiceCard({
  index,
  title,
  text,
  icon,
  accent,
  href,
}: {
  index: string
  title: string
  text: string
  icon: string
  accent?: 'red' | 'gold' | 'teal' | 'blue' | 'violet'
  href?: string
}) {
  return (
    <article className="service-card" data-accent={accent} style={{ '--service-icon': `url('${icon}')` } as CSSProperties}>
      <span className="service-card__watermark" aria-hidden="true" />
      <span className="service-card__index">{index}</span>
      <div>
        <h3>{href ? <Link className="service-card__link" href={href}>{title}</Link> : title}</h3>
        <p>{text}</p>
      </div>
      {href && <ArrowUpRight aria-hidden="true" size={18} strokeWidth={1.4} />}
    </article>
  )
}
