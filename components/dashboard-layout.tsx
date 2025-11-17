"use client"

import { useState } from "react"
import { useTelemetry } from "./telemetry-context"
import { useTheme } from "./theme-context"
import OverviewTab from "./tabs/overview-tab"
import ElectricalTab from "./tabs/electrical-tab"
import ThermalTab from "./tabs/thermal-tab"
import PerformanceTab from "./tabs/performance-tab"
import GPSTab from "./tabs/gps-tab"
import AlertsTab from "./tabs/alerts-tab"
import LogsTab from "./tabs/logs-tab"

type Tab = "overview" | "electrical" | "thermal" | "performance" | "gps" | "alerts" | "logs"

const tabs: { id: Tab; label: string; icon: string }[] = [
  { id: "overview", label: "Overview", icon: "⚡" },
  { id: "electrical", label: "Electrical", icon: "🔋" },
  { id: "thermal", label: "Thermal", icon: "🌡️" },
  { id: "performance", label: "Performance", icon: "📊" },
  { id: "gps", label: "GPS", icon: "📍" },
  { id: "alerts", label: "Alerts", icon: "⚠️" },
  { id: "logs", label: "Logs", icon: "📋" },
]

export default function DashboardLayout() {
  const [activeTab, setActiveTab] = useState<Tab>("overview")
  const { isSimulating, setIsSimulating, alerts } = useTelemetry()
  const { theme, toggleTheme } = useTheme()

  const renderTab = () => {
    switch (activeTab) {
      case "overview":
        return <OverviewTab />
      case "electrical":
        return <ElectricalTab />
      case "thermal":
        return <ThermalTab />
      case "performance":
        return <PerformanceTab />
      case "gps":
        return <GPSTab />
      case "alerts":
        return <AlertsTab />
      case "logs":
        return <LogsTab />
      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {/* Header */}
      <header className="glass border-b sticky top-0 z-10">
        <div className="flex items-center justify-between p-4 md:p-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center glow-cyan">
              <span className="text-xl">⚡</span>
            </div>
            <h1 className="text-2xl font-bold">EV Telemetry</h1>
          </div>
          <div className="flex items-center gap-4">
            {/* Theme toggle button */}
            <button
              onClick={toggleTheme}
              className="px-3 py-2 rounded-lg transition-all duration-200 bg-muted/20 hover:bg-muted/30 text-muted-foreground hover:text-foreground"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? "☀️" : "🌙"}
            </button>
            <button
              onClick={() => setIsSimulating(!isSimulating)}
              className={`px-4 py-2 rounded-lg transition-all duration-200 ${
                isSimulating
                  ? "bg-primary/20 text-primary glow-cyan"
                  : "bg-muted/20 text-muted-foreground hover:bg-muted/30"
              }`}
            >
              {isSimulating ? "◉ Live" : "◯ Paused"}
            </button>
            {alerts.length > 0 && (
              <div className="w-8 h-8 rounded-full bg-destructive/20 flex items-center justify-center glow-orange">
                <span className="text-sm font-bold text-destructive">{alerts.length}</span>
              </div>
            )}
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="border-t border-primary/10 overflow-x-auto">
          <div className="flex gap-1 p-2 md:p-4">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 md:px-4 py-2 rounded-lg transition-all duration-200 whitespace-nowrap text-sm md:text-base ${
                  activeTab === tab.id
                    ? "bg-primary/20 text-primary glow-cyan"
                    : "hover:bg-muted/20 text-muted-foreground hover:text-foreground"
                }`}
              >
                <span className="mr-2">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <div className="p-4 md:p-6">{renderTab()}</div>
      </main>
    </div>
  )
}
