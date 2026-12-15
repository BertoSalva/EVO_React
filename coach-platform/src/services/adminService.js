import { http, openProtectedFile } from './httpClient'

export const adminService = {
  listCoaches: (status) => http.get('/admin/coaches', { query: { status } }),
  getCoach: (id) => http.get(`/admin/coaches/${id}`),
  decide: (id, action, reason) => http.post(`/admin/coaches/${id}/${action}`, { reason: reason || null }),

  reviewDocument: (id, { approve, note }) => http.post(`/admin/documents/${id}/review`, { approve, note: note || null }),
  openDocument: (id) => openProtectedFile(`/admin/documents/${id}/download`),

  listInstitutions: () => http.get('/admin/institutions'),
  setInstitutionActive: (id, active) => http.post(`/admin/institutions/${id}/${active ? 'reactivate' : 'deactivate'}`),
  listMedical: (verified) => http.get('/admin/medical', { query: { verified } }),

  listReviews: () => http.get('/admin/reviews'),
  setReviewVisibility: (id, action) => http.post(`/admin/reviews/${id}/${action}`),

  listPayouts: () => http.get('/admin/payouts'),
  markPayoutPaid: (id, reference) => http.post(`/admin/payouts/${id}/mark-paid`, { reference }),
}
