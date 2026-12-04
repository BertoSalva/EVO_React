// Single place where build-time environment variables are read.
// Vite exposes only variables prefixed with VITE_. Copy .env.example to .env.local to override locally.

const trimSlash = (value) => value.replace(/\/+$/, '')

const apiUrl = trimSlash(import.meta.env.VITE_API_URL || 'https://localhost:7080')
const apiBase = apiUrl.startsWith('/') ? apiUrl : `${apiUrl}/api/v1`

if (import.meta.env.PROD && !import.meta.env.VITE_API_URL) {
  console.error('VITE_API_URL is not set. The site will try to reach the API on localhost.')
}

export const env = Object.freeze({
  apiUrl,
  apiBase,
  mode: import.meta.env.MODE,
  isProduction: import.meta.env.PROD,
})
