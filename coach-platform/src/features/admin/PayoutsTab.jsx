import React, { useCallback, useEffect, useState } from 'react'
import { Notice } from '@/components/common/Notice'
import { StatusBadge } from '@/components/common/StatusBadge'
import { adminService } from '@/services/adminService'
import { formatDate, formatMoney } from '@/utils/format'

export function PayoutsTab() {
  const [payouts, setPayouts] = useState(null)
  const [error, setError] = useState('')
  const [refs, setRefs] = useState({})

  const load = useCallback(() => {
    adminService.listPayouts().then(setPayouts).catch((err) => setError(err.message))
  }, [])

  useEffect(load, [load])

  const markPaid = async (id) => {
    setError('')
    if (!refs[id]?.trim()) return setError('Enter the bank payment reference first.')
    try {
      await adminService.markPayoutPaid(id, refs[id].trim())
      load()
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <>
      <Notice>{error}</Notice>
      {payouts === null ? (
        <p className="empty-note">Loading…</p>
      ) : payouts.length ? (
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Coach</th>
                <th>Gross</th>
                <th>Commission</th>
                <th>Net</th>
                <th>Status</th>
                <th>Payment</th>
              </tr>
            </thead>
            <tbody>
              {payouts.map((p) => (
                <tr key={p.id}>
                  <td>{p.coachName}</td>
                  <td>{formatMoney(p.grossAmount)}</td>
                  <td>{formatMoney(p.commissionAmount)}</td>
                  <td>{formatMoney(p.netAmount)}</td>
                  <td><StatusBadge status={p.status} /></td>
                  <td>
                    {p.status === 'Due' ? (
                      <div className="item-line">
                        <input className="inline-input" placeholder="Reference" value={refs[p.id] || ''} onChange={(e) => setRefs((c) => ({ ...c, [p.id]: e.target.value }))} aria-label="Payment reference" />
                        <button type="button" className="primary-button small" onClick={() => markPaid(p.id)}>Mark paid</button>
                      </div>
                    ) : p.status === 'Paid' ? (
                      `${p.paidReference || ''} ${formatDate(p.paidAt)}`
                    ) : (
                      '—'
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="empty-note">No payouts yet.</p>
      )}
    </>
  )
}
