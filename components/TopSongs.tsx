"use client";

import axios from "axios";
import { useCallback, useEffect, useState } from "react";

type Song = {
  name: string;
  play_count: number;
};

export default function TopSongs() {
  const [songs, setSongs] = useState<Song[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSyncing, setIsSyncing] = useState(false);

  const fetchTopSongs = useCallback(async () => {
    try {
      const response = await axios.get("/api/tracks/top-songs");
      setSongs(response.data);
    } catch (error) {
      console.error("Failed to fetch top songs:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleSyncFromSpotify = async () => {
    setIsSyncing(true);
    setIsLoading(true);

    try {
      // 1. Fetch from Spotify and save to DB
      await axios.get("/api/tracks/recently-played");

      // 2. Fetch updated top songs
      await fetchTopSongs();
    } catch (error) {
      console.error("Failed to sync from Spotify:", error);
      setIsLoading(false);
    } finally {
      setIsSyncing(false);
    }
  };

 useEffect(() => {
  const timeoutId = setTimeout(() => {
    void fetchTopSongs();
  }, 0);

  return () => clearTimeout(timeoutId);
}, [fetchTopSongs]);

  return (
    <div>
      <button onClick={handleSyncFromSpotify} disabled={isSyncing}>
        {isSyncing ? "Syncing..." : "Refresh from Spotify"}
      </button>

      <h2>Top 15 Songs</h2>

      {isLoading ? (
        <p>Loading...</p>
      ) : (
        <ol>
          {songs.map((song, index) => (
            <li key={`${song.name}-${index}`}>
              {song.name} - Played {song.play_count} times
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
