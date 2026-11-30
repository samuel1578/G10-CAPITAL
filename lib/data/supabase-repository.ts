import type { EnquiryRepository } from '@/lib/data/repository'

const notConnected = (): never => {
  throw new Error('Not connected yet')
}

// TODO: Replace this adapter with the Supabase-backed implementation after project credentials and policies are configured.
export const supabaseRepository: EnquiryRepository = {
  create: async () => notConnected(),
  list: async () => notConnected(),
  getByReference: async () => notConnected(),
  updateStatus: async () => notConnected(),
  addNote: async () => notConnected(),
  reset: async () => notConnected(),
}
