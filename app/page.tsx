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
  getListeningOverTime,
} from '@/lib/db/analyze'
import { TopArtistChart } from '@/components/charts/TopArtistsChart'
import { formatListeningByHour, formatListeningOverTime } from '@/lib/utils/formatStats'
import { ListeningChartsCard } from '@/components/ListeningChartsCard'
import { ListeningOverTimeChart } from '@/components/ListeningOverTimeChart'

export default async function DashboardPage() {
  const userId = await getAuthenticatedUser()

  const [songs, totalSongs, totalIndividualSongs, totalListeningTime, topArtists, rawListeningByHour, rawListeningOverTimeData] = await Promise.all([
    getTopSongs(),
    getTotalSongs(),
    getTotalIndividualSongs(),
    getTotalListeningTime(),
    getTopArtists(),
    getListeningByHour(),
    getListeningOverTime(),
  ])

  const formattedListeningByHour = formatListeningByHour(rawListeningByHour)
  const formattedListeningOverTime = formatListeningOverTime(rawListeningOverTimeData)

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
      <ListeningStats totalSongs={totalSongs} totalIndividualSongs={totalIndividualSongs} totalListeningTime={totalListeningTime} />
      <TopSongs songs={songs} />
      <TopArtistChart artists={topArtists} />
      <ListeningChartsCard data={formattedListeningByHour} />
      <ListeningOverTimeChart data={formattedListeningOverTime} />
    </main>
  )
}
