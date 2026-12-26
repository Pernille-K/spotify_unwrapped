"use client";

import axios from "axios";
import { useState } from "react";

export default function SyncButton({ onSynced }: { onSynced?: () => void }) {
  const [syncing, setSyncing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSync = async () => {
    setSyncing(true);
    setError(null);
    try {
      await axios.get("/api/tracks/recently-played");
      onSynced?.(); // tell dashboard to reload data
    } catch (err) {
      console.error(err);
      setError("Failed to sync with Spotify");
    } finally {
      setSyncing(false);
    }
  };

  return (
    <div>
      <button onClick={handleSync} disabled={syncing}>
        {syncing ? "Syncing..." : "Refresh from Spotify"}
      </button>
      {error && <p>{error}</p>}
    </div>
  );
}