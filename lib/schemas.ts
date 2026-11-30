import { z } from 'zod'

const required = (label: string) => z.string().trim().min(1, 'This field is required.')
const positiveAmount = required('Amount').regex(/^(?!0+(?:\.0+)?$)\d[\d,]*(?:\.\d+)?$/, 'Enter an amount greater than 0.')
const email = required('Email').email('Enter a valid email address.')
const phone = required('Phone').regex(/^\+[1-9]\d{7,14}$/, 'Enter a valid phone number with country code.')
const longText = required('Details').min(50, 'Please add a little more detail (at least 50 characters).').max(2000)
const consent = z.boolean().refine(Boolean, 'This field is required.')

export const businessSchema = z.object({
  fullName: required('Full name'),
  role: required('Role or title'),
  email,
  phone,
  organization: required('Organisation name'),
  organizationType: required('Organisation type'),
  sector: required('Sector'),
  registrationNumber: z.string(),
  yearsOperating: required('Years operating'),
  city: required('City'),
  revenue: z.string(),
  amount: positiveAmount,
  currency: required('Currency'),
  fundingType: required('Funding type'),
  useOfFunds: longText,
  repaymentCase: longText,
  timeline: required('Target timeline'),
  heard: z.string(),
  privacyConsent: consent,
  facilitationConsent: consent,
  shareConsent: consent,
  website: z.string(),
})

export const providerSchema = z.object({
  fullName: required('Full name'),
  role: required('Role or title'),
  email,
  phone: z.string().refine((value) => !value || /^\+[1-9]\d{7,14}$/.test(value), 'Enter a valid phone number with country code.'),
  organization: required('Organisation name'),
  providerType: required('Provider type'),
  headquarters: required('Headquarters country'),
  regions: z.array(z.string()).min(1, 'Choose at least one region.'),
  ticketMin: z.string(),
  ticketMax: z.string(),
  currency: z.string(),
  instruments: z.array(z.string()),
  sectors: z.array(z.string()),
  criteria: required('Criteria').min(50, 'Please add a little more detail (at least 50 characters).').max(3000),
  privacyConsent: consent,
  facilitationConsent: consent,
  website: z.string(),
}).superRefine((values, context) => {
  const minimum = Number(values.ticketMin.replaceAll(',', ''))
  const maximum = Number(values.ticketMax.replaceAll(',', ''))
  if (values.ticketMin && (!Number.isFinite(minimum) || minimum <= 0)) {
    context.addIssue({ code: 'custom', path: ['ticketMin'], message: 'Enter an amount greater than 0.' })
  }
  if (values.ticketMax && (!Number.isFinite(maximum) || maximum <= 0)) {
    context.addIssue({ code: 'custom', path: ['ticketMax'], message: 'Enter an amount greater than 0.' })
  }
  if (values.ticketMin && values.ticketMax && minimum > maximum) {
    context.addIssue({ code: 'custom', path: ['ticketMin'], message: 'The minimum cannot be higher than the maximum.' })
  }
})

export type BusinessValues = z.infer<typeof businessSchema>
export type ProviderValues = z.infer<typeof providerSchema>
