import React, { useEffect, useState } from 'react'
import { Notice } from '@/components/common/Notice'
import { StatusBadge } from '@/components/common/StatusBadge'
import { SCREENING_QUEUE_STATUSES } from '@/constants'
import { adminService } from '@/services/adminService'
import { formatDate } from '@/utils/format'

export function CoachQueue({ onOpen }) {
  const [status, setStatus] = useState('Pending')
  const [items, setItems] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    setItems(null)
    adminService.listCoaches(status)
      .then((data) => active && setItems(data))
      .catch((err) => active && setError(err.message))
    return () => {
      active = false
    }
  }, [status])

  return (
    <>
      <div className="type-tabs wide" role="tablist" aria-label="Screening status">
        {SCREENING_QUEUE_STATUSES.map((option) => (
          <button key={option} type="button" role="tab" aria-selected={status === option} className={status === option ? 'active' : ''} onClick={() => setStatus(option)}>
            {option}
          </button>
        ))}
      </div>
      <Notice>{error}</Notice>
      {items === null ? (
        <p className="empty-note">Loading…</p>
      ) : items.length ? (
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Coach</th>
                <th>Submitted</th>
                <th>Documents</th>
                <th>References</th>
                <th>Status</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.coachId}>
                  <td>{item.displayName}</td>
                  <td>{formatDate(item.submittedAt)}</td>
                  <td>{item.documentsApproved}/{item.documentsTotal} approved</td>
                  <td>{item.referencesReceived}/{item.referencesTotal} received</td>
                  <td><StatusBadge status={item.status} /></td>
                  <td><button type="button" className="secondary-button small" onClick={() => onOpen(item.coachId)}>Review</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="empty-note">No {status.toLowerCase()} coaches.</p>
      )}
    </>
  )
}
