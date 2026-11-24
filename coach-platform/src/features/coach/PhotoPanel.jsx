import React, { useEffect, useState } from 'react'
import { Trash2, Upload } from 'lucide-react'
import { CoachAvatar } from '@/components/common/CoachAvatar'
import { Notice } from '@/components/common/Notice'
import { getProtectedBlobUrl } from '@/services/httpClient'
import { coachService } from '@/services/coachService'

const MAX_PHOTO_BYTES = 5 * 1024 * 1024
const ALLOWED_TYPES = ['image/jpeg', 'image/png']

export function PhotoPanel({ coach, onChange }) {
  const [preview, setPreview] = useState()
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  // The coach's own photo needs the bearer token, so it is loaded as a blob.
  useEffect(() => {
    if (!coach.photoKey) {
      setPreview(undefined)
      return undefined
    }
    let active = true
    let url
    getProtectedBlobUrl('/coach/me/photo')
      .then((href) => {
        url = href
        if (active) setPreview(href)
        else URL.revokeObjectURL(href)
      })
      .catch(() => active && setPreview(undefined))
    return () => {
      active = false
      if (url) URL.revokeObjectURL(url)
    }
  }, [coach.photoKey])

  const choose = async (event) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    setError('')
    if (!ALLOWED_TYPES.includes(file.type)) return setError('Please choose a JPG or PNG image.')
    if (file.size > MAX_PHOTO_BYTES) return setError('That photo is larger than 5 MB.')
    setBusy(true)
    try {
      onChange(await coachService.uploadPhoto(file))
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  const remove = async () => {
    setError('')
    setBusy(true)
    try {
      onChange(await coachService.deletePhoto())
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="photo-panel">
      <div className="photo-preview">
        <CoachAvatar photo={preview} name={coach.displayName} />
      </div>
      <div className="photo-actions">
        <p className="empty-note">A clear, friendly photo of your face. JPG or PNG, up to 5 MB.</p>
        <div className="photo-buttons">
          <label className="secondary-button" aria-disabled={busy}>
            <Upload size={16} aria-hidden="true" /> {coach.photoKey ? 'Change photo' : 'Upload photo'}
            <input type="file" accept="image/jpeg,image/png" onChange={choose} disabled={busy} hidden />
          </label>
          {coach.photoKey ? (
            <button type="button" className="ghost-button" onClick={remove} disabled={busy}>
              <Trash2 size={16} aria-hidden="true" /> Remove
            </button>
          ) : null}
        </div>
        <Notice>{error}</Notice>
      </div>
    </div>
  )
}
