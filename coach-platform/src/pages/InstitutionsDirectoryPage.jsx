import React, { useEffect, useMemo, useState } from 'react'
import { Building2, MapPin, Search, X } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import abBiokineticistsLogo from '@/assets/ab-biokineticists-logo.png'
import fitproInstitutionLogo from '@/assets/fitpro-institution-logo-2026.png'
import kingEdwardSchoolBadge from '@/assets/king-edward-vii-preparatory-school-crest.png'
import lineoutSkillsInstitutionLogo from '@/assets/lineoutskills-institution-logo.png'
import parktownSchoolBadge from '@/assets/parktown-boys-crest-only.png'
import snugfitInstitutionLogo from '@/assets/snugfit-institution-logo.png'
import { Notice } from '@/components/common/Notice'
import { PageShell } from '@/components/layout/PageShell'
import { clientService, institutionLogoUrl } from '@/services/clientService'

const isLineoutSkillsInstitution = (name) => /(?:lineout|lienoit)\s*skills/i.test(name)

function institutionBadge(name) {
  if (/ab\s*biokineticists?/i.test(name)) return abBiokineticistsLogo
  if (/fitpro/i.test(name)) return fitproInstitutionLogo
  if (isLineoutSkillsInstitution(name)) return lineoutSkillsInstitutionLogo
  if (/snugfit/i.test(name)) return snugfitInstitutionLogo
  if (/parktown boys/i.test(name)) return parktownSchoolBadge
  if (/king edward/i.test(name)) return kingEdwardSchoolBadge
  return null
}

export function InstitutionsDirectoryPage() {
  const [params, setParams] = useSearchParams()
  const [items, setItems] = useState(null)
  const [error, setError] = useState('')
  const [city, setCity] = useState('')
  const query = params.get('search') || ''

  useEffect(() => {
    clientService.listInstitutions()
      .then(setItems)
      .catch((err) => {
        setError(err.message)
        setItems([])
      })
  }, [])

  const cities = useMemo(
    () => [...new Set((items || []).map((institution) => institution.city).filter(Boolean))]
      .sort((a, b) => a.localeCompare(b)),
    [items],
  )

  const visible = useMemo(() => {
    const term = query.trim().toLowerCase()
    return (items || [])
      .filter((institution) => {
        const matchesTerm = !term || `${institution.name || institution.organisationName || ''} ${institution.city || ''}`
          .toLowerCase()
          .includes(term)
        return matchesTerm && (!city || institution.city === city)
      })
      .sort((a, b) =>
        (a.name || a.organisationName || '').localeCompare(b.name || b.organisationName || ''),
      )
  }, [items, query, city])

  return (
    <PageShell>
      <section className="dash-section institutions-directory">
        <div className="container dash-container">
          <header className="institutions-directory-hero">
            <div className="institutions-directory-copy">
              <p className="section-kicker">EVO network</p>
              <h1>Find your community.</h1>
              <p>Explore the schools, clubs and organisations building better sport with EVO.</p>
            </div>
            <div className="institutions-directory-total" aria-live="polite">
              <Building2 size={20} aria-hidden="true" />
              <strong>{items === null ? '—' : items.length}</strong>
              <span>{items?.length === 1 ? 'institution listed' : 'institutions listed'}</span>
            </div>
          </header>

          <div className="institutions-directory-toolbar">
            <div className="institutions-search">
              <Search size={19} aria-hidden="true" />
              <input
                type="search"
                placeholder="Search by name or city"
                aria-label="Search institutions"
                value={query}
                onChange={(event) => setParams(event.target.value ? { search: event.target.value } : {})}
              />
              {query ? (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setParams({})}
                >
                  <X size={17} aria-hidden="true" />
                </button>
              ) : null}
            </div>
            {cities.length > 1 ? (
              <label className="institutions-city-filter">
                <MapPin size={17} aria-hidden="true" />
                <span className="visually-hidden">Filter by city</span>
                <select value={city} onChange={(event) => setCity(event.target.value)}>
                  <option value="">All cities</option>
                  {cities.map((name) => <option key={name} value={name}>{name}</option>)}
                </select>
              </label>
            ) : null}
          </div>

          <Notice>{error}</Notice>
          {items === null ? (
            <p className="empty-note" role="status">Loading institutions…</p>
          ) : visible.length ? (
            <>
              <p className="institutions-results" aria-live="polite">
                Showing <strong>{visible.length}</strong> of {items.length} {items.length === 1 ? 'institution' : 'institutions'}
              </p>
              <div className="medical-institution-grid institutions-directory-grid">
                {visible.map((institution) => {
                  const name = institution.name || institution.organisationName || 'Institution'
                  const logo = institutionBadge(name) || institutionLogoUrl(institution.id, institution.logoKey)
                  return (
                    <article
                      className={`medical-institution-card institutions-directory-card${logo ? ' has-watermark' : ''}${/fitpro/i.test(name) ? ' fitpro-institution-card' : ''}${/snugfit/i.test(name) ? ' snugfit-institution-card' : ''}${/ab\s*biokineticists?/i.test(name) ? ' ab-biokineticists-card' : ''}${isLineoutSkillsInstitution(name) ? ' lineoutskills-institution-card' : ''}`}
                      key={institution.id}
                    >
                      {logo ? <img className="institution-watermark" src={logo} alt="" aria-hidden="true" /> : null}
                      <div className="institution-card-mark">
                        {logo ? (
                          <img className="institution-logo" src={logo} alt={`${name} logo`} loading="lazy" />
                        ) : (
                          <Building2 size={23} aria-hidden="true" />
                        )}
                      </div>
                      <div className="institution-card-content">
                        <h2>{name}</h2>
                        {institution.city ? (
                          <p><MapPin size={14} aria-hidden="true" /> {institution.city}</p>
                        ) : (
                          <p className="institution-location-pending">EVO institution</p>
                        )}
                      </div>
                    </article>
                  )
                })}
              </div>
            </>
          ) : (
            <div className="institutions-empty-state">
              <span><Search size={22} aria-hidden="true" /></span>
              <h2>
                {error
                  ? 'Institutions could not be loaded'
                  : items.length
                    ? 'No matches found'
                    : 'The network is growing'}
              </h2>
              <p>
                {error
                  ? 'Please try again later.'
                  : items.length
                    ? 'Try another name or city, or clear your filters to see all institutions.'
                    : 'There are no institutions listed just yet. Check back soon.'}
              </p>
              {(query || city) && items.length ? (
                <button
                  className="secondary-button"
                  type="button"
                  onClick={() => {
                    setParams({})
                    setCity('')
                  }}
                >
                  Clear filters
                </button>
              ) : null}
            </div>
          )}
        </div>
      </section>
    </PageShell>
  )
}
