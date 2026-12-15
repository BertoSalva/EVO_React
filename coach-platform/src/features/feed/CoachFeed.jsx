import React, { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { MapPin, Search, Star } from 'lucide-react'
import { CoachAvatar } from '@/components/common/CoachAvatar'
import { ROUTES } from '@/config/routes'
import { useCoachList } from '@/hooks/useCoachList'

// Feed of verified coaches, shown to institutions when they sign in.
export function CoachFeed() {
  const { coaches, sample } = useCoachList()
  const [query, setQuery] = useState('')

  const results = useMemo(() => {
    const term = query.trim().toLowerCase()
    const list = sample ? [] : coaches || []
    if (!term) return list
    return list.filter((c) => [c.name, c.sport, c.city, c.bio, ...c.sports].some((v) => (v || '').toLowerCase().includes(term)))
  }, [coaches, sample, query])

  return (
    <>
      <label className="coach-search feed-search">
        <Search size={18} aria-hidden="true" />
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search coaches by name, sport or city" aria-label="Search coaches" />
      </label>

      {coaches === null ? (
        <p className="empty-note">Loading coaches…</p>
      ) : results.length ? (
        <ul className="feed-grid">
          {results.map((c) => (
            <li key={c.id}>
              <Link className="feed-card" to={ROUTES.coachProfile(c.id)}>
                <CoachAvatar photo={c.photo} name={c.name} />
                <div className="feed-card-body">
                  <strong>{c.name}</strong>
                  <span>{c.sports.length ? c.sports.slice(0, 3).join(' · ') : c.sport}</span>
                  <small>
                    {c.city ? <><MapPin size={12} aria-hidden="true" /> {c.city} · </> : null}
                    {c.experience}
                    {c.rating ? <> · <Star size={12} aria-hidden="true" /> {Number(c.rating).toFixed(1)}</> : null}
                  </small>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="empty-note">{query ? 'No coaches match your search.' : 'No verified coaches are listed yet.'}</p>
      )}
    </>
  )
}
