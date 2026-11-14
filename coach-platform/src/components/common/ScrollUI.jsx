import React, { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'

export function ScrollUI() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? Math.min(window.scrollY / max, 1) : 0)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <>
      <div className="scroll-progress" aria-hidden="true">
        <span style={{ transform: `scaleX(${progress})` }} />
      </div>
      {progress > 0.12 ? (
        <a className="back-to-top" href="#top" aria-label="Back to top">
          <ArrowUp size={18} />
        </a>
      ) : null}
    </>
  )
}
