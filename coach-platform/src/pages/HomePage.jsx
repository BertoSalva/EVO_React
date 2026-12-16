import React, { useEffect, useMemo, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
  ArrowRight,
  BookOpen,
  CalendarClock,
  ChevronDown,
  ClipboardCheck,
  MessageSquareText,
  School,
  ShieldCheck,
} from 'lucide-react'
import mascot from '@/assets/CoachesEvoBranded.png'
import logoImage from '@/assets/EvoLogo.jpeg'
import { ScrollUI } from '@/components/common/ScrollUI'
import { Slider } from '@/components/common/Slider'
import { ROUTES } from '@/config/routes'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { faqs, features, roadmap } from '@/data/homeContent'
import { AthleteProtectionSection } from '@/features/home/AthleteProtectionSection'
import { CoachDirectory } from '@/features/home/CoachDirectory'
import { InstitutionsCarousel } from '@/features/home/InstitutionsCarousel'
import { RolesSection } from '@/features/home/RolesSection'
import { SchoolsCarousel } from '@/features/home/SchoolsCarousel'
import { ShortlistPanel } from '@/features/home/ShortlistPanel'
import { TrustSection } from '@/features/home/TrustSection'
import { useCoachList } from '@/hooks/useCoachList'
import { useShortlist } from '@/hooks/useShortlist'

