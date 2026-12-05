import React, { useState } from 'react'
import { Field } from '@/components/common/Field'
import { Notice } from '@/components/common/Notice'
import { useAuth } from '@/context/AuthContext'
import { authService } from '@/services/authService'

const OPTIONS = ['Social media', 'Word of mouth', 'Recruiter/Marketer', 'Other']

export function SourceSurveyModal() {
  const { user, refresh } = useAuth()
  const [source, setSource] = useState('')
  const [other, setOther] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  if (!user?.needsSourceSurvey) return null

  const submit = async (event) => {
    event.preventDefault()
    setError('')
    if (!source) return setError('Please choose an option.')
    if (source === 'Other' && !other.trim()) return setError('Please tell us where you heard about us.')
    setBusy(true)
    try {
      await authService.heardAboutUs(source, other.trim())
      await refresh()
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="photo-lightbox" role="dialog" aria-modal="true" aria-labelledby="source-survey-title">
      <form className="waitlist-form survey-card" onSubmit={submit} noValidate>
        <h2 id="source-survey-title">Welcome to EVO</h2>
        <p>Where did you find us?</p>
        {OPTIONS.map((option) => (
          <label className="check-row" key={option}>
            <input type="radio" name="source" value={option} checked={source === option} onChange={() => setSource(option)} />
            <span>{option}</span>
          </label>
        ))}
        {source === 'Other' ? (
          <Field label="Please tell us where">
            <input value={other} onChange={(e) => setOther(e.target.value)} maxLength={200} autoFocus />
          </Field>
        ) : null}
        <Notice>{error}</Notice>
        <button className="primary-button" type="submit" disabled={busy}>
          {busy ? 'Saving…' : 'Continue'}
        </button>
      </form>
    </div>
  )
}
