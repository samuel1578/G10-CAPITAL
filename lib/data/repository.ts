import type { CreateEnquiryInput, Enquiry, EnquiryFilters, EnquiryStatus } from '@/lib/data/types'

export interface EnquiryRepository {
  create(input: CreateEnquiryInput): Promise<Enquiry>
  list(filters?: EnquiryFilters): Promise<Enquiry[]>
  getByReference(reference: string): Promise<Enquiry | null>
  updateStatus(reference: string, status: EnquiryStatus, reason?: string): Promise<Enquiry | null>
  addNote(reference: string, text: string): Promise<Enquiry | null>
  reset(): Promise<void>
}
