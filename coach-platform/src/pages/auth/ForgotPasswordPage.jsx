import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { AuthCard } from '@/components/auth/AuthCard'
import { Field } from '@/components/common/Field'
import { Notice } from '@/components/common/Notice'
import { authService } from '@/services/authService'
import { EMAIL_PATTERN } from '@/utils/validation'

export function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)
  const [busy, setBusy] = useState(false)

  const submit = async (event) => {
    event.preventDefault()
    setError('')
    if (!EMAIL_PATTERN.test(email)) return setError('Please enter a valid email address.')
    setBusy(true)
    try {
      await authService.forgotPassword(email.trim())
      setSent(true)
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <AuthCard
      kicker="Account"
      title="Reset your password"
      intro="Enter your email address and we will send you a link to choose a new password."
      footer={<Link to="/login">Back to sign in</Link>}
    >
      {sent ? (
        <Notice kind="ok">If an account exists for that address, a reset link is on its way. Check your inbox.</Notice>
      ) : (
        <form className="waitlist-form" onSubmit={submit} noValidate>
          <Field label="Email address">
            <input type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
          </Field>
          <Notice>{error}</Notice>
          <button className="primary-button full-width" type="submit" disabled={busy}>
            {busy ? 'Sending…' : <>Send reset link <ArrowRight size={16} /></>}
          </button>
        </form>
      )}
    </AuthCard>
  )
}
