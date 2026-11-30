import React, { useEffect, useState } from 'react'
import { Notice } from '@/components/common/Notice'
import { disciplineLabel } from '@/services/medicalService'
import { adminService } from '@/services/adminService'
import { formatDate } from '@/utils/format'

const FILTERS = [
  { id: 'false', label: 'Unverified' },
  { id: 'true', label: 'Verified' },
  { id: '', label: 'All' },
]

export function MedicalTab() {
  const [filter, setFilter] = useState('false')
  const [items, setItems] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    setItems(null)
    setError('')
    adminService
      .listMedical(filter)
      .then(setItems)
      .catch((err) => {
        setError(err.message)
        setItems([])
      })
  }, [filter])

  return (
    <>
      <div className="type-tabs" role="tablist" aria-label="Verification filter">
        {FILTERS.map((f) => (
          <button
            key={f.id || 'all'}
            type="button"
            role="tab"
            aria-selected={filter === f.id}
            className={filter === f.id ? 'active' : ''}
            onClick={() => setFilter(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>
      <p className="empty-note">Verified means proof of qualification has been uploaded. Only verified practitioners are public.</p>
      <Notice>{error}</Notice>
      {items === null ? (
        <p className="empty-note">Loading…</p>
      ) : items.length ? (
        <ul className="item-list">
          {items.map((p) => (
            <li key={p.id}>
              <div className="item-main">
                <strong>{p.fullName}</strong>
                <span>{[disciplineLabel(p.discipline), p.institution, p.city].filter(Boolean).join(' · ')}</span>
                <span>
                  {[p.email, p.phone, p.registrationNumber ? `Reg ${p.registrationNumber}` : null].filter(Boolean).join(' · ') || 'No contact details'}
                  {` · Account: ${p.accountName} · Added ${formatDate(p.createdAt)}`}
                </span>
              </div>
              <span className={`status-badge ${p.verified ? 'ok' : 'pending'}`}>{p.verified ? 'Verified' : 'Unverified'}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="empty-note">No practitioners in this list.</p>
      )}
    </>
  )
}
