import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, BadgeCheck } from 'lucide-react'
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

  return (
    <PageShell>
      <section className="dash-section">
        <div className="container dash-container narrow">
          <div className="dash-heading">
            <p className="section-kicker">{institution ? 'Institution account' : 'Your account'}</p>
            <h1>Welcome{user?.fullName ? `, ${user.fullName.split(' ')[0]}` : ''}.</h1>
          </div>

          <div className="submit-bar">
            <div>
              <strong>{institution ? 'Find a coach' : 'Find a screened coach'}</strong>
              <span>Every coach listed on EVO has been through document and reference checks.</span>
            </div>
            <Link className="primary-button" to="/#coaches">Browse coaches <ArrowRight size={16} /></Link>
          </div>

          {institution ? (
            <div className="responsibility-box" role="note">
              <strong>Your screening responsibility</strong>
              <p>
                EVO mainly facilitates recruitment. Our checks do not replace your own. Your institution remains responsible
                for its own screening, background checks, interviews and safeguarding before appointing a coach.
              </p>
            </div>
          ) : null}

          {institution ? (
            <div className="type-tabs" role="tablist" aria-label="Account sections">
              {[['feed', 'Coach feed'], ['coaching', 'Coaches & sessions'], ['details', 'Your details']].map(([id, label]) => (
                <button key={id} type="button" role="tab" aria-selected={tab === id} className={tab === id ? 'active' : ''} onClick={() => setTab(id)}>
                  {label}
                </button>
              ))}
            </div>
          ) : null}

          {institution && tab === 'feed' ? (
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

          {!institution || tab === 'details' ? (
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
          ) : null}
        </div>
      </section>
    </PageShell>
  )
}
