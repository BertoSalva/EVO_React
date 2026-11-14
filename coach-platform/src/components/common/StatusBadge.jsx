import React from 'react'

const STATUS_TONE = {
  Verified: 'good',
  Approved: 'good',
  Received: 'good',
  Published: 'good',
  Paid: 'good',
  Complete: 'good',
  Pending: 'wait',
  Requested: 'wait',
  Due: 'wait',
  Held: 'wait',
  Draft: 'neutral',
  Rejected: 'bad',
  Suspended: 'bad',
  Hidden: 'bad',
}

export function StatusBadge({ status }) {
  return <span className={`status-badge ${STATUS_TONE[status] || 'neutral'}`}>{status}</span>
}
