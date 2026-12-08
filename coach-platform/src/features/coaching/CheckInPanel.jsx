import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { Download, LogIn, LogOut, MapPin } from 'lucide-react'
import { Field } from '@/components/common/Field'
import { Notice } from '@/components/common/Notice'
import { coachingService, SESSION_TYPES } from '@/services/coachingService'
import { formatMoney } from '@/utils/format'
import { SessionMap, mapLink } from './SessionMap'
import { dayKey, downloadClaimsCsv, formatDay, formatDuration, formatTime, getPosition, lookupAddress } from './coachingUtils'

export function CheckInPanel({ verified }) {
  const [engagements, setEngagements] = useState(null)
  const [sessions, setSessions] = useState([])
  const [engagementId, setEngagementId] = useState('')
  const [sessionType, setSessionType] = useState('Practice')
  const [error, setError] = useState('')
  const [info, setInfo] = useState('')
  const [busy, setBusy] = useState(false)

  const load = useCallback(async () => {
    try {
      const [list, mine] = await Promise.all([coachingService.engagements(), coachingService.sessions()])
      setEngagements(list)
      setSessions(mine)
      setEngagementId((current) => current || list.find((e) => e.isActive)?.id || '')
    } catch (err) {
      setError(err.message)
      setEngagements([])
    }
  }, [])

  useEffect(() => {
    load()
  }, [load])

  const today = dayKey(new Date())
  const todays = useMemo(
    () => sessions.find((s) => s.engagementId === engagementId && dayKey(s.checkInAt) === today),
    [sessions, engagementId, today],
  )
  const selected = engagements?.find((e) => e.id === engagementId)
  const latest = todays || sessions[0]
  const mine = sessions.filter((s) => !engagementId || s.engagementId === engagementId)
  const openTotal = mine.filter((s) => !s.cleared).reduce((sum, s) => sum + s.rate, 0)

  const checkIn = async () => {
    setError('')
    setInfo('')
    setBusy(true)
    try {
      const coords = await getPosition()
      const address = await lookupAddress(coords.latitude, coords.longitude)
      await coachingService.checkIn({ engagementId, sessionType, latitude: coords.latitude, longitude: coords.longitude, address })
      setInfo('Checked in. Remember to check out when the session ends.')
      await load()
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  const checkOut = async () => {
    setError('')
    setInfo('')
    setBusy(true)
    try {
      await coachingService.checkOut(todays.id)
      setInfo('Checked out. Thank you.')
      await load()
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  if (engagements === null) return <p className="empty-note">Loading…</p>

  if (!engagements.length) {
    return (
      <>
        <Notice>{error}</Notice>
        <p className="empty-note">
          No institution has engaged you yet. Once an institution (or EVO) adds you as their coach, you can check in to
          sessions here.
        </p>
      </>
    )
  }

  return (
    <>
      {!verified ? <Notice>Only verified coaches can check in to sessions.</Notice> : null}

      <div className="checkin-controls">
        <Field label="Institution">
          <select value={engagementId} onChange={(e) => setEngagementId(e.target.value)}>
            {engagements.map((e) => (
              <option key={e.id} value={e.id}>{e.institutionName}{e.isActive ? '' : ' (ended)'}</option>
            ))}
          </select>
        </Field>
        <Field label="Session type" hint={selected ? `Rate: ${formatMoney(selected[`${sessionType.toLowerCase()}Rate`])}` : undefined}>
          <select value={sessionType} onChange={(e) => setSessionType(e.target.value)} disabled={Boolean(todays)}>
            {SESSION_TYPES.map((t) => <option key={t}>{t}</option>)}
          </select>
        </Field>
        <div className="checkin-actions">
          {!todays ? (
            <button type="button" className="primary-button" onClick={checkIn} disabled={busy || !verified || !selected?.isActive}>
              <MapPin size={16} /> {busy ? 'Locating…' : 'Check in'}
            </button>
          ) : !todays.checkOutAt ? (
            <button type="button" className="primary-button" onClick={checkOut} disabled={busy}>
              <LogOut size={16} /> {busy ? 'Saving…' : 'Check out'}
            </button>
          ) : (
            <span className="checkin-done"><LogIn size={14} /> Done for today</span>
          )}
        </div>
      </div>

      {todays ? (
        <p className="checkin-note">
          Checked in at {formatTime(todays.checkInAt)} as {todays.sessionType}.
          {todays.checkOutAt ? ` Checked out at ${formatTime(todays.checkOutAt)} (${formatDuration(todays.checkInAt, todays.checkOutAt)}).` : ' You have not checked out yet.'}
        </p>
      ) : (
        <p className="checkin-note">One check-in per institution per day. Your device location is recorded with each check-in.</p>
      )}

      <Notice>{error}</Notice>
      {info ? <Notice kind="ok">{info}</Notice> : null}

      {latest ? (
        <div className="checkin-map">
          <SessionMap latitude={latest.latitude} longitude={latest.longitude} />
          <small>{latest.address || 'Location recorded'} · {formatDay(latest.checkInAt)}</small>
        </div>
      ) : null}

      <div className="claims-bar">
        <div>
          <strong>{formatMoney(openTotal)}</strong>
          <span>open claims{selected ? ` · ${selected.institutionName}` : ''}</span>
        </div>
        <button
          type="button"
          className="secondary-button small"
          disabled={!mine.length}
          onClick={() => downloadClaimsCsv(mine, `evo-claims-${dayKey(new Date())}.csv`)}
        >
          <Download size={14} /> Download claims
        </button>
      </div>

      {mine.length ? (
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr><th>Date</th><th>Type</th><th>In</th><th>Out</th><th>Rate</th><th>Status</th></tr>
            </thead>
            <tbody>
              {mine.slice(0, 30).map((s) => (
                <tr key={s.id}>
                  <td><a href={mapLink(s)} target="_blank" rel="noreferrer noopener">{formatDay(s.checkInAt)}</a></td>
                  <td>{s.sessionType}</td>
                  <td>{formatTime(s.checkInAt)}</td>
                  <td>{formatTime(s.checkOutAt)}</td>
                  <td>{formatMoney(s.rate)}</td>
                  <td>{s.cleared ? 'Paid' : 'Open'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="empty-note">No sessions recorded yet.</p>
      )}
    </>
  )
}
