import React, { useState } from 'react'
import { Building2, Trash2, Upload } from 'lucide-react'
import { Notice } from '@/components/common/Notice'

const MAX_BYTES = 5 * 1024 * 1024
const ALLOWED_TYPES = ['image/jpeg', 'image/png']

// Upload / replace / remove a logo. onUpload(file) and onRemove() return the updated profile.
export function LogoPanel({ src, hasLogo, onUpload, onRemove, onChange }) {
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const run = async (action) => {
    setError('')
    setBusy(true)
    try {
      onChange(await action())
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  const choose = (event) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    if (!ALLOWED_TYPES.includes(file.type)) return setError('Please choose a JPG or PNG image.')
    if (file.size > MAX_BYTES) return setError('That image is larger than 5 MB.')
    run(() => onUpload(file))
  }

  return (
    <div className="photo-panel">
      <div className="photo-preview logo-preview">
        {src ? <img src={src} alt="Logo" /> : <Building2 size={32} aria-hidden="true" />}
      </div>
      <div className="photo-actions">
        <p className="empty-note">Your logo or picture. JPG or PNG, up to 5 MB. It is shown publicly.</p>
        <div className="photo-buttons">
          <label className="secondary-button" aria-disabled={busy}>
            <Upload size={16} aria-hidden="true" /> {hasLogo ? 'Change logo' : 'Upload logo'}
            <input type="file" accept="image/jpeg,image/png" onChange={choose} disabled={busy} hidden />
          </label>
          {hasLogo ? (
            <button type="button" className="ghost-button" onClick={() => run(onRemove)} disabled={busy}>
              <Trash2 size={16} aria-hidden="true" /> Remove
            </button>
          ) : null}
        </div>
        <Notice>{error}</Notice>
      </div>
    </div>
  )
}
