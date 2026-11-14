import { useEffect, useState } from 'react'

const SHORTLIST_KEY = 'evo-shortlist'

export function useShortlist() {
  const [ids, setIds] = useState(() => {
    try {
      const parsed = JSON.parse(window.localStorage.getItem(SHORTLIST_KEY) || '[]')
      return Array.isArray(parsed) ? parsed : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(SHORTLIST_KEY, JSON.stringify(ids))
    } catch {
      // Storage unavailable (private mode); the shortlist still works for this visit.
    }
  }, [ids])

  const toggle = (id) => setIds((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]))

  return { ids, toggle }
}
