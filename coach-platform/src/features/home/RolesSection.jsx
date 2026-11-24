import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, BadgeCheck, Building2 } from 'lucide-react'
import { roles } from '@/data/homeContent'
import { clientService } from '@/services/clientService'

export function RolesSection() {
  const [activeRole, setActiveRole] = useState(roles[0].id)
  const [institutions, setInstitutions] = useState([])
  const current = roles.find((item) => item.id === activeRole) || roles[0]

  useEffect(() => {
    let active = true
    clientService.listInstitutions().then((list) => active && setInstitutions(Array.isArray(list) ? list : [])).catch(() => {})
    return () => { active = false }
  }, [])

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
              {current.id === 'institution' && institutions.length ? (
                <>
                  <p className="institution-heading">Our institutions</p>
                  <div className="institution-chips" aria-label="Institutions on EVO">
                    {institutions.map((i) => (
                      <span key={i.name}>
                        <Building2 size={14} aria-hidden="true" />
                        {i.city ? `${i.name} · ${i.city}` : i.name}
                      </span>
                    ))}
                  </div>
                </>
              ) : null}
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
