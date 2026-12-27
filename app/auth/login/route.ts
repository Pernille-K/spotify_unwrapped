import { NextResponse } from 'next/server'

// This route redirects the user to Spotify's authorization page to initiate the OAuth flow
export async function GET() {
  const clientId = process.env.SPOTIFY_CLIENT_ID!
  const redirectUri = process.env.SPOTIFY_REDIRECT_URI!
  const scopes = ['user-top-read', 'user-read-recently-played'].join('%20')

  const authUrl = `https://accounts.spotify.com/authorize?client_id=${clientId}&response_type=code&redirect_uri=${redirectUri}&scope=${scopes}&show_dialog=true`

  return NextResponse.redirect(authUrl)
}
