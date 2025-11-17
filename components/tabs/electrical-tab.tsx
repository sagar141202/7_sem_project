"use client"

import { useTelemetry } from "../telemetry-context"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"
import { useState, useEffect } from "react"

export default function ElectricalTab() {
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
        voltage: data.batteryVoltage,
        soc: data.batterySOC,
        current: Math.random() * 200,
      },
    ])
  }, [data])

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold">Electrical System</h2>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="glass glow-cyan p-6 rounded-lg">
          <div className="text-sm text-muted-foreground mb-2">Battery Voltage</div>
          <div className="text-4xl font-bold mb-2">{data.batteryVoltage.toFixed(1)}V</div>
          <div className="text-xs text-muted-foreground">Current: {(Math.random() * 200).toFixed(1)}A</div>
        </div>
        <div className="glass glow-orange p-6 rounded-lg">
          <div className="text-sm text-muted-foreground mb-2">Battery SOC</div>
          <div className="text-4xl font-bold mb-2">{data.batterySOC.toFixed(1)}%</div>
          <div className="text-xs text-muted-foreground">Health: Good</div>
        </div>
        <div className="glass p-6 rounded-lg">
          <div className="text-sm text-muted-foreground mb-2">Cell Balance Status</div>
          <div className="text-2xl font-bold mb-2">{data.balanceStatus}</div>
          <div className="text-xs text-muted-foreground">
            Min: {data.cellMinVoltage.toFixed(2)}V Max: {data.cellMaxVoltage.toFixed(2)}V
          </div>
        </div>
      </div>

      {/* Chart */}
      <div className="glass p-6 rounded-lg">
        <h3 className="text-lg font-bold mb-4">Voltage & SOC Trends</h3>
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
            <Line type="monotone" dataKey="voltage" stroke="rgb(100, 200, 255)" dot={false} />
            <Line type="monotone" dataKey="soc" stroke="rgb(255, 150, 50)" dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
