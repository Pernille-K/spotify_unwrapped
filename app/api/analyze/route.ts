import { NextRequest, NextResponse } from 'next/server'
import {
  getTopArtists,
  getTopGenres,
  getTopSongs,
  getListeningOverTime,
  getListeningByHour,
} from '@/lib/db/analyze'
import { getAuthenticatedUser } from '@/lib/utils/getAuthenticatedUser'
import { formatListeningOverTime, formatListeningByHour } from '@/lib/utils/formatStats'

export async function GET(req: NextRequest) {
  const userId = await getAuthenticatedUser()
  if (!userId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const now = new Date()
  const month = Number(req.nextUrl.searchParams.get('month')) || now.getMonth() + 1
  const year = Number(req.nextUrl.searchParams.get('year')) || now.getFullYear()

  try {
    const [tracks, artists, genres, listeningOverTime, listeningByHour] = await Promise.all([
      getTopSongs({ month, year }),
      getTopArtists({ month, year }),
      getTopGenres({ month, year }),
      getListeningOverTime({ month, year }),
      getListeningByHour({ month, year }),
    ])

    const formattedListeningOverTime = formatListeningOverTime(listeningOverTime)
    const formattedListeningByHour = formatListeningByHour(listeningByHour)

    return NextResponse.json({
      month,
      year,
      tracks,
      artists,
      genres,
      listeningOverTime: formattedListeningOverTime,
      listeningByHour: formattedListeningByHour,
    })
  } catch (error) {
    console.error('Error fetching analytics:', error)
    return NextResponse.json({ error: 'Failed to fetch analytics' }, { status: 500 })
  }
}
