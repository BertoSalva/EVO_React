import React, { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ArrowRight, BadgeCheck } from 'lucide-react'
import { AuthCard } from '@/components/auth/AuthCard'
import { Field } from '@/components/common/Field'
import { Notice } from '@/components/common/Notice'
import { authService } from '@/services/authService'
import { PASSWORD_HINT, passwordProblem } from '@/utils/validation'

export function ResetPasswordPage() {
  const [params] = useSearchParams()
  const token = params.get('token') || ''
  const email = params.get('email') || ''
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)
  const [busy, setBusy] = useState(false)

  const submit = async (event) => {
    event.preventDefault()
    setError('')
    const problem = passwordProblem(password)
    if (problem) return setError(problem)
    if (password !== confirmPassword) return setError('The two passwords do not match.')
    setBusy(true)
    try {
      await authService.resetPassword({ email, token, newPassword: password })
      setDone(true)
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  const invalid = !token || !email

  return (
    <AuthCard kicker="Account" title="Choose a new password" footer={<Link to="/login">Back to sign in</Link>}>
      {done ? (
        <div className="success-state">
          <div className="success-icon"><BadgeCheck size={36} /></div>
          <p>Your password has been updated.</p>
          <Link className="primary-button" to="/login">Sign in <ArrowRight size={16} /></Link>
        </div>
      ) : invalid ? (
        <Notice>This reset link is incomplete. Please request a new one.</Notice>
      ) : (
        <form className="waitlist-form" onSubmit={submit} noValidate>
          <Field label="New password" hint={PASSWORD_HINT}>
            <input type="password" autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} />
          </Field>
          <Field label="Confirm new password">
            <input type="password" autoComplete="new-password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
          </Field>
          <Notice>{error}</Notice>
          <button className="primary-button full-width" type="submit" disabled={busy}>
            {busy ? 'Saving…' : 'Update password'}
          </button>
        </form>
      )}
    </AuthCard>
  )
}
