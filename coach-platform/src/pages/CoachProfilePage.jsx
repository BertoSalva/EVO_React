import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Award, MapPin, Star, X } from 'lucide-react'
import { Notice } from '@/components/common/Notice'
import { PageShell } from '@/components/layout/PageShell'
import { useAuth } from '@/context/AuthContext'
import { coachDirectoryService, coachPhotoUrl } from '@/services/coachService'
import { formatDate } from '@/utils/format'
import { CoachAvatar } from '@/components/common/CoachAvatar'

export function CoachProfilePage() {
  const { id } = useParams()
  const { user } = useAuth()
  const [coach, setCoach] = useState(null)
  const [error, setError] = useState('')
  const [photoExpanded, setPhotoExpanded] = useState(false)

  useEffect(() => {
    setCoach(null)
    setError('')
    setPhotoExpanded(false)
    coachDirectoryService.get(id)
      .then(setCoach)
      .catch((err) => setError(err.status === 404 ? 'This coach is not listed.' : err.message))
  }, [id])

  useEffect(() => {
    if (!photoExpanded) return undefined

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setPhotoExpanded(false)
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', closeOnEscape)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', closeOnEscape)
    }
  }, [photoExpanded])

  return (
    <PageShell>
      <section className="dash-section">
        <div className="container dash-container narrow">
          <Link className="link-button back-link" to="/#coaches"><ArrowLeft size={14} /> All coaches</Link>
          {error ? <Notice>{error}</Notice> : null}
          {!coach && !error ? <p className="empty-note">Loading…</p> : null}

          {coach ? (
            <>
              {photoExpanded && coach.photoKey ? (
                <div
                  className="photo-modal-overlay"
                  onMouseDown={(event) => event.target === event.currentTarget && setPhotoExpanded(false)}
                >
                  <div className="photo-modal" role="dialog" aria-modal="true" aria-label={`Photo of ${coach.displayName}`}>
                    <button
                      type="button"
                      className="icon-button close-button"
                      onClick={() => setPhotoExpanded(false)}
                      aria-label="Close expanded photo"
                    >
                      <X size={20} />
                    </button>
                    <img
                      src={coachPhotoUrl(coach.id, coach.photoKey)}
                      alt={coach.displayName}
                    />
                  </div>
                </div>
              ) : null}
              <section className="panel">
                <div className="profile-head">
                  {coach.photoKey ? (
                    <button
                      type="button"
                      className="profile-photo-button"
                      onClick={() => setPhotoExpanded(true)}
                      aria-label={`Expand photo of ${coach.displayName}`}
                    >
                      <CoachAvatar photo={coachPhotoUrl(coach.id, coach.photoKey)} name={coach.displayName} />
                    </button>
                  ) : (
                    <CoachAvatar name={coach.displayName} />
                  )}
                  <div>
                    <h1>{coach.displayName}</h1>
                    {coach.headline ? <p className="empty-note">{coach.headline}</p> : null}
                    <p className="coach-meta">
                      <MapPin size={14} aria-hidden="true" /> {[coach.city, coach.province].filter(Boolean).join(', ') || 'Location not given'}
                    </p>
                  </div>
                </div>

                <ul className="coach-quals profile-facts">
                  <li><Award size={14} aria-hidden="true" /> {coach.yearsExperience} years of experience</li>
                  <li><Star size={14} aria-hidden="true" /> {coach.ratingCount ? `${coach.ratingAverage.toFixed(1)} from ${coach.ratingCount} reviews` : 'No reviews yet'}</li>
                </ul>

                {coach.sports?.length ? (
                  <div className="preview-chips">
                    {coach.sports.map((s) => (
                      <span key={s.sportName}>{s.level ? `${s.sportName} · ${s.level}` : s.sportName}</span>
                    ))}
                  </div>
                ) : null}

                {coach.bio ? <p className="profile-bio">{coach.bio}</p> : null}

                <div className="submit-bar flat">
                  <div>
                    <strong>Interested in this coach?</strong>
                    <span>{user ? 'Online booking opens soon. We will let you know.' : 'Create a free account to get in touch when booking opens.'}</span>
                  </div>
                  {!user ? <Link className="primary-button" to="/register?type=institution">Create an account</Link> : null}
                </div>
              </section>

              <section className="panel">
                <header className="panel-head">
                  <div>
                    <h2>Reviews</h2>
                  </div>
                </header>
                {coach.reviews?.length ? (
                  <ul className="item-list">
                    {coach.reviews.map((r) => (
                      <li key={r.id} className="stacked">
                        <div className="item-main">
                          <strong>{r.rating}/5 · {r.reviewerName}</strong>
                          <span>{r.comment || 'No comment'} · {formatDate(r.createdAt)}</span>
                          {r.coachReply ? <span className="item-note">Coach reply: {r.coachReply}</span> : null}
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="empty-note">No reviews yet.</p>
                )}
              </section>
            </>
          ) : null}
        </div>
      </section>
    </PageShell>
  )
}
