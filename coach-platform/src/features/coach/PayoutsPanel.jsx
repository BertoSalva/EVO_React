import React, { useEffect, useState } from 'react'
import { StatusBadge } from '@/components/common/StatusBadge'
import { coachService } from '@/services/coachService'
import { formatDate, formatMoney } from '@/utils/format'

export function PayoutsPanel() {
  const [payouts, setPayouts] = useState(null)

  useEffect(() => {
    coachService.getPayouts()
      .then(setPayouts)
      .catch(() => setPayouts([]))
  }, [])

  if (payouts === null) return <p className="empty-note">Loading…</p>
  if (!payouts.length) return <p className="empty-note">No payouts yet. They appear here once a client books and pays for a session.</p>

  return (
    <div className="table-wrap">
      <table className="data-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Gross</th>
            <th>Commission</th>
            <th>You receive</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {payouts.map((p) => (
            <tr key={p.id}>
              <td>{formatDate(p.createdAt)}</td>
              <td>{formatMoney(p.grossAmount)}</td>
              <td>{formatMoney(p.commissionAmount)}</td>
              <td>{formatMoney(p.netAmount)}</td>
              <td><StatusBadge status={p.status} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
