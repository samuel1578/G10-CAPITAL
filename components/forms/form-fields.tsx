'use client'

import type { FieldPath, FieldValues, UseFormRegister } from 'react-hook-form'

export function TextField<T extends FieldValues>({
  name,
  label,
  register,
  error,
  hint,
  type = 'text',
  required = true,
  placeholder,
  inputMode,
  formatThousands = false,
}: {
  name: FieldPath<T>
  label: string
  register: UseFormRegister<T>
  error?: string
  hint?: string
  type?: string
  required?: boolean
  placeholder?: string
  inputMode?: 'text' | 'numeric' | 'tel' | 'email' | 'decimal'
  formatThousands?: boolean
}) {
  const id = String(name)
  const hintId = `${id}-hint`
  const errorId = `${id}-error`
  const registration = register(name)
  return (
    <div className="form-field" data-invalid={Boolean(error)}>
      <label htmlFor={id}>{label}{required && <span className="required-label"> (required)</span>}</label>
      {hint && <p id={hintId} className="field-hint">{hint}</p>}
      <input
        id={id}
        type={type}
        inputMode={inputMode}
        placeholder={placeholder}
        aria-invalid={Boolean(error)}
        aria-describedby={[hint && hintId, error && errorId].filter(Boolean).join(' ') || undefined}
        {...registration}
        onChange={(event) => {
          if (formatThousands) {
            const [whole, fraction] = event.target.value.replace(/[^\d.]/g, '').split('.')
            const formatted = whole.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (fraction === undefined ? '' : `.${fraction}`)
            event.target.value = formatted
          }
          registration.onChange(event)
        }}
      />
      {error && <p id={errorId} className="field-error">{error}</p>}
    </div>
  )
}

export function SelectField<T extends FieldValues>({
  name,
  label,
  register,
  options,
  error,
  required = true,
  placeholder = 'Select an option',
}: {
  name: FieldPath<T>
  label: string
  register: UseFormRegister<T>
  options: readonly string[]
  error?: string
  required?: boolean
  placeholder?: string
}) {
  const id = String(name)
  const errorId = `${id}-error`
  return (
    <div className="form-field" data-invalid={Boolean(error)}>
      <label htmlFor={id}>{label}{required && <span className="required-label"> (required)</span>}</label>
      <select id={id} aria-invalid={Boolean(error)} aria-describedby={error ? errorId : undefined} {...register(name)}>
        <option value="">{placeholder}</option>
        {options.map((option) => <option value={option} key={option}>{option}</option>)}
      </select>
      {error && <p id={errorId} className="field-error">{error}</p>}
    </div>
  )
}

export function TextAreaField<T extends FieldValues>({
  name,
  label,
  register,
  error,
  hint,
  required = true,
  maxLength,
}: {
  name: FieldPath<T>
  label: string
  register: UseFormRegister<T>
  error?: string
  hint?: string
  required?: boolean
  maxLength?: number
}) {
  const id = String(name)
  const hintId = `${id}-hint`
  const errorId = `${id}-error`
  return (
    <div className="form-field form-field--wide" data-invalid={Boolean(error)}>
      <label htmlFor={id}>{label}{required && <span className="required-label"> (required)</span>}</label>
      {hint && <p id={hintId} className="field-hint">{hint}</p>}
      <textarea id={id} rows={4} maxLength={maxLength} aria-invalid={Boolean(error)} aria-describedby={[hint && hintId, error && errorId].filter(Boolean).join(' ') || undefined} {...register(name)} />
      {error && <p id={errorId} className="field-error">{error}</p>}
    </div>
  )
}

export function CheckboxField<T extends FieldValues>({
  name,
  register,
  error,
  children,
}: {
  name: FieldPath<T>
  register: UseFormRegister<T>
  error?: string
  children: React.ReactNode
}) {
  const id = String(name)
  const errorId = `${id}-error`
  return (
    <div className="consent-field" data-invalid={Boolean(error)}>
      <label htmlFor={id}><input id={id} type="checkbox" aria-invalid={Boolean(error)} aria-describedby={error ? errorId : undefined} {...register(name)} /><span>{children}</span></label>
      {error && <p id={errorId} className="field-error">{error}</p>}
    </div>
  )
}
