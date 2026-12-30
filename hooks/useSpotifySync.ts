import { useState } from 'react';
import { syncRecentlyPlayed } from '@/lib/api/syncRecentlyPlayed';
import { useRouter } from "next/navigation";


export function useSpotifySync() {
    const router = useRouter();

    const [isSyncing, setIsSyncing] = useState(false)
    const [error, setError] = useState<string | null>(null);

    async function sync() {
        setIsSyncing(true)
        setError(null);

        try {
            await syncRecentlyPlayed();
            router.refresh();
        } catch (error) {
            console.error('Failed to sync from Spotify:', error)
            setError('Failed to sync with Spotify')
        } finally {
            setIsSyncing(false)
        }
    }

    return { sync, isSyncing, error }
}