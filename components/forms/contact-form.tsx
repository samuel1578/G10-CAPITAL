'use client'

import { useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm, type FieldError } from 'react-hook-form'
import { ArrowRight, LoaderCircle } from 'lucide-react'
import { businessSchema, providerSchema, type BusinessValues, type ProviderValues } from '@/lib/schemas'
import { getRepository } from '@/lib/data'
import type { DocumentMetadata, FieldValue } from '@/lib/data/types'
import { CheckboxField, SelectField, TextAreaField, TextField } from '@/components/forms/form-fields'
import { businessSections, providerSections, SectionMark } from '@/components/forms/form-progress'
import { FileUpload } from '@/components/forms/file-upload'
import { TurnstilePlaceholder } from '@/components/forms/turnstile-placeholder'
import { useWizard, WizardNav, WizardSteps } from '@/components/forms/wizard'
import { organizationTypes, sectors } from '@/content/site'

const currencies = ['GHS', 'USD', 'GBP', 'EUR'] as const
const businessTimelines = ['Within 3 months', '3 to 6 months', '6 to 12 months', 'More than 12 months'] as const
const yearsOperating = ['Less than 2', '2 to 5', '6 to 10', 'More than 10'] as const
const fundingTypes = ['Debt', 'Equity', 'Debt and equity', 'Not sure yet'] as const
const providerKinds = ['Bank', 'Development finance institution', 'Private investor', 'Fund', 'Family office', 'Other'] as const
const regions = ['Ghana', 'Rest of Africa', 'United States', 'Europe', 'UAE'] as const
const instruments = ['Debt', 'Equity', 'Mezzanine', 'Trade finance', 'Other'] as const

const businessTitles = ['About you', 'Your organisation', 'Your funding need', 'Consents'] as const
const providerTitles = ['About you', 'Your organisation', 'What you look for', 'Consents'] as const

// The schema only compares ticket sizes once every other field is valid, which in the wizard would be
// the last step. Filling the rest with valid stand-ins lets the same rule run on the step itself.
function ticketIssues(ticketMin: string, ticketMax: string) {
  const result = providerSchema.safeParse({
    fullName: '-', role: '-', email: 'a@example.com', phone: '', organization: '-', providerType: '-', headquarters: '-',
    regions: ['-'], ticketMin, ticketMax, currency: '', instruments: [], sectors: [], criteria: '-'.repeat(50),
    privacyConsent: true, facilitationConsent: true, website: '',
  })
  return result.success ? [] : result.error.issues
}

function errorText(error: FieldError | undefined) {
  return typeof error?.message === 'string' ? error.message : undefined
}

function ErrorSummary({
  errors,
  summaryRef,
}: {
  errors: Array<{ label: string; message: string }>
  summaryRef: React.RefObject<HTMLDivElement | null>
}) {
  if (errors.length === 0) return null
  return (
    <div className="form-error-summary" role="alert" tabIndex={-1} ref={summaryRef}>
      <strong>Please check the highlighted fields and try again.</strong>
      <ul>{errors.map((error) => <li key={`${error.label}-${error.message}`}>{error.label}: {error.message}</li>)}</ul>
    </div>
  )
}

function formatFields(values: object): Record<string, FieldValue> {
  return Object.fromEntries(Object.entries(values).filter(([key]) => key !== 'website')) as Record<string, FieldValue>
}

function TurnstileAndHoneypot({ register }: { register: (name: 'website') => object }) {
  return (
    <>
      <input className="honeypot" aria-hidden="true" tabIndex={-1} autoComplete="off" {...register('website')} />
      <TurnstilePlaceholder />
    </>
  )
}

export function ContactForm({ type }: { type: 'business' | 'provider' }) {
  return type === 'business' ? <BusinessForm /> : <ProviderForm />
}

