"use client";

import axios from "axios";
import { useEffect, useState } from "react";

type Song = {
  name: string;
  play_count: number;
};

export default function TopSongs() {
  const [songs, setSongs] = useState<Song[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);

  const fetchTopSongs = async () => {
    setIsLoading(true);
    try {
      const response = await axios.get("/api/tracks/top-songs");
      setSongs(response.data);
    } catch (error) {
      console.error("Failed to fetch top songs:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSyncFromSpotify = async () => {
    setIsSyncing(true);
    try {
      await axios.get("/api/tracks/recently-played"); // 1. Fetch from Spotify & save to DB
      await fetchTopSongs();                           // 2. Re-fetch updated top songs
    } catch (error) {
      console.error("Failed to sync from Spotify:", error);
    } finally {
      setIsSyncing(false);
    }
  };

  useEffect(() => {
    fetchTopSongs();
  }, []);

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
            <li key={index}>
              {song.name} - Played {song.play_count} times
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}