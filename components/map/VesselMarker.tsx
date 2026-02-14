'use client'

import { useEffect, useRef } from 'react'
import mapboxgl from 'mapbox-gl'

interface VesselMarkerProps {
  map: mapboxgl.Map | null
  latitude: number
  longitude: number
  heading: number | null
}

export function VesselMarker({ map, latitude, longitude, heading }: VesselMarkerProps) {
  const markerRef = useRef<mapboxgl.Marker | null>(null)

  useEffect(() => {
    if (!map) return

    const el = document.createElement('div')
    el.innerHTML = `
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M16 2L26 28L16 22L6 28L16 2Z" fill="#00d2ff" stroke="#0a1628" stroke-width="1.5"/>
      </svg>
    `
    el.style.cursor = 'pointer'

    const marker = new mapboxgl.Marker({ element: el, rotationAlignment: 'map' })
      .setLngLat([longitude, latitude])
      .addTo(map)

    markerRef.current = marker

    return () => {
      marker.remove()
    }
  }, [map]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!markerRef.current) return
    markerRef.current.setLngLat([longitude, latitude])
    if (heading !== null) {
      markerRef.current.setRotation(heading)
    }
  }, [latitude, longitude, heading])

  return null
}
