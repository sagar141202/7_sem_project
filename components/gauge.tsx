"use client"

import { useMemo } from "react"

interface GaugeProps {
  label: string
  value: number
  max: number
  unit: string
  color?: "cyan" | "orange" | "green" | "purple"
}

export default function Gauge({ label, value, max, unit, color = "cyan" }: GaugeProps) {
  const percentage = Math.min(100, (value / max) * 100)

  const colorClasses = useMemo(() => {
    switch (color) {
      case "cyan":
        return "from-primary to-primary/50 glow-cyan"
      case "orange":
        return "from-secondary to-secondary/50 glow-orange"
      case "green":
        return "from-green-500 to-green-600"
      case "purple":
        return "from-purple-500 to-purple-600"
      default:
        return "from-primary to-primary/50"
    }
  }, [color])

  return (
    <div className="glass p-4 rounded-lg">
      <div className="text-sm text-muted-foreground mb-3">{label}</div>
      <div className="flex items-center justify-between mb-3">
        <div className={`text-3xl font-bold bg-gradient-to-r ${colorClasses} bg-clip-text text-transparent`}>
          {value}
        </div>
        <div className="text-xs text-muted-foreground">{unit}</div>
      </div>
      <div className="w-full h-2 bg-muted/20 rounded-full overflow-hidden">
        <div
          className={`h-full bg-gradient-to-r ${colorClasses} transition-all duration-300`}
          style={{ width: `${percentage}%` }}
        />
      </div>
      <div className="text-xs text-muted-foreground mt-2">{percentage.toFixed(0)}%</div>
    </div>
  )
}
