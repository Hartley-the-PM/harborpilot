'use client'

import { useEffect, useRef, useState, useCallback } from 'react'
import mapboxgl from 'mapbox-gl'
import 'mapbox-gl/dist/mapbox-gl.css'
import { MAPBOX_STYLE, DEFAULT_CENTER, DEFAULT_ZOOM, POSITION_UPDATE_INTERVAL } from '@/lib/mapbox'
import { VesselMarker } from './VesselMarker'
import { MapControls } from './MapControls'

interface VesselData {
  id: string
  name: string
}

export function MapView() {
  const mapContainer = useRef<HTMLDivElement>(null)
  const mapRef = useRef<mapboxgl.Map | null>(null)
  const watchIdRef = useRef<number | null>(null)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const [map, setMap] = useState<mapboxgl.Map | null>(null)
  const [position, setPosition] = useState<{ lat: number; lng: number } | null>(null)
  const [heading, setHeading] = useState<number | null>(null)
  const [speed, setSpeed] = useState<number | null>(null)
  const [isTracking, setIsTracking] = useState(false)
  const [activeVessel, setActiveVessel] = useState<VesselData | null>(null)

  // Fetch user's first vessel on mount
  useEffect(() => {
    fetch('/api/vessels')
      .then(res => res.json())
      .then(vessels => {
        if (Array.isArray(vessels) && vessels.length > 0) {
          setActiveVessel({ id: vessels[0].id, name: vessels[0].name })
        }
      })
      .catch(() => {})
  }, [])

  // Initialize map
  useEffect(() => {
    if (!mapContainer.current) return

    mapboxgl.accessToken = process.env.NEXT_PUBLIC_MAPBOX_TOKEN || ''

    const m = new mapboxgl.Map({
      container: mapContainer.current,
      style: MAPBOX_STYLE,
      center: DEFAULT_CENTER,
      zoom: DEFAULT_ZOOM,
    })

    m.addControl(new mapboxgl.NavigationControl(), 'bottom-right')

    m.on('load', () => {
      mapRef.current = m
      setMap(m)
    })

    return () => {
      m.remove()
    }
  }, [])

  // Send position to API
  const sendPosition = useCallback(
    (lat: number, lng: number, hdg: number | null, spd: number | null) => {
      if (!activeVessel) return
      fetch(`/api/vessels/${activeVessel.id}/position`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          latitude: lat,
          longitude: lng,
          heading: hdg,
          speed: spd,
        }),
      }).catch(() => {})
    },
    [activeVessel]
  )

  // Start GPS tracking
  const startTracking = useCallback(() => {
    if (!navigator.geolocation) return

    setIsTracking(true)

    const id = navigator.geolocation.watchPosition(
      (pos) => {
        const { latitude, longitude, heading: hdg, speed: spd } = pos.coords
        setPosition({ lat: latitude, lng: longitude })
        if (hdg !== null) setHeading(hdg)
        // Convert m/s to knots
        if (spd !== null) setSpeed(spd * 1.94384)

        if (mapRef.current) {
          mapRef.current.easeTo({
            center: [longitude, latitude],
            duration: 1000,
          })
        }
      },
      (err) => {
        console.error('Geolocation error:', err)
        setIsTracking(false)
      },
      { enableHighAccuracy: true, maximumAge: 5000 }
    )

    watchIdRef.current = id
  }, [])

  // Stop tracking
  const stopTracking = useCallback(() => {
    if (watchIdRef.current !== null) {
      navigator.geolocation.clearWatch(watchIdRef.current)
      watchIdRef.current = null
    }
    setIsTracking(false)
  }, [])

  // Position upload interval
  useEffect(() => {
    if (!isTracking || !position || !activeVessel) return

    // Send immediately
    sendPosition(position.lat, position.lng, heading, speed)

    intervalRef.current = setInterval(() => {
      if (position) {
        sendPosition(position.lat, position.lng, heading, speed)
      }
    }, POSITION_UPDATE_INTERVAL)

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [isTracking, activeVessel]) // eslint-disable-line react-hooks/exhaustive-deps

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopTracking()
    }
  }, [stopTracking])

  const handleLocate = () => {
    if (isTracking) {
      stopTracking()
    } else {
      startTracking()
    }
  }

  return (
    <div className="relative w-full h-full">
      <div ref={mapContainer} className="w-full h-full" />

      <MapControls
        speed={speed}
        heading={heading}
        onLocate={handleLocate}
        isTracking={isTracking}
      />

      {position && (
        <VesselMarker
          map={map}
          latitude={position.lat}
          longitude={position.lng}
          heading={heading}
        />
      )}

      {!process.env.NEXT_PUBLIC_MAPBOX_TOKEN && (
        <div className="absolute inset-0 flex items-center justify-center bg-navy-900/80 z-20">
          <div className="text-center p-6 rounded-lg border border-border bg-surface max-w-md">
            <p className="text-lg font-semibold text-accent mb-2">Mapbox Token Required</p>
            <p className="text-sm text-gray-400">
              Set <code className="text-accent">NEXT_PUBLIC_MAPBOX_TOKEN</code> in your{' '}
              <code className="text-accent">.env</code> file to enable the map.
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
