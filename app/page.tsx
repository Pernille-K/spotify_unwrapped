export const dynamic = "force-dynamic";

import { Suspense } from "react";
import TopSongs from "@/components/TopSongs";
import { fetchTokensFromDb } from "@/lib/db/tokens";

async function DashboardContent() {
  let isLoggedIn = false;
  try {
    const tokens = await fetchTokensFromDb(process.env.SPOTIFY_CLIENT_ID!);
    isLoggedIn = Boolean(tokens?.refresh_token);
  } catch {
    isLoggedIn = false;
  }

  if (!isLoggedIn) {
    return (
      <a href="/auth/login">
        <button>Logg inn med Spotify</button>
      </a>
    );
  }

  return (
    <>
      <p>Du er allerede logget inn!</p>
      <TopSongs />
      <a href="/auth/login">Reconnect Spotify</a>
    </>
  );
}

export default function HomePage() {
  return (
    <main className="App">
      <h1>Spotify Unwrapped</h1>
      <Suspense fallback={<p>Loading...</p>}>
        <DashboardContent />
      </Suspense>
    </main>
  );
}