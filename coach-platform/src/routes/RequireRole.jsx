import React from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { homeFor, ROUTES } from '@/config/routes'
import { useAuth } from '@/context/AuthContext'

export function RequireRole({ role, children }) {
  const { user, loading } = useAuth()
  const location = useLocation()

  if (loading) return <div className="page-loading">Loading…</div>
  if (!user) return <Navigate to={ROUTES.login} replace state={{ from: location.pathname }} />
  if (role && user.role !== role) return <Navigate to={homeFor(user.role)} replace />
  return children
}
