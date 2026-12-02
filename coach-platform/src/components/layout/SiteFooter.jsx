import React from 'react'
import { BrandMark } from './BrandMark'

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <BrandMark className="footer-brand" />
          <p>EVO connects institutions with trusted sports coaches. Elevate. Vitality. Optimize.</p>
        </div>
        <div className="footer-links">
          <a href="/#platform">Platform</a>
          <a href="/#coaches">Coaches</a>
          <a href="/#trust">Safety</a>
          <a href="/#faq">FAQ</a>
        </div>
      </div>
    </footer>
  )
}
