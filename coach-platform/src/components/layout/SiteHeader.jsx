import React, { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Heart, Menu, X } from 'lucide-react'
import { homeFor, registerRoute, ROUTES } from '@/config/routes'
import { useAuth } from '@/context/AuthContext'
import { BrandMark } from './BrandMark'

const SECTION_LINKS = [
  { hash: '#platform', label: 'Platform' },
  { to: ROUTES.coachesDirectory, label: 'Coaches' },
  { to: ROUTES.institutions, label: 'Institutions' },
  { to: ROUTES.medicalDirectory, label: 'Healthcare' },
  { hash: '#trust', label: 'Safety' },
  { hash: '#faq', label: 'FAQ' },
]

const DASHBOARD_LABELS = { Admin: 'Admin', Coach: 'My profile', Client: 'My account', Medical: 'Healthcare team' }

export function SiteHeader({ shortlistCount = 0, onShortlist }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const { user, logout } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const prefix = location.pathname === ROUTES.home ? '' : '/'
  const close = () => setMenuOpen(false)

  const signOut = () => {
    close()
    logout()
    navigate(ROUTES.home)
  }

  const dashboardLabel = DASHBOARD_LABELS[user?.role] || 'My account'

  return (
    <header className="site-header">
      <div className="container nav-row">
        <BrandMark />

        <nav className={`nav-links ${menuOpen ? 'open' : ''}`} aria-label="Main navigation">
          {SECTION_LINKS.map(({ hash, label, to }) => (
            to
              ? <Link key={to} to={to} onClick={close}>{label}</Link>
              : <a key={hash} href={`${prefix}${hash}`} onClick={close}>{label}</a>
          ))}
        </nav>

        <div className="header-actions">
          {onShortlist ? (
            <button className="icon-button shortlist-button" onClick={onShortlist} aria-label={`Shortlist, ${shortlistCount} saved`}>
              <Heart size={20} />
              {shortlistCount ? <span className="shortlist-badge">{shortlistCount}</span> : null}
            </button>
          ) : null}
          {user ? (
            <>
              <Link className="secondary-button desktop-only" to={homeFor(user.role)}>{dashboardLabel}</Link>
              <button className="ghost-button desktop-only" type="button" onClick={signOut}>Sign out</button>
            </>
          ) : (
            <>
              <Link className="secondary-button desktop-only" to={ROUTES.login}>Sign in</Link>
              <Link className="primary-button desktop-only" to={registerRoute('coach')}>Join as a coach</Link>
            </>
          )}
          <button className="icon-button menu-button" onClick={() => setMenuOpen((value) => !value)} aria-label="Toggle menu">
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  )
}
