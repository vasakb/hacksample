'use client'

import { Incident } from '@/lib/types'
import { AlertTriangle, MapPin, Users, Clock, Zap, X } from 'lucide-react'
import { useEffect, useState } from 'react'

interface IncidentDetailProps {
  incident: Incident | null
  onClose: () => void
}

export function IncidentDetail({ incident, onClose }: IncidentDetailProps) {
  const [aiAnalysis, setAiAnalysis] = useState<any>(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!incident) return

    const analyzeIncident = async () => {
      setLoading(true)
      try {
        const response = await fetch('/api/analyze-incident', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            type: incident.type,
            description: incident.description,
            affectedPeople: incident.affectedPeople,
          }),
        })
        const data = await response.json()
        setAiAnalysis(data)
      } catch (error) {
        console.error('Analysis error:', error)
        setAiAnalysis({
          score: 60,
          category: 'Emergency',
          recommendedActions: ['Assess situation', 'Contact authorities', 'Evacuate if necessary'],
          summary: 'Ongoing incident assessment',
        })
      } finally {
        setLoading(false)
      }
    }

    analyzeIncident()
  }, [incident?.id])

  if (!incident) return null

  const severityColor =
    incident.severity === 'critical'
      ? 'text-red-500'
      : incident.severity === 'high'
        ? 'text-pink-500'
        : incident.severity === 'medium'
          ? 'text-yellow-400'
          : 'text-green-400'

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="border-glow-danger bg-cyberpunk-bg/95 backdrop-blur-md rounded-sm max-w-md w-full max-h-[80vh] overflow-y-auto">
        <div className="flex items-center justify-between p-4 border-b border-pink-500/20">
          <div className="flex items-center gap-2">
            <AlertTriangle className={`w-5 h-5 ${severityColor}`} />
            <h3 className="text-lg font-bold glow-magenta font-tech">INCIDENT DETAILS</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 hover:bg-pink-500/20 rounded-sm transition"
          >
            <X className="w-5 h-5 text-pink-500" />
          </button>
        </div>

        <div className="p-4 space-y-4">
          {/* Header Info */}
          <div className="bg-cyberpunk-bg/80 p-3 rounded-sm border border-cyan-400/20">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-cyan-400/60 font-tech uppercase">Type</span>
              <span className="text-xs font-bold text-cyan-400 font-tech uppercase">
                {incident.type}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-cyan-400/60 font-tech uppercase">Severity</span>
              <span className={`text-xs font-bold uppercase font-tech ${severityColor}`}>
                {incident.severity}
              </span>
            </div>
          </div>

          {/* Location */}
          <div className="bg-cyberpunk-bg/80 p-3 rounded-sm border border-cyan-400/20">
            <div className="flex items-center gap-2 mb-2">
              <MapPin className="w-4 h-4 text-cyan-400" />
              <span className="text-xs text-cyan-400/60 font-tech uppercase">Location</span>
            </div>
            <p className="text-sm text-cyan-400 font-mono">
              {incident.latitude.toFixed(6)}, {incident.longitude.toFixed(6)}
            </p>
          </div>

          {/* Description */}
          <div className="bg-cyberpunk-bg/80 p-3 rounded-sm border border-cyan-400/20">
            <p className="text-xs text-cyan-400/60 font-tech uppercase mb-2">Description</p>
            <p className="text-xs text-cyan-400">{incident.description}</p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-2">
            <div className="bg-cyberpunk-bg/80 p-3 rounded-sm border border-cyan-400/20">
              <div className="flex items-center gap-2 mb-1">
                <Users className="w-3 h-3 text-cyan-400" />
                <span className="text-xs text-cyan-400/60 font-tech">Affected</span>
              </div>
              <p className="text-lg font-bold glow-cyan font-tech">
                {incident.affectedPeople}
              </p>
            </div>
            <div className="bg-cyberpunk-bg/80 p-3 rounded-sm border border-cyan-400/20">
              <div className="flex items-center gap-2 mb-1">
                <Clock className="w-3 h-3 text-cyan-400" />
                <span className="text-xs text-cyan-400/60 font-tech">Status</span>
              </div>
              <p className="text-xs font-bold text-cyan-400 font-tech uppercase">
                {incident.status}
              </p>
            </div>
          </div>

          {/* AI Analysis */}
          <div className="bg-gradient-to-r from-cyan-500/10 to-pink-500/10 p-3 rounded-sm border border-cyan-400/30">
            <div className="flex items-center gap-2 mb-2">
              <Zap className="w-4 h-4 text-yellow-400" />
              <span className="text-xs font-bold text-yellow-400 font-tech uppercase">
                AI Analysis
              </span>
            </div>
            {loading ? (
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></div>
                <span className="text-xs text-cyan-400/60 font-tech">Analyzing...</span>
              </div>
            ) : aiAnalysis ? (
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-cyan-400/60">Severity Score</span>
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-24 bg-cyberpunk-bg rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-cyan-400 to-pink-500"
                        style={{ width: `${(aiAnalysis.score / 100) * 100}%` }}
                      ></div>
                    </div>
                    <span className="text-xs font-bold text-cyan-400 font-tech">
                      {aiAnalysis.score}%
                    </span>
                  </div>
                </div>
                <div>
                  <p className="text-xs text-cyan-400/60 mb-1">Category: {aiAnalysis.category}</p>
                  <p className="text-xs text-cyan-400">{aiAnalysis.summary}</p>
                </div>
                {aiAnalysis.recommendedActions && (
                  <div>
                    <p className="text-xs text-cyan-400/60 mb-1">Recommended Actions:</p>
                    <ul className="space-y-1">
                      {aiAnalysis.recommendedActions.map((action: string, i: number) => (
                        <li
                          key={i}
                          className="text-xs text-cyan-400/80 flex items-start gap-2"
                        >
                          <span className="text-pink-500 flex-shrink-0">•</span>
                          <span>{action}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  )
}
