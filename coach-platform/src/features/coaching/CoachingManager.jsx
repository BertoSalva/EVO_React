import React, { useCallback, useEffect, useState } from 'react'
import { Download } from 'lucide-react'
import { Field } from '@/components/common/Field'
import { Notice } from '@/components/common/Notice'
import { adminService } from '@/services/adminService'
import { coachDirectoryService } from '@/services/coachService'
import { coachingService } from '@/services/coachingService'
import { formatMoney } from '@/utils/format'
import { mapLink } from './SessionMap'
import { dayKey, downloadClaimsCsv, formatDay, formatDuration, formatTime } from './coachingUtils'

const EMPTY_ADD = { coachProfileId: '', clientProfileId: '', preseasonRate: '', practiceRate: '', gameRate: '' }
const toRate = (value) => (value === '' || Number.isNaN(Number(value)) ? null : Number(value))

function AddCoachForm({ admin, onSaved }) {
  const [coaches, setCoaches] = useState([])
  const [institutions, setInstitutions] = useState([])
  const [form, setForm] = useState(EMPTY_ADD)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    coachDirectoryService.list({ pageSize: 50, sort: 'rating' }).then((page) => setCoaches(page.items || [])).catch(() => {})
    if (admin) adminService.listInstitutions().then(setInstitutions).catch(() => {})
  }, [admin])

  const set = (key) => (event) => setForm((current) => ({ ...current, [key]: event.target.value }))

  const submit = async (event) => {
    event.preventDefault()
    setError('')
    const rates = [toRate(form.preseasonRate), toRate(form.practiceRate), toRate(form.gameRate)]
    if (!form.coachProfileId) return setError('Choose a coach.')
    if (admin && !form.clientProfileId) return setError('Choose an institution.')
    if (rates.some((r) => r === null || r < 0)) return setError('Enter a rate for each session type (0 or more).')
    setBusy(true)
    try {
      await coachingService.saveEngagement({
        coachProfileId: form.coachProfileId,
        clientProfileId: admin ? form.clientProfileId : null,
        preseasonRate: rates[0],
        practiceRate: rates[1],
        gameRate: rates[2],
      })
      setForm(EMPTY_ADD)
      onSaved()
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <form className="waitlist-form coaching-add" onSubmit={submit} noValidate>
      <h3>Add a coach</h3>
      <div className="form-row">
        <Field label="Coach">
          <select value={form.coachProfileId} onChange={set('coachProfileId')}>
            <option value="">Select a verified coach</option>
            {coaches.map((c) => <option key={c.id} value={c.id}>{c.displayName}{c.city ? ` · ${c.city}` : ''}</option>)}
          </select>
        </Field>
        {admin ? (
          <Field label="Institution">
            <select value={form.clientProfileId} onChange={set('clientProfileId')}>
              <option value="">Select an institution</option>
              {institutions.map((i) => <option key={i.id} value={i.id}>{i.organisationName || i.name}</option>)}
            </select>
          </Field>
        ) : null}
      </div>
      <div className="form-row">
        <Field label="Preseason rate (R)"><input type="number" min="0" step="0.01" value={form.preseasonRate} onChange={set('preseasonRate')} /></Field>
        <Field label="Practice rate (R)"><input type="number" min="0" step="0.01" value={form.practiceRate} onChange={set('practiceRate')} /></Field>
        <Field label="Game rate (R)"><input type="number" min="0" step="0.01" value={form.gameRate} onChange={set('gameRate')} /></Field>
      </div>
      <Notice>{error}</Notice>
      <button className="primary-button small" type="submit" disabled={busy}>{busy ? 'Saving…' : 'Add coach'}</button>
    </form>
  )
}

