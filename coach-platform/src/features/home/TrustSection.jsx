import React from 'react'
import { ShieldCheck } from 'lucide-react'
import { Slider } from '@/components/common/Slider'
import { safeguards, verificationLevels } from '@/data/homeContent'

export function TrustSection() {
  return (
    <section className="trust-section" id="trust">
      <div className="container">
        <div className="section-heading">
          <div>
            <p className="section-kicker">Trust and safety</p>
            <h2>Trust built in from <span className="heading-accent">day one</span>.</h2>
          </div>
          <p>Every profile shows how far a coach has been verified, and young athletes always have a guardian in the loop.</p>
        </div>

        <Slider className="trust-grid" label="Verification levels">
          {verificationLevels.map(({ icon: Icon, step, title, copy }) => (
            <article className="trust-card" key={title}>
              <div className="feature-icon"><Icon size={22} /></div>
              <span className="trust-step">{step}</span>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </Slider>

        <Slider className="safeguard-row" label="Safeguards">
          {safeguards.map((item) => (
            <div key={item.title}>
              <strong><ShieldCheck size={16} aria-hidden="true" /> {item.title}</strong>
              <span>{item.text}</span>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  )
}
