import React, { useEffect, useMemo, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  ArrowRight,
  ArrowUp,
  Award,
  BadgeCheck,
  BookOpen,
  CalendarClock,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  FileCheck,
  Fingerprint,
  Heart,
  LayoutDashboard,
  MapPin,
  Menu,
  MessageSquareText,
  Moon,
  School,
  Search,
  ShieldCheck,
  Sparkles,
  Sun,
  Users,
  X,
} from 'lucide-react'
import mascot from './assets/Coaches.png'
import logoImage from './assets/evo-logo.png'
import { coaches, sportOptions } from './coaches'
import './styles.css'

const features = [
  {
    title: 'Find the right coach',
    text: 'Search by sport, level and location to shortlist coaches who fit your programme.',
    icon: Search,
  },
  {
    title: 'Verified profiles',
    text: 'Credentials and experience are clearly presented so institutions can choose with confidence.',
    icon: ShieldCheck,
  },
  {
    title: 'Everything in one place',
    text: 'Manage enquiries, scheduling and communication through a single, simple experience.',
    icon: LayoutDashboard,
  },
]

const roadmap = [
  {
    step: '01',
    title: 'Discover',
    copy: 'Schools and clubs explore coaches and see how EVO makes hiring simpler.',
  },
  {
    step: '02',
    title: 'Register',
    copy: 'Coaches and institutions join the waitlist to get early access.',
  },
  {
    step: '03',
    title: 'Connect',
    copy: 'Match with the right coach or opportunity and get started.',
  },
]

const faqs = [
  {
    q: 'Who is EVO for?',
    a: 'Schools, universities, clubs and sports organisations looking for quality coaches, as well as coaches who want visibility and structured opportunities.',
  },
  {
    q: 'How do I get started?',
    a: 'Join the waitlist as a coach or as an institution and we will be in touch with next steps.',
  },
  {
    q: 'Which sports does EVO cover?',
    a: 'Rugby, football, netball, cricket, athletics and more, with additional sports added over time.',
  },
  {
    q: 'How does verification work?',
    a: 'Coaches are designed to move through three levels: identity checked, credentials reviewed, and endorsed by an institution. The level reached is shown on every profile.',
  },
  {
    q: 'How are young athletes protected?',
    a: 'Safeguarding is built into how EVO works: sessions for under-18s need a parent or guardian\'s approval, and young athletes\' details are kept private by default.',
  },
]

const roles = [
  {
    id: 'institution',
    label: 'Institutions',
    icon: School,
    title: 'Hire coaches with confidence.',
    points: [
      'Compare coaches by sport, city and experience',
      'See verification levels before you reach out',
      'Shortlist favourites and enquire in one step',
    ],
    cta: 'Register institution',
    role: 'institution',
  },
  {
    id: 'coach',
    label: 'Coaches',
    icon: BookOpen,
    title: 'Be found by the people hiring.',
    points: [
      'Build a profile that shows your experience and approach',
      'Share your availability and where you coach',
      'Earn verification badges that build trust',
    ],
    cta: 'Join as a coach',
    role: 'coach',
  },
  {
    id: 'family',
    label: 'Athletes & parents',
    icon: Users,
    title: 'Find the right coach to grow with.',
    points: [
      'Search verified coaches near you',
      'Save coaches to a shortlist and compare later',
      'Parents stay in the loop for young athletes',
    ],
    cta: 'Browse coaches',
    href: '#coaches',
  },
]

const verificationLevels = [
  {
    icon: Fingerprint,
    step: 'Level 1',
    title: 'Identity checked',
    copy: 'Coaches confirm who they are before they can be contacted or booked.',
  },
  {
    icon: FileCheck,
    step: 'Level 2',
    title: 'Credentials reviewed',
    copy: 'Coaching licences and qualifications are reviewed and shown on the profile.',
  },
  {
    icon: Users,
    step: 'Level 3',
    title: 'Institution endorsed',
    copy: 'Schools and clubs can endorse coaches they have worked with.',
  },
]

const safeguards = [
  { title: 'Guardian approval', text: 'Sessions for under-18s wait for a parent or guardian to approve.' },
  { title: 'Private by default', text: 'Young athletes\' details are limited and never listed publicly.' },
  { title: 'Easy to report', text: 'Anything that feels wrong can be flagged for our team to review.' },
]

