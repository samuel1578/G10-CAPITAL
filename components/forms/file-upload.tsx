'use client'

import { useRef, useState } from 'react'
import { FileText, Upload, X } from 'lucide-react'
import type { DocumentMetadata } from '@/lib/data/types'

const allowedExtensions = ['pdf', 'docx', 'xlsx', 'csv', 'jpg', 'jpeg', 'png']
const maxFileSize = 10 * 1024 * 1024
const maxTotalSize = 25 * 1024 * 1024

export function FileUpload({ onChange }: { onChange: (files: DocumentMetadata[]) => void }) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [files, setFiles] = useState<File[]>([])
  const [error, setError] = useState('')
  const [dragging, setDragging] = useState(false)

  function update(next: File[]) {
    setFiles(next)
    onChange(next.map(({ name, size, type }) => ({ name, size, type })))
  }

  function addFiles(incoming: FileList | File[]) {
    const next = [...files]
    for (const file of Array.from(incoming)) {
      const extension = file.name.split('.').pop()?.toLowerCase() ?? ''
      if (!allowedExtensions.includes(extension)) { setError('This file type is not accepted.'); return }
      if (file.size > maxFileSize) { setError('This file is larger than 10 MB.'); return }
      if (next.length >= 5) { setError('You can upload up to 5 files.'); return }
      if (next.reduce((total, item) => total + item.size, file.size) > maxTotalSize) { setError('Files cannot exceed 25 MB in total.'); return }
      next.push(file)
    }
    setError('')
    update(next)
  }

  function remove(index: number) {
    setError('')
    update(files.filter((_, fileIndex) => fileIndex !== index))
  }

  return (
    <div className="upload-field form-field--wide">
      <label>Supporting documents <span className="optional-label">(optional)</span></label>
      <p className="field-hint">Up to 5 files. PDF, Word, Excel, CSV, JPG or PNG. 10 MB each, 25 MB in total.</p>
      <button
        className="upload-dropzone"
        type="button"
        onClick={() => inputRef.current?.click()}
        data-dragging={dragging}
        onDragOver={(event) => { event.preventDefault(); setDragging(true) }}
        onDragLeave={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setDragging(false) }}
        onDrop={(event) => { event.preventDefault(); setDragging(false); addFiles(event.dataTransfer.files) }}
      >
        <span className="upload-dropzone__icon"><Upload size={17} /></span>
        <span><strong>Choose files</strong> or drag them here</span>
        <span className="upload-dropzone__meta">PDF, DOCX, XLSX, CSV, JPG, PNG</span>
      </button>
      <input ref={inputRef} type="file" accept=".pdf,.docx,.xlsx,.csv,.jpg,.jpeg,.png" multiple className="sr-only" onChange={(event) => { if (event.target.files) addFiles(event.target.files); event.currentTarget.value = '' }} aria-label="Supporting documents" />
      {error && <p className="field-error" role="alert">{error}</p>}
      {files.length > 0 && <ul className="file-list">{files.map((file, index) => <li key={`${file.name}-${file.lastModified}`}><FileText size={16} /><span>{file.name}<small>{(file.size / 1024 / 1024).toFixed(2)} MB</small></span><button type="button" aria-label={`Remove ${file.name}`} onClick={() => remove(index)}><X size={15} /></button></li>)}</ul>}
    </div>
  )
}
