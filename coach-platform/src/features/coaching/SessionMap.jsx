import React from 'react'

export function SessionMap({ latitude, longitude }) {
  const dLng = 0.01
  const dLat = 0.006
  const bbox = [longitude - dLng, latitude - dLat, longitude + dLng, latitude + dLat].join(',')
  const src = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${latitude},${longitude}`
  return <iframe className="session-map" title="Check-in location" src={src} loading="lazy" referrerPolicy="no-referrer" />
}

export const mapLink = (s) => `https://www.openstreetmap.org/?mlat=${s.latitude}&mlon=${s.longitude}#map=17/${s.latitude}/${s.longitude}`
