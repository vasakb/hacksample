'use client'

import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'
import { Incident } from '@/lib/types'
import { TrendingUp } from 'lucide-react'

interface StatsProps {
  incidents: Incident[]
}

export function Statistics({ incidents }: StatsProps) {
  // Calculate stats
  const severityDistribution = incidents.reduce(
    (acc, inc) => {
      const existing = acc.find((item) => item.name === inc.severity)
      if (existing) {
        existing.value += 1
      } else {
        acc.push({ name: inc.severity.toUpperCase(), value: 1 })
      }
      return acc
    },
    [] as { name: string; value: number }[]
  )

  const incidentTypeDistribution = incidents.reduce(
    (acc, inc) => {
      const existing = acc.find((item) => item.name === inc.type)
      if (existing) {
        existing.value += 1
      } else {
        acc.push({ name: inc.type.toUpperCase(), value: 1 })
      }
      return acc
    },
    [] as { name: string; value: number }[]
  )

  // Timeline data
  const timelineData = Array.from({ length: 12 }, (_, i) => ({
    time: `${i}:00`,
    incidents: Math.floor(Math.random() * incidents.length + 1),
    sos: Math.floor(Math.random() * 5 + 1),
  }))

  const colors = ['#00ffff', '#ff006e', '#ffd700', '#39ff14', '#00d4ff', '#ff3366']

  const chartConfig = {
    margin: { top: 10, right: 10, left: -20, bottom: 10 },
    colors: { text: '#00ffff', stroke: '#00ffff', fill: '#1a1f3a', grid: '#1f2a47' },
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 h-full">
      {/* Severity Distribution */}
      <div className="border-glow bg-cyberpunk-bg/60 backdrop-blur-sm rounded-sm p-4">
        <div className="flex items-center gap-2 mb-4 pb-3 border-b border-cyan-400/20">
          <TrendingUp className="w-4 h-4 text-cyan-400" />
          <h3 className="text-sm font-bold glow-cyan font-tech">SEVERITY DISTRIBUTION</h3>
        </div>
        <ResponsiveContainer width="100%" height={200}>
          <PieChart>
            <Pie
              data={severityDistribution}
              cx="50%"
              cy="50%"
              innerRadius={40}
              outerRadius={70}
              paddingAngle={2}
              dataKey="value"
            >
              {severityDistribution.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: '#0a0e27',
                border: '1px solid #00ffff',
                borderRadius: '4px',
              }}
              labelStyle={{ color: '#00ffff' }}
            />
          </PieChart>
        </ResponsiveContainer>
        <div className="grid grid-cols-2 gap-2 mt-4 text-xs">
          {severityDistribution.map((item) => (
            <div key={item.name} className="text-cyan-400 font-tech">
              <span className="text-muted-foreground">{item.name}:</span> {item.value}
            </div>
          ))}
        </div>
      </div>

      {/* Incident Type Distribution */}
      <div className="border-glow bg-cyberpunk-bg/60 backdrop-blur-sm rounded-sm p-4">
        <div className="flex items-center gap-2 mb-4 pb-3 border-b border-cyan-400/20">
          <TrendingUp className="w-4 h-4 text-cyan-400" />
          <h3 className="text-sm font-bold glow-cyan font-tech">INCIDENT TYPES</h3>
        </div>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={incidentTypeDistribution}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(0, 255, 255, 0.1)" />
            <XAxis dataKey="name" stroke="#00d4ff" style={{ fontSize: '10px' }} />
            <YAxis stroke="#00d4ff" style={{ fontSize: '10px' }} />
            <Tooltip
              contentStyle={{
                backgroundColor: '#0a0e27',
                border: '1px solid #00ffff',
                borderRadius: '4px',
              }}
              labelStyle={{ color: '#00ffff' }}
            />
            <Bar dataKey="value" fill="#00ffff" radius={[2, 2, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Timeline */}
      <div className="border-glow bg-cyberpunk-bg/60 backdrop-blur-sm rounded-sm p-4 lg:col-span-2">
        <div className="flex items-center gap-2 mb-4 pb-3 border-b border-cyan-400/20">
          <TrendingUp className="w-4 h-4 text-cyan-400" />
          <h3 className="text-sm font-bold glow-cyan font-tech">ACTIVITY TIMELINE</h3>
        </div>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={timelineData}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(0, 255, 255, 0.1)" />
            <XAxis dataKey="time" stroke="#00d4ff" style={{ fontSize: '10px' }} />
            <YAxis stroke="#00d4ff" style={{ fontSize: '10px' }} />
            <Tooltip
              contentStyle={{
                backgroundColor: '#0a0e27',
                border: '1px solid #00ffff',
                borderRadius: '4px',
              }}
              labelStyle={{ color: '#00ffff' }}
            />
            <Legend wrapperStyle={{ color: '#00ffff' }} />
            <Line
              type="monotone"
              dataKey="incidents"
              stroke="#00ffff"
              dot={false}
              strokeWidth={2}
            />
            <Line
              type="monotone"
              dataKey="sos"
              stroke="#ff006e"
              dot={false}
              strokeWidth={2}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
