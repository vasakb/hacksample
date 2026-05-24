'use client'

import { AlertTriangle, Radio, Shield } from 'lucide-react'

interface HeaderProps {
  activeIncidents: number
  activeSOS: number
  systemStatus: 'online' | 'warning' | 'critical'
}

export function Header({ activeIncidents, activeSOS, systemStatus }: HeaderProps) {
  const statusColor =
    systemStatus === 'critical'
      ? 'text-red-500'
      : systemStatus === 'warning'
        ? 'text-yellow-400'
        : 'text-green-400'

  return (
    <header className="border-b border-glow bg-cyberpunk-bg/80 backdrop-blur-sm">
      <div className="px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <Shield className="w-8 h-8 text-cyan-400" />
              <Radio className="absolute w-4 h-4 text-red-500 animate-pulse -top-1 -right-1" />
            </div>
            <div>
              <h1 className="text-2xl font-bold glow-cyan font-tech">
                COMMAND CENTER
              </h1>
              <p className="text-xs text-cyan-400/60 font-tech">
                Emergency Response System v1.0
              </p>
            </div>
          </div>

          <div className="flex items-center gap-8">
            <div className="text-right">
              <div className="flex items-center gap-2 mb-1">
                <AlertTriangle className="w-4 h-4 text-yellow-400" />
                <span className="text-xs text-cyan-400 font-tech">ACTIVE INCIDENTS</span>
              </div>
              <div className="text-3xl font-bold glow-cyan font-tech">
                {activeIncidents}
              </div>
            </div>

            <div className="h-12 w-px bg-cyan-400/20"></div>

            <div className="text-right">
              <div className="flex items-center gap-2 mb-1">
                <Radio className="w-4 h-4 text-red-500 animate-pulse" />
                <span className="text-xs text-pink-500 font-tech">SOS REQUESTS</span>
              </div>
              <div className="text-3xl font-bold glow-magenta font-tech">
                {activeSOS}
              </div>
            </div>

            <div className="h-12 w-px bg-cyan-400/20"></div>

            <div className="text-right">
              <div className="flex items-center gap-2 mb-1">
                <Shield className={`w-4 h-4 ${statusColor}`} />
                <span className="text-xs uppercase font-tech text-cyan-400/60">System</span>
              </div>
              <div className={`text-sm font-bold uppercase font-tech ${statusColor}`}>
                {systemStatus}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Glowing top border accent */}
      <div className="h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-50"></div>
    </header>
  )
}
