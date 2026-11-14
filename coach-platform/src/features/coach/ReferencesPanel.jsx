import React, { useState } from 'react'
import { Mail, Plus, Send, Trash2 } from 'lucide-react'
import { Field } from '@/components/common/Field'
import { Notice } from '@/components/common/Notice'
import { StatusBadge } from '@/components/common/StatusBadge'
import { coachService } from '@/services/coachService'
import { formatDate } from '@/utils/format'

export function ReferencesPanel({ coach, reload }) {
  const empty = { refereeName: '', refereeEmail: '', refereePhone: '', relationship: '' }
  const [form, setForm] = useState(empty)
  const [error, setError] = useState('')
  const [info, setInfo] = useState('')
  const [busy, setBusy] = useState(false)

  const set = (key) => (event) => setForm((current) => ({ ...current, [key]: event.target.value }))

  const add = async (event) => {
    event.preventDefault()
    setError('')
    setInfo('')
    if (!form.refereeName.trim() || !form.refereeEmail.trim() || !form.relationship.trim()) {
      return setError('Please enter the referee’s name, email address and how they know you.')
    }
    setBusy(true)
    try {
      await coachService.addReference({
        refereeName: form.refereeName.trim(),
        refereeEmail: form.refereeEmail.trim(),
        refereePhone: form.refereePhone.trim() || null,
        relationship: form.relationship.trim(),
      })
      setForm(empty)
      setInfo('We have emailed your referee a short form to complete.')
      await reload()
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  const act = async (action, message) => {
    setError('')
    setInfo('')
    try {
      await action()
      if (message) setInfo(message)
      await reload()
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <>
      {coach.references.length ? (
        <ul className="item-list">
          {coach.references.map((ref) => (
            <li key={ref.id}>
              <Mail size={18} aria-hidden="true" />
              <div className="item-main">
                <strong>{ref.refereeName}</strong>
                <span>{ref.relationship} · {ref.refereeEmail}</span>
                <span>
                  {ref.status === 'Received' ? `Received ${formatDate(ref.respondedAt)}` : `Requested ${formatDate(ref.requestedAt)}`}
                </span>
              </div>
              <StatusBadge status={ref.status} />
              {ref.status !== 'Received' ? (
                <button type="button" className="icon-button small" onClick={() => act(() => coachService.resendReference(ref.id), 'Reminder sent.')} aria-label={`Resend request to ${ref.refereeName}`}>
                  <Send size={15} />
                </button>
              ) : null}
              <button type="button" className="icon-button small" onClick={() => act(() => coachService.deleteReference(ref.id))} aria-label={`Remove ${ref.refereeName}`}>
                <Trash2 size={15} />
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="empty-note">No referees added yet.</p>
      )}

      <form className="waitlist-form upload-form" onSubmit={add} noValidate>
        <div className="form-row">
          <Field label="Referee name">
            <input value={form.refereeName} onChange={set('refereeName')} />
          </Field>
          <Field label="Referee email">
            <input type="email" value={form.refereeEmail} onChange={set('refereeEmail')} />
          </Field>
        </div>
        <div className="form-row">
          <Field label="Phone (optional)">
            <input type="tel" value={form.refereePhone} onChange={set('refereePhone')} />
          </Field>
          <Field label="How they know you" hint="e.g. Head of sport at a school you coached.">
            <input value={form.relationship} onChange={set('relationship')} />
          </Field>
        </div>
        <Notice>{error}</Notice>
        {info ? <Notice kind="ok">{info}</Notice> : null}
        <button className="secondary-button" type="submit" disabled={busy}>
          <Plus size={16} /> {busy ? 'Sending…' : 'Add referee'}
        </button>
      </form>
    </>
  )
}
