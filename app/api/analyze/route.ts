import { NextRequest, NextResponse } from 'next/server'
import { getTopArtists, getTopGenres, getTopSongs } from '@/lib/db/analyze'
import { getAuthenticatedUser } from '@/lib/utils/getAuthenticatedUser'

export async function GET(req: NextRequest) {
  const userId = await getAuthenticatedUser()
  if (!userId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const now = new Date()
  const month = Number(req.nextUrl.searchParams.get('month')) || now.getMonth() + 1
  const year = Number(req.nextUrl.searchParams.get('year')) || now.getFullYear()

  try {
    const [tracks, artists, genres] = await Promise.all([
      getTopSongs({ month, year }),
      getTopArtists({ month, year }),
      getTopGenres({ month, year }),
    ])

    return NextResponse.json({ month, year, tracks, artists, genres })
  } catch (error) {
    console.error('Error fetching analytics:', error)
    return NextResponse.json({ error: 'Failed to fetch analytics' }, { status: 500 })
  }
}
