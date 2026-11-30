'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import type { FieldErrors, FieldValues, Path, UseFormReturn } from 'react-hook-form'
import type { ZodType } from 'zod'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useDone, type Sections } from '@/components/forms/form-progress'

/**
 * Step state for a form whose sections are all mounted and shown one at a time.
 * `extraCheck` runs after a step's own fields pass, for rules the schema only applies to the whole form.
 */
export function useWizard<T extends FieldValues>(
  form: UseFormReturn<T>,
  sections: Sections,
  extraCheck?: (step: number) => boolean,
) {
  const formRef = useRef<HTMLFormElement>(null)
  const [step, setStep] = useState(0)
  const [furthest, setFurthest] = useState(0)
  const [direction, setDirection] = useState<'forward' | 'back' | undefined>()
  const focusStep = useRef(false)
  const checking = useRef(false)
  const last = sections.length - 1

  // After a step change, bring the form into view and move focus to the new step's title.
  useEffect(() => {
    const element = formRef.current
    if (!direction || !element) return
    if (element.getBoundingClientRect().top < 85) {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      element.scrollIntoView({ block: 'start', behavior: reduced ? 'auto' : 'smooth' })
    }
    if (focusStep.current) element.querySelectorAll<HTMLElement>('[data-step] > legend')[step]?.focus({ preventScroll: true })
    focusStep.current = false
  }, [step, direction])

  function show(target: number, moveFocus = true) {
    if (target === step) return
    focusStep.current = moveFocus
    setDirection(target > step ? 'forward' : 'back')
    setStep(target)
    setFurthest((value) => Math.max(value, target))
  }

  // Going back is always allowed. Going forward needs the current step to be valid.
  async function goTo(target: number) {
    if (checking.current) return
    if (target <= step) return show(target)
    checking.current = true
    try {
      const valid = await form.trigger([...sections[step]] as Path<T>[], { shouldFocus: true })
      if (valid && (extraCheck?.(step) ?? true)) show(target)
    } finally {
      checking.current = false
    }
  }

  /** On a failed submit, open the first step that has an error. The error summary takes focus. */
  function showErrors(errors: FieldErrors<T>) {
    const target = sections.findIndex((fields) => fields.some((field) => field in errors))
    if (target >= 0) show(target, false)
  }

  return {
    formRef, step, last, furthest, direction, goTo, showErrors,
    next: () => goTo(step + 1),
    back: () => goTo(step - 1),
    section: (index: number) => ({ 'data-step': index, hidden: index !== step }),
  }
}

type WizardState = Pick<ReturnType<typeof useWizard>, 'step' | 'last' | 'furthest'> & {
  goTo: (target: number) => Promise<void>
}

export function WizardSteps<T extends FieldValues>({
  form,
  schema,
  sections,
  titles,
  wizard,
}: {
  form: UseFormReturn<T>
  schema: ZodType
  sections: Sections
  titles: readonly string[]
  wizard: WizardState
}) {
  const done = useDone({ control: form.control, schema, sections })
  return (
    <ol className="wizard-steps">
      {titles.map((title, index) => (
        <li key={title}>
          <button
            type="button"
            data-done={done[index] && index < Math.max(wizard.furthest, wizard.step + 1)}
            aria-current={index === wizard.step ? 'step' : undefined}
            aria-label={`Step ${index + 1} of ${titles.length}: ${title}`}
            disabled={index > wizard.furthest}
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => wizard.goTo(index)}
          >
            <span className="wizard-steps__track" aria-hidden="true" />
            <span className="wizard-steps__title" aria-hidden="true">{title}</span>
          </button>
        </li>
      ))}
    </ol>
  )
}

/** Back, then Next or, on the last step, the form's own submit button. */
export function WizardNav({
  wizard,
  disabled,
  children,
}: {
  wizard: WizardState & { back: () => Promise<void> }
  disabled: boolean
  children: ReactNode
}) {
  // Keeping focus in the field on press stops its blur validation from moving the button mid-click.
  return (
    <div className="wizard-nav" onMouseDown={(event) => event.preventDefault()}>
      {wizard.step > 0 && (
        <button type="button" className="button button--outline button--large" disabled={disabled} onClick={wizard.back}>
          <ArrowLeft size={16} />Back
        </button>
      )}
      {wizard.step < wizard.last
        ? <button key="next" type="submit" className="button button--primary button--large wizard-nav__next">Next <ArrowRight size={16} /></button>
        : children}
    </div>
  )
}
