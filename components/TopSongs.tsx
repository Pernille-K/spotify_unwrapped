
type Song = {
  name: string
  artist_name?: string;
  play_count: number
}

export default function TopSongs({ songs }: { songs: Song[] }) {
  return (
    <div>
      <h2>Top 15 Songs</h2>

      {songs.length === 0 ? (
        <p>No songs synced yet. Click Sync from Spotify-button</p>
      ) : (
        <ol>
          {songs.map((song, index) => (
            <li key={`${song.name}-${index}`}>
              {song.name}
              {song.artist_name ? `by ${song.artist_name}` : ""} - Played{" "}
              {song.play_count} times
            </li>
          ))}
        </ol>
      )}
    </div>
  )
}
