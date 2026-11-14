import React from 'react'
import { PageShell } from '@/components/layout/PageShell'

export function AuthCard({ kicker, title, intro, children, footer }) {
  return (
    <PageShell>
      <section className="auth-section">
        <div className="auth-card">
          <p className="section-kicker">{kicker}</p>
          <h1>{title}</h1>
          {intro ? <p className="auth-intro">{intro}</p> : null}
          {children}
          {footer ? <div className="auth-footer">{footer}</div> : null}
        </div>
      </section>
    </PageShell>
  )
}
