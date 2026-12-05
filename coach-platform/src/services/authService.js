import { http } from './httpClient'
import { tokenStorage } from './tokenStorage'

async function authenticate(path, body) {
  const result = await http.post(path, body)
  tokenStorage.set(result.accessToken)
  return result
}

export const authService = {
  login: (email, password) => authenticate('/auth/login', { email, password }),
  registerCoach: (data) => authenticate('/auth/register/coach', data),
  registerClient: (data) => authenticate('/auth/register/client', data),
  registerMedical: (data) => authenticate('/auth/register/medical', data),
  me: () => http.get('/auth/me'),
  heardAboutUs: (source, other) => http.post('/auth/heard-about-us', { source, other: other || null }),
  forgotPassword: (email) => http.post('/auth/forgot-password', { email }),
  resetPassword: ({ email, token, newPassword }) => http.post('/auth/reset-password', { email, token, newPassword }),
  signOut: () => tokenStorage.clear(),
  hasSession: () => Boolean(tokenStorage.get()),
}
