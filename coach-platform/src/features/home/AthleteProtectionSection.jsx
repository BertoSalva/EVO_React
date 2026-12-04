import React from 'react'
import { ArrowRight, Compass, QrCode } from 'lucide-react'
import athleteImage from '@/assets/snugfit-athlete.png'
import guardsImage from '@/assets/snugfit-guards.png'
import snugfitMark from '@/assets/snugfit-mark.png'
import africanNatureLogo from '@/assets/performance-brand-african-nature.png'
import capeStormLogo from '@/assets/performance-brand-capestorm.png'
import firstAscentLogo from '@/assets/performance-brand-first-ascent.png'
import fitproLogo from '@/assets/fitpro-network-logo.png'
import fitproLogoDark from '@/assets/fitpro-network-logo-dark.png'
import fitproCoursesVisual from '@/assets/fitpro-courses-visual.png'
import fitproKettlebellsWatermark from '@/assets/fitpro-kettlebells-watermark.png'
import fitproPartnerBalderstone from '@/assets/fitpro-partner-balderstone.png'
import fitproPartnerCurves from '@/assets/fitpro-partner-curves.png'
import fitproPartnerDamaria from '@/assets/fitpro-partner-damaria.png'
import fitproPartnerExerciseIsMedicine from '@/assets/fitpro-partner-exercise-is-medicine.png'
import fitproPartnerF45 from '@/assets/fitpro-partner-f45.png'
import fitproPartnerFitsa from '@/assets/fitpro-partner-fitsa.png'
import fitproPartnerInsideActive from '@/assets/fitpro-partner-inside-active.png'
import fitproPartnerMooveMotion from '@/assets/fitpro-partner-moove-motion.png'
import fitproPartnerPga from '@/assets/fitpro-partner-pga.png'
import fitproPartnerPlanetFitness from '@/assets/fitpro-partner-planet-fitness.png'
import fitproPartnerPowerPlate from '@/assets/fitpro-partner-power-plate.png'
import fitproPartnerQuestAfrica from '@/assets/fitpro-partner-quest-africa.png'
import fitproPartnerReboundSa from '@/assets/fitpro-partner-rebound-sa.png'
import fitproPartnerTechnogym from '@/assets/fitpro-partner-technogym.png'
import fitproPartnerVirginActive from '@/assets/fitpro-partner-virgin-active.png'
import fitproPartnerViva from '@/assets/fitpro-partner-viva.png'
import gilbertNetballLogo from '@/assets/performance-brand-gilbert-netball.png'
import gilbertRugbyLogo from '@/assets/performance-brand-gilbert-rugby.png'
import grayNicollsLogo from '@/assets/performance-brand-gray-nicolls.png'
import graysHockeyLogo from '@/assets/performance-brand-grays-hockey.png'
import oproLogo from '@/assets/performance-brand-opro.png'
import otgActiveLogo from '@/assets/performance-brand-otg-active.png'
import performanceBrandsLogo from '@/assets/performance-brands-logo.png'
import performanceBrandsLogoDark from '@/assets/performance-brands-logo-dark.png'
import performanceBrandsWatermark from '@/assets/performance-brands-watermark.png'
import princeLogo from '@/assets/performance-brand-prince.png'
import secondSkinsLogo from '@/assets/performance-brand-second-skins.png'
import speedoLogo from '@/assets/performance-brand-speedo.png'

const performanceBrandLogos = [
  { name: 'First Ascent', src: firstAscentLogo },
  { name: 'Capestorm', src: capeStormLogo },
  { name: 'African Nature', src: africanNatureLogo },
  { name: 'OTG Active', src: otgActiveLogo },
  { name: 'Speedo', src: speedoLogo },
  { name: 'OPRO', src: oproLogo },
  { name: 'Second Skins', src: secondSkinsLogo },
  { name: 'Gray Nicolls', src: grayNicollsLogo },
  { name: 'Gilbert Rugby', src: gilbertRugbyLogo },
  { name: 'Gilbert Netball', src: gilbertNetballLogo },
  { name: 'Grays Hockey', src: graysHockeyLogo },
  { name: 'Prince', src: princeLogo },
]

