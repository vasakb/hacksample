'use client'

import { useEffect, useState } from 'react'
import { Header } from '@/components/dashboard/Header'
import { SOSPanel } from '@/components/dashboard/SOSPanel'
import { IncidentMap } from '@/components/dashboard/IncidentMap'
import { Statistics } from '@/components/dashboard/Statistics'
import { IncidentDetail } from '@/components/dashboard/IncidentDetail'
import { AlertBroadcaster } from '@/components/dashboard/AlertBroadcaster'
import {
  Incident,
  SOSRequest,
  UserLocation,
  generateMockIncident,
  generateMockSOSRequest,
  generateMockUserLocation,
} from '@/lib/types'

export default function Dashboard() {
  const [incidents, setIncidents] = useState<Incident[]>([])
  const [sosRequests, setSosRequests] = useState<SOSRequest[]>([])
  const [userLocations, setUserLocations] = useState<UserLocation[]>([])
  const [selectedIncident, setSelectedIncident] = useState<Incident | null>(null)
  const [systemStatus, setSystemStatus] = useState<'online' | 'warning' | 'critical'>('online')

  // Initialize with demo data
  useEffect(() => {
    const initialIncidents = Array.from({ length: 8 }, () => generateMockIncident())
    const initialSOS = Array.from({ length: 3 }, () => generateMockSOSRequest())
    const initialLocations = Array.from({ length: 12 }, () => generateMockUserLocation())

    setIncidents(initialIncidents)
    setSosRequests(initialSOS)
    setUserLocations(initialLocations)
  }, [])

  // Simulate real-time updates
  useEffect(() => {
    const incidentInterval = setInterval(() => {
      setIncidents((prev) => {
        // 30% chance to add new incident
        if (Math.random() < 0.3) {
          return [...prev.slice(-20), generateMockIncident()]
        }
        // 20% chance to remove resolved incident
        if (prev.length > 3 && Math.random() < 0.2) {
          return prev.slice(1)
        }
        return prev
      })
    }, 3000)

    const sosInterval = setInterval(() => {
      setSosRequests((prev) => {
        if (Math.random() < 0.4) {
          return [...prev.slice(-10), generateMockSOSRequest()]
        }
        if (prev.length > 1 && Math.random() < 0.3) {
          const newSOS = [...prev]
          const randomIndex = Math.floor(Math.random() * newSOS.length)
          if (newSOS[randomIndex].status === 'active') {
            newSOS[randomIndex] = { ...newSOS[randomIndex], status: 'acknowledged' }
          }
          return newSOS
        }
        return prev
      })
    }, 2000)

    const statusInterval = setInterval(() => {
      setSystemStatus(
        incidents.length > 15
          ? 'critical'
          : incidents.length > 10
            ? 'warning'
            : 'online'
      )
    }, 5000)

    return () => {
      clearInterval(incidentInterval)
      clearInterval(sosInterval)
      clearInterval(statusInterval)
    }
  }, [incidents.length])

  const handleAcknowledgeSOS = (id: string) => {
    setSosRequests((prev) =>
      prev.map((sos) =>
        sos.id === id ? { ...sos, status: 'acknowledged' as const } : sos
      )
    )
  }

  const handleBroadcastAlert = (message: string, priority: string) => {
    console.log(`[v0] Alert Broadcast [${priority.toUpperCase()}]: ${message}`)
  }

  const activeSOS = sosRequests.filter((r) => r.status === 'active').length

  return (
    <div className="min-h-screen bg-cyberpunk-bg text-foreground overflow-hidden flex flex-col">
      {/* Header */}
      <Header
        activeIncidents={incidents.length}
        activeSOS={activeSOS}
        systemStatus={systemStatus}
      />

      {/* Main Grid */}
      <div className="flex-1 overflow-hidden grid grid-cols-1 lg:grid-cols-4 gap-4 p-4">
        {/* Left Panel - SOS & Broadcaster */}
        <div className="grid grid-rows-2 gap-4 lg:col-span-1">
          <SOSPanel requests={sosRequests} onAcknowledge={handleAcknowledgeSOS} />
          <AlertBroadcaster onBroadcast={handleBroadcastAlert} />
        </div>

        {/* Center - Map */}
        <div className="lg:col-span-2 min-h-[400px] lg:min-h-auto">
          <IncidentMap
            incidents={incidents}
            sosRequests={sosRequests}
            userLocations={userLocations}
            selectedIncident={selectedIncident}
            onSelectIncident={setSelectedIncident}
          />
        </div>

        {/* Right Panel - Statistics */}
        <div className="lg:col-span-1 min-h-[400px] lg:min-h-auto">
          <Statistics incidents={incidents} />
        </div>
      </div>

      {/* Incident Detail Modal */}
      <IncidentDetail
        incident={selectedIncident}
        onClose={() => setSelectedIncident(null)}
      />

      {/* Scanlines overlay */}
      <div className="fixed inset-0 pointer-events-none scanlines"></div>
    </div>
  )
}
