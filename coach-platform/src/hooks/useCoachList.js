import { useEffect, useState } from 'react'
import { coachDirectoryService, coachPhotoUrl } from '@/services/coachService'
import { sampleCoaches } from '@/data/sampleCoaches'

function toCard(coach) {
  const sports = coach.sports || []
  return {
    id: coach.id,
    name: coach.displayName,
    photo: coachPhotoUrl(coach.id, coach.photoKey),
    sport: sports[0]?.sportName || 'Multi-sport',
    sports: sports.map((s) => s.sportName),
    city: coach.city || '',
    bio: coach.headline || 'Coach profile.',
    qualifications: sports.map((s) => (s.level ? `${s.sportName} · ${s.level}` : s.sportName)),
    experience: `${coach.yearsExperience} years`,
    rating: coach.ratingCount ? coach.ratingAverage : null,
    ratingCount: coach.ratingCount,
    live: true,
  }
}

const samples = sampleCoaches.map((coach) => ({ ...coach, sports: [coach.sport], live: false }))

// Verified coaches from the API. If the API cannot be reached, sample listings are shown so the page is not empty.
export function useCoachList() {
  const [state, setState] = useState({ coaches: null, sample: false })

  useEffect(() => {
    let active = true
    coachDirectoryService
      .list({ pageSize: 50, sort: 'rating' })
      .then((page) => active && setState({ coaches: (page.items || []).map(toCard), sample: false }))
      .catch(() => active && setState({ coaches: samples, sample: true }))
    return () => {
      active = false
    }
  }, [])

  return state
}
