import { fetchTokensFromDb, saveTokensToDb } from '@/lib/db/tokens'
import refreshAccessToken from '@/lib/utils/refreshAccessToken'

import dotenv from 'dotenv'
dotenv.config({ path: '.env.local' })

export async function getValidAccessToken() {
  const userId = process.env.SPOTIFY_CLIENT_ID
  if (!userId) {
    throw new Error('SPOTIFY_CLIENT_ID is missing')
  }

  const {
    access_token: initialAccessToken,
    refresh_token,
    expires_at,
  } = await fetchTokensFromDb(userId)

  let access_token = initialAccessToken

  if (!refresh_token) {
    throw new Error('MISSING_REFRESH_TOKEN')
  }

  // Only refresh if actually expired
  if (!access_token || !expires_at || Date.now() > Number(expires_at)) {
    console.log('Access token expired. Refreshing...')
    access_token = await refreshAccessToken(userId, refresh_token)
    const newExpiresAt = Date.now() + 3600 * 1000
    await saveTokensToDb(userId, access_token, refresh_token, newExpiresAt)
  }

  return access_token
}
