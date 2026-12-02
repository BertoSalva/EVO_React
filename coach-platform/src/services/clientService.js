import { http } from './httpClient'
import { env } from '@/config/env'

const imageForm = (file) => {
  const form = new FormData()
  form.append('file', file)
  return form
}

export const institutionLogoUrl = (id, key) => (key ? `${env.apiBase}/institutions/${id}/logo?v=${encodeURIComponent(key)}` : undefined)

export const clientService = {
  uploadLogo: (file) => http.upload('/client/me/logo', imageForm(file)),
  deleteLogo: () => http.delete('/client/me/logo'),
  listInstitutions: () => http.get('/institutions'),
  getProfile: () => http.get('/client/me'),
  updateProfile: (body) => http.put('/client/me', body),
}
