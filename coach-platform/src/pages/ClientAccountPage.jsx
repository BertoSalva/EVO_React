import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, BadgeCheck, Home, Settings, Users } from 'lucide-react'
import { BottomNav } from '@/components/common/BottomNav'
import { ProfileHeader } from '@/components/common/ProfileHeader'
import { Field } from '@/components/common/Field'
import { Notice } from '@/components/common/Notice'
import { PageShell } from '@/components/layout/PageShell'
import { useAuth } from '@/context/AuthContext'
import { clientService, institutionLogoUrl } from '@/services/clientService'
import { LogoPanel } from '@/components/common/LogoPanel'
import { CoachingManager } from '@/features/coaching/CoachingManager'
import { CoachFeed } from '@/features/feed/CoachFeed'

export function ClientAccountPage() {
  const { user } = useAuth()
  const [profile, setProfile] = useState(null)
  const [form, setForm] = useState({ fullName: '', organisationName: '', phone: '', city: '' })
  const [error, setError] = useState('')
  const [saved, setSaved] = useState(false)
  const [busy, setBusy] = useState(false)
  const [tab, setTab] = useState('feed')

  useEffect(() => {
    clientService.getProfile()
      .then((data) => {
        setProfile(data)
        setForm({
          fullName: data.displayName || '',
          organisationName: data.organisationName || '',
          phone: data.phone || '',
          city: data.city || '',
        })
      })
      .catch((err) => setError(err.message))
  }, [])

  const set = (key) => (event) => {
    setSaved(false)
    setForm((current) => ({ ...current, [key]: event.target.value }))
  }

  const save = async (event) => {
    event.preventDefault()
    setError('')
    setSaved(false)
    if (!form.fullName.trim()) return setError('Please enter your name.')
    setBusy(true)
    try {
      const data = await clientService.updateProfile({
        fullName: form.fullName.trim(),
        organisationName: form.organisationName.trim() || null,
        phone: form.phone.trim() || null,
        city: form.city.trim() || null,
      })
      setProfile(data)
      setSaved(true)
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  const institution = profile?.clientType === 'Institution'
  const missing = profile
    ? [
        institution && !profile.organisationName && 'Institution name',
        !profile.displayName && 'Full name',
        !profile.phone && 'Phone number',
        !profile.city && 'City',
        institution && !profile.logoKey && 'Institution logo',
      ].filter(Boolean)
    : []
  const nav = [
    { id: 'feed', label: 'Home', icon: Home },
    ...(institution ? [{ id: 'coaching', label: 'Coaches & sessions', icon: Users }] : []),
    { id: 'details', label: 'Profile & settings', icon: Settings },
  ]

  return (
    <PageShell>
      <section className="dash-section has-bottom-nav">
        <div className="container dash-container narrow">
          {profile ? (
            <ProfileHeader
              photo={institution && profile.logoKey ? institutionLogoUrl(profile.id, profile.logoKey) : undefined}
              name={(institution && profile.organisationName) || profile.displayName || user?.fullName || 'Your account'}
              subtitle={institution ? 'Institution' : 'Client'}
              detail={[profile.city, user?.email].filter(Boolean).join(' · ')}
            />
          ) : null}

          {tab === 'feed' ? (
          <div className="submit-bar">
            <div>
              <strong>{institution ? 'Find a coach' : 'Find a screened coach'}</strong>
              <span>Every coach listed on EVO has been through document and reference checks.</span>
            </div>
            <Link className="primary-button" to="/#coaches">Browse coaches <ArrowRight size={16} /></Link>
          </div>
          ) : null}

          {institution && tab === 'feed' ? (
            <div className="responsibility-box" role="note">
              <strong>Your screening responsibility</strong>
              <p>
                EVO mainly facilitates recruitment. Our checks do not replace your own. Your institution remains responsible
                for its own screening, background checks, interviews and safeguarding before appointing a coach.
              </p>
            </div>
          ) : null}

          {tab === 'feed' ? (
            <section className="panel">
              <header className="panel-head">
                <div>
                  <h2>Verified coaches</h2>
                  <p>Every coach here has passed EVO's document and reference checks. Open a profile to learn more.</p>
                </div>
              </header>
              <CoachFeed />
            </section>
          ) : null}

          {institution && tab === 'coaching' ? (
            <section className="panel">
              <header className="panel-head">
                <div>
                  <h2>Your coaches and sessions</h2>
                  <p>Add verified coaches, set their rates per session type, and track their check-ins and claims.</p>
                </div>
              </header>
              <CoachingManager />
            </section>
          ) : null}

          {tab === 'details' ? (
          <>
          {missing.length ? (
            <section className="panel missing-panel">
              <header className="panel-head">
                <div>
                  <h2>Still missing</h2>
                  <p>Add these to complete your profile.</p>
                </div>
              </header>
              <ul className="missing-list">
                {missing.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </section>
          ) : profile ? (
            <Notice kind="ok">Nothing is missing from your profile.</Notice>
          ) : null}
          <section className="panel">
            <header className="panel-head">
              <div>
                <h2>Your details</h2>
                <p>{user?.email}</p>
              </div>
            </header>
            {institution ? (
              <LogoPanel
                src={institutionLogoUrl(profile.id, profile.logoKey)}
                hasLogo={Boolean(profile.logoKey)}
                onUpload={clientService.uploadLogo}
                onRemove={clientService.deleteLogo}
                onChange={setProfile}
              />
            ) : null}
            <form className="waitlist-form" onSubmit={save} noValidate>
              {institution ? (
                <Field label="Institution name">
                  <input value={form.organisationName} onChange={set('organisationName')} />
                </Field>
              ) : null}
              <Field label="Full name">
                <input value={form.fullName} onChange={set('fullName')} />
              </Field>
              <div className="form-row">
                <Field label="Phone">
                  <input type="tel" value={form.phone} onChange={set('phone')} />
                </Field>
                <Field label="City">
                  <input value={form.city} onChange={set('city')} />
                </Field>
              </div>
              <Notice>{error}</Notice>
              {saved ? <Notice kind="ok"><BadgeCheck size={14} /> Details saved.</Notice> : null}
              <button className="primary-button" type="submit" disabled={busy || !profile}>
                {busy ? 'Saving…' : 'Save details'}
              </button>
            </form>
          </section>
          </>
          ) : null}
        </div>
      </section>
      <BottomNav items={nav} active={tab} onChange={setTab} />
    </PageShell>
  )
}
