import React, { useState } from 'react'
import { FileText, Trash2, Upload } from 'lucide-react'
import { Field } from '@/components/common/Field'
import { Notice } from '@/components/common/Notice'
import { StatusBadge } from '@/components/common/StatusBadge'
import { DOCUMENT_LABELS, MAX_DOCUMENT_BYTES, documentLabel } from '@/constants'
import { coachService } from '@/services/coachService'
import { formatDate, formatSize } from '@/utils/format'

export function DocumentsPanel({ coach, reload }) {
  const [type, setType] = useState('IdDocument')
  const [file, setFile] = useState(null)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [inputKey, setInputKey] = useState(0)

  const upload = async (event) => {
    event.preventDefault()
    setError('')
    if (!file) return setError('Choose a file to upload.')
    if (file.size > MAX_DOCUMENT_BYTES) return setError('That file is larger than 10 MB.')
    setBusy(true)
    try {
      await coachService.uploadDocument({ type, file })
      setFile(null)
      setInputKey((k) => k + 1)
      await reload()
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  const remove = async (id) => {
    setError('')
    try {
      await coachService.deleteDocument(id)
      await reload()
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <>
      {coach.documents.length ? (
        <ul className="item-list">
          {coach.documents.map((doc) => (
            <li key={doc.id}>
              <FileText size={18} aria-hidden="true" />
              <div className="item-main">
                <strong>{documentLabel(doc.type)}</strong>
                <span>{doc.originalFileName} · {formatSize(doc.sizeBytes)} · {formatDate(doc.uploadedAt)}</span>
                {doc.reviewNote ? <span className="item-note">Note from EVO: {doc.reviewNote}</span> : null}
              </div>
              <StatusBadge status={doc.status} />
              <button type="button" className="icon-button small" onClick={() => remove(doc.id)} aria-label={`Delete ${doc.originalFileName}`}>
                <Trash2 size={15} />
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="empty-note">No documents uploaded yet.</p>
      )}

      <form className="waitlist-form upload-form" onSubmit={upload} noValidate>
        <div className="form-row">
          <Field label="Document type">
            <select value={type} onChange={(e) => setType(e.target.value)}>
              {Object.entries(DOCUMENT_LABELS).map(([value, label]) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>
          </Field>
          <Field label="File" hint="PDF, JPG or PNG, up to 10 MB.">
            <input key={inputKey} type="file" accept=".pdf,.jpg,.jpeg,.png" onChange={(e) => setFile(e.target.files?.[0] || null)} />
          </Field>
        </div>
        <Notice>{error}</Notice>
        <button className="secondary-button" type="submit" disabled={busy}>
          <Upload size={16} /> {busy ? 'Uploading…' : 'Upload document'}
        </button>
      </form>
    </>
  )
}