function BusinessForm() {
  const router = useRouter()
  const summaryRef = useRef<HTMLDivElement>(null)
  const [summaryVisible, setSummaryVisible] = useState(false)
  const [sending, setSending] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [documents, setDocuments] = useState<DocumentMetadata[]>([])
  const startedAt = useRef(Date.now())
  const form = useForm<BusinessValues>({
    resolver: zodResolver(businessSchema),
    mode: 'onBlur',
    defaultValues: {
      fullName: '', role: '', email: '', phone: '+233', organization: '', organizationType: '', sector: '', registrationNumber: '', yearsOperating: '', city: '', revenue: '', amount: '', currency: 'GHS', fundingType: '', useOfFunds: '', repaymentCase: '', timeline: '', heard: '', privacyConsent: false, facilitationConsent: false, shareConsent: false, website: '',
    },
  })
  const wizard = useWizard(form, businessSections)
  const errors = Object.entries(form.formState.errors).flatMap(([key, value]) => {
    const message = typeof value?.message === 'string' ? value.message : ''
    return message ? [{ label: key, message }] : []
  })

  async function submit(values: BusinessValues) {
    if (values.website || Date.now() - startedAt.current < 3000) {
      setSubmitError('Something went wrong and your enquiry was not sent. Please try again.')
      return
    }
    setSending(true)
    setSubmitError('')
    try {
      const parsedAmount = Number(values.amount.replaceAll(',', ''))
      const enquiry = await getRepository().create({
        type: 'business', name: values.fullName, role: values.role, email: values.email, phone: values.phone,
        organization: values.organization, amount: parsedAmount, currency: values.currency,
        fields: formatFields(values), documents,
      })
      router.push(`/contact/thank-you?ref=${encodeURIComponent(enquiry.reference)}`)
    } catch {
      setSubmitError('Something went wrong and your enquiry was not sent. Please try again.')
      setSending(false)
    }
  }

  return (
    <form
      className="enquiry-form"
      ref={wizard.formRef}
      data-direction={wizard.direction}
      noValidate
      onSubmit={(event) => {
        // Enter and Next both submit the form: before the last step that means "go to the next step".
        if (wizard.step < wizard.last) {
          event.preventDefault()
          void wizard.next()
          return
        }
        void form.handleSubmit(submit, (invalid) => {
          setSummaryVisible(true)
          wizard.showErrors(invalid)
          requestAnimationFrame(() => summaryRef.current?.focus())
        })(event)
      }}
    >
      <WizardSteps form={form} schema={businessSchema} sections={businessSections} titles={businessTitles} wizard={wizard} />
      {summaryVisible && <ErrorSummary errors={errors} summaryRef={summaryRef} />}
      {submitError && <p className="form-error-summary" role="alert">{submitError}</p>}
      <fieldset className="form-section" {...wizard.section(0)}>
        <legend tabIndex={-1}><SectionMark index={0} control={form.control} schema={businessSchema} sections={businessSections} />About you</legend>
        <div className="form-grid">
          <TextField name="fullName" label="Full name" register={form.register} error={errorText(form.formState.errors.fullName)} />
          <TextField name="role" label="Role or title" register={form.register} error={errorText(form.formState.errors.role)} />
          <TextField name="email" label="Email" type="email" inputMode="email" register={form.register} error={errorText(form.formState.errors.email)} />
          <TextField name="phone" label="Phone" type="tel" inputMode="tel" hint="Include your country code, for example +233." register={form.register} error={errorText(form.formState.errors.phone)} />
        </div>
      </fieldset>
      <fieldset className="form-section" {...wizard.section(1)}>
        <legend tabIndex={-1}><SectionMark index={1} control={form.control} schema={businessSchema} sections={businessSections} />Your organisation</legend>
        <div className="form-grid">
          <TextField name="organization" label="Organisation name" register={form.register} error={errorText(form.formState.errors.organization)} />
          <SelectField name="organizationType" label="Organisation type" register={form.register} options={organizationTypes} error={errorText(form.formState.errors.organizationType)} />
          <SelectField name="sector" label="Sector" register={form.register} options={sectors} error={errorText(form.formState.errors.sector)} />
          <TextField name="registrationNumber" label="Company registration number" register={form.register} required={false} error={errorText(form.formState.errors.registrationNumber)} />
          <SelectField name="yearsOperating" label="Years operating" register={form.register} options={yearsOperating} error={errorText(form.formState.errors.yearsOperating)} />
          <TextField name="city" label="City" register={form.register} error={errorText(form.formState.errors.city)} />
          <TextField name="revenue" label="Annual revenue" register={form.register} required={false} placeholder="[Revenue bands to be confirmed]" error={errorText(form.formState.errors.revenue)} />
        </div>
      </fieldset>
      <fieldset className="form-section" {...wizard.section(2)}>
        <legend tabIndex={-1}><SectionMark index={2} control={form.control} schema={businessSchema} sections={businessSections} />Your funding need</legend>
        <div className="form-grid">
          <TextField name="amount" label="Amount sought" inputMode="decimal" formatThousands register={form.register} error={errorText(form.formState.errors.amount)} />
          <SelectField name="currency" label="Currency" register={form.register} options={currencies} error={errorText(form.formState.errors.currency)} />
          <SelectField name="fundingType" label="Funding type" register={form.register} options={fundingTypes} error={errorText(form.formState.errors.fundingType)} />
          <SelectField name="timeline" label="Target timeline" register={form.register} options={businessTimelines} error={errorText(form.formState.errors.timeline)} />
          <TextAreaField name="useOfFunds" label="Use of funds" hint="Tell us what the funds will be used for. Minimum 50 characters." maxLength={2000} register={form.register} error={errorText(form.formState.errors.useOfFunds)} />
          <TextAreaField name="repaymentCase" label="Case for repayment or investor return" hint="Explain how the funding will be repaid or how investors will earn a return. Minimum 50 characters." maxLength={2000} register={form.register} error={errorText(form.formState.errors.repaymentCase)} />
          <TextField name="heard" label="How did you hear about us?" register={form.register} required={false} error={errorText(form.formState.errors.heard)} />
          <FileUpload onChange={setDocuments} />
        </div>
      </fieldset>
      <fieldset className="form-section form-section--consent" {...wizard.section(3)}>
        <legend tabIndex={-1}><SectionMark index={3} control={form.control} schema={businessSchema} sections={businessSections} />Consents <span className="required-label">(required)</span></legend>
        <CheckboxField name="privacyConsent" register={form.register} error={errorText(form.formState.errors.privacyConsent)}>I have read the <a href="/privacy">Privacy Notice</a> and agree to G10 Capital Partners processing my information to respond to this enquiry.</CheckboxField>
        <CheckboxField name="facilitationConsent" register={form.register} error={errorText(form.formState.errors.facilitationConsent)}>I understand that G10 Capital Partners facilitates introductions and that lenders and investors make all funding decisions.</CheckboxField>
        <CheckboxField name="shareConsent" register={form.register} error={errorText(form.formState.errors.shareConsent)}>If my enquiry moves forward, I agree that G10 Capital Partners may share the details I provide with selected capital providers. [Wording pending client decision]</CheckboxField>
      </fieldset>
      <div hidden={wizard.step !== wizard.last}><TurnstileAndHoneypot register={form.register} /></div>
      <WizardNav wizard={wizard} disabled={sending}>
        <button key="send" type="submit" className="button button--primary button--large form-submit" disabled={sending}>
          {sending ? <><LoaderCircle className="spinner" size={17} />Sending...</> : <>Send enquiry <ArrowRight size={16} /></>}
        </button>
      </WizardNav>
    </form>
  )
}

