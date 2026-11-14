import React, { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

export function Slider({ className = '', label, children }) {
  const trackRef = useRef(null)
  const [index, setIndex] = useState(0)
  const items = React.Children.toArray(children)
  const count = items.length

  const getPadding = (track) => parseFloat(window.getComputedStyle(track).paddingLeft) || 0

  const onScroll = () => {
    const track = trackRef.current
    if (!track || !track.children.length) return
    if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 2) {
      setIndex(track.children.length - 1)
      return
    }
    const padding = getPadding(track)
    let best = 0
    let distance = Infinity
    Array.from(track.children).forEach((child, i) => {
      const d = Math.abs(child.offsetLeft - padding - track.scrollLeft)
      if (d < distance) {
        distance = d
        best = i
      }
    })
    setIndex(best)
  }

  const goTo = (target) => {
    const track = trackRef.current
    const next = Math.max(0, Math.min(count - 1, target))
    const child = track && track.children[next]
    if (!child) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    track.scrollTo({ left: child.offsetLeft - getPadding(track), behavior: reduce ? 'auto' : 'smooth' })
  }

  useEffect(() => {
    setIndex(0)
    if (trackRef.current) trackRef.current.scrollLeft = 0
  }, [count])

  return (
    <div className="slider">
      <div className={`slider-track ${className}`.trim()} ref={trackRef} onScroll={onScroll}>
        {items}
      </div>
      {count > 1 ? (
        <div className="slider-controls" role="group" aria-label={label}>
          <button type="button" onClick={() => goTo(index - 1)} disabled={index === 0} aria-label="Previous">
            <ChevronLeft size={18} />
          </button>
          {count <= 6 ? (
            <div className="slider-dots">
              {items.map((item, i) => (
                <button
                  key={i}
                  type="button"
                  className={i === index ? 'active' : ''}
                  onClick={() => goTo(i)}
                  aria-label={`Go to item ${i + 1}`}
                  aria-current={i === index}
                />
              ))}
            </div>
          ) : (
            <span className="slider-count">{index + 1} / {count}</span>
          )}
          <button type="button" onClick={() => goTo(index + 1)} disabled={index === count - 1} aria-label="Next">
            <ChevronRight size={18} />
          </button>
        </div>
      ) : null}
    </div>
  )
}
