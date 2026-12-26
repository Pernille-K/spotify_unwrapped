import { NextResponse } from "next/server";
import { getTopSongs } from "@/lib/db/analyze";

// Uses getTopSongs from db/track.ts to fetch the most played (top) songs and return them as a JSON response
export async function GET() {
  try {
    const songs = await getTopSongs(15);
    return NextResponse.json(songs);
  } catch (error) {
    console.error("Error fetching top songs:", error);
    return NextResponse.json(
      { error: "Failed to fetch top songs" },
      { status: 500 }
    );
  }
}