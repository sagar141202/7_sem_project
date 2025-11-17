"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect, useRef } from "react"

interface TelemetryData {
  speed: number
  rpm: number
  batterySOC: number
  batteryVoltage: number
  batteryTemp: number
  motorTemp: number
  inverterTemp: number
  drivenDistance: number
  estimatedRange: number
  latitude: number
  longitude: number
  ambientTemp: number
  humidity: number
  hvacCoolantTemp: number
  cellMinVoltage: number
  cellMaxVoltage: number
  balanceStatus: string
}

interface Alert {
  id: string
  level: "info" | "warning" | "error" | "critical"
  message: string
  timestamp: Date
  system: string
}

interface TelemetryContextType {
  data: TelemetryData
  alerts: Alert[]
  isSimulating: boolean
  setIsSimulating: (value: boolean) => void
  addAlert: (alert: Omit<Alert, "id" | "timestamp">) => void
}

const TelemetryContext = createContext<TelemetryContextType | undefined>(undefined)

export function TelemetryProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<TelemetryData>({
    speed: 0,
    rpm: 0,
    batterySOC: 85,
    batteryVoltage: 400,
    batteryTemp: 32,
    motorTemp: 45,
    inverterTemp: 38,
    drivenDistance: 12450,
    estimatedRange: 285,
    latitude: 37.7749,
    longitude: -122.4194,
    ambientTemp: 22,
    humidity: 65,
    hvacCoolantTemp: 28,
    cellMinVoltage: 3.85,
    cellMaxVoltage: 3.92,
    balanceStatus: "Good",
  })

  const [alerts, setAlerts] = useState<Alert[]>([])
  const [isSimulating, setIsSimulating] = useState(true)

  const drivingScenarioRef = useRef<{
    acceleration: number
    cruiseSpeed: number
    scenarioTime: number
  }>({
    acceleration: 0,
    cruiseSpeed: 0,
    scenarioTime: 0,
  })

  useEffect(() => {
    if (!isSimulating) return

    const interval = setInterval(() => {
      setData((prev) => {
        const scenario = drivingScenarioRef.current

        // Generate driving scenario every 10 seconds
        if (scenario.scenarioTime++ > 10) {
          scenario.scenarioTime = 0
          scenario.acceleration = (Math.random() - 0.5) * 0.15
          scenario.cruiseSpeed = 50 + Math.random() * 100
        }

        // More realistic speed changes
        let newSpeed = prev.speed + scenario.acceleration * 8
        newSpeed += (scenario.cruiseSpeed - prev.speed) * 0.02
        newSpeed = Math.max(0, Math.min(200, newSpeed))

        // RPM follows speed relationship
        const newRpm = newSpeed > 0 ? 1000 + (newSpeed / 200) * 17000 : 0

        // Battery depletes based on speed and power consumption
        const powerDraw = (newSpeed / 200) * 0.3 + (newRpm / 18000) * 0.2
        const newBatterySOC = Math.max(0, Math.min(100, prev.batterySOC - powerDraw * 0.01))

        // Temperature dynamics
        const tempLoad = (newRpm / 18000) * 30 + 25
        const newBatteryTemp = prev.batteryTemp + (tempLoad - prev.batteryTemp) * 0.05
        const newMotorTemp = prev.motorTemp + (tempLoad - prev.motorTemp) * 0.08
        const newInverterTemp = prev.inverterTemp + (tempLoad * 0.8 - prev.inverterTemp) * 0.06
        const newHvacCoolantTemp = prev.hvacCoolantTemp + (prev.ambientTemp + 5 - prev.hvacCoolantTemp) * 0.03

        // Cell voltage variance based on discharge rate
        const cellVariance = (newRpm / 18000) * 0.08
        const newCellMinVoltage = 3.85 - cellVariance + (Math.random() - 0.5) * 0.02
        const newCellMaxVoltage = 3.92 + cellVariance + (Math.random() - 0.5) * 0.02

        // Location updates
        const latChange = Math.cos((prev.longitude * Math.PI) / 180) * 0.0002
        const lonChange = 0.0002
        const newLatitude = prev.latitude + (Math.random() - 0.5) * latChange * 2
        const newLongitude = prev.longitude + (Math.random() - 0.5) * lonChange * 2

        // Distance accumulation
        const newDrivenDistance = prev.drivenDistance + (newSpeed / 3600) * 1 // 1 second sample

        // Estimated range
        const consumption = powerDraw * 5 // km per SOC %
        const newEstimatedRange = Math.max(0, (newBatterySOC / 100) * consumption)

        // Ambient temperature variation
        const newAmbientTemp = 22 + Math.sin(Date.now() / 60000) * 8 + (Math.random() - 0.5) * 2
        const newHumidity = Math.max(20, Math.min(95, 65 + (Math.random() - 0.5) * 10))

        // Voltage nominal around 400V
        const newBatteryVoltage = 400 + (Math.random() - 0.5) * 3

        return {
          speed: newSpeed,
          rpm: newRpm,
          batterySOC: newBatterySOC,
          batteryVoltage: newBatteryVoltage,
          batteryTemp: newBatteryTemp,
          motorTemp: newMotorTemp,
          inverterTemp: newInverterTemp,
          drivenDistance: newDrivenDistance,
          estimatedRange: newEstimatedRange,
          latitude: newLatitude,
          longitude: newLongitude,
          ambientTemp: newAmbientTemp,
          humidity: newHumidity,
          hvacCoolantTemp: newHvacCoolantTemp,
          cellMinVoltage: newCellMinVoltage,
          cellMaxVoltage: newCellMaxVoltage,
          balanceStatus: Math.abs(newCellMaxVoltage - newCellMinVoltage) < 0.05 ? "Good" : "Imbalanced",
        }
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [isSimulating])

  useEffect(() => {
    if (!isSimulating) return

    const checkAlerts = () => {
      setData((prevData) => {
        // Check various alert conditions
        if (prevData.batteryTemp > 60) {
          addAlert({
            level: "warning",
            system: "Battery",
            message: "Battery temperature elevated",
          })
        }
        if (prevData.motorTemp > 75) {
          addAlert({
            level: "error",
            system: "Motor",
            message: "Motor overheating - cooling required",
          })
        }
        if (prevData.batterySOC < 20) {
          addAlert({
            level: "warning",
            system: "Battery",
            message: "Low battery state of charge",
          })
        }
        if (prevData.batterySOC < 5) {
          addAlert({
            level: "critical",
            system: "Battery",
            message: "Critical battery level - seek charging station",
          })
        }
        if (Math.abs(prevData.cellMaxVoltage - prevData.cellMinVoltage) > 0.1) {
          addAlert({
            level: "error",
            system: "Electrical",
            message: "Cell voltage imbalance detected",
          })
        }
        if (prevData.inverterTemp > 70) {
          addAlert({
            level: "warning",
            system: "Inverter",
            message: "Inverter temperature high",
          })
        }

        return prevData
      })
    }

    const alertInterval = setInterval(checkAlerts, 5000)
    return () => clearInterval(alertInterval)
  }, [isSimulating])

  const addAlert = (alert: Omit<Alert, "id" | "timestamp">) => {
    const newAlert: Alert = {
      ...alert,
      id: `${Date.now()}-${Math.random()}`,
      timestamp: new Date(),
    }
    setAlerts((prev) => [newAlert, ...prev].slice(0, 50))
  }

  return (
    <TelemetryContext.Provider value={{ data, alerts, isSimulating, setIsSimulating, addAlert }}>
      {children}
    </TelemetryContext.Provider>
  )
}

export function useTelemetry() {
  const context = useContext(TelemetryContext)
  if (!context) {
    throw new Error("useTelemetry must be used within TelemetryProvider")
  }
  return context
}
