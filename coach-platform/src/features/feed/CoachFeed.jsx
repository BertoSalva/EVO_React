import React, { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { MapPin, Search, Star, User } from 'lucide-react'
import { ROUTES } from '@/config/routes'
import { useCoachList } from '@/hooks/useCoachList'

// Feed of verified coaches, shown to institutions when they sign in. Uses the same cards as the institutions directory.
export function CoachFeed() {
  const { coaches, sample } = useCoachList()
  const [query, setQuery] = useState('')
  const [sport, setSport] = useState('')

  const all = useMemo(() => (sample ? [] : coaches || []), [coaches, sample])
  const sports = useMemo(
    () => [...new Set(all.flatMap((c) => (c.sports.length ? c.sports : [c.sport])).filter(Boolean))].sort((a, b) => a.localeCompare(b)),
    [all],
  )

  const results = useMemo(() => {
    const term = query.trim().toLowerCase()
    return all.filter((c) => {
      const matchesTerm = !term || [c.name, c.sport, c.city, ...c.sports].some((v) => (v || '').toLowerCase().includes(term))
      const matchesSport = !sport || c.sports.includes(sport) || c.sport === sport
      return matchesTerm && matchesSport
    })
  }, [all, query, sport])

  return (
    <>
      <div className="feed-toolbar">
        <label className="coach-search feed-search">
          <Search size={18} aria-hidden="true" />
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by name, sport or city" aria-label="Search coaches" />
        </label>
        {sports.length > 1 ? (
          <select value={sport} onChange={(e) => setSport(e.target.value)} aria-label="Filter by sport">
            <option value="">All sports</option>
            {sports.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        ) : null}
      </div>

      {coaches === null ? (
        <p className="empty-note">Loading coaches…</p>
      ) : results.length ? (
        <>
          <p className="feed-count">Showing <strong>{results.length}</strong> of {all.length}</p>
          <div className="medical-institution-grid institutions-directory-grid">
            {results.map((c) => (
              <Link className={`medical-institution-card institutions-directory-card feed-link${c.photo ? ' has-watermark' : ''}`} to={ROUTES.coachProfile(c.id)} key={c.id}>
                {c.photo ? <img className="institution-watermark" src={c.photo} alt="" aria-hidden="true" /> : null}
                <div className="institution-card-mark">
                  {c.photo ? <img className="institution-logo feed-photo" src={c.photo} alt={c.name} loading="lazy" /> : <User size={23} aria-hidden="true" />}
                </div>
                <div className="institution-card-content">
                  <h2>{c.name}</h2>
                  <p>{c.sports.length ? c.sports.slice(0, 3).join(' · ') : c.sport}</p>
                  <p>
                    {c.city ? <><MapPin size={14} aria-hidden="true" /> {c.city}</> : null}
                    {c.rating ? <>{c.city ? ' · ' : null}<Star size={14} aria-hidden="true" /> {Number(c.rating).toFixed(1)}</> : null}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </>
      ) : (
        <p className="empty-note">{query || sport ? 'No coaches match your search.' : 'No verified coaches are listed yet.'}</p>
      )}
    </>
  )
}
