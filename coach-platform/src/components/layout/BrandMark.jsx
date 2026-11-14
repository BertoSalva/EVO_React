import React from 'react'
import { Link } from 'react-router-dom'
import logoImage from '@/assets/evo-logo.png'
import { ROUTES } from '@/config/routes'

export function BrandMark({ className = '' }) {
  return (
    <Link to={ROUTES.home} className={`brand-mark ${className}`.trim()} aria-label="EVO home">
      <img src={logoImage} alt="EVO logo" />
    </Link>
  )
}
