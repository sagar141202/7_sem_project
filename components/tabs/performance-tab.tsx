"use client"

import { useTelemetry } from "../telemetry-context"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

export default function PerformanceTab() {
  const { data } = useTelemetry()
  const axisColor =
    typeof window !== "undefined"
      ? document.documentElement.classList.contains("dark")
        ? "rgba(200, 200, 200, 0.5)"
        : "rgba(100, 100, 100, 0.7)"
      : "rgba(200, 200, 200, 0.5)"
  const gridColor =
    typeof window !== "undefined"
      ? document.documentElement.classList.contains("dark")
        ? "rgba(100, 200, 255, 0.1)"
        : "rgba(150, 150, 150, 0.2)"
      : "rgba(100, 200, 255, 0.1)"

  const performanceData = [
    { name: "Speed", value: (data.speed / 200) * 100, max: 100 },
    { name: "RPM", value: (data.rpm / 18000) * 100, max: 100 },
    { name: "Power", value: Math.random() * 100, max: 100 },
    { name: "Efficiency", value: 85 + Math.random() * 10, max: 100 },
  ]

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold">Performance Metrics</h2>

      {/* Performance Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="glass glow-cyan p-6 rounded-lg">
          <div className="text-sm text-muted-foreground mb-2">Acceleration</div>
          <div className="text-4xl font-bold mb-2">0-100 km/h</div>
          <div className="text-xs text-muted-foreground">5.2 seconds</div>
        </div>
        <div className="glass glow-orange p-6 rounded-lg">
          <div className="text-sm text-muted-foreground mb-2">Peak Power</div>
          <div className="text-4xl font-bold mb-2">290 kW</div>
          <div className="text-xs text-muted-foreground">Currently: {(Math.random() * 200).toFixed(0)} kW</div>
        </div>
        <div className="glass p-6 rounded-lg">
          <div className="text-sm text-muted-foreground mb-2">Efficiency</div>
          <div className="text-4xl font-bold mb-2">{(82 + Math.random() * 10).toFixed(1)}%</div>
          <div className="text-xs text-muted-foreground">System wide</div>
        </div>
      </div>

      {/* Chart */}
      <div className="glass p-6 rounded-lg">
        <h3 className="text-lg font-bold mb-4">Current Performance</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={performanceData}>
            <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
            <XAxis dataKey="name" stroke={axisColor} />
            <YAxis stroke={axisColor} />
            <Tooltip
              contentStyle={{
                backgroundColor: "rgba(20, 40, 80, 0.9)",
                border: "1px solid rgba(100, 200, 255, 0.3)",
              }}
            />
            <Bar dataKey="value" fill="rgb(100, 200, 255)" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
