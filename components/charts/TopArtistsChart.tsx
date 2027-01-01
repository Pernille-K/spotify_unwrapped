'use client'

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, Rectangle } from 'recharts'
import { StatsInfo } from '@/components/StatsInfo'
import { useState } from 'react'

type Artist = {
  name: string
  play_count: number
}

export const TopArtistChart = ({ artists }: { artists: Artist[] }) => {
  const [hovered, setHovered] = useState<Artist | null>(null)

  if (artists.length === 0) {
    return <p>No artist data yet.</p>
  }

  return (
    <div className="card max-w-xl p-4">
      <h2 className="card-title">Top Artists</h2>
      <BarChart
        layout="vertical"
        style={{ width: '100%', height: '300px' }}
        responsive
        data={artists}
        margin={{ top: 5, right: 20, left: 0, bottom: 5 }}
        onMouseMove={(state) => {
          const raw = state?.activeTooltipIndex
          if (raw == null) return
          const index = Number(raw)
          if (!Number.isNaN(index) && artists[index]) {
            setHovered(artists[index])
          }
        }}
        onMouseLeave={() => setHovered(null)}
      >
        <CartesianGrid strokeDasharray="1 1" strokeOpacity="0.2" />
        <XAxis type="number" />
        <YAxis
          type="category"
          dataKey="name"
          width={120}
          interval={0}
          tick={{ fontSize: 14, fill: 'var(--color-muted)' }}
          tickFormatter={(name: string) => (name.length > 16 ? `${name.slice(0, 15)}…` : name)}
        />
        <Tooltip content={() => null} cursor={{ fill: 'var(--color-secondary)', opacity: 0.4 }} />
        <Legend />
        <Bar
          dataKey="play_count"
          name="Plays"
          fill="var(--color-primary)"
          activeBar={false}
          shape={(props) => (
            <Rectangle
              {...props}
              radius={[0, 5, 5, 0]}
              fill="var(--color-primary)"
              fillOpacity={props.index === 0 ? 1 : 0.45}
            />
          )}
        />
      </BarChart>
      <StatsInfo
        label={hovered?.name}
        value={hovered ? `${hovered.play_count} plays` : null}
        placeholder="Hover over a bar to inspect an artist"
      />
    </div>
  )
}
