import React from 'react'
import parktownSchoolLogo from '@/assets/parktown-boys-crest-only.png'
import kingEdwardSchoolLogo from '@/assets/king-edward-vii-preparatory-school-logo-hd.png'

const logos = [
  { name: "Parktown Boys' High School", src: parktownSchoolLogo },
  { name: 'King Edward VII Preparatory School', src: kingEdwardSchoolLogo },
]

export function SchoolsCarousel() {
  const row = Array.from({ length: Math.max(1, Math.ceil(20 / logos.length)) * logos.length }, (_, i) => logos[i % logos.length])

  return (
    <section className="institutions-strip schools-strip" aria-label="Evo Schools">
      <div className="container">
        <p className="section-kicker">Our schools</p>
        <h2>Evo Schools</h2>
      </div>
      <div className="logo-marquee">
        <ul className="logo-track">
          {[...row, ...row].map((logo, i) => (
            <li
              key={`${logo.name}-${i}`}
              aria-hidden={i >= row.length}
              className={
                /parktown/i.test(logo.name)
                  ? 'parktown-badge-logo'
                  : /king edward/i.test(logo.name)
                    ? 'school-badge-logo'
                    : undefined
              }
            >
              {logo.darkSrc ? (
                <>
                  <img className="parktown-logo-light" src={logo.src} alt={i < row.length ? logo.name : ''} title={logo.name} loading="lazy" />
                  <img className="parktown-logo-dark" src={logo.darkSrc} alt={i < row.length ? logo.name : ''} title={logo.name} loading="lazy" />
                </>
              ) : (
                <img src={logo.src} alt={i < row.length ? logo.name : ''} title={logo.name} loading="lazy" />
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
