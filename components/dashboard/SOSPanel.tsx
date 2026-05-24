'use client'

import { SOSRequest } from '@/lib/types'
import { Phone, MapPin, Clock, CheckCircle, AlertCircle } from 'lucide-react'

interface SOSPanelProps {
  requests: SOSRequest[]
  onAcknowledge: (id: string) => void
}

export function SOSPanel({ requests, onAcknowledge }: SOSPanelProps) {
  const activeSOS = requests.filter((r) => r.status === 'active')
  const acknowledgedSOS = requests.filter((r) => r.status === 'acknowledged')

  return (
    <div className="border border-gray-700 bg-gray-900/50 backdrop-blur-sm rounded-sm p-4 h-full flex flex-col">
      <div className="flex items-center gap-2 mb-4 pb-3 border-b border-gray-700">
        <Phone className="w-5 h-5 text-red-500 animate-pulse" />
        <h2 className="text-lg font-bold text-white">
          SOS REQUESTS [{activeSOS.length}]
        </h2>
      </div>

      <div className="flex-1 overflow-y-auto space-y-2">
        {activeSOS.length === 0 && acknowledgedSOS.length === 0 ? (
          <div className="flex items-center justify-center h-full text-gray-400">
            <p className="text-sm">NO ACTIVE SOS REQUESTS</p>
          </div>
        ) : (
          <>
            {/* Active SOS Requests */}
            {activeSOS.map((sos) => (
              <div
                key={sos.id}
                className="border border-red-500/60 bg-red-500/15 p-3 rounded-sm alert-pulse shadow-lg shadow-red-500/20"
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0 animate-pulse" />
                    <span className="text-xs font-bold text-red-400">CRITICAL</span>
                  </div>
                  <button
                    onClick={() => onAcknowledge(sos.id)}
                    className="px-2 py-1 bg-blue-500/40 hover:bg-blue-500/50 text-white text-xs font-medium rounded-sm transition"
                  >
                    ACK
                  </button>
                </div>
                <p className="text-xs text-gray-200 mb-2 line-clamp-2">
                  {sos.message}
                </p>
                <div className="flex items-center gap-2 text-xs text-gray-400">
                  <MapPin className="w-3 h-3" />
                  <span>{sos.latitude.toFixed(4)}, {sos.longitude.toFixed(4)}</span>
                </div>
              </div>
            ))}

            {/* Acknowledged SOS Requests */}
            {acknowledgedSOS.length > 0 && (
              <div className="mt-3 pt-3 border-t border-gray-600">
                <p className="text-xs text-gray-400 font-medium mb-2">
                  ACKNOWLEDGED: {acknowledgedSOS.length}
                </p>
                {acknowledgedSOS.map((sos) => (
                  <div
                    key={sos.id}
                    className="border border-gray-500/50 bg-gray-500/10 p-2 rounded-sm mb-2"
                  >
                    <div className="flex items-center gap-2 text-xs text-gray-300">
                      <CheckCircle className="w-3 h-3 text-green-400" />
                      <span className="line-clamp-1">{sos.message}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
