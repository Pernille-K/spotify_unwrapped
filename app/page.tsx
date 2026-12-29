export const dynamic = 'force-dynamic'

import TopSongs from '@/components/TopSongs'
import { getAuthenticatedUser } from '@/lib/utils/getAuthenticatedUser'
import { LoginButton } from '@/components/LoginButton'
import { Header } from '@/components/Header'

export default async function DashboardContent() {

  const userId = await getAuthenticatedUser()

  // Not logged in? Only show login button
  if (!userId) {
    return (
      <main>
        <Header />
        <LoginButton />
      </main>
    )
  }

  // Logged in? Render existing Spotify data page
  return (
    <main>
      <Header />
      <TopSongs />
    </main>
  )
}