const previewDays = [
  { day: 'Mon', on: true },
  { day: 'Tue', on: false },
  { day: 'Wed', on: true },
  { day: 'Thu', on: true },
  { day: 'Fri', on: false },
  { day: 'Sat', on: true },
  { day: 'Sun', on: false },
]

function Slider({ className = '', label, children }) {
  const trackRef = useRef(null)
  const [index, setIndex] = useState(0)
  const items = React.Children.toArray(children)
  const count = items.length

  const getPadding = (track) => parseFloat(window.getComputedStyle(track).paddingLeft) || 0

  const onScroll = () => {
    const track = trackRef.current
    if (!track || !track.children.length) return
    if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 2) {
      setIndex(track.children.length - 1)
      return
    }
    const padding = getPadding(track)
    let best = 0
    let distance = Infinity
    Array.from(track.children).forEach((child, i) => {
      const d = Math.abs(child.offsetLeft - padding - track.scrollLeft)
      if (d < distance) {
        distance = d
        best = i
      }
    })
    setIndex(best)
  }

  const goTo = (target) => {
    const track = trackRef.current
    const next = Math.max(0, Math.min(count - 1, target))
    const child = track && track.children[next]
    if (!child) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    track.scrollTo({ left: child.offsetLeft - getPadding(track), behavior: reduce ? 'auto' : 'smooth' })
  }

  useEffect(() => {
    setIndex(0)
    if (trackRef.current) trackRef.current.scrollLeft = 0
  }, [count])

  return (
    <div className="slider">
      <div className={`slider-track ${className}`.trim()} ref={trackRef} onScroll={onScroll}>
        {items}
      </div>
      {count > 1 ? (
        <div className="slider-controls" role="group" aria-label={label}>
          <button type="button" onClick={() => goTo(index - 1)} disabled={index === 0} aria-label="Previous">
            <ChevronLeft size={18} />
          </button>
          {count <= 6 ? (
            <div className="slider-dots">
              {items.map((item, i) => (
                <button
                  key={i}
                  type="button"
                  className={i === index ? 'active' : ''}
                  onClick={() => goTo(i)}
                  aria-label={`Go to item ${i + 1}`}
                  aria-current={i === index}
                />
              ))}
            </div>
          ) : (
            <span className="slider-count">{index + 1} / {count}</span>
          )}
          <button type="button" onClick={() => goTo(index + 1)} disabled={index === count - 1} aria-label="Next">
            <ChevronRight size={18} />
          </button>
        </div>
      ) : null}
    </div>
  )
}

function BrandMark({ className = '' }) {
  return (
    <a href="#top" className={`brand-mark ${className}`.trim()} aria-label="EVO home">
      <img src={logoImage} alt="EVO logo" />
    </a>
  )
}

