import type {
  CreateEnquiryInput,
  Enquiry,
  EnquiryFilters,
  EnquiryStatus,
  ProviderStatus,
} from '@/lib/data/types'

const STORAGE_KEY = 'g10-demo-v1'
const delay = () => new Promise<void>((resolve) => window.setTimeout(resolve, 400))

const seedRecords: Enquiry[] = [
  {
    reference: 'G10-B-2026-0001', type: 'business', name: 'Ama Mensah', role: 'Managing Director', email: 'ama@example.test', phone: '+233200000001', organization: 'Sample Agro Ltd', amount: 250000, currency: 'GHS', fields: { sector: 'Agriculture', city: 'Accra', timeline: '3 to 6 months', fundingType: 'Debt' }, status: 'Discover', ownerName: 'Demo user', notes: [], statusHistory: [{ status: 'New', by: 'Demo user', at: '2026-11-20T09:00:00.000Z' }, { status: 'Discover', by: 'Demo user', at: '2026-11-21T11:30:00.000Z' }], documents: [], createdAt: '2026-11-20T09:00:00.000Z',
  },
  {
    reference: 'G10-P-2026-0001', type: 'provider', name: 'Kofi Owusu', role: 'Investment Director', email: 'kofi@example.test', phone: '+233200000002', organization: 'Example Capital Fund', ticketMin: 500000, ticketMax: 3000000, currency: 'USD', fields: { providerType: 'Fund', headquarters: 'Ghana', regions: ['Ghana', 'Rest of Africa'] }, status: 'Active partner', ownerName: 'Demo user', notes: [], statusHistory: [{ status: 'New', by: 'Demo user', at: '2026-11-19T08:15:00.000Z' }, { status: 'Active partner', by: 'Demo user', at: '2026-11-21T10:00:00.000Z' }], documents: [], createdAt: '2026-11-19T08:15:00.000Z',
  },
  {
    reference: 'G10-B-2026-0002', type: 'business', name: 'Nana Boateng', role: 'Finance Lead', email: 'nana@example.test', phone: '+233200000003', organization: 'Demo Coast Logistics', amount: 180000, currency: 'USD', fields: { sector: 'Transport and logistics', city: 'Tema', timeline: '6 to 12 months', fundingType: 'Debt and equity' }, status: 'Under review', ownerName: null, notes: [], statusHistory: [{ status: 'New', by: 'Demo user', at: '2026-11-24T14:00:00.000Z' }, { status: 'Under review', by: 'Demo user', at: '2026-11-24T15:00:00.000Z' }], documents: [], createdAt: '2026-11-24T14:00:00.000Z',
  },
  {
    reference: 'G10-P-2026-0002', type: 'provider', name: 'Esi Addo', role: 'Portfolio Manager', email: 'esi@example.test', phone: '+233200000004', organization: 'Illustrative Growth Partners', ticketMin: 100000, ticketMax: 800000, currency: 'GHS', fields: { providerType: 'Private investor', headquarters: 'Ghana', regions: ['Ghana'] }, status: 'Under review', ownerName: null, notes: [], statusHistory: [{ status: 'New', by: 'Demo user', at: '2026-11-25T09:15:00.000Z' }, { status: 'Under review', by: 'Demo user', at: '2026-11-25T10:30:00.000Z' }], documents: [], createdAt: '2026-11-25T09:15:00.000Z',
  },
  {
    reference: 'G10-B-2026-0003', type: 'business', name: 'Yaw Asare', role: 'Founder', email: 'yaw@example.test', phone: '+233200000005', organization: 'Example Solar Works', amount: 900000, currency: 'GHS', fields: { sector: 'Energy', city: 'Kumasi', timeline: 'More than 12 months', fundingType: 'Equity' }, status: 'Prepare', ownerName: 'Demo user', notes: [], statusHistory: [{ status: 'New', by: 'Demo user', at: '2026-11-18T12:10:00.000Z' }, { status: 'Prepare', by: 'Demo user', at: '2026-11-22T12:10:00.000Z' }], documents: [], createdAt: '2026-11-18T12:10:00.000Z',
  },
  {
    reference: 'G10-B-2026-0004', type: 'business', name: 'Akua Ofori', role: 'Operations Director', email: 'akua@example.test', phone: '+233200000006', organization: 'Sample Orchard Foods', amount: 75000, currency: 'GBP', fields: { sector: 'Manufacturing', city: 'Accra', timeline: 'Within 3 months', fundingType: 'Not sure yet' }, status: 'Not a fit', ownerName: 'Demo user', notes: [], statusHistory: [{ status: 'New', by: 'Demo user', at: '2026-11-16T08:00:00.000Z' }, { status: 'Not a fit', reason: 'Demo outcome', by: 'Demo user', at: '2026-11-18T08:00:00.000Z' }], documents: [], createdAt: '2026-11-16T08:00:00.000Z',
  },
]

