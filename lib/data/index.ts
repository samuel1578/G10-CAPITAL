import type { EnquiryRepository } from '@/lib/data/repository'
import { demoRepository } from '@/lib/data/demo-repository'
import { supabaseRepository } from '@/lib/data/supabase-repository'

const isDemo = process.env.NEXT_PUBLIC_DEMO_MODE !== 'false'

export function getRepository(): EnquiryRepository {
  return isDemo ? demoRepository : supabaseRepository
}
