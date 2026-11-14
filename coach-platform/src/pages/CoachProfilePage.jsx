import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Award, BadgeCheck, MapPin, Star } from 'lucide-react'
import { Notice } from '@/components/common/Notice'
import { PageShell } from '@/components/layout/PageShell'
import { useAuth } from '@/context/AuthContext'
import { coachDirectoryService } from '@/services/coachService'
import { formatDate, formatMoney, getInitials } from '@/utils/format'

export function CoachProfilePage() {
  const { id } = useParams()
  const { user } = useAuth()
  const [coach, setCoach] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    setCoach(null)
    setError('')
    coachDirectoryService.get(id)
      .then(setCoach)
      .catch((err) => setError(err.status === 404 ? 'This coach is not listed.' : err.message))
  }, [id])

  return (
    <PageShell>
      <section className="dash-section">
        <div className="container dash-container narrow">
          <Link className="link-button back-link" to="/#coaches"><ArrowLeft size={14} /> All coaches</Link>
          {error ? <Notice>{error}</Notice> : null}
          {!coach && !error ? <p className="empty-note">Loading…</p> : null}

          {coach ? (
            <>
              <section className="panel">
                <div className="profile-head">
                  <div className="coach-avatar coach-avatar-initials" aria-hidden="true">{getInitials(coach.displayName)}</div>
                  <div>
                    <h1>{coach.displayName}</h1>
                    {coach.headline ? <p className="empty-note">{coach.headline}</p> : null}
                    <p className="coach-meta">
                      <MapPin size={14} aria-hidden="true" /> {[coach.city, coach.province].filter(Boolean).join(', ') || 'Location not given'}
                    </p>
                  </div>
                </div>

                <ul className="coach-quals profile-facts">
                  <li><BadgeCheck size={14} aria-hidden="true" /> Screened by EVO{coach.verifiedAt ? ` on ${formatDate(coach.verifiedAt)}` : ''}</li>
                  <li><Award size={14} aria-hidden="true" /> {coach.yearsExperience} years of experience</li>
                  <li><Star size={14} aria-hidden="true" /> {coach.ratingCount ? `${coach.ratingAverage.toFixed(1)} from ${coach.ratingCount} reviews` : 'No reviews yet'}</li>
                  <li>{formatMoney(coach.hourlyRate)} per hour</li>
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
