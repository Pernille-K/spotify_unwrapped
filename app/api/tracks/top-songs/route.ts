import { NextResponse } from 'next/server'
import { getTopSongs } from '@/lib/db/analyze'
import { getAuthenticatedUser } from '@/lib/utils/getAuthenticatedUser'
// TODO: think this can be deleted now?
// Uses getTopSongs from db/track.ts to fetch the most played (top) songs and return them as a JSON response
export async function GET() {
  const userId = await getAuthenticatedUser()
  if (!userId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const songs = await getTopSongs()
    return NextResponse.json(songs)
  } catch (error) {
    console.error('Error fetching top songs:', error)
    return NextResponse.json({ error: 'Failed to fetch top songs' }, { status: 500 })
  }
}
