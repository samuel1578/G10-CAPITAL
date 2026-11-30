'use client'

import Link from 'next/link'
import { useCallback, useEffect, useState } from 'react'
import { ArrowLeft, FileText, Plus } from 'lucide-react'
import { AdminGuard, AdminShell } from '@/components/admin/admin-shell'
import { getRepository } from '@/lib/data'
import type { Enquiry, EnquiryStatus } from '@/lib/data/types'

const businessTransitions: Record<EnquiryStatus, EnquiryStatus[]> = {
  New: ['Under review', 'Not a fit', 'Spam'],
  'Under review': ['New', 'Qualified', 'Not a fit', 'Spam'],
  Qualified: ['Under review', 'Discover', 'Not a fit', 'Spam'],
  Discover: ['Qualified', 'Prepare'],
  Prepare: ['Discover', 'Match'],
  Match: ['Prepare', 'Introduce'],
  Introduce: ['Match', 'Follow through'],
  'Follow through': ['Introduce', 'Closed'],
  Closed: ['Follow through'],
  'Not a fit': ['Under review'],
  Spam: ['Under review'],
  'Active partner': [],
  Inactive: [],
}
const providerTransitions: Record<EnquiryStatus, EnquiryStatus[]> = {
  New: ['Under review', 'Not a fit', 'Spam'],
  'Under review': ['New', 'Active partner', 'Not a fit', 'Spam'],
  'Active partner': ['Under review', 'Inactive'],
  Inactive: ['Active partner'],
  'Not a fit': ['Under review'],
  Spam: ['Under review'],
  Qualified: [],
  Discover: [],
  Prepare: [],
  Match: [],
  Introduce: [],
  'Follow through': [],
  Closed: [],
}
const detailLabels: Record<string, string> = {
  fullName: 'Full name', role: 'Role or title', email: 'Email', phone: 'Phone', organization: 'Organisation name', organizationType: 'Organisation type', sector: 'Sector', registrationNumber: 'Company registration number', yearsOperating: 'Years operating', city: 'City', revenue: 'Annual revenue', amount: 'Amount sought', currency: 'Currency', fundingType: 'Funding type', useOfFunds: 'Use of funds', repaymentCase: 'Case for repayment or investor return', timeline: 'Target timeline', heard: 'How did you hear about us?', providerType: 'Provider type', headquarters: 'Headquarters country', regions: 'Regions of interest', ticketMin: 'Typical ticket size, minimum', ticketMax: 'Typical ticket size, maximum', instruments: 'Instruments', sectors: 'Sectors of interest', criteria: 'Criteria and target opportunities',
}

function fieldLabel(key: string) { return detailLabels[key] ?? key }

