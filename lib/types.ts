export interface Incident {
  id: string
  latitude: number
  longitude: number
  type: 'fire' | 'flood' | 'earthquake' | 'accident' | 'medical' | 'hazmat'
  severity: 'low' | 'medium' | 'high' | 'critical'
  description: string
  timestamp: number
  affectedPeople: number
  status: 'active' | 'responding' | 'contained' | 'resolved'
  aiAnalysis?: {
    score: number
    category: string
    recommendedActions: string[]
  }
}

export interface SOSRequest {
  id: string
  userId: string
  latitude: number
  longitude: number
  message: string
  timestamp: number
  status: 'active' | 'acknowledged' | 'resolved'
  priority: 'low' | 'medium' | 'high' | 'critical'
}

export interface UserLocation {
  id: string
  userId: string
  latitude: number
  longitude: number
  status: 'safe' | 'at-risk' | 'injured' | 'missing'
  lastUpdate: number
}

export const incidentTypes = [
  { type: 'fire' as const, label: 'Fire', color: '#ff3366' },
  { type: 'flood' as const, label: 'Flood', color: '#00d4ff' },
  { type: 'earthquake' as const, label: 'Earthquake', color: '#ffd700' },
  { type: 'accident' as const, label: 'Accident', color: '#ff006e' },
  { type: 'medical' as const, label: 'Medical', color: '#39ff14' },
  { type: 'hazmat' as const, label: 'Hazmat', color: '#ffaa00' },
]

const cityAreas = [
  { lat: 40.7128, lng: -74.006, city: 'Manhattan' },
  { lat: 40.6782, lng: -73.9442, city: 'Brooklyn' },
  { lat: 40.7282, lng: -73.7949, city: 'Queens' },
  { lat: 40.5795, lng: -73.9740, city: 'Staten Island' },
  { lat: 40.8448, lng: -73.8648, city: 'Bronx' },
]

export function generateMockIncident(): Incident {
  const area = cityAreas[Math.floor(Math.random() * cityAreas.length)]
  const variation = 0.05
  
  return {
    id: `incident-${Date.now()}-${Math.random()}`,
    latitude: area.lat + (Math.random() - 0.5) * variation,
    longitude: area.lng + (Math.random() - 0.5) * variation,
    type: ['fire', 'flood', 'earthquake', 'accident', 'medical', 'hazmat'][
      Math.floor(Math.random() * 6)
    ] as Incident['type'],
    severity: ['low', 'medium', 'high', 'critical'][Math.floor(Math.random() * 4)] as Incident['severity'],
    description: `Incident reported in ${area.city}`,
    timestamp: Date.now(),
    affectedPeople: Math.floor(Math.random() * 500),
    status: ['active', 'responding', 'contained'][Math.floor(Math.random() * 3)] as Incident['status'],
  }
}

export function generateMockSOSRequest(): SOSRequest {
  const area = cityAreas[Math.floor(Math.random() * cityAreas.length)]
  const variation = 0.02
  
  return {
    id: `sos-${Date.now()}-${Math.random()}`,
    userId: `user-${Math.floor(Math.random() * 10000)}`,
    latitude: area.lat + (Math.random() - 0.5) * variation,
    longitude: area.lng + (Math.random() - 0.5) * variation,
    message: 'Emergency assistance needed',
    timestamp: Date.now(),
    status: 'active',
    priority: ['high', 'critical'][Math.floor(Math.random() * 2)] as SOSRequest['priority'],
  }
}

export function generateMockUserLocation(): UserLocation {
  const area = cityAreas[Math.floor(Math.random() * cityAreas.length)]
  const variation = 0.03
  
  return {
    id: `loc-${Date.now()}-${Math.random()}`,
    userId: `user-${Math.floor(Math.random() * 10000)}`,
    latitude: area.lat + (Math.random() - 0.5) * variation,
    longitude: area.lng + (Math.random() - 0.5) * variation,
    status: ['safe', 'at-risk', 'injured'][Math.floor(Math.random() * 3)] as UserLocation['status'],
    lastUpdate: Date.now(),
  }
}

export const severityScores = {
  critical: { min: 80, max: 100, label: 'CRITICAL', color: '#ff3366' },
  high: { min: 60, max: 79, label: 'HIGH', color: '#ff006e' },
  medium: { min: 40, max: 59, label: 'MEDIUM', color: '#ffd700' },
  low: { min: 0, max: 39, label: 'LOW', color: '#39ff14' },
}
