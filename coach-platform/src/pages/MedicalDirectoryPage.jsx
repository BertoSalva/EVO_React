import React, { useEffect, useMemo, useState } from 'react'
import { ChevronDown, MapPin } from 'lucide-react'
import { Link, useSearchParams } from 'react-router-dom'
import { Notice } from '@/components/common/Notice'
import { PageShell } from '@/components/layout/PageShell'
import { ROUTES } from '@/config/routes'
import { MEDICAL_DISCIPLINES, disciplineLabel, medicalDirectoryService } from '@/services/medicalService'

export function MedicalDirectoryPage() {
  const [params, setParams] = useSearchParams()
  const [discipline, setDiscipline] = useState('')
  const [items, setItems] = useState(null)
  const [error, setError] = useState('')
  const [openId, setOpenId] = useState(null)
  const query = params.get('search') || ''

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

  const visible = useMemo(() => {
    const term = query.trim().toLowerCase()
    if (!term) return items || []
    return (items || []).filter((practitioner) =>
      [
        practitioner.fullName,
        practitioner.institution,
        practitioner.city,
        disciplineLabel(practitioner.discipline),
      ].some((value) => (value || '').toLowerCase().includes(term)),
    )
  }, [items, query])

  return (
    <PageShell>
      <section className="dash-section">
        <div className="container dash-container narrow">
          <div className="dash-heading">
            <p className="section-kicker">Healthcare</p>
            <h1>Healthcare practitioners</h1>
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

          <input
            className="institution-search"
            type="search"
            placeholder="Search practitioners, institutions or city"
            aria-label="Search healthcare practitioners and providers"
            value={query}
            onChange={(event) => setParams(event.target.value ? { search: event.target.value } : {})}
          />

          <section className="panel">
            <Notice>{error}</Notice>
            {items === null ? (
              <p className="empty-note">Loading…</p>
            ) : visible.length ? (
              <ul className="item-list">
                {visible.map((p) => (
                  <li key={p.id}>
                    <button
                      type="button"
                      className="practitioner-toggle"
                      aria-expanded={openId === p.id}
                      onClick={() => setOpenId(openId === p.id ? null : p.id)}
                    >
                      <div className="item-main">
                        <strong>{p.fullName}</strong>
                        <span>{[disciplineLabel(p.discipline), p.institution].filter(Boolean).join(' · ')}</span>
                        {p.city ? <span><MapPin size={12} aria-hidden="true" /> {p.city}</span> : null}
                      </div>
                      <ChevronDown size={16} aria-hidden="true" className={openId === p.id ? 'chevron open' : 'chevron'} />
                    </button>
                    {openId === p.id && (p.registrationNumber || p.practiceNumber) ? (
                      <dl className="practitioner-info">
                        {p.registrationNumber ? <div><dt>Registration no.</dt><dd>{p.registrationNumber}</dd></div> : null}
                        {p.practiceNumber ? <div><dt>Practice no.</dt><dd>{p.practiceNumber}</dd></div> : null}
                      </dl>
                    ) : null}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="empty-note">
                {query ? 'No healthcare results match your search.' : 'No practitioners listed yet.'}
              </p>
            )}
          </section>
          <p className="empty-note">
            Looking for clinics and practices? <Link to={ROUTES.medicalInstitutions}>Browse healthcare providers</Link>.
          </p>
        </div>
      </section>
    </PageShell>
  )
}
