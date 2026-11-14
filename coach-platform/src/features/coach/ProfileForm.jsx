import React, { useState } from 'react'
import { Plus, X } from 'lucide-react'
import { Field } from '@/components/common/Field'
import { Notice } from '@/components/common/Notice'
import { COACH_LEVELS, PROVINCES, SPORT_OPTIONS } from '@/constants'
import { coachService } from '@/services/coachService'

export function ProfileForm({ coach, onSaved }) {
  const [form, setForm] = useState(() => toForm(coach))
  const [error, setError] = useState('')
  const [saved, setSaved] = useState(false)
  const [busy, setBusy] = useState(false)
  const locked = coach.status === 'Suspended'

  function toForm(c) {
    return {
      displayName: c.displayName || '',
      headline: c.headline || '',
      bio: c.bio || '',
      city: c.city || '',
      province: c.province || '',
      yearsExperience: c.yearsExperience ?? 0,
      hourlyRate: c.hourlyRate ?? 0,
      sports: (c.sports || []).map((s) => ({ sportName: s.sportName, level: s.level || '' })),
    }
  }

  const set = (key) => (event) => {
    setSaved(false)
    setForm((current) => ({ ...current, [key]: event.target.value }))
  }

  const setSport = (index, key, value) => {
    setSaved(false)
    setForm((current) => ({
      ...current,
      sports: current.sports.map((sport, i) => (i === index ? { ...sport, [key]: value } : sport)),
    }))
  }

  const addSport = () => setForm((current) => ({ ...current, sports: [...current.sports, { sportName: '', level: '' }] }))
  const removeSport = (index) =>
    setForm((current) => ({ ...current, sports: current.sports.filter((_, i) => i !== index) }))

  const save = async (event) => {
    event.preventDefault()
    setError('')
    setSaved(false)
    if (!form.displayName.trim()) return setError('Please enter the name you want shown on your listing.')
    setBusy(true)
    try {
      const updated = await coachService.updateProfile({
        displayName: form.displayName.trim(),
        headline: form.headline.trim() || null,
        bio: form.bio.trim() || null,
        city: form.city.trim() || null,
        province: form.province || null,
        yearsExperience: Number(form.yearsExperience) || 0,
        hourlyRate: Number(form.hourlyRate) || 0,
        sports: form.sports
          .filter((s) => s.sportName.trim())
          .map((s) => ({ sportName: s.sportName.trim(), level: s.level || null })),
      })
      onSaved(updated)
      setSaved(true)
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <form className="waitlist-form" onSubmit={save} noValidate>
      <div className="form-row">
        <Field label="Display name">
          <input value={form.displayName} onChange={set('displayName')} maxLength={100} disabled={locked} />
        </Field>
        <Field label="Headline" hint="One line shown on your listing, e.g. “Under-14 rugby specialist”.">
          <input value={form.headline} onChange={set('headline')} maxLength={160} disabled={locked} />
        </Field>
      </div>
      <Field label="About you" hint="Who you coach, your approach and what athletes can expect.">
        <textarea rows={5} value={form.bio} onChange={set('bio')} maxLength={2000} disabled={locked} />
      </Field>
      <div className="form-row">
        <Field label="City">
          <input value={form.city} onChange={set('city')} disabled={locked} />
        </Field>
        <Field label="Province">
          <select value={form.province} onChange={set('province')} disabled={locked}>
            <option value="">Select</option>
            {PROVINCES.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
        </Field>
      </div>
      <div className="form-row">
        <Field label="Years of experience">
          <input type="number" min="0" max="60" value={form.yearsExperience} onChange={set('yearsExperience')} disabled={locked} />
        </Field>
        <Field label="Hourly rate (ZAR)">
          <input type="number" min="0" max="10000" step="10" value={form.hourlyRate} onChange={set('hourlyRate')} disabled={locked} />
        </Field>
      </div>

      <div className="sport-rows">
        <span className="field-title">Sports you coach</span>
        {form.sports.map((sport, index) => (
          <div className="sport-row" key={index}>
            <select value={sport.sportName} onChange={(e) => setSport(index, 'sportName', e.target.value)} aria-label="Sport" disabled={locked}>
              <option value="">Select sport</option>
              {SPORT_OPTIONS.map((option) => (
                <option key={option} value={option}>{option}</option>
              ))}
              {sport.sportName && !SPORT_OPTIONS.includes(sport.sportName) ? (
                <option value={sport.sportName}>{sport.sportName}</option>
              ) : null}
            </select>
            <select value={sport.level} onChange={(e) => setSport(index, 'level', e.target.value)} aria-label="Level" disabled={locked}>
              <option value="">Level</option>
              {COACH_LEVELS.map((level) => (
                <option key={level} value={level}>{level}</option>
              ))}
            </select>
            <button type="button" className="icon-button" onClick={() => removeSport(index)} aria-label="Remove sport" disabled={locked}>
              <X size={16} />
            </button>
          </div>
        ))}
        {form.sports.length < 10 ? (
          <button type="button" className="secondary-button add-row" onClick={addSport} disabled={locked}>
            <Plus size={16} /> Add a sport
          </button>
        ) : null}
      </div>

      <Notice>{error}</Notice>
      {saved ? <Notice kind="ok">Profile saved.</Notice> : null}
      <button className="primary-button" type="submit" disabled={busy || locked}>
        {busy ? 'Saving…' : 'Save profile'}
      </button>
    </form>
  )
}
