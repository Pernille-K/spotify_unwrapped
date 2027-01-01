import { NextResponse } from 'next/server'
import { getAllTracks } from '@/lib/db/track'
import { getValidAccessToken } from '@/lib/utils/getValidAccessToken'
import fetchAndSaveRecentlyPlayedTracks from '@/lib/utils/trackUtils'
import { getAuthenticatedUser } from '@/lib/utils/getAuthenticatedUser'
// Syncs new plays from Spotify into the database
// This route fetches the user's recently played tracks from Spotify, saves them to the database, and returns them as a JSON response
// Calls getValidAccessToken() (auto-refreshing if needed), pulls up to your last 50 plays + each artist's genres from Spotify, saves any new plays to track / artist / genre, and returns your full track history (getAllTracks())
export async function GET() {
  const userId = await getAuthenticatedUser()
  if (!userId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const accessToken = await getValidAccessToken()
    await fetchAndSaveRecentlyPlayedTracks(accessToken)
    const tracks = await getAllTracks()

    return NextResponse.json({ tracks })
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error'

    if (message === 'MISSING_REFRESH_TOKEN' || message.startsWith('No tokens found')) {
      return NextResponse.json({ error: 'Not authenticated with Spotify. Please log in again.' }, { status: 401 })
    }

    console.error('Error in /api/tracks/recently-played:', error)
    return NextResponse.json({ error: 'Failed to fetch recently played tracks' }, { status: 500 })
  }
}
