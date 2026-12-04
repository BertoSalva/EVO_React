import React, { useEffect, useMemo, useState } from 'react'
import { Building2, MapPin } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import { Notice } from '@/components/common/Notice'
import { PageShell } from '@/components/layout/PageShell'
import { clientService, institutionLogoUrl } from '@/services/clientService'

export function InstitutionsDirectoryPage() {
  const [params, setParams] = useSearchParams()
  const [items, setItems] = useState(null)
  const [error, setError] = useState('')
  const query = params.get('search') || ''

  useEffect(() => {
    clientService.listInstitutions()
      .then(setItems)
      .catch((err) => {
        setError(err.message)
        setItems([])
      })
  }, [])

  const visible = useMemo(() => {
    const term = query.trim().toLowerCase()
    if (!term) return items || []
    return (items || []).filter((institution) =>
      `${institution.name || institution.organisationName || ''} ${institution.city || ''}`
        .toLowerCase()
        .includes(term),
    )
  }, [items, query])

  return (
    <PageShell>
      <section className="dash-section">
        <div className="container dash-container">
          <div className="dash-heading">
            <p className="section-kicker">Institutions</p>
            <h1>Institutions</h1>
            <p className="empty-note">Schools, clubs and organisations on EVO.</p>
          </div>

          <input
            className="institution-search"
            type="search"
            placeholder="Search by name or city"
            aria-label="Search institutions"
            value={query}
            onChange={(event) => setParams(event.target.value ? { search: event.target.value } : {})}
          />

          <Notice>{error}</Notice>
          {items === null ? (
            <p className="empty-note">Loading…</p>
          ) : visible.length ? (
            <div className="medical-institution-grid">
              {visible.map((institution) => {
                const name = institution.name || institution.organisationName || 'Institution'
                const logo = institutionLogoUrl(institution.id, institution.logoKey)
                return (
                  <article className="medical-institution-card" key={institution.id}>
                    {logo ? (
                      <img className="institution-logo" src={logo} alt={`${name} logo`} loading="lazy" />
                    ) : (
                      <Building2 size={20} aria-hidden="true" />
                    )}
                    <h3>{name}</h3>
                    {institution.city ? (
                      <p><MapPin size={13} aria-hidden="true" /> {institution.city}</p>
                    ) : null}
                  </article>
                )
              })}
            </div>
          ) : (
            <p className="empty-note">
              {query ? 'No institutions match your search.' : 'No institutions are listed yet.'}
            </p>
          )}
        </div>
      </section>
    </PageShell>
  )
}
