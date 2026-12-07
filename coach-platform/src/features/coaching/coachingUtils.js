const TZ = 'Africa/Johannesburg'

export const dayKey = (value) => new Date(value).toLocaleDateString('en-CA', { timeZone: TZ })

export const formatTime = (value) =>
  value ? new Date(value).toLocaleTimeString('en-ZA', { hour: '2-digit', minute: '2-digit', timeZone: TZ }) : '—'

export const formatDay = (value) =>
  new Date(value).toLocaleDateString('en-ZA', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', timeZone: TZ })

export const formatDuration = (from, to) => {
  if (!from || !to) return '—'
  const minutes = Math.max(0, Math.round((new Date(to) - new Date(from)) / 60000))
  return `${Math.floor(minutes / 60)}h ${String(minutes % 60).padStart(2, '0')}m`
}

// Best-effort street address for a position. Never blocks check-in if it fails.
export async function lookupAddress(latitude, longitude) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 4000)
  try {
    const url = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}`
    const res = await fetch(url, { signal: controller.signal })
    if (!res.ok) return null
    const data = await res.json()
    return typeof data.display_name === 'string' ? data.display_name.slice(0, 300) : null
  } catch {
    return null
  } finally {
    clearTimeout(timer)
  }
}

export function getPosition() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) return reject(new Error('Location is not supported by this browser.'))
    navigator.geolocation.getCurrentPosition(
      (pos) => resolve(pos.coords),
      () => reject(new Error('We could not read your location. Allow location access for this site and try again.')),
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 },
    )
  })
}

// Spreadsheet apps run text starting with = + - @ as a formula, so neutralise it.
const cell = (value) => {
  let text = value === null || value === undefined ? '' : String(value)
  if (/^[=+\-@\t\r]/.test(text)) text = `'${text}`
  return `"${text.replace(/"/g, '""')}"`
}

export function downloadClaimsCsv(sessions, filename) {
  const header = ['Date', 'Coach', 'Institution', 'Session type', 'Check in', 'Check out', 'Hours', 'Rate (ZAR)', 'Status', 'Location']
  const rows = [...sessions]
    .sort((a, b) => new Date(a.checkInAt) - new Date(b.checkInAt))
    .map((s) => [
      dayKey(s.checkInAt),
      s.coachName,
      s.institutionName,
      s.sessionType,
      formatTime(s.checkInAt),
      formatTime(s.checkOutAt),
      formatDuration(s.checkInAt, s.checkOutAt),
      Number(s.rate).toFixed(2),
      s.cleared ? 'Paid' : 'Open',
      s.address || `${s.latitude.toFixed(5)}, ${s.longitude.toFixed(5)}`,
    ])

  const count = (type) => sessions.filter((s) => s.sessionType === type).length
  const sum = (list) => list.reduce((total, s) => total + Number(s.rate), 0).toFixed(2)
  const summary = [
    [],
    ['Summary'],
    ['Total sessions', sessions.length],
    ['Preseason', count('Preseason')],
    ['Practice', count('Practice')],
    ['Game', count('Game')],
    ['Open claims (ZAR)', sum(sessions.filter((s) => !s.cleared))],
    ['Paid claims (ZAR)', sum(sessions.filter((s) => s.cleared))],
    ['Total (ZAR)', sum(sessions)],
  ]

  const lines = [header, ...rows, ...summary].map((row) => row.map(cell).join(','))
  const blob = new Blob(['\uFEFF' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  link.remove()
  URL.revokeObjectURL(url)
}
