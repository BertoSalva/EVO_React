import React, { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Building2, MapPin, Stethoscope } from 'lucide-react'
import abBiokineticistsLogo from '@/assets/ab-biokineticists-logo.png'
import { Notice } from '@/components/common/Notice'
import { PageShell } from '@/components/layout/PageShell'
import { ROUTES } from '@/config/routes'
import { disciplineLabel, medicalDirectoryService, medicalLogoUrl } from '@/services/medicalService'

// Groups the public practitioner list by the institution they represent.
function groupByInstitution(practitioners) {
  const groups = new Map()
  practitioners.forEach((p) => {
    const name = p.institution?.trim()
    if (!name) return
    const key = name.toLowerCase()
    if (!groups.has(key)) groups.set(key, { name, cities: new Set(), disciplines: new Map(), people: [], count: 0, logo: undefined })
    const group = groups.get(key)
    if (/ab\s*biokineticists?/i.test(name)) group.logo = abBiokineticistsLogo
    else if (!group.logo && p.logoKey) group.logo = medicalLogoUrl(p.profileId, p.logoKey)
    if (p.city) group.cities.add(p.city)
    group.disciplines.set(p.discipline, (group.disciplines.get(p.discipline) || 0) + 1)
    group.people.push(p)
    group.count += 1
  })
  return [...groups.values()].sort((a, b) => a.name.localeCompare(b.name))
}

export function MedicalInstitutionsPage() {
  const [items, setItems] = useState(null)
  const [error, setError] = useState('')
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(null)

  useEffect(() => {
    medicalDirectoryService
      .list('')
      .then((list) => setItems(Array.isArray(list) ? list : []))
      .catch((err) => {
        setError(err.message)
        setItems([])
      })
  }, [])

  const institutions = useMemo(() => groupByInstitution(items || []), [items])
  const visible = useMemo(() => {
    const term = query.trim().toLowerCase()
    if (!term) return institutions
    return institutions.filter((i) => `${i.name} ${[...i.cities].join(' ')}`.toLowerCase().includes(term))
  }, [institutions, query])

  return (
    <PageShell>
      <section className="dash-section">
        <div className="container dash-container">
          <div className="dash-heading">
            <p className="section-kicker">Healthcare</p>
            <h1>Healthcare providers</h1>
            <p className="empty-note">Practices and clinics whose verified practitioners are listed on EVO.</p>
          </div>

          <input
            className="institution-search"
            type="search"
            placeholder="Search by name or city"
            aria-label="Search healthcare providers"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />

          <Notice>{error}</Notice>
          {items === null ? (
            <p className="empty-note">Loading…</p>
          ) : visible.length ? (
            <div className="medical-institution-grid">
              {visible.map((i) => (
                <article className={`medical-institution-card${/ab\s*biokineticists?/i.test(i.name) ? ' ab-biokineticists-card' : ''}`} key={i.name}>
                  {i.logo ? (
                    <img className="institution-logo" src={i.logo} alt={`${i.name} logo`} loading="lazy" />
                  ) : (
                    <Building2 size={20} aria-hidden="true" />
                  )}
                  <h3>{i.name}</h3>
                  {i.cities.size ? (
                    <p><MapPin size={13} aria-hidden="true" /> {[...i.cities].join(', ')}</p>
                  ) : null}
                  <p><Stethoscope size={13} aria-hidden="true" /> {i.count} {i.count === 1 ? 'practitioner' : 'practitioners'}</p>
                  <div className="institution-chips">
                    {[...i.disciplines.entries()].map(([discipline, n]) => {
                      const id = `${i.name}|${discipline}`
                      return (
                        <button
                          type="button"
                          key={discipline}
                          className={`discipline-pill${open === id ? ' active' : ''}`}
                          aria-expanded={open === id}
                          onClick={() => setOpen(open === id ? null : id)}
                        >
                          {disciplineLabel(discipline)} · {n}
                        </button>
                      )
                    })}
                  </div>
                  {[...i.disciplines.keys()].map((discipline) =>
                    open === `${i.name}|${discipline}` ? (
                      <ul className="practitioner-details" key={discipline}>
                        {i.people.filter((p) => p.discipline === discipline).map((p) => (
                          <li key={p.id}>
                            <strong>{p.fullName}</strong>
                            {p.registrationNumber ? <span>Registration no. {p.registrationNumber}</span> : null}
                            {p.practiceNumber ? <span>Practice no. {p.practiceNumber}</span> : null}
                          </li>
                        ))}
                      </ul>
                    ) : null,
                  )}
                </article>
              ))}
            </div>
          ) : (
            <p className="empty-note">No healthcare providers listed yet.</p>
          )}

          <p className="empty-note">
            Looking for an individual? <Link to={ROUTES.medicalDirectory}>Browse all practitioners</Link>.
          </p>
        </div>
      </section>
    </PageShell>
  )
}
