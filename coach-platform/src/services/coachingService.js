import { http } from './httpClient'

export const SESSION_TYPES = ['Preseason', 'Practice', 'Game']

export const coachingService = {
  engagements: () => http.get('/coaching/engagements'),
  saveEngagement: (body) => http.post('/coaching/engagements', body),
  updateEngagement: (id, body) => http.put(`/coaching/engagements/${id}`, body),
  sessions: (engagementId) => http.get('/coaching/sessions', { query: { engagementId } }),
  claims: () => http.get('/coaching/claims'),
  checkIn: (body) => http.post('/coaching/sessions/check-in', body),
  checkOut: (id) => http.post(`/coaching/sessions/${id}/check-out`),
  clearClaims: (id) => http.post(`/coaching/engagements/${id}/clear-claims`),
}
