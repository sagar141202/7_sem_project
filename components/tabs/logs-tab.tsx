"use client"

import { useTelemetry } from "../telemetry-context"
import { useState } from "react"

interface LogEntry {
  id: string
  timestamp: Date
  type: string
  message: string
  data: string
}

export default function LogsTab() {
  const { data, alerts } = useTelemetry()
  const [logs] = useState<LogEntry[]>([
    {
      id: "1",
      timestamp: new Date(Date.now() - 60000),
      type: "BATTERY",
      message: "Battery temperature within normal range",
      data: `Temp: ${data.batteryTemp.toFixed(1)}°C`,
    },
    {
      id: "2",
      timestamp: new Date(Date.now() - 120000),
      type: "PERFORMANCE",
      message: "Vehicle acceleration recorded",
      data: `Speed: ${data.speed.toFixed(1)} km/h, RPM: ${data.rpm.toFixed(0)}`,
    },
    {
      id: "3",
      timestamp: new Date(Date.now() - 180000),
      type: "GPS",
      message: "Location updated",
      data: `Lat: ${data.latitude.toFixed(6)}, Lon: ${data.longitude.toFixed(6)}`,
    },
    {
      id: "4",
      timestamp: new Date(Date.now() - 240000),
      type: "THERMAL",
      message: "Cooling system activated",
      data: `Coolant Temp: ${data.hvacCoolantTemp.toFixed(1)}°C`,
    },
  ])

  const handleExportCSV = () => {
    const csv = [
      ["Timestamp", "Type", "Message", "Data"],
      ...logs.map((log) => [log.timestamp.toISOString(), log.type, log.message, log.data]),
    ]
      .map((row) => row.map((cell) => `"${cell}"`).join(","))
      .join("\n")

    const blob = new Blob([csv], { type: "text/csv" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `telemetry-logs-${Date.now()}.csv`
    a.click()
    window.URL.revokeObjectURL(url)
  }

  const getLogColor = (type: string) => {
    switch (type) {
      case "BATTERY":
        return "border-orange-400/30 text-orange-400"
      case "THERMAL":
        return "border-red-400/30 text-red-400"
      case "PERFORMANCE":
        return "border-cyan-400/30 text-cyan-400"
      case "GPS":
        return "border-green-400/30 text-green-400"
      default:
        return "border-blue-400/30 text-blue-400"
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold">System Logs</h2>
        <button
          onClick={handleExportCSV}
          className="px-4 py-2 bg-secondary/20 text-secondary hover:bg-secondary/30 rounded-lg transition-all duration-200 text-sm glow-orange"
        >
          📥 Export CSV
        </button>
      </div>

      {/* Log Statistics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="glass p-4 rounded-lg">
          <div className="text-xs text-muted-foreground mb-1">Total Logs</div>
          <div className="text-2xl font-bold">{logs.length}</div>
        </div>
        <div className="glass p-4 rounded-lg">
          <div className="text-xs text-muted-foreground mb-1">Alerts</div>
          <div className="text-2xl font-bold text-destructive">{alerts.length}</div>
        </div>
        <div className="glass p-4 rounded-lg">
          <div className="text-xs text-muted-foreground mb-1">Today's Logs</div>
          <div className="text-2xl font-bold">{logs.length}</div>
        </div>
        <div className="glass p-4 rounded-lg">
          <div className="text-xs text-muted-foreground mb-1">Status</div>
          <div className="text-2xl font-bold text-green-400">Active</div>
        </div>
      </div>

      {/* Logs Table */}
      <div className="glass p-6 rounded-lg overflow-x-auto">
        <h3 className="text-lg font-bold mb-4">Recent Activity</h3>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-primary/20">
              <th className="text-left py-3 px-4 font-semibold">Time</th>
              <th className="text-left py-3 px-4 font-semibold">Type</th>
              <th className="text-left py-3 px-4 font-semibold">Message</th>
              <th className="text-left py-3 px-4 font-semibold">Details</th>
            </tr>
          </thead>
          <tbody>
            {logs.map((log) => (
              <tr key={log.id} className="border-b border-primary/10 hover:bg-muted/10 transition-colors">
                <td className="py-3 px-4 text-muted-foreground">{log.timestamp.toLocaleTimeString()}</td>
                <td className={`py-3 px-4 font-semibold border-l-2 pl-3 ${getLogColor(log.type)}`}>{log.type}</td>
                <td className="py-3 px-4">{log.message}</td>
                <td className="py-3 px-4 text-muted-foreground text-xs">{log.data}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
