// app/api/tracks/update/route.ts
import { NextRequest, NextResponse } from "next/server";
import { getValidAccessToken } from "@/lib/utils/getValidAccessToken";
import fetchAndSaveRecentlyPlayedTracks from "@/lib/utils/trackUtils";

// This route is triggered by QStash to fetch and save recently played tracks from Spotify
export async function POST(req: NextRequest) {
  const qstashSignature = req.headers.get("upstash-signature");
  if (!qstashSignature) {
    return NextResponse.json({ error: "Unauthorized request" }, { status: 403 });
  }

  try {
    const accessToken = await getValidAccessToken();
    await fetchAndSaveRecentlyPlayedTracks(accessToken);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error processing QStash job:", error);
    return NextResponse.json({ error: "Failed to process job" }, { status: 500 });
  }
}