import React, { useState } from 'react'
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom'
import { ArrowRight, Download } from 'lucide-react'
import { AuthCard } from '@/components/auth/AuthCard'
import { PrivacyNoticeModal } from '@/components/auth/PrivacyNoticeModal'
import { downloadPrivacyNotice } from '@/data/privacyNotice'
import { Field } from '@/components/common/Field'
import { Notice } from '@/components/common/Notice'
import { homeFor } from '@/config/routes'
import { useAuth } from '@/context/AuthContext'
import { EMAIL_PATTERN, PASSWORD_HINT, passwordProblem } from '@/utils/validation'

const REGISTER_TYPES = [
  { id: 'coach', label: 'Coach' },
  { id: 'institution', label: 'Institution' },
  { id: 'medical', label: 'Healthcare' },
  { id: 'individual', label: 'Parent / athlete' },
]

const REFERRAL_SOURCES = ['Social media', 'Word of mouth', 'Recruiter / marketer', 'Other']

export function RegisterPage() {
  const { user, registerCoach, registerClient, registerMedical } = useAuth()
  const navigate = useNavigate()
  const [params, setParams] = useSearchParams()
  const requested = params.get('type')
  const type = REGISTER_TYPES.some((item) => item.id === requested) ? requested : 'coach'

  const [fullName, setFullName] = useState('')
  const [organisation, setOrganisation] = useState('')
  const [practiceNumber, setPracticeNumber] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [city, setCity] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [referralSource, setReferralSource] = useState('')
  const [referralOther, setReferralOther] = useState('')
  const [accepted, setAccepted] = useState(false)
  const [noticeOpen, setNoticeOpen] = useState(false)
  const [noticeRead, setNoticeRead] = useState(false)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  if (user) return <Navigate to={homeFor(user.role)} replace />

  const submit = async (event) => {
    event.preventDefault()
    setError('')
    if (!fullName.trim()) return setError('Please enter your full name.')
    if (type === 'institution' && !organisation.trim()) return setError('Please enter your institution name.')
    if (!EMAIL_PATTERN.test(email)) return setError('Please enter a valid email address.')
    const problem = passwordProblem(password)
    if (problem) return setError(problem)
    if (password !== confirmPassword) return setError('The two passwords do not match.')
    if (!referralSource) return setError('Please tell us where you found us.')
    if (referralSource === 'Other' && !referralOther.trim()) return setError('Please tell us where you found us.')
    if (!noticeRead) return setError('Please read the privacy notice before you consent.')
    if (!accepted) return setError('Please tick the consent box to confirm you accept how EVO handles your personal information (POPIA).')

    setBusy(true)
    try {
      const base = {
        email: email.trim(),
        password,
        fullName: fullName.trim(),
        phone: phone.trim() || null,
        referralSource: referralSource === 'Other' ? `Other: ${referralOther.trim()}` : referralSource,
      }
      const me =
        type === 'coach'
          ? await registerCoach(base)
          : type === 'medical'
            ? await registerMedical({
                ...base,
                institutionRepresented: organisation.trim() || null,
                practiceNumber: practiceNumber.trim() || null,
                city: city.trim() || null,
              })
            : await registerClient({
              ...base,
              clientType: type === 'institution' ? 'Institution' : 'Individual',
              organisationName: type === 'institution' ? organisation.trim() : null,
              city: city.trim() || null,
            })
      navigate(homeFor(me.role), { replace: true })
    } catch (err) {
      setError(err.message)
      setBusy(false)
    }
  }

  const intro =
    type === 'coach'
      ? 'Create your account, build your profile and submit it for screening. Once approved, you are listed for schools, clubs and parents to find.'
      : type === 'medical'
        ? 'Create an account for your healthcare team. You can then link your physios, biokineticists, doctors and chiropractors, with their proof of qualification.'
        : type === 'institution'
        ? 'Create an account for your school, club or university to find and shortlist coaches. EVO facilitates recruitment and screens coaches, but your institution remains responsible for its own screening.'
        : 'Create an account to find screened coaches for yourself or your child.'

  return (
    <AuthCard
      kicker="Join EVO"
      title={type === 'coach' ? 'Join as a coach' : type === 'medical' ? 'Register your healthcare team' : type === 'institution' ? 'Register your institution' : 'Create your account'}
      intro={intro}
      footer={
        <>
          <span>Already have an account?</span> <Link to="/login">Sign in</Link>
        </>
      }
    >
      <div className="type-tabs" role="tablist" aria-label="Account type">
        {REGISTER_TYPES.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={type === item.id}
            className={type === item.id ? 'active' : ''}
            onClick={() => setParams({ type: item.id }, { replace: true })}
          >
            {item.label}
          </button>
        ))}
      </div>

      <form className="waitlist-form" onSubmit={submit} noValidate>
        {type === 'institution' ? (
          <Field label="Institution name">
            <input value={organisation} onChange={(e) => setOrganisation(e.target.value)} placeholder="School, club or university" />
          </Field>
        ) : null}
        {type === 'medical' ? (
          <>
            <Field label="Institution you represent (optional)">
              <input value={organisation} onChange={(e) => setOrganisation(e.target.value)} placeholder="School, club, union or practice" />
            </Field>
            <Field label="Practice number (optional)">
              <input value={practiceNumber} onChange={(e) => setPracticeNumber(e.target.value)} />
            </Field>
          </>
        ) : null}
        <Field label={type === 'institution' ? 'Your full name' : 'Full name'}>
          <input autoComplete="name" value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Your full name" />
        </Field>
        <Field label="Email address">
          <input type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
        </Field>
        <div className="form-row">
          <Field label="Phone (optional)">
            <input type="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
          </Field>
          {type !== 'coach' ? (
            <Field label="City (optional)">
              <input autoComplete="address-level2" value={city} onChange={(e) => setCity(e.target.value)} placeholder="Johannesburg" />
            </Field>
          ) : null}
        </div>
        <Field label="Password" hint={PASSWORD_HINT}>
          <input type="password" autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </Field>
        <Field label="Confirm password">
          <input type="password" autoComplete="new-password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
        </Field>
        <Field label="Where did you find us?">
          <select value={referralSource} onChange={(e) => setReferralSource(e.target.value)}>
            <option value="">Select</option>
            {REFERRAL_SOURCES.map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        </Field>
        {referralSource === 'Other' ? (
          <Field label="Please specify">
            <input value={referralOther} onChange={(e) => setReferralOther(e.target.value)} maxLength={100} />
          </Field>
        ) : null}
        {type === 'institution' ? (
          <div className="responsibility-box" role="note">
            <strong>Your screening responsibility</strong>
            <p>
              EVO mainly facilitates recruitment. We check coaches' documents and references, but this does not replace your
              own screening. Your institution remains responsible for its own due diligence, background checks, interviews and
              safeguarding of learners and athletes before appointing any coach.
            </p>
          </div>
        ) : null}
        <div className="consent-box">
          <p>
            <strong>Your privacy matters.</strong> EVO Sports Group complies with the Protection of Personal Information Act
            (POPIA, Act 4 of 2013). We only collect the personal information needed to run your account and, for coaches,
            to screen and verify your profile. We keep it secure and do not sell it.
          </p>
          <div className="consent-links">
            <button type="button" className="secondary-button" onClick={() => setNoticeOpen(true)}>
              {noticeRead ? 'Read the privacy notice again' : 'Read the privacy notice'}
            </button>
            <button type="button" className="secondary-button" onClick={downloadPrivacyNotice}>
              <Download size={16} /> Download
            </button>
          </div>
          <label className="check-row">
            <input type="checkbox" checked={accepted} disabled={!noticeRead} onChange={(e) => setAccepted(e.target.checked)} />
            <span>
              I have read the privacy notice and I consent to EVO collecting, storing and processing my personal information in line with POPIA, and to being
              contacted about my account and, for coaches, about screening and references. <strong>(Required)</strong>
            </span>
          </label>
          {!noticeRead ? <small>Open and read the privacy notice to enable this checkbox.</small> : null}
        </div>
        <Notice>{error}</Notice>
        <button className="primary-button full-width" type="submit" disabled={busy}>
          {busy ? 'Creating account…' : <>Create account <ArrowRight size={16} /></>}
        </button>
      </form>
      {noticeOpen ? (
        <PrivacyNoticeModal
          onClose={() => setNoticeOpen(false)}
          onRead={() => {
            setNoticeRead(true)
            setNoticeOpen(false)
          }}
        />
      ) : null}
    </AuthCard>
  )
}
