export const dynamic = 'force-dynamic'

import TopSongs from '@/components/TopSongs'
import { getAuthenticatedUser } from '@/lib/utils/getAuthenticatedUser'
import { LoginButton } from '@/components/LoginButton'

export default async function DashboardContent() {

  const userId = await getAuthenticatedUser()

// Not logged in? Only show login button
if (!userId) {
  return (
<main>
<LoginButton />
</main>
  ) }

  // Logged in? Render existing Spotify data page
  return (
    <main>
      <TopSongs />
    </main>
  )
}

