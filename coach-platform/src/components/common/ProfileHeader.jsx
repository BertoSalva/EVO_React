import React from 'react'
import { CoachAvatar } from '@/components/common/CoachAvatar'

// Instagram-style profile header: large round picture, name, details and optional badge / stats.
export function ProfileHeader({ photo, name, subtitle, detail, badge, stats = [] }) {
  return (
    <header className="profile-header">
      <div className="profile-header-top">
        <div className="profile-pic">
          {photo ? <img className="coach-avatar" src={photo} alt={name} /> : <CoachAvatar name={name} />}
        </div>
        {stats.length ? (
          <ul className="profile-stats">
            {stats.map((s) => (
              <li key={s.label}>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
      <div className="profile-header-body">
        <h1>{name}</h1>
        {subtitle ? <p className="profile-subtitle">{subtitle}</p> : null}
        {detail ? <p className="profile-detail">{detail}</p> : null}
        {badge}
      </div>
    </header>
  )
}
