import { NextRequest, NextResponse } from "next/server";
import {
  topArtistsMonth,
  topGenres,
  topTracksMonth,
} from "@/lib/db/analyze";

export async function GET(req: NextRequest) {
  const now = new Date();
  const month = Number(req.nextUrl.searchParams.get("month")) || now.getMonth() + 1;
  const year = Number(req.nextUrl.searchParams.get("year")) || now.getFullYear();

  try {
    const [tracks, artists, genres] = await Promise.all([
      topTracksMonth(month, year),
      topArtistsMonth(month, year),
      topGenres(month, year),
    ]);

    return NextResponse.json({ month, year, tracks, artists, genres });
  } catch (error) {
    console.error("Error fetching analytics:", error);
    return NextResponse.json(
      { error: "Failed to fetch analytics" },
      { status: 500 }
    );
  }
}