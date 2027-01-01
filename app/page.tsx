export const dynamic = 'force-dynamic'

import { getAuthenticatedUser } from '@/lib/utils/getAuthenticatedUser'
import { LoginButton } from '@/components/LoginButton'
import { getTopSongs } from '@/lib/db/analyze'
import TopSongs from '@/components/TopSongs'
import { ListeningStats } from '@/components/ListeningStats'
import {
  getTotalSongs,
  getTotalIndividualSongs,
  getTotalListeningTime,
  getTopArtists,
  getListeningByHour,
} from '@/lib/db/analyze'
import { TopArtistChart } from '@/components/charts/TopArtistsChart'
import { formatListeningByHour } from '@/lib/utils/formatStats'
import { ListeningChartsCard } from '@/components/ListeningChartsCard'

export default async function DashboardPage() {
  const userId = await getAuthenticatedUser()

  const [
    songs,
    totalSongs,
    totalIndividualSongs,
    totalListeningTime,
    topArtists,
    rawListeningByHour,
  ] = await Promise.all([
    getTopSongs(),
    getTotalSongs(),
    getTotalIndividualSongs(),
    getTotalListeningTime(),
    getTopArtists(),
    getListeningByHour(),
  ])

  const formattedListeningByHour = formatListeningByHour(rawListeningByHour)

  // Not logged in? Only show login button
  // TODO: Will be login-component or page
  if (!userId) {
    return (
      <main>
        <LoginButton />
        <ListeningStats
          totalSongs={totalSongs}
          totalIndividualSongs={totalIndividualSongs}
          totalListeningTime={totalListeningTime}
        />
        <TopSongs songs={songs} />
        <TopArtistChart artists={topArtists} />
        <ListeningChartsCard data={formattedListeningByHour} />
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
