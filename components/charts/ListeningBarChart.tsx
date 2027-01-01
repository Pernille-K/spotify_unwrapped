'use client'

type HourData = {
  hour: number
  play_count: number
  minutes: number
}

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Rectangle,
} from 'recharts'
import { StatsInfo } from '@/components/StatsInfo'
import { useState } from 'react'

export function ListeningBarChart({ data }: { data: HourData[] }) {
  const [hovered, setHovered] = useState<HourData | null>(null)

  const peakMinutes = Math.max(0, ...data.map((d) => d.minutes))

  return (
    <div className="flex w-full flex-col items-center">
      <div className="h-64 w-full min-w-0">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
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
            <XAxis dataKey="hour" tickFormatter={(h) => `${h}`} minTickGap={12} />
            <YAxis width={35} />
            <Tooltip
              content={() => null}
              cursor={{ fill: 'var(--color-secondary)', opacity: 0.4 }}
            />

            <Bar
              dataKey="minutes"
              shape={(props) => {
                const isPeak = peakMinutes > 0 && props.payload?.minutes === peakMinutes
                return (
                  <Rectangle
                    {...props}
                    radius={[4, 4, 0, 0]}
                    fill="var(--color-primary)"
                    fillOpacity={isPeak ? 1 : 0.45}
                  />
                )
              }}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <StatsInfo
        label={hovered ? `${String(hovered.hour).padStart(2, '0')}:00` : null}
        value={hovered ? `${hovered.minutes} min (${hovered.play_count} plays)` : null}
        placeholder="Hover over a bar to inspect an hour"
      />
    </div>
  )
}
