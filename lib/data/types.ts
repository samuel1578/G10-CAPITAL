export type EnquiryKind = 'business' | 'provider'

export type BusinessStatus =
  | 'New'
  | 'Under review'
  | 'Qualified'
  | 'Discover'
  | 'Prepare'
  | 'Match'
  | 'Introduce'
  | 'Follow through'
  | 'Closed'
  | 'Not a fit'
  | 'Spam'

export type ProviderStatus = 'New' | 'Under review' | 'Active partner' | 'Not a fit' | 'Spam' | 'Inactive'
export type EnquiryStatus = BusinessStatus | ProviderStatus
export type FieldValue = string | number | boolean | string[]

export type DocumentMetadata = {
  name: string
  size: number
  type: string
}

export type StatusEvent = {
  status: EnquiryStatus
  reason?: string
  by: string
  at: string
}

export type EnquiryNote = {
  text: string
  author: string
  createdAt: string
}

export type Enquiry = {
  reference: string
  type: EnquiryKind
  name: string
  role: string
  email: string
  phone: string
  organization: string
  amount?: number
  currency?: string
  ticketMin?: number
  ticketMax?: number
  fields: Record<string, FieldValue>
  status: EnquiryStatus
  ownerName: string | null
  notes: EnquiryNote[]
  statusHistory: StatusEvent[]
  documents: DocumentMetadata[]
  createdAt: string
}

export type CreateEnquiryInput = {
  type: EnquiryKind
  name: string
  role: string
  email: string
  phone: string
  organization: string
  amount?: number
  currency?: string
  ticketMin?: number
  ticketMax?: number
  fields: Record<string, FieldValue>
  documents?: DocumentMetadata[]
}

export type EnquiryFilters = {
  type?: EnquiryKind | 'all'
  status?: string
  currency?: string
  search?: string
}
