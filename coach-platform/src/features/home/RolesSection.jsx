import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, BadgeCheck, Building2 } from 'lucide-react'
import { ROUTES } from '@/config/routes'
import { roles } from '@/data/homeContent'

export function RolesSection() {
  const [activeRole, setActiveRole] = useState(roles[0].id)
  const current = roles.find((item) => item.id === activeRole) || roles[0]

  return (
    <section className="roles-section" id="roles">
      <div className="container">
        <div className="section-heading">
          <div>
            <p className="section-kicker">Who it&apos;s for</p>
            <h2><span className="heading-accent">One platform</span>, every side of coaching.</h2>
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
              <div className="role-actions">
                {current.id === 'institution' ? (
                  <Link className="secondary-button" to={ROUTES.institutions}>
                    <Building2 size={16} aria-hidden="true" /> Explore institutions
                  </Link>
                ) : null}
                {current.id === 'coach' ? (
                  <a className="secondary-button" href="#coaches">
                    <Building2 size={16} aria-hidden="true" /> Explore coaches
                  </a>
                ) : null}
                {current.id === 'medical' ? (
                  <Link className="secondary-button" to={ROUTES.medicalInstitutions}>
                    <Building2 size={16} aria-hidden="true" /> Explore healthcare providers
                  </Link>
                ) : null}
                {current.id === 'family' ? (
                  <>
                    <a className="secondary-button" href="#coaches">
                      <Building2 size={16} aria-hidden="true" /> Explore coaches
                    </a>
                    <Link className="secondary-button" to={ROUTES.institutions}>
                      <Building2 size={16} aria-hidden="true" /> Explore institutions
                    </Link>
                    <Link className="secondary-button" to={ROUTES.medicalInstitutions}>
                      <Building2 size={16} aria-hidden="true" /> Explore healthcare providers
                    </Link>
                  </>
                ) : null}
              </div>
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
        </div>
      </div>
    </section>
  )
}
