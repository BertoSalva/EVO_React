import React, { useCallback, useEffect, useState } from 'react'
import { Send } from 'lucide-react'
import { Notice } from '@/components/common/Notice'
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

const TABS = [
  { id: 'feed', label: 'Institutions' },
  { id: 'profile', label: 'Profile' },
  { id: 'documents', label: 'Documents' },
  { id: 'references', label: 'References' },
  { id: 'sessions', label: 'Coaching' },
  { id: 'payments', label: 'Payments' },
]

export function CoachDashboardPage() {
  const { user } = useAuth()
  const [tab, setTab] = useState('feed')
  const [coach, setCoach] = useState(null)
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

  return (
    <PageShell>
      <section className="dash-section">
        <div className="container dash-container">
          <div className="dash-heading">
            <p className="section-kicker">Coach dashboard</p>
            <h1>Welcome{user?.fullName ? `, ${user.fullName.split(' ')[0]}` : ''}.</h1>
          </div>

          {error ? <Notice>{error}</Notice> : null}
          {!coach && !error ? <p className="empty-note">Loading your profile…</p> : null}

          {coach ? (
            <>
              <StatusCard coach={coach} />

              {canSubmit ? (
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
              <Notice>{submitError}</Notice>

              <div className="type-tabs wide" role="tablist" aria-label="Dashboard sections">
                {TABS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={tab === item.id}
                    className={tab === item.id ? 'active' : ''}
                    onClick={() => setTab(item.id)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <div className="panel-stack">
                {tab === 'feed' ? (
                  <Panel title="Institutions on EVO" intro="Schools, clubs and organisations registered on EVO.">
                    <InstitutionFeed />
                  </Panel>
                ) : null}
                {tab === 'profile' ? (
                  <Panel title="Your profile" intro="This is what schools, clubs and parents see once you are listed.">
                    <PhotoPanel coach={coach} onChange={setCoach} />
                    <ProfileForm coach={coach} onSaved={setCoach} />
                  </Panel>
                ) : null}
                {tab === 'documents' ? (
                  <Panel title="Documents" intro="Upload your ID, coaching qualification, first aid certificate and police clearance. Documents are only visible to EVO's screening team.">
                    <DocumentsPanel coach={coach} reload={reload} />
                  </Panel>
                ) : null}
                {tab === 'references' ? (
                  <Panel title="References" intro="Add people who can speak to your coaching. We email each of them a short form.">
                    <ReferencesPanel coach={coach} reload={reload} />
                  </Panel>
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
    </PageShell>
  )
}
