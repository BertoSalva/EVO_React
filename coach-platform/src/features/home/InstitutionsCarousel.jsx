import React from 'react'
import snugfitNetworkLogo from '@/assets/snugfit-network-logo.png'
import performanceBrandsLogo from '@/assets/performance-brands-logo.png'
import performanceBrandsLogoDark from '@/assets/performance-brands-logo-dark.png'
import fitproNetworkLogo from '@/assets/fitpro-network-logo.png'
import fitproNetworkLogoDark from '@/assets/fitpro-network-logo-dark.png'

const logos = [
  { name: 'Snugfit Mouth Guards', src: snugfitNetworkLogo },
  { name: 'Performance Brands', src: performanceBrandsLogo, darkSrc: performanceBrandsLogoDark },
  { name: 'FitPro Fitness Education', src: fitproNetworkLogo, darkSrc: fitproNetworkLogoDark },
]

export function InstitutionsCarousel() {
  // Repeat the logos so one half of the track always spans the full width.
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
              className={
                /snugfit/i.test(l.name)
                  ? 'snugfit-brand-logo'
                  : /performance brands/i.test(l.name)
                    ? 'performance-brands-logo'
                    : /fitpro/i.test(l.name)
                      ? 'fitpro-brand-logo'
                      : undefined
              }
            >
              {l.darkSrc ? (
                <>
                  <img className="parktown-logo-light" src={l.src} alt={i < row.length ? l.name : ''} title={l.name} loading="lazy" />
                  <img className="parktown-logo-dark" src={l.darkSrc} alt={i < row.length ? l.name : ''} title={l.name} loading="lazy" />
                </>
              ) : (
                <img src={l.src} alt={i < row.length ? l.name : ''} title={l.name} loading="lazy" />
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
