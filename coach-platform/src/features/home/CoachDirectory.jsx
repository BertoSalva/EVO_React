import React, { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, Award, Heart, MapPin, Search, ShieldCheck, Star } from 'lucide-react'
import { Slider } from '@/components/common/Slider'
import { SPORT_OPTIONS } from '@/constants'
import { CoachAvatar } from '@/components/common/CoachAvatar'
import { ROUTES } from '@/config/routes'

export function CoachDirectory({ coaches, sample, savedIds, onToggleSave }) {
  const navigate = useNavigate()
  const [category, setCategory] = useState('coaches')
  const [query, setQuery] = useState('')
  const [sport, setSport] = useState('')
  const [city, setCity] = useState('')
  const [sort, setSort] = useState('featured')
  const [expanded, setExpanded] = useState(null)

  useEffect(() => {
    if (!expanded) return undefined
    const onKey = (e) => { if (e.key === 'Escape') setExpanded(null) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [expanded])

  const loading = coaches === null
  const list = coaches || []
  const cities = useMemo(() => [...new Set(list.map((coach) => coach.city).filter(Boolean))].sort(), [list])

  const results = useMemo(() => {
    const term = query.trim().toLowerCase()
    const matches = list.filter((coach) => {
      if (sport && !coach.sports.includes(sport)) return false
      if (city && coach.city !== city) return false
      if (!term) return true
      return [coach.name, coach.sport, coach.city, coach.bio].some((value) => (value || '').toLowerCase().includes(term))
    })
    const years = (coach) => parseInt(coach.experience, 10) || 0
    if (sort === 'name') return [...matches].sort((a, b) => a.name.localeCompare(b.name))
    if (sort === 'experience') return [...matches].sort((a, b) => years(b) - years(a))
    return matches
  }, [list, query, sport, city, sort])

  const hasFilters = Boolean(query || sport || city)
  const clearFilters = () => {
    setQuery('')
    setSport('')
    setCity('')
  }

  const submitSearch = (event) => {
    event.preventDefault()
    if (category === 'coaches') return
    const route = category === 'medical' ? ROUTES.medicalDirectory : ROUTES.institutions
    const search = query.trim() ? `?search=${encodeURIComponent(query.trim())}` : ''
    navigate(`${route}${search}`)
  }

  return (
    <section className="coach-section" id="coaches">
      <div className="container">
        <div className="section-heading">
          <div>
            <p className="section-kicker">Search EVO</p>
            <h2>
              Find <span className="heading-accent">coaches</span>, <span className="heading-accent">healthcare</span>{' '}
              practitioners and <span className="heading-accent">institutions</span>.
            </h2>
          </div>
          <p>Search by name or city, or narrow coach results by sport.</p>
        </div>

        <form className="coach-filters" role="search" onSubmit={submitSearch}>
          <select value={category} onChange={(e) => setCategory(e.target.value)} aria-label="Search category">
            <option value="coaches">Coaches</option>
            <option value="medical">Healthcare</option>
            <option value="institutions">Institutions</option>
          </select>
          <label className="coach-search">
            <Search size={18} aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                category === 'coaches'
                  ? 'Search coaches by name'
                  : category === 'medical'
                    ? 'Search healthcare practitioners or providers'
                    : 'Search institutions by name or city'
              }
              aria-label={`Search ${category}`}
            />
          </label>
          {category === 'coaches' ? (
            <>
              <select value={sport} onChange={(e) => setSport(e.target.value)} aria-label="Filter by sport">
                <option value="">All sports</option>
                {SPORT_OPTIONS.map((option) => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
              <select value={city} onChange={(e) => setCity(e.target.value)} aria-label="Filter by city">
                <option value="">All cities</option>
                {cities.map((option) => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
              <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort coaches">
                <option value="featured">Sort: Featured</option>
                <option value="name">Sort: Name A–Z</option>
                <option value="experience">Sort: Most experienced</option>
              </select>
            </>
          ) : null}
          <button className="primary-button coach-search-submit" type="submit">Search</button>
        </form>

        {category === 'coaches' ? (
          <>
            <p className="coach-count" aria-live="polite">
              {loading ? 'Loading coaches…' : `${results.length} ${results.length === 1 ? 'coach' : 'coaches'} found`}
              {hasFilters ? (
                <button type="button" className="link-button" onClick={clearFilters}>Clear filters</button>
              ) : null}
            </p>
            {sample ? (
              <p className="coach-count">We could not load live listings, so these are sample profiles for layout only.</p>
            ) : null}

            {results.length ? (
              <Slider className="coach-grid" label="Coaches">
                {results.map((coach) => (
                  <article className="coach-card" key={coach.id}>
                    <button
                      type="button"
                      className={`coach-save ${savedIds.includes(coach.id) ? 'saved' : ''}`}
                      onClick={() => onToggleSave(coach.id)}
                      aria-pressed={savedIds.includes(coach.id)}
                      aria-label={savedIds.includes(coach.id) ? `Remove ${coach.name} from shortlist` : `Save ${coach.name} to shortlist`}
                    >
                      <Heart size={18} fill={savedIds.includes(coach.id) ? 'currentColor' : 'none'} />
                    </button>
                    <div className="coach-card-head">
                      {coach.photo ? (
                        <button
                          type="button"
                          className="coach-avatar-button"
                          onClick={() => setExpanded({ src: coach.photo, name: coach.name })}
                          aria-label={`Expand photo of ${coach.name}`}
                        >
                          <CoachAvatar photo={coach.photo} name={coach.name} />
                        </button>
                      ) : (
                        <CoachAvatar photo={coach.photo} name={coach.name} />
                      )}
                      <div>
                        <h3>{coach.name}</h3>
                        <span className="coach-sport">{coach.sport}</span>
                      </div>
                    </div>

                    <p className="coach-meta"><MapPin size={14} aria-hidden="true" /> {coach.city || 'Location not given'}</p>
                    <p className="coach-bio">{coach.bio}</p>

                    <ul className="coach-quals">
                      <li><Award size={14} aria-hidden="true" /> {coach.experience} experience</li>
                      {coach.rating ? (
                        <li><Star size={14} aria-hidden="true" /> {coach.rating.toFixed(1)} ({coach.ratingCount})</li>
                      ) : null}
                      {coach.qualifications.map((item) => (
                        <li key={item}><ShieldCheck size={14} aria-hidden="true" /> {item}</li>
                      ))}
                    </ul>

                    {coach.live ? (
                      <Link className="secondary-button full-width" to={`/coaches/${coach.id}`}>
                        View profile <ArrowRight size={16} />
                      </Link>
                    ) : (
                      <Link className="secondary-button full-width" to="/register?type=institution">
                        Create an account <ArrowRight size={16} />
                      </Link>
                    )}
                  </article>
                ))}
              </Slider>
            ) : loading ? null : coaches.length === 0 ? (
              <div className="coach-empty">
                <p>No coaches are listed yet. Coaches appear here once they have been approved.</p>
                <Link to="/register?type=coach" className="secondary-button">Join as a coach</Link>
              </div>
            ) : (
              <div className="coach-empty">
                <p>No coaches match your search.</p>
                <button type="button" className="secondary-button" onClick={clearFilters}>Clear filters</button>
              </div>
            )}
          </>
        ) : null}
      </div>
      {expanded ? (
        <div className="photo-lightbox" role="dialog" aria-modal="true" aria-label={expanded.name} onClick={() => setExpanded(null)}>
          <img src={expanded.src} alt={expanded.name} onClick={(e) => e.stopPropagation()} />
          <button type="button" className="photo-lightbox-close" onClick={() => setExpanded(null)} aria-label="Close photo">×</button>
        </div>
      ) : null}
    </section>
  )
}
