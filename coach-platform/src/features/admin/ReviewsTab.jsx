import React, { useCallback, useEffect, useState } from 'react'
import { Notice } from '@/components/common/Notice'
import { StatusBadge } from '@/components/common/StatusBadge'
import { adminService } from '@/services/adminService'
import { formatDate } from '@/utils/format'

export function ReviewsTab() {
  const [reviews, setReviews] = useState(null)
  const [error, setError] = useState('')

  const load = useCallback(() => {
    adminService.listReviews().then(setReviews).catch((err) => setError(err.message))
  }, [])

  useEffect(load, [load])

  const act = async (id, action) => {
    setError('')
    try {
      await adminService.setReviewVisibility(id, action)
      load()
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <>
      <Notice>{error}</Notice>
      {reviews === null ? (
        <p className="empty-note">Loading…</p>
      ) : reviews.length ? (
        <ul className="item-list">
          {reviews.map((r) => (
            <li key={r.id}>
              <div className="item-main">
                <strong>{r.rating}/5 · {r.reviewerName}</strong>
                <span>{r.comment || 'No comment'} · {formatDate(r.createdAt)}</span>
              </div>
              <StatusBadge status={r.status} />
              {r.status === 'Hidden' ? (
                <button type="button" className="secondary-button small" onClick={() => act(r.id, 'restore')}>Restore</button>
              ) : (
                <button type="button" className="secondary-button small" onClick={() => act(r.id, 'hide')}>Hide</button>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <p className="empty-note">No reviews yet.</p>
      )}
    </>
  )
}
