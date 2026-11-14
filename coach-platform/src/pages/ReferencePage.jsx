import React, { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { BadgeCheck } from 'lucide-react'
import { Field } from '@/components/common/Field'
import { Notice } from '@/components/common/Notice'
import { PageShell } from '@/components/layout/PageShell'
import { referenceService } from '@/services/referenceService'

export function ReferencePage() {
  const [params] = useSearchParams()
  const token = params.get('token') || ''
  const [info, setInfo] = useState(null)
  const [recommend, setRecommend] = useState(null)
  const [comment, setComment] = useState('')
  const [hasConcerns, setHasConcerns] = useState(false)
  const [concerns, setConcerns] = useState('')
  const [error, setError] = useState('')
  const [loadError, setLoadError] = useState('')
  const [done, setDone] = useState(false)
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    if (!token) {
      setLoadError('This reference link is incomplete.')
      return
    }
    referenceService.get(token)
      .then(setInfo)
      .catch((err) => setLoadError(err.status === 404 ? 'This reference link is invalid or has already been used.' : err.message))
  }, [token])

  const submit = async (event) => {
    event.preventDefault()
    setError('')
    if (recommend === null) return setError('Please tell us whether you recommend this coach.')
    if (!comment.trim()) return setError('Please add a short comment.')
    if (hasConcerns && !concerns.trim()) return setError('Please describe your concerns.')
    setBusy(true)
    try {
      await referenceService.submit(token, {
        recommend,
        comment: comment.trim(),
        hasConcerns,
        concernDetails: hasConcerns ? concerns.trim() : null,
      })
      setDone(true)
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <PageShell>
      <section className="auth-section">
        <div className="auth-card wide">
          <p className="section-kicker">Coach reference</p>
          {loadError ? (
            <>
              <h1>Reference unavailable</h1>
              <Notice>{loadError}</Notice>
            </>
          ) : !info ? (
            <p className="empty-note">Loading…</p>
          ) : done ? (
            <div className="success-state">
              <div className="success-icon"><BadgeCheck size={36} /></div>
              <h1>Thank you</h1>
              <p>Your reference for {info.coachName} has been recorded. It helps keep young athletes safe.</p>
            </div>
          ) : (
            <>
              <h1>Reference for {info.coachName}</h1>
              <p className="auth-intro">
                Hi {info.refereeName}. {info.coachName} named you as a reference ({info.relationship}). Your answers are seen by the EVO screening team only and are not shown to the coach.
              </p>
              <form className="waitlist-form" onSubmit={submit} noValidate>
                <fieldset className="choice-group">
                  <legend>Would you recommend {info.coachName} as a coach?</legend>
                  <label className="check-row">
                    <input type="radio" name="recommend" checked={recommend === true} onChange={() => setRecommend(true)} />
                    <span>Yes, I recommend them</span>
                  </label>
                  <label className="check-row">
                    <input type="radio" name="recommend" checked={recommend === false} onChange={() => setRecommend(false)} />
                    <span>No, I do not recommend them</span>
                  </label>
                </fieldset>
                <Field label="Tell us about their coaching and character">
                  <textarea rows={5} value={comment} onChange={(e) => setComment(e.target.value)} maxLength={2000} />
                </Field>
                <label className="check-row">
                  <input type="checkbox" checked={hasConcerns} onChange={(e) => setHasConcerns(e.target.checked)} />
                  <span>I have concerns about this person working with young people.</span>
                </label>
                {hasConcerns ? (
                  <Field label="Please describe your concerns">
                    <textarea rows={4} value={concerns} onChange={(e) => setConcerns(e.target.value)} maxLength={2000} />
                  </Field>
                ) : null}
                <Notice>{error}</Notice>
                <button className="primary-button" type="submit" disabled={busy}>
                  {busy ? 'Sending…' : 'Submit reference'}
                </button>
              </form>
            </>
          )}
        </div>
      </section>
    </PageShell>
  )
}
