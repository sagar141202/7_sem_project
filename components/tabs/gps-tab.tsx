"use client"

import { useTelemetry } from "../telemetry-context"

export default function GPSTab() {
  const { data } = useTelemetry()

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold">GPS & Location</h2>

      {/* Location Card */}
      <div className="glass glow-cyan p-6 rounded-lg">
        <h3 className="text-lg font-bold mb-4">Current Location</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <div className="text-sm text-muted-foreground mb-1">Latitude</div>
            <div className="text-2xl font-mono font-bold">{data.latitude.toFixed(6)}°</div>
          </div>
          <div>
            <div className="text-sm text-muted-foreground mb-1">Longitude</div>
            <div className="text-2xl font-mono font-bold">{data.longitude.toFixed(6)}°</div>
          </div>
        </div>

        {/* Map Placeholder */}
        <div className="w-full h-64 bg-muted/20 rounded-lg border border-primary/20 flex items-center justify-center">
          <div className="text-center">
            <div className="text-4xl mb-2">🗺️</div>
            <div className="text-muted-foreground">San Francisco, CA</div>
            <div className="text-sm text-muted-foreground mt-2">Interactive map would render here</div>
          </div>
        </div>
      </div>

      {/* Route Info */}
      <div className="glass p-6 rounded-lg">
        <h3 className="text-lg font-bold mb-4">Trip Information</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <div className="text-xs text-muted-foreground mb-2">Distance Driven</div>
            <div className="text-xl font-bold">{(data.drivenDistance / 1000).toFixed(1)} km</div>
          </div>
          <div>
            <div className="text-xs text-muted-foreground mb-2">Estimated Range</div>
            <div className="text-xl font-bold">{data.estimatedRange.toFixed(0)} km</div>
          </div>
          <div>
            <div className="text-xs text-muted-foreground mb-2">Current Speed</div>
            <div className="text-xl font-bold">{data.speed.toFixed(0)} km/h</div>
          </div>
          <div>
            <div className="text-xs text-muted-foreground mb-2">Battery SOC</div>
            <div className="text-xl font-bold">{data.batterySOC.toFixed(0)}%</div>
          </div>
        </div>
      </div>
    </div>
  )
}
