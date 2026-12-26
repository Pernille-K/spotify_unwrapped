import axios, { AxiosError } from "axios";
import { NextRequest, NextResponse } from "next/server";
import { saveTokensToDb } from "@/lib/db/tokens";

const CLIENT_ID = process.env.SPOTIFY_CLIENT_ID!;
const CLIENT_SECRET = process.env.SPOTIFY_CLIENT_SECRET!;
const REDIRECT_URI = process.env.SPOTIFY_REDIRECT_URI!;

// This route handles the callback from Spotify after the user authorizes the application
export async function GET(req: NextRequest) {
  const code = req.nextUrl.searchParams.get("code");

  if (!code) {
    return NextResponse.json({ error: "Authorization code is missing" }, { status: 400 });
  }

  try {
    const response = await axios.post(
      "https://accounts.spotify.com/api/token",
      new URLSearchParams({
        grant_type: "authorization_code",
        code,
        redirect_uri: REDIRECT_URI,
        client_id: CLIENT_ID,
        client_secret: CLIENT_SECRET,
      }),
      { headers: { "Content-Type": "application/x-www-form-urlencoded" } }
    );

    const { access_token, refresh_token, expires_in } = response.data;
    const expiresAt = Date.now() + expires_in * 1000;

    await saveTokensToDb(CLIENT_ID, access_token, refresh_token, expiresAt);

    // Redirect back to your dashboard or tracks route (must be absolute URL in Next.js)
    return NextResponse.redirect(new URL("/", req.url));
  } catch (error) {
    console.error("Spotify callback error:", error);

    if (error instanceof AxiosError) {
      return NextResponse.json(
        { error: error.response?.data || "Failed to authenticate" },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { error: error instanceof Error ? error.message : "An unknown error occurred" },
      { status: 500 }
    );
  }
}