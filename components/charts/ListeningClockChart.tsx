'use client'

import { useState } from 'react'
import {
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar,
  Tooltip,
} from 'recharts'
import { StatsInfo } from '@/components/StatsInfo'

type HourData = {
  hour: number
  play_count: number
  minutes: number
}

const HOURS = Array.from({ length: 24 }, (_, i) => i)

export function ListeningClockChart({ data }: { data: HourData[] }) {
  const [hovered, setHovered] = useState<HourData | null>(null)

  return (
    <div className="flex flex-col items-center">
      <div className="relative h-72 w-72">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart
            data={data}
            outerRadius="75%"
            startAngle={90}
            endAngle={-270}
            margin={{ top: 0, right: 0, bottom: 0, left: 0 }}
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
            <PolarGrid gridType="circle" stroke="transparent" fill="white" />
            <PolarAngleAxis
              dataKey="hour"
              tick={{ fontSize: 11, fill: 'var(--color-muted)' }}
              tickFormatter={(h) => `${h}`}
            />
            <Tooltip
              content={() => null}
              cursor={{ stroke: 'black', strokeWidth: 2, strokeLinecap: 'round' }}
            />
            <Radar
              dataKey="minutes"
              stroke="var(--color-primary)"
              strokeWidth={1}
              fill="var(--color-primary)"
              fillOpacity={0.4}
            />
          </RadarChart>
        </ResponsiveContainer>

        {/* Clock ticks + center pin */}
        <svg
          viewBox="0 0 100 100"
          className="pointer-events-none absolute inset-0 z-10 h-full w-full"
        >
          {HOURS.map((h) => {
            const angle = (h / 24) * 2 * Math.PI - Math.PI / 2
            const isMajor = h % 6 === 0 // Longer ticks at 0, 6, 12, 18
            const rOuter = 37.5
            const rInner = isMajor ? 33.5 : 35.5

            return (
              <line
                key={h}
                x1={50 + rInner * Math.cos(angle)}
                y1={50 + rInner * Math.sin(angle)}
                x2={50 + rOuter * Math.cos(angle)}
                y2={50 + rOuter * Math.sin(angle)}
                stroke={isMajor ? '#171717' : '#a3a3a3'}
                strokeWidth={isMajor ? 0.9 : 0.5}
                strokeLinecap="round"
              />
            )
          })}

          <circle cx="50" cy="50" r="1.8" fill="black" />
        </svg>
      </div>

      <StatsInfo
        label={hovered ? `${String(hovered.hour).padStart(2, '0')}:00` : null}
        value={hovered ? `${hovered.minutes} min (${hovered.play_count} plays)` : null}
        placeholder="Hover over the clock to inspect an hour"
      />
    </div>
  )
}
