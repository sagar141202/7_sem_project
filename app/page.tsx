"use client"

import { useState, useEffect } from "react"
import DashboardLayout from "@/components/dashboard-layout"
import { TelemetryProvider } from "@/components/telemetry-context"

export default function Home() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return null
  }

  return (
    <TelemetryProvider>
      <DashboardLayout />
    </TelemetryProvider>
  )
}
