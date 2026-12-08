import React, { useCallback, useEffect, useRef, useState } from 'react'
import { Download } from 'lucide-react'
import { PRIVACY_NOTICE, downloadPrivacyNotice } from '@/data/privacyNotice'

export function PrivacyNoticeModal({ onClose, onRead }) {
  const bodyRef = useRef(null)
  const [atEnd, setAtEnd] = useState(false)

  const checkEnd = useCallback(() => {
    const el = bodyRef.current
    if (el && el.scrollTop + el.clientHeight >= el.scrollHeight - 8) setAtEnd(true)
  }, [])

  useEffect(() => {
    checkEnd()
    const onKey = (event) => event.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [checkEnd, onClose])

  return (
    <div className="photo-lightbox" role="dialog" aria-modal="true" aria-labelledby="privacy-title">
      <div className="notice-modal">
        <h2 id="privacy-title">{PRIVACY_NOTICE.title}</h2>
        <small>Last updated: {PRIVACY_NOTICE.updated}</small>
        <div className="notice-body" ref={bodyRef} onScroll={checkEnd} tabIndex={0}>
          {PRIVACY_NOTICE.sections.map((section, index) => (
            <section key={section.heading}>
              <h3>{index + 1}. {section.heading}</h3>
              {section.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </section>
          ))}
        </div>
        {!atEnd ? <small>Scroll to the end to continue.</small> : null}
        <div className="notice-actions">
          <button type="button" className="secondary-button" onClick={downloadPrivacyNotice}>
            <Download size={16} /> Download
          </button>
          <button type="button" className="secondary-button" onClick={onClose}>Close</button>
          <button type="button" className="primary-button" disabled={!atEnd} onClick={onRead}>
            I have read this notice
          </button>
        </div>
      </div>
    </div>
  )
}
