export const dynamic = 'force-dynamic'

import { getAuthenticatedUser } from '@/lib/utils/getAuthenticatedUser'
import { LoginButton } from '@/components/LoginButton'
import { Header } from '@/components/Header'
import { getTopSongs } from '@/lib/db/analyze'
import TopSongs from '@/components/TopSongs'

export default async function DashboardPage() {
  const userId = await getAuthenticatedUser()

  // Not logged in? Only show login button
  // TODO: Will be login-component or page
  if (!userId) {
    return (
      <main>
        <Header />
        <LoginButton />
      </main>
    )
  }

  // Logged in? Render existing Spotify data page

  const songs = await getTopSongs();

  return (
    <main>
      <Header />
      <TopSongs songs={songs}/>
    </main>
  )
}

