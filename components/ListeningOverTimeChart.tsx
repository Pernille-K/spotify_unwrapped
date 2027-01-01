'use client'

import { useState } from 'react'
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts'
import { StatsInfo } from '@/components/StatsInfo'

type TimeData = {
  date: string
  play_count: number
  minutes: number
}

function formatDate(date: string) {
  return new Date(`${date}T00:00:00`).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  })
}

export function ListeningOverTimeChart({ data }: { data: TimeData[] }) {
  const [hovered, setHovered] = useState<TimeData | null>(null)

  if (data.length === 0) {
    return <p className="text-muted text-sm">No listening history yet.</p>
  }

  return (
    <div className="card max-w-3xl p-4">
      <h2 className="card-title">Listening Over Time</h2>

      <div className="h-72 w-full min-w-0">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            onMouseMove={(state) => {
              const raw = state?.activeTooltipIndex
              if (raw == null) return
              const index = Number(raw)
              if (!Number.isNaN(index) && data[index]) {
                setHovered(data[index])
              }
            }}
            onMouseLeave={() => setHovered(null)}
          >
            <CartesianGrid strokeDasharray="1 1" strokeOpacity={0.2} />
            <XAxis
              dataKey="date"
              tickFormatter={formatDate}
              minTickGap={20}
              tickLine={false}
              axisLine={false}
            />
            <YAxis width={35} tickLine={false} axisLine={false} />
            <Tooltip
              content={() => null}
              cursor={{ stroke: 'var(--color-muted)', strokeDasharray: '3 3' }}
            />
            <Area
              type="monotone"
              dataKey="minutes"
              stroke="var(--color-primary)"
              strokeWidth={2}
              fill="var(--color-primary)"
              fillOpacity={0.25}
              dot={data.length === 1}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <StatsInfo
        label={hovered ? formatDate(hovered.date) : null}
        value={hovered ? `${hovered.minutes} min (${hovered.play_count} plays)` : null}
        placeholder="Hover over the chart to inspect a day"
      />
    </div>
  )
}