function readRecords(): Enquiry[] {
  if (typeof window === 'undefined') return seedRecords
  const raw = window.localStorage.getItem(STORAGE_KEY)
  if (!raw) {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(seedRecords))
    return seedRecords
  }
  try {
    const parsed: unknown = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed as Enquiry[] : seedRecords
  } catch {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(seedRecords))
    return seedRecords
  }
}

function writeRecords(records: Enquiry[]) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(records))
  window.dispatchEvent(new CustomEvent('g10-demo-change'))
}

function formatAmount(value: number | undefined) {
  if (value === undefined) return '0001'
  return String(value).padStart(4, '0')
}

export const demoRepository = {
  async create(input: CreateEnquiryInput): Promise<Enquiry> {
    await delay()
    const records = readRecords()
    const year = new Date().getFullYear()
    const prefix = input.type === 'business' ? `G10-B-${year}-` : `G10-P-${year}-`
    const existingCount = records.filter((record) => record.reference.startsWith(prefix)).length
    const reference = `${prefix}${formatAmount(existingCount + 1)}`
    const createdAt = new Date().toISOString()
    const enquiry: Enquiry = {
      ...input,
      reference,
      status: 'New',
      ownerName: null,
      notes: [],
      statusHistory: [{ status: 'New', by: 'Website', at: createdAt }],
      documents: input.documents ?? [],
      createdAt,
    }
    writeRecords([enquiry, ...records])
    return enquiry
  },

  async list(filters: EnquiryFilters = {}): Promise<Enquiry[]> {
    await delay()
    const search = filters.search?.trim().toLowerCase() ?? ''
    return readRecords()
      .filter((record) => filters.type === undefined || filters.type === 'all' || record.type === filters.type)
      .filter((record) => !filters.status || filters.status === 'all' || record.status === filters.status)
      .filter((record) => !filters.currency || filters.currency === 'all' || record.currency === filters.currency)
      .filter((record) => !search || `${record.name} ${record.organization} ${record.reference}`.toLowerCase().includes(search))
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  },

  async getByReference(reference: string): Promise<Enquiry | null> {
    await delay()
    return readRecords().find((record) => record.reference === reference) ?? null
  },

  async updateStatus(reference: string, status: EnquiryStatus, reason?: string): Promise<Enquiry | null> {
    await delay()
    const records = readRecords()
    const index = records.findIndex((record) => record.reference === reference)
    if (index < 0) return null
    const updated: Enquiry = {
      ...records[index],
      status,
      statusHistory: [...records[index].statusHistory, { status, reason, by: 'Demo user', at: new Date().toISOString() }],
    }
    records[index] = updated
    writeRecords(records)
    return updated
  },

  async addNote(reference: string, text: string): Promise<Enquiry | null> {
    await delay()
    const records = readRecords()
    const index = records.findIndex((record) => record.reference === reference)
    if (index < 0) return null
    const updated: Enquiry = {
      ...records[index],
      notes: [...records[index].notes, { text, author: 'Demo user', createdAt: new Date().toISOString() }],
    }
    records[index] = updated
    writeRecords(records)
    return updated
  },

  async reset(): Promise<void> {
    await delay()
    writeRecords(seedRecords)
  },
}

export type DemoEnquiryStatus = EnquiryStatus | ProviderStatus
