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

  const toggle = async (i) => {
    const active = Boolean(i.deactivatedAt)
    if (!active && !window.confirm(`Deactivate ${i.organisationName || i.name}? They will be unable to sign in and will be hidden from public lists. History is kept and you can reactivate them later.`)) return
    try {
      await adminService.setInstitutionActive(i.id, active)
      setItems((list) => list.map((x) => (x.id === i.id ? { ...x, deactivatedAt: active ? null : new Date().toISOString() } : x)))
      setError('')
    } catch (err) {
      setError(err.message)
    }
  }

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
                <strong>{i.organisationName || i.name}{i.deactivatedAt ? ' (deactivated)' : ''}</strong>
                <span>
                  {[i.contactName, i.email, i.phone].filter(Boolean).join(' · ')}
                  {i.createdAt ? ` · Registered ${formatDate(i.createdAt)}` : ''}
                </span>
              </div>
              <button className="secondary-button small" type="button" onClick={() => toggle(i)}>
                {i.deactivatedAt ? 'Reactivate' : 'Deactivate'}
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="empty-note">No institutions registered yet.</p>
      )}
    </>
  )
}
