'use client'

import { useSpotifySync } from '@/hooks/useSpotifySync'
import { Button } from './react-aria-components/Button'

export default function SyncButton() {
  const { sync, isSyncing, error } = useSpotifySync()

  return (
    <div>
      <Button isPending={isSyncing} onPress={sync}>
        Sync from Spotify
      </Button>
      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
    </div>
  )
}