function WaitlistModal({ onClose, initialRole = 'coach' }) {
  const [role, setRole] = useState(initialRole)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [city, setCity] = useState('')
  const [sport, setSport] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const title = useMemo(() => (role === 'coach' ? 'Join as a coach' : 'Register your institution'), [role])

  const submit = (event) => {
    event.preventDefault()
    setError('')
    if (!name.trim() || !email.trim() || !city.trim() || !sport.trim()) {
      setError('Please complete all fields.')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.')
      return
    }
    setSubmitted(true)
  }

  return (
    <div className="modal-overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-card" role="dialog" aria-modal="true" aria-labelledby="waitlist-title">
        <button className="icon-button close-button" onClick={onClose} aria-label="Close dialog">
          <X size={20} />
        </button>

        {submitted ? (
          <div className="success-state">
            <div className="success-icon">
              <BadgeCheck size={36} />
            </div>
            <p className="section-kicker center">Thank you</p>
            <h3 id="waitlist-title">You&apos;re on the waitlist.</h3>
            <p>We&apos;ll be in touch with next steps.</p>
            <button className="primary-button" onClick={onClose}>
              Back to website <ArrowRight size={16} />
            </button>
          </div>
        ) : (
          <>
            <div className="modal-header-block">
              <p className="section-kicker">EVO waitlist</p>
              <h3 id="waitlist-title">{title}</h3>
              <p>Tell us a little about yourself and we&apos;ll be in touch.</p>
            </div>

            <div className="role-toggle" aria-label="Choose role">
              <button className={role === 'coach' ? 'active' : ''} type="button" onClick={() => setRole('coach')}>
                Coach
              </button>
              <button className={role === 'institution' ? 'active' : ''} type="button" onClick={() => setRole('institution')}>
                Institution
              </button>
            </div>

            <form onSubmit={submit} className="waitlist-form" noValidate>
              <label>
                <span>{role === 'coach' ? 'Full name' : 'Institution name'}</span>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={role === 'coach' ? 'Your full name' : 'School, club or university'}
                />
              </label>

              <label>
                <span>Email address</span>
                <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
              </label>

              <div className="form-row">
                <label>
                  <span>City</span>
                  <input value={city} onChange={(e) => setCity(e.target.value)} placeholder="Johannesburg" />
                </label>

                <label>
                  <span>Primary sport</span>
                  <select value={sport} onChange={(e) => setSport(e.target.value)}>
                    <option value="">Select</option>
                    <option value="Rugby">Rugby</option>
                    <option value="Football">Football</option>
                    <option value="Netball">Netball</option>
                    <option value="Cricket">Cricket</option>
                    <option value="Athletics">Athletics</option>
                    <option value="Multi-sport">Multi-sport</option>
                  </select>
                </label>
              </div>

              {error ? <div className="form-error">{error}</div> : null}

              <button className="primary-button full-width" type="submit">
                Continue <ArrowRight size={16} />
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  )
}

function getInitials(name) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('')
}

const SHORTLIST_KEY = 'evo-shortlist'

function useShortlist() {
  const [ids, setIds] = useState(() => {
    try {
      const parsed = JSON.parse(window.localStorage.getItem(SHORTLIST_KEY) || '[]')
      return Array.isArray(parsed) ? parsed : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(SHORTLIST_KEY, JSON.stringify(ids))
    } catch {
      // Storage unavailable (private mode); the shortlist still works for this visit.
    }
  }, [ids])

  const toggle = (id) => setIds((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]))

  return { ids, toggle }
}

const THEME_KEY = 'evo-theme'

function useTheme() {
  const [theme, setTheme] = useState(() =>
    document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light',
  )

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#0b1522' : '#17202B')
  }, [theme])

  const toggle = () =>
    setTheme((current) => {
      const next = current === 'dark' ? 'light' : 'dark'
      try {
        window.localStorage.setItem(THEME_KEY, next)
      } catch {
        // Storage unavailable; the choice still applies for this visit.
      }
      return next
    })

  return { theme, toggle }
}

function ScrollUI() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? Math.min(window.scrollY / max, 1) : 0)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <>
      <div className="scroll-progress" aria-hidden="true">
        <span style={{ transform: `scaleX(${progress})` }} />
      </div>
      {progress > 0.12 ? (
        <a className="back-to-top" href="#top" aria-label="Back to top">
          <ArrowUp size={18} />
        </a>
      ) : null}
    </>
  )
}

