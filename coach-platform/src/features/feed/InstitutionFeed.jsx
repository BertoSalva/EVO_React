import React, { useEffect, useMemo, useState } from 'react'
import { Building2, MapPin, Search } from 'lucide-react'
import { Notice } from '@/components/common/Notice'
import { clientService, institutionLogoUrl } from '@/services/clientService'
import { institutionBadge, institutionCardClasses } from '@/utils/institutionBadge'

// Feed of registered institutions, shown to coaches when they sign in. Uses the same cards as the public directory.
export function InstitutionFeed() {
  const [items, setItems] = useState(null)
  const [error, setError] = useState('')
  const [query, setQuery] = useState('')
  const [city, setCity] = useState('')

  useEffect(() => {
    clientService.listInstitutions().then(setItems).catch((err) => {
      setError(err.message)
      setItems([])
    })
  }, [])

  const cities = useMemo(
    () => [...new Set((items || []).map((i) => i.city).filter(Boolean))].sort((a, b) => a.localeCompare(b)),
    [items],
  )

  const results = useMemo(() => {
    const term = query.trim().toLowerCase()
    return (items || [])
      .filter((i) => (!term || `${i.name} ${i.city || ''}`.toLowerCase().includes(term)) && (!city || i.city === city))
      .sort((a, b) => a.name.localeCompare(b.name))
  }, [items, query, city])

  return (
    <>
      <Notice>{error}</Notice>
      <div className="feed-toolbar">
        <label className="coach-search feed-search">
          <Search size={18} aria-hidden="true" />
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by name or city" aria-label="Search institutions" />
        </label>
        {cities.length > 1 ? (
          <select value={city} onChange={(e) => setCity(e.target.value)} aria-label="Filter by city">
            <option value="">All cities</option>
            {cities.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        ) : null}
      </div>

      {items === null ? (
        <p className="empty-note">Loading institutions…</p>
      ) : results.length ? (
        <>
          <p className="feed-count">Showing <strong>{results.length}</strong> of {items.length}</p>
          <div className="medical-institution-grid institutions-directory-grid">
            {results.map((i) => {
              const logo = institutionBadge(i.name) || institutionLogoUrl(i.id, i.logoKey)
              return (
                <article className={institutionCardClasses(i.name, Boolean(logo))} key={i.id}>
                  {logo ? <img className="institution-watermark" src={logo} alt="" aria-hidden="true" /> : null}
                  <div className="institution-card-mark">
                    {logo ? <img className="institution-logo" src={logo} alt={`${i.name} logo`} loading="lazy" /> : <Building2 size={23} aria-hidden="true" />}
                  </div>
                  <div className="institution-card-content">
                    <h2>{i.name}</h2>
                    {i.city ? <p><MapPin size={14} aria-hidden="true" /> {i.city}</p> : <p className="institution-location-pending">EVO institution</p>}
                  </div>
                </article>
              )
            })}
          </div>
        </>
      ) : (
        <p className="empty-note">{query || city ? 'No institutions match your search.' : 'No institutions have registered yet.'}</p>
      )}
    </>
  )
}
