import { env } from '@/config/env'
import { tokenStorage } from './tokenStorage'

export class ApiError extends Error {
  constructor(message, status) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

const STATUS_MESSAGES = {
  401: 'Please sign in again.',
  403: 'You do not have access to that.',
  404: 'We could not find that.',
  423: 'This account is temporarily locked. Please try again later.',
  429: 'Too many attempts. Please wait a moment and try again.',
}

function messageFrom(body, status) {
  if (typeof body === 'string' && body.trim()) return body
  if (Array.isArray(body)) {
    const parts = body.map((item) => (typeof item === 'string' ? item : item?.description || item?.message)).filter(Boolean)
    if (parts.length) return parts.join(' ')
  }
  if (body && typeof body === 'object') {
    if (body.errors && typeof body.errors === 'object') {
      const parts = Object.values(body.errors).flat().filter((item) => typeof item === 'string')
      if (parts.length) return parts.join(' ')
    }
    for (const key of ['detail', 'title', 'message']) {
      if (typeof body[key] === 'string') return body[key]
    }
  }
  return STATUS_MESSAGES[status] || 'Something went wrong. Please try again.'
}

function buildUrl(path, query) {
  const url = new URL(`${env.apiBase}${path}`, window.location.origin)
  if (query) {
    Object.entries(query).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') url.searchParams.set(key, value)
    })
  }
  return url
}

function authHeaders() {
  const token = tokenStorage.get()
  return token ? { Authorization: `Bearer ${token}` } : {}
}

export async function request(path, { method = 'GET', body, form, query, signal } = {}) {
  const headers = { Accept: 'application/json', ...authHeaders() }
  let payload
  if (form) {
    payload = form
  } else if (body !== undefined) {
    headers['Content-Type'] = 'application/json'
    payload = JSON.stringify(body)
  }

  let response
  try {
    response = await fetch(buildUrl(path, query), { method, headers, body: payload, signal })
  } catch (error) {
    if (error.name === 'AbortError') throw error
    throw new ApiError('We could not reach the server. Check your connection and try again.', 0)
  }

  if (response.status === 204) return null

  const text = await response.text()
  let data = null
  if (text) {
    try {
      data = JSON.parse(text)
    } catch {
      data = text
    }
  }

  if (!response.ok) throw new ApiError(messageFrom(data, response.status), response.status)
  return data
}

export const http = {
  get: (path, options) => request(path, { ...options, method: 'GET' }),
  post: (path, body, options) => request(path, { ...options, method: 'POST', body }),
  put: (path, body, options) => request(path, { ...options, method: 'PUT', body }),
  delete: (path, options) => request(path, { ...options, method: 'DELETE' }),
  upload: (path, form) => request(path, { method: 'POST', form }),
}

// Protected downloads need the bearer token, so the file is fetched and opened as a blob.
export async function getProtectedBlobUrl(path) {
  const response = await fetch(buildUrl(path), { headers: authHeaders() })
  if (!response.ok) throw new ApiError('Could not load that file.', response.status)
  return URL.createObjectURL(await response.blob())
}

export async function openProtectedFile(path) {
  const response = await fetch(buildUrl(path), { headers: authHeaders() })
  if (!response.ok) throw new ApiError('Could not open that file.', response.status)
  const href = URL.createObjectURL(await response.blob())
  window.open(href, '_blank', 'noopener')
  setTimeout(() => URL.revokeObjectURL(href), 60_000)
}
