'use client'

import { useState } from 'react'
import { Send, AlertTriangle, Volume2 } from 'lucide-react'

interface AlertBroadcasterProps {
  onBroadcast: (message: string, priority: string) => void
}

export function AlertBroadcaster({ onBroadcast }: AlertBroadcasterProps) {
  const [message, setMessage] = useState('')
  const [priority, setPriority] = useState('high')
  const [broadcasted, setBroadcasted] = useState<string[]>([])

  const handleBroadcast = () => {
    if (message.trim()) {
      onBroadcast(message, priority)
      setBroadcasted((prev) => [
        ...prev,
        `[${new Date().toLocaleTimeString()}] ${priority.toUpperCase()}: ${message}`,
      ])
      setMessage('')
    }
  }

  return (
    <div className="border-glow bg-cyberpunk-bg/60 backdrop-blur-sm rounded-sm p-4 h-full flex flex-col">
      <div className="flex items-center gap-2 mb-4 pb-3 border-b border-cyan-400/20">
        <Volume2 className="w-5 h-5 text-cyan-400" />
        <h2 className="text-lg font-bold glow-cyan font-tech">BROADCAST ALERT</h2>
      </div>

      <div className="flex-1 flex flex-col gap-3">
        {/* Priority selector */}
        <div>
          <label className="text-xs text-cyan-400/60 font-tech uppercase mb-2 block">
            Priority Level
          </label>
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="w-full bg-cyberpunk-bg border border-cyan-400/30 text-cyan-400 px-3 py-2 text-sm rounded-sm focus:outline-none focus:border-cyan-400 font-tech"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
            <option value="critical">Critical</option>
          </select>
        </div>

        {/* Message input */}
        <div className="flex-1 flex flex-col">
          <label className="text-xs text-cyan-400/60 font-tech uppercase mb-2">Message</label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Enter emergency alert message..."
            className="flex-1 bg-cyberpunk-bg border border-cyan-400/30 text-cyan-400 placeholder-cyan-400/30 px-3 py-2 text-sm rounded-sm focus:outline-none focus:border-cyan-400 font-tech resize-none"
          />
        </div>

        {/* Broadcast button */}
        <button
          onClick={handleBroadcast}
          disabled={!message.trim()}
          className="w-full bg-pink-500/30 hover:bg-pink-500/40 disabled:bg-muted text-pink-400 disabled:text-muted-foreground px-4 py-2 rounded-sm font-tech text-sm font-bold uppercase transition flex items-center justify-center gap-2"
        >
          <Send className="w-4 h-4" />
          Broadcast
        </button>
      </div>

      {/* Broadcast history */}
      {broadcasted.length > 0 && (
        <div className="mt-4 pt-4 border-t border-cyan-400/20">
          <p className="text-xs text-cyan-400/60 font-tech uppercase mb-2">
            Recent Broadcasts ({broadcasted.length})
          </p>
          <div className="space-y-1 max-h-32 overflow-y-auto">
            {broadcasted.slice(-3).reverse().map((broadcast, i) => (
              <div key={i} className="text-xs text-cyan-400/70 font-tech border-l-2 border-cyan-400/30 pl-2 py-1">
                {broadcast}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
