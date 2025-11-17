"use client"

import { useTelemetry } from "../telemetry-context"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"
import { useState, useEffect } from "react"

export default function ThermalTab() {
  const { data } = useTelemetry()
  const [chartData, setChartData] = useState<any[]>([])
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

  useEffect(() => {
    setChartData((prev) => [
      ...prev.slice(-19),
      {
        time: new Date().toLocaleTimeString(),
        battery: data.batteryTemp,
        motor: data.motorTemp,
        inverter: data.inverterTemp,
        ambient: data.ambientTemp,
      },
    ])
  }, [data])

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold">Thermal Management</h2>

      {/* Temperature Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="glass p-4 rounded-lg">
          <div className="text-xs text-muted-foreground mb-2">Battery Temp</div>
          <div className="text-3xl font-bold text-orange-400">{data.batteryTemp.toFixed(1)}°C</div>
        </div>
        <div className="glass p-4 rounded-lg">
          <div className="text-xs text-muted-foreground mb-2">Motor Temp</div>
          <div className="text-3xl font-bold text-red-400">{data.motorTemp.toFixed(1)}°C</div>
        </div>
        <div className="glass p-4 rounded-lg">
          <div className="text-xs text-muted-foreground mb-2">Inverter Temp</div>
          <div className="text-3xl font-bold text-yellow-400">{data.inverterTemp.toFixed(1)}°C</div>
        </div>
        <div className="glass p-4 rounded-lg">
          <div className="text-xs text-muted-foreground mb-2">HVAC Coolant</div>
          <div className="text-3xl font-bold text-cyan-400">{data.hvacCoolantTemp.toFixed(1)}°C</div>
        </div>
      </div>

      {/* Chart */}
      <div className="glass p-6 rounded-lg">
        <h3 className="text-lg font-bold mb-4">Temperature Trends</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
            <XAxis dataKey="time" stroke={axisColor} />
            <YAxis stroke={axisColor} />
            <Tooltip
              contentStyle={{
                backgroundColor: "rgba(20, 40, 80, 0.9)",
                border: "1px solid rgba(100, 200, 255, 0.3)",
              }}
            />
            <Legend />
            <Line type="monotone" dataKey="battery" stroke="rgb(255, 150, 50)" dot={false} />
            <Line type="monotone" dataKey="motor" stroke="rgb(255, 100, 100)" dot={false} />
            <Line type="monotone" dataKey="inverter" stroke="rgb(255, 200, 100)" dot={false} />
            <Line type="monotone" dataKey="ambient" stroke="rgb(100, 200, 255)" dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Status Alerts */}
      <div className="glass p-6 rounded-lg">
        <h3 className="text-lg font-bold mb-4">System Status</h3>
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Cooling System</span>
            <span className="text-green-400">Operational</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Battery Thermal Management</span>
            <span className="text-green-400">Optimal</span>
          </div>
        </div>
      </div>
    </div>
  )
}
