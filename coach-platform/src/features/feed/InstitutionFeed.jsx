import React, { useEffect, useMemo, useState } from 'react'
import { MapPin, Search } from 'lucide-react'
import { Notice } from '@/components/common/Notice'
import { clientService, institutionLogoUrl } from '@/services/clientService'

// Feed of registered institutions, shown to coaches when they sign in.
export function InstitutionFeed() {
  const [items, setItems] = useState(null)
  const [error, setError] = useState('')
  const [query, setQuery] = useState('')

  useEffect(() => {
    clientService.listInstitutions().then(setItems).catch((err) => {
      setError(err.message)
      setItems([])
    })
  }, [])

  const results = useMemo(() => {
    const term = query.trim().toLowerCase()
    if (!term) return items || []
    return (items || []).filter((i) => [i.name, i.city].some((v) => (v || '').toLowerCase().includes(term)))
  }, [items, query])

  return (
    <>
      <Notice>{error}</Notice>
      <label className="coach-search feed-search">
        <Search size={18} aria-hidden="true" />
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search institutions by name or city" aria-label="Search institutions" />
      </label>

      {items === null ? (
        <p className="empty-note">Loading institutions…</p>
      ) : results.length ? (
        <ul className="feed-grid">
          {results.map((i) => (
            <li key={i.id}>
              <div className="feed-card">
                {i.logoKey ? (
                  <img className="coach-avatar feed-logo" src={institutionLogoUrl(i.id, i.logoKey)} alt="" />
                ) : (
                  <div className="coach-avatar feed-logo feed-initial" aria-hidden="true">{i.name.charAt(0).toUpperCase()}</div>
                )}
                <div className="feed-card-body">
                  <strong>{i.name}</strong>
                  <small>{i.city ? <><MapPin size={12} aria-hidden="true" /> {i.city}</> : 'South Africa'}</small>
                </div>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="empty-note">{query ? 'No institutions match your search.' : 'No institutions have registered yet.'}</p>
      )}
    </>
  )
}
