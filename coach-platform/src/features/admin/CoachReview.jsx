import React, { useCallback, useEffect, useState } from 'react'
import { ArrowLeft, Check, ExternalLink, X } from 'lucide-react'
import { Field } from '@/components/common/Field'
import { Notice } from '@/components/common/Notice'
import { StatusBadge } from '@/components/common/StatusBadge'
import { documentLabel } from '@/constants'
import { adminService } from '@/services/adminService'
import { formatMoney, formatSize } from '@/utils/format'

export function CoachReview({ id, onBack }) {
  const [detail, setDetail] = useState(null)
  const [error, setError] = useState('')
  const [reason, setReason] = useState('')
  const [notes, setNotes] = useState({})
  const [busy, setBusy] = useState(false)

  const load = useCallback(async () => {
    try {
      setDetail(await adminService.getCoach(id))
    } catch (err) {
      setError(err.message)
    }
  }, [id])

  useEffect(() => {
    load()
  }, [load])

  const run = async (fn) => {
    setError('')
    setBusy(true)
    try {
      await fn()
      await load()
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  const reviewDoc = (docId, approve) =>
    run(() => adminService.reviewDocument(docId, { approve, note: notes[docId]?.trim() }))

  const decide = (action) => {
    if ((action === 'reject' || action === 'suspend') && !reason.trim()) {
      setError('Please give a reason. The coach will see it.')
      return
    }
    run(async () => {
      await adminService.decide(id, action, reason.trim())
      setReason('')
    })
  }

  const view = (docId) => adminService.openDocument(docId).catch((err) => setError(err.message))

  if (!detail) {
    return (
      <>
        <button type="button" className="link-button back-link" onClick={onBack}><ArrowLeft size={14} /> Back to queue</button>
        {error ? <Notice>{error}</Notice> : <p className="empty-note">Loading…</p>}
      </>
    )
  }

  const p = detail.profile
  const blockers = detail.missingForApproval || []

  return (
    <>
      <button type="button" className="link-button back-link" onClick={onBack}><ArrowLeft size={14} /> Back to queue</button>

      <div className="review-head">
        <div>
          <h2>{p.displayName}</h2>
          <p className="empty-note">{p.headline || 'No headline'} · {[p.city, p.province].filter(Boolean).join(', ') || 'No location'}</p>
          <p className="empty-note">{detail.email}{detail.phone ? ` · ${detail.phone}` : ''}</p>
        </div>
        <StatusBadge status={p.status} />
      </div>

      <div className="review-grid">
        <div className="sub-panel">
          <h3>Profile</h3>
          <p>{p.bio || 'No bio.'}</p>
          <p className="empty-note">
            {p.yearsExperience} years · {formatMoney(p.hourlyRate)}/hr · {(p.sports || []).map((s) => (s.level ? `${s.sportName} (${s.level})` : s.sportName)).join(', ') || 'No sports'}
          </p>
          {p.rejectionReason ? <p className="empty-note">Last rejection reason: {p.rejectionReason}</p> : null}
        </div>

        <div className="sub-panel">
          <h3>Before approval</h3>
          {blockers.length ? (
            <ul className="missing-list">{blockers.map((b) => <li key={b}>{b}</li>)}</ul>
          ) : (
            <p className="empty-note">All screening requirements are met.</p>
          )}
        </div>
      </div>

      <div className="sub-panel">
        <h3>Documents</h3>
        {p.documents.length ? (
          <ul className="item-list">
            {p.documents.map((doc) => (
              <li key={doc.id} className="stacked">
                <div className="item-line">
                  <div className="item-main">
                    <strong>{documentLabel(doc.type)}</strong>
                    <span>{doc.originalFileName} · {formatSize(doc.sizeBytes)}</span>
                  </div>
                  <StatusBadge status={doc.status} />
                  <button type="button" className="secondary-button small" onClick={() => view(doc.id)}>
                    <ExternalLink size={14} /> Open
                  </button>
                </div>
                <div className="item-line">
                  <input
                    className="inline-input"
                    placeholder="Note to coach (optional)"
                    value={notes[doc.id] ?? doc.reviewNote ?? ''}
                    onChange={(e) => setNotes((current) => ({ ...current, [doc.id]: e.target.value }))}
                    aria-label="Review note"
                  />
                  <button type="button" className="primary-button small" disabled={busy} onClick={() => reviewDoc(doc.id, true)}><Check size={14} /> Approve</button>
                  <button type="button" className="secondary-button small" disabled={busy} onClick={() => reviewDoc(doc.id, false)}><X size={14} /> Reject</button>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="empty-note">No documents uploaded.</p>
        )}
      </div>

      <div className="sub-panel">
        <h3>References</h3>
        {detail.references.length ? (
          <ul className="item-list">
            {detail.references.map((ref) => (
              <li key={ref.id} className="stacked">
                <div className="item-line">
                  <div className="item-main">
                    <strong>{ref.refereeName}</strong>
                    <span>{ref.relationship} · {ref.refereeEmail}{ref.refereePhone ? ` · ${ref.refereePhone}` : ''}</span>
                  </div>
                  <StatusBadge status={ref.status} />
                </div>
                {ref.status === 'Received' ? (
                  <p className="reference-answer">
                    <strong>{ref.recommend ? 'Recommends this coach' : 'Does not recommend this coach'}</strong>
                    {ref.comment ? ` — “${ref.comment}”` : ''}
                    {ref.hasConcerns ? <span className="item-note"> Concerns raised: {ref.concernDetails || 'no details given'}</span> : null}
                  </p>
                ) : null}
              </li>
            ))}
          </ul>
        ) : (
          <p className="empty-note">No referees added.</p>
        )}
      </div>

      <div className="sub-panel">
        <h3>Decision</h3>
        <Field label="Reason (required to reject or suspend, shown to the coach)">
          <textarea rows={3} value={reason} onChange={(e) => setReason(e.target.value)} />
        </Field>
        <Notice>{error}</Notice>
        <div className="action-row">
          {p.status === 'Pending' ? (
            <>
              <button type="button" className="primary-button" disabled={busy} onClick={() => decide('approve')}>Approve and list</button>
              <button type="button" className="secondary-button" disabled={busy} onClick={() => decide('reject')}>Reject</button>
            </>
          ) : null}
          {p.status === 'Verified' ? (
            <button type="button" className="secondary-button" disabled={busy} onClick={() => decide('suspend')}>Suspend</button>
          ) : null}
          {p.status === 'Suspended' ? (
            <button type="button" className="primary-button" disabled={busy} onClick={() => decide('reinstate')}>Reinstate</button>
          ) : null}
          {p.status === 'Draft' || p.status === 'Rejected' ? (
            <>
              <button type="button" className="primary-button" disabled={busy} onClick={() => decide('publish')}>Publish now</button>
              <span className="empty-note">The coach has not submitted. Publishing skips the screening checks.</span>
            </>
          ) : null}
        </div>
      </div>
    </>
  )
}
