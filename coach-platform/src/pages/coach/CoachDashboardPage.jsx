import React, { useCallback, useEffect, useState } from 'react'
import { Activity, FileCheck, Home, Send, Settings, Wallet } from 'lucide-react'
import { BottomNav } from '@/components/common/BottomNav'
import { Notice } from '@/components/common/Notice'
import { ProfileHeader } from '@/components/common/ProfileHeader'
import { StatusBadge } from '@/components/common/StatusBadge'
import { PageShell } from '@/components/layout/PageShell'
import { useAuth } from '@/context/AuthContext'
import { BankPanel } from '@/features/coach/BankPanel'
import { DocumentsPanel } from '@/features/coach/DocumentsPanel'
import { Panel } from '@/features/coach/Panel'
import { CheckInPanel } from '@/features/coaching/CheckInPanel'
import { InstitutionFeed } from '@/features/feed/InstitutionFeed'
import { PayoutsPanel } from '@/features/coach/PayoutsPanel'
import { PhotoPanel } from '@/features/coach/PhotoPanel'
import { ProfileForm } from '@/features/coach/ProfileForm'
import { ReferencesPanel } from '@/features/coach/ReferencesPanel'
import { StatusCard } from '@/features/coach/StatusCard'
import { coachService } from '@/services/coachService'
import { getProtectedBlobUrl } from '@/services/httpClient'

const NAV = [
  { id: 'feed', label: 'Home', icon: Home },
  { id: 'sessions', label: 'Coaching', icon: Activity },
  { id: 'documents', label: 'Verification', icon: FileCheck },
  { id: 'payments', label: 'Payments', icon: Wallet },
  { id: 'profile', label: 'Profile & settings', icon: Settings },
]

export function CoachDashboardPage() {
  const { user } = useAuth()
  const [tab, setTab] = useState('feed')
  const [coach, setCoach] = useState(null)
  const [photo, setPhoto] = useState()
  const [error, setError] = useState('')
  const [submitError, setSubmitError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const reload = useCallback(async () => {
    try {
      setCoach(await coachService.getProfile())
      setError('')
    } catch (err) {
      setError(err.message)
    }
  }, [])

  useEffect(() => {
    reload()
  }, [reload])

  // The coach's own photo needs the bearer token, so it is loaded as a blob.
  useEffect(() => {
    if (!coach?.photoKey) {
      setPhoto(undefined)
      return undefined
    }
    let active = true
    let url
    getProtectedBlobUrl('/coach/me/photo')
      .then((href) => {
        url = href
        if (active) setPhoto(href)
      })
      .catch(() => {})
    return () => {
      active = false
      if (url) URL.revokeObjectURL(url)
    }
  }, [coach?.photoKey])

  const submit = async () => {
    setSubmitError('')
    setSubmitting(true)
    try {
      setCoach(await coachService.submit())
    } catch (err) {
      setSubmitError(err.message)
      reload()
    } finally {
      setSubmitting(false)
    }
  }

  const canSubmit = coach && (coach.status === 'Draft' || coach.status === 'Rejected')
  const ready = canSubmit && !(coach.missingForSubmission || []).length
  const showStatus = tab === 'profile' || tab === 'documents'

  return (
    <PageShell>
      <section className="dash-section has-bottom-nav">
        <div className="container dash-container">
          {error ? <Notice>{error}</Notice> : null}
          {!coach && !error ? <p className="empty-note">Loading your profile…</p> : null}

          {coach ? (
            <>
              <ProfileHeader
                photo={photo}
                name={coach.displayName || user?.fullName || 'Your profile'}
                subtitle={coach.headline}
                detail={[coach.city, user?.email].filter(Boolean).join(' · ')}
                badge={<StatusBadge status={coach.status} />}
              />

              {!showStatus && coach.status !== 'Verified' ? (
                <button type="button" className="profile-banner" onClick={() => setTab('profile')}>
                  {canSubmit ? 'Finish your profile and submit it for screening' : 'View your screening status'}
                </button>
              ) : null}

              {showStatus ? <StatusCard coach={coach} /> : null}

              {showStatus && canSubmit ? (
                <div className="submit-bar">
                  <div>
                    <strong>{ready ? 'Ready to submit' : 'Not ready yet'}</strong>
                    <span>{ready ? 'Send your profile to our team for screening.' : 'Finish the items above before you submit.'}</span>
                  </div>
                  <button className="primary-button" type="button" onClick={submit} disabled={!ready || submitting}>
                    {submitting ? 'Submitting…' : <>Submit for screening <Send size={16} /></>}
                  </button>
                </div>
              ) : null}
              {showStatus ? <Notice>{submitError}</Notice> : null}

              <div className="panel-stack">
                {tab === 'feed' ? (
                  <Panel title="Institutions on EVO" intro="Schools, clubs and organisations registered on EVO.">
                    <InstitutionFeed />
                  </Panel>
                ) : null}
                {tab === 'profile' ? (
                  <>
                    {(coach.missingForSubmission || []).length ? (
                      <section className="panel missing-panel">
                        <header className="panel-head">
                          <div>
                            <h2>Still missing</h2>
                            <p>Complete these to finish your profile.</p>
                          </div>
                        </header>
                        <ul className="missing-list">
                          {coach.missingForSubmission.map((item) => <li key={item}>{item}</li>)}
                        </ul>
                      </section>
                    ) : (
                      <Notice kind="ok">Nothing is missing from your profile.</Notice>
                    )}
                  <Panel title="Your profile" intro="This is what schools, clubs and parents see once you are listed.">
                    <PhotoPanel coach={coach} onChange={setCoach} />
                    <ProfileForm coach={coach} onSaved={setCoach} />
                  </Panel>
                  </>
                ) : null}
                {tab === 'documents' ? (
                  <>
                    <Panel title="Documents" intro="Upload your ID, coaching qualification, first aid certificate and police clearance. Documents are only visible to EVO's screening team.">
                      <DocumentsPanel coach={coach} reload={reload} />
                    </Panel>
                    <Panel title="References" intro="Add people who can speak to your coaching. We email each of them a short form.">
                      <ReferencesPanel coach={coach} reload={reload} />
                    </Panel>
                  </>
                ) : null}
                {tab === 'sessions' ? (
                  <Panel title="Coaching sessions" intro="Check in when a session starts and out when it ends. Your location is recorded, and sessions become claims at the rates your institution agreed.">
                    <CheckInPanel verified={coach.status === 'Verified'} />
                  </Panel>
                ) : null}
                {tab === 'payments' ? (
                  <>
                    <Panel title="Payout details" intro="Where we pay you after sessions are completed. Not shown to anyone else.">
                      <BankPanel />
                    </Panel>
                    <Panel title="Payouts" intro="EVO deducts a commission from each paid session.">
                      <PayoutsPanel />
                    </Panel>
                  </>
                ) : null}
              </div>
            </>
          ) : null}
        </div>
      </section>
      <BottomNav items={NAV} active={tab} onChange={setTab} />
    </PageShell>
  )
}
