import { http, openProtectedFile } from './httpClient'
import { env } from '@/config/env'

export const MEDICAL_DISCIPLINES = [
  { value: 'Physiotherapist', label: 'Physiotherapist' },
  { value: 'Biokineticist', label: 'Biokineticist' },
  { value: 'SportsDoctor', label: 'Sports doctor' },
  { value: 'MedicalDoctor', label: 'Healthcare doctor' },
  { value: 'Chiropractor', label: 'Chiropractor' },
  { value: 'Other', label: 'Other' },
]

export const disciplineLabel = (value) => MEDICAL_DISCIPLINES.find((d) => d.value === value)?.label || value

// Public list of practitioners (no contact details)
export const medicalDirectoryService = {
  list: (discipline) => http.get('/medical', { query: { discipline } }),
}

// The signed-in medical team's profile and the practitioners it links
export const medicalLogoUrl = (profileId, key) => (key ? `${env.apiBase}/medical/${profileId}/logo?v=${encodeURIComponent(key)}` : undefined)

export const medicalService = {
  uploadLogo: (file) => {
    const form = new FormData()
    form.append('file', file)
    return http.upload('/medical/me/logo', form)
  },
  deleteLogo: () => http.delete('/medical/me/logo'),
  getProfile: () => http.get('/medical/me'),
  updateProfile: (body) => http.put('/medical/me', body),

  listPractitioners: () => http.get('/medical/me/practitioners'),
  addPractitioner: (body) => http.post('/medical/me/practitioners', body),
  updatePractitioner: (id, body) => http.put(`/medical/me/practitioners/${id}`, body),
  deletePractitioner: (id) => http.delete(`/medical/me/practitioners/${id}`),

  uploadQualification: (id, file) => {
    const form = new FormData()
    form.append('file', file)
    return http.upload(`/medical/me/practitioners/${id}/qualification`, form)
  },
  openQualification: (id) => openProtectedFile(`/medical/me/practitioners/${id}/qualification`),
}
