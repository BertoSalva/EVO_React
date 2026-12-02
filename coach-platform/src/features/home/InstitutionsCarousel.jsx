import React, { useEffect, useState } from 'react'
import { clientService, institutionLogoUrl } from '@/services/clientService'
import { medicalDirectoryService, medicalLogoUrl } from '@/services/medicalService'

// Institutions (client and medical) that have uploaded a logo, de-duplicated by name.
async function loadLogos() {
  const [clients, medical] = await Promise.all([
    clientService.listInstitutions().catch(() => []),
    medicalDirectoryService.list('').catch(() => []),
  ])
  const byName = new Map()
  const add = (name, src) => {
    const key = name?.trim().toLowerCase()
    if (key && src && !byName.has(key)) byName.set(key, { name: name.trim(), src })
  }
  ;(Array.isArray(clients) ? clients : []).forEach((c) => add(c.name, institutionLogoUrl(c.id, c.logoKey)))
  ;(Array.isArray(medical) ? medical : []).forEach((p) =>
    add(p.institution, medicalLogoUrl(p.profileId, p.logoKey)),
  )
  return [...byName.values()]
}

export function InstitutionsCarousel() {
  const [logos, setLogos] = useState([])

  useEffect(() => {
    loadLogos().then(setLogos).catch(() => setLogos([]))
  }, [])

  if (!logos.length) return null

  // Repeat the logos so one half of the track always spans the full width, even for a single institution.
  const row = Array.from({ length: Math.max(1, Math.ceil(20 / logos.length)) * logos.length }, (_, i) => logos[i % logos.length])

  return (
    <section className="institutions-strip" aria-label="Institutions on EVO">
      <div className="container">
        <p className="section-kicker">EVO Network</p>
        <h2>Institutions on EVO</h2>
      </div>
      <div className="logo-marquee">
        <ul className="logo-track">
          {[...row, ...row].map((l, i) => (
            <li
              key={`${l.name}-${i}`}
              aria-hidden={i >= row.length}
              className={/parktown/i.test(l.name) ? 'parktown-badge-logo' : undefined}
            >
              <img src={l.src} alt={i < row.length ? l.name : ''} title={l.name} loading="lazy" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
