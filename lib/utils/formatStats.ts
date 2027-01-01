type RawTimeRow = {
  date: string | Date
  play_count: number
  total_length: string | number
}

type RawHourRow = {
  hour: number
  play_count: number
  total_length: string | number
}

// Convert milliseconds to minutes
export function msToMinutes(ms: string | number) {
  return Math.round(Number(ms) / 60000)
}

// Format listening over time
export function formatListeningOverTime(rows: RawTimeRow[]) {
  return rows.map((row) => ({
    date: new Date(row.date).toLocaleDateString('en-CA'), // "YYYY-MM-DD"
    play_count: row.play_count,
    minutes: msToMinutes(row.total_length),
  }))
}

// Format listening by hour
export function formatListeningByHour(rows: RawHourRow[]) {
  const hours = []

  // Ensure all 24 hours are represented (even if there are no plays for that hour)
  for (let h = 0; h < 24; h++) {
    const found = rows.find((row) => row.hour === h)
    hours.push({
      hour: h,
      play_count: found ? found.play_count : 0,
      minutes: found ? msToMinutes(found.total_length) : 0,
    })
  }

  return hours
}
