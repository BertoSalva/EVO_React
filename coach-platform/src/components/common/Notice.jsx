import React from 'react'

export function Notice({ kind = 'error', children }) {
  if (!children) return null
  return (
    <div className={kind === 'error' ? 'form-error' : 'form-ok'} role={kind === 'error' ? 'alert' : 'status'}>
      {children}
    </div>
  )
}
