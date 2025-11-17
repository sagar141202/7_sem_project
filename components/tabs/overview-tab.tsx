"use client"

import { useTelemetry } from "../telemetry-context"
import Gauge from "../gauge"

export default function OverviewTab() {
  const { data } = useTelemetry()

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold">Vehicle Overview</h2>

      {/* Main Gauges Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Gauge label="Speed" value={Math.round(data.speed)} max={200} unit="km/h" color="cyan" />
        <Gauge label="RPM" value={Math.round(data.rpm)} max={18000} unit="rpm" color="orange" />
        <Gauge label="Battery SOC" value={Math.round(data.batterySOC)} max={100} unit="%" color="green" />
        <Gauge label="Range" value={Math.round(data.estimatedRange)} max={500} unit="km" color="purple" />
      </div>

      {/* Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass glow-cyan p-4 rounded-lg">
          <div className="text-sm text-muted-foreground mb-2">Battery Voltage</div>
          <div className="text-2xl font-bold">{data.batteryVoltage.toFixed(1)}V</div>
        </div>
        <div className="glass glow-orange p-4 rounded-lg">
          <div className="text-sm text-muted-foreground mb-2">Battery Temp</div>
          <div className="text-2xl font-bold">{data.batteryTemp.toFixed(1)}°C</div>
        </div>
        <div className="glass p-4 rounded-lg">
          <div className="text-sm text-muted-foreground mb-2">Motor Temp</div>
          <div className="text-2xl font-bold">{data.motorTemp.toFixed(1)}°C</div>
        </div>
        <div className="glass p-4 rounded-lg">
          <div className="text-sm text-muted-foreground mb-2">Distance Driven</div>
          <div className="text-2xl font-bold">{(data.drivenDistance / 1000).toFixed(1)}k km</div>
        </div>
      </div>
    </div>
  )
}
