'use client'

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts'

type Artist = {
  name: string
  play_count: number
}

export const TopArtistChart = ({ artists }: { artists: Artist[] }) => {
  if (artists.length === 0) {
    return <p>No artist data yet.</p>
  }
  return (
    <div className="w-full max-w-2xl">
      <BarChart
        layout="vertical"
        style={{ width: '100%', height: '400px' }}
        responsive
        data={artists}
        margin={{ top: 5, right: 20, left: 0, bottom: 5 }}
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
        <Tooltip
          cursor={false}
          contentStyle={{
            backgroundColor: '#18181b',
            border: 'none',
            borderRadius: '5px',
          }}
          itemStyle={{ color: 'var(--color-primary)' }}
        />
        <Legend />
        <Bar
          dataKey="play_count"
          name="Plays"
          fill="var(--color-primary)"
          activeBar={false}
          radius={[0, 5, 5, 0]}
        />
      </BarChart>
    </div>
  )
}
