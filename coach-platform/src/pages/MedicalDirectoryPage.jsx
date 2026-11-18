import React, { useEffect, useState } from 'react'
import { MapPin } from 'lucide-react'
import { Notice } from '@/components/common/Notice'
import { PageShell } from '@/components/layout/PageShell'
import { MEDICAL_DISCIPLINES, disciplineLabel, medicalDirectoryService } from '@/services/medicalService'

export function MedicalDirectoryPage() {
  const [discipline, setDiscipline] = useState('')
  const [items, setItems] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    setItems(null)
    setError('')
    medicalDirectoryService
      .list(discipline)
      .then(setItems)
      .catch((err) => {
        setError(err.message)
        setItems([])
      })
  }, [discipline])

  return (
    <PageShell>
      <section className="dash-section">
        <div className="container dash-container narrow">
          <div className="dash-heading">
            <p className="section-kicker">Medical</p>
            <h1>Medical practitioners</h1>
          </div>

          <div className="type-tabs wide" role="tablist" aria-label="Discipline">
            {[{ value: '', label: 'All' }, ...MEDICAL_DISCIPLINES].map((d) => (
              <button
                key={d.value || 'all'}
                type="button"
                role="tab"
                aria-selected={discipline === d.value}
                className={discipline === d.value ? 'active' : ''}
                onClick={() => setDiscipline(d.value)}
              >
                {d.label}
              </button>
            ))}
          </div>

          <section className="panel">
            <Notice>{error}</Notice>
            {items === null ? (
              <p className="empty-note">Loading…</p>
            ) : items.length ? (
              <ul className="item-list">
                {items.map((p) => (
                  <li key={p.id}>
                    <div className="item-main">
                      <strong>{p.fullName}</strong>
                      <span>{[disciplineLabel(p.discipline), p.institution].filter(Boolean).join(' · ')}</span>
                      {p.city ? <span><MapPin size={12} aria-hidden="true" /> {p.city}</span> : null}
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="empty-note">No practitioners listed yet.</p>
            )}
          </section>
        </div>
      </section>
    </PageShell>
  )
}
