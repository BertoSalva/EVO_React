import React, { useEffect, useState } from 'react'
import { Notice } from '@/components/common/Notice'
import { adminService } from '@/services/adminService'
import { formatDate } from '@/utils/format'

export function InstitutionsTab() {
  const [items, setItems] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    adminService.listInstitutions().then(setItems).catch((err) => {
      setError(err.message)
      setItems([])
    })
  }, [])

  return (
    <>
      <Notice>{error}</Notice>
      {items === null ? (
        <p className="empty-note">Loading…</p>
      ) : items.length ? (
        <ul className="item-list">
          {items.map((i) => (
            <li key={i.id}>
              <div className="item-main">
                <strong>{i.organisationName || i.name}</strong>
                <span>
                  {[i.contactName, i.email, i.phone].filter(Boolean).join(' · ')}
                  {i.createdAt ? ` · Registered ${formatDate(i.createdAt)}` : ''}
                </span>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="empty-note">No institutions registered yet.</p>
      )}
    </>
  )
}
