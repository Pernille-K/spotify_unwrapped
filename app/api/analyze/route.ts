import { NextRequest, NextResponse } from 'next/server'
import { getTopArtists, getTopGenres, getTopSongs, getListeningOverTime, getListeningByHour } from '@/lib/db/analyze'
import { getAuthenticatedUser } from '@/lib/utils/getAuthenticatedUser'
import { formatListeningOverTime, formatListeningByHour } from '@/lib/utils/formatStats'

export async function GET(req: NextRequest) {
  const userId = await getAuthenticatedUser()
  if (!userId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const from = req.nextUrl.searchParams.get('from') ?? undefined
  const to = req.nextUrl.searchParams.get('to') ?? undefined

  try {
    const [tracks, artists, genres, listeningOverTime, listeningByHour] = await Promise.all([
      getTopSongs({ from, to }),
      getTopArtists({ from, to }),
      getTopGenres({ from, to }),
      getListeningOverTime({ from, to }),
      getListeningByHour({ from, to }),
    ])

    return NextResponse.json({
      from: from ?? null,
      to: to ?? null,
      tracks,
      artists,
      genres,
      listeningOverTime: formatListeningOverTime(listeningOverTime),
      listeningByHour: formatListeningByHour(listeningByHour),
    })
  } catch (error) {
    console.error('Error fetching analytics:', error)
    return NextResponse.json({ error: 'Failed to fetch analytics' }, { status: 500 })
  }
}
