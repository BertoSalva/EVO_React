import { http } from './httpClient'

export const clientService = {
  listInstitutions: () => http.get('/institutions'),
  getProfile: () => http.get('/client/me'),
  updateProfile: (body) => http.put('/client/me', body),
}