function EngagementRow({ engagement, claim, admin, onChanged, onError }) {
  const [rates, setRates] = useState({
    preseasonRate: engagement.preseasonRate,
    practiceRate: engagement.practiceRate,
    gameRate: engagement.gameRate,
  })
  const [sessions, setSessions] = useState(null)
  const [busy, setBusy] = useState(false)

  const dirty = ['preseasonRate', 'practiceRate', 'gameRate'].some((k) => Number(rates[k]) !== engagement[k])
  const set = (key) => (event) => setRates((current) => ({ ...current, [key]: event.target.value }))

  const run = async (action) => {
    onError('')
    setBusy(true)
    try {
      await action()
      setSessions(null)
      onChanged()
    } catch (err) {
      onError(err.message)
    } finally {
      setBusy(false)
    }
  }

  const save = (isActive = engagement.isActive) => {
    const values = [toRate(rates.preseasonRate), toRate(rates.practiceRate), toRate(rates.gameRate)]
    if (values.some((v) => v === null || v < 0)) return onError('Rates must be 0 or more.')
    return run(() => coachingService.updateEngagement(engagement.id, {
      preseasonRate: values[0], practiceRate: values[1], gameRate: values[2], isActive,
    }))
  }

  const toggleSessions = async () => {
    if (sessions) return setSessions(null)
    try {
      setSessions(await coachingService.sessions(engagement.id))
    } catch (err) {
      onError(err.message)
    }
  }

  const download = async () => {
    try {
      const list = sessions || (await coachingService.sessions(engagement.id))
      downloadClaimsCsv(list, `evo-claims-${engagement.coachName.replace(/\W+/g, '-')}-${dayKey(new Date())}.csv`)
    } catch (err) {
      onError(err.message)
    }
  }

  const clear = () => {
    if (!window.confirm(`Mark ${formatMoney(claim.openAmount)} for ${engagement.coachName} as paid? This closes all open claims.`)) return
    run(() => coachingService.clearClaims(engagement.id))
  }

  return (
    <li className="stacked engagement">
      <div className="engagement-head">
        <div className="item-main">
          <strong>{engagement.coachName}{engagement.isActive ? '' : ' (ended)'}</strong>
          <span>
            {admin ? `${engagement.institutionName} · ` : ''}
            {claim ? `${claim.totalSessions} sessions · ${formatMoney(claim.openAmount)} open · ${formatMoney(claim.clearedAmount)} paid` : ''}
          </span>
        </div>
      </div>
      <div className="engagement-rates">
        <Field label="Preseason (R)"><input className="inline-input" type="number" min="0" step="0.01" value={rates.preseasonRate} onChange={set('preseasonRate')} /></Field>
        <Field label="Practice (R)"><input className="inline-input" type="number" min="0" step="0.01" value={rates.practiceRate} onChange={set('practiceRate')} /></Field>
        <Field label="Game (R)"><input className="inline-input" type="number" min="0" step="0.01" value={rates.gameRate} onChange={set('gameRate')} /></Field>
      </div>
      <div className="engagement-actions">
        <button type="button" className="primary-button small" disabled={busy || !dirty} onClick={() => save()}>Save rates</button>
        <button type="button" className="secondary-button small" onClick={toggleSessions}>{sessions ? 'Hide sessions' : 'View sessions'}</button>
        <button type="button" className="secondary-button small" onClick={download}><Download size={14} /> Claims</button>
        <button type="button" className="secondary-button small" disabled={busy} onClick={() => save(!engagement.isActive)}>
          {engagement.isActive ? 'End engagement' : 'Reactivate'}
        </button>
        {admin && claim?.openSessions ? (
          <button type="button" className="primary-button small" disabled={busy} onClick={clear}>Mark claims paid</button>
        ) : null}
      </div>

      {sessions ? (
        sessions.length ? (
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr><th>Date</th><th>Type</th><th>In</th><th>Out</th><th>Hours</th><th>Rate</th><th>Status</th>{admin ? <th>IP</th> : null}</tr>
              </thead>
              <tbody>
                {sessions.map((s) => (
                  <tr key={s.id}>
                    <td><a href={mapLink(s)} target="_blank" rel="noreferrer noopener" title={s.address || undefined}>{formatDay(s.checkInAt)}</a></td>
                    <td>{s.sessionType}</td>
                    <td>{formatTime(s.checkInAt)}</td>
                    <td>{formatTime(s.checkOutAt)}</td>
                    <td>{formatDuration(s.checkInAt, s.checkOutAt)}</td>
                    <td>{formatMoney(s.rate)}</td>
                    <td>{s.cleared ? 'Paid' : 'Open'}</td>
                    {admin ? <td>{s.ipAddress || '—'}</td> : null}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="empty-note">No sessions recorded yet.</p>
        )
      ) : null}
    </li>
  )
}

export function CoachingManager({ admin = false }) {
  const [engagements, setEngagements] = useState(null)
  const [claims, setClaims] = useState([])
  const [error, setError] = useState('')

  const load = useCallback(async () => {
    try {
      const [list, summary] = await Promise.all([coachingService.engagements(), coachingService.claims()])
      setEngagements(list)
      setClaims(summary)
    } catch (err) {
      setError(err.message)
      setEngagements([])
    }
  }, [])

  useEffect(() => {
    load()
  }, [load])

  return (
    <>
      <Notice>{error}</Notice>
      <AddCoachForm admin={admin} onSaved={load} />
      {engagements === null ? (
        <p className="empty-note">Loading…</p>
      ) : engagements.length ? (
        <ul className="item-list">
          {engagements.map((e) => (
            <EngagementRow
              key={`${e.id}-${e.preseasonRate}-${e.practiceRate}-${e.gameRate}-${e.isActive}`}
              engagement={e}
              claim={claims.find((c) => c.engagementId === e.id)}
              admin={admin}
              onChanged={load}
              onError={setError}
            />
          ))}
        </ul>
      ) : (
        <p className="empty-note">No coaches added yet. Add a verified coach above and set their per-session rates.</p>
      )}
    </>
  )
}
