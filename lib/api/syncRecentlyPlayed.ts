import axios from 'axios'

export async function syncRecentlyPlayed() {
  await axios.get('/api/tracks/recently-played')
}
