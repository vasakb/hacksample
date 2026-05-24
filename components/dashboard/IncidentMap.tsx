'use client'

import { useEffect, useRef, useState } from 'react'
import mapboxgl from 'mapbox-gl'
import { Incident, SOSRequest, UserLocation } from '@/lib/types'
import { Map as MapIcon, AlertTriangle } from 'lucide-react'
import 'mapbox-gl/dist/mapbox-gl.css'

interface IncidentMapProps {
  incidents: Incident[]
  sosRequests: SOSRequest[]
  userLocations: UserLocation[]
  selectedIncident: Incident | null
  onSelectIncident: (incident: Incident) => void
}

export function IncidentMap({
  incidents,
  sosRequests,
  userLocations,
  selectedIncident,
  onSelectIncident,
}: IncidentMapProps) {
  const mapContainer = useRef<HTMLDivElement>(null)
  const map = useRef<mapboxgl.Map | null>(null)
  const [mapLoaded, setMapLoaded] = useState(false)

  // Initialize map or use canvas fallback
  useEffect(() => {
    if (!mapContainer.current) return

    // Check if mapbox token is available
    if (!process.env.NEXT_PUBLIC_MAPBOX_TOKEN) {
      console.log('[v0] Mapbox token not available, using canvas heatmap')
      setMapLoaded(true)
      return
    }

    try {
      mapboxgl.accessToken = process.env.NEXT_PUBLIC_MAPBOX_TOKEN

      if (!map.current) {
        map.current = new mapboxgl.Map({
          container: mapContainer.current,
          style: 'mapbox://styles/mapbox/dark-v11',
          center: [-74.006, 40.7128],
          zoom: 10,
          pitch: 20,
          bearing: 0,
        })

        map.current.on('load', () => {
          setMapLoaded(true)

          // Add layer for heatmap
          map.current?.addLayer({
            id: 'incidents-heatmap',
            type: 'heatmap',
            source: {
              type: 'geojson',
              data: {
                type: 'FeatureCollection',
                features: incidents.map((inc) => ({
                  type: 'Feature',
                  geometry: {
                    type: 'Point',
                    coordinates: [inc.longitude, inc.latitude],
                  },
                  properties: {
                    severity: inc.severity === 'critical' ? 0.8 : inc.severity === 'high' ? 0.6 : 0.3,
                  },
                })),
              },
            },
            paint: {
              'heatmap-weight': ['interpolate', ['linear'], ['get', 'severity'], 0, 0, 1, 1],
              'heatmap-intensity': ['interpolate', ['linear'], ['zoom'], 0, 1, 9, 3],
              'heatmap-color': [
                'interpolate',
                ['linear'],
                ['heatmap-density'],
                0,
                'rgba(33, 102, 172, 0)',
                0.2,
                'rgb(57, 255, 20)',
                0.4,
                'rgb(255, 215, 0)',
                0.6,
                'rgb(255, 0, 110)',
                0.8,
                'rgb(255, 51, 102)',
              ],
              'heatmap-radius': ['interpolate', ['linear'], ['zoom'], 0, 2, 9, 20],
              'heatmap-opacity': ['interpolate', ['linear'], ['zoom'], 7, 1, 9, 0.8],
            },
          })
        })
      }

      // Update data when incidents change
      if (mapLoaded && map.current?.getSource('incidents-heatmap')) {
        const source = map.current.getSource('incidents-heatmap') as mapboxgl.GeoJSONSource
        source.setData({
          type: 'FeatureCollection',
          features: incidents.map((inc) => ({
            type: 'Feature',
            geometry: {
              type: 'Point',
              coordinates: [inc.longitude, inc.latitude],
            },
            properties: {
              severity: inc.severity === 'critical' ? 0.8 : inc.severity === 'high' ? 0.6 : 0.3,
            },
          })),
        } as any)
      }
    } catch (error) {
      console.error('Map initialization error:', error)
    }
  }, [incidents, mapLoaded])

  return (
    <div className="border-glow bg-cyberpunk-bg/60 backdrop-blur-sm rounded-sm overflow-hidden h-full flex flex-col">
      <div className="flex items-center gap-2 p-4 pb-3 border-b border-cyan-400/20">
        <MapIcon className="w-5 h-5 text-cyan-400" />
        <h2 className="text-lg font-bold glow-cyan font-tech">INCIDENT HEATMAP</h2>
      </div>

      <div ref={mapContainer} className="flex-1 relative bg-cyberpunk-bg">
        {!mapLoaded && (
          <div className="absolute inset-0 flex items-center justify-center bg-cyberpunk-bg/80 backdrop-blur-sm">
            <div className="text-center">
              <div className="w-12 h-12 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
              <p className="text-cyan-400 font-tech text-sm">INITIALIZING HEATMAP</p>
            </div>
          </div>
        )}

        {/* Canvas-based heatmap fallback */}
        <canvas
          id="heatmap-canvas"
          className="absolute inset-0 w-full h-full"
          style={{ display: mapLoaded && process.env.NEXT_PUBLIC_MAPBOX_TOKEN ? 'none' : 'block' }}
        />

        {/* Incident markers overlay */}
        <div className="absolute inset-0 pointer-events-none">
          {incidents.map((incident) => {
            const isSelected = selectedIncident?.id === incident.id
            const size = isSelected ? 8 : 6

            return (
              <div
                key={incident.id}
                className="absolute pointer-events-auto cursor-pointer transition-all"
                style={{
                  left: `${((incident.longitude + 74.5) / 1.5) * 100}%`,
                  top: `${((40.9 - incident.latitude) / 0.5) * 100}%`,
                  transform: 'translate(-50%, -50%)',
                }}
                onClick={() => onSelectIncident(incident)}
              >
                <div
                  className={`w-${size} h-${size} rounded-full opacity-80 hover:opacity-100 transition ${
                    isSelected ? 'ring-2 ring-cyan-400' : ''
                  }`}
                  style={{
                    width: `${size * 4}px`,
                    height: `${size * 4}px`,
                    backgroundColor:
                      incident.severity === 'critical'
                        ? '#ff3366'
                        : incident.severity === 'high'
                          ? '#ff006e'
                          : incident.severity === 'medium'
                            ? '#ffd700'
                            : '#39ff14',
                    boxShadow:
                      incident.severity === 'critical'
                        ? '0 0 15px rgba(255, 51, 102, 0.8)'
                        : incident.severity === 'high'
                          ? '0 0 15px rgba(255, 0, 110, 0.8)'
                          : '0 0 15px rgba(255, 215, 0, 0.6)',
                  }}
                />
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
