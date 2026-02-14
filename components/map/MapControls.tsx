'use client'

import { Crosshair, Navigation } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface MapControlsProps {
  speed: number | null
  heading: number | null
  onLocate: () => void
  isTracking: boolean
}

export function MapControls({ speed, heading, onLocate, isTracking }: MapControlsProps) {
  return (
    <>
      {/* Speed/Heading readout */}
      <div className="absolute top-4 left-4 z-10 rounded-lg border border-border bg-surface/90 backdrop-blur-sm px-4 py-3">
        <div className="flex items-center gap-6">
          <div>
            <p className="text-xs text-gray-400 uppercase tracking-wide">Speed</p>
            <p className="text-xl font-bold text-accent tabular-nums">
              {speed !== null ? speed.toFixed(1) : '--'} <span className="text-xs text-gray-400">kn</span>
            </p>
          </div>
          <div className="w-px h-8 bg-border" />
          <div>
            <p className="text-xs text-gray-400 uppercase tracking-wide">Heading</p>
            <p className="text-xl font-bold text-accent tabular-nums">
              {heading !== null ? Math.round(heading) : '--'}°
            </p>
          </div>
        </div>
      </div>

      {/* Locate me button */}
      <div className="absolute bottom-8 right-4 z-10 flex flex-col gap-2">
        <Button
          variant="outline"
          size="icon"
          onClick={onLocate}
          className={`bg-surface/90 backdrop-blur-sm ${isTracking ? 'border-accent text-accent' : ''}`}
          title="Center on my position"
        >
          {isTracking ? <Navigation className="h-5 w-5" /> : <Crosshair className="h-5 w-5" />}
        </Button>
      </div>
    </>
  )
}