function ProviderForm() {
  const router = useRouter()
  const summaryRef = useRef<HTMLDivElement>(null)
  const [summaryVisible, setSummaryVisible] = useState(false)
  const [sending, setSending] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const startedAt = useRef(Date.now())
  const form = useForm<ProviderValues>({
    resolver: zodResolver(providerSchema),
    mode: 'onBlur',
    defaultValues: {
      fullName: '', role: '', email: '', phone: '', organization: '', providerType: '', headquarters: '', regions: [], ticketMin: '', ticketMax: '', currency: '', instruments: [], sectors: [], criteria: '', privacyConsent: false, facilitationConsent: false, website: '',
    },
  })
  const wizard = useWizard(form, providerSections, (step) => {
    if (!(providerSections[step] as readonly string[]).includes('ticketMin')) return true
    const issues = ticketIssues(form.getValues('ticketMin'), form.getValues('ticketMax'))
    issues.forEach((issue, index) => {
      const field = issue.path[0] === 'ticketMax' ? 'ticketMax' : 'ticketMin'
      form.setError(field, { type: 'custom', message: issue.message }, { shouldFocus: index === 0 })
    })
    return issues.length === 0
  })
  const errors = Object.entries(form.formState.errors).flatMap(([key, value]) => {
    const message = typeof value?.message === 'string' ? value.message : ''
    return message ? [{ label: key, message }] : []
  })

  async function submit(values: ProviderValues) {
    if (values.website || Date.now() - startedAt.current < 3000) {
      setSubmitError('Something went wrong and your enquiry was not sent. Please try again.')
      return
    }
    setSending(true)
    setSubmitError('')
    try {
      const enquiry = await getRepository().create({
        type: 'provider', name: values.fullName, role: values.role, email: values.email, phone: values.phone,
        organization: values.organization,
        ticketMin: values.ticketMin ? Number(values.ticketMin.replaceAll(',', '')) : undefined,
        ticketMax: values.ticketMax ? Number(values.ticketMax.replaceAll(',', '')) : undefined,
        currency: values.currency || undefined,
        fields: formatFields(values),
      })
      router.push(`/contact/thank-you?ref=${encodeURIComponent(enquiry.reference)}`)
    } catch {
      setSubmitError('Something went wrong and your enquiry was not sent. Please try again.')
      setSending(false)
    }
  }

  return (
    <form
      className="enquiry-form"
      ref={wizard.formRef}
      data-direction={wizard.direction}
      noValidate
      onSubmit={(event) => {
        // Enter and Next both submit the form: before the last step that means "go to the next step".
        if (wizard.step < wizard.last) {
          event.preventDefault()
          void wizard.next()
          return
        }
        void form.handleSubmit(submit, (invalid) => {
          setSummaryVisible(true)
          wizard.showErrors(invalid)
          requestAnimationFrame(() => summaryRef.current?.focus())
        })(event)
      }}
    >
      <WizardSteps form={form} schema={providerSchema} sections={providerSections} titles={providerTitles} wizard={wizard} />
      {summaryVisible && <ErrorSummary errors={errors} summaryRef={summaryRef} />}
      {submitError && <p className="form-error-summary" role="alert">{submitError}</p>}
      <fieldset className="form-section" {...wizard.section(0)}>
        <legend tabIndex={-1}><SectionMark index={0} control={form.control} schema={providerSchema} sections={providerSections} />About you</legend>
        <div className="form-grid">
          <TextField name="fullName" label="Full name" register={form.register} error={errorText(form.formState.errors.fullName)} />
          <TextField name="role" label="Role or title" register={form.register} error={errorText(form.formState.errors.role)} />
          <TextField name="email" label="Email" type="email" inputMode="email" register={form.register} error={errorText(form.formState.errors.email)} />
          <TextField name="phone" label="Phone" type="tel" inputMode="tel" required={false} register={form.register} error={errorText(form.formState.errors.phone)} />
        </div>
      </fieldset>
      <fieldset className="form-section" {...wizard.section(1)}>
        <legend tabIndex={-1}><SectionMark index={1} control={form.control} schema={providerSchema} sections={providerSections} />Your organisation</legend>
        <div className="form-grid">
          <TextField name="organization" label="Organisation name" register={form.register} error={errorText(form.formState.errors.organization)} />
          <SelectField name="providerType" label="Provider type" register={form.register} options={providerKinds} error={errorText(form.formState.errors.providerType)} />
          <TextField name="headquarters" label="Headquarters country" register={form.register} error={errorText(form.formState.errors.headquarters)} />
        </div>
      </fieldset>
      <fieldset className="form-section" {...wizard.section(2)}>
        <legend tabIndex={-1}><SectionMark index={2} control={form.control} schema={providerSchema} sections={providerSections} />What you look for</legend>
        <div className="form-grid">
          <fieldset className="choice-fieldset form-field--wide">
            <legend>Regions of interest <span className="required-label">(required)</span></legend>
            <div className="choice-grid">{regions.map((region) => <label key={region}><input type="checkbox" value={region} {...form.register('regions')} />{region}</label>)}</div>
            {form.formState.errors.regions?.message && <p className="field-error">{form.formState.errors.regions.message}</p>}
          </fieldset>
          <TextField name="ticketMin" label="Typical ticket size, minimum" inputMode="decimal" formatThousands required={false} register={form.register} error={errorText(form.formState.errors.ticketMin)} />
          <TextField name="ticketMax" label="Typical ticket size, maximum" inputMode="decimal" formatThousands required={false} register={form.register} error={errorText(form.formState.errors.ticketMax)} />
          <SelectField name="currency" label="Currency" required={false} register={form.register} options={currencies} error={errorText(form.formState.errors.currency)} />
          <fieldset className="choice-fieldset">
            <legend>Instruments <span className="optional-label">(optional, choose any)</span></legend>
            <div className="choice-grid">{instruments.map((instrument) => <label key={instrument}><input type="checkbox" value={instrument} {...form.register('instruments')} />{instrument}</label>)}</div>
          </fieldset>
          <fieldset className="choice-fieldset form-field--wide">
            <legend>Sectors of interest <span className="optional-label">(optional, choose any)</span></legend>
            <div className="choice-grid choice-grid--three">{sectors.map((sector) => <label key={sector}><input type="checkbox" value={sector} {...form.register('sectors')} />{sector}</label>)}</div>
          </fieldset>
          <TextAreaField name="criteria" label="Your criteria and the opportunities you want to see" hint="Share your lending or investment criteria and the types of opportunities you want to see in Ghana. Minimum 50 characters." maxLength={3000} register={form.register} error={errorText(form.formState.errors.criteria)} />
        </div>
      </fieldset>
      <fieldset className="form-section form-section--consent" {...wizard.section(3)}>
        <legend tabIndex={-1}><SectionMark index={3} control={form.control} schema={providerSchema} sections={providerSections} />Consents <span className="required-label">(required)</span></legend>
        <CheckboxField name="privacyConsent" register={form.register} error={errorText(form.formState.errors.privacyConsent)}>I have read the <a href="/privacy">Privacy Notice</a> and agree to G10 Capital Partners processing my information to respond to this enquiry.</CheckboxField>
        <CheckboxField name="facilitationConsent" register={form.register} error={errorText(form.formState.errors.facilitationConsent)}>I understand that G10 Capital Partners facilitates introductions and that lenders and investors make all funding decisions.</CheckboxField>
      </fieldset>
      <div hidden={wizard.step !== wizard.last}><TurnstileAndHoneypot register={form.register} /></div>
      <WizardNav wizard={wizard} disabled={sending}>
        <button key="send" type="submit" className="button button--primary button--large form-submit" disabled={sending}>
          {sending ? <><LoaderCircle className="spinner" size={17} />Sending...</> : <>Send enquiry <ArrowRight size={16} /></>}
        </button>
      </WizardNav>
    </form>
  )
}
