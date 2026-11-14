import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, BadgeCheck, FileCheck, Fingerprint, MapPin, Users } from 'lucide-react'
import { previewDays, roles } from '@/data/homeContent'

export function RolesSection() {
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
                <Link className="primary-button" to={`/register?type=${current.role}`}>
                  {current.cta} <ArrowRight size={16} />
                </Link>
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
              <li><Users size={14} aria-hidden="true" /> References checked</li>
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
