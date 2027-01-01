export const dynamic = 'force-dynamic'

import { getAuthenticatedUser } from '@/lib/utils/getAuthenticatedUser'
import { LoginButton } from '@/components/LoginButton'
import { getTopSongs } from '@/lib/db/analyze'
import TopSongs from '@/components/TopSongs'
import { ListeningStats } from '@/components/ListeningStats'
import { getTotalSongs, getTotalIndividualSongs, getTotalListeningTime } from '@/lib/db/analyze'
import { getTopArtists } from '@/lib/db/analyze'
import { TopArtistChart } from '@/components/charts/TopArtistsChart'

export default async function DashboardPage() {
  const userId = await getAuthenticatedUser()

  const [songs, totalSongs, totalIndividualSongs, totalListeningTime, topArtists] =
    await Promise.all([
      getTopSongs(),
      getTotalSongs(),
      getTotalIndividualSongs(),
      getTotalListeningTime(),
      getTopArtists(),
    ])

  // Not logged in? Only show login button
  // TODO: Will be login-component or page
  if (!userId) {
    return (
      <main>
        <LoginButton />
      </main>
    )
  }

  // Logged in? Render existing Spotify data page

  return (
    <main className="mx-auto max-w-5xl px-5 py-6 flex flex-col gap-6">
      <ListeningStats
        totalSongs={totalSongs}
        totalIndividualSongs={totalIndividualSongs}
        totalListeningTime={totalListeningTime}
      />
      <TopSongs songs={songs} />
      <TopArtistChart artists={topArtists} />
    </main>
  )
}
