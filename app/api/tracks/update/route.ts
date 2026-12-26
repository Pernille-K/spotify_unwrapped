// app/api/tracks/update/route.ts
import { verifySignatureAppRouter } from "@upstash/qstash/nextjs";
import { getValidAccessToken } from "@/lib/utils/getValidAccessToken";
import fetchAndSaveRecentlyPlayedTracks from "@/lib/utils/trackUtils";

// This route is triggered by QStash to fetch and save recently played tracks from Spotify
 async function handler(request: Request) {
  try {
    const accessToken = await getValidAccessToken();
    await fetchAndSaveRecentlyPlayedTracks(accessToken);

    return Response.json({ success: true });
  } catch (error) {
    console.error("Error processing QStash job:", error);
  return Response.json({error: "Failed to process job"}, { status: 500 });
  }

}

export const POST = verifySignatureAppRouter(handler);