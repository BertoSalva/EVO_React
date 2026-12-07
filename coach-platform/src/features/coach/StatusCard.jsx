import React from 'react'
import { AlertTriangle, BadgeCheck, Clock } from 'lucide-react'
import { StatusBadge } from '@/components/common/StatusBadge'
import { formatDate } from '@/utils/format'

export function StatusCard({ coach }) {
  const missing = coach.missingForSubmission || []
  let icon = <Clock size={22} />
  let heading = 'Draft'
  let text = 'Complete your profile, upload your documents and add referees, then submit for screening.'

  if (coach.status === 'Pending') {
    heading = 'In screening'
    text = 'Your profile is with our team. We will review your documents and references and email you the outcome.'
  } else if (coach.status === 'Verified') {
    icon = <BadgeCheck size={22} />
    heading = 'Verified and listed'
    text = `You are visible to schools, clubs and parents. Verification is valid until ${formatDate(coach.verificationExpiresAt)}.`
  } else if (coach.status === 'Rejected') {
    icon = <AlertTriangle size={22} />
    heading = 'Changes needed'
    text = coach.rejectionReason
      ? `Reason: ${coach.rejectionReason}`
      : 'Your submission was not approved. Update your profile and submit again.'
  } else if (coach.status === 'Suspended') {
    icon = <AlertTriangle size={22} />
    heading = 'Suspended'
    text = 'Your profile is hidden while it is under review. You can still update your profile, photo and documents. Please contact EVO support to be reinstated.'
  }

  return (
    <div className={`status-card tone-${coach.status.toLowerCase()}`}>
      <div className="status-icon">{icon}</div>
      <div>
        <div className="status-line">
          <strong>{heading}</strong>
          <StatusBadge status={coach.status} />
        </div>
        <p>{text}</p>
        {(coach.status === 'Draft' || coach.status === 'Rejected') && missing.length ? (
          <ul className="missing-list">
            {missing.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ) : null}
      </div>
    </div>
  )
}