function ShortlistPanel({ saved, onRemove, onClose, onEnquire }) {
  useEffect(() => {
    const onKey = (event) => event.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div className="modal-overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-card shortlist-card" role="dialog" aria-modal="true" aria-labelledby="shortlist-title">
        <button className="icon-button close-button" onClick={onClose} aria-label="Close shortlist">
          <X size={20} />
        </button>
        <div className="modal-header-block">
          <p className="section-kicker">Your shortlist</p>
          <h3 id="shortlist-title">Saved coaches</h3>
        </div>

        {saved.length ? (
          <>
            <ul className="shortlist-list">
              {saved.map((coach) => (
                <li key={coach.id}>
                  <div className="coach-avatar coach-avatar-initials" aria-hidden="true">{getInitials(coach.name)}</div>
                  <div className="shortlist-info">
                    <strong>{coach.name}</strong>
                    <span>{coach.sport} · {coach.city}</span>
                  </div>
                  <button type="button" className="link-button" onClick={() => onRemove(coach.id)}>Remove</button>
                </li>
              ))}
            </ul>
            <button className="primary-button full-width" type="button" onClick={onEnquire}>
              Enquire about these coaches <ArrowRight size={16} />
            </button>
          </>
        ) : (
          <p className="shortlist-empty">
            You haven&apos;t saved any coaches yet. Use the heart on a coach card to add them here.
          </p>
        )}
      </div>
    </div>
  )
}

function CoachDirectory({ onEnquire, savedIds, onToggleSave }) {
  const [query, setQuery] = useState('')
  const [sport, setSport] = useState('')
  const [city, setCity] = useState('')
  const [sort, setSort] = useState('featured')

  const cities = useMemo(() => [...new Set(coaches.map((coach) => coach.city))].sort(), [])

  const results = useMemo(() => {
    const term = query.trim().toLowerCase()
    const matches = coaches.filter((coach) => {
      if (sport && coach.sport !== sport) return false
      if (city && coach.city !== city) return false
      if (!term) return true
      return [coach.name, coach.sport, coach.city, coach.bio].some((value) => value.toLowerCase().includes(term))
    })
    const years = (coach) => parseInt(coach.experience, 10) || 0
    if (sort === 'name') return [...matches].sort((a, b) => a.name.localeCompare(b.name))
    if (sort === 'experience') return [...matches].sort((a, b) => years(b) - years(a))
    return matches
  }, [query, sport, city, sort])

  const hasFilters = Boolean(query || sport || city)
  const clearFilters = () => {
    setQuery('')
    setSport('')
    setCity('')
  }

  return (
    <section className="coach-section" id="coaches">
      <div className="container">
        <div className="section-heading">
          <div>
            <p className="section-kicker">Find a coach</p>
            <h2>Search our coaches.</h2>
          </div>
          <p>Search by name, or narrow the list by sport and city.</p>
        </div>

        <form className="coach-filters" role="search" onSubmit={(e) => e.preventDefault()}>
          <label className="coach-search">
            <Search size={18} aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search coaches by name"
              aria-label="Search coaches"
            />
          </label>
          <select value={sport} onChange={(e) => setSport(e.target.value)} aria-label="Filter by sport">
            <option value="">All sports</option>
            {sportOptions.map((option) => (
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
        </form>

        <p className="coach-count" aria-live="polite">
          {results.length} {results.length === 1 ? 'coach' : 'coaches'} found
          {hasFilters ? (
            <button type="button" className="link-button" onClick={clearFilters}>Clear filters</button>
          ) : null}
        </p>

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
                    <img className="coach-avatar" src={coach.photo} alt={coach.name} />
                  ) : (
                    <div className="coach-avatar coach-avatar-initials" aria-hidden="true">{getInitials(coach.name)}</div>
                  )}
                  <div>
                    <h3>{coach.name}</h3>
                    <span className="coach-sport">{coach.sport}</span>
                  </div>
                </div>

                <p className="coach-meta"><MapPin size={14} aria-hidden="true" /> {coach.city}</p>
                <p className="coach-bio">{coach.bio}</p>

                <ul className="coach-quals">
                  <li><Award size={14} aria-hidden="true" /> {coach.experience} experience</li>
                  {coach.qualifications.map((item) => (
                    <li key={item}><ShieldCheck size={14} aria-hidden="true" /> {item}</li>
                  ))}
                </ul>

                {coach.email ? (
                  <a className="secondary-button full-width" href={`mailto:${coach.email}`}>
                    Enquire <ArrowRight size={16} />
                  </a>
                ) : (
                  <button className="secondary-button full-width" type="button" onClick={onEnquire}>
                    Enquire <ArrowRight size={16} />
                  </button>
                )}
              </article>
            ))}
          </Slider>
        ) : (
          <div className="coach-empty">
            <p>No coaches match your search.</p>
            <button type="button" className="secondary-button" onClick={clearFilters}>Clear filters</button>
          </div>
        )}
      </div>
    </section>
  )
}