const fitproPartnerLogos = [
  { name: 'Virgin Active', src: fitproPartnerVirginActive },
  { name: 'Quest Africa', src: fitproPartnerQuestAfrica },
  { name: 'Power Plate', src: fitproPartnerPowerPlate },
  { name: 'Rebound SA', src: fitproPartnerReboundSa },
  { name: 'Exercise is Medicine South Africa', src: fitproPartnerExerciseIsMedicine, className: 'fitpro-partner-exercise-medicine' },
  { name: 'Planet Fitness', src: fitproPartnerPlanetFitness },
  { name: 'PGA South Africa', src: fitproPartnerPga, className: 'fitpro-partner-pga' },
  { name: 'Balderstone Sports Institute', src: fitproPartnerBalderstone },
  { name: 'InSide Active', src: fitproPartnerInsideActive, className: 'fitpro-partner-inside-active' },
  { name: 'Curves', src: fitproPartnerCurves },
  { name: 'Fit SA', src: fitproPartnerFitsa, className: 'fitpro-partner-fit-sa' },
  { name: 'F45 Training', src: fitproPartnerF45 },
  { name: 'Technogym', src: fitproPartnerTechnogym },
  { name: 'Moove Motion Fitness Club', src: fitproPartnerMooveMotion },
  { name: 'Viva Gym', src: fitproPartnerViva },
  { name: 'Damaria Consulting', src: fitproPartnerDamaria },
]

