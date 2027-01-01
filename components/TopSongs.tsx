
type Song = {
  name: string
  artist_name?: string;
  play_count: number;
  image_url?: string | null;
}

export default function TopSongs({ songs }: { songs: Song[] }) {
  return (
    <div>
      <h2>Top 15 Songs</h2>

      {songs.length === 0 ? (
        <p>No songs synced yet. Click Sync from Spotify-button</p>
      ) : (
        <>
          <img src={songs[0].image_url || "/placeholder_cover_art.png"}
            alt={`${songs[0].name} album cover`}
            width={160}
            height={160} />
          <ol>

            {songs.map((song, index) => (
              <li key={`${song.name}-${index}`}>
                {song.name}
                {song.artist_name ? ` by ${song.artist_name}` : ""} - Played{" "}
                {song.play_count} times
              </li>
            ))}
          </ol>
        </>
      )}
    </div>
  )
}