function RolesSection({ onJoin }) {
  const [activeRole, setActiveRole] = useState(roles[0].id)
  const current = roles.find((item) => item.id === activeRole) || roles[0]

  return (
    <section className="roles-section" id="roles">
      <div className="container">
        <div className="section-heading">
          <div>
            <p className="section-kicker">Who it&apos;s for</p>
            <h2>One platform, every side of coaching.</h2>
          </div>
          <p>Choose your role to see how EVO works for you.</p>
        </div>

        <div className="roles-grid">
          <div className="role-panel-wrap">
            <div className="role-tabs" role="tablist" aria-label="Choose your role">
              {roles.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  id={`role-tab-${id}`}
                  type="button"
                  role="tab"
                  aria-selected={activeRole === id}
                  aria-controls="role-panel"
                  className={activeRole === id ? 'active' : ''}
                  onClick={() => setActiveRole(id)}
                >
                  <Icon size={16} aria-hidden="true" /> {label}
                </button>
              ))}
            </div>

            <div className="role-panel" id="role-panel" role="tabpanel" aria-labelledby={`role-tab-${current.id}`}>
              <h3>{current.title}</h3>
              <ul>
                {current.points.map((point) => (
                  <li key={point}><BadgeCheck size={16} aria-hidden="true" /> {point}</li>
                ))}
              </ul>
              {current.href ? (
                <a className="primary-button" href={current.href}>
                  {current.cta} <ArrowRight size={16} />
                </a>
              ) : (
                <button className="primary-button" type="button" onClick={() => onJoin(current.role)}>
                  {current.cta} <ArrowRight size={16} />
                </button>
              )}
            </div>
          </div>

          <aside className="profile-preview" aria-label="Sample coach profile layout">
            <span className="preview-tag">Sample profile layout</span>
            <div className="preview-head">
              <div className="coach-avatar coach-avatar-initials" aria-hidden="true">YN</div>
              <div>
                <h3>Your Name</h3>
                <span className="coach-sport">Your sport</span>
              </div>
            </div>
            <p className="coach-meta"><MapPin size={14} aria-hidden="true" /> Your city</p>
            <p className="coach-bio">
              A short introduction: who you coach, your approach and what athletes can expect from working with you.
            </p>
            <div className="preview-chips">
              <span>Skills coaching</span>
              <span>Fitness</span>
              <span>Youth development</span>
            </div>
            <ul className="preview-checks">
              <li><Fingerprint size={14} aria-hidden="true" /> Identity checked</li>
              <li><FileCheck size={14} aria-hidden="true" /> Credentials reviewed</li>
              <li><Users size={14} aria-hidden="true" /> Institution endorsed</li>
            </ul>
            <div className="preview-week" aria-label="Weekly availability">
              {previewDays.map(({ day, on }) => (
                <span key={day} className={on ? 'on' : ''}>{day}</span>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}

function TrustSection() {
  return (
    <section className="trust-section" id="trust">
      <div className="container">
        <div className="section-heading">
          <div>
            <p className="section-kicker">Trust and safety</p>
            <h2>Trust built in from day one.</h2>
          </div>
          <p>Every profile shows how far a coach has been verified, and young athletes always have a guardian in the loop.</p>
        </div>

        <Slider className="trust-grid" label="Verification levels">
          {verificationLevels.map(({ icon: Icon, step, title, copy }) => (
            <article className="trust-card" key={title}>
              <div className="feature-icon"><Icon size={22} /></div>
              <span className="trust-step">{step}</span>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </Slider>

        <Slider className="safeguard-row" label="Safeguards">
          {safeguards.map((item) => (
            <div key={item.title}>
              <strong><ShieldCheck size={16} aria-hidden="true" /> {item.title}</strong>
              <span>{item.text}</span>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [modalRole, setModalRole] = useState(null)
  const [activeFaq, setActiveFaq] = useState(0)
  const [shortlistOpen, setShortlistOpen] = useState(false)
  const shortlist = useShortlist()
  const { theme, toggle: toggleTheme } = useTheme()
  const savedCoaches = useMemo(() => coaches.filter((coach) => shortlist.ids.includes(coach.id)), [shortlist.ids])

  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined
    }
    const targets = document.querySelectorAll('main > section:not(.hero-section)')
    document.documentElement.classList.add('js-reveal')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0, rootMargin: '0px 0px -8% 0px' },
    )
    targets.forEach((target) => {
      target.classList.add('reveal')
      observer.observe(target)
    })
    return () => {
      observer.disconnect()
      document.documentElement.classList.remove('js-reveal')
      targets.forEach((target) => target.classList.remove('reveal', 'is-visible'))
    }
  }, [])

  const openModal = (role) => {
    setMenuOpen(false)
    setModalRole(role)
  }

  return (
    <div className="page-shell" id="top">
      <ScrollUI />
      <header className="site-header">
        <div className="container nav-row">
          <BrandMark />

          <nav className={`nav-links ${menuOpen ? 'open' : ''}`} aria-label="Main navigation">
            <a href="#platform" onClick={() => setMenuOpen(false)}>Platform</a>
            <a href="#coaches" onClick={() => setMenuOpen(false)}>Coaches</a>
            <a href="#trust" onClick={() => setMenuOpen(false)}>Safety</a>
            <a href="#faq" onClick={() => setMenuOpen(false)}>FAQ</a>
            <button className="secondary-button mobile-only" onClick={() => openModal('coach')}>
              Join waitlist
            </button>
          </nav>

          <div className="header-actions">
            <button
              className="icon-button theme-toggle"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              title={theme === 'dark' ? 'Light theme' : 'Dark theme'}
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button
              className="icon-button shortlist-button"
              onClick={() => setShortlistOpen(true)}
              aria-label={`Shortlist, ${savedCoaches.length} saved`}
            >
              <Heart size={20} />
              {savedCoaches.length ? <span className="shortlist-badge">{savedCoaches.length}</span> : null}
            </button>
            <button className="secondary-button desktop-only" onClick={() => openModal('coach')}>
              Join waitlist
            </button>
            <button className="icon-button menu-button" onClick={() => setMenuOpen((value) => !value)} aria-label="Toggle menu">
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      <main>
        <section className="hero-section">
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="section-kicker">EVO coaching marketplace</p>
              <h1>
                Elevate the way institutions <span>find and launch</span> coaching talent.
              </h1>
              <p className="hero-description">
                Connect schools, clubs and universities with qualified sports coaches — and give coaches a clear way to be
                found, vetted and booked.
              </p>

              <div className="hero-actions">
                <a className="primary-button" href="#coaches">
                  Find coaches <ArrowRight size={16} />
                </a>
                <button className="ghost-button" onClick={() => openModal('coach')}>
                  I&apos;m a coach <ArrowRight size={16} />
                </button>
              </div>

              <div className="hero-stats">
                <div>
                  <strong>Built for sport</strong>
                  <span>Designed around the needs of schools, clubs and universities</span>
                </div>
                <div>
                  <strong>Trusted coaches</strong>
                  <span>Clear profiles and credentials so you can hire with confidence</span>
                </div>
              </div>
            </div>

            <div className="hero-visual">
              <div className="hero-logo-card">
                <img src={logoImage} alt="EVO logo on black background" />
              </div>

              <div className="hero-mascot-card">
                <div className="glass-tag">
                  <Sparkles size={14} /> Meet EVO
                </div>
                <img src={mascot} alt="EVO coach" className="mascot-image" />
                <div className="mascot-caption">
                  <strong>Elevate. Velocity. Optimize.</strong>
                  <span>Connecting institutions with trusted sports coaches.</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="feature-section" id="platform">
          <div className="container">
            <div className="section-heading">
              <div>
                <p className="section-kicker">The platform</p>
                <h2>Everything you need to find the right fit.</h2>
              </div>
              <p>
                A simple way for institutions to discover trusted coaches, and for coaches to be seen by the people
                hiring.
              </p>
            </div>

            <Slider className="feature-grid" label="Platform features">
              {features.map(({ title, text, icon: Icon }) => (
                <article className="feature-card" key={title}>
                  <div className="feature-icon"><Icon size={22} /></div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </Slider>
          </div>
        </section>

        <RolesSection onJoin={openModal} />

        <CoachDirectory
          onEnquire={() => openModal('institution')}
          savedIds={shortlist.ids}
          onToggleSave={shortlist.toggle}
        />

        <TrustSection />

        <section className="split-section">
          <div className="container">
            <Slider className="split-grid" label="For institutions and coaches">
            <article className="split-card dark-card">
              <div className="section-kicker">For institutions</div>
              <h3>Find coaches you can trust.</h3>
              <p>
                Discover qualified coaches for your teams and programmes, with clear profiles and verified credentials.
              </p>
              <ul>
                <li><School size={16} /> Made for schools, clubs and universities</li>
                <li><ClipboardCheck size={16} /> Vetted, credentialed coaches</li>
                <li><CalendarClock size={16} /> Simple scheduling and booking</li>
              </ul>
              <button className="light-button" onClick={() => openModal('institution')}>
                Register institution <ArrowRight size={16} />
              </button>
            </article>

            <article className="split-card light-card">
              <div className="mascot-inline">
                <img src={mascot} alt="EVO coach" />
              </div>
              <div className="section-kicker">For coaches</div>
              <h3>Get discovered by the right institutions.</h3>
              <p>
                Build a professional profile, showcase your experience and connect with schools and clubs looking for your
                expertise.
              </p>
              <ul>
                <li><BookOpen size={16} /> Create a professional profile</li>
                <li><ShieldCheck size={16} /> Get verified</li>
                <li><MessageSquareText size={16} /> Connect directly with institutions</li>
              </ul>
              <button className="secondary-button" onClick={() => openModal('coach')}>
                Join as coach <ArrowRight size={16} />
              </button>
            </article>
            </Slider>
          </div>
        </section>

        <section className="roadmap-section">
          <div className="container">
            <div className="section-heading">
              <div>
                <p className="section-kicker">How it works</p>
                <h2>Getting started is simple.</h2>
              </div>
              <p>Three steps from sign-up to your first match.</p>
            </div>

            <Slider className="roadmap-grid" label="Steps">
              {roadmap.map((item) => (
                <article key={item.step} className="roadmap-card">
                  <span>{item.step}</span>
                  <h3>{item.title}</h3>
                  <p>{item.copy}</p>
                </article>
              ))}
            </Slider>
          </div>
        </section>

        <section className="faq-section" id="faq">
          <div className="container faq-grid">
            <div>
              <p className="section-kicker">FAQ</p>
              <h2>Questions you may have.</h2>
              <p className="faq-intro">Answers to common questions about EVO.</p>
            </div>

            <div className="faq-list">
              {faqs.map((item, index) => {
                const open = activeFaq === index
                return (
                  <article className={`faq-item ${open ? 'open' : ''}`} key={item.q}>
                    <button onClick={() => setActiveFaq(open ? -1 : index)}>
                      <span>{item.q}</span>
                      <ChevronDown size={18} />
                    </button>
                    {open ? <p>{item.a}</p> : null}
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        <section className="cta-section" id="join">
          <div className="container cta-card">
            <div>
              <p className="section-kicker">Get started</p>
              <h2>Join the EVO waitlist.</h2>
              <p>
                Whether you&apos;re a coach or an institution, secure your place and be first to know when we launch.
              </p>
            </div>
            <div className="cta-actions">
              <button className="primary-button" onClick={() => openModal('institution')}>
                Register your institution <ArrowRight size={16} />
              </button>
              <button className="secondary-button" onClick={() => openModal('coach')}>
                Join as a coach <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div>
            <BrandMark className="footer-brand" />
            <p>EVO connects institutions with trusted sports coaches. Elevate. Velocity. Optimize.</p>
          </div>
          <div className="footer-links">
            <a href="#platform">Platform</a>
            <a href="#coaches">Coaches</a>
            <a href="#trust">Safety</a>
            <a href="#faq">FAQ</a>
          </div>
        </div>
      </footer>

      {shortlistOpen ? (
        <ShortlistPanel
          saved={savedCoaches}
          onRemove={shortlist.toggle}
          onClose={() => setShortlistOpen(false)}
          onEnquire={() => {
            setShortlistOpen(false)
            openModal('institution')
          }}
        />
      ) : null}
      {modalRole ? <WaitlistModal initialRole={modalRole} onClose={() => setModalRole(null)} /> : null}
    </div>
  )
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
