import { http } from './httpClient'

// Public endpoint used by referees (no account needed; the token in the emailed link identifies the request).
export const referenceService = {
  get: (token) => http.get(`/references/${encodeURIComponent(token)}`),
  submit: (token, body) => http.post(`/references/${encodeURIComponent(token)}`, body),
}
