import axios, { AxiosError } from 'axios'
import { NextRequest, NextResponse } from 'next/server'
import { saveTokensToDb } from '@/lib/db/tokens'
import { createSessionToken, SESSION_COOKIE_NAME } from '@/lib/utils/getAuthenticatedUser'

const CLIENT_ID = process.env.SPOTIFY_CLIENT_ID!
const CLIENT_SECRET = process.env.SPOTIFY_CLIENT_SECRET!
const REDIRECT_URI = process.env.SPOTIFY_REDIRECT_URI!
const ALLOWED_SPOTIFY_USER_ID = process.env.ALLOWED_SPOTIFY_USER_ID!

// This route handles the callback from Spotify after the user authorizes the application
export async function GET(req: NextRequest) {
  const code = req.nextUrl.searchParams.get('code')

  if (!code) {
    return NextResponse.json({ error: 'Authorization code is missing' }, { status: 400 })
  }

  try {
    const response = await axios.post(
      'https://accounts.spotify.com/api/token',
      new URLSearchParams({
        grant_type: 'authorization_code',
        code,
        redirect_uri: REDIRECT_URI,
        client_id: CLIENT_ID,
        client_secret: CLIENT_SECRET,
      }),
      { headers: { 'Content-Type': 'application/x-www-form-urlencoded' } }
    )

    const { access_token, refresh_token, expires_in } = response.data
    const expiresAt = Date.now() + expires_in * 1000

    // Ask spotify who just logged in and get their spotify user id
    const profileRes = await axios.get('https://api.spotify.com/v1/me', {
      headers: { Authorization: `Bearer ${access_token}` },
    })

    const spotifyUserId: string = profileRes.data.id

    // Make sure who logged in is you
    if (spotifyUserId !== process.env.ALLOWED_SPOTIFY_USER_ID) {
      return NextResponse.json({ error: 'Unauthorized: not the owner' }, { status: 403 })
    }

    // Only save tokens once we know its you
    await saveTokensToDb(CLIENT_ID, access_token, refresh_token, expiresAt)

    // Create the redirect and attach the cookie
    const res = NextResponse.redirect(new URL('/', req.url))
    res.cookies.set(SESSION_COOKIE_NAME, createSessionToken(spotifyUserId), {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 7, // 7 days
    })

    return res
  } catch (error) {
    console.error('Spotify callback error:', error)

    if (error instanceof AxiosError) {
      return NextResponse.json(
        { error: error.response?.data || 'Failed to authenticate' },
        { status: 500 }
      )
    }

    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'An unknown error occurred' },
      { status: 500 }
    )
  }
}
