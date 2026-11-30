import type { CSSProperties } from 'react'
import { Enter } from '@/components/motion/enter'
import { Swipe } from '@/components/motion/swipe'

// Brand colours, adjusted where needed so each number stays readable on its filled circle.
const dots = [
  { fill: '#BF1938', text: '#fff' },
  { fill: '#F8BA19', text: '#111113' },
  { fill: '#007B70', text: '#fff' },
  { fill: '#1769A5', text: '#fff' },
  { fill: '#7B3F97', text: '#fff' },
]

type Step = { number: string; title: string; text: string }

/** The homepage signature moment: five separate points become one connected path. */
export function ConnectedSteps({ steps }: { steps: readonly Step[] }) {
  return (
    <Enter amount={0.4} oncePerSession="connected-steps">
      <Swipe count={steps.length} label="Steps">
        <ol className="process-list process-list--compact connected-steps swipe-track">
          {steps.map((step, index) => {
            const dot = dots[index % dots.length]
            return (
              <li
                key={step.number}
                className="process-step"
                style={{ '--dot-fill': dot.fill, '--dot-text': dot.text, '--dot-index': index } as CSSProperties}
              >
                <span className="connected-steps__dot"><span>{step.number}</span></span>
                <div className="process-step__body">
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </li>
            )
          })}
        </ol>
      </Swipe>
    </Enter>
  )
}
