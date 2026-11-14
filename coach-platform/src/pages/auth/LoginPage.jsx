import React, { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { AuthCard } from '@/components/auth/AuthCard'
import { Field } from '@/components/common/Field'
import { Notice } from '@/components/common/Notice'
import { homeFor } from '@/config/routes'
import { useAuth } from '@/context/AuthContext'
import { EMAIL_PATTERN } from '@/utils/validation'

export function LoginPage() {
  const { user, login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  if (user) return <Navigate to={homeFor(user.role)} replace />

  const submit = async (event) => {
    event.preventDefault()
    setError('')
    if (!EMAIL_PATTERN.test(email) || !password) {
      setError('Enter your email address and password.')
      return
    }
    setBusy(true)
    try {
      const me = await login(email.trim(), password)
      const from = location.state?.from
      navigate(from && from !== '/login' ? from : homeFor(me.role), { replace: true })
    } catch (err) {
      setError(err.status === 401 ? 'That email and password do not match.' : err.message)
      setBusy(false)
    }
  }

  return (
    <AuthCard
      kicker="Welcome back"
      title="Sign in to EVO"
      intro="Coaches, schools, clubs and parents all sign in here."
      footer={
        <>
          <span>New to EVO?</span> <Link to="/register?type=coach">Join as a coach</Link> or{' '}
          <Link to="/register?type=institution">register your institution</Link>.
        </>
      }
    >
      <form className="waitlist-form" onSubmit={submit} noValidate>
        <Field label="Email address">
          <input type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
        </Field>
        <Field label="Password">
          <input type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </Field>
        <Notice>{error}</Notice>
        <button className="primary-button full-width" type="submit" disabled={busy}>
          {busy ? 'Signing in…' : <>Sign in <ArrowRight size={16} /></>}
        </button>
        <Link className="link-button center-link" to="/forgot-password">Forgot your password?</Link>
      </form>
    </AuthCard>
  )
}