export function AthleteProtectionSection() {
  return (
    <section className="athlete-protection-section" aria-labelledby="athlete-protection-title">
      <div className="container athlete-protection-grid">
        <article className="snugfit-card">
          <div className="snugfit-copy">
            <div className="snugfit-brand">
              <img src={snugfitMark} alt="Snugfit Mouth Guards logo" />
              <div>
                <strong>EVO Network</strong>
                <span>Snugfit Mouth Guards</span>
              </div>
            </div>

            <p className="snugfit-eyebrow">Protect your smile</p>
            <h2 id="athlete-protection-title">
              Protection, comfort, <span>your colours &amp; crest.</span>
            </h2>
            <p className="snugfit-description">
              Every guard is made from the athlete&apos;s own dental impression by technicians with more than 30 years&apos;
              experience. Never boil-and-bite.
            </p>
            <p className="snugfit-booking-copy">
              EVO has partnered with Snugfit Mouth Guards, so registered schools, clubs and universities can book an
              on-site impression day in a few clicks.
            </p>

            <img
              className="snugfit-guards"
              src={guardsImage}
              alt="Custom mouth guards in different school colours, each with a school crest"
              loading="lazy"
            />

            <div className="snugfit-actions">
              <a className="snugfit-booking-button" href="https://snugfitmouthguards.co.za/bookings?ref=EVO">
                Book a fitting <ArrowRight size={16} aria-hidden="true" />
              </a>
              <a className="snugfit-about-button" href="https://snugfitmouthguards.co.za/evo">
                About the partnership
              </a>
            </div>

            <p className="snugfit-note">
              <QrCode size={16} aria-hidden="true" />
              <span>ICE onQ emergency QR code on every standard guard</span>
            </p>
          </div>

          <div className="snugfit-athlete">
            <img
              src={athleteImage}
              alt="Athlete wearing protective headgear and a custom mouth guard"
              loading="lazy"
            />
          </div>
        </article>

        <article className="snugfit-card fitpro-card" aria-labelledby="fitpro-card-title">
          <div className="snugfit-copy">
            <div className="snugfit-brand fitpro-brand">
              <img className="fitpro-logo-light" src={fitproLogo} alt="FITPRO" />
              <img className="fitpro-logo-dark" src={fitproLogoDark} alt="" aria-hidden="true" />
              <div>
                <strong>EVO Network</strong>
                <span>Institute of Fitness Professionals</span>
              </div>
            </div>

            <p className="snugfit-eyebrow">Accredited fitness education</p>
            <h2 id="fitpro-card-title">
              Fast-track your <span>fitness career.</span>
            </h2>
            <p className="snugfit-description">
              FITPRO offers full-time, part-time and online fitness certifications, plus workshops to help you take
              the next step in the fitness industry.
            </p>

            <div className="fitpro-study-options" aria-label="Study options">
              <span>Full-time</span>
              <span>Part-time</span>
              <span>Online</span>
              <span>Workshops</span>
            </div>

            <div className="snugfit-actions">
              <a
                className="snugfit-booking-button"
                href="https://fitpro.co.za/"
                target="_blank"
                rel="noreferrer"
              >
                Explore certifications <ArrowRight size={16} aria-hidden="true" />
              </a>
              <a
                className="snugfit-about-button"
                href="https://fitpro.co.za/fitpro-leading-the-way/"
                target="_blank"
                rel="noreferrer"
              >
                About the partnership
              </a>
            </div>
          </div>

          <div className="fitpro-kettlebell-watermark" aria-hidden="true">
            <img src={fitproKettlebellsWatermark} alt="" loading="lazy" />
          </div>

          <div className="performance-brands-marquee fitpro-partners-marquee">
            <div className="performance-brands-track">
              {[0, 1].map((group) => (
                <ul
                  className="performance-brands-set fitpro-partners-set"
                  aria-label={group === 0 ? 'FITPRO partner logos' : undefined}
                  aria-hidden={group > 0}
                  key={group}
                >
                  {fitproPartnerLogos.map((partner) => (
                    <li className={partner.className} key={partner.name}>
                      <img src={partner.src} alt={group === 0 ? partner.name : ''} loading="lazy" />
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>

          <div className="fitpro-course-visual" aria-hidden="true">
            <img src={fitproCoursesVisual} alt="" loading="lazy" />
          </div>
        </article>

        <article className="snugfit-card performance-brands-card">
          <div className="snugfit-copy">
            <div className="performance-brands-intro">
              <div className="snugfit-brand performance-brands-brand">
                <img
                  className="performance-brands-logo-light"
                  src={performanceBrandsLogo}
                  alt="Performance Brands"
                />
                <img
                  className="performance-brands-logo-dark"
                  src={performanceBrandsLogoDark}
                  alt=""
                  aria-hidden="true"
                />
                <div>
                  <strong>EVO Network</strong>
                  <span>Outdoor, active &amp; sports brands</span>
                </div>
              </div>

              <p className="snugfit-eyebrow">Gear built to go further</p>
              <h2 id="performance-brands-title">
                Technical gear. <span>Made for more.</span>
              </h2>
              <p className="snugfit-description">
                Performance Brands designs, sources and develops products for outdoor and active markets, with a
                focus on technical performance.
              </p>
              <p className="snugfit-booking-copy">
                From independently managed brands to warehousing, distribution and omnichannel sales, its platform
                connects specialist gear with a wide range of consumers.
              </p>

              <div className="snugfit-actions">
                <a className="snugfit-booking-button" href="https://www.performancebrands.co.za/">
                  Explore our brands <ArrowRight size={16} aria-hidden="true" />
                </a>
                <a className="snugfit-about-button" href="https://www.performancebrands.co.za/explore/discover/about-us">
                  About the partnership
                </a>
              </div>

              <p className="snugfit-note">
                <Compass size={16} aria-hidden="true" />
                <span>Outdoor, active and sports brands, brought together on one platform</span>
              </p>
            </div>

            <aside className="performance-brands-editorial" aria-label="Performance Brands innovation">
              <div className="performance-brands-innovation-mark">INNOVATION</div>
              <h3>Made in Cape Town</h3>
              <p className="performance-brands-editorial-intro">Research · Design · Development</p>
              <div className="performance-brands-signals">
                <span>NUEVA × LUXOR</span>
                <span>POLYGIENE® · FRESHER FOR LONGER</span>
              </div>
            </aside>

            <div className="performance-brands-marquee">
              <div className="performance-brands-track">
                {[0, 1].map((group) => (
                  <ul
                    className="performance-brands-set"
                    aria-label={group === 0 ? 'Performance Brands logos' : undefined}
                    aria-hidden={group > 0}
                    key={group}
                  >
                    {performanceBrandLogos.map((brand) => (
                      <li key={brand.name}>
                        <img src={brand.src} alt={group === 0 ? brand.name : ''} loading="lazy" />
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            </div>
          </div>

          <div className="performance-brands-watermark" aria-hidden="true">
            <img src={performanceBrandsWatermark} alt="" loading="lazy" />
          </div>
        </article>

      </div>
    </section>
  )
}
