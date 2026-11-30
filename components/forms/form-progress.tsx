'use client'

import { useWatch, type Control, type FieldValues } from 'react-hook-form'
import type { ZodType } from 'zod'

// Visual progress only. It reads the same schema the form submits with and never affects validation.
export const businessSections = [
  ['fullName', 'role', 'email', 'phone'],
  ['organization', 'organizationType', 'sector', 'registrationNumber', 'yearsOperating', 'city', 'revenue'],
  ['amount', 'currency', 'fundingType', 'timeline', 'useOfFunds', 'repaymentCase', 'heard'],
  ['privacyConsent', 'facilitationConsent', 'shareConsent'],
] as const

export const providerSections = [
  ['fullName', 'role', 'email', 'phone'],
  ['organization', 'providerType', 'headquarters'],
  ['regions', 'ticketMin', 'ticketMax', 'currency', 'instruments', 'sectors', 'criteria'],
  ['privacyConsent', 'facilitationConsent'],
] as const

export type Sections = readonly (readonly string[])[]

type ProgressProps<T extends FieldValues> = {
  control: Control<T>
  schema: ZodType
  sections: Sections
}

export function useDone<T extends FieldValues>({ control, schema, sections }: ProgressProps<T>) {
  const values = useWatch({ control })
  const result = schema.safeParse(values)
  const invalid = new Set(result.success ? [] : result.error.issues.map((issue) => String(issue.path[0])))
  return sections.map((fields) => !fields.some((field) => invalid.has(field)))
}

/** Section number that turns into a drawn tick when its section is complete. */
export function SectionMark<T extends FieldValues>({ index, ...props }: ProgressProps<T> & { index: number }) {
  const done = useDone(props)[index]
  return (
    <span className="section-mark" data-done={done}>
      <span className="section-mark__number">{String(index + 1).padStart(2, '0')}</span>
      <svg viewBox="0 0 28 28" fill="none" aria-hidden="true" focusable="false"><path d="m8.5 14.5 4 4 7.5-8.5" pathLength={100} /></svg>
    </span>
  )
}
