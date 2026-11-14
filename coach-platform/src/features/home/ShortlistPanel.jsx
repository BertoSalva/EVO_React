import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, X } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { getInitials } from '@/utils/format'

export function ShortlistPanel({ saved, onRemove, onClose }) {
  const { user } = useAuth()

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
            {user ? null : (
              <Link className="primary-button full-width" to="/register?type=institution" onClick={onClose}>
                Create an account to get in touch <ArrowRight size={16} />
              </Link>
            )}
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
