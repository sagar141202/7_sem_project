"use client"

import { useTelemetry } from "../telemetry-context"

export default function AlertsTab() {
  const { alerts, addAlert } = useTelemetry()

  const handleAddTestAlert = () => {
    const alertLevels: Array<"info" | "warning" | "error" | "critical"> = ["info", "warning", "error", "critical"]
    const systems = ["Battery", "Motor", "Inverter", "Thermal", "GPS", "Electrical"]
    const messages = [
      "Temperature threshold approaching",
      "System check required",
      "Performance optimization available",
      "Diagnostic information",
    ]

    addAlert({
      level: alertLevels[Math.floor(Math.random() * alertLevels.length)],
      system: systems[Math.floor(Math.random() * systems.length)],
      message: messages[Math.floor(Math.random() * messages.length)],
    })
  }

  const getAlertColor = (level: string) => {
    switch (level) {
      case "critical":
        return "text-destructive bg-destructive/10"
      case "error":
        return "text-red-400 bg-red-400/10"
      case "warning":
        return "text-orange-400 bg-orange-400/10"
      default:
        return "text-blue-400 bg-blue-400/10"
    }
  }

  const getAlertIcon = (level: string) => {
    switch (level) {
      case "critical":
        return "🚨"
      case "error":
        return "❌"
      case "warning":
        return "⚠️"
      default:
        return "ℹ️"
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold">System Alerts</h2>
        <button
          onClick={handleAddTestAlert}
          className="px-4 py-2 bg-primary/20 text-primary hover:bg-primary/30 rounded-lg transition-all duration-200 text-sm"
        >
          + Add Test Alert
        </button>
      </div>

      {/* Alert Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="glass p-4 rounded-lg">
          <div className="text-xs text-muted-foreground mb-1">Critical</div>
          <div className="text-2xl font-bold text-destructive">
            {alerts.filter((a) => a.level === "critical").length}
          </div>
        </div>
        <div className="glass p-4 rounded-lg">
          <div className="text-xs text-muted-foreground mb-1">Errors</div>
          <div className="text-2xl font-bold text-red-400">{alerts.filter((a) => a.level === "error").length}</div>
        </div>
        <div className="glass p-4 rounded-lg">
          <div className="text-xs text-muted-foreground mb-1">Warnings</div>
          <div className="text-2xl font-bold text-orange-400">{alerts.filter((a) => a.level === "warning").length}</div>
        </div>
        <div className="glass p-4 rounded-lg">
          <div className="text-xs text-muted-foreground mb-1">Info</div>
          <div className="text-2xl font-bold text-blue-400">{alerts.filter((a) => a.level === "info").length}</div>
        </div>
      </div>

      {/* Alerts List */}
      <div className="glass p-6 rounded-lg">
        <h3 className="text-lg font-bold mb-4">Recent Alerts</h3>
        <div className="space-y-3 max-h-96 overflow-y-auto">
          {alerts.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">No alerts at the moment</div>
          ) : (
            alerts.map((alert) => (
              <div key={alert.id} className={`p-4 rounded-lg border ${getAlertColor(alert.level)}`}>
                <div className="flex items-start gap-3">
                  <span className="text-xl mt-0.5">{getAlertIcon(alert.level)}</span>
                  <div className="flex-1">
                    <div className="font-semibold">{alert.system}</div>
                    <div className="text-sm opacity-90">{alert.message}</div>
                    <div className="text-xs opacity-75 mt-1">{alert.timestamp.toLocaleTimeString()}</div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
