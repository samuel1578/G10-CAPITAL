'use client'

import { motion, useScroll } from 'motion/react'
import { useRef, type CSSProperties } from 'react'

const dotColors = ['#E81C35', '#F8BA19', '#008071', '#1172B9', '#7B3F97']

type Step = { number: string; title: string; text: string }

export function ProcessSteps({
  steps,
}: {
  steps: readonly Step[]
}) {
  const containerRef = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.8', 'end 0.45'],
  })

  return (
    <ol ref={containerRef} className="process-list">
      <motion.span className="process-list__line" style={{ scaleY: scrollYProgress }} aria-hidden="true" />
      {steps.map((step, index) => (
        <motion.li
          key={step.number}
          className="process-step"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: 'easeOut', delay: index * 0.08 }}
        >
          <span
            className="process-step__number"
            style={{ '--step-color': dotColors[index % dotColors.length] } as CSSProperties}
          >
            {step.number}
          </span>
          <div className="process-step__body">
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </div>
        </motion.li>
      ))}
    </ol>
  )
}
