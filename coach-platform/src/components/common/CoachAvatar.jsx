import React from 'react'

// Shows the coach photo, or a plain person silhouette when there is none.
export function CoachAvatar({ photo, name }) {
  if (photo) return <img className="coach-avatar" src={photo} alt={name} />

  return (
    <div className="coach-avatar coach-avatar-silhouette" role="img" aria-label={`${name || 'Coach'} (no photo)`}>
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <path d="M32 36c-11 0-20 7-20 18v10h40V54c0-11-9-18-20-18z" fill="currentColor" />
        <circle cx="32" cy="22" r="10" fill="currentColor" />
      </svg>
    </div>
  )
}
