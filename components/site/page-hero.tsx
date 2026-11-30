import { ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import { ImageSlot } from '@/components/image-slot'
import { Reveal } from '@/components/motion/reveal'
import type { ImageSlotId } from '@/config/images'

export function PageHero({
  eyebrow,
  heading,
  text,
  image,
  action,
}: {
  eyebrow?: string
  heading: string
  text: string
  image?: ImageSlotId
  action?: { label: string; href: string }
}) {
  return (
    <section className="inner-hero page-width">
      <div className="inner-hero__copy">
        {eyebrow && <p className="eyebrow"><span className="eyebrow__dot" />{eyebrow}</p>}
        <h1>{heading}</h1>
        <p className="hero-copy">{text}</p>
        {action && <Link className="button button--primary button--large" href={action.href}>{action.label}<ArrowUpRight size={16} /></Link>}
      </div>
      {image && <Reveal className="inner-hero__visual"><ImageSlot id={image} /><span className="visual-caption"><span>G10 CAPITAL PARTNERS</span><span>ACCRA, GHANA</span></span></Reveal>}
    </section>
  )
}
