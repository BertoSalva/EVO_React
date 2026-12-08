import React, { useState } from 'react'
import { PageShell } from '@/components/layout/PageShell'
import { CoachQueue } from '@/features/admin/CoachQueue'
import { CoachReview } from '@/features/admin/CoachReview'
import { PayoutsTab } from '@/features/admin/PayoutsTab'
import { ReviewsTab } from '@/features/admin/ReviewsTab'
import { InstitutionsTab } from '@/features/admin/InstitutionsTab'
import { MedicalTab } from '@/features/admin/MedicalTab'
import { CoachingManager } from '@/features/coaching/CoachingManager'

const TABS = [
  { id: 'coaches', label: 'Coach screening' },
  { id: 'institutions', label: 'Institutions' },
  { id: 'medical', label: 'Healthcare' },
  { id: 'coaching', label: 'Coaching' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'payouts', label: 'Payouts' },
]

export function AdminDashboardPage() {
  const [tab, setTab] = useState('coaches')
  const [selected, setSelected] = useState(null)

  return (
    <PageShell>
      <section className="dash-section">
        <div className="container dash-container">
          <div className="dash-heading">
            <p className="section-kicker">Admin</p>
            <h1>EVO administration</h1>
          </div>
          <div className="type-tabs wide" role="tablist" aria-label="Admin sections">
            {TABS.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={tab === item.id}
                className={tab === item.id ? 'active' : ''}
                onClick={() => {
                  setTab(item.id)
                  setSelected(null)
                }}
              >
                {item.label}
              </button>
            ))}
          </div>
          <section className="panel">
            {tab === 'coaches' ? (
              selected ? <CoachReview id={selected} onBack={() => setSelected(null)} /> : <CoachQueue onOpen={setSelected} />
            ) : null}
            {tab === 'institutions' ? <InstitutionsTab /> : null}
            {tab === 'medical' ? <MedicalTab /> : null}
            {tab === 'coaching' ? <CoachingManager admin /> : null}
            {tab === 'reviews' ? <ReviewsTab /> : null}
            {tab === 'payouts' ? <PayoutsTab /> : null}
          </section>
        </div>
      </section>
    </PageShell>
  )
}
