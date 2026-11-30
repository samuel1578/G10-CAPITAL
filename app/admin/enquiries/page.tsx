'use client'

import Link from 'next/link'
import { useCallback, useEffect, useState } from 'react'
import { ArrowDownUp, ArrowUpRight, RotateCcw, Search } from 'lucide-react'
import { AdminGuard, AdminShell } from '@/components/admin/admin-shell'
import { getRepository } from '@/lib/data'
import type { Enquiry } from '@/lib/data/types'

const statusOptions = ['New', 'Under review', 'Qualified', 'Discover', 'Prepare', 'Match', 'Introduce', 'Follow through', 'Closed', 'Not a fit', 'Active partner', 'Spam', 'Inactive']

function formatMoney(enquiry: Enquiry) {
  const value = enquiry.type === 'business' ? enquiry.amount : enquiry.ticketMin
  if (value === undefined) return 'Not specified'
  const formatted = new Intl.NumberFormat('en-GH', { maximumFractionDigits: 0 }).format(value)
  return `${enquiry.currency ?? ''} ${formatted}${enquiry.type === 'provider' && enquiry.ticketMax ? ` – ${new Intl.NumberFormat('en-GH', { maximumFractionDigits: 0 }).format(enquiry.ticketMax)}` : ''}`.trim()
}

function received(date: string) {
  return new Intl.DateTimeFormat('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date(date))
}

export default function EnquiriesPage() {
  const [records, setRecords] = useState<Enquiry[]>([])
  const [type, setType] = useState<'all' | 'business' | 'provider'>('all')
  const [status, setStatus] = useState('all')
  const [currency, setCurrency] = useState('all')
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [resetting, setResetting] = useState(false)

  const loadRecords = useCallback(async () => {
    setLoading(true)
    try {
      setRecords(await getRepository().list({ type, status, currency, search }))
    } finally {
      setLoading(false)
    }
  }, [currency, search, status, type])

  useEffect(() => { void loadRecords() }, [loadRecords])

  async function resetDemo() {
    setResetting(true)
    await getRepository().reset()
    await loadRecords()
    setResetting(false)
  }

  const tabs = [
    { value: 'all', label: 'All' },
    { value: 'business', label: 'Businesses' },
    { value: 'provider', label: 'Capital providers' },
  ] as const

  return (
    <AdminGuard><AdminShell>
      <div className="admin-page-heading"><div><p className="eyebrow"><span className="section-index">Staff area</span>Enquiry management</p><h1>Enquiries</h1></div><button type="button" className="button button--outline" onClick={resetDemo} disabled={resetting}><RotateCcw size={15} />{resetting ? 'Resetting...' : 'Reset demo data'}</button></div>
      <section className="admin-panel">
        <div className="admin-toolbar">
          <div className="admin-tabs" role="tablist" aria-label="Enquiry type">{tabs.map((tab) => <button type="button" role="tab" aria-selected={type === tab.value} className={type === tab.value ? 'is-active' : ''} onClick={() => setType(tab.value)} key={tab.value}>{tab.label}</button>)}</div>
          <div className="admin-filters">
            <label className="admin-search"><Search size={16} /><span className="sr-only">Search by name, organisation or reference</span><input placeholder="Search by name, organisation or reference" value={search} onChange={(event) => setSearch(event.target.value)} /></label>
            <label><span className="sr-only">Status</span><select value={status} onChange={(event) => setStatus(event.target.value)}><option value="all">All statuses</option>{statusOptions.map((option) => <option key={option}>{option}</option>)}</select></label>
            <label><span className="sr-only">Currency</span><select value={currency} onChange={(event) => setCurrency(event.target.value)}><option value="all">All currencies</option>{['GHS', 'USD', 'GBP', 'EUR'].map((option) => <option key={option}>{option}</option>)}</select></label>
          </div>
        </div>
        <div className="admin-table-heading"><span><ArrowDownUp size={14} /> Sorted by received</span><span>{loading ? 'Loading...' : `${records.length} enquiries`}</span></div>
        {loading ? <div className="admin-skeleton-list" aria-label="Loading enquiries"><span /><span /><span /><span /></div> : records.length === 0 ? <div className="admin-empty"><div className="admin-empty__mark">G10</div><h2>{search || status !== 'all' || currency !== 'all' ? 'No enquiries match your filters.' : 'No enquiries yet.'}</h2>{!search && status === 'all' && currency === 'all' && <p>Submit one from the contact page to see it here.</p>}</div> : (
          <>
            <div className="desktop-table-wrap"><table className="admin-table"><thead><tr><th>Reference</th><th>Organisation</th><th>Type</th><th>Amount or ticket size</th><th>Status</th><th>Received</th><th><span className="sr-only">Open record</span></th></tr></thead><tbody>{records.map((record) => <tr key={record.reference}><td><Link href={`/admin/enquiries/${record.reference}`}>{record.reference}</Link></td><td>{record.organization}</td><td>{record.type === 'business' ? 'Business' : 'Capital provider'}</td><td>{formatMoney(record)}</td><td><span className="status-badge">{record.status}</span></td><td>{received(record.createdAt)}</td><td><Link className="row-arrow" href={`/admin/enquiries/${record.reference}`} aria-label={`View ${record.reference}`}><ArrowUpRight size={16} /></Link></td></tr>)}</tbody></table></div>
            <div className="admin-mobile-cards">{records.map((record) => <Link className="admin-mobile-card" href={`/admin/enquiries/${record.reference}`} key={record.reference}><div><span className="status-badge">{record.status}</span><span className="admin-mobile-card__date">{received(record.createdAt)}</span></div><h2>{record.organization}</h2><p>{record.reference} · {record.type === 'business' ? 'Business' : 'Capital provider'}</p><strong>{formatMoney(record)}</strong><ArrowUpRight size={16} /></Link>)}</div>
          </>
        )}
      </section>
    </AdminShell></AdminGuard>
  )
}