export default function EnquiryDetailPage({ params }: { params: Promise<{ ref: string }> }) {
  const [reference, setReference] = useState('')
  const [record, setRecord] = useState<Enquiry | null>(null)
  const [loading, setLoading] = useState(true)
  const [nextStatus, setNextStatus] = useState('')
  const [reason, setReason] = useState('')
  const [note, setNote] = useState('')
  const [message, setMessage] = useState('')

  useEffect(() => { void params.then(({ ref }) => setReference(decodeURIComponent(ref))) }, [params])
  const load = useCallback(async () => {
    if (!reference) return
    setLoading(true)
    const enquiry = await getRepository().getByReference(reference)
    setRecord(enquiry)
    setNextStatus(enquiry?.status ?? '')
    setLoading(false)
  }, [reference])
  useEffect(() => { void load() }, [load])

  const allowedStatuses = record
    ? (record.type === 'provider' ? providerTransitions : businessTransitions)[record.status]
    : []

  async function updateStatus(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if ((nextStatus === 'Closed' || nextStatus === 'Not a fit') && !reason.trim()) { setMessage('Reason is required when closing or marking as not a fit.'); return }
    const updated = await getRepository().updateStatus(reference, nextStatus as EnquiryStatus, reason || undefined)
    setRecord(updated)
    setReason('')
    setMessage('Status updated.')
  }

  async function addNote(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!note.trim()) return
    const updated = await getRepository().addNote(reference, note.trim())
    setRecord(updated)
    setNote('')
    setMessage('Note added.')
  }

  if (loading) return <AdminGuard><AdminShell><div className="admin-loading" aria-label="Loading enquiry" /></AdminShell></AdminGuard>
  if (!record) return <AdminGuard><AdminShell><div className="admin-empty"><h1>No enquiry found.</h1><Link href="/admin/enquiries">Back to enquiries</Link></div></AdminShell></AdminGuard>

  const groups = record.type === 'business'
    ? [{ title: 'Contact', keys: ['fullName', 'role', 'email', 'phone'] }, { title: 'Organisation', keys: ['organization', 'organizationType', 'sector', 'registrationNumber', 'yearsOperating', 'city', 'revenue'] }, { title: 'Funding need', keys: ['amount', 'currency', 'fundingType', 'useOfFunds', 'repaymentCase', 'timeline', 'heard'] }]
    : [{ title: 'Contact', keys: ['fullName', 'role', 'email', 'phone'] }, { title: 'Organisation', keys: ['organization', 'providerType', 'headquarters'] }, { title: 'Criteria', keys: ['regions', 'ticketMin', 'ticketMax', 'currency', 'instruments', 'sectors', 'criteria'] }]

  return (
    <AdminGuard><AdminShell>
      <Link href="/admin/enquiries" className="admin-back-link"><ArrowLeft size={15} />Back to enquiries</Link>
      <div className="admin-detail-heading"><div><p className="eyebrow"><span className="section-index">{record.reference}</span>{record.type === 'business' ? 'Business enquiry' : 'Capital provider enquiry'}</p><h1>{record.organization}</h1></div><span className="status-badge">{record.status}</span></div>
      {message && <p className="admin-flash" role="status">{message}</p>}
      <div className="admin-detail-grid">
        <div className="admin-detail-main">
          {groups.map((group) => <section className="detail-section admin-panel" key={group.title}><h2>{group.title}</h2><dl>{group.keys.map((key) => {
            const value = record.fields[key] ?? record[key as keyof Enquiry]
            if (value === undefined || value === null || value === '') return null
            return <div key={key}><dt>{fieldLabel(key)}</dt><dd>{Array.isArray(value) ? value.join(', ') : typeof value === 'object' ? String(value) : String(value)}</dd></div>
          })}</dl></section>)}
          <section className="detail-section admin-panel"><h2>Documents</h2>{record.documents.length === 0 ? <p className="empty-detail">No documents uploaded.</p> : <ul className="detail-documents">{record.documents.map((document) => <li key={document.name}><FileText size={16} />{document.name}</li>)}</ul>}</section>
          <section className="detail-section admin-panel"><h2>Status history</h2><ol className="history-list">{record.statusHistory.map((event, index) => <li key={`${event.status}-${event.at}-${index}`}><span className="history-dot" /><div><strong>{event.status}</strong><p>{event.by} · {new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(event.at))}</p>{event.reason && <p>{event.reason}</p>}</div></li>)}</ol></section>
          <section className="detail-section admin-panel"><h2>Notes</h2>{record.notes.length > 0 && <ul className="note-list">{record.notes.map((item) => <li key={`${item.createdAt}-${item.text}`}><p>{item.text}</p><small>{item.author} · {new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(item.createdAt))}</small></li>)}</ul>}<form className="admin-note-form" onSubmit={addNote}><label htmlFor="internal-note">Internal note</label><textarea id="internal-note" placeholder="Add an internal note" value={note} onChange={(event) => setNote(event.target.value)} /><button className="button button--outline" type="submit" disabled={!note.trim()}><Plus size={15} />Add note</button></form></section>
        </div>
        <aside className="admin-detail-aside admin-panel">
          <h2>Enquiry status</h2>
          <form onSubmit={updateStatus}>
            <label className="form-field" htmlFor="move-status">Move to<select id="move-status" value={nextStatus} onChange={(event) => setNextStatus(event.target.value)}><option value={record.status}>{record.status}</option>{allowedStatuses.map((status) => <option key={status} value={status}>{status}</option>)}</select></label>
            {(nextStatus === 'Closed' || nextStatus === 'Not a fit') && <label className="form-field" htmlFor="status-reason">Reason (required)<textarea id="status-reason" value={reason} onChange={(event) => setReason(event.target.value)} required /></label>}
            <button type="submit" className="button button--primary">Update status</button>
          </form>
          <div className="detail-meta"><span>Received</span><strong>{new Intl.DateTimeFormat('en-GB', { dateStyle: 'long' }).format(new Date(record.createdAt))}</strong><span>Owner</span><strong>{record.ownerName ?? 'Unassigned'}</strong></div>
        </aside>
      </div>
    </AdminShell></AdminGuard>
  )
}