export function HomePage() {
  const [activeFaq, setActiveFaq] = useState(0)
  const [shortlistOpen, setShortlistOpen] = useState(false)
  const shortlist = useShortlist()
  const { coaches, sample } = useCoachList()
  const location = useLocation()
  const savedCoaches = useMemo(
    () => (coaches || []).filter((coach) => shortlist.ids.includes(coach.id)),
    [coaches, shortlist.ids],
  )

  useEffect(() => {
    if (!location.hash) return
    const target = document.getElementById(location.hash.slice(1))
    if (target) target.scrollIntoView()
  }, [location.hash])

  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined
    }
    const targets = document.querySelectorAll('main > section:not(.hero-section)')
    document.documentElement.classList.add('js-reveal')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0, rootMargin: '0px 0px -8% 0px' },
    )
    targets.forEach((target) => {
      target.classList.add('reveal')
      observer.observe(target)
    })
    return () => {
      observer.disconnect()
      document.documentElement.classList.remove('js-reveal')
      targets.forEach((target) => target.classList.remove('reveal', 'is-visible'))
    }
  }, [])

  return (
    <div className="page-shell" id="top">
      <ScrollUI />
      <SiteHeader shortlistCount={savedCoaches.length} onShortlist={() => setShortlistOpen(true)} />

      <main>
        <section className="hero-section">
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="section-kicker">Connecting potential</p>
              <h1>
                <span className="hero-keyword">Elevate</span> how you
                <span className="hero-headline-line">Find <span className="hero-keyword">Opportunities</span>,</span>
                <span className="hero-headline-line"><span className="hero-keyword">Recruit</span> Coaches,</span>
                <span className="hero-headline-line">Build <span className="hero-keyword">Connections</span></span>
              </h1>
              <p className="hero-description">
                Connect schools, clubs and universities with qualified sports coaches and healthcare practitioners, and give
                them a clear way to be found, vetted and booked.
              </p>

              <div className="hero-actions">
                <a className="primary-button" href="#coaches">
                  Find coaches <ArrowRight size={16} />
                </a>
                <Link className="ghost-button" to="/medical-institutions">
                  Explore healthcare providers <ArrowRight size={16} />
                </Link>
                <Link className="ghost-button" to="/register?type=coach">
                  I&apos;m a coach <ArrowRight size={16} />
                </Link>
              </div>

              <div className="hero-stats">
                <div>
                  <strong>Built for sport</strong>
                  <span>Designed around the needs of schools, clubs and universities</span>
                </div>
                <div>
                  <strong>Trusted coaches</strong>
                  <span>Clear profiles and credentials so you can hire with confidence</span>
                </div>
              </div>
            </div>

            <div className="hero-visual">
              <div className="hero-logo-card">
                <div className="hero-logo-mark">
                  <img src={logoImage} alt="EVO" />
                </div>
                <p className="hero-logo-tagline">
                  <span>Elevate</span>
                  <span className="hero-logo-separator" aria-hidden="true" />
                  <span>Vitality</span>
                  <span className="hero-logo-separator" aria-hidden="true" />
                  <span>Optimize</span>
                </p>
              </div>

              <div className="hero-mascot-card">
                <div className="glass-tag" aria-hidden="true">
                  Meet EVO
                </div>
                <Link
                  className="mascot-image-link"
                  to={ROUTES.coachGettingStarted}
                  aria-label="Learn how to join EVO as a coach"
                >
                  <img src={mascot} alt="EVO coach" className="mascot-image" />
                </Link>
                <div className="mascot-speech-bubble" aria-hidden="true">Click on me!</div>
              </div>
            </div>
          </div>
        </section>

        <InstitutionsCarousel />

        <AthleteProtectionSection />

        <section className="feature-section" id="platform">
          <div className="container">
            <div className="section-heading">
              <div>
                <p className="section-kicker">The platform</p>
                <h2><span className="heading-accent">Everything</span> you need to find the right fit.</h2>
              </div>
              <p>
                A simple way for institutions to discover trusted coaches, and for coaches to be seen by the people
                hiring.
              </p>
            </div>

            <Slider className="feature-grid" label="Platform features">
              {features.map(({ title, text, icon: Icon }) => (
                <article className="feature-card" key={title}>
                  <div className="feature-icon"><Icon size={22} /></div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </Slider>
          </div>
        </section>

        <RolesSection />

        <SchoolsCarousel />

        <CoachDirectory
          coaches={coaches}
          sample={sample}
          savedIds={shortlist.ids}
          onToggleSave={shortlist.toggle}
        />

        <TrustSection />

        <section className="split-section">
          <div className="container">
            <Slider className="split-grid" label="For institutions and coaches">
            <article className="split-card dark-card">
              <div className="section-kicker">For institutions</div>
              <h3>Find coaches you can trust.</h3>
              <p>
                Discover qualified coaches for your teams and programmes, with clear profiles and verified credentials.
              </p>
              <ul>
                <li><School size={16} /> Made for schools, clubs and universities</li>
                <li><ClipboardCheck size={16} /> Vetted, credentialed coaches</li>
                <li><CalendarClock size={16} /> Simple scheduling and booking</li>
              </ul>
              <Link className="light-button" to="/register?type=institution">
                Register institution <ArrowRight size={16} />
              </Link>
            </article>

            <article className="split-card light-card">
              <div className="mascot-inline">
                <Link
                  to={ROUTES.coachGettingStarted}
                  aria-label="Learn how to join EVO as a coach"
                >
                  <img src={mascot} alt="EVO coach" />
                </Link>
              </div>
              <div className="section-kicker">For coaches</div>
              <h3>Get discovered by the right institutions.</h3>
              <p>
                Build a professional profile, showcase your experience and connect with schools and clubs looking for your
                expertise.
              </p>
              <ul>
                <li><BookOpen size={16} /> Create a professional profile</li>
                <li><ShieldCheck size={16} /> Get verified</li>
                <li><MessageSquareText size={16} /> Connect directly with institutions</li>
              </ul>
              <Link className="secondary-button" to="/register?type=coach">
                Join as coach <ArrowRight size={16} />
              </Link>
            </article>
            </Slider>
          </div>
        </section>

        <section className="roadmap-section">
          <div className="container">
            <div className="section-heading">
              <div>
                <p className="section-kicker">How it works</p>
                <h2>Getting started is <span className="heading-accent">simple</span>.</h2>
              </div>
              <p>Three steps from sign-up to your first match.</p>
            </div>

            <Slider className="roadmap-grid" label="Steps">
              {roadmap.map((item) => (
                <article key={item.step} className="roadmap-card">
                  <span>{item.step}</span>
                  <h3>{item.title}</h3>
                  <p>{item.copy}</p>
                </article>
              ))}
            </Slider>
          </div>
        </section>

        <section className="faq-section" id="faq">
          <div className="container faq-grid">
            <div>
              <p className="section-kicker">FAQ</p>
              <h2><span className="heading-accent">Questions</span> you may have.</h2>
              <p className="faq-intro">Answers to common questions about EVO.</p>
            </div>

            <div className="faq-list">
              {faqs.map((item, index) => {
                const open = activeFaq === index
                return (
                  <article className={`faq-item ${open ? 'open' : ''}`} key={item.q}>
                    <button onClick={() => setActiveFaq(open ? -1 : index)}>
                      <span>{item.q}</span>
                      <ChevronDown size={18} />
                    </button>
                    {open ? <p>{item.a}</p> : null}
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        <section className="cta-section" id="join">
          <div className="container cta-card">
            <div>
              <p className="section-kicker">Get started</p>
              <h2>Join EVO today.</h2>
              <p>
                Whether you&apos;re a coach or an institution, create your free account and get started.
              </p>
            </div>
            <div className="cta-actions">
              <Link className="secondary-button" to="/register?type=institution">
                Register your institution <ArrowRight size={16} />
              </Link>
              <Link className="secondary-button" to="/register?type=coach">
                Join as a coach <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />

      {shortlistOpen ? (
        <ShortlistPanel
          saved={savedCoaches}
          onRemove={shortlist.toggle}
          onClose={() => setShortlistOpen(false)}
        />
      ) : null}
    </div>
  )
}
