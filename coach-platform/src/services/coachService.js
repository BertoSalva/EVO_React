import { http } from './httpClient'

// Public directory (verified coaches only)
export const coachDirectoryService = {
  list: (query) => http.get('/coaches', { query }),
  get: (id) => http.get(`/coaches/${id}`),
}

// The signed-in coach's own profile and screening workflow
export const coachService = {
  getProfile: () => http.get('/coach/me'),
  updateProfile: (body) => http.put('/coach/me', body),
  submit: () => http.post('/coach/me/submit'),

  uploadDocument: ({ type, file }) => {
    const form = new FormData()
    form.append('type', type)
    form.append('file', file)
    return http.upload('/coach/me/documents', form)
  },
  deleteDocument: (id) => http.delete(`/coach/me/documents/${id}`),

  addReference: (body) => http.post('/coach/me/references', body),
  resendReference: (id) => http.post(`/coach/me/references/${id}/resend`),
  deleteReference: (id) => http.delete(`/coach/me/references/${id}`),

  getBank: () => http.get('/coach/me/bank'),
  saveBank: (body) => http.put('/coach/me/bank', body),

  getPayouts: () => http.get('/coach/me/payouts'),
}
